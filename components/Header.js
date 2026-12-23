'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import Socials from './Socials';

const LINKS = [['/', 'Головна'], ['/teachers', 'Про викладачів'], ['/news', 'Новини та події'], ['/courses', 'Курси']];
const ADMISSIONS = [['program', 'Програма і вартість'], ['requirements', 'Вимоги'], ['enroll', 'Як записатися'], ['faq', 'Часті запитання']];

export default function Header({ settings: s, user }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const router = useRouter();
  const link = (href, label) => (
    <Link key={href} href={href} className={path === href ? 'active' : ''} onClick={() => setOpen(false)}>{label}</Link>
  );
  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/'); router.refresh();
  }
  return (
    <header>
      <div className="topbar"><div className="wrap">
        <span>{s.phone && <a href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</a>}{s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}</span>
        <span>
          <Socials s={s} />
          {user ? (<>
            {user.role === 'admin' ? <Link href="/admin">Адмін-панель</Link> : <span>{user.name}</span>}
            <button className="linklike" onClick={logout}>Вийти</button>
          </>) : (<><Link href="/login">Увійти</Link><Link href="/register">Реєстрація</Link></>)}
        </span>
      </div></div>
      <div className="wrap navrow">
        <Link href="/" className="logo"><img src={s.logo || '/logo.svg'} alt="" width="40" height="40" />{s.schoolName}</Link>
        <button className="burger" aria-expanded={open} aria-label="Меню" onClick={() => setOpen(!open)}>☰</button>
        <nav className={open ? 'open' : ''}>
          {LINKS.map(([h, l]) => link(h, l))}
          <div className="drop">
            {link('/admissions', 'Вступникам ▾')}
            <div className="menu">
              {ADMISSIONS.map(([id, l]) => <Link key={id} href={`/admissions#${id}`} onClick={() => setOpen(false)}>{l}</Link>)}
            </div>
          </div>
          {link('/schedule', 'Режим роботи')}
          {link('/contacts', 'Контакти')}
        </nav>
      </div>
    </header>
  );
}
