import { db } from '@/lib/db';
import { Models } from '@/lib/models';
import { RESOURCES } from '@/lib/fields';
import { one } from '@/lib/data';
import { validate } from '@/lib/validate';
import { body, fail, handle, json, requireAdmin, validId } from '@/lib/api';

async function target(params) {
  const { resource, id } = await params;
  return Object.hasOwn(RESOURCES, resource) && validId(id) ? { resource, id } : null;
}

export const GET = handle(async (req, { params }) => {
  const t = await target(params);
  const item = t && (await one(t.resource, t.id));
  return item ? json(item) : fail('Не знайдено', 404);
});

export const PUT = handle(async (req, { params }) => {
  const { error } = await requireAdmin();
  if (error) return error;
  const t = await target(params);
  if (!t) return fail('Не знайдено', 404);
  const { data, errors } = validate(RESOURCES[t.resource].fields, await body(req));
  if (errors.length) return fail(errors.join('. '));
  await db();
  const item = await Models[t.resource].findByIdAndUpdate(t.id, data, { returnDocument: 'after', runValidators: true });
  return item ? json(item) : fail('Не знайдено', 404);
});

export const DELETE = handle(async (req, { params }) => {
  const { error } = await requireAdmin();
  if (error) return error;
  const t = await target(params);
  if (!t) return fail('Не знайдено', 404);
  await db();
  return (await Models[t.resource].findByIdAndDelete(t.id)) ? json({ ok: true }) : fail('Не знайдено', 404);
});
