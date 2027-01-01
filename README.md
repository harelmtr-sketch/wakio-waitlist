# Wakio waitlist

Static landing page for [getwakio.com](https://getwakio.com). Visitors take a four-question quiz, then join the early-access list.

## Local preview

No build step. Serve the repo root:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Vercel

Connect this GitHub repo in Vercel and use:

- Framework Preset: **Other**
- Root Directory: `.`
- Build Command: leave empty
- Output Directory: leave empty (or `.`)
- Install Command: leave empty

Vercel will serve `index.html` and the static assets as-is. No environment variables are required.

Point the `getwakio.com` domain at the Vercel project after the first deploy.

## Waitlist storage

Public Supabase config lives in `config.js`. The publishable key is meant to be public. Row Level Security allows insert only.

Each signup inserts one row into `public.wakio_waitlist`:

```json
{
  "email": "you@email.com",
  "source": "landing",
  "answers": {
    "struggle": "I snooze too many times",
    "snooze": "1-2 times",
    "wake_time": "7:00-8:00",
    "goal": "Being on time"
  }
}
```

Duplicate emails (`409` / Postgres `23505`) are treated as success. Signups are read in the Supabase dashboard.

## Assets

- `assets/og.jpg` — link preview image
- `assets/icon.png` — mug icon cropped from the app icon
- `assets/hero-day.jpg` — sky photo graded to the yellow sunrise look
- `assets/hero-dawn.jpg` — dawn sky photo graded to the same warm look
