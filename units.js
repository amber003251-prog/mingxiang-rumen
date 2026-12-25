// 入门七步：一次一件事，先动手，再答一道小题。st 是每一步自己的状态，U.c 是当前盘
const uB=(k,v,on,t,cl='')=>`<button data-u="${k}" data-v="${v}" aria-pressed="${on}" class="${cl}">${t}</button>`;
const uChart=(sex,y,m,d,h)=>cast({sex,y,m,d,h,mi:0,zone:'Asia/Shanghai',lon:116.4,zi:'23'});
const wxRing=(a,b)=>{const P=[...WX].map((w,i)=>{const t=(-90+72*i)*Math.PI/180;return[170+112*Math.cos(t),150+112*Math.sin(t)]}),I={木:'🌳',火:'🔥',土:'⛰️',金:'⛏️',水:'💧'};
 const ln=(i,j,k)=>{const[x,y]=P[i],[u,v]=P[j],L=Math.hypot(u-x,v-y),p=(u-x)/L,q=(v-y)/L,on=(WX[i]===a&&WX[j]===b);return `<line x1="${x+p*36}" y1="${y+q*36}" x2="${u-p*42}" y2="${v-q*42}" stroke="var(--${k?'rt':'木'})" stroke-width="${on?5:1.4}" opacity="${on?1:.32}" ${k?'stroke-dasharray="7 6"':''} marker-end="url(#ua${k})"/>`};
 return `<svg class="sc" viewBox="0 0 340 296" role="group" aria-label="五行图"><defs>${[0,1].map(k=>`<marker id="ua${k}" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--${k?'rt':'木'})"/></marker>`).join('')}</defs>${P.map((_,i)=>ln(i,(i+1)%5,0)+ln(i,(i+2)%5,1)).join('')}${P.map(([x,y],i)=>`<g role="button" tabindex="0" aria-label="${WX[i]}" data-u="wx" data-v="${WX[i]}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="33" fill="var(--${WX[i]})" stroke="var(--yel)" stroke-width="${WX[i]===a||WX[i]===b?6:0}"/><text x="${x}" y="${y+10}" text-anchor="middle" class="han" font-size="29" fill="var(--bg)">${WX[i]}</text></g>`).join('')}</svg>`};
