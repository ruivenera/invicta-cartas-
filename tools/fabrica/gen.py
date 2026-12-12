import json, re, colorsys
d = json.load(open('/tmp/cards.json')); F = json.load(open('/tmp/f.json'))['F']

PAL = {"black": "#141414", "charcoal": "#33343a", "grey": "#8a8a8a", "light grey": "#c8c8c8", "white": "#f2f2f2", "cream": "#efe6d0",
       "beige": "#d6c4a0", "camel": "#b8864f", "brown": "#6b4a2a", "dark brown": "#3a2416", "red": "#c8102e", "crimson": "#a3172f",
       "burgundy": "#5c1428", "pink": "#e88aa8", "hot pink": "#e0307a", "purple": "#6a2c9c", "plum": "#4a2040", "lilac": "#b49ad8",
       "navy": "#1f2a44", "blue": "#1d4ed8", "royal blue": "#2b4fc7", "sky blue": "#5aa9e6", "steel blue": "#1f4e79", "teal": "#0f6b6b",
       "turquoise": "#2bb3a3", "green": "#2e7d4f", "dark green": "#1b3d2a", "olive": "#556b2f", "mint": "#9fe0c0", "yellow": "#f2c230",
       "mustard": "#c9a227", "gold": "#d4a017", "orange": "#ff8c42", "burnt orange": "#c2561a", "rust": "#8e3b1f", "slate": "#5c6b7a"}
def rgb(h):
    h = h.lstrip('#'); h = h if len(h) == 6 else ''.join(c * 2 for c in h[:3]); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
def cname(h):
    try: r = rgb(h)
    except Exception: return "dark"
    return min(PAL, key=lambda k: sum((a - b) ** 2 for a, b in zip(r, rgb(PAL[k]))))
def hair(h):
    try: r, g, b = [x / 255 for x in rgb(h)]
    except Exception: return "dark"
    hh, l, s = colorsys.rgb_to_hls(r, g, b)
    if s < 0.18 or (l > 0.75 and s < 0.3):
        return "white" if l > 0.86 else "silver-grey" if l > 0.55 else "grey" if l > 0.3 else "jet-black"
    if l < 0.13: return "black"
    if hh < 0.04 or hh > 0.95: return "red"
    if l > 0.55: return "blonde"
    if hh < 0.07 and s > 0.5: return "auburn"
    return "dark brown" if l < 0.25 else "brown" if l < 0.4 else "light brown"
SK = ["fair", "light olive", "warm brown", "dark brown"]
def skin(L):
    if L.get('sk'):
        r, g, b = rgb(L['sk']); y = .3 * r + .59 * g + .11 * b
        return "fair" if y > 205 else "light olive" if y > 170 else "warm brown" if y > 125 else "dark brown"
    return SK[L.get('s', 0) % 4]
HS = {"short": "short neat {c} hair", "bun": "{c} hair tied up in a bun", "buzz": "{c} buzz cut", "slick": "slicked-back {c} hair",
      "long": "long straight {c} hair past the shoulders", "curly": "short curly {c} hair", "bald": "bald head", "crop": "textured {c} crop with a skin fade",
      "braids": "{c} braided hair", "pony": "{c} hair in a ponytail", "part": "long {c} hair with a centre part", "slickfade": "slicked-back {c} hair with a skin fade",
      "liso": "long sleek {c} hair", "fluffy": "big fluffy curly {c} hair"}
BD = {"full": "full {c} beard", "must": "thick {c} moustache", "stub": "{c} stubble", "trim": "short trimmed {c} beard", "boxed": "sharp boxed {c} beard"}
HT = {"cap": "{c} baseball cap", "wrap": "{c} headscarf", "beanie": "{c} wool beanie", "flat": "{c} flat cap", "kepi": "{c} peaked police cap",
      "capt": "{c} captain's cap", "beret": "{c} beret", "chef": "white chef's hat", "santa": "red Santa hat", "band": "{c} headband"}
AC = {"glasses": "glasses", "hoops": "gold hoop earrings", "pearl": "pearl necklace", "chain": "gold chain", "shades": "dark sunglasses",
      "badge": "police badge", "stud": "stud earring", "rolex": "gold wristwatch", "frek": "freckles", "tat": "neck tattoo", "flor": "a flower in the hair",
      "steth": "stethoscope around the neck", "pstud": "pearl stud earrings", "mole": "a beauty mark", "silver": "silver chain", "heart": "heart pendant"}
