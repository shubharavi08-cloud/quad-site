import numpy as np, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
B,O,G,R='#1f4e9c','#d9822b','#2e8b57','#7a1f1f'
fig,axs=plt.subplots(1,2,figsize=(10,4.4))
ax=axs[0]; s=np.sqrt(2); X=[0,s,s,0]; Y=[0,0,s,0]  # 45 triangle with legs 1? use legs 1
ax.plot([0,1,1,0],[0,0,1,0],color=B,lw=2.2); ax.text(0.5,-0.12,'1',ha='center',fontsize=13); ax.text(1.06,0.5,'1',fontsize=13); ax.text(0.38,0.55,'√2',fontsize=13,color=R)
ax.text(0.14,0.04,'45°',fontsize=12,color=O,weight='bold'); ax.text(0.82,0.83,'45°',fontsize=12,color=O,weight='bold')
ax.set_title('Half a square: 45°',fontsize=13,weight='bold',color=R); ax.set_aspect('equal'); ax.axis('off'); ax.set_xlim(-0.2,1.3); ax.set_ylim(-0.3,1.2)
ax=axs[1]; h=np.sqrt(3)
ax.plot([0,2,1,0],[0,0,h,0],color=B,lw=2.2); ax.plot([1,1],[0,h],'--',color=G,lw=1.8)
ax.text(0.5,-0.15,'1',ha='center',fontsize=13); ax.text(1.5,-0.15,'1',ha='center',fontsize=13); ax.text(0.3,0.95,'2',fontsize=13); ax.text(1.05,0.75,'√3',fontsize=13,color=G)
ax.text(0.2,0.06,'60°',fontsize=12,color=O,weight='bold'); ax.text(0.86,1.35,'30°',fontsize=12,color=O,weight='bold')
ax.set_title('Half an equilateral triangle: 30° and 60°',fontsize=13,weight='bold',color=R); ax.set_aspect('equal'); ax.axis('off'); ax.set_xlim(-0.2,2.2); ax.set_ylim(-0.35,1.95)
plt.savefig('special.png',dpi=150,bbox_inches='tight'); plt.close()
# elevation & depression
fig,ax=plt.subplots(figsize=(7.2,4.2)); H=3; Dd=5
ax.plot([0,0],[0,H],color='#6b4f2a',lw=8); ax.plot([-0.5,Dd+0.8],[0,0],color='k',lw=1.5)
ax.plot([Dd,0],[0,H],color=B,lw=2); ax.plot([0,Dd+0.5],[H,H],'--',color='grey',lw=1.2)
ax.plot(Dd,0,'o',color=O,ms=9); ax.text(Dd,-0.35,'Observer A',ha='center',fontsize=11)
ax.text(-0.1,H+0.2,'Top T',ha='center',fontsize=11); ax.text(-0.1,-0.35,'Foot F',ha='center',fontsize=11)
ax.text(1.7,0.1,'angle of elevation θ',fontsize=11,color=O,weight='bold')
ax.text(2.9,H-0.4,'angle of depression θ',fontsize=11,color=G,weight='bold')
ax.text(-0.75,H/2,'h',fontsize=14,weight='bold'); ax.text(Dd/2,-0.75,'d',fontsize=14,weight='bold',ha='center')
ax.text(0.5,0.9,'tan θ = h / d',fontsize=13,color=R,weight='bold')
ax.set_title('Elevation from below = depression from above (alternate angles)',fontsize=12.5,weight='bold',color=R,pad=22)
ax.set_aspect('equal'); ax.axis('off'); plt.savefig('heights.png',dpi=150,bbox_inches='tight'); plt.close()
