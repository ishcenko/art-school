import { notFound } from 'next/navigation';
import Detail from '@/components/Detail';
import { formatDate } from '@/components/Cards';
import { one } from '@/lib/data';

export default async function Page({ params }) {
  const item = await one('courses', (await params).id);
  if (!item) notFound();
  return <Detail item={item} back="/courses" backLabel="Усі курси" meta={[item.age, item.level, item.duration, item.price].filter(Boolean).join(" · ")} />;
}
