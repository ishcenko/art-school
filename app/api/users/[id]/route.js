import { db } from '@/lib/db';
import { User } from '@/lib/models';
import { body, fail, handle, json, requireAdmin, validId } from '@/lib/api';

export const PUT = handle(async (req, { params }) => {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  const role = (await body(req))?.role;
  if (!validId(id) || !['user', 'admin'].includes(role)) return fail('Некоректний запит');
  if (id === String(user._id)) return fail('Не можна змінити власну роль');
  await db();
  const updated = await User.findByIdAndUpdate(id, { role }, { returnDocument: 'after' }).select('name email role');
  return updated ? json(updated) : fail('Не знайдено', 404);
});

export const DELETE = handle(async (req, { params }) => {
  const { error, user } = await requireAdmin();
  if (error) return error;
  const { id } = await params;
  if (!validId(id)) return fail('Не знайдено', 404);
  if (id === String(user._id)) return fail('Не можна видалити себе');
  await db();
  return (await User.findByIdAndDelete(id)) ? json({ ok: true }) : fail('Не знайдено', 404);
});
