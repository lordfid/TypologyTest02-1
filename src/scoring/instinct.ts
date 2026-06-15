import type { InstinctKey, NormalizedScores, RankedScore } from '../types';
import { rankMap } from './utils';

export function calculateInstinct(normalized: NormalizedScores): { stacking: string; ranking: Array<RankedScore<InstinctKey>> } {
  const ranking = rankMap(normalized.instinct);
  const first = ranking[0]?.key ?? 'sp';
  const second = ranking[1]?.key ?? 'so';
  return { stacking: `${first}/${second}`, ranking };
}
