import './globals.css';
import Link from 'next/link';
import Header from '@/components/Header';
import Map from '@/components/Map';
import Socials from '@/components/Socials';
import { settings } from '@/lib/data';
import { currentUser } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Художня школа', description: 'Курси малювання, виставки, майстер-класи та роботи наших учнів.' };

export default async function Layout({ children }) {
  const [s, user] = await Promise.all([settings().catch(() => ({ schoolName: 'Художня школа' })), currentUser()]);
  return (
    <html lang="uk">
      <body>
        <Header settings={s} user={user && { name: user.name, role: user.role }} />
        <main>{children}</main>
        <footer>
          <div className="wrap foot">
            <div>
              <h2>Контакти</h2>
              {s.address && <p>{s.address}</p>}
              {s.phone && <p><a href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</a></p>}
              {s.email && <p><a href={`mailto:${s.email}`}>{s.email}</a></p>}
              <p className="socials"><Socials s={s} /></p>
              <p><Link href="/contacts">Усі контакти →</Link></p>
            </div>
            <Map address={s.address} />
          </div>
          <p className="wrap copy">© {new Date().getFullYear()} {s.schoolName}</p>
        </footer>
      </body>
    </html>
  );
}
