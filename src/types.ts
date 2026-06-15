export type CognitiveFunction = 'Ni' | 'Ne' | 'Si' | 'Se' | 'Fi' | 'Fe' | 'Ti' | 'Te';
export type StackRole = 'dominant' | 'auxiliary' | 'tertiary' | 'inferior' | 'opposing' | 'critical' | 'trickster' | 'transformative';
export type MBTIType =
  | 'INTJ' | 'INFJ' | 'ENTJ' | 'ENFJ'
  | 'INTP' | 'INFP' | 'ENTP' | 'ENFP'
  | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ'
  | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';
export type MBTIAxisKey = 'I' | 'E' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type EnneagramType = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
export type InstinctKey = 'sp' | 'sx' | 'so';
export type BigFiveKey = 'openness' | 'conscientiousness' | 'extraversion' | 'agreeableness' | 'neuroticism';
export type HexacoKey = 'honestyHumility' | 'emotionality' | 'extraversion' | 'agreeableness' | 'conscientiousness' | 'openness';
export type APAspect = 'L' | 'E' | 'F' | 'V';
export type APSignal = 'confidence' | 'flexibility' | 'insecurity' | 'indifference';
export type APSignalKey = `${APAspect}_${APSignal}`;
export type DISCKey = 'D' | 'I' | 'S' | 'C';
export type RIASECKey = 'realistic' | 'investigative' | 'artistic' | 'social' | 'enterprising' | 'conventional';
export type MoralStyleKey = 'ruleBased' | 'careBased' | 'justiceBased' | 'loyaltyBased' | 'freedomBased' | 'outcomeBased' | 'truthBased' | 'purityIntegrityBased' | 'selfRespectBased';
export type DecisionStyleKey = 'intuitive' | 'analytical' | 'pragmatic' | 'relational' | 'cautious' | 'decisive' | 'reflective' | 'adaptive';
export type ConflictStyleKey = 'avoiding' | 'accommodating' | 'competing' | 'collaborating' | 'compromising' | 'diplomatic';
export type CommunicationStyleKey = 'direct' | 'warm' | 'precise' | 'expressive' | 'reserved' | 'persuasive' | 'supportive' | 'probing';
export type RelationshipKey =
  | 'secureLeaning' | 'anxiousLeaning' | 'avoidantLeaning' | 'fearfulAvoidantLeaning'
  | 'reassuranceSeeking' | 'intimacyFear' | 'abandonmentFear' | 'autonomyProtection'
  | 'emotionalTesting' | 'withdrawalWhenHurt' | 'overExplaining' | 'silentMonitoring';
export type StressResponseKey = 'fight' | 'flight' | 'freeze' | 'fawn' | 'control' | 'collapse' | 'intellectualize' | 'numb' | 'perform' | 'isolate';
export type DefenseKey =
  | 'withdrawal' | 'peoplePleasing' | 'intellectualization' | 'perfectionism' | 'control'
  | 'humorDeflection' | 'idealization' | 'devaluation' | 'emotionalSuppression'
  | 'rationalization' | 'projection' | 'selfBlame' | 'avoidance' | 'overExplaining'
  | 'rumination' | 'monitoring' | 'suppression';
