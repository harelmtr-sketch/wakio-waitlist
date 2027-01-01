export const STYLE_IDS = ["1", "2", "3", "4"] as const;

export type StyleId = (typeof STYLE_IDS)[number];

export const STYLES: Record<
  StyleId,
  { id: StyleId; name: string; short: string; blurb: string }
> = {
  "1": {
    id: "1",
    name: "Match the app",
    short: "App",
    blurb: "White page, sky band at the top, yellow button.",
  },
  "2": {
    id: "2",
    name: "Dark mode",
    short: "Dark",
    blurb: "Dark page with a yellow accent.",
  },
  "3": {
    id: "3",
    name: "Warm glow",
    short: "Glow",
    blurb: "Warm off-white page with a soft glow.",
  },
  "4": {
    id: "4",
    name: "Lock screen",
    short: "Lock",
    blurb: "The alarm time leads, the way the morning starts.",
  },
};

export function parseStyle(value: string | string[] | undefined): StyleId {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "2" || raw === "3" || raw === "4") return raw;
  return "1";
}
