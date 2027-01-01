# Wakio waitlist

Landing page for Wakio, an iOS morning-routine alarm. Visitors take a four-question quiz, then join the early-access list.

## Local preview

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Waitlist storage

The publishable Supabase key is public. Row Level Security allows insert only.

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

Duplicate emails (`409` / Postgres `23505`) are treated as success.

Do not write test rows. If an insert must be tested, use source `preview-test`.

## Assets

- `src/fonts/Figtree.ttf` — app typeface
- `public/brand/app-icon.png` — app icon
- `public/screens/g1.jpg` — original app screenshot sheet; the hero shows the home screen panel
- `public/og.jpg` — link preview image
