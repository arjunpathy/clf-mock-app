import { Attempt, DomainCode, DomainInfo } from "@/lib/types";
import DomainBar from "@/components/DomainBar";

const PASS_THRESHOLD = 72;

interface ResultsSummaryProps {
  attempt: Attempt;
  domainInfo: Record<DomainCode, DomainInfo>;
}

export default function ResultsSummary({ attempt, domainInfo }: ResultsSummaryProps) {
  const passed = attempt.scorePercent >= PASS_THRESHOLD;
  const totalCorrect = attempt.answers.filter((a) => a.correct).length;

  let verdictClass = "bg-red/20 text-red";
  let verdictLabel = "Below pass bar";
  if (passed) {
    verdictClass = "bg-green/20 text-green";
    verdictLabel = "Likely pass";
  }

  const domainOrder: DomainCode[] = ["CC", "SEC", "TECH", "BILL"];

  return (
    <div className="rounded-2xl bg-panel p-7 text-white">
      <span className={`inline-block rounded-md px-3 py-1 text-xs font-bold ${verdictClass}`}>
        {verdictLabel}
      </span>
      <p className="mt-3 text-4xl font-bold">{attempt.scorePercent}%</p>
      <p className="mb-6 mt-1 text-sm text-neutral-300">
        {totalCorrect} of {attempt.answers.length} correct &middot; pass mark is roughly {PASS_THRESHOLD}%
      </p>
      {domainOrder.map((code) => (
        <DomainBar
          key={code}
          label={domainInfo[code].name}
          correct={attempt.domainBreakdown[code].correct}
          total={attempt.domainBreakdown[code].total}
          color={domainInfo[code].color}
        />
      ))}
    </div>
  );
}
