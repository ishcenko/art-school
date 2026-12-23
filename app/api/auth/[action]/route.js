import bcrypt from 'bcryptjs';
import { db } from '@/lib/db';
import { User } from '@/lib/models';
import { currentUser, signToken } from '@/lib/auth';
import { clean } from '@/lib/validate';
import { body, fail, handle, json } from '@/lib/api';

// Простий захист від перебору паролів (у пам'яті одного процесу)
const attempts = new Map();
function limited(key) {
  const now = Date.now();
  const recent = (attempts.get(key) || []).filter((t) => now - t < 15 * 60_000);
  recent.push(now);
  attempts.set(key, recent);
  return recent.length > 10;
}

async function withCookie(user, status = 200) {
  const token = await signToken(user);
  const res = json({ token, user: { name: user.name, email: user.email, role: user.role } }, status);
  res.cookies.set('token', token, {
    httpOnly: true, sameSite: 'lax', path: '/', maxAge: 8 * 3600,
    secure: process.env.COOKIE_SECURE === 'true',
  });
  return res;
}

export const GET = handle(async (req, { params }) => {
  if ((await params).action !== 'me') return fail('Не знайдено', 404);
  return json({ user: await currentUser() });
});

export const POST = handle(async (req, { params }) => {
  const { action } = await params;
  if (action === 'logout') {
    const res = json({ ok: true });
    res.cookies.delete('token');
    return res;
  }
  if (action !== 'login' && action !== 'register') return fail('Не знайдено', 404);

  const input = (await body(req)) || {};
  const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
  const password = typeof input.password === 'string' ? input.password : '';
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || email.length > 120) return fail('Вкажіть коректний email');
  await db();

  if (action === 'login') {
    if (limited(email)) return fail('Забагато спроб. Спробуйте за 15 хвилин', 429);
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) return fail('Неправильний email або пароль', 401);
    attempts.delete(email);
    return withCookie(user);
  }

  const name = typeof input.name === 'string' ? clean(input.name) : '';
  if (!name || name.length > 100) return fail("Вкажіть ім'я (до 100 символів)");
  if (password.length < 8 || Buffer.byteLength(password) > 72) return fail('Пароль: від 8 до 72 символів');
  if (await User.exists({ email })) return fail('Такий email вже зареєстрований', 409);
  // Нові користувачі не мають прав адміністратора
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12), role: 'user' });
  return withCookie(user, 201);
});
