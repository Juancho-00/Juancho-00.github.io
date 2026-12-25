"""Dibuja las miniaturas del portafolio con los datos reales de cada proyecto.

Uso: python exportar_miniaturas.py "<ruta>/tripleten-data-science"
"""
import csv
import json
import random
import sys
from pathlib import Path

base = Path(sys.argv[1])
sitio = Path(__file__).parent.parent
destino = sitio / "src/assets/miniaturas"
W, H = 280, 180
VERDE, GRIS, BRONCE, PLATA, ORO, ROJO = "#2f8f76", "#c3cedb", "#a8683c", "#8592a3", "#c99a1e", "#c8402f"
random.seed(42)


def leer(ruta):
    with open(base / ruta, encoding="utf-8-sig") as f:
        return list(csv.DictReader(f))


def guardar(nombre, cuerpo):
    (destino / f"{nombre}.svg").write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" aria-hidden="true">{cuerpo}</svg>')


def texto(x, y, t, color="#5b6b82", ancla="middle", tam=11):
    return f'<text x="{x}" y="{y}" font-size="{tam}" text-anchor="{ancla}" fill="{color}" font-family="Fira Mono, monospace">{t}</text>'


# Walmart: el pipeline detenido en silver
c = '<path d="M50 90H230" stroke="#b8c4d2" stroke-width="1.5"/>'
for x, color, t in [(50, BRONCE, "bronze"), (110, ROJO, "silver"), (170, GRIS, "snapshots"), (230, GRIS, "gold")]:
    c += f'<circle cx="{x}" cy="90" r="17" fill="{"#fff" if color == GRIS else color}" stroke="{color}" stroke-width="2"/>'
    c += texto(x, 128, t, tam=10)
c += '<path d="M43 90l5 5 9-10" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M104 84l12 12m0-12l-12 12" stroke="#fff" stroke-width="2.4"/>'
guardar("walmart", c)

# Nova: inventario diario de un material contra su mínimo
nova = json.loads((sitio / "src/data/nova.json").read_text())
m = nova["materiales"][8]
tope = max(m["stock"])
px = lambda i: 16 + i * (W - 32) / (len(m["stock"]) - 1)
py = lambda v: 160 - v * 136 / tope
linea = "".join(f'{"M" if i == 0 else "L"}{px(i):.1f} {py(v):.1f}' for i, v in enumerate(m["stock"]))
guardar("nova", f'<path d="{linea}L{px(len(m["stock"]) - 1):.1f} 160L16 160Z" fill="{VERDE}" opacity=".13"/>'
        f'<path d="{linea}" fill="none" stroke="{VERDE}" stroke-width="1.4"/>'
        f'<path d="M16 {py(m["minimo"]):.1f}H264" stroke="{ROJO}" stroke-dasharray="3 3"/>')

# SQL Data Warehouse: esquema estrella
c = ""
for x, y in [(52, 44), (228, 44), (52, 136), (228, 136)]:
    c += f'<path d="M140 90L{x} {y}" stroke="#b8c4d2" stroke-width="1.5"/>'
for x, y in [(52, 44), (228, 44), (52, 136), (228, 136)]:
    c += f'<rect x="{x - 32}" y="{y - 20}" width="64" height="40" fill="#fff" stroke="{PLATA}"/><rect x="{x - 32}" y="{y - 20}" width="64" height="9" fill="{PLATA}"/>'
c += f'<rect x="100" y="62" width="80" height="56" fill="#fff" stroke="{ORO}" stroke-width="1.5"/><rect x="100" y="62" width="80" height="12" fill="{ORO}"/>'
c += "".join(f'<path d="M110 {y}h{w}" stroke="#d8c48a" stroke-width="3"/>' for y, w in [(86, 60), (97, 44), (108, 52)])
guardar("warehouse", c)

# Vehicles: kilometraje contra precio
v = [(float(r["odometer"]), float(r["price"])) for r in leer("Sprint 07 - Proyecto 07/vehicles_us.csv") if r["odometer"]]
v = random.sample([p for p in v if 500 < p[1] < 45000 and p[0] < 280000], 420)
guardar("vehicles", "".join(
    f'<circle cx="{14 + o * 252 / 280000:.0f}" cy="{168 - p * 154 / 45000:.0f}" r="2.6" fill="{VERDE}" opacity=".38"/>' for o, p in v))

