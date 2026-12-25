// 入门七节：每节一个概念、一道练习。st 是每一步自己的状态，U.c 是当前盘
const uB=(k,v,on,t,cl='')=>`<button data-u="${k}" data-v="${v}" aria-pressed="${on}" class="${cl}">${t}</button>`;
const uChart=(sex,y,m,d,h)=>cast({sex,y,m,d,h,mi:0,zone:'Asia/Shanghai',lon:116.4,zi:'23'});
const wxRing=(a,b)=>{const P=[...WX].map((w,i)=>{const t=(-90+72*i)*Math.PI/180;return[170+112*Math.cos(t),150+112*Math.sin(t)]}),I={};
 const ln=(i,j,k)=>{const[x,y]=P[i],[u,v]=P[j],L=Math.hypot(u-x,v-y),p=(u-x)/L,q=(v-y)/L,on=(WX[i]===a&&WX[j]===b);return `<line x1="${x+p*36}" y1="${y+q*36}" x2="${u-p*42}" y2="${v-q*42}" stroke="var(--${k?'rt':'木'})" stroke-width="${on?5:1.4}" opacity="${on?1:.32}" ${k?'stroke-dasharray="7 6"':''} marker-end="url(#ua${k})"/>`};
 return `<svg class="sc" viewBox="0 0 340 296" role="group" aria-label="五行图"><defs>${[0,1].map(k=>`<marker id="ua${k}" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--${k?'rt':'木'})"/></marker>`).join('')}</defs>${P.map((_,i)=>ln(i,(i+1)%5,0)+ln(i,(i+2)%5,1)).join('')}${P.map(([x,y],i)=>`<g role="button" tabindex="0" aria-label="${WX[i]}" data-u="wx" data-v="${WX[i]}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="33" fill="var(--${WX[i]})" stroke="var(--yel)" stroke-width="${WX[i]===a||WX[i]===b?6:0}"/><text x="${x}" y="${y+10}" text-anchor="middle" class="han" font-size="29" fill="var(--bg)">${WX[i]}</text></g>`).join('')}</svg>`};
