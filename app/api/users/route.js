import { db } from '@/lib/db';
import { User } from '@/lib/models';
import { handle, json, requireAdmin } from '@/lib/api';

export const GET = handle(async () => {
  const { error } = await requireAdmin();
  if (error) return error;
  await db();
  return json(await User.find().select('name email role').sort({ createdAt: 1 }).lean());
});
