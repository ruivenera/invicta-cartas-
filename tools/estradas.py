"""Gera as estradas do mapa da Invicta a partir de pontos reais do Grande Porto.

As estradas estão escritas em latitude e longitude (nós, pontes e centros conhecidos, aproximados à mão).
Como o mapa do jogo está esticado no centro e apertado na periferia, os pontos reais são levados para as
coordenadas do jogo com uma deformação suave (thin-plate spline) que encaixa os centros das zonas e as pontes
sobre o Douro nos sítios onde o jogo os desenha. O resultado vai para app/js/50-estradas.js.

Correr: python3 tools/estradas.py
"""
import json, math, os, re
import numpy as np
from scipy.interpolate import RBFInterpolator

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LAT0 = 41.15
KX = 111.32 * math.cos(math.radians(LAT0))
KY = 110.57


def km(lat, lon):
    return ((lon + 8.6) * KX, (lat - LAT0) * KY)


# ---------- zonas do jogo (coordenadas no ficheiro) ----------
src = open(os.path.join(ROOT, "app/js/04-nuvem-e-mapa.js"), encoding="utf-8").read()
ZG = {m.group(1): (float(m.group(2)), float(m.group(3))) for m in re.finditer(r'\[\s*"([^"]+)",\s*(-?\d+),\s*(-?\d+),\s*"[lrtb]",\s*"', src)}

# onde fica cada zona na realidade (algumas puxadas um pouco para respeitarem a ordem do mapa do jogo)
ZR = {
    "Leça da Palmeira": (41.1960, -8.7010),
    "Leixões": (41.1860, -8.7030),
    "Matosinhos": (41.1790, -8.6880),
    "NorteChopping": (41.1870, -8.6500),
    "Foz": (41.1505, -8.6730),
    "Boavista": (41.1575, -8.6340),
    "Baixa": (41.1455, -8.6110),
    "Bolhão": (41.1495, -8.6055),
    "Ribeira": (41.1412, -8.6130),
    "Gaia": (41.1355, -8.6100),
    "Campanhã": (41.1485, -8.5855),
    "Estádio do Dragoeiro": (41.1617, -8.5836),
    "Aeroporto": (41.2440, -8.6790),
    "Maia": (41.2350, -8.6200),
    "Paranhos": (41.1720, -8.6040),
    "Rio Tinto": (41.1780, -8.5600),
    "Valongo": (41.1900, -8.4980),
    "Gondomar": (41.1520, -8.5320),
    "Parque da Cidade": (41.1700, -8.6780),
    "Palácio de Cristal": (41.1478, -8.6255),
    "Afurada": (41.1405, -8.6470),
    "Praia da Madalena": (41.1050, -8.6580),
    "Espinho": (41.0080, -8.6420),
    "Serra de Valongo": (41.2050, -8.4800),
    "A1 · Carvalhos": (41.0800, -8.5870),
    "Santa Maria da Feira": (40.9260, -8.5480),
    "Póvoa de Varzim": (41.3830, -8.7600),
    "Vila do Conde": (41.3530, -8.7420),
    "Baltar": (41.1930, -8.3880),
    "Senhora da Hora": (41.1830, -8.6610),
    "Ermesinde": (41.2170, -8.5520),
    "Avintes": (41.1080, -8.5520),
    "Leça do Balio": (41.2220, -8.6050),
    "São Mamede de Infesta": (41.2000, -8.6180),
    "Esmoriz": (40.9580, -8.6290),
}
# pontes e pontos do rio (coordenada do jogo em cima do rio desenhado)
EXTRA = [
    ((41.1470, -8.6405), (302, 645)),  # Ponte da Arrábida
    ((41.1398, -8.6094), (578, 621)),  # Ponte Luís I
    ((41.1395, -8.6037), (640, 610)),  # Ponte do Infante
    ((41.1433, -8.5983), (678, 600)),  # Ponte de São João (comboio)
    ((41.1435, -8.5797), (800, 553)),  # Ponte do Freixo
    ((41.1440, -8.6770), (86, 650)),  # foz do Douro
    ((41.1450, -8.6480), (205, 659)),  # rio em frente à Afurada
    ((41.1440, -8.6262), (430, 650)),  # rio em Massarelos
    ((41.1390, -8.5520), (980, 548)),  # rio em Valbom
    ((41.1250, -8.5100), (1150, 600)),  # rio a caminho de Crestuma
    ((41.1680, -8.6905), (130, 440)),  # Castelo do Queijo
    ((41.3420, -8.7510), (196, -652)),  # foz do Ave
    ((41.3450, -8.7050), (360, -655)),  # Ave a montante
    ((41.1865, -8.7000), (150, 246)),  # foz do Leça
    ((41.1960, -8.6700), (330, 200)),  # Leça a montante
]

