import json, sys, statistics as st
from reportlab.platypus import Spacer, PageBreak
from reportlab.lib.units import mm
import build as B
R='/home/claude/mdh-eq/rapports/ia/'
def load(f): return [json.loads(l) for l in open(R+f)]
def tally(G):
    fac={};hero={}
    for g in G:
        for side,team,f in (('A',g['teamA'],g['fa']),('B',g['teamB'],g['fb'])):
            p=0.5 if not g['winner'] else (1 if g['winner']==side else 0)
            fac.setdefault(f,[0,0]);fac[f][0]+=1;fac[f][1]+=p
            for h in team: hero.setdefault(h,[0,0]);hero[h][0]+=1;hero[h][1]+=p
    return fac,hero
fa,ha=tally(load('mesure-avant.jsonl')); fp,hp=tally(load('mesure-apres.jsonl'))
r=lambda x:x[1]/x[0]
pc=lambda v:f"{v*100:.0f} %"
sg=lambda d:f"{'+' if d>=0 else ''}{d*100:.0f}"
NOM={'dévian':'Dévian','nécro':'Nécro'}
MOD=['Kaliana','Gramdah','Merlo','Brakkar','Azrok','Marama','Maboa','Kraama','Toa','Hunapo','Bawal','Komoh','Wakinya','Séí','Bromm','Ohma','Groum','Fenka','Nerdaël','Wyrn','Vivécorce','Galmir','Virgil','Alfred','Ernest','Hotaru','Kito','Takouba','Sirius']
doc=B.Doc(sys.argv[1]); s=[]
s+=[B.P('Medieval Heroes Arena','title'),Spacer(1,3*mm),B.P("Équilibrage : mesure avant / après",'sub'),Spacer(1,6*mm),B.NextPageTemplate('main')]
s+=[B.P("Ce qui a été mesuré",'h2'),B.P("400 parties avant et 400 parties après les 29 changements du rapport d'équilibrage, avec exactement les mêmes affrontements (mêmes graines : mêmes factions, mêmes trios tirés au hasard, mêmes arènes). L'IA joue des deux côtés au niveau difficile. Une victoire vaut 1 point, un nul 0,5. Avec environ 65 parties par faction, la marge est d'environ ±12 points ; avec environ 25 parties par héros, d'environ ±20 points : seules les grosses tendances comptent.")]
sdb=st.pstdev([r(v) for v in fa.values()]); sda=st.pstdev([r(v) for v in fp.values()])
out=lambda h:sum(1 for v in h.values() if r(v)<0.4 or r(v)>0.6)
s+=[B.box(B.P(f"<b>Résultat.</b> L'écart type entre factions passe de {f'{sdb*100:.1f}'.replace('.',',')} à {f'{sda*100:.1f}'.replace('.',',')} points. Sans les Hexapoda, toutes les factions tiennent entre 41 et 62 %, contre 37 à 69 % avant. Les héros hors de la zone 40-60 % passent de {out(ha)} à {out(hp)} sur 96. Deux points restent à traiter : les Hexapoda (27 %), qui baissent encore, et le haut du tableau (Drakko 62 %, Dévian 60 %).",'small'),border=B.ACCENT),Spacer(1,6)]
s+=[B.P('Factions','h2')]
rows=[[B.hd('Faction'),B.hd('Avant'),B.hd('Après'),B.hd('Écart'),B.hd('Lecture')]]
LECT={'drakko':"Baisse voulue (Brakkar, Azrok) ; encore en tête.",'kosmo':"Baisse sans changement direct : effet des autres factions renforcées.",'kawap':"Les hausses (Bawal, Komoh, Séí) compensent les baisses de Kaliana et Gramdah.",'elfe':"La plus forte hausse : Nerdaël, Vivécorce, Galmir.",'hexapoda':"Baisse : seul Hotaru a changé ; la faction est la plus mal jouée par l'IA.",'dévian':"Hausse sans changement direct (Virgil seulement) : à surveiller.",'nalga':"Hausse modeste : Toa et Marama remontent, la lenteur reste.",'gnome':"Hausse modeste : Groum et Ohma remontent."}
for f in sorted(fp,key=lambda k:-r(fp[k])):
    rows.append([B.C(NOM.get(f,f.capitalize()),True),B.C(pc(r(fa[f]))),B.C(pc(r(fp[f])),True),B.C(sg(r(fp[f])-r(fa[f]))),B.C(LECT.get(f,''))])
s+=[B.table(rows,[24*mm,18*mm,18*mm,16*mm,98*mm])]
s+=[B.P('Les 29 héros modifiés','h2')]
rows=[[B.hd('Héros'),B.hd('Parties'),B.hd('Avant'),B.hd('Après'),B.hd('Écart')]]
for n in sorted(MOD,key=lambda n:-(r(hp[n])-r(ha[n]))):
    rows.append([B.C(n,True),B.C(ha[n][0]),B.C(pc(r(ha[n]))),B.C(pc(r(hp[n])),True),B.C(sg(r(hp[n])-r(ha[n])))])
s+=[B.table(rows,[40*mm,24*mm,24*mm,24*mm,24*mm])]
s+=[B.P('Prochaines retouches proposées','h2')]
s+=B.bullets([
"<b>Hexapoda (27 %).</b> Tous les héros baissent. L'Essaim demande deux héros au contact de la même cible, ce que l'IA ne prépare pas. Piste : Essaim à +1D dès qu'un autre Hexapoda est à 2 cases de la cible (au lieu du contact), et Akito à 3 de MOUV.",
"<b>Drakko (62 %).</b> Azrok reste à 73 % : Double détente à 3 PE → 4 PE (rang III), ou Recul à 2 PE. Ne pas toucher l'Aura protectrice.",
"<b>Merlo (Nain, 76 %).</b> Toujours le plus haut des Nains : la Vendange (+1 PE) seulement une fois par partie et par cible, ou la Main-crochet sur 5+ au lieu de 4+.",
"<b>Restent bas malgré la hausse :</b> Maboa (23 %), Wyrn (19 %), Wakinya (26 %), Hotaru (22 %), Kito (30 %). Avec 20 à 30 parties chacun, la marge est grande : à confirmer par une série plus longue avant de les retoucher.",
"<b>Montent plus que prévu :</b> Bawal (62 %), Groum (67 %), Galmir (58 %) : à surveiller, sans retoucher pour l'instant.",
"<b>Ce soir, sur ton ordinateur :</b> relancer la mesure avec 2 000 parties (<i>node scripts/ia/mesure.mjs jouer rapports/ia/apres.jsonl --parties 500 --graine 21</i>, quatre fois avec des graines différentes) pour descendre la marge par héros à ±10 points.",
],'small')
doc.build(s)
