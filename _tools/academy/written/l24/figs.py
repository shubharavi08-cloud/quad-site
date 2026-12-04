import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
B,O,R='#1f4e9c','#d9822b','#7a1f1f'
# 1 bar chart: company expenditure (CYP 24.4 Q5)
heads=['Salary','Travel','Electricity\n& water','Rent','Others']; v=[200,100,50,125,150]
fig,ax=plt.subplots(figsize=(7,4.4)); ax.bar(heads,v,width=0.55,color=B)
for i,x in enumerate(v): ax.text(i,x+4,str(x),ha='center',fontsize=12,weight='bold')
ax.set_ylabel('Expenditure (₹ lakh)',fontsize=12); ax.set_title('Bar graph: equal-width bars, equal gaps',fontsize=14,weight='bold',color=R,pad=14)
ax.spines[['top','right']].set_visible(False); plt.savefig('bar.png',dpi=150,bbox_inches='tight'); plt.close()
# 2 histogram + frequency polygon: daily earnings (CYP 24.5 Q2,Q3)
edges=[150,200,250,300,350,400]; f=[4,8,5,6,3]
fig,ax=plt.subplots(figsize=(7,4.4))
ax.bar(edges[:-1],f,width=50,align='edge',color='#9ec5ff',edgecolor=B,lw=1.6)
mids=[125]+[e+25 for e in edges[:-1]]+[425]; ys=[0]+f+[0]
ax.plot(mids,ys,'-o',color=O,lw=2.4,ms=7)
for x,y in zip(mids[1:-1],f): ax.text(x,y+0.2,str(y),ha='center',fontsize=12,weight='bold')
ax.set_xticks(edges+[100,450]); ax.set_xlim(100,450); ax.set_ylim(0,9.5)
ax.set_xlabel('Daily earnings (₹)',fontsize=12); ax.set_ylabel('Number of workers',fontsize=12)
ax.set_title('Histogram (blue) and frequency polygon (orange)',fontsize=14,weight='bold',color=R,pad=14)
ax.spines[['top','right']].set_visible(False); plt.savefig('histogram.png',dpi=150,bbox_inches='tight'); plt.close()
# 3 frequency polygon alone (terminal Q12/13 data)
cm=[17.5,22.5,27.5,32.5,37.5,42.5,47.5,52.5]; fr=[0,8,10,9,12,6,5,0]
fig,ax=plt.subplots(figsize=(7,4)); ax.plot(cm,fr,'-o',color=O,lw=2.4,ms=7)
for x,y in zip(cm,fr): ax.text(x,y+0.4,f'({x}, {y})',ha='center',fontsize=9)
ax.set_xlabel('Time (minutes) — plotted at class marks',fontsize=12); ax.set_ylabel('Competitors',fontsize=12); ax.set_ylim(0,14)
ax.set_title('Frequency polygon without a histogram',fontsize=14,weight='bold',color=R,pad=14)
ax.spines[['top','right']].set_visible(False); plt.savefig('polygon.png',dpi=150,bbox_inches='tight'); plt.close()
