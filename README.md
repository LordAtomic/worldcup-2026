# ⚽ FIFA World Cup 2026 Hub

A modern, mobile-first World Cup 2026 companion. All match times shown in **IST (UTC+5:30)**.

## Features

- **Day-wise schedule** — all 104 matches grouped by IST day, with search, group & live filters
- **3D World Cup trophy** — real FBX model with PBR textures (react-three-fiber)
- **Live scores & countdowns** — auto-refreshing scoreboard, per-match countdown timers
- **Match pages** — lineups, goals, commentary, win probability, betting odds, **live venue weather**
- **Standings** — group tables with qualifier highlighting
- **Knockout bracket**, **48 teams** with flags, **tournament leaders**
- **Favorites + notifications** — star teams, get browser reminders before kickoff
- **Football trivia** with a Lottie celebration
- **World Cup countdown** — flip-clock to the opening match

## Stack

Next.js 16 (App Router) · TypeScript · Tailwind v4 · react-three-fiber · lottie-react

## Data sources (all free, no API key)

- ESPN unofficial soccer API — fixtures, scores, standings, lineups
- Open-Meteo — venue weather
- Open Trivia DB — football trivia
- flagcdn.com — country flags

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deploy on Coolify (Docker)

This repo ships a production `Dockerfile` using Next.js **standalone** output.

1. In Coolify, create a new **Application** → **Public/Private Repository**.
2. Point it at this repo.
3. Build pack: **Dockerfile** (Coolify auto-detects the `Dockerfile` at the root).
4. Set the exposed port to **3000**.
5. (Optional) Set env var `NEXT_PUBLIC_BASE_URL` to your public URL, e.g. `https://wc26.example.com`.
6. Deploy.

The container runs as a non-root user on port 3000 and serves the standalone server (`node server.js`).

### Build & run locally with Docker

```bash
docker build -t wc2026 .
docker run -p 3000:3000 wc2026
```
