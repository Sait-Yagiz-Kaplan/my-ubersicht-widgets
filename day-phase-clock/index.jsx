export const refreshFrequency = 60000;

export const className = `
  left: 40px;
  bottom: 40px;
  user-select: none;
  pointer-events: none;
  font-family: -apple-system, system-ui, sans-serif;
  letter-spacing: 1.5px;
  line-height: 1.3;
  color: white;

  .card {
    background: rgba(20, 20, 20, 0.65);
    backdrop-filter: blur(25px) saturate(180%);
    -webkit-backdrop-filter: blur(25px) saturate(180%);
    border-radius: 14px;
    padding: 12px 16px;
    border: 1px solid rgba(255,255,255,0.08);
    box-shadow: 0 12px 30px rgba(0,0,0,0.35);
    display: inline-block;
  }

  .label {
    font-size: 13px;
    text-transform: lowercase;
    opacity: 0.8;
    margin-bottom: 2px;
  }

  .time {
    font-size: 26px;
    font-weight: 500;
    letter-spacing: 3px;
    text-shadow: 0 4px 16px rgba(0,0,0,0.45);
  }
`;

function getPhase(hour) {
  if (hour >= 5 && hour < 12) return "sabah";
  if (hour >= 12 && hour < 18) return "öğlen";
  if (hour >= 18 && hour < 23) return "akşam";
  return "gece";
}

export const render = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const label = getPhase(hours);
  const hourStr = String(hours).padStart(2, "0");

  return (
    <div className="card">
      <div className="label">{label}</div>
      <div className="time">{hourStr}:{minutes}</div>
    </div>
  );
};