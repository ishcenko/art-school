import Link from 'next/link';
import { list, settings } from '@/lib/data';
export const metadata = { title: 'Вступникам' };

export default async function Page() {
  const [s, courses, faqs] = await Promise.all([settings(), list('courses'), list('faqs')]);
  return (
    <div className="wrap narrow section">
      <h1>Вступникам</h1>
      <section id="program">
        <h2>Програма і вартість</h2>
        <div className="scroll"><table>
          <thead><tr><th>Курс</th><th>Вік</th><th>Рівень</th><th>Тривалість</th><th>Вартість</th></tr></thead>
          <tbody>{courses.map((c) => (
            <tr key={c._id}><td><Link href={`/courses/${c._id}`}>{c.title}</Link></td><td>{c.age}</td><td>{c.level}</td><td>{c.duration}</td><td>{c.price}</td></tr>
          ))}</tbody>
        </table></div>
      </section>
      <section id="requirements">
        <h2>Вимоги до вступників</h2>
        <h3>Вік і початковий рівень</h3><p className="pre">{s.requirements}</p>
        <h3>Необхідні документи</h3><p className="pre">{s.documents}</p>
      </section>
      <section id="enroll"><h2>Як записатися на курс</h2><p className="pre">{s.enrollment}</p></section>
      <section id="faq">
        <h2>Часті запитання</h2>
        {faqs.map((f) => <details key={f._id}><summary>{f.question}</summary><p className="pre">{f.answer}</p></details>)}
      </section>
      <p><Link className="btn" href="/contacts">Зв&apos;язатися з нами</Link></p>
    </div>
  );
}
