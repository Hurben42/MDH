#!/usr/bin/env python3
# Découpe les portails (docs/prompts-portails.md) : python3 scripts/portails-sheet.py <planche des portes> <planche du tourbillon> src/assets/tiles
# Écrit tiles/<arène>/portail.png (tourbillon incrusté dans l ouverture, 5 images × 2 couleurs) et tiles/portails.json.
import sys, json
from PIL import Image
import numpy as np
from scipy import ndimage as nd

def unmagenta(path):
    a=np.asarray(Image.open(path).convert('RGB')).astype(float)
    r,g,b=a[...,0],a[...,1],a[...,2]
    m=np.minimum(r,b)-g
    mag=np.clip((m-120)/90,0,1)*np.clip(1-(np.abs(r-b)-30)/60,0,1)
    rgb=a.copy(); lum=np.maximum(g,90)
    rgb[...,0]=r*(1-mag)+np.minimum(r,lum+40)*mag; rgb[...,2]=b*(1-mag)+np.minimum(b,lum+70)*mag
    return np.dstack([rgb,(1-mag)*255]).clip(0,255).astype('uint8')

G=unmagenta(sys.argv[1]); V=unmagenta(sys.argv[2]); out=sys.argv[3]
names=['nain','kawap','devian','elfe','gnome','drakko','nalga','scribs','necro','hexapoda']
def cells(S,rows,cols):
    H,W=S.shape[:2]; ch,cw=H/rows,W/cols
    return [[S[round(r*ch):round((r+1)*ch),round(c*cw):round((c+1)*cw)] for c in range(cols)] for r in range(rows)]
gates=cells(G,2,5); vort=cells(V,2,5)
def tight(x):
    ys,xs=np.where(x[...,3]>128); return x[ys.min():ys.max()+1,xs.min():xs.max()+1]
vframes=[[tight(f) for f in row] for row in vort]
meta={}
for i,n in enumerate(names):
    g=tight(gates[i//5][i%5]); h,w=g.shape[:2]; al=g[...,3]>128
    # Ouverture : zone transparente enfermée par la porte.
    holes=nd.binary_fill_holes(al)&~al
    lab,k=nd.label(holes)
    if k==0:
        # ouverture non fermée en bas : on la ferme par une ligne à la hauteur du socle
        closed=al.copy(); closed[int(h*0.80):,:]=True; holes=nd.binary_fill_holes(closed)&~closed; lab,k=nd.label(holes)
    sz=nd.sum(holes,lab,range(1,k+1)); hole=lab==(np.argmax(sz)+1)
    hole=nd.binary_dilation(hole,iterations=2)
    ys,xs=np.where(hole); oy0,oy1,ox0,ox1=ys.min(),ys.max(),xs.min(),xs.max()
    # Socle : rangée la plus large dans le bas de la porte = pointes gauche et droite du losange (dessus du socle).
    widths=[(al[y].nonzero()[0].max()-al[y].nonzero()[0].min()) if al[y].any() else 0 for y in range(h)]
    low=range(int(h*0.6),h); wmax=max(widths[y] for y in low)
    ay=min(y for y in low if widths[y]>=wmax-3); row=al[ay].nonzero()[0]; ax=(row.min()+row.max())/2
    sheet=Image.new('RGBA',(w*5,h*2))
    for c in range(2):
        for f in range(5):
            v=Image.fromarray(vframes[c][f]).resize((ox1-ox0+1,oy1-oy0+1),Image.LANCZOS)
            layer=np.zeros((h,w,4),'uint8'); layer[oy0:oy1+1,ox0:ox1+1]=np.asarray(v)
            layer[...,3]=(layer[...,3]*hole).astype('uint8')
            fr=Image.fromarray(layer); fr.alpha_composite(Image.fromarray(g))
            sheet.paste(fr,(f*w,c*h))
    sheet.save(f'{out}/{n}/portail.png')
    meta[n]={'frames':5,'w':int(w),'h':int(h),'ax':round(float(ax),1),'ay':int(ay),'foot':int(wmax),
             'hole':[int(ox0),int(oy0),int(ox1),int(oy1)]}; del meta[n]['foot']
    print(n,meta[n])
for v in meta.values(): v['ax']=v['w']/2; v['ay']=round(v['h']-v['w']*0.29)
json.dump(meta,open(f'{out}/portails.json','w'),indent=1)