export type ValueKey = 'meaning' | 'freedom' | 'safety' | 'love' | 'truth' | 'success' | 'beauty' | 'control' | 'peace' | 'impact' | 'excitement' | 'skill' | 'understanding' | 'respect' | 'connection' | 'future' | 'justice' | 'comfort';
export type WorkStyleKey = 'independent' | 'collaborative' | 'structured' | 'flexible' | 'leadership' | 'support' | 'deepFocus' | 'fastPaced' | 'creative' | 'practical';
export type LearningStyleKey = 'visual' | 'verbal' | 'handsOn' | 'reflective' | 'social' | 'structured' | 'experimental' | 'conceptual';
export type CoreFearKey = 'fearWrong' | 'fearUnwanted' | 'fearFailure' | 'fearOrdinary' | 'fearIncompetent' | 'fearUnsafe' | 'fearTrapped' | 'fearControlled' | 'fearConflict' | 'fearAbandoned' | 'fearExposed' | 'fearMeaningless';
export type CoreDesireKey = 'needIntegrity' | 'needNeeded' | 'needAchievement' | 'needIdentity' | 'needUnderstanding' | 'needCertainty' | 'needFreedom' | 'needStrength' | 'needPeace' | 'needLove' | 'needAutonomy' | 'needBelonging';
export type EvidenceKey =
  | 'patternReading' | 'possibilitySeeking' | 'memoryReferencing' | 'sensoryImmediacy'
  | 'personalValueFiltering' | 'socialHarmonyMonitoring' | 'internalLogicChecking' | 'externalEfficiencySeeking'
  | 'futureProjection' | 'pastComparison' | 'bodyAwareness' | 'statusAwareness'
  | 'rejectionSensitivity' | 'autonomyProtection' | 'controlSeeking' | 'intimacySeeking'
  | 'emotionalSuppression' | 'emotionalExpression' | 'riskAvoidance' | 'riskTaking'
  | 'orderSeeking' | 'noveltySeeking' | 'meaningSeeking' | 'validationSeeking'
  | 'truthSeeking' | 'peaceSeeking' | 'achievementSeeking' | 'competenceSeeking'
  | 'loyaltySeeking' | 'justiceSeeking' | 'comfortSeeking' | 'intensitySeeking'
  | 'belongingSeeking' | 'shameResponse' | 'fearResponse' | 'angerResponse'
  | 'withdrawal' | 'confrontation' | 'appeasement' | 'analysisLoop'
  | 'actionFirst' | 'observeFirst' | 'peopleFirst' | 'systemFirst'
  | 'selfFirst' | 'dutyFirst' | 'boundarySetting' | 'reframing'
  | 'energyProtection' | 'smallTalkStrain' | 'groupVibeReading' | 'identityProtection'
  | 'practicalRepair' | 'aestheticSensitivity' | 'socialRoleReading' | 'principleHolding';
export type ClassicalTemperamentKey = 'melancholic' | 'phlegmatic' | 'choleric' | 'sanguine';

export type ScoreWeight = {
  cognitive?: Partial<Record<CognitiveFunction, number>>;
  stackRole?: Partial<Record<StackRole, number>>;
  mbtiAxis?: Partial<Record<MBTIAxisKey, number>>;
  enneagram?: Partial<Record<EnneagramType, number>>;
  instinct?: Partial<Record<InstinctKey, number>>;
  bigFive?: Partial<Record<BigFiveKey, number>>;
  hexaco?: Partial<Record<HexacoKey, number>>;
  attitudinalPsyche?: Partial<Record<APSignalKey, number>>;
  disc?: Partial<Record<DISCKey, number>>;
  riasec?: Partial<Record<RIASECKey, number>>;
  moral?: Partial<Record<MoralStyleKey, number>>;
  decision?: Partial<Record<DecisionStyleKey, number>>;
  conflict?: Partial<Record<ConflictStyleKey, number>>;
  communication?: Partial<Record<CommunicationStyleKey, number>>;
  relationship?: Partial<Record<RelationshipKey, number>>;
  stress?: Partial<Record<StressResponseKey, number>>;
  defense?: Partial<Record<DefenseKey, number>>;
  values?: Partial<Record<ValueKey, number>>;
  work?: Partial<Record<WorkStyleKey, number>>;
  learning?: Partial<Record<LearningStyleKey, number>>;
  coreFear?: Partial<Record<CoreFearKey, number>>;
  coreDesire?: Partial<Record<CoreDesireKey, number>>;
  evidence?: Partial<Record<EvidenceKey, number>>;
  classical?: Partial<Record<ClassicalTemperamentKey, number>>;
  reliability?: number;
  ambiguity?: number;
  contradiction?: number;
};

