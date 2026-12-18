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
    s = re.split(r"(?<!\b[A-Z]\.)(?<!\bSr\.)(?<!\bDr\.)(?<!\bSra\.)(?<!\bSto\.)(?<=[.!?])\s", s or "")[0]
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
    p.append(("wearing an " if cl[0] in "aeiou" else "wearing a ") + cl)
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
    s = f"{c['nm']}, {'an' if kind[0] in 'aeiou' else 'a'} {kind}" + (f" in {col}" if col else "") + f", shown large in three-quarter front view, centered, filling the lower two-thirds of the frame, {vscene(b)}"
    s += f". Role in the game: {c['role']}."
    bb = first(c['bio'], 200)
    if bb: s += f" Story: {bb}"
    return s

# ---------- pessoas reais: só os detalhes que já têm no jogo, sem caras inventadas ----------
# idade pelo papel na família: a Dupla e os amigos à volta dos 25, os aprendizes no início dos 20, os pais nos 50, os avós nos 70
AGEX = {5: "mid-20s", 20: "mid-20s", 126: "mid-20s", 179: "mid-20s", 180: "early 20s", 181: "early 20s",
        483: "70s", 484: "70s", 485: "50s", 486: "50s", 487: "50s", 488: "50s"}
SKINX = {486: "fair"}  # a Alessandra é branca
def skinx(L):
    if not L.get('sk'): return skin(L)
    r, g, b = rgb(L['sk']); y = .3 * r + .59 * g + .11 * b
    return "fair" if y > 200 else "light olive" if y > 185 else "olive" if y > 160 else "light brown" if y > 140 else "warm brown" if y > 115 else "dark brown"
def hairx(h):
    try: r, g, b = [x / 255 for x in rgb(h)]
    except Exception: return "dark"
    hh, l, s = colorsys.rgb_to_hls(r, g, b)
    if s < 0.18 and 0.22 < l <= 0.3: return "dark grey"
    return hair(h)
def rdesc(c):
    L = c['lk']; fem = c['fem']; he = "woman" if fem else "man"; pr = "her" if fem else "his"
    hc = hairx(L.get('hc', '#333'))
    hcol = hc
    grey = hc in ("white", "silver-grey", "grey", "dark grey")
    m = re.search(r"\b(\d{2}) anos\b", c['bio'] or "")
    age = f"{m.group(1)} years old" if m else f"in {pr} {AGEX.get(c['i'], '30s')}"
    p = [f"Portuguese {he}, {age}, {SKINX.get(c['i']) or skinx(L)} skin"]
    p.append((HS.get(L.get('h'), "{c} hair").format(c=hcol) if L.get('h') != 'bald' else "bald head") + (f", with darker {hairx(L['hr'])} roots" if L.get('hr') else ""))
    if L.get('strand'): p.append("a loose strand of hair framing the face")
    if L.get('b') in BD: p.append(BD[L['b']].format(c=hc if not grey or hc == "dark grey" else "grey"))
    if L.get('t') in HT: p.append(HT[L['t']].format(c=cname(L.get('tc', '#333'))))
    face = []
    if L.get('round'): face.append("round face")
    if L.get('eye'): face.append(f"{cname(L['eye'])} eyes")
    if L.get('eyeH'): face.append("heavy-lidded eyes")
    if L.get('browB') or (L.get('brow') or 0) >= 3.2: face.append("thick bold eyebrows")
    if L.get('wing'): face.append("sharp winged eyeliner")
    if L.get('lips'): face.append("full lips")
    if face: p.append(", ".join(face))
    o = cname(L.get('o', '#333'))
    if L.get('shirt'): cl = f"{o} shirt with an open collar"
    elif L.get('tank'): cl = f"{o} tank top"
    elif L.get('scoop'): cl = f"{o} scoop-neck top"
    elif c['of'] == 'knit' and not fem: cl = f"{o} knit cardigan over a shirt"
    elif c['of'] in OF: cl = OF[c['of']].format(o=o)
    else: cl = f"{o} top"
    p.append(("wearing an " if cl[0] in "aeiou" else "wearing a ") + cl)
    ac = [("black-framed glasses" if a == "glasses" and L.get('gc') else AC[a]) for a in L.get('a', []) if a in AC]
    if ac: p.append(", ".join(ac))
    p.append(EX.get(L.get('m'), "confident look"))
    if L.get('tilt'): p.append("head tilted slightly")
    p.append("pose: " + pose(c['i']))
    s = "; ".join(p) + f". Role: {c['role']} ({c['fn']}, Porto)."
    b = first(c['bio'])
    if b: s += f" Story: {b}"
    return s

