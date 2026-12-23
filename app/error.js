'use client';
export default function Error({ reset }) {
  return (
    <section className="wrap section center">
      <h1>Щось пішло не так</h1>
      <p>Спробуйте ще раз за хвилину.</p>
      <button className="btn" onClick={reset}>Повторити</button>
    </section>
  );
}
