import type {
  APAspect,
  APSignal,
  APSignalKey,
  BigFiveKey,
  ClassicalTemperamentKey,
  CognitiveFunction,
  CommunicationStyleKey,
  ConflictStyleKey,
  CoreDesireKey,
  CoreFearKey,
  DecisionStyleKey,
  DefenseKey,
  DISCKey,
  EnneagramType,
  EvidenceKey,
  HexacoKey,
  InstinctKey,
  LearningStyleKey,
  MBTIAxisKey,
  MoralStyleKey,
  RelationshipKey,
  RIASECKey,
  StackRole,
  StressResponseKey,
  ValueKey,
  WorkStyleKey
} from '../types';

export const COGNITIVE_FUNCTIONS: CognitiveFunction[] = ['Ni', 'Ne', 'Si', 'Se', 'Fi', 'Fe', 'Ti', 'Te'];
export const STACK_ROLES: StackRole[] = ['dominant', 'auxiliary', 'tertiary', 'inferior', 'opposing', 'critical', 'trickster', 'transformative'];
export const MBTI_AXIS_KEYS: MBTIAxisKey[] = ['I', 'E', 'S', 'N', 'T', 'F', 'J', 'P'];
export const ENNEAGRAM_TYPES: EnneagramType[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
export const INSTINCT_KEYS: InstinctKey[] = ['sp', 'sx', 'so'];
export const BIG_FIVE_KEYS: BigFiveKey[] = ['openness', 'conscientiousness', 'extraversion', 'agreeableness', 'neuroticism'];
export const HEXACO_KEYS: HexacoKey[] = ['honestyHumility', 'emotionality', 'extraversion', 'agreeableness', 'conscientiousness', 'openness'];
export const AP_ASPECTS: APAspect[] = ['L', 'E', 'F', 'V'];
export const AP_SIGNALS: APSignal[] = ['confidence', 'flexibility', 'insecurity', 'indifference'];
export const AP_SIGNAL_KEYS: APSignalKey[] = AP_ASPECTS.flatMap((aspect) => AP_SIGNALS.map((signal) => `${aspect}_${signal}` as APSignalKey));
export const DISC_KEYS: DISCKey[] = ['D', 'I', 'S', 'C'];
export const RIASEC_KEYS: RIASECKey[] = ['realistic', 'investigative', 'artistic', 'social', 'enterprising', 'conventional'];
export const MORAL_KEYS: MoralStyleKey[] = ['ruleBased', 'careBased', 'justiceBased', 'loyaltyBased', 'freedomBased', 'outcomeBased', 'truthBased', 'purityIntegrityBased', 'selfRespectBased'];
export const DECISION_KEYS: DecisionStyleKey[] = ['intuitive', 'analytical', 'pragmatic', 'relational', 'cautious', 'decisive', 'reflective', 'adaptive'];
export const CONFLICT_KEYS: ConflictStyleKey[] = ['avoiding', 'accommodating', 'competing', 'collaborating', 'compromising', 'diplomatic'];
export const COMMUNICATION_KEYS: CommunicationStyleKey[] = ['direct', 'warm', 'precise', 'expressive', 'reserved', 'persuasive', 'supportive', 'probing'];
export const RELATIONSHIP_KEYS: RelationshipKey[] = ['secureLeaning', 'anxiousLeaning', 'avoidantLeaning', 'fearfulAvoidantLeaning', 'reassuranceSeeking', 'intimacyFear', 'abandonmentFear', 'autonomyProtection', 'emotionalTesting', 'withdrawalWhenHurt', 'overExplaining', 'silentMonitoring'];
export const STRESS_KEYS: StressResponseKey[] = ['fight', 'flight', 'freeze', 'fawn', 'control', 'collapse', 'intellectualize', 'numb', 'perform', 'isolate'];
export const DEFENSE_KEYS: DefenseKey[] = ['withdrawal', 'peoplePleasing', 'intellectualization', 'perfectionism', 'control', 'humorDeflection', 'idealization', 'devaluation', 'emotionalSuppression', 'rationalization', 'projection', 'selfBlame', 'avoidance', 'overExplaining', 'rumination', 'monitoring', 'suppression'];
export const VALUE_KEYS: ValueKey[] = ['meaning', 'freedom', 'safety', 'love', 'truth', 'success', 'beauty', 'control', 'peace', 'impact', 'excitement', 'skill', 'understanding', 'respect', 'connection', 'future', 'justice', 'comfort'];
export const WORK_KEYS: WorkStyleKey[] = ['independent', 'collaborative', 'structured', 'flexible', 'leadership', 'support', 'deepFocus', 'fastPaced', 'creative', 'practical'];
export const LEARNING_KEYS: LearningStyleKey[] = ['visual', 'verbal', 'handsOn', 'reflective', 'social', 'structured', 'experimental', 'conceptual'];
export const CORE_FEAR_KEYS: CoreFearKey[] = ['fearWrong', 'fearUnwanted', 'fearFailure', 'fearOrdinary', 'fearIncompetent', 'fearUnsafe', 'fearTrapped', 'fearControlled', 'fearConflict', 'fearAbandoned', 'fearExposed', 'fearMeaningless'];
export const CORE_DESIRE_KEYS: CoreDesireKey[] = ['needIntegrity', 'needNeeded', 'needAchievement', 'needIdentity', 'needUnderstanding', 'needCertainty', 'needFreedom', 'needStrength', 'needPeace', 'needLove', 'needAutonomy', 'needBelonging'];
export const EVIDENCE_KEYS: EvidenceKey[] = ['patternReading', 'possibilitySeeking', 'memoryReferencing', 'sensoryImmediacy', 'personalValueFiltering', 'socialHarmonyMonitoring', 'internalLogicChecking', 'externalEfficiencySeeking', 'futureProjection', 'pastComparison', 'bodyAwareness', 'statusAwareness', 'rejectionSensitivity', 'autonomyProtection', 'controlSeeking', 'intimacySeeking', 'emotionalSuppression', 'emotionalExpression', 'riskAvoidance', 'riskTaking', 'orderSeeking', 'noveltySeeking', 'meaningSeeking', 'validationSeeking', 'truthSeeking', 'peaceSeeking', 'achievementSeeking', 'competenceSeeking', 'loyaltySeeking', 'justiceSeeking', 'comfortSeeking', 'intensitySeeking', 'belongingSeeking', 'shameResponse', 'fearResponse', 'angerResponse', 'withdrawal', 'confrontation', 'appeasement', 'analysisLoop', 'actionFirst', 'observeFirst', 'peopleFirst', 'systemFirst', 'selfFirst', 'dutyFirst', 'boundarySetting', 'reframing', 'energyProtection', 'smallTalkStrain', 'groupVibeReading', 'identityProtection', 'practicalRepair', 'aestheticSensitivity', 'socialRoleReading', 'principleHolding'];
export const CLASSICAL_KEYS: ClassicalTemperamentKey[] = ['melancholic', 'phlegmatic', 'choleric', 'sanguine'];

export const ROLE_WEIGHT: Record<StackRole, number> = {
  dominant: 4,
  auxiliary: 3,
  tertiary: 2,
  inferior: 1,
  opposing: 2,
  critical: 2,
  trickster: 1,
  transformative: 1
};

export const RANK_MULTIPLIERS = [1, 0.65, 0.35, 0.15, -0.1, -0.2];

export function createScoreMap<K extends string>(keys: readonly K[]): Record<K, number> {
  return keys.reduce((acc, key) => {
    acc[key] = 0;
    return acc;
  }, {} as Record<K, number>);
}

export function clampScore(value: number): number {
  if (Number.isNaN(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

export function category(score: number): 'rendah' | 'sedang' | 'tinggi' {
  if (score < 38) return 'rendah';
  if (score < 67) return 'sedang';
  return 'tinggi';
}