# ---------- animais: retrato de frente, como as pessoas ----------
ANIM = {
    436: ("fluffy medium-sized black guard dog", "spiked red collar, amber eyes, tough look but secretly friendly"),
    437: ("tiny black Chihuahua with huge pointy ears", "blue collar, oversized head, fierce barking face as if it were a big dog"),
    438: ("German Shepherd, tan with a black saddle and black muzzle", "dark blue collar with an old police tag, clever knowing look"),
    439: ("long low dachshund, reddish-brown", "green collar, a little dirt on the nose from digging tunnels"),
    440: ("scruffy mixed-breed street dog, sandy beige with a cream chest", "worn brown collar, friendly street-smart look"),
    441: ("slim greyhound, pale cream", "yellow collar, long narrow snout, ears folded back for speed"),
    442: ("big Rottweiler, black with rust-tan markings", "grey spiked collar, heavy jaw, tough guard look"),
    443: ("Boxer dog, fawn with a white chest and a dark muzzle", "red collar, energetic open-mouth grin"),
    444: ("curly-coated Portuguese water dog, dark brown", "turquoise collar, wet curly fur with river droplets"),
    445: ("huge fluffy Estrela mountain dog, cream-fawn with a dark face mask", "purple collar, calm gentle-giant look"),
    446: ("Portuguese Podengo, golden with a cream chest", "green collar, big upright pointy ears, alert sniffing nose"),
    447: ("small white lapdog with orange-brown spots", "pink collar, floppy ears, nosy curious look"),
    448: ("grey tabby street cat with a white chest", "red collar, green eyes, sly listening look"),
    449: ("fat lazy orange tabby cat with a cream chest", "green collar, half-closed lazy green eyes"),
    450: ("fluffy white long-haired cat with a pink nose", "pink collar, blue eyes, snobbish raised chin"),
    451: ("calico cat, dark brown with golden patches", "yellow collar, golden eyes, alert rooftop acrobat"),
    452: ("sleek black cat", "purple collar, glowing golden eyes, mysterious spy look"),
    453: ("big fluffy orange tabby cat with a cream chest", "gold collar and a small gold crown, green eyes, proud boss look"),
    665: ("German Shepherd, tan with a black saddle and black muzzle", "plain black K9 harness vest with no markings, ears up, alert detective look"),
    670: ("Belgian Malinois, fawn with a black muzzle mask", "dark green K9 harness vest, ears up, serious working-dog look"),
    671: ("female German Shepherd, tan and black", "navy blue K9 harness vest, ears up, calm confident look"),
    672: ("big German Shepherd, tan with a black saddle", "olive-drab military K9 harness vest, ears up, brave look"),
}
def adesc(c):
    br, ex = ANIM.get(c['i'], (("cat" if c['kind'] == 'cat' else "dog"), "collar"))
    s = f"{c['nm']}, a {br}; {ex}. Role: {c['role']}."
    b = first(c['bio'])
    if b: s += f" Story: {b}"
    return s
def abg(c):
    bg = c['lk'].get('bg') or []
    return cname(bg[1]) if len(bg) > 1 else "deep blue"

