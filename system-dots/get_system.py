import psutil
import json
import sys

def get_dots(percent):
    # 4 nokta üzerinden doluluk oranını hesaplar
    count = round((percent / 100) * 4)
    # Eğer kullanım varsa en az 1 nokta dolu görünmesi için (isteğe bağlı)
    if percent > 0 and count == 0: count = 1
    dots = "●" * count + "○" * (4 - count)
    return dots

try:
    # İşlemci Kullanımı
    cpu_p = psutil.cpu_percent(interval=None)
    
    # Bellek Kullanımı
    ram_p = psutil.virtual_memory().percent
    
    # Batarya Durumu
    battery = psutil.sensors_battery()
    bat_p = battery.percent if battery else 100

    res = {
        "cpu": {"dots": get_dots(cpu_p)},
        "ram": {"dots": get_dots(ram_p)},
        "bat": {"dots": get_dots(bat_p)}
    }
except Exception as e:
    res = {"cpu": {"dots":"○○○○"}, "ram": {"dots":"○○○○"}, "bat": {"dots":"○○○○"}, "error": str(e)}

print(json.dumps(res))