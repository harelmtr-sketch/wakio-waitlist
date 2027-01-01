"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/fade-in";
import { IphoneMockup } from "@/components/iphone-mockup";
import {
  INSTAGRAM_URL,
  QUESTIONS,
  TESTFLIGHT_URL,
  type Answers,
  type QuestionKey,
} from "@/lib/quiz";
import type { StyleId } from "@/lib/styles";
import { isValidEmail, submitWaitlist } from "@/lib/waitlist";

type Step = "hero" | "quiz" | "signup" | "success";

const SCREEN_BY_STYLE: Record<StyleId, { src: string; alt: string }> = {
  "1": {
    src: "/screens/home.jpg",
    alt: "Wakio home screen showing a 6:00 alarm and the first morning step, Workout.",
  },
  "2": {
    src: "/screens/timer.jpg",
    alt: "Wakio countdown screen for Get dressed, with 10:00 remaining.",
  },
  "3": {
    src: "/screens/ready.jpg",
    alt: "Wakio finish screen reading You’re ready, with a 3-day streak.",
  },
  "4": {
    src: "/screens/home.jpg",
    alt: "Wakio home screen showing a 6:00 alarm and Ready by 7:15.",
  },
};

export function WaitlistFlow({ style }: { style: StyleId }) {
  const [step, setStep] = useState<Step>("hero");
  const [quizIndex, setQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [advancing, setAdvancing] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const question = QUESTIONS[quizIndex];
  const screen = SCREEN_BY_STYLE[style];
  const emailRef = useRef<HTMLInputElement>(null);

  const progress = useMemo(() => `${quizIndex + 1}/4`, [quizIndex]);

  useEffect(() => {
    const colors: Record<StyleId, string> = {
      "1": "#ffffff",
      "2": "#1a1b1f",
      "3": "#f7f4ee",
      "4": "#ffffff",
    };
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "theme-color");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", colors[style]);
  }, [style]);

  useEffect(() => {
    if (step === "signup") emailRef.current?.focus();
  }, [step]);

  function startQuiz() {
    setQuizIndex(0);
    setStep("quiz");
    window.scrollTo(0, 0);
  }

  function choose(label: string) {
    if (advancing) return;
    const key = question.key as QuestionKey;
    setAdvancing(true);
    setAnswers((prev) => ({ ...prev, [key]: label }));
    window.setTimeout(() => {
      setAdvancing(false);
      if (quizIndex < QUESTIONS.length - 1) {
        setQuizIndex((value) => value + 1);
      } else {
        setStep("signup");
      }
      window.scrollTo(0, 0);
    }, 140);
  }

  function quizBack() {
    if (quizIndex === 0) {
      setStep("hero");
      window.scrollTo(0, 0);
      return;
    }
    setQuizIndex((value) => value - 1);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!isValidEmail(trimmed)) {
      setEmailError("Enter a valid email.");
      emailRef.current?.focus();
      return;
    }
    setEmailError("");
    setSubmitting(true);
    try {
      const result = await submitWaitlist(trimmed, answers);
      if (result.ok) {
        setStep("success");
        window.scrollTo(0, 0);
        return;
      }
      setEmailError("Something went wrong. Try again.");
    } catch {
      setEmailError("Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={style === "2" ? "shell dark" : "shell"}
      data-style={style}
      data-step={step}
    >
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {step === "hero" ? (
        <FadeIn>
          <section className="hero" id="main" aria-labelledby="hero-title">
            <div className="hero-sky" aria-hidden="true" />
            <div className="hero-copy">
              <img
                className="hero-icon"
                src="/brand/app-icon.png"
                width={72}
                height={72}
                alt=""
              />
              {style === "4" ? (
                <>
                  <h1 id="hero-title" className="hero-time">
                    <span className="sr-only">Wakio alarm at </span>
                    6:00
                  </h1>
                  <p className="hero-ready">Ready by 7:15</p>
                </>
              ) : (
                <h1 id="hero-title" translate="no">
                  Wakio
                </h1>
              )}
              <p className="pitch">
                One alarm, then a countdown for each step of your morning. Miss a
                check-in and it rings again.
              </p>
              <Button className="cta" type="button" onClick={startQuiz}>
                Get early access
              </Button>
              <a className="text-link" href={TESTFLIGHT_URL}>
                Join the beta on TestFlight
              </a>
            </div>
            <div className="hero-phone">
              <IphoneMockup src={screen.src} alt={screen.alt} priority />
            </div>
          </section>
        </FadeIn>
      ) : null}

      {step === "quiz" ? (
        <section className="panel" id="main" aria-live="polite">
          <header className="panel-top">
            <img
              className="mini-icon"
              src="/brand/app-icon.png"
              width={36}
              height={36}
              alt=""
            />
            <p className="progress">{progress}</p>
          </header>
          <h2 className="question">{question.prompt}</h2>
          <div className="options">
            {question.options.map((label) => (
              <button
                key={label}
                type="button"
                className="option"
                aria-pressed={answers[question.key] === label}
                onClick={() => choose(label)}
              >
                {label}
              </button>
            ))}
          </div>
          <button className="back" type="button" onClick={quizBack}>
            Back
          </button>
        </section>
      ) : null}

      {step === "signup" ? (
        <section className="panel" id="main">
          <header className="panel-top">
            <img
              className="mini-icon"
              src="/brand/app-icon.png"
              width={36}
              height={36}
              alt=""
            />
          </header>
          <h2>Get early access</h2>
          <p className="lede">Leave your email and we’ll write when Wakio is out.</p>
          <form onSubmit={onSubmit} noValidate>
            <Label htmlFor="email">Email</Label>
            <Input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="you@email.com…"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (emailError && isValidEmail(event.target.value.trim())) {
                  setEmailError("");
                }
              }}
              aria-invalid={emailError ? true : undefined}
              aria-describedby={emailError ? "email-error" : undefined}
            />
            {emailError ? (
              <p className="error" id="email-error" aria-live="polite">
                {emailError}
              </p>
            ) : null}
            <Button className="cta" type="submit" disabled={submitting}>
              {submitting ? "Saving…" : "Get early access"}
            </Button>
          </form>
          <button
            className="back"
            type="button"
            onClick={() => {
              setQuizIndex(QUESTIONS.length - 1);
              setStep("quiz");
            }}
          >
            Back
          </button>
        </section>
      ) : null}

      {step === "success" ? (
        <section className="panel success" id="main">
          <header className="panel-top">
            <img
              className="mini-icon"
              src="/brand/app-icon.png"
              width={36}
              height={36}
              alt=""
            />
          </header>
          <h2>You’re on the list.</h2>
          <p className="lede">We’ll email you when Wakio launches.</p>
          <a className="text-link" href={TESTFLIGHT_URL}>
            Join the beta on TestFlight
          </a>
        </section>
      ) : null}

      <footer className="footer">
        <a href={INSTAGRAM_URL}>@wakio670</a>
      </footer>
    </div>
  );
}