EX = {"flat": "serious, steady look", "smile": "warm smile", "smirk": "confident smirk", "grin": "cheeky grin", "bigsmile": "big open smile",
      "soft": "soft, calm look", "fullsmirk": "cocky smirk"}
OF = {"tac": "dark tactical police vest with pouches and a radio over a {o} uniform shirt", "camo": "camouflage combat uniform with a plate-carrier vest and pouches",
      "farda": "olive military officer's uniform with gold epaulettes, shirt, tie and medal ribbons", "hood": "{o} hoodie with drawstrings",
      "zip": "{o} zip-up jacket with a stand collar", "oil": "{o} oilskin fisherman's jacket with a wide collar, black suspenders and a knit sweater",
      "vest": "{o} waistcoat over a white shirt with a neckerchief", "apron": "{o} shirt with a work apron", "blazer": "{o} blazer over a t-shirt, pocket square",
      "knit": "{o} knit cardigan over a blouse", "tee": "{o} t-shirt", "jersey": "{o}-and-white striped football jersey with a captain's armband",
      "robe": "black judge's robe with white bands", "traje": "black Portuguese academic suit and long black cape", "bata": "white lab coat over scrubs"}
FL = {"R": "member of the Corvos street gang (crow tattoo or crow patch, dark clothes)", "LL": "member of the Lobos da Lota fishermen gang",
      "CP": "member of the Confraria das Pipas port-wine smugglers (small gold bunch-of-grapes brooch)", "lx": "member of a Lisbon gang (small yellow tram pin)",
      "H": "Hollywood movie-star glamour", "N": "Porto nightlife character", "U": "university student", "NT": "Christmas theme", "S": "superhero"}
BG = {"V": "warm golden amber", "VG": "deep purple", "NT": "Christmas red", "T1": "antique gold", "B": "warm orange dusk", "Fz": "sky blue", "M": "sea teal",
      "G": "wine red", "L": "police blue", "C": "royal blue", "H": "golden", "S": "heroic red", "A": "forest green", "N": "neon purple", "U": "dark grey",
      "R": "medium blue", "BR": "bottle green", "CP": "wine red", "LL": "deep teal", "cus": "steel grey", "lx": "sunny yellow"}
SC = {"car": "a Porto street at night with wet cobblestones and street lamps; the vehicle in three-quarter view, filling the frame",
      "gun": "a dark crimson backdrop under a spotlight; the item shown large", "gear": "a dark blue workshop backdrop with tools on the wall",
      "food": "a rustic wooden tasca table with blue-and-white tiles behind", "lux": "a black velvet display under a spotlight with gold sparkles",
      "base": "inside a secret hideout", "cave": "a port wine cellar with oak barrels", "opc": "a dark green operations room with a city map",
      "plc": "the place itself as an illustrated Porto landmark scene", "event": "a lively Porto night scene with lights",
      "brand": "the shop front or signature product of this local business, invented original look", "sec": "a mysterious foggy Porto night scene",
      "trof": "a spotlit pedestal in a dark trophy room", "dog": "a Porto street; the dog as a bust portrait, front-facing, friendly",
      "cat": "a Porto rooftop at dusk; the cat as a bust portrait, front-facing"}
OLD = re.compile(r"avó|avô|reformad|senhora|velh|\bti |\btia\b|\btio\b|veteran|antig|lend", re.I)
YNG = re.compile(r"puto|estudante|caloir|jovem|miúd|aprendiz|estagi", re.I)
RO = ["Mítica", "Lendária", "Épica", "Rara", "Comum"]
RO2 = ["Secreta", "Mítica", "Lendária", "Épica", "Rara", "Comum"]

def first(s, n=170):
    s = re.split(r"(?<=[.!?])\s", s or "")[0]
    return s if len(s) <= n else s[:n].rsplit(" ", 1)[0] + "…"

import random
FACE = ["round face with full cheeks", "long narrow face", "square jaw", "oval face", "heart-shaped face", "wide face with a soft double chin",
        "angular face with high cheekbones", "chubby face", "lean face with hollow cheeks", "broad face with a strong chin"]
EYES = ["big round eyes", "small narrow eyes", "wide-set eyes", "droopy tired eyes", "sharp almond eyes", "bright wide-open eyes",
        "squinting eyes", "deep-set eyes", "close-set eyes", "large expressive eyes"]
NOSE = ["big hooked nose", "small button nose", "broad flat nose", "long straight nose", "upturned nose", "bulbous nose",
        "thin pointed nose", "wide rounded nose", "aquiline nose", "short snub nose"]