C_real = [km(*ZR[n]) for n in ZR if n in ZG] + [km(*r) for r, g in EXTRA]
C_game = [ZG[n] for n in ZR if n in ZG] + [g for r, g in EXTRA]
missing = [n for n in ZG if n not in ZR] + [n for n in ZR if n not in ZG]
assert not missing and len(ZG) >= 35, missing
WARP = RBFInterpolator(np.array(C_real), np.array(C_game), kernel="thin_plate_spline", smoothing=0.002)


def warp(pts):
    return WARP(np.array([km(a, b) for a, b in pts]))


# ---------- água no mapa do jogo ----------
def bez(path, n=40):
    nums = [float(v) for v in re.findall(r"-?\d+(?:\.\d+)?", path)]
    x, y = nums[0], nums[1]
    out = [(x, y)]
    k = 2
    while k + 5 < len(nums) + 1 and k < len(nums):
        x1, y1, x2, y2, x3, y3 = nums[k : k + 6]
        for i in range(1, n + 1):
            t = i / n
            u = 1 - t
            out.append((u**3 * x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t**3 * x3, u**3 * y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t**3 * y3))
        x, y = x3, y3
        k += 6
    return out


DOURO = bez("M1150 600C1090 590 1040 548 980 548C940 548 920 556 900 560") + bez(
    "M900 560C840 575 800 548 760 560C720 572 690 600 640 610C600 618 570 620 540 626C500 634 470 648 430 650C380 652 340 640 300 645C250 650 210 660 170 656C140 652 115 650 80 650"
)
AVE = bez("M194 -652C240 -642 300 -664 360 -654C420 -644 480 -664 560 -656C640 -650 700 -672 780 -662")
LECA = bez("M330 200C280 214 220 232 150 246")
WATER = [(np.array(DOURO), 17.5, "douro"), (np.array(AVE), 6, "ave"), (np.array(LECA), 5, "leca")]
COAST = [(168, -1050), (184, -800), (194, -560), (196, -350), (160, -60), (150, 0), (122, 170), (140, 236), (132, 300), (118, 420), (100, 560), (92, 640), (108, 820), (120, 1000), (136, 1350), (150, 1650)]


def coast(y):
    if y <= COAST[0][1]:
        return COAST[0][0]
    for (x0, y0), (x1, y1) in zip(COAST, COAST[1:]):
        if y <= y1:
            return x0 + (x1 - x0) * (y - y0) / (y1 - y0)
    return COAST[-1][0]


LAG = (194, 1386, 40, 19)  # a Barrinha de Esmoriz (lagoa): centro e meios-eixos


def in_lagoon(p, m=0):
    cx, cy, rx, ry = LAG
    return ((p[0] - cx) / (rx + m)) ** 2 + ((p[1] - cy) / (ry + m)) ** 2 < 1


def water_at(p):
    for arr, hw, nm in WATER:
        d = np.min(np.hypot(arr[:, 0] - p[0], arr[:, 1] - p[1]))
        if d < hw:
            return nm
    return None


def densify(pts, step=0.12):
    out = []
    for (a, b), (c, d) in zip(pts, pts[1:]):
        p, q = km(a, b), km(c, d)
        n = max(1, int(math.hypot(q[0] - p[0], q[1] - p[1]) / step))
        for i in range(n):
            t = i / n
            out.append((a + (c - a) * t, b + (d - b) * t))
    out.append(pts[-1])
    return out


def simplify(P, tol=0.6):
    """Douglas-Peucker em coordenadas do jogo."""
    if len(P) < 3:
        return P
    a, b = np.array(P[0]), np.array(P[-1])
    ab = b - a
    L = np.hypot(*ab) or 1
    d = [abs(ab[0] * (a[1] - p[1]) - ab[1] * (a[0] - p[0])) / L for p in P[1:-1]]
    i = int(np.argmax(d)) + 1
    if d[i - 1] > tol:
        return simplify(P[: i + 1], tol)[:-1] + simplify(P[i:], tol)
    return [P[0], P[-1]]


