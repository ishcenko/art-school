import Cards from '@/components/Cards';
import { list } from '@/lib/data';
export const metadata = { title: 'Курси' };

export default async function Page() {
  return (
    <section className="wrap section">
      <h1>Курси</h1>
      <Cards items={await list('courses')} base="/courses" meta={(x) => [x.age, x.duration].filter(Boolean).join(' · ')} />
    </section>
  );
}