BROW = ["bushy eyebrows", "thin arched eyebrows", "straight thick eyebrows", "raised curious eyebrows", "low frowning eyebrows",
        "short sparse eyebrows", "angled sharp eyebrows", "soft rounded eyebrows"]
XTRA_M = ["a gap between the front teeth", "big ears", "dimples", "deep laugh lines", "a mole on the cheek", "rosy cheeks", "a chipped tooth",
          "a small scar on the chin", "crow's feet", "a cleft chin", "a crooked nose", "a wide toothy mouth", "thin lips", "full lips"]
XTRA_F = ["dimples", "a beauty mark", "rosy cheeks", "full lips", "thin lips", "a gap between the front teeth", "laugh lines", "freckles across the nose",
          "a sharp winged eyeliner", "a cleft chin", "a wide bright smile", "strong cheekbones"]
BUILD = ["heavy-set build", "skinny build", "broad muscular shoulders", "average build", "stocky build", "wiry build", "slight build"]
POSE = ["hands out of frame, shoulders square to the viewer", "hands out of frame, body turned slightly to the left", "arms crossed over the chest",
        "hands out of frame, head tilted slightly", "one hand on the chin, thinking", "hands out of frame, leaning slightly forward",
        "holding a prop that fits the role in one hand", "hands out of frame, looking slightly off to the side", "thumb pointing at the chest, proud",
        "hands out of frame, chin raised"]
def pose(i):
    return random.Random(7000 + i).choice(POSE)

def face(i, fem):
    r = random.Random(1000 + i)
    xs = XTRA_F if fem else XTRA_M
    return f"{r.choice(FACE)}, {r.choice(EYES)}, {r.choice(NOSE)}, {r.choice(BROW)}, {r.choice(xs)}, {r.choice(BUILD)}"

def pdesc(c):
    L = c['lk']; fem = c['fem']; he = "woman" if fem else "man"
    hc = hair(L.get('hc', '#333'))
    age = "in her 60s" if fem else "in his 60s"
    if L.get('yng') or YNG.search(c['role']): age = "in her early 20s" if fem else "in his early 20s"
    elif not (hc in ("white", "silver-grey", "grey") or OLD.search(c['role'])): age = "in her 30s" if fem else "in his 30s"
    p = [f"Portuguese {he} {age}, {skin(L)} skin"]
    p.append(HS.get(L.get('h'), "{c} hair").format(c=hc) if L.get('h') != 'bald' else "bald head")
    if L.get('b') in BD: p.append(BD[L['b']].format(c="grey" if hc in ("white", "silver-grey", "grey") else hc))
    if L.get('t') in HT: p.append(HT[L['t']].format(c=cname(L.get('tc', '#333'))))
    o = cname(L.get('o', '#333'))
    if L.get('hero') or c['f'] == 'S':
        cl = f"superhero costume in {o}"
        if 'cape' in L.get('a', []): cl += f" with a {cname(L.get('cp', '#8e1b3a'))} cape"
        if 'mask' in L.get('a', []): cl += f" and a {cname(L.get('mk', '#2b2d42'))} eye mask"
        if 'emblem' in L.get('a', []): cl += ", round chest emblem"
    elif L.get('suit'): cl = f"tailored {o} suit with shirt and tie"
    elif L.get('shirt'): cl = f"{o} shirt with an open collar"
    elif L.get('tank'): cl = f"{o} tank top"
    elif L.get('scoop'): cl = f"{o} scoop-neck top"
    elif c['of'] in OF: cl = OF[c['of']].format(o=o)
    else: cl = f"{o} top"
    p.append("wearing a " + cl)
    ac = [AC[a] for a in L.get('a', []) if a in AC]
    if ac: p.append(", ".join(ac))
    p.append(EX.get(L.get('m'), "confident look"))
    p.append("distinctive face: " + face(c['i'], fem))
    p.append("pose: " + pose(c['i']))
    if c['f'] in FL: p.append(FL[c['f']])
    s = "; ".join(p) + f". Role: {c['role']} ({c['fn']}, Porto)."
    b = first(c['bio'])
    if b: s += f" Story: {b}"
    return s

def odesc(c):
    s = f"{c['nm']} — {c['role']}."
    b = first(c['bio'], 200)
    if b: s += f" {b}"
    return s

