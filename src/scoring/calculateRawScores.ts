import type {
  AnswerMap,
  AnswerOption,
  CognitiveFunction,
  Question,
  RawScores,
  ScoreWeight,
  StackRole
} from '../types';
import {
  AP_SIGNAL_KEYS,
  BIG_FIVE_KEYS,
  CLASSICAL_KEYS,
  COGNITIVE_FUNCTIONS,
  COMMUNICATION_KEYS,
  CONFLICT_KEYS,
  CORE_DESIRE_KEYS,
  CORE_FEAR_KEYS,
  createScoreMap,
  DECISION_KEYS,
  DEFENSE_KEYS,
  DISC_KEYS,
  ENNEAGRAM_TYPES,
  EVIDENCE_KEYS,
  HEXACO_KEYS,
  INSTINCT_KEYS,
  LEARNING_KEYS,
  MBTI_AXIS_KEYS,
  MORAL_KEYS,
  RANK_MULTIPLIERS,
  RELATIONSHIP_KEYS,
  RIASEC_KEYS,
  ROLE_WEIGHT,
  STACK_ROLES,
  STRESS_KEYS,
  VALUE_KEYS,
  WORK_KEYS
} from './scoreSchema';

function createFunctionRoleMatrix() {
  return COGNITIVE_FUNCTIONS.reduce((acc, fn) => {
    acc[fn] = createScoreMap(STACK_ROLES);
    return acc;
  }, {} as RawScores['functionRole']);
}

export function createEmptyRawScores(): RawScores {
  return {
    cognitive: createScoreMap(COGNITIVE_FUNCTIONS),
    functionRole: createFunctionRoleMatrix(),
    mbtiAxis: createScoreMap(MBTI_AXIS_KEYS),
    enneagram: createScoreMap(ENNEAGRAM_TYPES),
    instinct: createScoreMap(INSTINCT_KEYS),
    bigFive: createScoreMap(BIG_FIVE_KEYS),
    hexaco: createScoreMap(HEXACO_KEYS),
    attitudinalPsyche: createScoreMap(AP_SIGNAL_KEYS),
    disc: createScoreMap(DISC_KEYS),
    riasec: createScoreMap(RIASEC_KEYS),
    moral: createScoreMap(MORAL_KEYS),
    decision: createScoreMap(DECISION_KEYS),
    conflict: createScoreMap(CONFLICT_KEYS),
    communication: createScoreMap(COMMUNICATION_KEYS),
    relationship: createScoreMap(RELATIONSHIP_KEYS),
    stress: createScoreMap(STRESS_KEYS),
    defense: createScoreMap(DEFENSE_KEYS),
    values: createScoreMap(VALUE_KEYS),
    work: createScoreMap(WORK_KEYS),
    learning: createScoreMap(LEARNING_KEYS),
    coreFear: createScoreMap(CORE_FEAR_KEYS),
    coreDesire: createScoreMap(CORE_DESIRE_KEYS),
    evidence: createScoreMap(EVIDENCE_KEYS),
    classical: createScoreMap(CLASSICAL_KEYS),
    reliabilityTotal: 0,
    answeredCount: 0,
    skippedCount: 0,
    hiddenResponseCount: 0,
    contradictionScore: 0,
    ambiguityScore: 0,
    contextSpread: {}
  };
}

function addRecord<K extends string>(target: Record<K, number>, input: Partial<Record<K, number>> | undefined, factor: number) {
  if (!input) return;
  for (const [key, value] of Object.entries(input) as Array<[K, number]>) {
    if (typeof value !== 'number') continue;
    target[key] = (target[key] ?? 0) + value * factor;
  }
}

function addContextSpread(raw: RawScores, key: string, contextName: string, value: number) {
  raw.contextSpread[key] ||= {};
  raw.contextSpread[key][contextName] = (raw.contextSpread[key][contextName] ?? 0) + Math.abs(value);
}

function addFunctionRole(raw: RawScores, weights: ScoreWeight, factor: number) {
  if (!weights.cognitive || !weights.stackRole) return;
  for (const [fn, fnWeight] of Object.entries(weights.cognitive) as Array<[CognitiveFunction, number]>) {
    for (const [role, roleSignal] of Object.entries(weights.stackRole) as Array<[StackRole, number]>) {
      raw.functionRole[fn][role] += fnWeight * roleSignal * ROLE_WEIGHT[role] * factor;
    }
  }
}

