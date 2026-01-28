// DİKKAT: Klasör adın neyse (örn: system-dots) ./ den sonra o gelmeli.
export const command = './system-dots/venv/bin/python3 ./system-dots/get_system.py'

export const refreshFrequency = 5000 

export const className = `
  right: 30px;
  top: 30px;
  font-family: -apple-system, system-ui, sans-serif;
  user-select: none;

  .container {
    padding: 12px 18px;
    background: rgba(12, 12, 12, 0.6);
    backdrop-filter: blur(30px) saturate(180%);
    -webkit-backdrop-filter: blur(30px) saturate(180%);
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-top: 1px solid rgba(255, 255, 255, 0.15);
    box-shadow: 0 15px 40px rgba(0,0,0,0.3);
    color: white;
    width: 145px;
  }

  .stat-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 6px 0;
  }

  .label { 
    opacity: 0.4; 
    font-size: 10px; 
    font-weight: 700;
    letter-spacing: 1px;
  }

  .dots { 
    letter-spacing: 2.5px; 
    font-size: 14px; 
    background: linear-gradient(to right, #ffffff 0%, #888888 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`

export const render = ({ output, error }) => {
  if (error) return <div className="container" style={{fontSize: '10px', color: '#ff5f56'}}>Hata: {error}</div>;
  if (!output) return null;
  
  try {
    const d = JSON.parse(output);
    return (
      <div className="container">
        <div className="stat-row"><span className="label">CPU</span><span className="dots">{d.cpu.dots}</span></div>
        <div className="stat-row"><span className="label">RAM</span><span className="dots">{d.ram.dots}</span></div>
        <div className="stat-row"><span className="label">BAT</span><span className="dots">{d.bat.dots}</span></div>
      </div>
    );
  } catch (e) {
    return <div className="container" style={{fontSize: '10px', opacity: 0.5}}>Veri bekleniyor...</div>;
  }
}