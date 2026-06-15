import type { CognitiveFunction, MBTIResult, MBTIType, NormalizedScores, RawScores } from '../types';
import { COGNITIVE_FUNCTIONS } from './scoreSchema';
import { gapPercent, rankMap, spreadScore } from './utils';

export const MBTI_STACKS: Record<MBTIType, [CognitiveFunction, CognitiveFunction, CognitiveFunction, CognitiveFunction]> = {
  INTJ: ['Ni', 'Te', 'Fi', 'Se'], INFJ: ['Ni', 'Fe', 'Ti', 'Se'], ENTJ: ['Te', 'Ni', 'Se', 'Fi'], ENFJ: ['Fe', 'Ni', 'Se', 'Ti'],
  INTP: ['Ti', 'Ne', 'Si', 'Fe'], INFP: ['Fi', 'Ne', 'Si', 'Te'], ENTP: ['Ne', 'Ti', 'Fe', 'Si'], ENFP: ['Ne', 'Fi', 'Te', 'Si'],
  ISTJ: ['Si', 'Te', 'Fi', 'Ne'], ISFJ: ['Si', 'Fe', 'Ti', 'Ne'], ESTJ: ['Te', 'Si', 'Ne', 'Fi'], ESFJ: ['Fe', 'Si', 'Ne', 'Ti'],
  ISTP: ['Ti', 'Se', 'Ni', 'Fe'], ISFP: ['Fi', 'Se', 'Ni', 'Te'], ESTP: ['Se', 'Ti', 'Fe', 'Ni'], ESFP: ['Se', 'Fi', 'Te', 'Ni']
};

const SHADOW_BY_STACK = (stack: [CognitiveFunction, CognitiveFunction, CognitiveFunction, CognitiveFunction]) => {
  const opposite: Record<CognitiveFunction, CognitiveFunction> = { Ni: 'Ne', Ne: 'Ni', Si: 'Se', Se: 'Si', Fi: 'Fe', Fe: 'Fi', Ti: 'Te', Te: 'Ti' };
  return {
    opposing: opposite[stack[0]],
    critical: opposite[stack[1]],
    trickster: opposite[stack[2]],
    transformative: opposite[stack[3]]
  };
};

function axisSupport(type: MBTIType, normalized: NormalizedScores) {
  let score = 0;
  score += normalized.mbtiAxis[type[0] as 'I' | 'E'] ?? 50;
  score += normalized.mbtiAxis[type[1] as 'S' | 'N'] ?? 50;
  score += normalized.mbtiAxis[type[2] as 'T' | 'F'] ?? 50;
  score += normalized.mbtiAxis[type[3] as 'J' | 'P'] ?? 50;
  return score / 4;
}

function dichotomyFit(type: MBTIType, normalized: NormalizedScores) {
  return axisSupport(type, normalized);
}

function rankFit(stack: [CognitiveFunction, CognitiveFunction, CognitiveFunction, CognitiveFunction], normalized: NormalizedScores) {
  const [d, a, t, i] = stack;
  return normalized.cognitive[d] * 0.38 + normalized.cognitive[a] * 0.28 + normalized.cognitive[t] * 0.17 + (100 - Math.abs(55 - normalized.cognitive[i])) * 0.17;
}

function roleFit(type: MBTIType, raw: RawScores, normalized: NormalizedScores) {
  const [dominant, auxiliary, tertiary, inferior] = MBTI_STACKS[type];
  const dominantScore = raw.functionRole[dominant].dominant;
  const auxiliaryScore = raw.functionRole[auxiliary].auxiliary;
  const tertiaryScore = raw.functionRole[tertiary].tertiary;
  const inferiorScore = raw.functionRole[inferior].inferior + raw.functionRole[inferior].trickster * 0.25;
  const rawFit = dominantScore * 0.35 + auxiliaryScore * 0.25 + tertiaryScore * 0.15 + inferiorScore * 0.15 + dichotomyFit(type, normalized) * 0.1;
  const dominantStressPenalty = raw.functionRole[dominant].inferior > dominantScore * 0.7 ? 8 : 0;
  const inferiorTooStablePenalty = raw.functionRole[inferior].dominant > inferiorScore * 0.9 ? 6 : 0;
  return rawFit - dominantStressPenalty - inferiorTooStablePenalty;
}

function behaviorEvidenceFit(type: MBTIType, normalized: NormalizedScores) {
  const first = type[0] === 'I' ? normalized.evidence.observeFirst : normalized.evidence.actionFirst;
  const middle = type[1] === 'N' ? (normalized.evidence.patternReading + normalized.evidence.possibilitySeeking) / 2 : (normalized.evidence.memoryReferencing + normalized.evidence.sensoryImmediacy) / 2;
  const judging = type[2] === 'F' ? (normalized.evidence.peopleFirst + normalized.evidence.personalValueFiltering) / 2 : (normalized.evidence.systemFirst + normalized.evidence.internalLogicChecking) / 2;
  return first * 0.25 + middle * 0.35 + judging * 0.4;
}

function stressShadowFit(type: MBTIType, raw: RawScores) {
  const shadow = SHADOW_BY_STACK(MBTI_STACKS[type]);
  const values = [
    raw.functionRole[shadow.opposing].opposing,
    raw.functionRole[shadow.critical].critical,
    raw.functionRole[shadow.trickster].trickster,
    raw.functionRole[shadow.transformative].transformative
  ];
  const total = values.reduce((sum, value) => sum + Math.max(0, value), 0);
  return Math.min(100, total / 6);
}

