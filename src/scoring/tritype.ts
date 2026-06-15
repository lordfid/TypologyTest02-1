import type { EnneagramType, NormalizedScores } from '../types';
import { rankMap } from './utils';

const HEART: EnneagramType[] = ['2', '3', '4'];
const HEAD: EnneagramType[] = ['5', '6', '7'];
const GUT: EnneagramType[] = ['8', '9', '1'];

function bestOf(normalized: NormalizedScores, group: EnneagramType[]) {
  return group.map((key) => ({ key, score: normalized.enneagram[key] })).sort((a, b) => b.score - a.score)[0];
}

export function calculateTritype(normalized: NormalizedScores, mainType: EnneagramType): string {
  const picks = [bestOf(normalized, HEART), bestOf(normalized, HEAD), bestOf(normalized, GUT)];
  const byMainFirst = picks.sort((a, b) => {
    if (a.key === mainType) return -1;
    if (b.key === mainType) return 1;
    return b.score - a.score;
  });
  const rawTop = rankMap(normalized.enneagram, 1)[0]?.key;
  if (!byMainFirst.some((item) => item.key === mainType) && rawTop) {
    return [rawTop, ...byMainFirst.map((item) => item.key).filter((key) => key !== rawTop)].slice(0, 3).join('');
  }
  return byMainFirst.map((item) => item.key).join('');
}
