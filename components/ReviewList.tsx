"use client";

import { useState } from "react";
import { AnsweredQuestion, Question } from "@/lib/types";

interface ReviewListProps {
  questions: Question[];
  answers: AnsweredQuestion[];
}

type FilterOption = "all" | "incorrect";

export default function ReviewList({ questions, answers }: ReviewListProps) {
  const [filter, setFilter] = useState<FilterOption>("all");

  const answerByQuestionId = new Map<string, AnsweredQuestion>();
  answers.forEach((answer) => answerByQuestionId.set(answer.questionId, answer));

  let visibleQuestions = questions;
  if (filter === "incorrect") {
    visibleQuestions = questions.filter((question) => {
      const answer = answerByQuestionId.get(question.id);
      if (!answer) return true;
      return !answer.correct;
    });
  }

  return (
    <div>
      <h2 className="mb-3 mt-8 text-sm font-bold uppercase tracking-wide text-neutral-500">Review answers</h2>
      <div className="mb-4 flex gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`rounded-full border px-3.5 py-1.5 text-sm ${
            filter === "all" ? "border-ink bg-ink text-white" : "border-neutral-200 text-neutral-500"
          }`}
        >
          All
        </button>
        <button
          type="button"
          onClick={() => setFilter("incorrect")}
          className={`rounded-full border px-3.5 py-1.5 text-sm ${
            filter === "incorrect" ? "border-ink bg-ink text-white" : "border-neutral-200 text-neutral-500"
          }`}
        >
          Incorrect only
        </button>
      </div>

      {visibleQuestions.map((question, index) => {
        const answer = answerByQuestionId.get(question.id);
        const selected = answer ? answer.selected : [];
        const correct = answer ? answer.correct : false;

        let statusClass = "bg-red/10 text-red";
        let statusLabel = "Incorrect";
        if (correct) {
          statusClass = "bg-green/10 text-green";
          statusLabel = "Correct";
        }

        return (
          <div key={question.id} className="mb-3 rounded-xl border border-neutral-200 p-4">
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-md bg-panel px-2 py-0.5 text-xs font-semibold text-neutral-200">
                {question.domain}
              </span>
              <span className={`rounded-md px-2 py-0.5 text-xs font-bold ${statusClass}`}>{statusLabel}</span>
            </div>
            <p className="mb-2.5 text-[15px] font-semibold">
              {index + 1}. {question.prompt}
            </p>
            {question.options.map((option, optionIndex) => {
              const isCorrectOption = question.answer.includes(optionIndex);
              const isGivenOption = selected.includes(optionIndex);

              let optionClass = "";
              if (isCorrectOption) {
                optionClass = "bg-green/10 text-green";
              } else if (isGivenOption) {
                optionClass = "bg-red/10 text-red";
              }

              let suffix = "";
              if (isCorrectOption) {
                suffix = " \u2014 correct";
              } else if (isGivenOption) {
                suffix = " \u2014 your answer";
              }

              return (
                <div key={optionIndex} className={`mb-1 rounded-lg px-2.5 py-2 text-sm ${optionClass}`}>
                  {option}
                  {suffix}
                </div>
              );
            })}
            <p className="mt-2.5 border-t border-neutral-200 pt-2.5 text-sm text-neutral-500">
              {question.explanation}
            </p>
          </div>
        );
      })}
    </div>
  );
}
