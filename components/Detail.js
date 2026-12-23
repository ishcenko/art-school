import Link from 'next/link';

export default function Detail({ item, back, backLabel, meta }) {
  return (
    <article className="wrap narrow section">
      <Link href={back}>← {backLabel}</Link>
      <h1>{item.title || item.name}</h1>
      {meta && <p className="muted">{meta}</p>}
      {item.image && <img className="hero-img" src={item.image} alt={item.title || item.name} />}
      <p className="lead">{item.summary}</p>
      {item.body && <p className="pre">{item.body}</p>}
    </article>
  );
}
