import type {
  BigFiveKey,
  ClassicalTemperamentKey,
  CommunicationStyleKey,
  ConflictStyleKey,
  CoreDesireKey,
  CoreFearKey,
  DecisionStyleKey,
  DefenseKey,
  DISCKey,
  EnneagramType,
  HexacoKey,
  InstinctKey,
  LearningStyleKey,
  MoralStyleKey,
  RelationshipKey,
  RIASECKey,
  StressResponseKey,
  ValueKey,
  WorkStyleKey
} from '../types';

export const label = {
  bigFive: {
    openness: 'Openness', conscientiousness: 'Conscientiousness', extraversion: 'Extraversion', agreeableness: 'Agreeableness', neuroticism: 'Neuroticism'
  } satisfies Record<BigFiveKey, string>,
  hexaco: {
    honestyHumility: 'Honesty-Humility', emotionality: 'Emotionality', extraversion: 'Extraversion', agreeableness: 'Agreeableness', conscientiousness: 'Conscientiousness', openness: 'Openness'
  } satisfies Record<HexacoKey, string>,
  instinct: { sp: 'Self-preservation', sx: 'One-to-one intensity', so: 'Social belonging' } satisfies Record<InstinctKey, string>,
  disc: { D: 'Dominance', I: 'Influence', S: 'Steadiness', C: 'Compliance' } satisfies Record<DISCKey, string>,
  riasec: { realistic: 'Realistic', investigative: 'Investigative', artistic: 'Artistic', social: 'Social', enterprising: 'Enterprising', conventional: 'Conventional' } satisfies Record<RIASECKey, string>,
  moral: {
    ruleBased: 'berbasis aturan', careBased: 'berbasis kepedulian', justiceBased: 'berbasis keadilan', loyaltyBased: 'berbasis loyalitas', freedomBased: 'berbasis kebebasan', outcomeBased: 'berbasis dampak', truthBased: 'berbasis kebenaran', purityIntegrityBased: 'berbasis integritas', selfRespectBased: 'berbasis harga diri'
  } satisfies Record<MoralStyleKey, string>,
  decision: { intuitive: 'intuitif', analytical: 'analitis', pragmatic: 'pragmatis', relational: 'relasional', cautious: 'hati-hati', decisive: 'tegas', reflective: 'reflektif', adaptive: 'adaptif' } satisfies Record<DecisionStyleKey, string>,
  conflict: { avoiding: 'menghindar sementara', accommodating: 'mengalah untuk meredakan', competing: 'menghadapi langsung', collaborating: 'mencari solusi bersama', compromising: 'mencari titik tengah', diplomatic: 'diplomatis' } satisfies Record<ConflictStyleKey, string>,
  communication: { direct: 'langsung', warm: 'hangat', precise: 'presisi', expressive: 'ekspresif', reserved: 'tertahan', persuasive: 'meyakinkan', supportive: 'mendukung', probing: 'menggali' } satisfies Record<CommunicationStyleKey, string>,
  relationship: {
    secureLeaning: 'cenderung aman', anxiousLeaning: 'peka pada tanda penolakan', avoidantLeaning: 'menjaga jarak saat terluka', fearfulAvoidantLeaning: 'ingin dekat tapi mudah takut', reassuranceSeeking: 'mencari kepastian', intimacyFear: 'takut terlalu bergantung', abandonmentFear: 'takut ditinggalkan', autonomyProtection: 'melindungi otonomi', emotionalTesting: 'menguji respons emosional', withdrawalWhenHurt: 'menarik diri saat sakit hati', overExplaining: 'banyak menjelaskan agar tidak salah dipahami', silentMonitoring: 'memantau diam-diam'
  } satisfies Record<RelationshipKey, string>,
  stress: { fight: 'melawan', flight: 'kabur ke aktivitas', freeze: 'membeku', fawn: 'menenangkan orang lain', control: 'mengendalikan detail', collapse: 'drop', intellectualize: 'menganalisis rasa', numb: 'mati rasa', perform: 'tetap tampil mampu', isolate: 'menyendiri' } satisfies Record<StressResponseKey, string>,
  defense: {
    withdrawal: 'menarik diri', peoplePleasing: 'menyenangkan orang agar aman', intellectualization: 'mengubah rasa menjadi analisis', perfectionism: 'menekan diri agar tidak salah', control: 'mengontrol agar tidak kacau', humorDeflection: 'mengalihkan dengan humor', idealization: 'meninggikan sesuatu', devaluation: 'menjatuhkan nilai sesuatu', emotionalSuppression: 'menahan emosi', rationalization: 'mencari alasan agar terasa aman', projection: 'melempar rasa ke luar', selfBlame: 'menyalahkan diri', avoidance: 'menghindari inti masalah', overExplaining: 'menjelaskan berlebihan', rumination: 'mengulang kejadian di kepala', monitoring: 'memantau tanda kecil', suppression: 'menekan reaksi'
  } satisfies Record<DefenseKey, string>,
  values: { meaning: 'makna', freedom: 'kebebasan', safety: 'keamanan', love: 'cinta', truth: 'kebenaran', success: 'keberhasilan', beauty: 'keindahan', control: 'kendali', peace: 'damai', impact: 'dampak', excitement: 'gairah hidup', skill: 'kemahiran', understanding: 'pemahaman', respect: 'rasa hormat', connection: 'koneksi', future: 'masa depan', justice: 'keadilan', comfort: 'kenyamanan' } satisfies Record<ValueKey, string>,
  work: { independent: 'mandiri', collaborative: 'kolaboratif', structured: 'terstruktur', flexible: 'fleksibel', leadership: 'memimpin arah', support: 'mendukung orang', deepFocus: 'fokus mendalam', fastPaced: 'ritme cepat', creative: 'kreatif', practical: 'praktis' } satisfies Record<WorkStyleKey, string>,
  learning: { visual: 'visual', verbal: 'verbal', handsOn: 'praktik langsung', reflective: 'reflektif', social: 'belajar lewat interaksi', structured: 'terstruktur', experimental: 'eksperimen', conceptual: 'konseptual' } satisfies Record<LearningStyleKey, string>,
  classical: { melancholic: 'melancholic', phlegmatic: 'phlegmatic', choleric: 'choleric', sanguine: 'sanguine' } satisfies Record<ClassicalTemperamentKey, string>
};

