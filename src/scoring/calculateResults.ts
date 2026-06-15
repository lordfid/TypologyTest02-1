import type { AnswerMap, FinalResult, NormalizedScores, RawScores } from '../types';
import { questions } from '../data/questions';
import { label } from '../data/resultDescriptions';
import { calculateAttitudinalPsyche } from './attitudinalPsyche';
import { calculateRawScores } from './calculateRawScores';
import { calculateEnneagram } from './enneagram';
import { calculateInstinct } from './instinct';
import { calculateMBTI } from './mbtiStack';
import { calculateSocionics } from './socionics';
import { createTieBreakNote } from './tieBreakRules';
import { calculateTritype } from './tritype';
import { category } from './scoreSchema';
import { gapPercent, labelConfidence, normalizeMap, rankMap, spreadScore } from './utils';

function normalizeRaw(raw: RawScores): NormalizedScores {
  return {
    cognitive: normalizeMap(raw.cognitive),
    mbtiAxis: normalizeMap(raw.mbtiAxis),
    enneagram: normalizeMap(raw.enneagram),
    instinct: normalizeMap(raw.instinct),
    bigFive: normalizeMap(raw.bigFive),
    hexaco: normalizeMap(raw.hexaco),
    attitudinalPsyche: normalizeMap(raw.attitudinalPsyche),
    disc: normalizeMap(raw.disc),
    riasec: normalizeMap(raw.riasec),
    moral: normalizeMap(raw.moral),
    decision: normalizeMap(raw.decision),
    conflict: normalizeMap(raw.conflict),
    communication: normalizeMap(raw.communication),
    relationship: normalizeMap(raw.relationship),
    stress: normalizeMap(raw.stress),
    defense: normalizeMap(raw.defense),
    values: normalizeMap(raw.values),
    work: normalizeMap(raw.work),
    learning: normalizeMap(raw.learning),
    coreFear: normalizeMap(raw.coreFear),
    coreDesire: normalizeMap(raw.coreDesire),
    evidence: normalizeMap(raw.evidence),
    classical: normalizeMap(raw.classical)
  };
}

function overallConfidence(raw: RawScores, mbtiTop: number, mbtiSecond: number) {
  const gapScore = Math.min(100, gapPercent(mbtiTop, mbtiSecond) * 4);
  const evidenceVolume = Math.min(100, (raw.answeredCount / Math.max(questions.length, 1)) * 130);
  const topSpread = spreadScore(raw.contextSpread, Object.keys(raw.contextSpread).filter((key) => key.startsWith('cognitive:')).slice(0, 8));
  const hiddenBalance = raw.hiddenResponseCount === 0 ? 55 : Math.min(100, 58 + raw.hiddenResponseCount * 1.2);
  const lowContradiction = Math.max(0, 100 - raw.contradictionScore * 2.4);
  const score = gapScore * 0.3 + evidenceVolume * 0.2 + topSpread * 0.2 + hiddenBalance * 0.2 + lowContradiction * 0.1;
  return Math.round(score);
}

function withCategory<T extends string>(map: Record<T, number>) {
  return rankMap(map).map((item) => ({ ...item, category: category(item.score) }));
}

function shortStyleText<T extends string>(items: Array<{ key: T; score: number }>, names?: Partial<Record<T, string>>) {
  return items.slice(0, 3).map((item) => names?.[item.key] ?? item.key).join(', ');
}

function makeSummary(result: Pick<FinalResult, 'mbti' | 'enneagram' | 'instinctStacking' | 'relationshipTendency' | 'stressResponse' | 'valuesRanking'>) {
  const topType = result.mbti.topTypes[0];
  const second = result.mbti.topTypes[1];
  const relationship = shortStyleText(result.relationshipTendency, label.relationship);
  const stress = shortStyleText(result.stressResponse, label.stress);
  const values = shortStyleText(result.valuesRanking, label.values);
  return `Pola jawabanmu paling dekat dengan ${topType.type}, tetapi tetap dibaca sebagai kemungkinan tipologi, bukan kepastian. Indikasi utamanya: kau cenderung ${result.mbti.explanation.replace('Pola jawabanmu sering menunjukkan kecenderungan ', '').replace(' Karena pola ini muncul bersama bukti fungsi dan role yang cukup luas, sistem menaruh kemungkinan tertinggi pada ' + topType.type + ', sambil tetap membaca alternatif terdekat.', '')}. Enneagram yang paling kuat mengarah ke ${result.enneagram.wing}, dengan stacking ${result.instinctStacking}. Di relasi, pola yang tampak: ${relationship}. Saat tertekan, respons yang sering muncul: ${stress}. Nilai yang paling menonjol: ${values}. Alternatif ${second.type} masih perlu dibaca karena beberapa responsmu juga bergerak ke pola stack yang berdekatan.`;
}

