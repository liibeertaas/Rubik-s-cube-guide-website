# Cubic

Двомовний (uk/en) інтерактивний гайд зі збирання кубика Рубіка. MERN-монорепо: `client` (React + Vite), `server` (Express + Mongoose), `shared` (спільні типи).

## Розробка

```bash
npm install
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:4000 (health-check: `/api/health`)

Скопіюй `server/.env.example` у `server/.env` і вкажи свій `MONGO_URI`, якщо потрібен окремий інстанс MongoDB.

## Структура

```
/client   — React + Vite (TypeScript), react-router, i18next, Tailwind
/server   — Express + Mongoose (TypeScript)
/shared   — спільні типи (нотація, локалізація, схеми кейсів)
```

## Деплой → Render (безкоштовно, один сервіс)

Найпростіший безкоштовний варіант — **один Render Web Service**, де Express роздає і зібраний фронт, і `/api` з того ж origin. Це обов'язково для нашої auth-кукі (`SameSite=Lax`): якщо клієнт і сервер на різних доменах, кука не надсилатиметься і логін зламається. БД — безкоштовний **MongoDB Atlas M0**.

1. **Atlas**: створи безкоштовний кластер M0, візьми connection string. У *Network Access* дозволь `0.0.0.0/0` (Render не має статичного IP).
2. **Render**: New → Blueprint → вкажи цей репозиторій. `render.yaml` уже описує сервіс (build/start/health-check, `JWT_SECRET` генерується автоматично).
3. Встанови `MONGO_URI` = рядок Atlas.
4. Після першого деплою встанови `CLIENT_URL` = виданий `https://<name>.onrender.com` і передеплой (для CORS-origin).
5. **Сід БД** (один раз): локально впиши той самий Atlas-рядок у `server/.env` як `MONGO_URI`, потім `npm run seed`. Сід ідемпотентний (upsert), тож повторний запуск безпечний.

**Непублічність:** сайт за замовчуванням *unlisted* — `robots.txt` віддає `Disallow: /`, а в HTML стоїть `<meta name="robots" content="noindex">`. Просто не поширюй URL. Щоб зробити сайт публічно-індексованим, встанови env `SITE_PUBLIC=true` і прибери `noindex` з `client/index.html`.

**Холодний старт:** безкоштовний Render засинає після ~15 хв неактивності; перший запит після сну — ~30–60 с. Для демо прийнятно.

> Один сервіс визначається автоматично: якщо поряд є зібраний `client/dist`, сервер роздає його + SPA-fallback. У docker/nginx-схемі нижче цього каталогу в образі сервера нема, тож там статику роздає nginx.

## Деплой → Docker (локальна prod-подібна перевірка)

Готово до контейнеризації (Dockerfiles + `docker-compose.yml`).

**Локальна production-подібна перевірка:**

```bash
docker compose up --build
```

- Client (nginx, роздає білд + проксі `/api`, `/sitemap.xml`, `/robots.txt` на сервер): http://localhost:8080
- Server: http://localhost:4000
- MongoDB: контейнер `mongo`, том `mongo-data`

> ⚠️ Dockerfiles не протестовані реальним білдом у цьому середовищі (Docker тут недоступний) — перед реальним деплоєм прожени `docker compose build` і перевір, що обидва образи збираються.

**Змінні середовища:**

| Де | Змінна | Призначення |
|---|---|---|
| `server/.env` | `PORT` | Порт Express (дефолт 4000) |
| `server/.env` | `MONGO_URI` | Рядок підключення MongoDB |
| `server/.env` | `CLIENT_URL` | Origin клієнта для CORS |
| `server/.env` | `JWT_SECRET` | **Обов'язково в production** — інакше сервер відмовляється стартувати. Секрет для підпису auth-токенів (`openssl rand -base64 48`) |
| `server/.env` | `CLIENT_DIST` | Необов'язково. Шлях до зібраного фронту; за замовчуванням `client/dist` від cwd. Якщо існує — сервер роздає SPA (one-origin) |
| `server/.env` | `SITE_PUBLIC` | `true` → `robots.txt` дозволяє індексацію. За замовчуванням unlisted (`Disallow: /`) |
| `client/.env` | `VITE_API_BASE_URL` | Лише якщо API на іншому origin, ніж клієнт (build-time) |

**Якщо клієнт і сервер деплояться окремо** (напр. клієнт на Vercel/Netlify, сервер на Render/Railway): встанови `VITE_API_BASE_URL` на повний URL API під час білду клієнта, і `CLIENT_URL` на сервері — на origin клієнта. **Увага:** роздільна схема несумісна з нашою `SameSite=Lax` кукою — довелося б переходити на `SameSite=None`, тож для auth рекомендований one-origin (Render вище).

**SEO-ендпоінти** (сервер): `GET /sitemap.xml` (генерується з БД, з hreflang-альтернативами uk/en), `GET /robots.txt`.

## Акаунти й прогрес

Реєстрація/логін (`/api/auth/*`) — JWT у httpOnly-кукі (`SameSite=Lax`), паролі хешуються bcrypt-ом. Прогрес вивчення (`/api/progress/*`) — які кейси користувач позначив як вивчені, плюс агрегована статистика за методом/етапом. Кожна значуща дія (реєстрація, логін, невдалий логін, зміна прогресу) пише запис в `AuditLog`.

## Статус

Фази 0–7 (каркас, CubePlayer, дата-модель+API, LBL, CFOP Cross+F2L, OLL+PLL+тренажер, полірування, акаунти й прогрес) — завершено. Дивись бриф проєкту для повної дорожньої карти.
