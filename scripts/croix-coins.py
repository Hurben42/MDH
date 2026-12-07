from PIL import Image
import numpy as np, json, sys
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int)
r,g,b=a[...,0],a[...,1],a[...,2]
gold=(r>170)&(g>105)&(b<125)&(r-b>80)
est={(0,5):(395,137),(0,10):(242,212),(5,10):(408,310),(5,15):(240,437),(10,15):(395,525),(10,10):(628,425),
(15,10):(855,525),(15,5):(1010,437),(10,5):(850,305),(10,0):(1005,210),(5,0):(855,137),(5,5):(628,190)}
order=[(0,5),(0,10),(5,10),(5,15),(10,15),(10,10),(15,10),(15,5),(10,5),(10,0),(5,0),(5,5)]
c=np.array([7.5,7.5])
lines=[]
for i in range(12):
    p,q=order[i],order[(i+1)%12]
    P,Q=np.array(est[p],float),np.array(est[q],float)
    mid=(np.array(p)+np.array(q))/2
    # normale sortante en coordonnées de grille, puis à l'écran
    gn=np.sign(mid-c)*(np.array(p)==np.array(q))
    n=np.array([gn[0]-gn[1], (gn[0]+gn[1])*0.5]); n/=np.linalg.norm(n)
    hits=[]
    for t in np.linspace(0.2,0.8,25):
        S=P+(Q-P)*t-n*35
        for k in range(0,90):
            X,Y=(S+n*k).round().astype(int)
            if gold[Y,X]: hits.append(S+n*k); break
    H=np.array(hits)
    # droite : point moyen + direction (PCA)
    m=H.mean(0); u,s,vt=np.linalg.svd(H-m); d=vt[0]
    res=np.abs((H-m)@np.array([-d[1],d[0]])); keep=res<np.percentile(res,75)+1
    m=H[keep].mean(0); u,s,vt=np.linalg.svd(H[keep]-m); d=vt[0]
    lines.append((m,d,len(H)))
V={}
for i in range(12):
    (m1,d1,_),(m0,d0,_)=lines[i],lines[i-1]
    A=np.array([d0,-d1]).T; t=np.linalg.solve(A,m1-m0)
    V[order[i]]=m0+d0*t[0]
for k in order: print(k, np.round(V[k],1), np.round(np.array(est[k])-V[k],1))
json.dump({f"{k[0]},{k[1]}":list(map(float,V[k])) for k in order},open("sommets.json","w")); json.dump([[list(map(float,m)),list(map(float,d))] for m,d,_ in lines],open("lignes.json","w"))
