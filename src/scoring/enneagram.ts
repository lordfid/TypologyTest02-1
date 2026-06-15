import type { EnneagramResult, EnneagramType, NormalizedScores } from '../types';
import { coreDesireText, coreFearText, enneagramDescriptions } from '../data/resultDescriptions';
import { rankMap } from './utils';

const neighbors: Record<EnneagramType, [EnneagramType, EnneagramType]> = {
  '1': ['9', '2'], '2': ['1', '3'], '3': ['2', '4'], '4': ['3', '5'], '5': ['4', '6'], '6': ['5', '7'], '7': ['6', '8'], '8': ['7', '9'], '9': ['8', '1']
};

const typeFear: Record<EnneagramType, keyof NormalizedScores['coreFear']> = {
  '1': 'fearWrong', '2': 'fearUnwanted', '3': 'fearFailure', '4': 'fearOrdinary', '5': 'fearIncompetent', '6': 'fearUnsafe', '7': 'fearTrapped', '8': 'fearControlled', '9': 'fearConflict'
};
const typeDesire: Record<EnneagramType, keyof NormalizedScores['coreDesire']> = {
  '1': 'needIntegrity', '2': 'needNeeded', '3': 'needAchievement', '4': 'needIdentity', '5': 'needUnderstanding', '6': 'needCertainty', '7': 'needFreedom', '8': 'needStrength', '9': 'needPeace'
};

export function calculateEnneagram(normalized: NormalizedScores): EnneagramResult {
  const refined = Object.keys(normalized.enneagram).reduce((acc, key) => {
    const type = key as EnneagramType;
    acc[type] = normalized.enneagram[type] * 0.58 + normalized.coreFear[typeFear[type]] * 0.22 + normalized.coreDesire[typeDesire[type]] * 0.2;
    return acc;
  }, {} as Record<EnneagramType, number>);

  const topTypes = rankMap(refined, 3);
  const mainType = topTypes[0].key;
  const [leftWing, rightWing] = neighbors[mainType];
  const wingNeighbor = refined[leftWing] >= refined[rightWing] ? leftWing : rightWing;
  const desc = enneagramDescriptions[mainType];
  const fearRank = rankMap(normalized.coreFear, 1)[0];
  const desireRank = rankMap(normalized.coreDesire, 1)[0];

  return {
    topTypes,
    mainType,
    wing: `${mainType}w${wingNeighbor}`,
    hiddenFear: coreFearText[fearRank.key],
    mainDesire: coreDesireText[desireRank.key],
    healthyPattern: desc.healthy,
    stressPattern: desc.stress,
    defenseMechanism: desc.defense
  };
}
