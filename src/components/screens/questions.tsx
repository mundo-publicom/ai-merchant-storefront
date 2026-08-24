"use client";

import { Button, NavBar, Screen, StickyCta } from "@/components/ui";
import { useStore } from "@/lib/store";
import type { Answers } from "@/lib/types";
import { useMemo } from "react";

type Q = {
  key: keyof Answers;
  title: string;
  body: string;
  options?: string[];
  conversion?: boolean;
  emergency?: boolean;
  free?: boolean;
};

export function QuestionsScreen() {
  const {
    twin,
    path,
    answers,
    setAnswer,
    questionIndex,
    nextQuestion,
    prevQuestion,
    goTo,
    back,
  } = useStore();

  const questions = useMemo<Q[]>(() => {
    if (path === "new") {
      return [
        {
          key: "wantMoreOf",
          title: "What jobs do you most want more of?",
          body: "This decides what we put first.",
          options: [
            "Whatever comes in",
            "The most profitable work",
            "Work I can do this week",
            "Repeat residential jobs",
          ],
        },
        {
          key: "importantAreas",
          title: "Where should customers be?",
          body: "We’ll say this on the site so the wrong jobs stay away.",
          free: true,
        },
        {
          key: "conversion",
          title: "How should customers reach you?",
          body: "We’ll make this the main action. Not a carousel. A phone or a form.",
          conversion: true,
        },
        {
          key: "differentiator",
          title: "What makes you different from nearby businesses?",
          body: "If you don’t know yet, say that. We won’t invent a slogan.",
          free: true,
        },
      ];
    }
    return [
      {
        key: "wantMoreOf",
        title: "What jobs do you most want more of?",
        body: "I already found most of your business. This decides the homepage.",
        options: [
          "Drain cleaning",
          "Water heater work",
          "Emergency calls",
          "Repiping",
          "Whatever comes in",
        ],
      },
      {
        key: "importantAreas",
        title: "Which areas are most important?",
        body: "You appear in seven cities. Which ones should we emphasize?",
        options: [
          "Miami proper",
          "Coral Gables & Coconut Grove",
          "Doral / Hialeah",
          "All of Miami-Dade",
        ],
      },
      {
        key: "conversion",
        title: "Should customers call, request a quote, or book?",
        body: "We’ll put one action in the hero. The rest can wait.",
        conversion: true,
      },
      {
        key: "emergency",
        title: "Do you take emergency calls after hours?",
        body: "Your site implies it. Your hours don’t. We will not publish 24/7 unless you say so.",
        emergency: true,
      },
      {
        key: "differentiator",
        title: "What makes you different from nearby plumbers?",
        body: "A brochure said technicians can usually arrive within 60 minutes. Is that still accurate — or is it something else?",
        free: true,
      },
    ];
  }, [path]);

  const q = questions[Math.min(questionIndex, questions.length - 1)];
  const remaining = questions.length - questionIndex;
  const value = answers[q.key];
  const canContinue = Boolean(value);

  return (
    <>
      <NavBar
        onBack={() => {
          if (questionIndex === 0) back();
          else prevQuestion();
        }}
      />
      <Screen className="px-6 pt-4">
        <p className="text-[15px] font-medium text-secondary">
          {remaining} thing{remaining === 1 ? "" : "s"} we still need
        </p>
        <h1 className="title mt-3 max-w-[16ch]">{q.title}</h1>
        <p className="mt-4 max-w-[40ch] text-[17px] leading-6 text-secondary">
          {q.body}
        </p>

        {q.options ? (
          <div className="mt-10 overflow-hidden rounded-[12px] bg-grouped">
            {q.options.map((opt, i) => (
              <button
                key={opt}
                type="button"
                onClick={() => setAnswer(q.key, opt)}
                className="row-hover relative flex w-full items-center gap-3 px-4 py-4 text-left text-[17px] after:absolute after:right-0 after:bottom-0 after:left-4 after:h-px after:bg-[var(--separator)] last:after:hidden"
              >
                <span
                  className={`grid h-[22px] w-[22px] place-items-center rounded-full border ${
                    value === opt ? "border-blue bg-blue" : "border-black/25"
                  }`}
                >
                  {value === opt ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : null}
                </span>
                {opt}
                <span className="sr-only">
                  Option {i + 1} of {q.options?.length}
                </span>
              </button>
            ))}
          </div>
        ) : null}

        {q.conversion ? (
          <div className="mt-10 overflow-hidden rounded-[12px] bg-grouped">
            {(
              [
                ["call", "Call now"],
                ["request", "Request service"],
                ["book", "Book online"],
              ] as const
            ).map(([id, label], i, arr) => (
              <button
                key={id}
                type="button"
                onClick={() => setAnswer("conversion", id)}
                className={`row-hover flex w-full items-center gap-3 px-4 py-4 text-left text-[17px] ${
                  i < arr.length - 1
                    ? "relative after:absolute after:right-0 after:bottom-0 after:left-4 after:h-px after:bg-[var(--separator)]"
                    : ""
                }`}
              >
                <span
                  className={`grid h-[22px] w-[22px] place-items-center rounded-full border ${
                    answers.conversion === id ? "border-blue bg-blue" : "border-black/25"
                  }`}
                >
                  {answers.conversion === id ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : null}
                </span>
                {label}
              </button>
            ))}
          </div>
        ) : null}

        {q.emergency ? (
          <div className="mt-10 overflow-hidden rounded-[12px] bg-grouped">
            {(
              [
                ["yes", "Yes — we’ll take the call"],
                ["no", "No — daytime only"],
              ] as const
            ).map(([id, label], i) => (
              <button
                key={id}
                type="button"
                onClick={() => setAnswer("emergency", id)}
                className={`row-hover flex w-full items-center gap-3 px-4 py-4 text-left text-[17px] ${
                  i === 0
                    ? "relative after:absolute after:right-0 after:bottom-0 after:left-4 after:h-px after:bg-[var(--separator)]"
                    : ""
                }`}
              >
                <span
                  className={`grid h-[22px] w-[22px] place-items-center rounded-full border ${
                    answers.emergency === id ? "border-blue bg-blue" : "border-black/25"
                  }`}
                >
                  {answers.emergency === id ? (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  ) : null}
                </span>
                {label}
              </button>
            ))}
          </div>
        ) : null}

        {q.free ? (
          <textarea
            value={String(value)}
            onChange={(e) => setAnswer(q.key, e.target.value)}
            rows={4}
            placeholder="In your words"
            className="mt-10 w-full rounded-[12px] bg-grouped p-4 text-[17px] outline-none placeholder:text-tertiary"
          />
        ) : null}

        {twin?.path === "existing" && questionIndex === 0 ? (
          <p className="mt-8 text-[13px] text-tertiary">
            Name, phone, hours, 14 services, 38 photos, and 137 reviews are already in
            the twin. We’re not asking you to type those again.
          </p>
        ) : null}
      </Screen>
      <StickyCta>
        <Button
          className="w-full"
          disabled={!canContinue}
          onClick={() => {
            if (questionIndex >= questions.length - 1) goTo("plan");
            else nextQuestion();
          }}
        >
          {questionIndex >= questions.length - 1 ? "See the plan" : "Continue"}
        </Button>
      </StickyCta>
    </>
  );
}
