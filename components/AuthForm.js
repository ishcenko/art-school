'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function AuthForm({ mode }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const reg = mode === 'register';
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('');
    const res = await fetch(`/api/auth/${mode}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
    const data = await res.json().catch(() => ({}));
    if (res.ok) location.href = data.user.role === 'admin' ? '/admin' : '/';
    else { setError(data.error || 'Помилка'); setBusy(false); }
  }
  return (
    <section className="wrap form-page section">
      <h1>{reg ? 'Реєстрація' : 'Вхід'}</h1>
      <form onSubmit={submit} className="form">
        {reg && <label>Ім&apos;я<input name="name" required maxLength={100} autoComplete="name" /></label>}
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Пароль<input name="password" type="password" required minLength={reg ? 8 : 1} autoComplete={reg ? 'new-password' : 'current-password'} /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{reg ? 'Зареєструватися' : 'Увійти'}</button>
      </form>
      <p>{reg ? <Link href="/login">Вже є обліковий запис? Увійти</Link> : <Link href="/register">Створити обліковий запис</Link>}</p>
    </section>
  );
}
