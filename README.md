# Weekly Class Schedule Dashboard

A full-stack web application for managing weekly class/appointment schedules for small businesses. Originally based on a [Figma Community design](https://www.figma.com/design/nIyi8jXsRzLbEwallUlAKG/Weekly-Class-Schedule-Dashboard--Community-).

## Features

- **Business type** — On sign-up you choose your type of business (clinic, salon, school, gym, law firm, workshop… or a custom one) and the whole app adopts its vocabulary (Doctor/Paciente/Consulta, Estilista/Cliente/Cita, Tutor/Estudiante/Clase…). Editable later in Configuración
- **Dashboard** — Weekly and daily views of scheduled appointments
- **Employee Management** — Add, edit, delete employees with custom schedules, working days, and color coding
- **Client Management** — Add, edit, delete clients and assign them to employees
- **Appointments** — Create, reschedule, and remove appointments with employee/client assignment, notes, and Zoom links
- **Authentication** — Register/login with JWT-based auth
- **Business Config** — Configure business info, notification email, and email templates
- **Calendar Sync** — Google and Outlook calendar integration with OAuth and event sync
- **Notifications** — Email (SMTP), WhatsApp (Cloud API) and Telegram (bot), each with a built-in test button and per-appointment delivery results
- **Automatic reminders** — Templates "2 days before" and "same day" are sent by a background scheduler (from `REMINDER_START_HOUR`, default 8, server time) through every enabled channel

## Tech Stack

| Layer    | Technology                                                                 |
| -------- | -------------------------------------------------------------------------- |
| Frontend | React 18, TypeScript, Vite, React Router, Tailwind CSS v4, MUI, Radix UI   |
| Backend  | Express 5, PostgreSQL (pg), JWT, bcryptjs                                  |
| UI       | shadcn/ui components, Lucide icons, Recharts, react-dnd, date-fns          |

## Getting Started

```bash
npm install
cp .env.example .env     # y ajusta DATABASE_URL, JWT_SECRET…
docker compose up -d db  # PostgreSQL en contenedor (o: podman compose up -d db)
npm run dev          # start Vite dev server (frontend on :5173)
npm run server      # start Express API server (backend on :3001)
npm run dev:all     # start both concurrently
npm run build       # build for production
```

The Express server also serves the built frontend from `dist/` when available.

### Environment variables

Create a `.env` file in the project root with the OAuth credentials you want to use:

```
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:3001/api/calendar/google/callback
OUTLOOK_CLIENT_ID=your-outlook-client-id
OUTLOOK_CLIENT_SECRET=your-outlook-client-secret
OUTLOOK_REDIRECT_URI=http://localhost:3001/api/calendar/outlook/callback
FRONTEND_URL=http://localhost:5173
JWT_SECRET=your-jwt-secret
```

The server loads environment variables automatically using `dotenv`.

## Project Structure

```
src/
  app/
    App.tsx              — Root app with routing and state management
    pages/               — Dashboard, Employees, Clients, Config, Auth pages
    components/          — CalendarGrid, modals, Header, Sidebar, shadcn/ui primitives
    services/api.ts      — API client
    context/AuthContext   — Auth state provider
    types/index.ts       — TypeScript interfaces
server/
  index.js               — Express entry point
  db.js                  — SQLite schema and connection
  routes/                — Auth and CRUD API routes
  middleware/auth.js     — JWT middleware
```

## License

MIT

### Notification channels

Each business has its own configuration, entered by its manager (the main account) in Configuración: all notifications are sent from those accounts and keys. Access users can send notifications but cannot view or change the credentials, send channel tests or connect calendars.

- **Email**: SMTP host/port/user/password (use an app password for Gmail). Use *Probar email* to verify.
- **WhatsApp**: Cloud API `Phone Number ID` + access token. Meta only allows free text inside the 24 h window; for reminders to any client create an approved template with 5 body variables (client, professional, day, time, business) and put its name in the config. Webhook URL for Meta is shown in Configuración.
- **Telegram**: create a bot with @BotFather, paste the token, save. Copy each client's link (🔗 button in Clientes), the client opens it and presses *Start*, then press *Sincronizar vínculos*.

Optional env vars: `REMINDER_START_HOUR`, `WHATSAPP_API_VERSION`, `DB_PATH`.

### Base de datos (PostgreSQL en Docker)

La base de datos corre en el contenedor `admore-db` y sus datos se guardan en el volumen `admore_pgdata`. El servidor crea las tablas al arrancar. Antes de empezar, copia `.env.example` a `.env` y cambia las claves.

```bash
docker compose up -d --build   # base de datos + app en http://localhost:3001
docker compose up -d db        # solo la base de datos (para desarrollar con npm)
docker compose stop            # detener (los datos se conservan)
```

Con Podman usa `podman compose` (requiere `podman-compose`). Para aplicar cambios de código con `podman-compose` añade `--force-recreate` (`podman compose up -d --build --force-recreate`); sin él sigue corriendo el contenedor anterior. Tras reiniciar el equipo con Podman: `podman start admore-db admore-app`.

Para desarrollar con `npm run server`, detén antes la app del contenedor (`podman stop admore-app` o `docker compose stop app`), porque ambas usan el puerto 3001.

No uses `docker compose down -v`: borra el volumen con todos los datos. `POSTGRES_PASSWORD` solo se aplica al crear el volumen por primera vez.

Copia de seguridad: `docker exec admore-db pg_dump -U admore admore > respaldo.sql` (o `podman exec`).

Si tienes datos de la versión anterior (SQLite, `server/schedule.db`):

```bash
npm install --no-save better-sqlite3
npm run db:migrate-sqlite            # o: ... -- ruta/a/schedule.db
```

El script es repetible (no duplica filas) y conserva los ids originales.