export const enneagramDescriptions: Record<EnneagramType, { fear: string; desire: string; healthy: string; stress: string; defense: string }> = {
  '1': { fear: 'takut salah, buruk, atau tidak hidup sesuai standar batin', desire: 'ingin hidup benar, utuh, dan bisa menghormati prinsipnya', healthy: 'lebih lembut pada diri, tetap berprinsip tanpa menghukum semua hal', stress: 'mudah mengencang, mengkritik, atau merasa semua harus diperbaiki', defense: 'perfeksionisme dan suara batin yang keras' },
  '2': { fear: 'takut tidak diinginkan jika tidak berguna bagi orang lain', desire: 'ingin dicintai, dibutuhkan, dan terasa berarti dalam relasi', healthy: 'memberi tanpa diam-diam menagih balasan emosional', stress: 'mudah kecewa saat bantuan tidak dilihat', defense: 'people pleasing dan menahan kebutuhan sendiri' },
  '3': { fear: 'takut gagal, tidak bernilai, atau terlihat tidak berhasil', desire: 'ingin kompeten, dihargai, dan membuktikan diri', healthy: 'bergerak efektif tanpa menjadikan prestasi sebagai harga diri', stress: 'mendorong diri terlalu keras atau menjaga citra secara tegang', defense: 'performing dan image management' },
  '4': { fear: 'takut biasa saja, tidak punya identitas, atau tidak sungguh dipahami', desire: 'ingin otentik, bermakna, dan punya kedalaman pribadi', healthy: 'mampu merasakan dalam tanpa tenggelam di rasa kurang', stress: 'membandingkan diri, menarik diri, atau merawat luka terlalu lama', defense: 'withdrawal, idealisasi, dan rumination' },
  '5': { fear: 'takut tidak mampu, terkuras, atau masuk situasi tanpa pemahaman cukup', desire: 'ingin memahami, siap, dan punya ruang batin yang aman', healthy: 'membagi pemahaman tanpa menghilang dari hidup', stress: 'menarik diri, menunda terlibat, atau menganalisis sampai beku', defense: 'intellectualization dan energy protection' },
  '6': { fear: 'takut tidak aman, salah percaya, atau tidak punya pegangan', desire: 'ingin kepastian, loyalitas, sistem yang dapat dipercaya', healthy: 'berani percaya tanpa berhenti berpikir kritis', stress: 'scanning ancaman, ragu berulang, atau mengetes loyalitas', defense: 'doubt loop dan monitoring' },
  '7': { fear: 'takut terjebak, kehilangan pilihan, atau dipaksa tinggal dalam rasa sakit', desire: 'ingin bebas, hidup, dan tetap punya kemungkinan', healthy: 'hadir pada rasa sulit tanpa langsung kabur ke distraksi', stress: 'melompat ke rencana baru, menertawakan luka, atau menghindari batas', defense: 'reframing dan pain avoidance' },
  '8': { fear: 'takut dikontrol, dilemahkan, atau diserang saat rentan', desire: 'ingin kuat, bebas, dan mampu melindungi yang penting', healthy: 'tegas tanpa harus menguasai semua ruang', stress: 'menyerang dulu, mengeras, atau menolak terlihat butuh', defense: 'kontrol, konfrontasi, dan vulnerability resistance' },
  '9': { fear: 'takut konflik membuat koneksi dan ketenangan hancur', desire: 'ingin damai, stabil, dan tidak tercerabut dari hubungan', healthy: 'tetap lembut tanpa menghilangkan kehendak sendiri', stress: 'menunda marah, menumpulkan diri, atau menghindari keputusan', defense: 'avoidance, self-numbing, dan delayed anger' }
};

export const coreFearText: Record<CoreFearKey, string> = {
  fearWrong: 'takut salah secara prinsip', fearUnwanted: 'takut tidak diinginkan', fearFailure: 'takut gagal atau tidak bernilai', fearOrdinary: 'takut kehilangan keunikan diri', fearIncompetent: 'takut tidak mampu', fearUnsafe: 'takut tidak aman', fearTrapped: 'takut terjebak', fearControlled: 'takut dikontrol', fearConflict: 'takut konflik merusak koneksi', fearAbandoned: 'takut ditinggalkan', fearExposed: 'takut terlihat terlalu rentan', fearMeaningless: 'takut hidup terasa tidak bermakna'
};

export const coreDesireText: Record<CoreDesireKey, string> = {
  needIntegrity: 'butuh hidup selaras dengan prinsip', needNeeded: 'butuh merasa dibutuhkan', needAchievement: 'butuh merasa mampu dan berhasil', needIdentity: 'butuh identitas yang otentik', needUnderstanding: 'butuh memahami dengan jernih', needCertainty: 'butuh kepastian dan pegangan', needFreedom: 'butuh ruang pilihan', needStrength: 'butuh kekuatan dan kemandirian', needPeace: 'butuh damai', needLove: 'butuh cinta', needAutonomy: 'butuh otonomi', needBelonging: 'butuh rasa memiliki tempat'
};
