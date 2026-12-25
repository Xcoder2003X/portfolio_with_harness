# Deployment notes

## Prerequisites
- Node.js 20+ and npm (frontend)
- Java 21 and Maven 3.9+ (backend)
- Docker + Docker Compose (container build)

## Environment variables
Copy `.env.example` values into your environment (or a local `.env` used by your shell/compose).

- `PORTFOLIO_CONTENT_PATH` — path to `content/portfolio.json` (backend reads on startup; fails fast if invalid).
- `PORTFOLIO_CV_PATH` — path to `content/cv.pdf`.
- `FRONTEND_ORIGIN` — allowed browser origin for CORS (must match the real frontend URL).
- `VITE_API_BASE_URL` — backend base URL used by the frontend (baked at build time).
- `CONTACT_TO` + `SMTP_*` — contact form delivery. If unset, contact sending cannot be delivered.

Never commit secrets. Keep `.env.example` updated when adding/changing env vars.

## Local development
Backend:
```bash
cd backend
# PowerShell example
$env:PORTFOLIO_CONTENT_PATH="../content/portfolio.json"
$env:PORTFOLIO_CV_PATH="../content/cv.pdf"
$env:FRONTEND_ORIGIN="http://localhost:5173"
mvn spring-boot:run
```

Frontend:
```bash
cd frontend
npm install
# VITE_API_BASE_URL defaults to http://localhost:8080
npm run dev
```

## Docker (clean build from scratch)
From the repo root:
```bash
docker compose build --no-cache
docker compose up
```

- Frontend: http://localhost:8081
- Backend API: http://localhost:8080/api/portfolio
- Content is mounted read-only from `./content` into the backend container.

For a real deployment, set:
- `FRONTEND_ORIGIN` to the deployed frontend origin (e.g. `https://your-domain.com`)
- `VITE_API_BASE_URL` to the deployed backend URL before building the frontend image
- SMTP/CONTACT_TO values via environment/secret manager

## Production notes
- Serve frontend over HTTPS; keep backend behind HTTPS/reverse proxy.
- Set CORS (`FRONTEND_ORIGIN`) to the exact frontend origin only.
- Mount/provide `content/portfolio.json` and `content/cv.pdf` as deployment artifacts (read-only).
- Contact form has honeypot + in-memory rate limit; use real SMTP credentials via env vars.
- Run checks before deploy:
  - `cd backend && mvn test`
  - `cd frontend && npm run build`
