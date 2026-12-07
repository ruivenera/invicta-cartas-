"""Simulação da economia da Invicta Cartas numa temporada de 6 meses (182 dias).
Usa os valores reais extraídos do jogo (data.json). Dois perfis: ativo e casual."""
import json, random, statistics as stt
d = json.load(open('data.json'))
W, WG = d['W'], d['WG']
UPC, MNP = d['UPC'], d['MNP']
rar = d['rar']
BCOST = [3000, 9000, 20000]
# cartas que saem em pacotes: índice -> raridade; os negócios são as primeiras len(biz)
biz = sorted(d['biz'], key=lambda x: x['price'])
cards = [b['r'] for b in biz]
rest = dict(rar)
for b in biz:
    rest[b['r']] -= 1
for r, n in rest.items():
    cards += [r] * n
NC = len(cards)

def draw(weights, rng):
    tot = sum(weights[r] for r in cards)
    x = rng.random() * tot
    for i, r in enumerate(cards):
        x -= weights[r]
        if x < 0:
            return i
    return NC - 1

PROF = {
    'ativo': dict(visits=2, rotina=3, roleta=0.3, gold=True, legend=True, mn=True, new_week=1, reps=3, win=0.75, rep_win=0.85),
    'casual': dict(visits=1, rotina=1, roleta=0.2, gold=False, legend=False, mn=False, new_week=1, reps=1, win=0.65, rep_win=0.8),
}

def sim(pk, seed=1, days=182, log=False, inc_mult=1.0, hmax=12):
    p = PROF[pk]; rng = random.Random(seed)
    cnt = [0] * NC; lv = [1] * len(biz); own_b = [False] * len(biz)
    eur, sujo, spent = 1000, 0, {'neg': 0, 'gold': 0, 'leg': 0, 'up': 0, 'base': 0, 'mn': 0}
    base = [0] * 7; done = 0; GO = sorted(d['go'], key=lambda g: g['diff'])
    gi = 0; best_rw = 0; rows = []
    def got(i): cnt[i] += 1
    def pack(wt=W, third=None):
        for k in range(3):
            got(draw(wt, rng))
    for day in range(days):
        # cartas
        pack()
        for _ in range(p['rotina']): pack()
        if rng.random() < p['roleta']: pack()
        if p['gold'] and eur > 12000:
            eur -= 2500; spent['gold'] += 2500; pack(WG)
        if p['legend'] and day % 7 == 6 and eur > 60000:
            eur -= 15000; spent['leg'] += 15000; pack(WG); pack(WG)
        if day == 0 or (day % 30 == 14):  # negócio grátis (boas-vindas e dia 21)
            cand = [i for i in range(len(biz)) if not own_b[i]]
            if cand:
                i = max(cand[:12], key=lambda i: biz[i]['binc']); own_b[i] = True; cnt[i] = max(cnt[i], 1)
        # golpes: 1 novo por semana, repetições
        if day % 7 == 2 and gi < len(GO) - 1:  # deixa o g22 (exército) de fora
            g = GO[gi]
            if rng.random() < p['win']:
                sujo += g['rw'] * 1.1 * (1.15 if rng.random() < .5 else 1); best_rw = max(best_rw, g['rw']); gi += 1; done += 1
        if day % 7 in (3, 5, 6)[:p['reps']] and best_rw:
            if rng.random() < p['rep_win']:
                sujo += best_rw * 0.4 * 1.1
        # rendimento dos negócios
        inc = sum(biz[i]['binc'] * (1 + 0.2 * (lv[i] - 1)) for i in range(len(biz)) if own_b[i]) * inc_mult
        eur += inc * min(24, hmax * p['visits'])
        eur += 3000 / 7  # missões semanais
        # lavar
        if any(own_b): eur += sujo * 0.82
        else: eur += sujo * 0.65
        sujo = 0
        # comprar negócios (melhor retorno primeiro), mantendo uma reserva
        while True:
            cand = [i for i in range(len(biz)) if cnt[i] and not own_b[i] and biz[i]['price'] <= eur - 1500]
            if not cand: break
            i = max(cand, key=lambda i: biz[i]['binc'] / biz[i]['price'])
            eur -= biz[i]['price']; spent['neg'] += biz[i]['price']; own_b[i] = True
        # subir negócios de nível com repetidas
        for i in sorted(range(len(biz)), key=lambda i: -biz[i]['binc']):
            l = lv[i]
            if own_b[i] and l < 5 and cnt[i] - 1 >= l and eur >= UPC[biz[i]['r']] * l + 3000:
                eur -= UPC[biz[i]['r']] * l; spent['up'] += UPC[biz[i]['r']] * l; cnt[i] -= l; lv[i] += 1
        # base
        if done >= 3:
            for k in range(7):
                if base[k] < 3 and eur > 3 * BCOST[base[k]]:
                    eur -= BCOST[base[k]]; spent['base'] += BCOST[base[k]]; base[k] += 1
        # mercado negro: cartas em falta
        if p['mn'] and day >= 10:
            for r in ('Rara', 'Épica', 'Lendária'):
                if eur > 5 * MNP[r] and rng.random() < 0.5:
                    miss = [i for i in range(NC) if cards[i] == r and not cnt[i]]
                    if miss:
                        i = rng.choice(miss); cnt[i] = 1; eur -= MNP[r]; spent['mn'] += MNP[r]
        if day % 7 == 6 or day == days - 1:
            uniq = sum(1 for c in cnt if c)
            rows.append(dict(dia=day + 1, euros=int(eur), inc=int(inc), neg=sum(own_b), cartas=uniq, pct=round(100 * uniq / NC), golpes=done, base=sum(base)))
    return rows, spent

if __name__ == '__main__':
    import sys
    for pk in ('ativo', 'casual'):
        rows, sp = sim(pk)
        print(f"\n== {pk} ==  gastos: " + ", ".join(f"{k} {v:,}" for k, v in sp.items()))
        print("dia  euros         €/h  negócios cartas  %  golpes base")
        for r in rows[::2] + [rows[-1]]:
            print(f"{r['dia']:>3} {r['euros']:>12,} {r['inc']:>7,} {r['neg']:>5}  {r['cartas']:>5} {r['pct']:>3} {r['golpes']:>4} {r['base']:>4}")