export type AnswerOption = {
  id: string;
  text: string;
  subtleMeaning: string;
  weights: ScoreWeight;
};

export type QuestionKind = 'single' | 'twoLayer' | 'ranking' | 'forcedChoice' | 'scale';
export type PressureLevel = 'low' | 'medium' | 'high' | 'crisis';
export type TimeOrientation = 'past' | 'present' | 'future' | 'mixed';
export type SocialExposure = 'private' | 'semiPrivate' | 'public';
export type EmotionalCharge = 'low' | 'medium' | 'high';

export type QuestionContext = {
  theme: string;
  place: string;
  relationship: string;
  pressureLevel: PressureLevel;
  timeOrientation: TimeOrientation;
  socialExposure: SocialExposure;
  emotionalCharge: EmotionalCharge;
};

export type Question = {
  id: string;
  kind: QuestionKind;
  context: QuestionContext;
  targetSignals: string[];
  text: string;
  reliability: number;
  options: AnswerOption[];
};

export type SingleAnswer = { kind: 'single' | 'forcedChoice' | 'scale'; selectedId: string };
export type TwoLayerAnswer = { kind: 'twoLayer'; primaryId?: string; hiddenId?: string };
export type RankingAnswer = { kind: 'ranking'; order: string[] };
export type UserAnswer = SingleAnswer | TwoLayerAnswer | RankingAnswer;
export type AnswerMap = Record<string, UserAnswer>;

export type ScoreMap<K extends string> = Record<K, number>;
export type RoleMatrix = Record<CognitiveFunction, Record<StackRole, number>>;
export type ContextSpread = Record<string, Record<string, number>>;

export type RawScores = {
  cognitive: ScoreMap<CognitiveFunction>;
  functionRole: RoleMatrix;
  mbtiAxis: ScoreMap<MBTIAxisKey>;
  enneagram: ScoreMap<EnneagramType>;
  instinct: ScoreMap<InstinctKey>;
  bigFive: ScoreMap<BigFiveKey>;
  hexaco: ScoreMap<HexacoKey>;
  attitudinalPsyche: ScoreMap<APSignalKey>;
  disc: ScoreMap<DISCKey>;
  riasec: ScoreMap<RIASECKey>;
  moral: ScoreMap<MoralStyleKey>;
  decision: ScoreMap<DecisionStyleKey>;
  conflict: ScoreMap<ConflictStyleKey>;
  communication: ScoreMap<CommunicationStyleKey>;
  relationship: ScoreMap<RelationshipKey>;
  stress: ScoreMap<StressResponseKey>;
  defense: ScoreMap<DefenseKey>;
  values: ScoreMap<ValueKey>;
  work: ScoreMap<WorkStyleKey>;
  learning: ScoreMap<LearningStyleKey>;
  coreFear: ScoreMap<CoreFearKey>;
  coreDesire: ScoreMap<CoreDesireKey>;
  evidence: ScoreMap<EvidenceKey>;
  classical: ScoreMap<ClassicalTemperamentKey>;
  reliabilityTotal: number;
  answeredCount: number;
  skippedCount: number;
  hiddenResponseCount: number;
  contradictionScore: number;
  ambiguityScore: number;
  contextSpread: ContextSpread;
};

export type NormalizedScores = {
  cognitive: ScoreMap<CognitiveFunction>;
  mbtiAxis: ScoreMap<MBTIAxisKey>;
  enneagram: ScoreMap<EnneagramType>;
  instinct: ScoreMap<InstinctKey>;
  bigFive: ScoreMap<BigFiveKey>;
  hexaco: ScoreMap<HexacoKey>;
  attitudinalPsyche: ScoreMap<APSignalKey>;
  disc: ScoreMap<DISCKey>;
  riasec: ScoreMap<RIASECKey>;
  moral: ScoreMap<MoralStyleKey>;
  decision: ScoreMap<DecisionStyleKey>;
  conflict: ScoreMap<ConflictStyleKey>;
  communication: ScoreMap<CommunicationStyleKey>;
  relationship: ScoreMap<RelationshipKey>;
  stress: ScoreMap<StressResponseKey>;
  defense: ScoreMap<DefenseKey>;
  values: ScoreMap<ValueKey>;
  work: ScoreMap<WorkStyleKey>;
  learning: ScoreMap<LearningStyleKey>;
  coreFear: ScoreMap<CoreFearKey>;
  coreDesire: ScoreMap<CoreDesireKey>;
  evidence: ScoreMap<EvidenceKey>;
  classical: ScoreMap<ClassicalTemperamentKey>;
};

