import type { FinalResult, RankedScore } from '../types';
import { coreDesireText, coreFearText, label } from '../data/resultDescriptions';
import { ResultSection } from './ResultSection';

type ResultPageProps = {
  result: FinalResult;
  onRestart: () => void;
};

function nameFor(system: keyof typeof label, key: string) {
  const group = label[system] as Record<string, string>;
  return group[key] ?? key;
}

function BarList<T extends string>({ items, labelMap, limit = 6 }: { items: Array<RankedScore<T> & { category?: string }>; labelMap?: Record<T, string>; limit?: number }) {
  return (
    <div className="barList">
      {items.slice(0, limit).map((item) => (
        <div className="barItem" key={item.key}>
          <div className="barTop"><span>{labelMap?.[item.key] ?? item.key}</span><span>{Math.round(item.score)}{item.category ? ` · ${item.category}` : ''}</span></div>
          <div className="miniTrack"><div className="miniFill" style={{ width: `${Math.max(0, Math.min(100, item.score))}%` }} /></div>
        </div>
      ))}
    </div>
  );
}

export function resultToText(result: FinalResult) {
  const lines = [
    'Tes Kepribadian Mendalam',
    '',
    'RINGKASAN',
    result.summary,
    '',
    `Confidence: ${result.confidence.score}/100 (${result.confidence.label})`,
    '',
    'TOP 3 MBTI',
    ...result.mbti.topTypes.map((item, index) => `${index + 1}. ${item.type} — ${Math.round(item.score)} | ${item.note}`),
    '',
    `Ranking fungsi: ${result.mbti.functionRanking.map((item) => `${item.key} ${Math.round(item.score)}`).join(', ')}`,
    `Stack: Dominant ${result.mbti.stack.dominant}, Auxiliary ${result.mbti.stack.auxiliary}, Tertiary ${result.mbti.stack.tertiary}, Inferior ${result.mbti.stack.inferior}`,
    `Shadow: Opposing ${result.mbti.stack.opposing}, Critical ${result.mbti.stack.critical}, Trickster ${result.mbti.stack.trickster}, Transformative ${result.mbti.stack.transformative}`,
    '',
    `Enneagram: ${result.enneagram.wing} | Tritype ${result.tritype} | Instinct ${result.instinctStacking}`,
    `Core fear: ${result.enneagram.hiddenFear}`,
    `Core desire: ${result.enneagram.mainDesire}`,
    '',
    `Socionics estimate: ${result.socionics.type} | Quadra ${result.socionics.quadra}`,
    `Temperament: ${result.temperament.modern}, ${result.temperament.classical}`,
    `Attitudinal Psyche: ${result.attitudinalPsyche.type}`,
    '',
    `DISC: ${result.disc.slice(0, 4).map((item) => item.key).join(' > ')}`,
    `RIASEC: ${result.riasec.slice(0, 6).map((item) => item.key).join(' > ')}`,
    `Moral style: ${result.moralStyle.slice(0, 3).map((item) => nameFor('moral', item.key)).join(', ')}`,
    `Decision style: ${result.decisionStyle.slice(0, 3).map((item) => nameFor('decision', item.key)).join(', ')}`,
    `Conflict style: ${result.conflictStyle.slice(0, 3).map((item) => nameFor('conflict', item.key)).join(', ')}`,
    `Communication style: ${result.communicationStyle.slice(0, 3).map((item) => nameFor('communication', item.key)).join(', ')}`,
    `Relationship tendency: ${result.relationshipTendency.slice(0, 3).map((item) => nameFor('relationship', item.key)).join(', ')}`,
    `Stress response: ${result.stressResponse.slice(0, 3).map((item) => nameFor('stress', item.key)).join(', ')}`,
    `Defense pattern: ${result.shadowDefensePattern.slice(0, 3).map((item) => nameFor('defense', item.key)).join(', ')}`,
    '',
    'Saran membaca hasil:',
    ...result.readingAdvice.map((item) => `- ${item}`)
  ];
  return lines.join('\n');
}

