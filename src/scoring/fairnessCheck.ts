import type { Question } from '../types';
import { COGNITIVE_FUNCTIONS, ENNEAGRAM_TYPES, STACK_ROLES } from './scoreSchema';

type AuditMessage = { level: 'info' | 'warning'; message: string };

function sumWeight(question: Question) {
  return question.options.reduce((total, option) => {
    const weightTotal = (Object.values(option.weights) as unknown[]).reduce<number>((sum, category) => {
      if (typeof category === 'number') return sum + Math.abs(category);
      if (!category || typeof category !== 'object') return sum;
      return sum + Object.values(category as Record<string, number>).reduce((inner, value) => inner + Math.abs(Number(value) || 0), 0);
    }, 0);
    return total + weightTotal;
  }, 0);
}

export function auditScoring(questions: Question[]): AuditMessage[] {
  const messages: AuditMessage[] = [];
  const functionCount = Object.fromEntries(COGNITIVE_FUNCTIONS.map((fn) => [fn, 0])) as Record<string, number>;
  const enneagramCount = Object.fromEntries(ENNEAGRAM_TYPES.map((type) => [type, 0])) as Record<string, number>;
  const roleCount = Object.fromEntries(STACK_ROLES.map((role) => [role, 0])) as Record<string, number>;
  const contextCount: Record<string, number> = {};
  let optionsWithoutWeights = 0;
  let singleSignalOptions = 0;

  for (const question of questions) {
    contextCount[question.context.theme] = (contextCount[question.context.theme] ?? 0) + 1;
    if (sumWeight(question) > 220) {
      messages.push({ level: 'warning', message: `Bobot total ${question.id} sangat besar. Cek apakah satu item terlalu dominan.` });
    }
    for (const option of question.options) {
      const categories = Object.entries(option.weights).filter(([, value]) => value && (typeof value === 'number' || Object.keys(value).length > 0));
      if (!categories.length) optionsWithoutWeights += 1;
      if (categories.length < 3) singleSignalOptions += 1;
      for (const fn of Object.keys(option.weights.cognitive ?? {})) functionCount[fn] = (functionCount[fn] ?? 0) + 1;
      for (const type of Object.keys(option.weights.enneagram ?? {})) enneagramCount[type] = (enneagramCount[type] ?? 0) + 1;
      for (const role of Object.keys(option.weights.stackRole ?? {})) roleCount[role] = (roleCount[role] ?? 0) + 1;
    }
  }

  const minFunction = Math.min(...Object.values(functionCount));
  const maxFunction = Math.max(...Object.values(functionCount));
  if (maxFunction > minFunction * 2.6) messages.push({ level: 'warning', message: 'Sebaran fungsi kognitif terlalu timpang. Beberapa fungsi jauh lebih sering diberi skor.' });
  for (const [type, count] of Object.entries(enneagramCount)) {
    if (count < 25) messages.push({ level: 'warning', message: `Data Enneagram ${type} relatif sedikit.` });
  }
  for (const [role, count] of Object.entries(roleCount)) {
    if (count < 20) messages.push({ level: 'warning', message: `Trigger role ${role} relatif sedikit.` });
  }
  const mostContext = Object.entries(contextCount).sort((a, b) => b[1] - a[1])[0];
  if (mostContext && mostContext[1] > questions.length * 0.25) messages.push({ level: 'warning', message: `Konteks ${mostContext[0]} terlalu dominan.` });
  if (optionsWithoutWeights) messages.push({ level: 'warning', message: `${optionsWithoutWeights} opsi tidak punya weights.` });
  if (singleSignalOptions) messages.push({ level: 'warning', message: `${singleSignalOptions} opsi terlalu sedikit sinyal scoring.` });
  if (!questions.some((question) => question.kind === 'twoLayer')) messages.push({ level: 'warning', message: 'Belum ada pertanyaan primary/hidden response.' });

  messages.push({ level: 'info', message: `Audit selesai: ${questions.length} pertanyaan, ${questions.reduce((sum, q) => sum + q.options.length, 0)} opsi.` });
  return messages;
}

export function warnAuditInDevelopment(questions: Question[]) {
  const isDev = import.meta.env.DEV;
  if (!isDev) return;
  for (const item of auditScoring(questions)) {
    if (item.level === 'warning') console.warn(`[auditScoring] ${item.message}`);
    else console.info(`[auditScoring] ${item.message}`);
  }
}