def pathd(P):
    P = simplify([tuple(p) for p in P])
    return "M" + "L".join(f"{x:.1f} {y:.1f}".replace(".0 ", " ").replace(".0L", "L") for x, y in P)


# ---------- a rede de estradas (latitude, longitude) ----------
ARR = [(41.1490, -8.6405), (41.1440, -8.6410)]
R = []


def road(cls, name, ref, pts, lab=True, bank=None):
    R.append({"c": cls, "n": name, "r": ref, "p": pts, "lab": lab, "bank": bank})


road("mw", "Via de Cintura Interna", "VCI", [
    (41.1490, -8.6405), (41.1530, -8.6395), (41.1600, -8.6390), (41.1660, -8.6365), (41.1700, -8.6320), (41.1735, -8.6200),
    (41.1760, -8.6070), (41.1745, -8.5970), (41.1700, -8.5915), (41.1640, -8.5875), (41.1560, -8.5810), (41.1480, -8.5785),
    (41.1445, -8.5790), (41.1405, -8.5800), (41.1330, -8.5860), (41.1250, -8.5970), (41.1197, -8.6103), (41.1225, -8.6250),
    (41.1300, -8.6345), (41.1380, -8.6395), (41.1440, -8.6410), (41.1490, -8.6405)])
road("mw", "A28", "A28", [
    (41.1700, -8.6320), (41.1760, -8.6420), (41.1830, -8.6545), (41.1930, -8.6700), (41.2150, -8.6890), (41.2380, -8.6980),
    (41.2600, -8.7080), (41.2900, -8.7180), (41.3200, -8.7260), (41.3400, -8.7300), (41.3650, -8.7400), (41.3900, -8.7450), (41.4300, -8.7550), (41.4800, -8.7650)])
road("mw", "A3", "A3", [
    (41.1760, -8.6070), (41.1900, -8.6000), (41.2050, -8.5960), (41.2250, -8.5960), (41.2450, -8.5930), (41.2700, -8.5870), (41.3000, -8.5800), (41.3400, -8.5650), (41.3900, -8.5450), (41.4600, -8.5200)])
road("mw", "A4", "A4", [
    (41.2050, -8.5960), (41.2110, -8.5750), (41.2130, -8.5500), (41.2040, -8.5200), (41.1960, -8.4950), (41.1960, -8.4600),
    (41.1965, -8.4200), (41.1970, -8.3850), (41.2000, -8.3300)])
road("mw", "A41", "A41", [
    (41.1930, -8.6910), (41.2040, -8.6700), (41.2160, -8.6450), (41.2260, -8.6150), (41.2290, -8.5850), (41.2280, -8.5550),
    (41.2150, -8.5280), (41.1900, -8.5120), (41.1650, -8.5100), (41.1520, -8.5160)])
road("mw", "A1", "A1", [
    (41.1197, -8.6103), (41.1050, -8.6000), (41.0850, -8.5880), (41.0550, -8.5760), (41.0200, -8.5660), (40.9900, -8.5560),
    (40.9550, -8.5470), (40.9250, -8.5420), (40.8800, -8.5330), (40.8200, -8.5200), (40.7500, -8.5100)])
road("mw", "A29", "A29", [
    (41.1300, -8.6345), (41.1150, -8.6400), (41.0900, -8.6330), (41.0600, -8.6260), (41.0300, -8.6210), (41.0000, -8.6170),
    (40.9650, -8.6160), (40.9200, -8.6110), (40.8600, -8.6050), (40.7800, -8.6000)])
road("tr", "Estrada da Circunvalação", "N12", [
    (41.1680, -8.6895), (41.1715, -8.6760), (41.1745, -8.6620), (41.1772, -8.6480), (41.1800, -8.6330), (41.1822, -8.6180),
    (41.1805, -8.6040), (41.1772, -8.5920), (41.1722, -8.5790), (41.1650, -8.5690), (41.1560, -8.5630), (41.1475, -8.5660)])
