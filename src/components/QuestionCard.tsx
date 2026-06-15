import type { Question, UserAnswer } from '../types';

type QuestionCardProps = {
  question: Question;
  answer?: UserAnswer;
  onChange: (answer: UserAnswer) => void;
};

function isSelected(answer: UserAnswer | undefined, id: string) {
  if (!answer) return false;
  if (answer.kind === 'ranking') return answer.order.includes(id);
  if (answer.kind === 'twoLayer') return answer.primaryId === id || answer.hiddenId === id;
  return answer.selectedId === id;
}

export function QuestionCard({ question, answer, onChange }: QuestionCardProps) {
  const setSingle = (id: string) => onChange({ kind: question.kind as 'single' | 'forcedChoice' | 'scale', selectedId: id });

  const setTwoLayer = (layer: 'primaryId' | 'hiddenId', id: string) => {
    const current = answer?.kind === 'twoLayer' ? answer : { kind: 'twoLayer' as const };
    onChange({ ...current, [layer]: id });
  };

  const toggleRank = (id: string) => {
    const current = answer?.kind === 'ranking' ? answer.order : [];
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id].slice(0, 6);
    onChange({ kind: 'ranking', order: next });
  };

  return (
    <article className="questionCard">
      <div className="contextLine">
        <span>{question.context.theme}</span>
        <span>{question.context.place}</span>
        <span>{question.context.relationship}</span>
      </div>
      <h2>{question.text}</h2>

      {question.kind === 'twoLayer' && (
        <div className="twoLayerGrid">
          <div className="answerLayer">
            <h3>Respons luar yang paling mungkin terlihat</h3>
            <div className="optionList">
              {question.options.map((option) => (
                <button
                  key={`primary-${option.id}`}
                  className={`optionBtn ${answer?.kind === 'twoLayer' && answer.primaryId === option.id ? 'selected' : ''}`}
                  type="button"
                  onClick={() => setTwoLayer('primaryId', option.id)}
                >
                  {option.text}
                </button>
              ))}
            </div>
          </div>
          <div className="answerLayer hiddenLayer">
            <h3>Respons dalam yang mungkin tidak kau tunjukkan</h3>
            <div className="optionList">
              {question.options.map((option) => (
                <button
                  key={`hidden-${option.id}`}
                  className={`optionBtn ${answer?.kind === 'twoLayer' && answer.hiddenId === option.id ? 'selected hiddenSelected' : ''}`}
                  type="button"
                  onClick={() => setTwoLayer('hiddenId', option.id)}
                >
                  {option.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {question.kind === 'ranking' && (
        <div className="rankingBlock">
          <p className="hintText">Klik pilihan sesuai urutan. Pilihan pertama memberi sinyal paling kuat.</p>
          <div className="optionList">
            {question.options.map((option) => {
              const rank = answer?.kind === 'ranking' ? answer.order.indexOf(option.id) : -1;
              return (
                <button
                  key={option.id}
                  className={`optionBtn rankOption ${rank >= 0 ? 'selected' : ''}`}
                  type="button"
                  onClick={() => toggleRank(option.id)}
                >
                  <span className="rankBadge">{rank >= 0 ? rank + 1 : '+'}</span>
                  <span>{option.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {(question.kind === 'single' || question.kind === 'forcedChoice' || question.kind === 'scale') && (
        <div className={`optionList ${question.kind === 'scale' ? 'scaleList' : ''}`}>
          {question.options.map((option) => (
            <button
              key={option.id}
              className={`optionBtn ${isSelected(answer, option.id) ? 'selected' : ''}`}
              type="button"
              onClick={() => setSingle(option.id)}
            >
              {option.text}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
