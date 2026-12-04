import numpy as np, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
from matplotlib.patches import Arc
B,O,G,R='#1f4e9c','#d9822b','#2e8b57','#7a1f1f'
def seg(ax,a,b,c=B,ls='-',lw=2): ax.plot([a[0],b[0]],[a[1],b[1]],ls,color=c,lw=lw)
def lab(ax,p,t,dx=0,dy=0,c='k',fs=12): ax.text(p[0]+dx,p[1]+dy,t,fontsize=fs,weight='bold',ha='center',va='center',color=c)
def fin(ax,t,fn):
    ax.set_aspect('equal'); ax.axis('off'); ax.set_title(t,fontsize=13,weight='bold',color=R,pad=22); plt.savefig(fn,dpi=150,bbox_inches='tight'); plt.close()
# 1 divide PQ=8 in 3:5
P=np.array([0,0.]);Q=np.array([8,0.]); u=np.array([np.cos(np.radians(-30)),np.sin(np.radians(-30))])
pts=[P+u*0.9*k for k in range(1,9)]
fig,ax=plt.subplots(figsize=(7.5,4.2)); seg(ax,P,Q); seg(ax,P,pts[-1]+u*0.5,'grey','-',1.2)
for i,p in enumerate(pts): ax.plot(*p,'o',color=O,ms=4); lab(ax,p,f'C{i+1}',-0.05,-0.32,O,9)
seg(ax,pts[-1],Q,G); Rr=P+(Q-P)*3/8; seg(ax,pts[2],Rr,G,'--')
lab(ax,P,'P',-0.25,0.15); lab(ax,Q,'Q',0.25,0.15); lab(ax,Rr,'R',0,0.3,R)
ax.text(4,-4.4,'PR : RQ = 3 : 5   (PR = 3 cm, RQ = 5 cm)',fontsize=12,ha='center',weight='bold')
fin(ax,'Dividing PQ = 8 cm in the ratio 3 : 5 (C3R ∥ C8Q)','divide.png')
# 2 perimeter 9.5, base angles 60,45 (Construction 6)
X=np.array([0,0.]);Y=np.array([9.5,0.])
a1,a2=np.radians(30),np.radians(22.5)
# A = intersection of rays from X at 30 deg and Y at 180-22.5
t=9.5*np.sin(a2)/np.sin(np.pi-a1-a2); A=X+t*np.array([np.cos(a1),np.sin(a1)])
Bp=np.array([ (A@A)/(2*A[0]),0]); Cx=(A@A-90.25)/(2*A[0]-19); Cp=np.array([Cx,0])
fig,ax=plt.subplots(figsize=(8,3.8)); seg(ax,X,Y,'grey'); seg(ax,X,A,O,'--',1.4); seg(ax,Y,A,O,'--',1.4)
seg(ax,A,Bp); seg(ax,A,Cp); seg(ax,Bp,Cp,B,'-',3)
for p,tx,dy in ((X,'X',-0.3),(Y,'Y',-0.3),(A,'A',0.3),(Bp,'B',-0.3),(Cp,'C',-0.3)): lab(ax,p,tx,0,dy)
import math
ax.text(4.75,-0.95,f'BC = {np.linalg.norm(Cp-Bp):.2f}, AB = {np.linalg.norm(A-Bp):.2f}, AC = {np.linalg.norm(A-Cp):.2f}  (sum 9.5 cm)',fontsize=11,ha='center',weight='bold')
fin(ax,'Perimeter 9.5 cm, base angles 60° and 45°','perimeter.png')
# 3 similar triangle 3/5
Bv=np.array([0,0.]);Cv=np.array([6,0.]);Av=np.array([2,4.])
fig,ax=plt.subplots(figsize=(6.6,5)); 
for a,b in ((Av,Bv),(Bv,Cv),(Cv,Av)): seg(ax,a,b)
w=np.array([np.cos(np.radians(-25)),np.sin(np.radians(-25))]); bs=[Bv+w*1.1*k for k in range(1,6)]
seg(ax,Bv,bs[-1]+w*0.4,'grey','-',1.2)
for i,p in enumerate(bs): ax.plot(*p,'o',color=O,ms=4); lab(ax,p,f'B{i+1}',0,-0.33,O,9)
seg(ax,bs[-1],Cv,G); C2=Cv*3/5; seg(ax,bs[2],C2,G,'--'); A2=Av*3/5; seg(ax,C2,A2,R,'-',2.4); seg(ax,Bv,A2,R,'-',2.4)
for p,tx,d in ((Av,'A',(0,0.3)),(Bv,'B',(-0.3,0)),(Cv,'C',(0.3,0)),(A2,"A′",(-0.35,0.1)),(C2,"C′",(0,0.3))): lab(ax,p,tx,*d)
fin(ax,'Similar triangle with scale factor 3/5 (A′C′ ∥ AC)','similar.png')
# 4 tangents from A outside
Oc=np.zeros(2); r=2; A=np.array([6,0.]); M=A/2
d=np.linalg.norm(A); al=np.arccos(r/d); P1=r*np.array([np.cos(al),np.sin(al)]); P2=r*np.array([np.cos(al),-np.sin(al)])
fig,ax=plt.subplots(figsize=(7,4.6)); ax.add_patch(plt.Circle(Oc,r,fill=False,color=B,lw=2)); ax.add_patch(plt.Circle(M,d/2,fill=False,color=O,lw=1.4,ls='--'))
seg(ax,Oc,A,'grey','-',1.2); seg(ax,A,P1,G); seg(ax,A,P2,G); seg(ax,Oc,P1,'k',':',1.2); seg(ax,Oc,P2,'k',':',1.2)
for p,t,dd in ((Oc,'O',(-0.25,-0.25)),(A,'A',(0.3,0)),(M,'R',(0,-0.3)),(P1,'P',(0,0.32)),(P2,'Q',(0,-0.32))): lab(ax,p,t,*dd)
ax.plot(*M,'o',color=O)
ax.text(3,-3.4,f'AP = AQ = {np.linalg.norm(A-P1):.2f} (= √(OA² − r²))',fontsize=11.5,ha='center',weight='bold')
fin(ax,'Tangents from A: circle on OA as diameter cuts at P, Q','tangents.png')
print('ok', np.linalg.norm(Cp-Bp)+np.linalg.norm(A-Bp)+np.linalg.norm(A-Cp))