road("tr", "N13", "N13", [
    (41.1840, -8.6880), (41.1858, -8.6985), (41.1950, -8.6990), (41.2100, -8.7000), (41.2300, -8.7050), (41.2550, -8.7150),
    (41.2950, -8.7250), (41.3300, -8.7350), (41.3520, -8.7400), (41.3800, -8.7580), (41.4200, -8.7650), (41.4800, -8.7700)])
road("tr", "N14", "N14", [
    (41.1772, -8.6090), (41.1960, -8.6120), (41.2150, -8.6150), (41.2340, -8.6200), (41.2600, -8.6020), (41.2950, -8.5800), (41.3400, -8.5600), (41.4200, -8.5200)])
road("tr", "N15", "N15", [
    (41.1495, -8.5840), (41.1620, -8.5740), (41.1730, -8.5600), (41.1800, -8.5350), (41.1880, -8.5100), (41.1905, -8.4980),
    (41.1925, -8.4500), (41.1935, -8.3900), (41.1960, -8.3300)])
road("tr", "N109", "N109", [
    (41.1300, -8.6345), (41.1180, -8.6450), (41.1000, -8.6500), (41.0800, -8.6460), (41.0500, -8.6430), (41.0080, -8.6400),
    (40.9600, -8.6310), (40.9200, -8.6260), (40.8600, -8.6200), (40.7800, -8.6200)])
road("tr", "N222", "N222", [(41.1300, -8.6096), (41.1250, -8.5900), (41.1150, -8.5700), (41.1085, -8.5540), (41.1000, -8.5300), (41.0950, -8.5100), (41.0850, -8.4700), (41.0700, -8.4000)])
road("tr", "N1", "N1", [(41.1197, -8.6103), (41.0900, -8.5960), (41.0600, -8.5850), (41.0300, -8.5750), (41.0000, -8.5650), (40.9300, -8.5480), (40.8500, -8.5300), (40.7700, -8.5200)])
road("tr", "N108", "N108", [(41.1480, -8.5785), (41.1440, -8.5600), (41.1410, -8.5450), (41.1380, -8.5300), (41.1300, -8.5150)], bank="n")
road("tr", "Avenida do Aeroporto", "", [(41.2380, -8.6980), (41.2420, -8.6880), (41.2440, -8.6790)])
road("pr", "Avenida da Boavista", "", [(41.1585, -8.6300), (41.1605, -8.6420), (41.1630, -8.6560), (41.1655, -8.6720), (41.1680, -8.6895)])
road("pr", "Marginal", "", [
    (41.1408, -8.6135), (41.1430, -8.6230), (41.1450, -8.6300), (41.1468, -8.6400), (41.1462, -8.6560), (41.1470, -8.6680),
    (41.1480, -8.6750), (41.1530, -8.6795), (41.1600, -8.6840), (41.1680, -8.6895), (41.1760, -8.6925), (41.1840, -8.6890)], bank="n")
road("pr", "Avenida Gustavo Eiffel", "", [(41.1408, -8.6135), (41.1405, -8.6000), (41.1430, -8.5880), (41.1480, -8.5785)], bank="n")
road("pr", "Marginal de Gaia", "", [(41.1383, -8.6107), (41.1395, -8.6200), (41.1410, -8.6330), (41.1405, -8.6470), (41.1430, -8.6560)], bank="s")
road("pr", "Avenida da Beira-Mar", "", [(41.1430, -8.6560), (41.1360, -8.6620), (41.1250, -8.6640), (41.1150, -8.6630), (41.1050, -8.6580), (41.0900, -8.6560),
    (41.0700, -8.6560), (41.0450, -8.6500), (41.0200, -8.6460), (41.0080, -8.6440)])