# ---------- comidas: o prato em grande, a mesa da tasca atrás ----------
TASCA = "a rustic wooden tasca table with blue-and-white azulejo tiles on the wall behind"
NATAL = "a Christmas table with a red tablecloth, candles and fairy lights"
FOOD = {
    156: ("a cold red soda can with condensation drops next to a glass of dark fizzy cola with ice cubes and a lemon slice", None),
    157: ("a tall cardboard tube of stacked saddle-shaped potato crisps, lid off, a few identical crisps stacked in front", None),
    158: ("a short Portuguese espresso in a small thick white porcelain cup on a saucer, rich golden crema, a wisp of steam, a sugar packet and a tiny spoon", "a café counter with a chrome espresso machine behind"),
    159: ("a small frosty 20 cl brown glass beer bottle next to a small glass of golden lager with a foam head", None),
    160: ("a small glass bottle of fizzy orange soda with visible pulp bits and a straw, orange slices beside it", None),
    161: ("a soft round sweet bun cut open with a thick chocolate cream filling, in an open plastic wrapper, crumbs on the table", None),
    162: ("Porto's francesinha: a tall layered sandwich of bread, ham, sausage and steak, covered in melted cheese with a fried egg on top, sitting in a deep plate of spicy orange-red sauce, with a side of french fries, steam rising", None),
    163: ("two Portuguese custard tarts with flaky crisp pastry cups and caramelised blistered custard tops, cinnamon sprinkled, on a small plate", "a Baixa pastry-shop counter with a glass display"),
    164: ("a slim tall energy-drink can in blue and silver with an invented abstract bull-horn motif, condensation, small lightning sparks around it", "a neon-lit night street"),
    165: ("a small bottle of golden herbal liqueur next to an ice-cold frosted shot glass, a sprig of mountain herbs beside it", None),
    166: ("a small ceramic bowl of shiny yellow lupini beans with salt crystals, a few empty skins beside it, a small glass of beer behind", "a tasca bar counter with blue-and-white azulejo tiles behind"),
    167: ("a dusty old bottle of vintage port wine with a red wax-sealed cork and an aged parchment label without text, beside a crystal glass of deep ruby port", "a port wine cellar with oak barrels and candlelight"),
    168: ("a cone ice cream with a hard chocolate coating and one bite missing, in a paper wrapper", "a sunny beach with sand and the sea"),
    169: ("a Portuguese bifana: thin slices of garlic-marinated pork in a crusty bread roll, dripping with spicy red sauce, a red chilli pepper and a mustard bottle beside it", "a busy market food stall"),
    170: ("a green glass bottle of sparkling mineral water with bubbles, a glass with ice and a lemon slice", None),
    270: ("a large sugar-dusted Portuguese doughnut cut open with a thick yellow custard filling, on a paper napkin", "a sunny beach with sand and the sea"),
    271: ("a big red-and-white striped bucket overflowing with sweet caramel popcorn", "a dark cinema with red velvet seats and the glow of a screen"),
    272: ("a grilled sardine with charred skin lying on a thick slice of rustic bread, coarse salt crystals", "a São João street party at night with colourful paper bunting and a small pot of basil with a paper flag"),
    273: ("a dark clay bowl of caldo verde: creamy potato soup with thin ribbons of green kale, a slice of chouriço sausage on top, a drizzle of olive oil, a slice of cornbread beside it", None),
    274: ("a Porto cachorrinho: a thin crispy toasted baguette with sausage and melted cheese inside, cut into four pieces and drizzled with spicy orange sauce", None),
    275: ("a tall plastic cup of shaved lemon slush ice with a straw and lemon slices", "a riverside promenade on a sunny day"),
    344: ("a golden sweet bread with four pointed towers on top like a castle crown, dusted with sugar", "a country fair with bunting"),
    345: ("a clay baking dish of shredded salt cod with sliced potatoes and onions, topped with sliced hard-boiled eggs, black olives and chopped parsley, glistening olive oil", None),
    346: ("a Portuguese king cake: a ring-shaped sweet bread topped with colourful candied fruits, nuts and powdered sugar", NATAL),
    347: ("a clear plastic cup of beer with foam, raised high in a toast", "a student festival at night with colourful lights and ribbons"),
    464: ("a big black iron pot of Porto-style tripe and white bean stew with chunks of sausage and carrots, steam rising, a wooden ladle, a plate of rice beside it", None),
    465: ("a fast-food meal on a tray: a tall burger, a carton of fries and a soft-drink cup, all with invented plain packaging", "an ornate old café hall with a grand chandelier and stained-glass windows"),
    493: ("a Christmas Eve plate of boiled salt cod, boiled potatoes, Portuguese cabbage and a boiled egg, drizzled with olive oil and sliced garlic", NATAL),
    494: ("a plate of golden Portuguese French toast slices soaked in syrup and dusted with cinnamon sugar", NATAL),
    495: ("a slice of king cake with candied fruit, a small dried broad bean peeking out of it", NATAL),
}
def fdesc(c):
    v = FOOD.get(c['i'])
    s = f"{c['nm']}: " + (v[0] if v else c['role'].lower()) + "."
    b = first(c['bio'])
    if b: s += f" Story: {b}"
    return s
def fbg(c):
    v = FOOD.get(c['i'])
    return (v and v[1]) or TASCA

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
ani = [c for c in d if c['kind'] in ('dog', 'cat') and semimg(c)]
ani.sort(key=lambda c: (RO2.index(c['r']) if c['r'] in RO2 else 9, c['i']))
com = [c for c in d if c['kind'] == 'food' and semimg(c)]
com.sort(key=lambda c: (RO2.index(c['r']) if c['r'] in RO2 else 9, c['i']))
obj = [c for c in d if c['kind'] and c['kind'] not in ('car', 'dog', 'cat', 'food') and semimg(c)]
obj.sort(key=lambda c: (RO2.index(c['r']) if c['r'] in RO2 else 9, c['i']))
real = [c for c in d if not c['kind'] and semimg(c) and c['i'] in REALI]

