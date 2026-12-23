import Link from 'next/link';
export default function NotFound() {
  return (
    <section className="wrap section center">
      <p className="big404">404</p>
      <h1>Сторінку не знайдено</h1>
      <p>Можливо, її перемістили або видалили.</p>
      <Link className="btn" href="/">На головну</Link>
    </section>
  );
}
