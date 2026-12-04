import numpy as np, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
B,O,G,R='#1f4e9c','#d9822b','#2e8b57','#7a1f1f'
U=lambda d: np.array([np.cos(np.radians(d)),np.sin(np.radians(d))])
L=lambda a,b: np.linalg.norm(a-b)
def ang(V,A,C):
    u,v=A-V,C-V; return np.degrees(np.arccos(u@v/np.linalg.norm(u)/np.linalg.norm(v)))
def circ(ax,c=True):
    ax.add_patch(plt.Circle((0,0),1,fill=False,color=B,lw=2))
    if c: ax.plot(0,0,'o',color='k'); ax.text(-0.12,-0.16,'O',fontsize=13,weight='bold')
def seg(ax,a,b,c=B,ls='-',lw=2): ax.plot([a[0],b[0]],[a[1],b[1]],ls,color=c,lw=lw)
def lab(ax,p,t,dx=0,dy=0): ax.text(p[0]+dx,p[1]+dy,t,fontsize=14,weight='bold',ha='center',va='center')
def fin(ax,t,fn,xl=(-1.4,2.8),yl=(-1.5,1.5)):
    ax.set_aspect('equal'); ax.axis('off'); ax.set_xlim(*xl); ax.set_ylim(*yl)
    ax.set_title(t,fontsize=14,weight='bold',color=R,pad=12); plt.savefig(fn,dpi=150,bbox_inches='tight'); plt.close()
# 1 two tangents from P
P=np.array([2.4,0.0]); d=np.linalg.norm(P); th=np.degrees(np.arccos(1/d)); T1,T2=U(th),U(-th)
fig,ax=plt.subplots(figsize=(6.4,4.4)); circ(ax)
seg(ax,P,T1); seg(ax,P,T2); seg(ax,np.zeros(2),T1,O); seg(ax,np.zeros(2),T2,O); seg(ax,np.zeros(2),P,'k','--',1.2)
lab(ax,P,'P',0.15); lab(ax,T1,'T',0,0.15); lab(ax,T2,"T′",0,-0.17)
ax.text(1.2,-1.38,f'PT = PT′ = {L(P,T1):.2f};  ∠OTP = {ang(T1,np.zeros(2),P):.0f}°',fontsize=11.5,weight='bold',ha='center')
fin(ax,'Tangent is perpendicular to radius;\ntwo tangents from P are equal','tangents.png')
# 2 chords inside
A,Bp,C,D=U(150),U(-20),U(60),U(-120)
def X(a,b,c,d):
    M=np.array([b-a,c-d]).T; t=np.linalg.solve(M,c-a); return a+t[0]*(b-a)
Pi=X(A,Bp,C,D)
fig,ax=plt.subplots(figsize=(5,4.6)); circ(ax,False); seg(ax,A,Bp); seg(ax,C,D,G)
for p,t in ((A,'A'),(Bp,'B'),(C,'C'),(D,'D')): lab(ax,p*1.13,t)
lab(ax,Pi,'P',0.05,0.16)
ax.text(0,-1.32,f'PA×PB = {L(Pi,A)*L(Pi,Bp):.3f}   PC×PD = {L(Pi,C)*L(Pi,D):.3f}',fontsize=11,weight='bold',ha='center')
fin(ax,'Chords meeting inside: PA×PB = PC×PD','chords_inside.png',(-1.4,1.4),(-1.45,1.35))
# 3 secant + tangent from P outside
P=np.array([2.3,-0.3]); A1,B1=None,None
v=np.array([-1,0.42]); v/=np.linalg.norm(v)  # secant direction
b=2*P@v; c=P@P-1; t1,t2=sorted(np.roots([1,b,c]).real); A1,B1=P+t1*v,P+t2*v
dd=np.linalg.norm(P); al=np.degrees(np.arctan2(P[1],P[0])); th=np.degrees(np.arccos(1/dd)); T=U(al+th)
fig,ax=plt.subplots(figsize=(6.4,4.4)); circ(ax); seg(ax,P,B1); seg(ax,P,T,O)
lab(ax,P,'P',0.15); lab(ax,A1,'A',0.05,0.17); lab(ax,B1,'B',-0.15,0.05); lab(ax,T,'T',0.05,0.17)
ax.text(1.0,-1.4,f'PA×PB = {L(P,A1)*L(P,B1):.3f}    PT² = {L(P,T)**2:.3f}',fontsize=11.5,weight='bold',ha='center')
fin(ax,'Secant and tangent: PA×PB = PT²','secant_tangent.png')
# 4 alternate segment
Pp=U(-90); Q=U(25); Rr=U(140)
fig,ax=plt.subplots(figsize=(5.4,4.8)); circ(ax,False)
seg(ax,np.array([-1.5,-1]),np.array([1.5,-1]),O); seg(ax,Pp,Q); seg(ax,Pp,Rr,G); seg(ax,Rr,Q,G)
lab(ax,Pp,'P',0,-0.15); lab(ax,Q*1.13,'Q'); lab(ax,Rr*1.13,'R'); lab(ax,np.array([1.45,-1.12]),'Y'); lab(ax,np.array([-1.45,-1.12]),'X')
Y=np.array([1.5,-1.])
ax.text(0,-1.42,f'∠QPY = {ang(Pp,Q,Y):.0f}°   ∠PRQ = {ang(Rr,Pp,Q):.0f}°',fontsize=12,weight='bold',ha='center')
fin(ax,'Alternate segment theorem','alternate.png',(-1.6,1.6),(-1.55,1.3))
