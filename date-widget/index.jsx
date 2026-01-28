export const className = `
  /* Konumlandırma: Tam orta, iyice yukarıda */
  left: 50%;
  top: 25%;
  transform: translate(-50%, -50%);
  user-select: none;
  pointer-events: none;
  text-align: center;

  @font-face {
    font-family: 'PotraCustom';
    src: url('date-widget/potra/Potra.ttf') format('truetype');
  }

  /* === YENİ: BLUR/KOYU GLASS BACKGROUND === */
  .container {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    padding: 26px 34px;
    border-radius: 28px;

    background: rgba(12, 12, 12, 0.7);
    backdrop-filter: blur(40px) saturate(180%);
    -webkit-backdrop-filter: blur(40px) saturate(180%);

    border: 1px solid rgba(255, 255, 255, 0.08);
    border-top: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
  }

  .day-text {
    font-family: 'PotraCustom', sans-serif;
    font-size: 110px;
    line-height: 0.9;
    text-transform: uppercase;
    letter-spacing: 20px;
    margin-right: -20px; /* Letter-spacing'den kaynaklanan sağ kaymayı dengeler */
    margin-bottom: 5px;
    background: linear-gradient(180deg, #ffffff 0%, #a0a0a0 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.15));
  }

  .small-date {
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 8px;
    color: #ffffff;
    opacity: 0.6;
    margin-top: 10px;
    font-weight: 500;
  }
`

export const refreshFrequency = 60000

export const render = () => {
  const now = new Date()
  
  // 'tr-TR' yerine 'en-US' kullanarak İngilizceye çevirdik
  const dayName = now.toLocaleDateString('en-US', { weekday: 'long' })
  const fullDate = now.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="container">
      <div className="day-text">{dayName}</div>
      <div className="small-date">{fullDate}</div>
    </div>
  )
}