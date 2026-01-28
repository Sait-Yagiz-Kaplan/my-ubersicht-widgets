// DİKKAT: Klasör adın neyse (örn: music-widget) ./ den sonra o gelmeli.
export const command = './music-widget/.venv/bin/python3 ./music-widget/get_music.py'

export const refreshFrequency = 1000
export const handleEvents = true

export const className = `
  right: 30px; bottom: 30px; font-family: -apple-system, system-ui, sans-serif;
  transition: opacity 1s ease-in-out;

  .container {
    display: flex; width: 540px; height: 240px;
    background: rgba(12, 12, 12, 0.7); backdrop-filter: blur(40px) saturate(180%);
    border-radius: 28px; padding: 20px; box-sizing: border-box;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-top: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 20px 50px rgba(0,0,0,0.5); color: white;
  }
  .art { width: 200px; height: 200px; border-radius: 18px; object-fit: cover; }
  .info { flex: 1; margin-left: 20px; display: flex; flex-direction: column; overflow: hidden; }
  .title { font-size: 20px; font-weight: 800; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .artist { font-size: 14px; opacity: 0.5; margin: 3px 0; }
  .lyrics-box { flex: 1; margin: 8px 0; font-size: 13.5px; line-height: 1.8; opacity: 0.8; overflow-y: auto; padding-right: 5px; mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent); -webkit-mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent); }
  .lyrics-box::-webkit-scrollbar { width: 2px; }
  .lyrics-box::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 10px; }
  .bar-bg { width: 100%; height: 4px; background: rgba(255,255,255,0.1); border-radius: 2px; margin-top: 8px; }
  .bar-fill { height: 100%; border-radius: 2px; transition: width 0.5s linear; }
  .time { display: flex; justify-content: space-between; font-size: 9px; opacity: 0.35; margin-top: 5px; }
`

export const render = ({ output, error }) => {
  if (error || !output) return null
  try {
    const d = JSON.parse(output)
    if (d.status === 'IDLE') return <div style={{ opacity: 0 }} />

    const accent = `rgb(${d.accent})`
    const [t1, t2] = (d.time || '00:00 / 00:00').split(' / ')

    return (
      <div className="container">
        <img className="art" src={d.art} style={{ boxShadow: `0 10px 40px rgba(${d.accent}, 0.2)` }} />
        <div className="info">
          <h1 className="title" style={{ color: accent }}>{d.title}</h1>
          <p className="artist">{d.artist}</p>
          <div className="lyrics-box">
            <div style={{ whiteSpace: 'pre-wrap' }}>{d.lyrics}</div>
          </div>
          <div className="progress-wrap">
            <div className="bar-bg">
              <div className="bar-fill" style={{ width: `${d.progress}%`, background: accent }} />
            </div>
            <div className="time">
              <span>{t1}</span>
              <span>{t2}</span>
            </div>
          </div>
        </div>
      </div>
    )
  } catch { return null }
}