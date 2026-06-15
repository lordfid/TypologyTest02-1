type ProgressBarProps = {
  current: number;
  total: number;
};

export function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = Math.round((current / Math.max(total, 1)) * 100);
  return (
    <div className="progressWrap" aria-label={`Kemajuan ${percent}%`}>
      <div className="progressMeta">
        <span>Pertanyaan {current} dari {total}</span>
        <span>{percent}%</span>
      </div>
      <div className="progressTrack">
        <div className="progressFill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
