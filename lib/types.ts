export type DomainCode = "CC" | "SEC" | "TECH" | "BILL";

export type QuestionType = "single" | "multi";

export interface Question {
  id: string;
  domain: DomainCode;
  type: QuestionType;
  prompt: string;
  options: string[];
  answer: number[];
  explanation: string;
}

export interface DomainInfo {
  name: string;
  weight: number;
  color: string;
}

export interface AnsweredQuestion {
  questionId: string;
  selected: number[];
  correct: boolean;
}

export interface DomainTally {
  correct: number;
  total: number;
}

export interface Attempt {
  id: string;
  startedAt: string;
  completedAt: string;
  answers: AnsweredQuestion[];
  scorePercent: number;
  domainBreakdown: Record<DomainCode, DomainTally>;
}

export interface QueueState {
  order: string[];
  position: number;
  cycle: number;
}
