# Frontend setup

```bash
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install react-router-dom tailwindcss @tailwindcss/vite
```

Then copy these from this package into the new `frontend` folder, replacing what is there:
`src/` (delete the template's App.css and assets first), `index.html`, `vite.config.js`, `.env.example`.

```bash
cp .env.example .env
npm run dev
```

Public site: http://localhost:5173
Admin panel: http://localhost:5173/admin  (login with ADMIN_EMAIL / ADMIN_PASSWORD from the backend .env)

Backend .env must have CLIENT_URL=http://localhost:5173 (exactly, so cookies and CORS work).