# Zuber: duración de los viajes con y sin lluvia
z = leer("Sprint 08 - Proyecto 08/data/project_sql_result_07.csv")
c = ""
for fila, (clima, color, nombre) in enumerate([("Good", GRIS, "sin lluvia"), ("Bad", VERDE, "con lluvia")]):
    minutos = [float(r["duration_seconds"]) / 60 for r in z if r["weather_conditions"] == clima]
    minutos = [x for x in minutos if 10 < x < 65]
    cuentas = [sum(a <= x < a + 2.5 for x in minutos) for a in [10 + 2.5 * k for k in range(22)]]
    base_y = 82 + fila * 80
    for k, n in enumerate(cuentas):
        alto = n * 58 / max(cuentas)
        if alto:
            c += f'<rect x="{16 + k * 11.3:.1f}" y="{base_y - alto:.1f}" width="10" height="{alto:.1f}" fill="{color}"/>'
    c += f'<path d="M16 {base_y}H264" stroke="#b8c4d2"/>' + texto(264, base_y - 46, nombre, ancla="end")
guardar("zuber", c)

# Derivados: riesgo contra retorno (tabla 4 del informe)
c = f'<path d="M34 16V152H264" fill="none" stroke="#b8c4d2"/>' + texto(149, 170, "volatilidad", tam=10)
for nombre, riesgo, ret in [("CSCO", 24.14, 16.40), ("ADI", 27.99, 22.84), ("AMGN", 23.28, 16.10), ("NDX", 19.02, 19.45)]:
    x, y = 34 + (riesgo - 17) * 18, 152 - (ret - 14) * 13
    color = BRONCE if nombre == "NDX" else VERDE
    c += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="7" fill="{color}"/>'
    c += texto(round(x) + (12 if nombre in ("CSCO", "NDX") else -12), round(y) + 4, nombre, ancla="start" if nombre in ("CSCO", "NDX") else "end")
guardar("derivados", c)

# Beta Bank: probabilidad de abandono por cliente
b = json.loads((sitio / "src/data/beta-bank.json").read_text())
tope = max(x + y for x, y in zip(b["sequedan"], b["sevan"]))
c = ""
for k, (q, s) in enumerate(zip(b["sequedan"], b["sevan"])):
    x, hq, hs = 16 + k * 6.2, q * 136 / tope, s * 136 / tope
    c += f'<rect x="{x:.1f}" y="{160 - hq:.1f}" width="5.2" height="{hq:.1f}" fill="{GRIS}"/><rect x="{x:.1f}" y="{160 - hq - hs:.1f}" width="5.2" height="{hs:.1f}" fill="{VERDE}"/>'
c += '<path d="M145 16V164" stroke="#070b1a" stroke-width="1.5"/>'
guardar("beta-bank", c)

# OilyGiant: intervalo del 95 % del beneficio por región
c = f'<path d="M{40 + 3 * 18} 20V158" stroke="{ROJO}" stroke-dasharray="3 3"/>'
for i, (r, bajo, media, alto) in enumerate([(0, -1.21, 4.06, 9.24), (1, 0.65, 4.79, 8.62), (2, -2.06, 3.63, 8.62)]):
    y, f, color = 42 + i * 46, (lambda n: 94 + n * 18), VERDE if r == 1 else PLATA
    c += f'<path d="M{f(bajo):.0f} {y}H{f(alto):.0f}" stroke="{color}" stroke-width="6" stroke-linecap="round" opacity=".4"/><circle cx="{f(media):.0f}" cy="{y}" r="7" fill="{color}"/>'
    c += texto(14, y + 4, f"R{r}", ancla="start")
guardar("oilygiant", c)

# Megaline: minutos contra datos, por plan
u = random.sample(leer("Sprint 10 - Proyecto 10/data/users_behavior.csv"), 480)
guardar("megaline", "".join(
    f'<circle cx="{14 + min(float(r["minutes"]), 1200) * 252 / 1200:.0f}" cy="{168 - min(float(r["mb_used"]), 40000) * 154 / 40000:.0f}" r="2.4" fill="{VERDE if r["is_ultra"] == "1" else "#9fb0c3"}" opacity=".6"/>' for r in u))
print("Miniaturas:", len(list(destino.glob("*.svg"))))