export function ResultPage({ result, onRestart }: ResultPageProps) {
  const copy = async () => {
    await navigator.clipboard.writeText(resultToText(result));
  };

  return (
    <main className="resultPage">
      <section className="resultHero">
        <p className="eyebrow">Hasil interpretasi tipologi</p>
        <h1>Tes Kepribadian Mendalam</h1>
        <p>{result.summary}</p>
        <div className="confidenceBox">
          <strong>{result.confidence.score}/100</strong>
          <span>{result.confidence.label}</span>
          <small>{result.confidence.explanation}</small>
        </div>
        <div className="buttonRow">
          <button className="primaryBtn" type="button" onClick={copy}>Salin hasil</button>
          <button className="secondaryBtn" type="button" onClick={onRestart}>Ulangi tes</button>
        </div>
      </section>

      <ResultSection title="1. Ringkasan utama" subtitle="Baca ini sebagai pola yang tampak dari jawaban, bukan label mutlak.">
        <p className="softText">{result.mbti.explanation}</p>
      </ResultSection>

      <ResultSection title="2. Top 3 MBTI dan stack fit">
        <div className="cardsGrid">
          {result.mbti.topTypes.map((item, index) => (
            <div className="miniCard" key={item.type}>
              <span className="rankLabel">#{index + 1}</span>
              <h3>{item.type}</h3>
              <p>{Math.round(item.score)} poin · confidence {item.confidence}/100</p>
              <small>{item.note}</small>
            </div>
          ))}
        </div>
      </ResultSection>

      <ResultSection title="3. Ranking fungsi kognitif">
        <BarList items={result.mbti.functionRanking} limit={8} />
      </ResultSection>

      <ResultSection title="4. Stack dan shadow role">
        <div className="roleGrid">
          <div><span>Dominant</span><strong>{result.mbti.stack.dominant}</strong></div>
          <div><span>Auxiliary</span><strong>{result.mbti.stack.auxiliary}</strong></div>
          <div><span>Tertiary</span><strong>{result.mbti.stack.tertiary}</strong></div>
          <div><span>Inferior</span><strong>{result.mbti.stack.inferior}</strong></div>
          <div><span>Opposing</span><strong>{result.mbti.stack.opposing}</strong></div>
          <div><span>Critical parent</span><strong>{result.mbti.stack.critical}</strong></div>
          <div><span>Trickster</span><strong>{result.mbti.stack.trickster}</strong></div>
          <div><span>Transformative</span><strong>{result.mbti.stack.transformative}</strong></div>
        </div>
      </ResultSection>

      <ResultSection title="5. MBTI dichotomy">
        <div className="cardsGrid four">
          {Object.entries(result.mbti.dichotomy).map(([axis, data]) => (
            <div className="miniCard" key={axis}>
              <h3>{axis}</h3>
              <p>{data.left} / {data.right}</p>
              <strong>{data.tendency}</strong>
            </div>
          ))}
        </div>
      </ResultSection>

      <ResultSection title="6. Enneagram, wing, instinct, tritype">
        <div className="cardsGrid">
          <div className="miniCard"><h3>{result.enneagram.wing}</h3><p>Top Enneagram</p><small>{result.enneagram.defenseMechanism}</small></div>
          <div className="miniCard"><h3>{result.instinctStacking}</h3><p>Instinctual stacking</p><small>{result.instinctRanking.map((item) => item.key).join(' > ')}</small></div>
          <div className="miniCard"><h3>{result.tritype}</h3><p>Tritype</p><small>Heart, head, dan gut dipilih dari skor relatif.</small></div>
        </div>
        <div className="twoCol">
          <div><h3>Top Enneagram</h3><BarList items={result.enneagram.topTypes} limit={3} /></div>
          <div><h3>Pola sehat dan stres</h3><p>{result.enneagram.healthyPattern}</p><p>{result.enneagram.stressPattern}</p></div>
        </div>
      </ResultSection>

      <ResultSection title="7. Core fear dan core desire">
        <div className="twoCol">
          <div><h3>Core fear</h3><BarList items={result.coreFear} labelMap={coreFearText} limit={5} /></div>
          <div><h3>Core desire</h3><BarList items={result.coreDesire} labelMap={coreDesireText} limit={5} /></div>
        </div>
      </ResultSection>

      <ResultSection title="8. Big Five dan HEXACO">
        <div className="twoCol">
          <div><h3>Big Five</h3><BarList items={result.bigFive} labelMap={label.bigFive} limit={5} /></div>
          <div><h3>HEXACO</h3><BarList items={result.hexaco} labelMap={label.hexaco} limit={6} /></div>
        </div>
      </ResultSection>

      <ResultSection title="9. Socionics dan temperament">
        <div className="cardsGrid">
          <div className="miniCard"><h3>{result.socionics.type}</h3><p>Socionics estimate</p><small>{result.socionics.note}</small></div>
          <div className="miniCard"><h3>{result.socionics.quadra}</h3><p>Quadra tendency</p></div>
          <div className="miniCard"><h3>{result.temperament.modern}</h3><p>Temperament MBTI</p></div>
          <div className="miniCard"><h3>{result.temperament.classical}</h3><p>Classical temperament</p></div>
        </div>
      </ResultSection>

      <ResultSection title="10. Attitudinal Psyche / Psychosophy">
        <div className="apType">{result.attitudinalPsyche.type}</div>
        <div className="cardsGrid four">
          {result.attitudinalPsyche.positions.map((item) => (
            <div className="miniCard" key={item.position}>
              <h3>{item.position}{item.aspect}</h3>
              <p>{item.reason}</p>
              <small>{item.score}/100</small>
            </div>
          ))}
        </div>
      </ResultSection>

      <ResultSection title="11. DISC dan RIASEC">
        <div className="twoCol">
          <div><h3>DISC</h3><BarList items={result.disc} labelMap={label.disc} limit={4} /></div>
          <div><h3>RIASEC</h3><BarList items={result.riasec} labelMap={label.riasec} limit={6} /></div>
        </div>
      </ResultSection>

      <ResultSection title="12. Moral, decision, conflict, communication">
        <div className="twoCol">
          <div><h3>Moral style</h3><BarList items={result.moralStyle} labelMap={label.moral} limit={5} /></div>
          <div><h3>Decision-making</h3><BarList items={result.decisionStyle} labelMap={label.decision} limit={5} /></div>
          <div><h3>Conflict style</h3><BarList items={result.conflictStyle} labelMap={label.conflict} limit={5} /></div>
          <div><h3>Communication</h3><BarList items={result.communicationStyle} labelMap={label.communication} limit={5} /></div>
        </div>
      </ResultSection>

      <ResultSection title="13. Relasi, stres, dan defense pattern">
        <div className="twoCol">
          <div><h3>Relationship tendency</h3><BarList items={result.relationshipTendency} labelMap={label.relationship} limit={6} /></div>
          <div><h3>Stress response</h3><BarList items={result.stressResponse} labelMap={label.stress} limit={6} /></div>
          <div><h3>Shadow / defense pattern</h3><BarList items={result.shadowDefensePattern} labelMap={label.defense} limit={6} /></div>
        </div>
      </ResultSection>

      <ResultSection title="14. Values, work style, learning style">
        <div className="twoCol">
          <div><h3>Values ranking</h3><BarList items={result.valuesRanking} labelMap={label.values} limit={8} /></div>
          <div><h3>Work style</h3><BarList items={result.workStyle} labelMap={label.work} limit={6} /></div>
          <div><h3>Learning style</h3><BarList items={result.learningStyle} labelMap={label.learning} limit={6} /></div>
        </div>
      </ResultSection>

      <ResultSection title="15. Catatan hasil dekat dan saran membaca">
        {result.tieBreakNotes.length ? (
          <div className="noteList">
            {result.tieBreakNotes.map((note) => (
              <div className="noticeBox" key={note.system}><strong>{note.system}</strong><p>{note.message}</p><small>Alternatif: {note.alternatives.join(', ')}</small></div>
            ))}
          </div>
        ) : <p className="softText">Tidak ada gap yang terlalu dekat pada sistem utama, tetapi hasil tetap perlu dibaca sebagai interpretasi.</p>}
        <ul className="adviceList">
          {result.readingAdvice.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </ResultSection>
    </main>
  );
}
