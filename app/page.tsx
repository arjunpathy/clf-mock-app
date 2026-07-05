"use client";

import { useEffect, useState } from "react";
import { QUESTIONS, DOMAIN_INFO } from "@/data/questions";
import { Attempt, AnsweredQuestion, DomainCode, DomainTally, Question } from "@/lib/types";
import { getNextBatch } from "@/lib/batch";
import { loadAttempts, saveAttempt } from "@/lib/storage";
import QuestionCard from "@/components/QuestionCard";
import ResultsSummary from "@/components/ResultsSummary";
import ReviewList from "@/components/ReviewList";
import HistoryPanel from "@/components/HistoryPanel";

type Screen = "dashboard" | "exam" | "results";

function emptyDomainBreakdown(): Record<DomainCode, DomainTally> {
  return {
    CC: { correct: 0, total: 0 },
    SEC: { correct: 0, total: 0 },
    TECH: { correct: 0, total: 0 },
    BILL: { correct: 0, total: 0 }
  };
}

function isAnswerCorrect(question: Question, selected: number[]): boolean {
  if (selected.length !== question.answer.length) return false;
  const sortedSelected = selected.slice().sort();
  const sortedAnswer = question.answer.slice().sort();
  return sortedSelected.every((value, index) => value === sortedAnswer[index]);
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [batch, setBatch] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number[]>>({});
  const [lastAttempt, setLastAttempt] = useState<Attempt | null>(null);

  useEffect(() => {
    setAttempts(loadAttempts());
  }, []);

  function startBatch() {
    const result = getNextBatch();
    setBatch(result.questions);
    setCurrent(0);
    setAnswers({});
    setScreen("exam");
  }

  function toggleOption(optionIndex: number) {
    const question = batch[current];
    const currentSelected = answers[question.id] || [];
    let nextSelected: number[];

    if (question.type === "single") {
      nextSelected = [optionIndex];
    } else if (currentSelected.includes(optionIndex)) {
      nextSelected = currentSelected.filter((value) => value !== optionIndex);
    } else {
      nextSelected = currentSelected.concat([optionIndex]);
    }

    setAnswers({ ...answers, [question.id]: nextSelected });
  }

  function goNext() {
    setCurrent(Math.min(batch.length - 1, current + 1));
  }

  function goPrevious() {
    setCurrent(Math.max(0, current - 1));
  }

  function submitBatch() {
    const answeredQuestions: AnsweredQuestion[] = batch.map((question) => {
      const selected = answers[question.id] || [];
      return {
        questionId: question.id,
        selected,
        correct: isAnswerCorrect(question, selected)
      };
    });

    const domainBreakdown = emptyDomainBreakdown();
    batch.forEach((question, index) => {
      domainBreakdown[question.domain].total += 1;
      if (answeredQuestions[index].correct) {
        domainBreakdown[question.domain].correct += 1;
      }
    });

    const correctCount = answeredQuestions.filter((a) => a.correct).length;
    const scorePercent = Math.round((correctCount / batch.length) * 100);

    const attempt: Attempt = {
      id: `attempt-${Date.now()}`,
      startedAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      answers: answeredQuestions,
      scorePercent,
      domainBreakdown
    };

    saveAttempt(attempt);
    setAttempts(attempts.concat([attempt]));
    setLastAttempt(attempt);
    setScreen("results");
  }

  if (screen === "dashboard") {
    return (
      <div>
        <div className="rounded-2xl bg-panel p-7 text-white">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-neutral-400">CLF-C02 &middot; practice</p>
          <h1 className="mb-3 text-2xl font-bold leading-tight">AWS Cloud Practitioner mock exam</h1>
          <p className="mb-6 max-w-md text-[15px] text-neutral-300">
            20 questions per batch, pulled from a {QUESTIONS.length}-question bank weighted like the real exam. Your
            history is saved on this device.
          </p>
          <button
            type="button"
            onClick={startBatch}
            className="rounded-lg bg-accent px-6 py-3 font-semibold text-white"
          >
            Start next batch of 20
          </button>
        </div>
        <HistoryPanel attempts={attempts} />
      </div>
    );
  }

  if (screen === "exam") {
    const question = batch[current];
    const selected = answers[question.id] || [];
    const isLast = current === batch.length - 1;
    const hasAnswer = selected.length > 0;
    const progressPercent = Math.round((current / batch.length) * 100);
    const domainName = DOMAIN_INFO[question.domain].name;

    return (
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-md bg-panel px-2.5 py-1 text-xs font-semibold text-neutral-100">
            {question.domain} &middot; {domainName}
          </span>
          <span className="text-sm text-neutral-500">
            Question {current + 1} of {batch.length}
          </span>
        </div>
        <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full rounded-full bg-accent" style={{ width: `${progressPercent}%` }} />
        </div>

        <QuestionCard question={question} selected={selected} onToggle={toggleOption} />

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrevious}
            disabled={current === 0}
            className="rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-semibold disabled:opacity-30"
          >
            Previous
          </button>
          {isLast ? (
            <button
              type="button"
              onClick={submitBatch}
              disabled={!hasAnswer}
              className="rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-30"
            >
              Submit batch
            </button>
          ) : (
            <button
              type="button"
              onClick={goNext}
              disabled={!hasAnswer}
              className="rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-30"
            >
              Next
            </button>
          )}
        </div>
      </div>
    );
  }

  if (lastAttempt) {
    const reviewQuestions: Question[] = [];
    lastAttempt.answers.forEach((answer) => {
      const found = QUESTIONS.find((question) => question.id === answer.questionId);
      if (found) reviewQuestions.push(found);
    });

    return (
      <div>
        <ResultsSummary attempt={lastAttempt} domainInfo={DOMAIN_INFO} />
        <button
          type="button"
          onClick={startBatch}
          className="mt-4 w-full rounded-lg border border-neutral-200 px-4 py-3 text-sm font-semibold"
        >
          Start next batch of 20
        </button>
        <ReviewList questions={reviewQuestions} answers={lastAttempt.answers} />
      </div>
    );
  }

  return null;
}