export type RankedScore<T extends string> = { key: T; score: number };
export type ConfidenceLabel = 'lemah' | 'sedang' | 'cukup kuat' | 'kuat' | 'sangat kuat';

export type MBTIResult = {
  topTypes: Array<{ type: MBTIType; score: number; confidence: number; note: string }>;
  functionRanking: Array<RankedScore<CognitiveFunction>>;
  stack: {
    dominant: CognitiveFunction;
    auxiliary: CognitiveFunction;
    tertiary: CognitiveFunction;
    inferior: CognitiveFunction;
    opposing: CognitiveFunction;
    critical: CognitiveFunction;
    trickster: CognitiveFunction;
    transformative: CognitiveFunction;
  };
  dichotomy: Record<'IE' | 'SN' | 'TF' | 'JP', { left: string; right: string; tendency: string; score: number }>;
  explanation: string;
};

export type EnneagramResult = {
  topTypes: Array<RankedScore<EnneagramType>>;
  mainType: EnneagramType;
  wing: `${EnneagramType}w${EnneagramType}`;
  hiddenFear: string;
  mainDesire: string;
  healthyPattern: string;
  stressPattern: string;
  defenseMechanism: string;
};

export type APResult = {
  type: string;
  positions: Array<{ position: 1 | 2 | 3 | 4; aspect: APAspect; reason: string; score: number }>;
  aspectSignals: Record<APAspect, Record<APSignal, number>>;
};

export type TieBreakNote = {
  system: string;
  message: string;
  alternatives: string[];
};

export type FinalResult = {
  summary: string;
  confidence: { score: number; label: ConfidenceLabel; explanation: string };
  mbti: MBTIResult;
  enneagram: EnneagramResult;
  instinctStacking: string;
  instinctRanking: Array<RankedScore<InstinctKey>>;
  tritype: string;
  bigFive: Array<RankedScore<BigFiveKey> & { category: 'rendah' | 'sedang' | 'tinggi' }>;
  hexaco: Array<RankedScore<HexacoKey> & { category: 'rendah' | 'sedang' | 'tinggi' }>;
  socionics: { type: string; quadra: string; note: string };
  temperament: { modern: string; classical: string };
  attitudinalPsyche: APResult;
  disc: Array<RankedScore<DISCKey>>;
  riasec: Array<RankedScore<RIASECKey>>;
  moralStyle: Array<RankedScore<MoralStyleKey>>;
  decisionStyle: Array<RankedScore<DecisionStyleKey>>;
  conflictStyle: Array<RankedScore<ConflictStyleKey>>;
  communicationStyle: Array<RankedScore<CommunicationStyleKey>>;
  relationshipTendency: Array<RankedScore<RelationshipKey>>;
  stressResponse: Array<RankedScore<StressResponseKey>>;
  coreFear: Array<RankedScore<CoreFearKey>>;
  coreDesire: Array<RankedScore<CoreDesireKey>>;
  valuesRanking: Array<RankedScore<ValueKey>>;
  workStyle: Array<RankedScore<WorkStyleKey>>;
  learningStyle: Array<RankedScore<LearningStyleKey>>;
  shadowDefensePattern: Array<RankedScore<DefenseKey>>;
  tieBreakNotes: TieBreakNote[];
  readingAdvice: string[];
};
