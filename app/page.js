import Link from 'next/link';
import Cards, { formatDate } from '@/components/Cards';
import Slider from '@/components/Slider';
import { list, settings } from '@/lib/data';

export default async function Home() {
  const [s, slides, news, partners] = await Promise.all([settings(), list('gallery'), list('news', { limit: 3 }), list('partners')]);
  return (<>
    <section className="wrap hero">
      <div>
        <h1>{s.schoolName}</h1>
        <p className="lead pre">{s.about}</p>
        <p><Link className="btn" href="/admissions">Вступникам</Link> <Link className="btn ghost" href="/courses">Наші курси</Link></p>
      </div>
      <Slider items={slides} />
    </section>
    <section className="band"><div className="wrap counters">
      {[[s.students, 'студентів'], [s.awards, 'нагород школи'], [s.teachersCount, 'викладачів']].map(([n, l]) => (
        <div key={l}><strong>{n ?? 0}</strong><span>{l}</span></div>
      ))}
    </div></section>
    <section className="wrap section">
      <h2>Новини</h2>
      <Cards items={news} base="/news" meta={(x) => formatDate(x.date)} />
      <p><Link href="/news">Усі новини та події →</Link></p>
    </section>
    {s.statute && (
      <section className="wrap section statute">
        <div><h2>Статут школи</h2><p>Офіційний документ у форматі PDF.</p></div>
        <a className="btn" href={s.statute} download="statut.pdf">Завантажити статут</a>
      </section>
    )}
    {partners.length > 0 && (
      <section className="wrap section">
        <h2>Партнери</h2>
        <ul className="partners">
          {partners.map((p) => {
            const inner = <>{p.image && <img src={p.image} alt="" loading="lazy" />}<span>{p.name}</span></>;
            return <li key={p._id}>{p.url ? <a href={p.url} target="_blank" rel="noopener noreferrer">{inner}</a> : inner}</li>;
          })}
        </ul>
      </section>
    )}
  </>);
}
