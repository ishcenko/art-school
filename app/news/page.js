import Cards, { formatDate } from '@/components/Cards';
import { list } from '@/lib/data';
export const metadata = { title: 'Новини та події' };

export default async function Page({ searchParams }) {
  const raw = (await searchParams).q;
  const q = typeof raw === 'string' ? raw.trim() : '';
  const [news, events] = await Promise.all([list('news', { q }), list('events', { q })]);
  return (
    <section className="wrap section">
      <h1>Новини та події</h1>
      <form className="search" role="search">
        <input name="q" defaultValue={q} placeholder="Пошук…" aria-label="Пошук" maxLength={100} />
        <button className="btn">Знайти</button>
      </form>
      <h2>Новини</h2>
      <Cards items={news} base="/news" meta={(x) => formatDate(x.date)} empty="Новин не знайдено." />
      <h2>Події</h2>
      <Cards items={events} base="/events" meta={(x) => `${x.type} · ${formatDate(x.date)}`} empty="Подій не знайдено." />
    </section>
  );
}
