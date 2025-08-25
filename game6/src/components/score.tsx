export function Score({
  clicks,
  onReset,
  onRandomize,
  disabled,
}: {
  clicks: number;
  onReset: () => void;
  onRandomize: () => void;
  disabled: boolean;
}) {
  return (
    <div className="footerRow">
      <div className="clicks">
        Clicks: <strong>{clicks}</strong>
      </div>
      <div className="actions">
        <button onClick={onRandomize} className="btn primary" disabled={disabled}>
          Randomize
        </button>
        <button onClick={onReset} className="btn" disabled={disabled}>
          Reset
        </button>
      </div>
    </div>
  );
}