road("tr", "N209", "N209", [(41.1560, -8.5630), (41.1540, -8.5480), (41.1520, -8.5320), (41.1450, -8.5200)])
road("pr", "Ponte Luís I", "", [(41.1412, -8.6118), (41.1383, -8.6107)], lab=False)
road("pr", "Rua da Boavista", "", [(41.1585, -8.6300), (41.1545, -8.6220), (41.1515, -8.6150), (41.1488, -8.6110)])
road("pr", "Avenida dos Aliados", "", [(41.1500, -8.6108), (41.1455, -8.6112), (41.1420, -8.6115), (41.1408, -8.6118)])
road("pr", "Avenida Fernão de Magalhães", "", [(41.1465, -8.6050), (41.1530, -8.5980), (41.1590, -8.5920), (41.1625, -8.5880)])
road("pr", "Rua de Costa Cabral", "", [(41.1560, -8.6040), (41.1650, -8.5990), (41.1740, -8.5935)])
road("pr", "Avenida da República", "", [(41.1384, -8.6106), (41.1300, -8.6096), (41.1197, -8.6103)])
road("pr", "Ponte do Infante", "", [(41.1465, -8.6050), (41.1420, -8.6040), (41.1378, -8.6035), (41.1350, -8.6050)], lab=False)
road("pr", "Avenida da França", "", [(41.1585, -8.6300), (41.1640, -8.6250), (41.1700, -8.6200), (41.1735, -8.6200)])
road("pr", "Rua de Serralves", "", [(41.1605, -8.6420), (41.1560, -8.6520), (41.1520, -8.6620), (41.1490, -8.6700)])

RAIL = [
    ("Linha do Norte", [(41.1485, -8.5855), (41.1455, -8.5940), (41.1433, -8.5983), (41.1405, -8.5995), (41.1330, -8.6040), (41.1250, -8.6180),
                        (41.1150, -8.6350), (41.0900, -8.6500), (41.0700, -8.6560), (41.0400, -8.6500), (41.0080, -8.6405), (40.9580, -8.6300), (40.9000, -8.6250), (40.8400, -8.6200), (40.7700, -8.6100)]),
    ("Linha do Minho", [(41.1485, -8.5855), (41.1620, -8.5760), (41.1780, -8.5640), (41.2000, -8.5560), (41.2160, -8.5530), (41.2600, -8.5550), (41.3200, -8.5500), (41.3800, -8.5300), (41.4600, -8.5000)]),
    ("Linha do Douro", [(41.2160, -8.5530), (41.2050, -8.5250), (41.1910, -8.4980), (41.1920, -8.4500), (41.1960, -8.3900), (41.2000, -8.3300)]),
    ("São Bento", [(41.1485, -8.5855), (41.1470, -8.5950), (41.1460, -8.6050), (41.1456, -8.6105)]),
]
METRO = [
    ("A", "#1d6ec8", [(41.1610, -8.5835), (41.1490, -8.5855), (41.1480, -8.5970), (41.1495, -8.6055), (41.1525, -8.6100), (41.1560, -8.6160),
                      (41.1595, -8.6200), (41.1615, -8.6290), (41.1655, -8.6410), (41.1720, -8.6470), (41.1830, -8.6530), (41.1840, -8.6700), (41.1835, -8.6830), (41.1820, -8.6900)]),
    ("B", "#e03a3e", [(41.1830, -8.6530), (41.2000, -8.6630), (41.2200, -8.6750), (41.2330, -8.6870), (41.2600, -8.6980), (41.2900, -8.7100),
                      (41.3200, -8.7250), (41.3530, -8.7400), (41.3790, -8.7590)]),
    ("C", "#5bb345", [(41.1830, -8.6530), (41.1990, -8.6430), (41.2150, -8.6320), (41.2350, -8.6230), (41.2620, -8.6050)]),
    ("D", "#f5c400", [(41.1825, -8.6010), (41.1760, -8.6040), (41.1680, -8.6060), (41.1595, -8.6055), (41.1525, -8.6100), (41.1485, -8.6110),
                      (41.1456, -8.6105), (41.1420, -8.6096), (41.1384, -8.6094), (41.1300, -8.6090), (41.1250, -8.6095), (41.1197, -8.6103)]),
    ("E", "#8a4fa6", [(41.2200, -8.6750), (41.2290, -8.6740), (41.2380, -8.6720)]),
    ("F", "#ef7d22", [(41.1610, -8.5835), (41.1640, -8.5760), (41.1730, -8.5600), (41.1760, -8.5450), (41.1720, -8.5290)]),
]


DX = np.array(DOURO)


def river_y(x):
    """y do meio do Douro para um x (o rio corre quase sempre de oeste para leste)."""
    i = int(np.argmin(np.abs(DX[:, 0] - x)))
    return DX[i, 1]


