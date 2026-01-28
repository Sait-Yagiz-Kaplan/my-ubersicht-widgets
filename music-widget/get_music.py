import sys, json, warnings, urllib.request, math, re, ssl, os
import certifi

# SSL ayarları
secure_context = ssl.create_default_context(cafile=certifi.where())
warnings.simplefilter('ignore')

try:
    import colorgram
except Exception:
    colorgram = None

# === GÜVENLİ TOKEN YÜKLEME ===
def load_genius_token():
    # Python dosyasının olduğu klasördeki .env dosyasını bulur
    env_path = os.path.join(os.path.dirname(__file__), ".env")
    if os.path.exists(env_path):
        try:
            with open(env_path, "r") as f:
                for line in f:
                    if line.startswith("GENIUS_TOKEN="):
                        return line.split("=")[1].strip().strip('"').strip("'")
        except:
            pass
    return ""

GENIUS_TOKEN = load_genius_token()
API_URL = "your_api"
CACHE_PATH = "/tmp/widget_cache.json"

def get_accent(url: str) -> str:
    if colorgram is None:
        return "200, 200, 200"
    try:
        tmp = "/tmp/art.jpg"
        urllib.request.urlretrieve(url, tmp)
        colors = colorgram.extract(tmp, 3)
        for c in colors:
            if (c.rgb.r + c.rgb.g + c.rgb.b) > 130:
                return f"{c.rgb.r}, {c.rgb.g}, {c.rgb.b}"
        return "255, 255, 255"
    except Exception:
        return "200, 200, 200"

def get_lyrics(title: str, artist: str) -> str:
    if not GENIUS_TOKEN:
        return "Token Bulunamadı (.env dosyasını kontrol edin)"
    try:
        from lyricsgenius import Genius
        g = Genius(GENIUS_TOKEN, verbose=False, remove_section_headers=True, timeout=5)
        clean_t = re.sub(r'\(.*?\)|\[.*?\]', '', title).strip()
        song = g.search_song(clean_t, artist)
        return re.sub(r'.*?Lyrics', '', song.lyrics, count=1).strip() if song else ""
    except Exception:
        return ""

res = {
    "status": "IDLE", "title": "", "artist": "", "art": "",
    "lyrics": "", "progress": 0, "time": "", "accent": "255, 255, 255"
}

try:
    req = urllib.request.Request(API_URL, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=0.5, context=secure_context) as r:
        d = json.loads(r.read().decode())

        if not d.get('title') or d.get('status') == 'PAUSED':
            print(json.dumps(res))
            sys.exit(0)

        res["status"] = "PLAYING"
        res["title"] = d.get('title', "")
        res["artist"] = d.get('artist', "Sanatçı")
        v_id = d.get('videoId')

        if v_id:
            res["art"] = f"https://i.ytimg.com/vi/{v_id}/maxresdefault.jpg"
            cache = {}
            if os.path.exists(CACHE_PATH):
                try:
                    with open(CACHE_PATH, "r") as f:
                        cache = json.load(f)
                except Exception:
                    pass

            if cache.get("v_id") != v_id:
                res["accent"] = get_accent(res["art"])
                res["lyrics"] = get_lyrics(res["title"], res["artist"])
                try:
                    with open(CACHE_PATH, "w") as f:
                        json.dump({"v_id": v_id, "accent": res["accent"], "lyrics": res["lyrics"]}, f)
                except Exception:
                    pass
            else:
                res["accent"] = cache.get("accent", "255, 255, 255")
                res["lyrics"] = cache.get("lyrics", "")

        curr, dur = d.get('elapsedSeconds', 0), d.get('songDuration', 0)
        if dur > 0:
            res["progress"] = (curr / dur) * 100
            res["time"] = (
                f"{math.floor(curr/60):02d}:{math.floor(curr%60):02d} / "
                f"{math.floor(dur/60):02d}:{math.floor(dur%60):02d}"
            )

except Exception:
    pass

print(json.dumps(res))