import { Question } from "@/lib/types";

interface QuestionCardProps {
  question: Question;
  selected: number[];
  onToggle: (optionIndex: number) => void;
}

export default function QuestionCard({ question, selected, onToggle }: QuestionCardProps) {
  const shapeClass = question.type === "multi" ? "rounded-md" : "rounded-full";

  return (
    <div>
      <p className="mb-2 text-lg font-semibold leading-snug">{question.prompt}</p>
      {question.type === "multi" ? (
        <p className="mb-4 text-sm font-semibold text-amber">Select TWO answers</p>
      ) : null}
      <div className="mb-6 flex flex-col gap-2.5">
        {question.options.map((option, index) => {
          const isSelected = selected.includes(index);
          let cardClass = "flex items-start gap-3 rounded-xl border p-3.5 text-left transition-colors";
          if (isSelected) {
            cardClass += " border-accent bg-accent/10";
          } else {
            cardClass += " border-neutral-200 bg-white active:border-neutral-300";
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => onToggle(index)}
              className={cardClass}
            >
              <span
                className={`mt-0.5 flex h-5 w-5 flex-none items-center justify-center border ${shapeClass} ${
                  isSelected ? "border-accent bg-accent" : "border-neutral-300"
                }`}
              >
                {isSelected ? <span className="h-2 w-2 rounded-full bg-white" /> : null}
              </span>
              <span className="text-[15px] leading-snug">{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
