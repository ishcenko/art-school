# Сайт художньої школи

Next.js (React) · Node.js · MongoDB · REST API · JWT

## Запуск через Docker (найпростіше)
1. Скопіюйте `.env.example` у `.env`, заповніть `JWT_SECRET` та `ADMIN_PASSWORD`.
2. `docker compose up -d --build`
3. `docker compose exec app npm run seed` (адміністратор і демо-дані)
4. Відкрийте http://localhost:3000, увійдіть з `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

## Запуск без Docker
Потрібні Node.js 22 та MongoDB (локальна або MongoDB Atlas).
1. Створіть `.env`, як описано вище, і вкажіть `MONGODB_URI`.
2. `npm ci && npm run seed`
3. `npm run dev` (розробка) або `npm run build && npm start` (робочий режим)

## Сторінки
`/` головна · `/teachers` · `/news` (новини та події, пошук) · `/courses` · `/admissions` ·
`/schedule` · `/contacts` · `/login` · `/register` · `/admin` · сторінка 404

## API
| Метод | Адреса | Доступ |
|---|---|---|
| GET | `/api/{ресурс}?q=&limit=` , `/api/{ресурс}/{id}` | усі |
| POST, PUT, DELETE | `/api/{ресурс}[/{id}]` | адміністратор |
| GET / PUT | `/api/settings` | усі / адміністратор |
| POST | `/api/auth/register`, `/login`, `/logout`; GET `/api/auth/me` | усі |
| POST | `/api/upload` (поле `file`, до 8 МБ) | адміністратор |
| GET, PUT, DELETE | `/api/users[/{id}]` | адміністратор |

Ресурси: `news`, `events`, `teachers`, `courses`, `partners`, `schedule`, `gallery`, `faqs`.
Авторизація: cookie після входу або заголовок `Authorization: Bearer <token>`.

## Перед запуском сайту
- Замініть демо-тексти, зображення, лічильники, контакти, адресу та статут в адмін-панелі.
- Назва вкладки браузера задається в `app/layout.js`.
- На хостингу з HTTPS встановіть `COOKIE_SECURE=true`.
- Файли зберігаються в папці `uploads/`: потрібен постійний диск (на Vercel без зовнішнього сховища не працюватиме).
- Робіть резервні копії бази та `uploads/`.
