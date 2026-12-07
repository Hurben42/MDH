import numpy as np, json, sys, cv2
from scipy.interpolate import RBFInterpolator
from PIL import Image, ImageDraw
src=sys.argv[1]; h=float(sys.argv[2]); out=sys.argv[3]
G=json.load(open('lignes.json'))
order=[(0,5),(0,10),(5,10),(5,15),(10,15),(10,10),(15,10),(15,5),(10,5),(10,0),(5,0),(5,5)]
back={0,2,7,9,10,11}  # arêtes dont la normale monte à l'écran
lines=[]
for i,(m,d) in enumerate(G):
    m=np.array(m); d=np.array(d)
    if i in back: m=m+np.array([0,h])
    lines.append((m,d))
M={}
for i in range(12):
    (m1,d1),(m0,d0)=lines[i],lines[i-1]
    t=np.linalg.solve(np.array([d0,-d1]).T,m1-m0); M[order[i]]=m0+d0*t[0]
gp=np.array(order,float); mp=np.array([M[k] for k in order])
# affine idéale (grille -> écran), contrainte en losange 2:1 : écran = O + x*(a,b) + y*(-a,b)
A=[];B=[]
for (x,y),(X,Y) in zip(gp,mp):
    A.append([1,0,x-y,0]); B.append(X)
    A.append([0,1,0,x+y]); B.append(Y)
O0,O1,a,b=np.linalg.lstsq(np.array(A),np.array(B),rcond=None)[0]
b=a/2  # 2:1 exact
O1=np.mean([Y-(x+y)*b for (x,y),(X,Y) in zip(gp,mp)])
T=lambda x,y: np.array([O0+(x-y)*a, O1+(x+y)*b])
tp=np.array([T(x,y) for x,y in gp])
print('écarts', np.round(np.abs(tp-mp).max(),1))
img=np.asarray(Image.open(src).convert('RGB'))
H,W=img.shape[:2]
# ancres : sommets (déplacés) + bords de l'image et pointe du socle déplacés comme l'affine globale (aucun déplacement)
anch=[[0,0],[W-1,0],[0,H-1],[W-1,H-1],[W/2,H-1],[0,H/2],[W-1,H/2]]
P=np.vstack([tp,anch]); D=np.vstack([mp-tp,np.zeros((len(anch),2))])
rbf=RBFInterpolator(P,D,kernel='thin_plate_spline',smoothing=0)
yy,xx=np.mgrid[0:H:8,0:W:8]
d=rbf(np.c_[xx.ravel(),yy.ravel()]).reshape(yy.shape+(2,))
dx=cv2.resize(d[...,0].astype(np.float32),(W,H)); dy=cv2.resize(d[...,1].astype(np.float32),(W,H))
X,Y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32))
res=cv2.remap(img,X+dx,Y+dy,cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT,borderValue=(255,0,255))
Image.fromarray(res).save(out)
c=lambda p:[float(v) for v in p]
json.dump({'top':c(T(0,0)),'left':c(T(0,15)),'right':c(T(15,0))},open(out+'.json','w'))
# aperçu avec la grille
im=Image.fromarray(res); dr=ImageDraw.Draw(im)
void=lambda x,y:(x<5 or x>=10) and (y<5 or y>=10)
for x in range(15):
    for y in range(15):
        if void(x,y): continue
        q=[tuple(T(x,y)),tuple(T(x+1,y)),tuple(T(x+1,y+1)),tuple(T(x,y+1))]
        dr.polygon(q,outline=(0,255,255))
im.crop((150,60,1100,620)).save(out.replace('.png','-grille.png'))