VB = {"hatch": "small hatchback car", "sedan": "four-door saloon car", "suv": "large SUV", "sport": "low two-door sports car",
      "van": "delivery van", "vanp": "boxy minibus van", "police": "police patrol car", "tuk": "tuk-tuk (three-wheeled taxi)",
      "tram": "vintage wooden Porto tram car on rails", "funi": "small funicular cabin on a steep rail track", "vespa": "vintage scooter",
      "scoot": "small delivery scooter", "bike": "big motorbike", "moto": "motorbike", "quad": "quad bike", "heli": "helicopter",
      "boat": "traditional wooden boat", "speed": "speedboat", "jet": "jet ski", "apc": "eight-wheeled armoured personnel carrier",
      "caravan": "old camper van"}
LIV = {"gni": "white with green-and-red stripes and a blue light bar (fictional rural police livery)",
       "psi": "white with blue-and-yellow checkered stripes and a blue light bar (fictional city police livery)",
       "pji": "glossy black, completely unmarked like a civilian car (no police colours, stripes or light bar), only a tiny hidden blue light behind the grille", "army": "matte olive-drab military paint"}
VBG = {"Comum": "deep blue", "Rara": "teal", "Épica": "purple", "Lendária": "warm orange dusk", "Mítica": "golden"}
def vscene(b):
    if b in ("boat", "speed", "jet"): return "on the Douro river at night, with reflections on the water"
    if b == "heli": return "flying above the river at night"
    if b in ("tram", "funi"): return "on its rails on a steep Porto street at night"
    return "on a wet cobblestone Porto street at night, with reflections"
def vdesc(c):
    L = c['lk']; b = L.get('body') or ''
    kind = VB.get(b, "vehicle")
    if b == "scoot" and "Bicicleta" in c['nm']: kind = "cargo delivery bicycle"
    if b == "vanp" and L.get('surf'): kind = "classic split-window camper van with a surfboard on the roof"
    col = LIV.get(L.get('liv')) or (f"{cname(L['col'])} paint" if L.get('col') else "")
    if L.get('law') and not L.get('liv') and b != "apc": col += ", police light bar"
    s = f"{c['nm']}, a {kind}" + (f" in {col}" if col else "") + f", shown large in three-quarter front view, centered, filling the lower two-thirds of the frame, {vscene(b)}"
    s += f". Role in the game: {c['role']}."
    bb = first(c['bio'], 200)
    if bb: s += f" Story: {bb}"
    return s

def semimg(c):
    # as 13 primeiras imagens ficam de fora; as novas (img/cN.webp) continuam na lista, marcadas "no jogo"
    g = c['lk'].get('img')
    return not g or bool(re.match(r'img/c\d+\.webp$', g))

REALI = {5, 20, 126, 179, 180, 181, 483, 484, 485, 486, 487, 488}
out = []
pes = [c for c in d if not c['kind'] and semimg(c) and c['i'] not in REALI]
pes.sort(key=lambda c: (RO.index(c['r']) if c['r'] in RO else 9, c['i']))
veh = [c for c in d if c['kind'] == 'car' and semimg(c)]
veh.sort(key=lambda c: (RO2.index(c['r']) if c['r'] in RO2 else 9, c['i']))
obj = [c for c in d if c['kind'] and c['kind'] != 'car' and semimg(c)]
obj.sort(key=lambda c: (RO2.index(c['r']) if c['r'] in RO2 else 9, c['i']))
real = [c for c in d if not c['kind'] and semimg(c) and c['i'] in REALI]
import glob, os
JOGO = {int(os.path.basename(f)[1:-5]) for f in glob.glob('/home/claude/invicta-cartas-/app/static/img/c*.webp') if os.path.basename(f)[1:-5].isdigit()}
for c in pes: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['fn'], "t": "p", "d": pdesc(c), "b": BG.get(c['f'], "deep blue")})
for c in veh: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['role'], "t": "v", "d": vdesc(c), "b": VBG.get(c['r'], "deep blue")})
for c in obj: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['fn'], "t": "o", "d": odesc(c), "b": SC.get(c['kind'], "a dark backdrop with soft lights")})
for c in real: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['fn'], "t": "x", "d": pdesc(c), "b": BG.get(c['f'], "deep blue")})
for o in out:
    if o['i'] in JOGO: o['j'] = 1
json.dump(out, open('cartas.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(pes), len(obj), len(real), len(out))
import os; print(os.path.getsize('cartas.json') // 1024, 'KB')
for k in [0, 1, 40, 120, 300, 640, len(out) - 1]: print(out[k]['n'], '::', out[k]['d'], '::', out[k]['b'])