def mkpaths(pts, bank=None):
    """Leva uma linha para o jogo e corta-a em troços normais e pontes."""
    dense = densify(pts)
    G = warp(dense)
    for p in G:
        if bank == "n" and 80 < p[0] < 1150:
            p[1] = min(p[1], river_y(p[0]) - 21)
        if bank == "s" and 80 < p[0] < 1150:
            p[1] = max(p[1], river_y(p[0]) + 21)
        c = coast(p[1]) + 7
        if p[0] < c:
            p[0] = c
        if in_lagoon(p, 7):
            # estradas e linha passam por trás da lagoa (do lado de terra), como na realidade
            cx, cy, rx, ry = LAG
            t = max(0.0, 1 - ((p[1] - cy) / (ry + 7)) ** 2)
            p[0] = cx + (rx + 7) * math.sqrt(t) + 0.5
    segs, cur, cw, issues = [], [], None, []
    for p in G:
        w = water_at(p)
        if p[0] < coast(p[1]) + 2:
            issues.append(("mar", round(p[0]), round(p[1])))
        if w != cw and cur:
            segs.append((cw, cur + [tuple(p)]))
            cur = [tuple(p)]
        else:
            cur.append(tuple(p))
        cw = w
    if cur:
        segs.append((cw, cur))
    return G, segs, issues


OUT = {"mw": [], "tr": [], "pr": [], "br": {"mw": [], "tr": [], "pr": []}, "rail": [], "railb": [], "metro": [], "lab": [], "shield": []}
REP = []


def labels(G, name, ref, cls):
    """Sítios para o nome (e para a placa) ao longo da estrada, de tantos em tantos."""
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(G, axis=0).T))]
    step = {"mw": 260, "tr": 230, "pr": 150}[cls]
    at = np.arange(step * 0.5, d[-1] - step * 0.3, step) if d[-1] > step * 0.8 else [d[-1] / 2]
    for k, s in enumerate(at):
        i = int(np.searchsorted(d, s))
        i = min(max(i, 1), len(G) - 2)
        x, y = G[i]
        dx, dy = G[i + 1] - G[i - 1]
        ang = math.degrees(math.atan2(dy, dx))
        if ang > 90:
            ang -= 180
        if ang < -90:
            ang += 180
        if water_at((x, y)) or x < coast(y) + 4 or not (-130 < x < 1120 and -1020 < y < 1620):
            continue
        if ref and cls in ("mw", "tr") and k % 2 == 0:
            OUT["shield"].append([round(x, 1), round(y, 1), ref, cls])
        elif name and not (cls == "mw" and name == ref):
            OUT["lab"].append([round(x, 1), round(y, 1), round(ang, 1), name, cls])


for r in R:
    G, segs, iss = mkpaths(r["p"], r["bank"])
    for w, P in segs:
        if len(P) < 2:
            continue
        if w:
            OUT["br"][r["c"]].append(pathd(P))
            REP.append(f"ponte: {r['n']} sobre {w} em {P[len(P)//2][0]:.0f},{P[len(P)//2][1]:.0f}")
        else:
            OUT[r["c"]].append(pathd(P))
    if iss:
        REP.append(f"MAR: {r['n']} {iss[:3]} ({len(iss)})")
    if r["lab"]:
        labels(G, r["n"], r["r"], r["c"])
for n, pts in RAIL:
    G, segs, iss = mkpaths(pts)
    for w, P in segs:
        (OUT["railb"] if w else OUT["rail"]).append(pathd(P))
        if w:
            REP.append(f"ponte: {n} sobre {w} em {P[len(P)//2][0]:.0f},{P[len(P)//2][1]:.0f}")
    if iss:
        REP.append(f"MAR: {n} {iss[:3]} ({len(iss)})")
for n, col, pts in METRO:
    G, segs, iss = mkpaths(pts)
    OUT["metro"].append([n, col, pathd([tuple(p) for p in G])])


# ---------- a cidade: manchas urbanas e ruas ----------
def rng(seed):
    s = [seed & 0xFFFFFFFF or 1]

    def r():
        x = s[0]
        x ^= (x << 13) & 0xFFFFFFFF
        x ^= x >> 17
        x ^= (x << 5) & 0xFFFFFFFF
        s[0] = x & 0xFFFFFFFF
        return s[0] / 4294967296

    return r