const WHY5={木火:'木头烧起来，火就旺。',火土:'火烧完剩下灰，灰变成土。',土金:'金属矿藏在土里。',金水:'金属遇冷，表面凝出水珠。',水木:'水浇树，树长大。',木土:'树根扎进土里，把土撑开。',土水:'土堆成堤，把水挡住。',水火:'水泼上去，火就灭。',火金:'火一烧，金属就软。',金木:'斧头能砍树。'};
const EX3=[['春天的大树',()=>uChart('女',1974,3,14,20)],['秋天的太阳',()=>uChart('女',1973,8,28,16)],['夏天的刀剑',()=>uChart('男',1970,6,29,10)]];
const UNITS=[
{t:'八个字，就是一个时间',s:{h:9},
 pic:st=>{const h=+st.h,x=uChart('女',2000,1,1,h);return `${strip(x,['30','31',...(h===23?['20','21']:[])])}<label class="ur">2000 年 1 月 1 日 <b>${h} 点</b><input type="range" min="0" max="23" value="${h}" data-u="h" aria-label="几点出生"></label>`},
 b:['古人不写“几点几分”，用两个字记年，两个字记月，两个字记日，两个字记时。加起来八个字。','拖一拖时间，看看哪两个字在变。每两个小时换一次。'],
 more:'<p>上面一排的字有十个，下面一排的字有十二个，叫天干和地支。八字换年是在立春那天，换月也看节气，不看农历初一。</p>',
 ask:['八字其实记的是什么？',['出生的时间','一个人的好坏','名字的笔画'],0,'它就是出生的年、月、日、时，换一种写法。']},
{t:'十个字，十样东西',s:{g:'甲'},
 pic:st=>`<div class="tg10">${[...GAN].map(g=>uB('g',g,st.g===g,thing(g)+`<b class="han" style="color:var(--${ganWx(g)})">${g}</b><small>${STEM[g].n}</small>`)).join('')}</div><div class="uo" aria-live="polite"><b>${st.g}是${STEM[st.g].n}。</b>${STEM[st.g].s}</div>`,
 b:['第三列上面的那个字代表您自己，只会是这十个字里的一个。','每个字，古人都拿一样东西来打比方。点一点，看看都像什么。'],
 more:'<p>两个两个一组，依次是木、火、土、金、水。前一个大而硬，后一个小而柔，这就是阴阳。</p>',mine:c=>`代表您的字是“${c.day}”，${STEM[c.day].n}。`,
 ask:['图里的“您”，是哪一个字决定的？',['第三列上面的字','第一列下面的字','随便哪个都行'],0,'第三列是出生的日子，上面那个字代表自己，叫日主。']},
{t:'五样东西怎么相处',s:{a:'木',b:'火'},
 pic:st=>{const i=rel(st.a,st.b),w=i===0?'':WHY5[i<3?st.a+st.b:st.b+st.a];return `${wxRing(...(i===3||i===4?[st.b,st.a]:[st.a,st.b]))}<div class="uo" aria-live="polite"><b>${i===0?`两个都是${st.a}，是同类。`:i===1||i===4?`${i===1?st.a+'帮'+st.b:st.b+'帮'+st.a}。`:`${i===2?st.a+'管'+st.b:st.b+'管'+st.a}。`}</b>${w}</div>`},
 b:['先点一个，再点一个，看它们是帮还是管。','绿线是帮，书里叫相生。红线是管，书里叫相克。'],more:'<p>帮不一定好，管也不一定坏。水太少，树会渴；水太多，树会淹。火太旺的时候，有水来管一管反而舒服。</p>',
 ask:['水和火碰在一起，会怎样？',['水管住火','水帮火','没有关系'],0,'水能灭火，所以是水管火，也就是水克火。']},
{t:'季节给谁力量',s:{g:'丙',z:'午'},
 pic:st=>{const i=rel(ganWx(st.g),zhiWx(st.z));return `<div class="uw">${scene(st.g,st.z,'巳',null,{tag:STEM[st.g].n})}</div><div class="chips">${[['卯','春'],['午','夏'],['酉','秋'],['子','冬']].map(([z,t])=>uB('z',z,st.z===z,t)).join('')}</div><div class="chips">${['甲','丙','戊','庚','壬'].map(g=>uB('g',g,st.g===g,STEM[g].n)).join('')}</div><div class="uo" aria-live="polite"><b>${{卯:'春天',午:'夏天',酉:'秋天',子:'冬天'}[st.z]}的${STEM[st.g].n}：${SEAPOW[i][0]}。</b>${SEASAY[ganWx(st.g)][SEA(st.z)]}</div>`},
 b:['同样是太阳，夏天和冬天不一样。出生的月份给每样东西的力量不同。','换换季节，看看谁有力，谁吃力。'],more:'<p>春天木最旺，夏天火最旺，秋天金最旺，冬天水最旺。每一季的最后一个月，土最旺。</p><p>月份在八个字里分量最重，叫月令。</p>',mine:c=>`您是${seaName(c.p[1][1])}的${STEM[c.day].n}，${SEAPOW[rel(ganWx(c.day),zhiWx(c.p[1][1]))][0]}。`,
 ask:['哪个季节的树最有劲？',['春天','秋天','冬天'],0,'春天草木生长，木正当季。']},
{t:'身边的五种角色',s:{r:4,g:''},
 pic:(st,c)=>{const g=st.g||c.day,me=ganWx(g),r=+st.r,w=WX[mod(WX.indexOf(me)+r,5)],pos=[[60,60],[270,60],[285,190],[165,262],[45,190]],ic=i=>WX[mod(WX.indexOf(me)+i,5)];
 return `<svg class="sc" viewBox="0 0 330 300" role="group" aria-label="五种角色">${pos.map(([x,y],i)=>`<line x1="165" y1="140" x2="${x}" y2="${y}" stroke="var(--${ic(i)})" stroke-width="${i===r?5:2}" opacity="${i===r?1:.4}"/>`).join('')}<circle cx="165" cy="140" r="42" fill="var(--yel)"/><text x="165" y="136" text-anchor="middle" font-size="15" font-weight="700" fill="#231513">您</text><text x="165" y="157" text-anchor="middle" font-size="16" font-weight="700" fill="#231513">${STEM[g].n}</text>${pos.map(([x,y],i)=>`<g role="button" tabindex="0" aria-label="${ROLE[i].n}" data-u="r" data-v="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="36" fill="var(--${ic(i)})" stroke="var(--yel)" stroke-width="${i===r?6:0}"/><text x="${x}" y="${y-1}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--bg)">${ROLE[i].n}</text><text x="${x}" y="${y+18}" text-anchor="middle" font-size="14" fill="var(--bg)">${ic(i)}</text></g>`).join('')}</svg><div class="uo" aria-live="polite"><b>${ROLE[r].n}：${ROLE[r].w}字。</b>${w}${['和您同类','从您这里生出来','被您管住','来管住您','来帮您'][r]}，代表${ROLE[r].like}。书里叫${ROLE[r].o}。</div>`},
 b:['别的字和您比一比：谁帮您，谁管您，谁和您同类。一共就五种角色。','点一点，看看每种角色代表什么。'],more:`<p>书里把每种角色再分成两个，一共十个名字，叫十神。</p>${ROLE.map((r,i)=>`<p><b>${r.n}</b>：${TEN[i].join('、')}。</p>`).join('')}`,mine:c=>{const k=[...power(c).role].sort((a,b)=>b.s-a.s);return `您身边最多的是${ROLE[k[0].i].n}，最少的是${ROLE[k[4].i].n}。`},
 ask:['“靠山”是哪种字？',['来帮您、养您的','来管着您的','和您抢东西的'],0,'生养自己的就是靠山，比如老师、长辈和学习。书里叫印。']},
{t:'自己撑得住，还是要人帮',s:{k:0,a:1,b:1,c:1},
 pic:st=>{const n=+st.a+ +st.b+ +st.c,h=[.15,.38,.62,.85][n];return `${scale(h).replace(/约.成/g,'')}<div class="ut">${[['a','季节帮忙'],['b','脚下有根'],['c','身边有帮手']].map(([k,t])=>uB(k,st[k]==1?0:1,st[k]==1,(st[k]==1?'✓ ':'✗ ')+t)).join('')}</div><div class="uo" aria-live="polite"><b>${['更需要帮手，书里叫偏弱。','偏弱，不过不算太弱。','有得有失，要仔细看。','底气足，书里叫偏强。'][n]}</b>${n>2?'力气多，要找事做。':n>1?'这时常常说不准，各派看法会不同。':'要先找人帮、先补给。'}</div>`},
 b:['看三件事：季节帮不帮忙，脚下有没有同类当根，身边有没有帮手。','点下面的按钮，看天平往哪边倒。'],more:'<p>三件事在书里叫得令、得地、得势。强不等于好，弱不等于差，只决定要找什么来配。</p><p>真实的盘还要看每个字分量多少，本工具会一起算。</p>',mine:c=>`您的盘：${VTXT[strength(c).v][0]}。`,
 ask:['“偏弱”的意思是？',['需要更多支持','命不好','身体不好'],0,'它只说明帮忙的字少，和命好命坏、身体都没有关系。']},
{t:'连起来，自己讲一张盘',s:{k:0,o:0},
 pic:st=>{const[t,f]=EX3[+st.k],x=f(),k=readCards(x,{luck:false,tag:'主角',pro:'这个人'}),S1=[0,1,2,3].map(i=>k[i]).concat(k.find(y=>/平衡/.test(y.t))),n=+st.o;
 return `<div class="chips">${EX3.map(([n2],i)=>uB('k',i,+st.k===i,n2)).join('')}</div>${strip(x,n?S1[n-1].hl:[])}<div class="uw">${scene(x.day,x.p[1][1],x.p[3][1],power(x).sh,{tag:'主角'})}</div><ol class="us">${S1.slice(0,n).map(y=>`<li><b>${y.say}</b>${y.b[0]}</li>`).join('')}</ol>${n<5?uB('o',n+1,false,['先看：主角是什么','再看：什么季节','再看：周围有谁','再看：撑不撑得住','最后：需要什么'][n],'go'):uB('o',0,false,'盖住，自己讲一遍')}`},
 b:['挑一张盘。先在心里答，再点按钮看答案。','五句话连起来，就是一段完整的解读。'],more:'<p>会讲别人的盘，才算真的懂了。接下来可以去“名人”那里，看看讲出来的话和真实的人生像不像。</p>',
 ask:['看一张盘，第一步看什么？',['主角是什么东西','今年运气如何','缺哪个五行'],0,'先认出主角，再看季节和周围，最后才谈需要什么。']}];
// 每一步对应练习里的哪类题
const UQ=[null,'看图','五行','季节','角色',null,null];
