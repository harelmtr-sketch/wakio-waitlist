# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

The product is an iOS app. This repository is its public waitlist website. Inferred from the brief and the incumbent landing page.

## Users

People who struggle to get out of bed and stay on track in the morning. Most waitlist visitors arrive from the Instagram bio link on a phone. Inferred from the brief.

The site owner is choosing among visual directions before any production change.

## Product Purpose

Wakio is an iOS wake-up and morning-routine alarm. One alarm starts the morning, then a countdown runs for each step. A missed check-in rings again.

The waitlist site’s job is to explain that mechanism, collect four quiz answers, and take an email for early access. Success is a completed waitlist signup, with the TestFlight beta as a secondary path.

## Positioning

One alarm, then a countdown for each step of the morning. Miss a check-in and it rings again.

## Operating Context

- Waitlist flow: hero, four quiz questions shown one at a time (progress 1/4 to 4/4, auto-advance, Back), email step, success.
- Quiz answers stored with the signup: struggle, snooze, wake_time, goal.
- Signups insert into Supabase `public.wakio_waitlist` with `{email, source:'landing', answers}`.
- Duplicate emails are treated as success.
- TestFlight: `https://testflight.apple.com/join/WqVpGNaR`
- Instagram: `https://www.instagram.com/wakio670/`
- Production site: `https://wakio-waitlist.vercel.app` and `https://getwakio.com`
- Production branch `main` must stay unchanged until the owner picks a style.

## Capabilities and Constraints

Confirmed quiz questions and answers, from the live site:

1. What's your biggest struggle waking up? — I snooze too many times / I fall back asleep / I wake up groggy / I'm late getting ready
2. How many times do you usually hit snooze? — Never / 1-2 times / 3-5 times / 6+ times
3. What time do you usually need to be up? — Before 6:00 / 6:00-7:00 / 7:00-8:00 / After 8:00
4. What would help your mornings most? — Getting up on the first alarm / Staying on track while getting ready / Building a steady streak / Being on time

Keep the quiz, Supabase insert, and TestFlight link working exactly as today.

Never use the word “companion”.

Do not write junk waitlist rows during testing. If an insert must be tested, use source `preview-test`.

## Brand Commitments

- Name: Wakio
- App icon: `app-icon-build126.png` (yellow mug)
- Typeface: Figtree
- Palette named in the brief: white `#FFFFFF`, light gray `#F4F6F5`, text `#1A1B1F`, button yellow `#FFCB2F`, sky gradient `#FFD660` to `#FEFCE7` at the top only
- Voice of the current site: short, plain, specific

## Evidence on Hand

- Live waitlist copy and quiz in the incumbent `index.html` / `app.js`
- Real iPhone app screenshots: g1.jpg through g6.jpg
- App icon and Figtree from the brand asset archive
- No testimonials, press, or user counts on hand. Do not invent them.

## Product Principles

- Show the real app, not a generic alarm illustration.
- Keep the path from Instagram tap to email short.
- Preserve working signup behavior while the owner compares looks.

## Accessibility

Text contrast at least 4.5:1. Mobile-first. Respect prefers-reduced-motion.

## Open decisions

The owner will pick one of the preview styles. Production stays on the current design until then.
