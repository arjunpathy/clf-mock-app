interface DomainBarProps {
  label: string;
  correct: number;
  total: number;
  color: string;
}

export default function DomainBar({ label, correct, total, color }: DomainBarProps) {
  let percent = 0;
  if (total > 0) {
    percent = Math.round((correct / total) * 100);
  }

  return (
    <div className="mb-3">
      <div className="mb-1 flex justify-between text-sm text-neutral-200">
        <span>{label}</span>
        <span>
          {correct}/{total} &middot; {percent}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
