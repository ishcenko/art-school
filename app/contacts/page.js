import Socials from '@/components/Socials';
import { settings } from '@/lib/data';
export const metadata = { title: 'Контакти' };

export default async function Page() {
  const s = await settings();
  return (
    <section className="wrap narrow section">
      <h1>Контакти</h1>
      <p><b>Адреса:</b> {s.address}</p>
      <p><b>Телефон:</b> <a href={`tel:${(s.phone || '').replace(/[^+\d]/g, '')}`}>{s.phone}</a></p>
      <p><b>Email:</b> <a href={`mailto:${s.email}`}>{s.email}</a></p>
      <p className="socials"><Socials s={s} /></p>
      <p><a className="btn" href={`mailto:${s.email}`}>Написати нам</a></p>
      <p className="muted">Карта розташування — нижче.</p>
    </section>
  );
}
