import numpy as np, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
B,O,G,R='#1f4e9c','#d9822b','#2e8b57','#7a1f1f'
P=lambda d: np.array([np.cos(np.radians(d)),np.sin(np.radians(d))])
def ang(V,A,C):
    u,v=A-V,C-V; return np.degrees(np.arccos(u@v/np.linalg.norm(u)/np.linalg.norm(v)))
def circ(ax,centre=True):
    ax.add_patch(plt.Circle((0,0),1,fill=False,color=B,lw=2))
    if centre: ax.plot(0,0,'o',color='k'); ax.text(0.05,-0.13,'O',fontsize=14,weight='bold')
def lab(ax,p,t,k=1.13): ax.text(*(p*k),t,fontsize=15,weight='bold',ha='center',va='center')
def seg(ax,a,b,c=B,ls='-',lw=2): ax.plot([a[0],b[0]],[a[1],b[1]],ls,color=c,lw=lw)
def fin(ax,t,fn):
    ax.set_aspect('equal'); ax.axis('off'); ax.set_xlim(-1.35,1.35); ax.set_ylim(-1.55,1.45)
    ax.set_title(t,fontsize=14,weight='bold',color=R,pad=14); plt.savefig(fn,dpi=150,bbox_inches='tight'); plt.close()
# 1 centre angle
A,Bp,C=P(220),P(320),P(100); Oc=np.zeros(2)
fig,ax=plt.subplots(figsize=(5,5)); circ(ax)
for a,b in ((A,C),(Bp,C)): seg(ax,a,b)
for a in (A,Bp): seg(ax,Oc,a,O)
lab(ax,A,'A');lab(ax,Bp,'B');lab(ax,C,'C')
ax.text(0,-1.27,f'∠AOB = {ang(Oc,A,Bp):.0f}°',fontsize=12,color=O,weight='bold',ha='center')
ax.text(0,-1.45,f'∠ACB = {ang(C,A,Bp):.0f}°',fontsize=12,color=B,weight='bold',ha='center')
fin(ax,'Angle at centre = 2 × angle at the circle','centre_angle.png')
# 2 same segment
A,Bp=P(200),P(340); C1,C2,C3=P(60),P(110),P(150)
fig,ax=plt.subplots(figsize=(5,5)); circ(ax,False); seg(ax,A,Bp,'k')
for c,col in ((C1,B),(C2,G),(C3,O)):
    seg(ax,A,c,col);seg(ax,Bp,c,col)
lab(ax,A,'A');lab(ax,Bp,'B');lab(ax,C1,'P');lab(ax,C2,'Q');lab(ax,C3,'R')
ax.text(0,-1.3,'   '.join(f'{n} = {ang(c,A,Bp):.0f}°' for n,c in (('∠APB',C1),('∠AQB',C2),('∠ARB',C3))),fontsize=10.5,ha='center',weight='bold')
fin(ax,'Angles in the same segment are equal','same_segment.png')
# 3 semicircle
A,Bp,C=P(180),P(0),P(65)
fig,ax=plt.subplots(figsize=(5,5)); circ(ax); seg(ax,A,Bp,'k'); seg(ax,A,C); seg(ax,Bp,C)
lab(ax,A,'A');lab(ax,Bp,'B');lab(ax,C,'C')
ax.text(C[0]*0.7,C[1]*0.62,f'{ang(C,A,Bp):.0f}°',fontsize=13,color=R,weight='bold')
fin(ax,'Angle in a semicircle = 90°','semicircle.png')
# 4 cyclic quadrilateral
Pp,Q,Rr,S=P(205),P(290),P(10),P(125)
fig,ax=plt.subplots(figsize=(5.4,5)); circ(ax,False)
X=[Pp,Q,Rr,S,Pp]
for i in range(4): seg(ax,X[i],X[i+1])
for p,t in ((Pp,'P'),(Q,'Q'),(Rr,'R'),(S,'S')): lab(ax,p,t)
E=S+(S-Pp)*0.25; seg(ax,S,E,O,'--')
ax.text(E[0]+0.06,E[1],'E',fontsize=13,weight='bold',color=O)
aP,aQ,aR,aS=ang(Pp,S,Q),ang(Q,Pp,Rr),ang(Rr,Q,S),ang(S,Rr,Pp)
ax.text(0,0.05,f'∠P + ∠R = {aP:.0f}° + {aR:.0f}° = {aP+aR:.0f}°\n∠Q + ∠S = {aQ:.0f}° + {aS:.0f}° = {aQ+aS:.0f}°\nexterior ∠RSE = {180-aS:.0f}° = ∠Q',fontsize=10.5,ha='center',va='center',weight='bold')
fin(ax,'Cyclic quadrilateral: opposite angles add to 180°','cyclic.png')
print('ok')