# 16.13: os 13 retratos originais (img/r-*, l-*, cp-*, ll-*, ng-*), refeitos no estilo novo com os mesmos traços
ORIG = [
    ("Comendador Amável Pipa", "cp-amavel", "Portuguese man in his late 40s, light olive skin; swept-back wavy dark brown hair with grey streaks at the temples; neat dark brown beard and moustache with a grey patch on the chin; heavy-lidded, half-closed eyes and thick dark eyebrows; a small scar on the left cheek; wearing a burgundy velvet blazer over a gold waistcoat with a dark red floral pattern and a white open-collar shirt; gold bead necklace, a gold grape-bunch lapel pin and a gold pocket square; smug, self-satisfied look; pose: hands out of frame, chin raised."),
    ("Mestre Teotónio do Rabelo", "cp-teotonio", "Portuguese man in his 50s, light olive skin; grey-streaked dark hair at the sides under a navy flat cap; short dark beard and moustache going grey on the chin; big round dark eyes and thick dark eyebrows; small gold hoop earring; a wooden pipe in the corner of his mouth with a curl of smoke; wearing a navy waistcoat over a cream shirt and a red neckerchief, a small rabelo-boat emblem on the waistcoat; a coil of thick rope over one shoulder; calm, knowing look."),
    ("Bruto do Cais", "ll-bruto", "Portuguese man in his 30s, light olive skin; messy curly dark brown hair under a worn tan cap; full dark brown beard; heavy eyelids and frowning brows; a small anchor tattoo under the left eye and a wolf tattoo on the neck, tattooed forearms; gold hoop earring; wearing a stained mustard-yellow oilskin dockworker jacket with black braces and a round wolf emblem patch; chunky gold watch; a coil of thick rope over one shoulder; tough, unimpressed look; pose: arms crossed over the chest."),
    ("Pipas", "r-pipas", "Portuguese man in his late 20s, light olive skin; black knit beanie pulled low over the forehead; short dark brown beard and moustache; narrowed eyes under flat thick eyebrows; small silver hoop earring; wearing a black hooded motorbike jacket with backpack straps and a small crow emblem; serious, watchful look; pose: hands out of frame, shoulders square to the viewer."),
    ("Vítor Corvo", "r-vitor", "Portuguese man in his 30s, light olive skin; short dark brown hair, full on top with faded sides; full dark brown beard; a scar across the left eyebrow and cheek; silver hoop earrings; a black crow tattoo on the side of the neck; wearing a black leather biker vest over a black hoodie, a round crow-head emblem patch and a brass-knuckles patch on the vest, a heavy silver chain with a crow-skull pendant; cold, menacing glare; pose: hands out of frame, shoulders square to the viewer."),
    ("Sandra Navalha", "r-sandra", "Portuguese woman in her 30s, light olive skin; long dark brown hair in a messy high bun with loose wavy strands; sharp dark eyebrows, winged eyeliner and dark lipstick; a scar on the left cheek; a nose ring and several silver ear piercings; a black crow tattoo on the side of the neck; wearing a black hoodie under tactical harness straps with a round crow-head emblem patch, a silver chain with a dog-tag pendant; hard, unflinching stare; pose: hands out of frame, shoulders square to the viewer."),
    ("Coronel Brito", "l-brito", "Portuguese man in his 50s, light olive skin; short grey hair at the sides under an olive-green officer's peaked cap with a gold star badge, laurel leaves and a gold braid; short grey-and-dark beard; a scar across the left eyebrow; stern frowning brows; wearing an olive-green army dress uniform with gold epaulettes with stars, a gold braided aiguillette, collar insignia, rows of colourful medal ribbons and hanging medals, a white shirt and black tie; stern, commanding look."),
    ("Brás Cardoso", "l-bras", "Portuguese man in his 40s, light olive skin; wavy dark brown hair swept back; full, neatly trimmed dark brown beard; heavy frowning brows; wearing a black tactical jacket over a white shirt and black tie, a gold judiciary police badge (shield with a crest) on a chain around the neck, a radio on the shoulder and a chest patch with a small golden bridge emblem; determined, relentless look."),
    ("Sargento Cardoso", "l-cardoso", "Portuguese man in his 30s, light olive skin; short dark stubble beard; tan combat helmet with dark ballistic goggles pushed up on it and a headset microphone; wearing a camouflage combat uniform with a tan plate-carrier vest, pouches and a radio; calm, steady look with a slight smile."),
    ("Vítor Teles", "l-teles", "Portuguese man in his 30s, light olive skin; short dark brown hair with a skin fade on the sides; short trimmed dark beard; serious frown; a coiled earpiece in one ear; wearing a black tactical jacket and vest with a radio, a gold judiciary police badge on a chain around the neck and a chest patch with a small golden bridge emblem; focused, suspicious look."),
    ("Hugo Byte", "l-byte", "Portuguese man in his 30s, light olive skin; tousled dark brown hair; trimmed dark beard; black rectangular glasses; frowning brows; black over-ear headphones around the neck; wearing a black hoodie under a black tactical vest, a gold judiciary police badge on a chain around the neck and a chest patch with a small computer-monitor emblem; sharp, focused look."),
    ("Joaquim do Rabelo", "ng-joaquim", "Portuguese man in his 50s, light olive skin; grey-streaked dark hair under a dark flat cap; full dark beard going grey on the chin; gold hoop earring; a wooden pipe in the mouth with a curl of smoke; wearing a black waistcoat over a cream shirt with rolled sleeves and a red neckerchief, a small gold sailboat pin; a gold watch and a ring with a dark stone; a coil of rope over one shoulder; relaxed, sly look."),
    ("Dona Ermelinda da Lota", "ng-ermelinda", "Portuguese woman in her 60s, light olive skin; curly black-and-grey hair partly covered by a red-and-cream patterned headscarf; strong dark eyebrows, knowing half-closed eyes, red lipstick and a beauty mark; big gold hoop earrings and a thin gold necklace; wearing a black blouse with a cream lace-trimmed apron and a brown knitted shawl over the shoulders; proud, shrewd smile; pose: arms crossed over the chest."),
]
NEG = {"Joaquim do Rabelo": (9001, "Negociante da Ribeira", "Leva a mercadoria rio acima, de noite, no barco rabelo.", "wine red"),
       "Dona Ermelinda da Lota": (9002, "Negociante da lota de Matosinhos", "Paga em notas molhadas, mas paga bem.", "deep teal")}