# tamanho de cada mancha urbana (raio em unidades do mapa), espaçamento das ruas e tipo de malha:
# "o" = cidade antiga (ruas tortas), "g" = quarteirões em quadrícula (Espinho, Boavista, Póvoa…)
URB = {
    "Baixa": (95, 11, "o"), "Bolhão": (80, 11, "o"), "Ribeira": (60, 9, "o"), "Gaia": (95, 13, "o"), "Boavista": (95, 14, "g"), "Campanhã": (80, 14, "o"),
    "Paranhos": (90, 14, "o"), "Foz": (85, 13, "o"), "Palácio de Cristal": (60, 12, "o"), "Matosinhos": (70, 13, "g"), "Leça da Palmeira": (55, 13, "o"),
    "Senhora da Hora": (60, 14, "g"), "NorteChopping": (45, 16, "g"), "Estádio do Dragoeiro": (55, 15, "o"), "São Mamede de Infesta": (55, 15, "o"),
    "Rio Tinto": (65, 15, "o"), "Gondomar": (60, 16, "o"), "Ermesinde": (55, 16, "o"), "Valongo": (55, 16, "o"), "Maia": (75, 16, "g"), "Leça do Balio": (45, 17, "o"),
    "Afurada": (45, 11, "o"), "Avintes": (45, 16, "o"), "Espinho": (70, 14, "g"), "Esmoriz": (50, 16, "g"), "Póvoa de Varzim": (80, 14, "g"), "Vila do Conde": (70, 14, "o"),
    "Santa Maria da Feira": (55, 16, "o"), "A1 · Carvalhos": (50, 16, "o"), "Baltar": (40, 16, "o"), "Praia da Madalena": (45, 16, "g"), "Leixões": (35, 14, "g"),
}
from scipy.spatial import Delaunay
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra

URBR = []
ST_MAIN, ST_MIN = [], []
ROADPTS = []  # pontos das estradas principais, para alinhar as quadrículas


def blocked(p):
    return water_at(p) is not None or p[0] < coast(p[1]) + 4 or in_lagoon(p, 3)


def ipath(P):
    return "M" + "L".join(f"{round(x)} {round(y)}" for x, y in P)


def chains(edges, pts):
    """junta arestas soltas em linhas seguidas, para o desenho ficar mais leve"""
    adj = {}
    for a, b in edges:
        adj.setdefault(a, []).append(b)
        adj.setdefault(b, []).append(a)
    used = set()
    out = []
    for a, b in edges:
        if (a, b) in used:
            continue
        line = [a, b]
        used.add((a, b)); used.add((b, a))
        for _ in range(2):
            while True:
                end = line[-1]
                nx = [c for c in adj[end] if (end, c) not in used]
                if len(adj[end]) != 2 or not nx:
                    break
                c = nx[0]
                used.add((end, c)); used.add((c, end))
                line.append(c)
            line.reverse()
        out.append(ipath([pts[i] for i in line]))
    return "".join(out)


for r in R:
    G = warp(densify(r["p"], 0.4))
    ROADPTS.extend([(G[i], G[i + 1] - G[i]) for i in range(len(G) - 1)])
RP = np.array([p for p, d in ROADPTS])


