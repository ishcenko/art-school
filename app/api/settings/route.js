import { db } from '@/lib/db';
import { Settings } from '@/lib/models';
import { SETTINGS_FIELDS } from '@/lib/fields';
import { settings } from '@/lib/data';
import { validate } from '@/lib/validate';
import { body, fail, handle, json, requireAdmin } from '@/lib/api';

export const GET = handle(async () => json(await settings()));

export const PUT = handle(async (req) => {
  const { error } = await requireAdmin();
  if (error) return error;
  const { data, errors } = validate(SETTINGS_FIELDS, await body(req));
  if (errors.length) return fail(errors.join('. '));
  await db();
  return json(await Settings.findOneAndUpdate({ key: 'main' }, data, { upsert: true, returnDocument: 'after' }));
});
