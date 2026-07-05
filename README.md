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

## Деплой

Готово до контейнеризації (Dockerfiles + `docker-compose.yml`), але сам деплой на конкретний хостинг — окреме рішення користувача.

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
| `server/.env` | `JWT_SECRET` | **Обов'язково в production.** Секрет для підпису auth-токенів (`openssl rand -base64 48`). Без нього — небезпечний dev-дефолт із попередженням у консолі |
| `client/.env` | `VITE_API_BASE_URL` | Лише якщо API на іншому origin, ніж клієнт (build-time) |

**Якщо клієнт і сервер деплояться окремо** (напр. клієнт на Vercel/Netlify, сервер на Render/Railway): встанови `VITE_API_BASE_URL` на повний URL API під час білду клієнта, і `CLIENT_URL` на сервері — на origin клієнта.

**SEO-ендпоінти** (сервер): `GET /sitemap.xml` (генерується з БД, з hreflang-альтернативами uk/en), `GET /robots.txt`.

## Акаунти й прогрес

Реєстрація/логін (`/api/auth/*`) — JWT у httpOnly-кукі (`SameSite=Lax`), паролі хешуються bcrypt-ом. Прогрес вивчення (`/api/progress/*`) — які кейси користувач позначив як вивчені, плюс агрегована статистика за методом/етапом. Кожна значуща дія (реєстрація, логін, невдалий логін, зміна прогресу) пише запис в `AuditLog`.

## Статус

Фази 0–7 (каркас, CubePlayer, дата-модель+API, LBL, CFOP Cross+F2L, OLL+PLL+тренажер, полірування, акаунти й прогрес) — завершено. Дивись бриф проєкту для повної дорожньої карти.
