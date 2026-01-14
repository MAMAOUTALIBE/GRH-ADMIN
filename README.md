# GRH-ADMIN

This repository now holds a single-page React experience in `frontend/` and a newly scaffolded Django backend in `backend/`.

## Frontend
- Lives under `frontend/react/template/`, which is the supplied Vite + React 19.2 admin template.
- Entry point: `src/main.tsx` wires Redux + React Router, loads Bootstrap/font assets, and renders `ALLRoutes` defined in `feature-module/routes/router.tsx`.
- Styles, icons, and shared helpers live in `src/style/*`, `src/core/*`, and feature modules (`feature-module/components`, `feature-module/feathure-components`).
- Run with `npm install` + `npm run dev` inside `frontend/react/template`.

## Backend
- Placed in `backend/` with `manage.py` and a `config/` Django project that exposes `api/v1/` in `config/urls.py`.
- Apps beneath `backend/apps/` cover the intended domains: `core`, `employees`, `leaves`, `absences`, and `trainings`.
- Each app has minimal `models`, `admin`, `views`, and `urls` so you can extend them later; `apps/core/api_urls.py` aggregates app endpoints plus a health check.
- Default database: SQLite (`db.sqlite3`, created when you run migrations).
- Start backend with a virtual environment and `python manage.py runserver`.

## React ↔ Django Integration Points
1. **API base path:** `config/urls.py` mounts all services under `/api/v1/`; React can consume these from `frontend/react/template/src/environment.tsx` by adjusting `base_path` (currently `/`).
2. **Data endpoints:** Placeholder views such as `/api/v1/employees/`, `/api/v1/leaves/`, `/api/v1/absences/`, and `/api/v1/trainings/` return JSON lists that Redux/feature components can fetch and display.
3. **Health check:** `/api/v1/health/` lets the frontend verify the backend is ready before driving auth/session flows.
4. **Future work:** Build a service layer inside `frontend/react/template/src/core/` that pins the API base URL from `environment.tsx` and uses `fetch`/`axios` to interact with the Django endpoints.

## Next steps
- Install dependencies in both directories (React + Django) and run their respective servers.
- Decide how to proxy API calls from Vite to Django in development (e.g., Vite proxy + Django CORS).
- Expand Django apps with serializers/views as you blend them with the React UI.
- Localisation : React utilise désormais `I18nProvider` (`src/core/i18n/index.ts`) avec un dictionnaire français. Ajoute d’autres clés puis remplace les textes statiques par `t("chemin.cle")` pour traduire d’autres pages.

## Scripts utiles
- **Backend (Django)** : `backend/scripts/start.sh` active le virtuel `backend/.venv`, se place dans `backend/` et lance `python manage.py runserver`. Tu peux le lancer depuis la racine du dépôt avec `bash backend/scripts/start.sh`.
- **Frontend (React/Vite)** : `frontend/react/template/scripts/dev.sh` installe `node_modules` si nécessaire et déclenche `npm run dev` depuis `frontend/react/template/`. Sers-t’en pour démarrer le serveur Vite (`bash frontend/react/template/scripts/dev.sh`).