function applyWeights(raw: RawScores, question: Question, option: AnswerOption, multiplier: number, hidden = false) {
  const reliability = question.reliability * (option.weights.reliability ?? 1);
  const factor = multiplier * reliability;
  const w = option.weights;

  addRecord(raw.cognitive, w.cognitive, factor);
  addRecord(raw.mbtiAxis, w.mbtiAxis, factor);
  addRecord(raw.enneagram, w.enneagram, factor);
  addRecord(raw.instinct, w.instinct, factor);
  addRecord(raw.bigFive, w.bigFive, factor);
  addRecord(raw.hexaco, w.hexaco, factor);
  addRecord(raw.attitudinalPsyche, w.attitudinalPsyche, factor);
  addRecord(raw.disc, w.disc, factor);
  addRecord(raw.riasec, w.riasec, factor);
  addRecord(raw.moral, w.moral, factor);
  addRecord(raw.decision, w.decision, factor);
  addRecord(raw.conflict, w.conflict, factor);
  addRecord(raw.communication, w.communication, factor);
  addRecord(raw.relationship, w.relationship, hidden ? factor * 1.15 : factor);
  addRecord(raw.stress, w.stress, hidden ? factor * 1.2 : factor);
  addRecord(raw.defense, w.defense, hidden ? factor * 1.2 : factor);
  addRecord(raw.values, w.values, factor);
  addRecord(raw.work, w.work, factor);
  addRecord(raw.learning, w.learning, factor);
  addRecord(raw.coreFear, w.coreFear, hidden ? factor * 1.15 : factor);
  addRecord(raw.coreDesire, w.coreDesire, factor);
  addRecord(raw.evidence, w.evidence, factor);
  addRecord(raw.classical, w.classical, factor);
  addFunctionRole(raw, w, factor);

  raw.reliabilityTotal += reliability * Math.abs(multiplier);
  raw.ambiguityScore += (w.ambiguity ?? 0) * factor;
  raw.contradictionScore += (w.contradiction ?? 0) * factor;

  if (w.cognitive) {
    for (const [fn, value] of Object.entries(w.cognitive)) addContextSpread(raw, `cognitive:${fn}`, question.context.theme, value * factor);
  }
  if (w.evidence) {
    for (const [evidence, value] of Object.entries(w.evidence)) addContextSpread(raw, `evidence:${evidence}`, question.context.theme, value * factor);
  }
  if (w.enneagram) {
    for (const [type, value] of Object.entries(w.enneagram)) addContextSpread(raw, `enneagram:${type}`, question.context.theme, value * factor);
  }
}

function findOption(question: Question, id: string | undefined) {
  if (!id) return undefined;
  return question.options.find((option) => option.id === id);
}

export function calculateRawScores(questions: Question[], answers: AnswerMap): RawScores {
  const raw = createEmptyRawScores();

  for (const question of questions) {
    const answer = answers[question.id];
    if (!answer) {
      raw.skippedCount += 1;
      continue;
    }

    if (answer.kind === 'ranking') {
      if (!answer.order.length) {
        raw.skippedCount += 1;
        continue;
      }
      raw.answeredCount += 1;
      answer.order.forEach((id, index) => {
        const option = findOption(question, id);
        if (option) applyWeights(raw, question, option, RANK_MULTIPLIERS[index] ?? -0.2);
      });
      continue;
    }

    if (answer.kind === 'twoLayer') {
      const primary = findOption(question, answer.primaryId);
      const hidden = findOption(question, answer.hiddenId);
      if (!primary && !hidden) {
        raw.skippedCount += 1;
        continue;
      }
      raw.answeredCount += 1;
      if (primary) applyWeights(raw, question, primary, 1);
      if (hidden) {
        raw.hiddenResponseCount += 1;
        applyWeights(raw, question, hidden, 0.55, true);
      }
      if (primary && hidden && primary.id !== hidden.id) {
        raw.contradictionScore += question.reliability * 0.6;
        addRecord(raw.defense, { emotionalSuppression: 0.45, monitoring: 0.35, overExplaining: 0.25 }, question.reliability);
        addRecord(raw.stress, { freeze: 0.25, fawn: 0.25, intellectualize: 0.25, isolate: 0.2 }, question.reliability);
      }
      continue;
    }

    const option = findOption(question, answer.selectedId);
    if (!option) {
      raw.skippedCount += 1;
      continue;
    }
    raw.answeredCount += 1;
    applyWeights(raw, question, option, 1);
  }

  return raw;
}