export function calculateResults(answers: AnswerMap): FinalResult {
  const raw = calculateRawScores(questions, answers);
  const normalized = normalizeRaw(raw);
  const mbti = calculateMBTI(raw, normalized);
  const enneagram = calculateEnneagram(normalized);
  const instinct = calculateInstinct(normalized);
  const tritype = calculateTritype(normalized, enneagram.mainType);
  const attitudinalPsyche = calculateAttitudinalPsyche(normalized);
  const topMBTI = mbti.topTypes[0];
  const secondMBTI = mbti.topTypes[1];
  const confidenceScore = overallConfidence(raw, topMBTI.score, secondMBTI.score);
  const socionics = calculateSocionics(topMBTI.type, normalized);
  const modernTemperament = `${topMBTI.type[1]}${topMBTI.type[2]}`;
  const classical = rankMap(normalized.classical, 1)[0]?.key ?? 'phlegmatic';

  const bigFive = withCategory(normalized.bigFive);
  const hexaco = withCategory(normalized.hexaco);
  const disc = rankMap(normalized.disc);
  const riasec = rankMap(normalized.riasec);
  const moralStyle = rankMap(normalized.moral);
  const decisionStyle = rankMap(normalized.decision);
  const conflictStyle = rankMap(normalized.conflict);
  const communicationStyle = rankMap(normalized.communication);
  const relationshipTendency = rankMap(normalized.relationship);
  const stressResponse = rankMap(normalized.stress);
  const coreFear = rankMap(normalized.coreFear);
  const coreDesire = rankMap(normalized.coreDesire);
  const valuesRanking = rankMap(normalized.values);
  const workStyle = rankMap(normalized.work);
  const learningStyle = rankMap(normalized.learning);
  const shadowDefensePattern = rankMap(normalized.defense);

  const tieBreakNotes = [
    createTieBreakNote('MBTI', topMBTI.score, secondMBTI.score, mbti.topTypes.slice(1).map((item) => item.type)),
    createTieBreakNote('Enneagram', enneagram.topTypes[0].score, enneagram.topTypes[1].score, enneagram.topTypes.slice(1).map((item) => item.key)),
    createTieBreakNote('Instinct', instinct.ranking[0].score, instinct.ranking[1].score, instinct.ranking.slice(1).map((item) => item.key))
  ].filter(Boolean) as FinalResult['tieBreakNotes'];

  const partial = {
    mbti,
    enneagram,
    instinctStacking: instinct.stacking,
    relationshipTendency,
    stressResponse,
    valuesRanking
  } as Pick<FinalResult, 'mbti' | 'enneagram' | 'instinctStacking' | 'relationshipTendency' | 'stressResponse' | 'valuesRanking'>;

  return {
    summary: makeSummary(partial),
    confidence: {
      score: confidenceScore,
      label: labelConfidence(confidenceScore),
      explanation: 'Confidence dihitung dari jarak top 1–top 2, volume evidence, sebaran konteks, konsistensi respons luar/dalam, dan rendahnya kontradiksi. Angka ini bukan tingkat kebenaran mutlak.'
    },
    mbti,
    enneagram,
    instinctStacking: instinct.stacking,
    instinctRanking: instinct.ranking,
    tritype,
    bigFive,
    hexaco,
    socionics,
    temperament: { modern: modernTemperament, classical: label.classical[classical] },
    attitudinalPsyche,
    disc,
    riasec,
    moralStyle,
    decisionStyle,
    conflictStyle,
    communicationStyle,
    relationshipTendency,
    stressResponse,
    coreFear,
    coreDesire,
    valuesRanking,
    workStyle,
    learningStyle,
    shadowDefensePattern,
    tieBreakNotes,
    readingAdvice: [
      'Baca hasil sebagai pola kemungkinan, bukan vonis tentang siapa dirimu.',
      'Perhatikan top 2 dan top 3, terutama jika confidence belum kuat.',
      'Respons dalam yang berbeda dari respons luar bukan kesalahan; itu sering menunjukkan pola defense, stres, atau kebutuhan relasi.',
      'Hasil paling berguna saat kau bandingkan dengan pengalaman nyata: konflik, relasi dekat, kerja, dan masa sulit.'
    ]
  };
}
