import type { Answers } from "@/lib/quiz";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const WAKIO_CONFIG = {
  supabaseUrl: "https://oglzppvvhedrynmkdewf.supabase.co",
  supabaseKey: "sb_publishable_o3O-w-b1w5Dt7YDKeifvlA_A5eFLK_B",
  source: "landing",
};

export function isValidEmail(email: string) {
  return EMAIL_RE.test(email);
}

function isDuplicate(status: number, body: { code?: string; message?: string } | null) {
  if (status === 409) return true;
  if (!body) return false;
  return body.code === "23505" || String(body.message || "").includes("23505");
}

export async function submitWaitlist(email: string, answers: Answers) {
  const response = await fetch(`${WAKIO_CONFIG.supabaseUrl}/rest/v1/wakio_waitlist`, {
    method: "POST",
    headers: {
      apikey: WAKIO_CONFIG.supabaseKey,
      Authorization: `Bearer ${WAKIO_CONFIG.supabaseKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      email,
      source: WAKIO_CONFIG.source || "landing",
      answers: {
        struggle: answers.struggle,
        snooze: answers.snooze,
        wake_time: answers.wake_time,
        goal: answers.goal,
      },
    }),
  });

  let body: { code?: string; message?: string } | null = null;
  if (!response.ok) {
    try {
      body = await response.json();
    } catch {
      body = null;
    }
  }

  if (response.ok || isDuplicate(response.status, body)) {
    return { ok: true as const };
  }

  return { ok: false as const };
}
