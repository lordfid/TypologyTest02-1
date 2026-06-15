import type { MBTIType, NormalizedScores } from '../types';
import { MBTI_STACKS } from './mbtiStack';

const socionicsMap: Record<MBTIType, string> = {
  INTJ: 'ILI (Ni-Te)', INFJ: 'IEI (Ni-Fe)', ENTJ: 'LIE (Te-Ni)', ENFJ: 'EIE (Fe-Ni)',
  INTP: 'LII (Ti-Ne)', INFP: 'EII (Fi-Ne)', ENTP: 'ILE (Ne-Ti)', ENFP: 'IEE (Ne-Fi)',
  ISTJ: 'LSI/SLI area (Si-Te)', ISFJ: 'ESI/SEI area (Si-Fe)', ESTJ: 'LSE (Te-Si)', ESFJ: 'ESE (Fe-Si)',
  ISTP: 'SLI/LSI area (Ti-Se)', ISFP: 'ESI/SEI area (Fi-Se)', ESTP: 'SLE (Se-Ti)', ESFP: 'SEE (Se-Fi)'
};

export function calculateQuadra(normalized: NormalizedScores): string {
  const alpha = normalized.cognitive.Ne + normalized.cognitive.Ti + normalized.cognitive.Fe + normalized.cognitive.Si;
  const beta = normalized.cognitive.Se + normalized.cognitive.Ti + normalized.cognitive.Fe + normalized.cognitive.Ni;
  const gamma = normalized.cognitive.Se + normalized.cognitive.Fi + normalized.cognitive.Te + normalized.cognitive.Ni;
  const delta = normalized.cognitive.Ne + normalized.cognitive.Fi + normalized.cognitive.Te + normalized.cognitive.Si;
  return Object.entries({ Alpha: alpha, Beta: beta, Gamma: gamma, Delta: delta }).sort((a, b) => b[1] - a[1])[0][0];
}

export function calculateSocionics(topType: MBTIType, normalized: NormalizedScores) {
  const quadra = calculateQuadra(normalized);
  const stack = MBTI_STACKS[topType].join('-');
  return {
    type: socionicsMap[topType],
    quadra,
    note: `Ini hanya estimasi dari pola ${stack}. MBTI dan Socionics tidak disamakan mentah; quadra dibaca dari kecenderungan fungsi yang berulang.`
  };
}
