import Link from 'next/link';

export const formatDate = (d) => d ? new Date(d).toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '';

export default function Cards({ items, base, meta, empty = 'Поки що тут нічого немає.' }) {
  if (!items.length) return <p className="muted">{empty}</p>;
  return (
    <div className="grid">
      {items.map((x) => (
        <Link key={x._id} href={`${base}/${x._id}`} className="card">
          {x.image && <img src={x.image} alt="" loading="lazy" />}
          <div>
            {meta && <small>{meta(x)}</small>}
            <h3>{x.title || x.name}</h3>
            <p>{x.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
