type StartScreenProps = {
  hasSavedAnswers: boolean;
  totalQuestions: number;
  onStart: () => void;
  onResume: () => void;
  onReset: () => void;
};

export function StartScreen({ hasSavedAnswers, totalQuestions, onStart, onResume, onReset }: StartScreenProps) {
  return (
    <main className="startScreen">
      <div className="heroCard">
        <p className="eyebrow">Tes mandiri berbasis pola respons</p>
        <h1>Tes Kepribadian Mendalam</h1>
        <p className="heroText">
          Jawab situasi hidup yang dekat dengan pengalaman manusia: keluarga, relasi, kerja, konflik, rasa malu, masa depan, dan cara kau bertahan saat tertekan.
        </p>
        <div className="noticeBox">
          Tes ini bukan diagnosis klinis. Hasilnya memakai bahasa kemungkinan, kecenderungan, dan indikasi pola yang tampak dari jawabanmu.
        </div>
        <div className="statsGrid">
          <div><strong>{totalQuestions}</strong><span>pertanyaan</span></div>
          <div><strong>32+</strong><span>aspek dibaca</span></div>
          <div><strong>5</strong><span>format jawaban</span></div>
        </div>
        <div className="buttonRow">
          <button className="primaryBtn" type="button" onClick={onStart}>Mulai tes</button>
          {hasSavedAnswers && <button className="secondaryBtn" type="button" onClick={onResume}>Lanjutkan jawaban</button>}
          {hasSavedAnswers && <button className="ghostBtn" type="button" onClick={onReset}>Hapus jawaban</button>}
        </div>
      </div>
    </main>
  );
}
