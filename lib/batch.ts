import { QUESTIONS } from "@/data/questions";
import { Question, QueueState } from "@/lib/types";
import { loadQueueState, saveQueueState } from "@/lib/storage";

const BATCH_SIZE = 20;

function shuffledIds(): string[] {
  const ids = QUESTIONS.map((question) => question.id);
  const shuffled = ids.slice();
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
}

function questionById(id: string): Question | undefined {
  return QUESTIONS.find((question) => question.id === id);
}

export interface NextBatchResult {
  questions: Question[];
  batchNumber: number;
  cycle: number;
}

export function getNextBatch(): NextBatchResult {
  let state = loadQueueState();

  if (!state) {
    state = { order: shuffledIds(), position: 0, cycle: 1 };
  }

  const remaining = state.order.length - state.position;

  if (remaining <= 0) {
    state = { order: shuffledIds(), position: 0, cycle: state.cycle + 1 };
  }

  const sliceEnd = Math.min(state.position + BATCH_SIZE, state.order.length);
  const idsForBatch = state.order.slice(state.position, sliceEnd);

  let idsFilled = idsForBatch;
  if (idsFilled.length < BATCH_SIZE) {
    const wrapped = shuffledIds();
    const needed = BATCH_SIZE - idsFilled.length;
    idsFilled = idsFilled.concat(wrapped.slice(0, needed));
  }

  const questions: Question[] = [];
  idsFilled.forEach((id) => {
    const found = questionById(id);
    if (found) questions.push(found);
  });

  const batchNumber = Math.floor(state.position / BATCH_SIZE) + 1;

  const nextState: QueueState = {
    order: state.order,
    position: sliceEnd >= state.order.length ? state.order.length : sliceEnd,
    cycle: state.cycle
  };
  saveQueueState(nextState);

  return { questions, batchNumber, cycle: state.cycle };
}
