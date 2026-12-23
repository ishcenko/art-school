'use client';
import { useEffect, useState } from 'react';

export default function Slider({ items }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = items.length;
  useEffect(() => {
    if (paused || n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);
  if (!n) return null;
  const cur = items[i % n];
  return (
    <figure className="slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <img src={cur.image} alt={cur.title} />
      <figcaption>{cur.title}</figcaption>
      {n > 1 && (<>
        <button className="prev" aria-label="Попереднє зображення" onClick={() => setI((i + n - 1) % n)}>‹</button>
        <button className="next" aria-label="Наступне зображення" onClick={() => setI((i + 1) % n)}>›</button>
        <div className="dots">{items.map((x, k) => <button key={x._id} aria-label={`Слайд ${k + 1}`} className={k === i % n ? 'on' : ''} onClick={() => setI(k)} />)}</div>
      </>)}
    </figure>
  );
}
