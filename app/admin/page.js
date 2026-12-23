import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import Admin from '@/components/Admin';
export const metadata = { title: 'Адмін-панель', robots: { index: false } };

export default async function Page() {
  const user = await currentUser();
  if (!user) redirect('/login');
  if (user.role !== 'admin') return <section className="wrap section"><h1>Немає доступу</h1><p>Ця сторінка лише для адміністраторів.</p></section>;
  return <Admin me={String(user._id)} />;
}
