import Cards from '@/components/Cards';
import { list } from '@/lib/data';
export const metadata = { title: 'Про викладачів' };

export default async function Page() {
  return (
    <section className="wrap section">
      <h1>Про викладачів</h1>
      <Cards items={await list('teachers')} base="/teachers" meta={(x) => x.position} />
    </section>
  );
}
