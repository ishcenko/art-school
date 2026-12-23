import { notFound } from 'next/navigation';
import Detail from '@/components/Detail';
import { formatDate } from '@/components/Cards';
import { one } from '@/lib/data';

export default async function Page({ params }) {
  const item = await one('events', (await params).id);
  if (!item) notFound();
  return <Detail item={item} back="/news" backLabel="Усі події" meta={[item.type, formatDate(item.date), item.place].filter(Boolean).join(" · ")} />;
}