const WHY5={木火:'木可燃烧而生火。',火土:'火燃尽成灰，归于土。',土金:'金属矿藏出于土中。',金水:'传统解释为金属表面凝结水珠，或金属熔化如水。',水木:'水滋养草木。',木土:'草木之根深入并疏松土壤。',土水:'土可筑堤，阻挡水流。',水火:'水可灭火。',火金:'火可熔金。',金木:'金属工具可砍伐树木。'};
const EX3=[['卯月甲木',()=>uChart('女',1974,3,14,20)],['申月丙火',()=>uChart('女',1973,8,28,16)],['午月庚金',()=>uChart('男',1970,6,29,10)]];
const UNITS=[
{t:'四柱与八字',s:{h:9},
 pic:st=>{const h=+st.h,x=uChart('女',2000,1,1,h);return `${strip(x,['30','31',...(h===23?['20','21']:[])])}<label class="ur">2000 年 1 月 1 日 <b>${h} 时</b><input type="range" min="0" max="23" value="${h}" data-u="h" aria-label="出生时刻"></label>`},
 b:['四柱是用干支记录的出生年、月、日、时。每柱一个天干、一个地支，共八个字，因此又称八字。','调整时刻，可以观察时柱的变化。每两小时为一个时辰。'],
 more:'<p>天干有十个，地支有十二个。年柱以立春为界，月柱以节气为界，均不以农历初一为界。</p>',
 ask:['八字记录的是什么？',['出生的年、月、日、时','命运的好坏','姓名的笔画'],0,'八字是用干支记录的出生时间。']},
{t:'十天干与日主',s:{g:'甲'},
 pic:st=>`<div class="tg10">${[...GAN].map(g=>uB('g',g,st.g===g,thing(g)+`<b class="han" style="color:var(--${ganWx(g)})">${g}</b><small>${STEM[g].n}</small>`)).join('')}</div><div class="uo" aria-live="polite"><b>${STEM[st.g].n}（${yang(st.g)?'阳':'阴'}干）</b>${STEM[st.g].s}</div>`,
 b:['日柱的天干称为日主，代表命主本人，是分析的起点。','历代命书以自然物比拟十天干，称为取象。选择一个天干，可以查看它的取象。'],
 more:'<p>十天干每两个为一组，依次属木、火、土、金、水；前者为阳，后者为阴。</p><p>取象是帮助理解的比拟，不能单凭一个字断定性格。</p>',mine:c=>`日主为${STEM[c.day].n}。`,
 ask:['日主指哪一个字？',['日柱的天干','年柱的地支','任意一个天干'],0,'日柱的天干称为日主，也称日元。']},
{t:'五行的生克',s:{a:'木',b:'火'},
 pic:st=>{const i=rel(st.a,st.b),w=i===0?'':WHY5[i<3?st.a+st.b:st.b+st.a];return `${wxRing(...(i===3||i===4?[st.b,st.a]:[st.a,st.b]))}<div class="uo" aria-live="polite"><b>${relText(st.a,st.b)}。</b>${w}</div>`},
 b:['依次选择两个五行，可以查看它们之间的关系。','绿色实线表示相生，红色虚线表示相克。'],more:'<p>相生不一定有利，相克也不一定有害，取决于各方力量是否均衡。例如火过旺时，以水制约反而有利。</p>',
 ask:['水与火是什么关系？',['水克火','水生火','没有生克关系'],0,'水可灭火，因此水克火。']},
{t:'月令与旺相休囚死',s:{g:'丙',z:'午'},
 pic:st=>{const i=rel(ganWx(st.g),zhiWx(st.z));return `<div class="uw">${scene(st.g,st.z,'巳',null,{tag:STEM[st.g].n})}</div><div class="chips">${[['卯','春'],['午','夏'],['酉','秋'],['子','冬']].map(([z,t])=>uB('z',z,st.z===z,t)).join('')}</div><div class="chips">${['甲','丙','戊','庚','壬'].map(g=>uB('g',g,st.g===g,STEM[g].n)).join('')}</div><div class="uo" aria-live="polite"><b>${STEM[st.g].n}生于${st.z}月：${stateOf(ganWx(st.g),zhiWx(st.z))}。</b>${SEAPOW[i][1]}</div>`},
 b:['出生月份的地支称为月令。同一五行在不同季节的力量不同，由强到弱分为旺、相、休、囚、死五等。','选择季节和天干，可以比较力量的差别。'],more:'<p>春季木旺，夏季火旺，秋季金旺，冬季水旺；每季末月土旺。</p><p>“死”表示力量最弱，与生死无关。</p>',mine:c=>`日主${STEM[c.day].n}，生于${c.p[1][1]}月，处于“${stateOf(ganWx(c.day),zhiWx(c.p[1][1]))}”。`,
 ask:['木在哪个季节最旺？',['春季','秋季','冬季'],0,'春季木当令，因此木最旺。']},
{t:'十神的五个类别',s:{r:4,g:''},
 pic:(st,c)=>{const g=st.g||c.day,me=ganWx(g),r=+st.r,w=WX[mod(WX.indexOf(me)+r,5)],pos=[[60,60],[270,60],[285,190],[165,262],[45,190]],ic=i=>WX[mod(WX.indexOf(me)+i,5)];
 return `<svg class="sc" viewBox="0 0 330 300" role="group" aria-label="十神的五个类别">${pos.map(([x,y],i)=>`<line x1="165" y1="140" x2="${x}" y2="${y}" stroke="var(--${ic(i)})" stroke-width="${i===r?5:2}" opacity="${i===r?1:.4}"/>`).join('')}<circle cx="165" cy="140" r="42" fill="var(--yel)"/><text x="165" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="#231513">日主</text><text x="165" y="157" text-anchor="middle" font-size="16" font-weight="700" fill="#231513">${STEM[g].n}</text>${pos.map(([x,y],i)=>`<g role="button" tabindex="0" aria-label="${ROLE[i].n}" data-u="r" data-v="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="36" fill="var(--${ic(i)})" stroke="var(--yel)" stroke-width="${i===r?6:0}"/><text x="${x}" y="${y-1}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--bg)">${ROLE[i].n}</text><text x="${x}" y="${y+18}" text-anchor="middle" font-size="14" fill="var(--bg)">${ic(i)}</text></g>`).join('')}</svg><div class="uo" aria-live="polite"><b>${ROLE[r].n}：${ROLE[r].w}。</b>此处为${w}，传统上代表${ROLE[r].like}。包括${TEN[r].join('、')}。</div>`},
 b:['十神是其他干支与日主之间关系的名称。按生克关系分为五类，再按阴阳各分为二，共十种。','选择图中的一类，可以查看它的含义。'],more:ROLE.map((r,i)=>`<p><b>${r.n}</b>：${r.w}，包括${TEN[i].join('、')}。</p>`).join(''),mine:c=>{const k=[...power(c).role].sort((a,b)=>b.s-a.s);return `${ROLE[k[0].i].n}最多，${ROLE[k[4].i].n}最少。`},
 ask:['印星与日主是什么关系？',['生助日主','克制日主','与日主同类'],0,'生助日主的五行称为印星，包括正印和偏印。']},
{t:'日主的强弱',s:{k:0,a:1,b:1,c:1},
 pic:st=>{const n=+st.a+ +st.b+ +st.c,h=[.15,.38,.62,.85][n];return `${scale(h).replace(/约.成/g,'')}<div class="ut">${[['a','得令'],['b','得地'],['c','得势']].map(([k,t])=>uB(k,st[k]==1?0:1,st[k]==1,(st[k]==1?'✓ ':'✗ ')+t)).join('')}</div><div class="uo" aria-live="polite"><b>${['日主偏弱。','日主多为偏弱。','强弱难定。','日主偏强。'][n]}</b>${n>2?'宜取疏导或消耗之力。':n>1?'各派的判断可能不同，需要结合具体情况。':'宜取生扶之力。'}</div>`},
 b:['<b>得令：</b>月令与日主同类，或生助日主。<br><b>得地：</b>地支藏有同类天干，日主有根。<br><b>得势：</b>天干有两个以上生扶日主的字。','选择或取消三个条件，可以观察结论的变化。'],more:'<p>强弱只说明力量对比，不表示命运的好坏。</p><p>实际分析还要计算每个字的分量，本工具会一并计入。</p>',mine:c=>`${VTXT[strength(c).v][0]}。`,
 ask:['“日主偏弱”是什么意思？',['生扶日主的力量较少','命运不好','健康不佳'],0,'偏弱只说明生扶的力量较少，与命运好坏和健康无关。']},
{t:'完整分析一张命盘',s:{k:0,o:0},
 pic:st=>{const[t,f]=EX3[+st.k],x=f(),k=readCards(x,{luck:false}),S1=[0,1,2,3].map(i=>k[i]).concat(k.find(y=>y.t==='用神方向')),n=+st.o;
 return `<div class="chips">${EX3.map(([n2],i)=>uB('k',i,+st.k===i,n2)).join('')}</div>${strip(x,n?S1[n-1].hl:[])}<div class="uw">${scene(x.day,x.p[1][1],x.p[3][1],power(x).sh,{tag:'日主'})}</div><ol class="us">${S1.slice(0,n).map(y=>`<li><b>${y.say}</b>${y.b[0].replace(/<.?b>/g,'')}</li>`).join('')}</ol>${n<5?uB('o',n+1,false,['第一项：日主','第二项：月令','第三项：十神分布','第四项：日主强弱','第五项：用神方向'][n],'go'):uB('o',0,false,'隐藏答案，重新练习')}`},
 b:['选择一张命盘，先自行判断，再逐项核对。','五项结论依次连接，即为一段完整的分析。'],more:'<p>完成后，可以在“名人”中对照历史人物的命盘与生平。</p>',
 ask:['分析命盘应从哪一项开始？',['确定日主','推断流年','统计缺少的五行'],0,'先确定日主，再看月令、十神与强弱，最后讨论用神。']}];
// 每一节对应练习里的哪类题
const UQ=[null,'取象','五行','季节','十神类别',null,null];
