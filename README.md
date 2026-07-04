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

## Статус

Фаза 0 (каркас) — завершено. Дивись бриф проєкту для дорожньої карти фаз.
