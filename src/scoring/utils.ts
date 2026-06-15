import type { RankedScore } from '../types';
import { clampScore } from './scoreSchema';

export function rankMap<K extends string>(map: Record<K, number>, limit?: number): Array<RankedScore<K>> {
  const ranked = (Object.entries(map) as Array<[K, number]>)
    .map(([key, score]) => ({ key, score: Math.round(score * 10) / 10 }))
    .sort((a, b) => b.score - a.score);
  return typeof limit === 'number' ? ranked.slice(0, limit) : ranked;
}

export function normalizeMap<K extends string>(map: Record<K, number>): Record<K, number> {
  const entries = Object.entries(map) as Array<[K, number]>;
  const values = entries.map(([, value]) => value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min;
  return entries.reduce((acc, [key, value]) => {
    acc[key] = span < 0.0001 ? 50 : clampScore(((value - min) / span) * 100);
    return acc;
  }, {} as Record<K, number>);
}

export function average(values: number[]): number {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function gapPercent(top: number, second: number): number {
  if (top <= 0) return 0;
  return Math.max(0, ((top - second) / Math.max(Math.abs(top), 1)) * 100);
}

export function labelConfidence(score: number) {
  if (score < 40) return 'lemah' as const;
  if (score < 60) return 'sedang' as const;
  if (score < 75) return 'cukup kuat' as const;
  if (score < 90) return 'kuat' as const;
  return 'sangat kuat' as const;
}

export function spreadCount(spread: Record<string, Record<string, number>>, key: string, threshold = 0.5): number {
  return Object.values(spread[key] ?? {}).filter((value) => value >= threshold).length;
}

export function spreadScore(spread: Record<string, Record<string, number>>, keys: string[]): number {
  const counts = keys.map((key) => spreadCount(spread, key));
  const strongest = Math.max(0, ...counts);
  if (strongest <= 1) return 25;
  if (strongest <= 3) return 50;
  if (strongest <= 5) return 72;
  return 90;
}
