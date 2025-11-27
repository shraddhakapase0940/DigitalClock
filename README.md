# DigitalClock — React frontend + Express backend

This repository upgrades the original static Digital Clock into a small full-stack app:

- client/ — React + Vite frontend (migrated clock UI)
- server/ — Express backend with a small API endpoint

Quick start (Windows / PowerShell):

1. Install root dependencies and both packages:

```powershell
npm install
cd client; npm install; cd ..
cd server; npm install; cd ..
```

2. Start the development servers (client + server):

```powershell
npm run dev
```

3. Build client for production and start server:

```powershell
npm run build
npm start
```

Notes:
- In production `server` will serve static files from `client/dist` when `NODE_ENV` is set to `production`.
- The old static files (`index.html`, `script.js`, `style.css`) were left in the repo as a reference — the new React app is under `client/`.

New features
- The React clock now supports choosing different country/timezone options from the UI (Local, UTC, Los Angeles, New York, London, Berlin, Tokyo, Kolkata, Sydney).
- Backend endpoints:
	- GET /api/time — optional query parameter `tz` (e.g. `/api/time?tz=Europe/London`) returns JSON: { time: "HH:MM:SS", iso: "...", tz: "..." }
	- GET /api/timezones — returns a small list of supported timezones for clients that prefer the server to provide options.
