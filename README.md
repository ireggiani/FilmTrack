# FilmTrack

FilmTrack is a full-stack app for cataloguing the films and series I watch, with ratings, posters and statistics, all presented as a windowed desktop that runs in the browser. I built it to replace a spreadsheet I'd outgrown, and as a project to practise building a complete application end to end: REST API, relational data model, schema migrations, testing and a non-trivial React UI.

![FilmTrack desktop with the Movies Collection and Statistics windows open](docs/screenshots/desktop.jpg)

<p>
  <img src="docs/screenshots/movies-filters.jpg" alt="Movies Collection filtered by genre, year and rating" width="49%">
  <img src="docs/screenshots/poster-search.jpg" alt="Adding a movie and choosing its poster from TMDB" width="49%">
</p>

## Features

- **Movies and Series collections**: add, edit and delete titles with genres, directors, actors, countries, year and rating. Filter by any of these and sort by any column.
- **Posters**: upload your own or search TMDB and pick one. Thumbnails are generated on the server.
- **Saved views**: store a set of filters and recall it in one click.
- **Statistics**: charts by genre, country, rating, director, actor and release year.
- **Desktop interface**: draggable, stackable and minimisable windows, a taskbar, a Start menu and configurable desktop icons and wallpaper.
- **Backup and restore**: download the database, or restore one. Uploads are integrity-checked and migrated, and the current data is snapshotted before anything is replaced.

## Tech stack

| Layer        | Technologies                                                                                                    |
| ------------ | --------------------------------------------------------------------------------------------------------------- |
| Frontend     | React 19, Vite, Sass, Recharts, react-draggable                                                                 |
| Backend      | Node.js, Express 5, Sequelize, Zod (request validation), Multer + Sharp (poster uploads and thumbnails), Helmet |
| Database     | SQLite, with numbered migrations applied at startup                                                             |
| Testing      | Jest + React Testing Library (frontend), `node:test` + Supertest (backend), TypeScript type checking via JSDoc  |
| External API | [TMDB](https://www.themoviedb.org/) for poster search                                                           |

## API

All endpoints return JSON. Invalid input returns `400` with `{ "error": "..." }`.

| Method                 | Endpoint                                                         | Description                                                                 |
| ---------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------- |
| GET, POST              | `/api/movies`                                                    | List movies (with their genres, directors, actors and countries) or add one |
| GET, PUT, DELETE       | `/api/movies/:id`                                                | Read, update or delete a movie                                              |
| POST, DELETE           | `/api/movies/:id/poster`                                         | Upload or remove a movie's poster                                           |
| POST                   | `/api/movies/:id/poster/tmdb`                                    | Set a poster from a TMDB result                                             |
| —                      | `/api/series/...`                                                | Same endpoints as movies, for series                                        |
| GET, POST, PUT, DELETE | `/api/genres`, `/api/directors`, `/api/actors`, `/api/countries` | Manage the lookup lists                                                     |
| GET, POST, PUT, DELETE | `/api/views`                                                     | Saved filter setups                                                         |
| GET                    | `/api/tmdb/search?query=...&type=movie\|tv`                      | Search TMDB for posters                                                     |
| GET                    | `/api/database/backup`                                           | Download the database                                                       |
| POST                   | `/api/database/restore`                                          | Restore from an uploaded database file                                      |

## Running it locally

**Requirements:** Node.js 20.19 or newer, and npm.

```bash
git clone https://github.com/ireggiani/FilmTrack.git
cd FilmTrack

# Install dependencies (root, backend and frontend)
npm install
npm install --prefix backend
npm install --prefix frontend

# Optional: add a TMDB API key to enable poster search
cp backend/.env.example backend/.env

# Start the backend and frontend with hot reload
npm run dev
```

Then open <http://filmtrack.localhost:5080>. The database is created in `data/` on first run.

To run the tests: `npm test`.

**Production build** (Linux/macOS): `./start_production.sh` builds the frontend, serves it from the backend and opens <http://filmtrack.localhost:5000>.

## Project structure

```
frontend/   React app (Vite)
backend/    Express API, Sequelize models and migrations
docs/       Technical notes on the frontend and backend
data/       Database, posters and backups (created on first run, not in git)
```

## License

[MIT](LICENSE)