# os originais já refeitos (img/c<N>.webp) ficam só nesta secção: os lotes numerados não mudam
ORIGN = {n for n, f, desc in ORIG}
pes = [c for c in pes if c['nm'] not in ORIGN]
real = [c for c in real if c['nm'] not in ORIGN]
orig = []
for n, f, desc in ORIG:
    if n in NEG:
        i, role, st, bg = NEG[n]
        orig.append({"i": i, "n": n, "r": "Negociante", "g": role, "t": "r", "o": "img/" + f + ".webp", "b": bg, "j": 1,  # refeitos a 18/12
                     "d": desc + " Role: " + role + " (Porto). Story: " + st})
    else:
        c = next(x for x in d if x['nm'] == n and not x['kind'])
        orig.append({"i": c['i'], "n": n, "r": c['r'], "g": c['fn'], "t": "r", "o": "img/" + f + ".webp", "b": BG.get(c['f'], "deep blue"),
                     "d": desc + " Role: " + c['role'] + " (" + c['fn'] + ", Porto). Story: " + first(c['bio'])})
import glob, os
JOGO = {int(os.path.basename(f)[1:-5]) for f in glob.glob('/home/claude/invicta-cartas-/app/static/img/c*.webp') if os.path.basename(f)[1:-5].isdigit()}
for c in pes: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['fn'], "t": "p", "d": pdesc(c), "b": BG.get(c['f'], "deep blue")})
for c in veh: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['role'], "t": "v", "d": vdesc(c), "b": VBG.get(c['r'], "deep blue")})
for c in ani: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['role'], "t": "a", "d": adesc(c), "b": abg(c)})
for c in com: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['role'], "t": "f", "d": fdesc(c), "b": fbg(c)})
for c in obj: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['fn'], "t": "o", "d": odesc(c), "b": SC.get(c['kind'], "a dark backdrop with soft lights")})
for c in real: out.append({"i": c['i'], "n": c['nm'], "r": c['r'], "g": c['fn'], "t": "x", "d": rdesc(c), "b": BG.get(c['f'], "deep blue")})
out += orig
NOVAS = 665  # cartas acrescentadas na 16.10 e na 16.11 (Max, carros pretos da PJI, cães das forças)
for o in out:
    if o['i'] in JOGO: o['j'] = 1
    if NOVAS <= o['i'] < 9000: o['nv'] = 1
json.dump(out, open('cartas.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(pes), len(veh), len(ani), len(com), len(obj), len(real), len(out), 'novas:', [o['n'] for o in out if o.get('nv')])
import os; print(os.path.getsize('cartas.json') // 1024, 'KB')
for t in 'pvafoxr': k = next(i for i, o in enumerate(out) if o['t'] == t); print(t, out[k]['n'], '::', out[k]['d'], '::', out[k]['b'])
