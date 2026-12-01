# Reelio – React Movie App

React 19 + Vite + Tailwind CSS v4 + React Router + Zustand, powered by the TMDB API.

## Pages
- `/` – popular movies
- `/movies` – browse movies with search, genre filter, sorting and "Load more"
- `/movies/:id` – movie info page (backdrop, rating, genres, overview, trailer, cast)

## Run locally
```bash
npm install
cp .env.example .env     # then paste your TMDB Read Access Token
npm run dev
```

`.env` needs:
```
TMDB_API_URL=https://api.themoviedb.org/3
TMDB_TOKEN=your_tmdb_read_access_token_here
```
Restart `npm run dev` after editing `.env`.

## How it works
The browser never talks to TMDB directly. It calls `/api/tmdb?path=/movie/popular`:
- on Vercel, `api/tmdb.js` (serverless function) adds the token and forwards the request;
- locally, the Vite dev proxy in `vite.config.js` does the same.

The token is never bundled into the frontend.

## Deploy on Vercel
1. Push the project to GitHub (`.env` is git-ignored, so your token stays private).
2. Import the repo in Vercel (Vite preset, build `npm run build`, output `dist`).
3. Under **Project -> Settings -> Environment Variables** add `TMDB_TOKEN` (and optionally `TMDB_API_URL`).
   Enable it for Production, Preview and Development.
4. **Redeploy** (Deployments -> ... -> Redeploy). Variables only apply to new deployments.

`vercel.json` rewrites every non-API route to `index.html` so refreshing `/movies/123` works.
