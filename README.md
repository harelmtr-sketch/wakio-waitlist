# Wakio waitlist

Landing page for Wakio, an iOS morning-routine alarm. Visitors take a four-question quiz, then join the early-access list.

Production stays on `main` until a redesign is chosen. Style previews live on the preview branch.

## Preview styles

The preview deployment has a style switcher and direct links:

- Style 1, match the app: `/?style=1` or `/1`
- Style 2, dark mode: `/?style=2` or `/2`
- Style 3, warm glow: `/?style=3` or `/3`
- Style 4, lock screen: `/?style=4` or `/4`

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
- `public/screens/` — real iPhone app screenshots
- `public/og.jpg` — link preview image