for zn, (rad, sp, kind) in URB.items():
    cx, cy = ZG[zn] if zn in ZG else tuple(warp([ZR[zn]])[0])
    r = rng(sum(map(ord, zn)) * 7919)

    def edge(x, y):
        a = math.atan2(y - cy, x - cx)
        return rad * (0.82 + 0.18 * math.sin(a * 3 + len(zn))) * (1.06 + 0.05 * math.sin(a * 7 + cx))

    poly = []
    for i in range(48):
        a = i / 48 * 2 * math.pi
        e = edge(cx + math.cos(a), cy + math.sin(a))
        poly.append((cx + e * math.cos(a), cy + e * math.sin(a)))
    URBR.append(ipath(poly) + "Z")
    inside = lambda x, y: math.hypot(x - cx, y - cy) < edge(x, y) * 0.97 and not blocked((x, y))
    # malha de quarteirões: uma quadrícula torcida suavemente (pouco nas zonas planeadas, muito nas antigas),
    # alinhada com a estrada principal mais próxima; algumas ruas caem para haver becos e quarteirões grandes
    i = int(np.argmin(np.hypot(RP[:, 0] - cx, RP[:, 1] - cy)))
    d = ROADPTS[i][1]
    ang0 = math.atan2(d[1], d[0])
    warpk = 0.05 if kind == "g" else 0.5
    ph = [r() * 6.3 for _ in range(6)]
    n = int(rad / sp) + 3
    asp = 1.3 if kind == "g" else 1.0

    def place(u, v):
        lx, ly = u * sp * asp, v * sp
        # rotação que muda devagar com o sítio (as ruas curvam) e um pequeno empurrão em cada cruzamento
        a = ang0 + warpk * (0.6 * math.sin(lx / rad * 2.1 + ph[0]) + 0.5 * math.sin(ly / rad * 1.7 + ph[1]))
        ox = warpk * sp * 1.4 * math.sin(ly / sp * 0.55 + ph[2]) + (r() - 0.5) * sp * (0.08 if kind == "g" else 0.28)
        oy = warpk * sp * 1.4 * math.sin(lx / sp * 0.5 + ph[3]) + (r() - 0.5) * sp * (0.08 if kind == "g" else 0.28)
        lx, ly = lx + ox, ly + oy
        return (cx + lx * math.cos(a) - ly * math.sin(a), cy + lx * math.sin(a) + ly * math.cos(a))

    node = {}
    pts = []
    for u in range(-n, n + 1):
        for v in range(-n, n + 1):
            q = place(u, v)
            if inside(*q):
                node[(u, v)] = len(pts)
                pts.append(q)
    if len(pts) < 6:
        continue
    P = np.array(pts)
    keep, main = [], set()
    mu, mv = int(r() * 4), int(r() * 4)
    for (u, v), ia in node.items():
        for du, dv in ((1, 0), (0, 1)):
            ib = node.get((u + du, v + dv))
            if ib is None:
                continue
            pa, pb = P[ia], P[ib]
            if any(blocked(pa + (pb - pa) * t) for t in (0.25, 0.5, 0.75)):
                continue
            is_main = (dv == 0 and (v - mv) % 4 == 0) or (du == 0 and (u - mu) % 4 == 0)
            if not is_main and r() < (0.1 if kind == "g" else 0.22):
                continue  # rua que não existe: quarteirão maior ou beco
            keep.append((ia, ib))
            if is_main:
                main.add((ia, ib))
    # ruas soltas sem saída de um lado só ficam se tiverem alguma ligação
    deg = {}
    for a2, b2 in keep:
        deg[a2] = deg.get(a2, 0) + 1
        deg[b2] = deg.get(b2, 0) + 1
    keep = [(a2, b2) for a2, b2 in keep if (a2, b2) in main or deg[a2] + deg[b2] > 2]
    ST_MAIN.append(chains([e for e in keep if e in main], [tuple(p) for p in P]))
    ST_MIN.append(chains([e for e in keep if e not in main], [tuple(p) for p in P]))

OUT["urb"] = URBR
OUT["stM"] = ST_MAIN
OUT["stm"] = ST_MIN

js = (
    "  /* ================= Invicta 16.5: estradas do mapa (gerado por tools/estradas.py, não editar à mão) ================= */\n"
    "  /* As estradas principais do Grande Porto, traçadas por pontos reais (nós, pontes e centros) e levadas para o mapa do\n"
    "     jogo com uma deformação suave que encaixa as zonas e as pontes do Douro. Ruas das cidades geradas à volta de cada zona. */\n"
    "  var RDD;\n"
    "  function rdData() {\n"
    "    return RDD || (RDD = " + json.dumps(
        {
            "mw": "".join(OUT["mw"]), "tr": "".join(OUT["tr"]), "pr": "".join(OUT["pr"]),
            "bmw": "".join(OUT["br"]["mw"]), "btr": "".join(OUT["br"]["tr"]), "bpr": "".join(OUT["br"]["pr"]),
            "rail": "".join(OUT["rail"]), "railb": "".join(OUT["railb"]), "metro": OUT["metro"],
            "lab": OUT["lab"], "sh": OUT["shield"], "urb": "".join(OUT["urb"]), "stM": "".join(OUT["stM"]), "stm": "".join(OUT["stm"]),
        },
        ensure_ascii=False, separators=(",", ":"),
    ) + ");\n  }\n"
)
open(os.path.join(ROOT, "app/js/50-estradas.js"), "w", encoding="utf-8").write(js)
print("\n".join(REP))
print("tamanho", len(js), "labels", len(OUT["lab"]), "placas", len(OUT["shield"]), "ruas", len(ST_MAIN) + len(ST_MIN))
