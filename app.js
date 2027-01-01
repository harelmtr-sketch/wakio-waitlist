(function () {
  const QUESTIONS = [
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
  ];

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const hero = document.getElementById("hero");
  const quiz = document.getElementById("quiz");
  const signup = document.getElementById("signup");
  const success = document.getElementById("success");
  const progress = document.getElementById("progress");
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const form = document.getElementById("waitlist-form");
  const emailInput = document.getElementById("email");
  const emailError = document.getElementById("email-error");
  const submitBtn = document.getElementById("submit-btn");

  const answers = {};
  let step = 0;
  let advancing = false;

  function show(section) {
    hero.hidden = section !== hero;
    quiz.hidden = section !== quiz;
    signup.hidden = section !== signup;
    success.hidden = section !== success;
    window.scrollTo(0, 0);
  }

  function renderQuestion() {
    const item = QUESTIONS[step];
    progress.textContent = step + 1 + "/4";
    questionEl.textContent = item.prompt;
    optionsEl.replaceChildren();
    item.options.forEach(function (label) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.textContent = label;
      if (answers[item.key] === label) btn.setAttribute("aria-pressed", "true");
      btn.addEventListener("click", function () {
        if (advancing) return;
        advancing = true;
        answers[item.key] = label;
        window.setTimeout(function () {
          advancing = false;
          if (step < QUESTIONS.length - 1) {
            step += 1;
            renderQuestion();
          } else {
            show(signup);
            emailInput.focus();
          }
        }, 140);
      });
      optionsEl.appendChild(btn);
    });
  }

  function isDuplicate(status, body) {
    if (status === 409) return true;
    if (!body) return false;
    return body.code === "23505" || String(body.message || "").indexOf("23505") !== -1;
  }

  document.getElementById("start-quiz").addEventListener("click", function () {
    step = 0;
    renderQuestion();
    show(quiz);
  });

  document.getElementById("quiz-back").addEventListener("click", function () {
    if (step === 0) {
      show(hero);
      return;
    }
    step -= 1;
    renderQuestion();
  });

  document.getElementById("signup-back").addEventListener("click", function () {
    step = QUESTIONS.length - 1;
    renderQuestion();
    show(quiz);
  });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!EMAIL_RE.test(email)) {
      emailError.hidden = false;
      emailInput.focus();
      return;
    }
    emailError.hidden = true;
    submitBtn.disabled = true;

    const config = window.WAKIO_CONFIG || {};
    try {
      const response = await fetch(config.supabaseUrl + "/rest/v1/wakio_waitlist", {
        method: "POST",
        headers: {
          apikey: config.supabaseKey,
          Authorization: "Bearer " + config.supabaseKey,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          email: email,
          source: config.source || "landing",
          answers: {
            struggle: answers.struggle,
            snooze: answers.snooze,
            wake_time: answers.wake_time,
            goal: answers.goal,
          },
        }),
      });

      let body = null;
      if (!response.ok) {
        try {
          body = await response.json();
        } catch (err) {
          body = null;
        }
      }

      if (response.ok || isDuplicate(response.status, body)) {
        show(success);
        return;
      }

      emailError.textContent = "Something went wrong. Try again.";
      emailError.hidden = false;
    } catch (err) {
      emailError.textContent = "Something went wrong. Try again.";
      emailError.hidden = false;
    } finally {
      submitBtn.disabled = false;
    }
  });

  emailInput.addEventListener("input", function () {
    if (!emailError.hidden && EMAIL_RE.test(emailInput.value.trim())) {
      emailError.hidden = true;
      emailError.textContent = "Enter a valid email.";
    }
  });
})();
