import { Attempt } from "@/lib/types";

interface HistoryPanelProps {
  attempts: Attempt[];
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function HistoryPanel({ attempts }: HistoryPanelProps) {
  if (attempts.length === 0) {
    return (
      <p className="mt-6 text-sm text-neutral-500">
        No attempts yet. Finish a batch of 20 questions and it will show up here.
      </p>
    );
  }

  const ordered = attempts.slice().reverse();
  const totalCorrect = attempts.reduce((sum, attempt) => sum + attempt.answers.filter((a) => a.correct).length, 0);
  const totalAnswered = attempts.reduce((sum, attempt) => sum + attempt.answers.length, 0);
  let overallPercent = 0;
  if (totalAnswered > 0) {
    overallPercent = Math.round((totalCorrect / totalAnswered) * 100);
  }

  return (
    <div className="mt-6">
      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-neutral-100 p-4">
          <p className="text-xs text-neutral-500">Batches completed</p>
          <p className="text-2xl font-semibold">{attempts.length}</p>
        </div>
        <div className="rounded-xl bg-neutral-100 p-4">
          <p className="text-xs text-neutral-500">Overall accuracy</p>
          <p className="text-2xl font-semibold">{overallPercent}%</p>
        </div>
      </div>
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-neutral-500">Past attempts</h2>
      {ordered.map((attempt) => {
        const correctCount = attempt.answers.filter((a) => a.correct).length;
        return (
          <div
            key={attempt.id}
            className="mb-2 flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3"
          >
            <div>
              <p className="text-sm font-semibold">{formatDate(attempt.completedAt)}</p>
              <p className="text-xs text-neutral-500">
                {correctCount}/{attempt.answers.length} correct
              </p>
            </div>
            <span className="text-lg font-semibold">{attempt.scorePercent}%</span>
          </div>
        );
      })}
    </div>
  );
}
