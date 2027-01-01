export const QUESTIONS = [
  {
    key: "struggle",
    prompt: "What's your biggest struggle waking up?",
    options: [
      "I snooze too many times",
      "I fall back asleep",
      "I wake up groggy",
      "I'm late getting ready",
    ],
  },
  {
    key: "snooze",
    prompt: "How many times do you usually hit snooze?",
    options: ["Never", "1-2 times", "3-5 times", "6+ times"],
  },
  {
    key: "wake_time",
    prompt: "What time do you usually need to be up?",
    options: ["Before 6:00", "6:00-7:00", "7:00-8:00", "After 8:00"],
  },
  {
    key: "goal",
    prompt: "What would help your mornings most?",
    options: [
      "Getting up on the first alarm",
      "Staying on track while getting ready",
      "Building a steady streak",
      "Being on time",
    ],
  },
] as const;

export type QuestionKey = (typeof QUESTIONS)[number]["key"];

export type Answers = Partial<Record<QuestionKey, string>>;

export const TESTFLIGHT_URL = "https://testflight.apple.com/join/WqVpGNaR";
export const INSTAGRAM_URL = "https://www.instagram.com/wakio670/";
