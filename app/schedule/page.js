import { list, settings } from '@/lib/data';
export const metadata = { title: 'Режим роботи' };

export default async function Page() {
  const [s, [current]] = await Promise.all([settings(), list('schedule', { limit: 1 })]);
  return (
    <section className="wrap narrow section">
      <h1>Режим роботи</h1>
      <h2>Робота закладу</h2><p className="pre">{s.hours}</p>
      <h2>Розклад занять</h2>
      {current ? (<>
        <h3>{current.title}</h3>
        <a href={current.image} target="_blank" rel="noopener"><img className="hero-img" src={current.image} alt={`Розклад: ${current.title}`} /></a>
      </>) : <p className="muted">Розклад ще не опубліковано.</p>}
    </section>
  );
}
