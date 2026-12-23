'use client';
import { useCallback, useEffect, useState } from 'react';
import { RESOURCES, SETTINGS_FIELDS } from '@/lib/fields';

async function api(url, method = 'GET', data) {
  const isForm = data instanceof FormData;
  const res = await fetch(url, { method, cache: 'no-store', headers: data && !isForm ? { 'Content-Type': 'application/json' } : undefined, body: data && !isForm ? JSON.stringify(data) : data });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(out.error || 'Помилка');
  return out;
}

function Field({ def: [name, label, type, o = {}], value, onChange, onError }) {
  const [busy, setBusy] = useState(false);
  const set = (v) => onChange(name, v);
  if (type === 'image' || type === 'file') {
    const upload = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const fd = new FormData(); fd.append('file', file);
      setBusy(true);
      try { set((await api('/api/upload', 'POST', fd)).url); onError(''); }
      catch (err) { onError(err.message); }
      setBusy(false);
    };
    return (
      <div className="field">
        <span>{label}{o.required && ' *'}</span>
        {value && (type === 'image' ? <img className="thumb" src={value} alt="" /> : <a href={value} target="_blank" rel="noopener">Відкрити поточний файл</a>)}
        <input type="file" aria-label={label} accept={type === 'image' ? 'image/jpeg,image/png,image/webp,image/gif' : 'application/pdf'} onChange={upload} />
        {busy && <small>Завантаження…</small>}
        {value && <button type="button" className="linklike" onClick={() => set('')}>Прибрати</button>}
      </div>
    );
  }
  const props = { name, value: value ?? '', required: o.required, maxLength: o.max, onChange: (e) => set(e.target.value) };
  return (
    <label>{label}{o.required && ' *'}
      {type === 'textarea' ? <textarea rows={4} {...props} />
        : type === 'select' ? <select {...props}><option value="">— оберіть —</option>{o.options.map((x) => <option key={x}>{x}</option>)}</select>
        : <input type={type === 'number' ? 'number' : type === 'date' ? 'date' : type === 'url' ? 'url' : 'text'} min={type === 'number' ? 0 : undefined} {...props} />}
    </label>
  );
}

function Editor({ fields, initial, onSave, onCancel }) {
  const [data, setData] = useState(initial);
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault(); setError(''); setMsg('');
    try { await onSave(data); setMsg('Збережено'); } catch (err) { setError(err.message); }
  }
  return (
    <form className="form panel" onSubmit={submit}>
      {fields.map((f) => <Field key={f[0]} def={f} value={data[f[0]]} onError={setError} onChange={(k, v) => setData((d) => ({ ...d, [k]: v }))} />)}
      {error && <p className="error" role="alert">{error}</p>}
      {msg && <p className="ok" role="status">{msg}</p>}
      <div><button className="btn">Зберегти</button> {onCancel && <button type="button" className="btn ghost" onClick={onCancel}>Скасувати</button>}</div>
    </form>
  );
}

const toForm = (x) => ({ ...x, date: x.date?.slice(0, 10) });

function Resource({ name }) {
  const { fields } = RESOURCES[name];
  const [items, setItems] = useState(null);
  const [edit, setEdit] = useState(null);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');
  const load = useCallback(() => api(`/api/${name}?q=${encodeURIComponent(q)}`).then(setItems).catch((e) => setError(e.message)), [name, q]);
  useEffect(() => { load(); }, [load]);

  if (edit) return <Editor fields={fields} initial={toForm(edit)} onCancel={() => { setEdit(null); load(); }}
    onSave={async (d) => {
      await api(edit._id ? `/api/${name}/${edit._id}` : `/api/${name}`, edit._id ? 'PUT' : 'POST', d);
      setEdit(null); load();
    }} />;

  async function remove(x) {
    if (!confirm('Видалити цей запис?')) return;
    try { await api(`/api/${name}/${x._id}`, 'DELETE'); load(); } catch (e) { setError(e.message); }
  }
  return (
    <>
      <div className="toolbar">
        <button className="btn" onClick={() => setEdit({})}>+ Додати</button>
        <input placeholder="Пошук…" aria-label="Пошук" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      {error && <p className="error">{error}</p>}
      {!items ? <p>Завантаження…</p> : !items.length ? <p className="muted">Записів немає.</p> : (
        <ul className="rows">{items.map((x) => (
          <li key={x._id}>
            <span>{x.title || x.name || x.question}</span>
            <span><button className="linklike" onClick={() => setEdit(x)}>Редагувати</button><button className="linklike danger" onClick={() => remove(x)}>Видалити</button></span>
          </li>
        ))}</ul>
      )}
    </>
  );
}

function SiteSettings() {
  const [data, setData] = useState(null);
  useEffect(() => { api('/api/settings').then(setData); }, []);
  return data ? <Editor fields={SETTINGS_FIELDS} initial={data} onSave={(d) => api('/api/settings', 'PUT', d)} /> : <p>Завантаження…</p>;
}

function Users({ me }) {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const load = useCallback(() => api('/api/users').then(setUsers).catch((e) => setError(e.message)), []);
  useEffect(() => { load(); }, [load]);
  const act = async (fn) => { try { setError(''); await fn(); load(); } catch (e) { setError(e.message); } };
  return (
    <>
      {error && <p className="error">{error}</p>}
      <ul className="rows">{users.map((u) => (
        <li key={u._id}>
          <span>{u.name} · {u.email} · <b>{u.role === 'admin' ? 'адміністратор' : 'користувач'}</b></span>
          {u._id !== me && <span>
            <button className="linklike" onClick={() => act(() => api(`/api/users/${u._id}`, 'PUT', { role: u.role === 'admin' ? 'user' : 'admin' }))}>{u.role === 'admin' ? 'Забрати права' : 'Зробити адміністратором'}</button>
            <button className="linklike danger" onClick={() => confirm('Видалити користувача?') && act(() => api(`/api/users/${u._id}`, 'DELETE'))}>Видалити</button>
          </span>}
        </li>
      ))}</ul>
    </>
  );
}

export default function Admin({ me }) {
  const tabs = [...Object.entries(RESOURCES).map(([k, r]) => [k, r.label]), ['settings', 'Інформація про школу'], ['users', 'Користувачі']];
  const [tab, setTab] = useState('news');
  return (
    <div className="wrap section">
      <h1>Адмін-панель</h1>
      <div className="admin">
        <nav>{tabs.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}</nav>
        <div>
          {tab === 'settings' ? <SiteSettings /> : tab === 'users' ? <Users me={me} /> : <Resource key={tab} name={tab} />}
        </div>
      </div>
    </div>
  );
}
