import json, data
H = {h['nom']: h for h in json.load(open('/home/claude/mdh-eq/src/data/HerosData.json'))['HerosData']}
AX = {
 'controle': (['zone', 'immob', 'deplace', 'controle', 'piege', 'aveugle', 'ralentit', 'colle', 'revele'], None),
 'degats': (['burst', 'exec', 'direct', 'anti-armure', 'brulure', 'poison', 'saignement'], None),
 'resistance': (['front', 'protection', 'inamovible', 'anti-crit', 'anti-tir'], lambda s: (s.get('PV', 0) + 2 * s.get('ARMURE', 0)) / 3),
 'mobilite': (['mobile', 'vol', 'invis', 'kite'], lambda s: s.get('MOUV', 0)),
 'portee': (['tir', 'magie', 'zone'], lambda s: s.get('DIST', 0)),
 'soutien': (['soin', 'buff', 'protection', 'prepa'], None),
}
def num(v):
    try: return float(str(v).split()[0])
    except Exception: return 0.0
def scores():
    out = {}
    for f in data.FACTIONS:
        row = {}
        for ax, (tags, st) in AX.items():
            v = sum(sum(t in h['tags'] for t in tags) * h['note'] / 7 for h in f['heros'])
            if st:
                stats = [{k: num(x) for k, x in H[h['nom']]['stats'].items()} for h in f['heros'] if h['nom'] in H]
                v += sum(st(s) for s in stats) / max(1, len(stats))
            row[ax] = v
        out[f['id']] = row
    # rang 1-5 par axe (quintiles parmi les 12)
    lvl = {fid: {} for fid in out}
    for ax in AX:
        order = sorted(out, key=lambda k: out[k][ax])
        for i, fid in enumerate(order):
            lvl[fid][ax] = 1 + round(i * 4 / 11)
    return out, lvl
if __name__ == '__main__':
    o, l = scores()
    for fid in o: print(fid.ljust(9), ' '.join(f"{ax[:5]}={l[fid][ax]}({o[fid][ax]:.1f})" for ax in AX))
