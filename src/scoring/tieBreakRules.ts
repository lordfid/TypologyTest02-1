import type { FinalResult, Question, TieBreakNote } from '../types';

export function createTieBreakNote(system: string, topScore: number, secondScore: number, alternatives: string[]): TieBreakNote | undefined {
  const gap = Math.abs(topScore - secondScore);
  const topBase = Math.max(Math.abs(topScore), 1);
  const percent = (gap / topBase) * 100;
  if (percent < 5) {
    return { system, message: 'Hasil ini sangat dekat. Sistem tidak memaksa satu label sebagai kepastian.', alternatives };
  }
  if (percent < 12) {
    return { system, message: 'Hasil ini masih dekat. Tipe pertama unggul, tapi alternatif masih masuk akal.', alternatives };
  }
  return undefined;
}

export function generateTieBreakQuestions(result: Partial<FinalResult>, allQuestions: Question[]): Question[] {
  const tieQuestions = allQuestions.filter((question) => question.targetSignals.some((signal) => signal.toLowerCase().includes('tiebreak')));
  const notes = result.tieBreakNotes ?? [];
  if (!notes.length) return tieQuestions.slice(0, 2);
  const needMore = notes.some((note) => note.system.toLowerCase().includes('mbti')) ? 5 : 3;
  return tieQuestions.slice(0, needMore);
}
