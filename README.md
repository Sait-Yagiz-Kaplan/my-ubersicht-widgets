# macOS Übersicht Widgets Collection

Five desktop widgets for macOS, built for [Übersicht](https://tracesof.net/uebersicht/).

| Widget | What it displays |
| --- | --- |
| [Music Widget](music-widget/) | Current track, lyrics when available, and an accent color based on artwork |
| [Date Widget](date-widget/) | Date and weekday using the bundled Potra font |
| [Day Phase Clock](day-phase-clock/) | Clock with Turkish labels for the time of day |
| [System Dots](system-dots/) | CPU, RAM, and battery indicators |
| [Time Progress](time-progress/) | Day progress, weekday number, and day of the year |

## Installation

Open the widgets folder from the Übersicht menu. Copy the widget folders you want directly into that folder and keep their names. The two command-based widgets look for Python in paths relative to that folder. Run these commands from the Übersicht widgets folder if you installed both.

```sh
python3 -m venv music-widget/.venv
music-widget/.venv/bin/python3 -m pip install certifi colorgram.py lyricsgenius

python3 -m venv system-dots/venv
system-dots/venv/bin/python3 -m pip install psutil
```

For Genius lyrics integration, create a local `music-widget/.env` file and set `GENIUS_TOKEN` to your own token. Keep the file local. The other three widgets run without Python.