function getDichotomy(normalized: NormalizedScores): MBTIResult['dichotomy'] {
  const axis = (left: 'I' | 'S' | 'T' | 'J', right: 'E' | 'N' | 'F' | 'P') => {
    const leftScore = normalized.mbtiAxis[left];
    const rightScore = normalized.mbtiAxis[right];
    const tendency = leftScore >= rightScore ? left : right;
    return { left, right, tendency, score: Math.round(Math.abs(leftScore - rightScore)) };
  };
  return { IE: axis('I', 'E'), SN: axis('S', 'N'), TF: axis('T', 'F'), JP: axis('J', 'P') };
}

function inferRoles(raw: RawScores, fallbackRanking: CognitiveFunction[]) {
  const pickRole = (role: keyof RawScores['functionRole'][CognitiveFunction], used: CognitiveFunction[]) => {
    const ranked = COGNITIVE_FUNCTIONS
      .filter((fn) => !used.includes(fn))
      .map((fn) => ({ fn, score: raw.functionRole[fn][role] }))
      .sort((a, b) => b.score - a.score);
    return ranked[0]?.fn ?? fallbackRanking.find((fn) => !used.includes(fn)) ?? fallbackRanking[0];
  };
  const dominant = pickRole('dominant', []);
  const auxiliary = pickRole('auxiliary', [dominant]);
  const tertiary = pickRole('tertiary', [dominant, auxiliary]);
  const inferior = pickRole('inferior', [dominant, auxiliary, tertiary]);
  const opposing = pickRole('opposing', [dominant, auxiliary, tertiary, inferior]);
  const critical = pickRole('critical', [dominant, auxiliary, tertiary, inferior, opposing]);
  const trickster = pickRole('trickster', [dominant, auxiliary, tertiary, inferior, opposing, critical]);
  const transformative = pickRole('transformative', [dominant, auxiliary, tertiary, inferior, opposing, critical, trickster]);
  return { dominant, auxiliary, tertiary, inferior, opposing, critical, trickster, transformative };
}

export function calculateMBTI(raw: RawScores, normalized: NormalizedScores): MBTIResult {
  const functionRanking = rankMap(normalized.cognitive);
  const scored = (Object.keys(MBTI_STACKS) as MBTIType[]).map((type) => {
    const stack = MBTI_STACKS[type];
    const stackFit = roleFit(type, raw, normalized);
    const finalScore =
      stackFit * 0.6 +
      rankFit(stack, normalized) * 0.15 +
      dichotomyFit(type, normalized) * 0.1 +
      behaviorEvidenceFit(type, normalized) * 0.1 +
      stressShadowFit(type, raw) * 0.05;
    return { type, score: Math.round(finalScore * 10) / 10 };
  }).sort((a, b) => b.score - a.score);

  const top = scored[0];
  const second = scored[1];
  const gap = gapPercent(top.score, second.score);
  const context = spreadScore(raw.contextSpread, MBTI_STACKS[top.type].map((fn) => `cognitive:${fn}`));
  const contradictionPenalty = Math.min(18, raw.contradictionScore * 2);
  const evidenceVolume = Math.min(100, raw.answeredCount * 1.2);
  const baseConfidence = gap * 0.3 + evidenceVolume * 0.2 + context * 0.2 + 74 * 0.2 + (100 - contradictionPenalty) * 0.1;

  const topTypes = scored.slice(0, 3).map((item, index) => {
    const note = index === 0
      ? `Kemungkinan ini naik karena stack ${MBTI_STACKS[item.type].join('-')} paling cocok dengan gabungan role fungsi, pilihan perilaku, dan arah respons saat tertekan.`
      : `Masih mungkin karena beberapa bukti mendukung pola ${MBTI_STACKS[item.type].join('-')}, terutama pada konteks tertentu.`;
    return { ...item, confidence: Math.max(0, Math.min(100, Math.round(baseConfidence - index * 8))), note };
  });

  const bestStack = MBTI_STACKS[top.type];
  const inferred = inferRoles(raw, functionRanking.map((item) => item.key));
  const stack = {
    dominant: bestStack[0] ?? inferred.dominant,
    auxiliary: bestStack[1] ?? inferred.auxiliary,
    tertiary: bestStack[2] ?? inferred.tertiary,
    inferior: bestStack[3] ?? inferred.inferior,
    opposing: SHADOW_BY_STACK(bestStack).opposing,
    critical: SHADOW_BY_STACK(bestStack).critical,
    trickster: SHADOW_BY_STACK(bestStack).trickster,
    transformative: SHADOW_BY_STACK(bestStack).transformative
  };

  const explanation = `Pola jawabanmu sering menunjukkan kecenderungan ${normalized.evidence.observeFirst >= normalized.evidence.actionFirst ? 'membaca arah situasi sebelum bergerak' : 'mengubah tekanan menjadi tindakan nyata'} dan ${normalized.evidence.peopleFirst >= normalized.evidence.systemFirst ? 'memperhitungkan dampak pada orang yang terlibat' : 'menguji struktur masalah agar tidak kabur'}. Karena pola ini muncul bersama bukti fungsi dan role yang cukup luas, sistem menaruh kemungkinan tertinggi pada ${top.type}, sambil tetap membaca alternatif terdekat.`;

  return { topTypes, functionRanking, stack, dichotomy: getDichotomy(normalized), explanation };
}
