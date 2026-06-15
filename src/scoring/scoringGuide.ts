export const scoringGuide = {
  principle:
    'Scoring memakai pola bukti berlapis: respons luar, respons dalam, konteks, role fungsi, evidence dasar, dan konsistensi lintas situasi. Hasil dibaca sebagai kemungkinan tipologi, bukan diagnosis klinis.',
  multipliers: {
    primaryResponse: 1,
    hiddenResponse: 0.55,
    ranking: [1, 0.65, 0.35, 0.15, -0.1, -0.2],
    role: {
      dominant: 4,
      auxiliary: 3,
      tertiary: 2,
      inferior: 1,
      opposing: 2,
      critical: 2,
      trickster: 1,
      transformative: 1
    }
  },
  confidenceFormula:
    'confidence = gapScore 30% + evidenceVolume 20% + contextSpread 20% + consistency 20% + lowContradiction 10%',
  normalization:
    'Setiap sistem dinormalisasi 0–100 memakai rentang skor mentah yang muncul di kategori tersebut, lalu dibaca bersama sebaran evidence dan kontradiksi.'
} as const;
