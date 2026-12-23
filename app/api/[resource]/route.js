import { db } from '@/lib/db';
import { Models } from '@/lib/models';
import { RESOURCES } from '@/lib/fields';
import { list } from '@/lib/data';
import { validate } from '@/lib/validate';
import { body, fail, handle, json, requireAdmin } from '@/lib/api';

export const GET = handle(async (req, { params }) => {
  const { resource } = await params;
  if (!Object.hasOwn(RESOURCES, resource)) return fail('Не знайдено', 404);
  const sp = new URL(req.url).searchParams;
  const limit = Math.min(Math.max(parseInt(sp.get('limit')) || 100, 1), 200);
  return json(await list(resource, { q: sp.get('q'), limit }));
});

export const POST = handle(async (req, { params }) => {
  const { resource } = await params;
  if (!Object.hasOwn(RESOURCES, resource)) return fail('Не знайдено', 404);
  const { error } = await requireAdmin();
  if (error) return error;
  const { data, errors } = validate(RESOURCES[resource].fields, await body(req));
  if (errors.length) return fail(errors.join('. '));
  await db();
  return json(await Models[resource].create(data), 201);
});
