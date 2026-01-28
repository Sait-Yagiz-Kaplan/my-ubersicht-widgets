// Konumlandırma: Sol üst köşe
export const className = `
  left: 30px;
  top: 30px;
  font-family: -apple-system, system-ui, sans-serif;
  user-select: none;
  color: white;

  .container {
    padding: 20px 25px;
    /* Diğer widget'larla aynı buzlu cam efekti */
    background: rgba(12, 12, 12, 0.6);
    backdrop-filter: blur(40px) saturate(180%);
    -webkit-backdrop-filter: blur(40px) saturate(180%);
    border-radius: 24px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 20px 50px rgba(0,0,0,0.4);
  }

  .stat-row {
    margin: 8px 0;
    font-size: 15px;
    font-weight: 300;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }

  .highlight {
    font-weight: 700;
    /* Potra ve System Dots ile uyumlu gümüş geçişi */
    background: linear-gradient(to right, #ffffff 0%, #a0a0a0 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`

export const refreshFrequency = 60000 // Her dakika güncelle

export const render = () => {
  const now = new Date();
  
  // 1. Günün Yüzdesi Hesaplama
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = now - startOfDay;
  const dayPercent = Math.floor((diffMs / 86400000) * 100);

  // 2. Haftanın Kaçıncı Günü (Pazartesi = 1)
  const dayOfWeek = now.getDay() === 0 ? 7 : now.getDay();

  // 3. Yılın Kaçıncı Günü
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diffYear = now - startOfYear;
  const dayOfYear = Math.floor(diffYear / 86400000);

  return (
    <div className="container">
      <div className="stat-row">
        Günün <span className="highlight">%{dayPercent}</span>'ü geçti
      </div>

      <div className="stat-row">
        Haftanın <span className="highlight">{dayOfWeek}.</span> günü
      </div>

      <div className="stat-row">
        Yılın <span className="highlight">{dayOfYear}.</span> günü
      </div>
    </div>
  );
}