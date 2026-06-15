import type { APAspect, APSignal, APResult, NormalizedScores } from '../types';
import { AP_ASPECTS, AP_SIGNALS } from './scoreSchema';

const positionSignal: Record<1 | 2 | 3 | 4, APSignal> = {
  1: 'confidence', 2: 'flexibility', 3: 'insecurity', 4: 'indifference'
};

const reason: Record<APSignal, string> = {
  confidence: 'terlihat paling percaya diri dan otomatis',
  flexibility: 'terlihat paling lentur, dialogis, dan bisa membantu orang',
  insecurity: 'terlihat paling sensitif saat disentuh atau dinilai',
  indifference: 'terlihat paling rendah prioritasnya dibanding aspek lain'
};

export function calculateAttitudinalPsyche(normalized: NormalizedScores): APResult {
  const aspectSignals = AP_ASPECTS.reduce((acc, aspect) => {
    acc[aspect] = AP_SIGNALS.reduce((inner, signal) => {
      inner[signal] = normalized.attitudinalPsyche[`${aspect}_${signal}`];
      return inner;
    }, {} as Record<APSignal, number>);
    return acc;
  }, {} as Record<APAspect, Record<APSignal, number>>);

  const used = new Set<APAspect>();
  const positions = ([1, 2, 3, 4] as const).map((position) => {
    const signal = positionSignal[position];
    const best = AP_ASPECTS
      .filter((aspect) => !used.has(aspect))
      .map((aspect) => ({ aspect, score: aspectSignals[aspect][signal] }))
      .sort((a, b) => b.score - a.score)[0];
    used.add(best.aspect);
    return { position, aspect: best.aspect, reason: reason[signal], score: Math.round(best.score) };
  });

  return { type: positions.map((item) => item.aspect).join(''), positions, aspectSignals };
}
