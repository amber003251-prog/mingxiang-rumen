// 塔罗模块。先载入 tarot-data.js，再载入本文件。对外只有 window.TAROT
window.TAROT=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const SUIT=[['权杖','w'],['圣杯','c'],['宝剑','s'],['星币','p']],RANK=['王牌','二','三','四','五','六','七','八','九','十','侍从','骑士','王后','国王'];
const THEME={m:'大方向的选择',w:'行动和干劲',c:'感情和关系',s:'想法和说话',p:'钱、工作这类实际的事'};
const CARDS=window.TAROT_DATA.map((r,i)=>{const [n,pic,kw,u,x,yes,no,fix,wu,wr,diff,en,eu,er]=r,g=i<22?'m':SUIT[Math.floor((i-22)/14)][1],k=i<22?i:(i-22)%14;
 return{i,g,k,n:n||SUIT[Math.floor((i-22)/14)][0]+RANK[k],pic,kw:kw.split('、'),u,x,yes,no,fix,wu,wr,diff,en,eu,er}});
const id=(g,k)=>g==='m'?k:22+'wcsp'.indexOf(g)*14+k-1; // 小牌 k 从 1 数
// ---- 图 ----
const face=(i,rev,cls='')=>{const c=CARDS[i],cols=c.g==='m'?6:7,rows=c.g==='m'?4:2,x=c.k%cols,y=Math.floor(c.k/cols);
 return `<span class="tr-card ${rev?'rev':''} ${cls}" role="img" aria-label="${c.n}${rev?'，倒放':''}" style="background-image:url(tarot-${c.g}.webp);background-size:${cols*100}% ${rows*100}%;background-position:${x/(cols-1)*100}% ${y/(rows-1)*100}%"></span>`};
const back=()=>'<span class="tr-card tr-back" aria-hidden="true"></span>';
const fig=(i,rev,t)=>`<figure class="tr-fig">${face(i,rev)}<figcaption>${t??CARDS[i].n+(rev?'（逆位）':'')}</figcaption></figure>`;
const shuf=a=>{a=[...a];const r=new Uint32Array(a.length);crypto.getRandomValues(r);for(let i=a.length-1;i>0;i--){const j=r[i]%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const coin=()=>crypto.getRandomValues(new Uint8Array(1))[0]&1;
// ---- 存档：坏数据一律当作没有 ----
const okCard=c=>c&&Number.isInteger(c.i)&&c.i>=0&&c.i<78;
function load(api){let s;try{s=api.get('tarot')}catch{}
 s=s&&typeof s==='object'&&!Array.isArray(s)?s:{};
 const good=d=>d&&typeof d==='object'&&Array.isArray(d.c)&&[1,3].includes(d.c.length)&&d.c.every(okCard)&&TOPIC[d.t];
 return{done:Array.isArray(s.done)?s.done.filter(Number.isInteger):[],rv:!!s.rv,n:s.n===1?1:3,t:TOPIC[s.t]?s.t:'做事',last:good(s.last)?s.last:null,log:Array.isArray(s.log)?s.log.filter(good).slice(0,30):[]}}
const save=(api,s)=>{try{api.set('tarot',{done:s.done,rv:s.rv,n:s.n,t:s.t,last:s.last,log:s.log})}catch{}};
// ---- 解读 ----
const TOPIC={做事:['这件事现在怎样，卡在哪里，我可以怎么做？','手上这件事，最近一次停下来是因为什么？'],关系:['我和这个人现在怎样，卡在哪里，我可以怎么做？','最近一次觉得别扭，是哪一天、为了哪句话？'],学习:['我学这个现在怎样，卡在哪里，我可以怎么做？','最近一次学不下去，是停在哪一页、哪一步？'],自己:['我最近的状态怎样，卡在哪里，我可以怎么做？','这一周里，哪一天最像这张牌说的样子？']};
const POS=['现状','卡点','可以怎么做'],PD=['现在是什么样子','什么让事情走不动','先从哪里动手'];
const nm=c=>`<b>${CARDS[c.i].n}${c.rev?'（逆位）':''}</b>`;
const state=c=>c.rev?CARDS[c.i].x:CARDS[c.i].u,todo=c=>c.rev?CARDS[c.i].fix:CARDS[c.i].yes;
function posText(c,p){const d=CARDS[c.i];
 if(p===0)return[`${state(c)}。`,c.rev?'逆位，读它不顺的一面':'正位，读它顺着的一面'];
 if(p===1)return[`${d.x}。`,c.rev?'放在“卡点”，读不顺的一面；又是逆位，这一点更明显':'放在“卡点”，再好的牌也读它不顺的一面'];
 return[`${todo(c)}。`,c.rev?'逆位，先把不顺的地方理一理，再往前':'放在“可以怎么做”，把牌意变成动作']}
function story(cs,t){
 if(cs.length===1)return `今天抽到${nm(cs[0])}，它说的是：${state(cs[0])}。这张牌落在${THEME[CARDS[cs[0].i].g]}上。${todo(cs[0])}。`;
 const[a,b,c]=cs,[A,B,C]=cs.map(x=>CARDS[x.i].g),big=[A,B,C].filter(g=>g==='m').length,rv=cs.filter(x=>x.rev).length;
 return `现状是${nm(a)}：${state(a)}。卡住的地方是${nm(b)}：${CARDS[b.i].x}。${A===B?`两张都落在${THEME[A]}上，事情和难处出在同一处。`:`事情表面上关系到${THEME[A]}，真正卡住的却是${THEME[B]}。`}第三张${nm(c)}放在“可以怎么做”，落到动作上就是：${todo(c)}。${B===C?`办法也在${THEME[B]}里找，不用绕到别处。`:`所以不必只盯着${THEME[B]}，先从${THEME[C]}入手。`}${big>1?`三张里有${big===3?'三':'两'}张大牌，传统上会看成牵涉方向的事，值得多想几天。`:big===0?'三张都是小牌，说的是日常里能调整的事。':''}${rv>1?'逆位有两张以上，先理顺，再加力。':''}`}
const yesno=(y,n)=>`<div class="tr-yn"><div><b>✓ 这样做</b><p>${y}。</p></div><div><b>✕ 先不做</b><p>${n}。</p></div></div>`;
const deep=c=>`<details class="tr-more"><summary>想深入一点</summary><p><b>韦特原书的正位：</b>${c.wu}。</p><p><b>韦特原书的逆位：</b>${c.wr}。</p>${c.diff?`<p><b>说法不同的地方：</b>${c.diff}</p>`:''}<p class="tr-k" lang="en">${esc(c.eu)}${c.er?'<br>Reversed: '+esc(c.er):''}</p><p class="tr-k">英文出自韦特《塔罗图解》（The Pictorial Key to the Tarot，1910）。上面的白话是现在通行的读法，两者不总是一样。</p></details>`;

// ---- 抽牌 ----
function draw(el,api){const S=load(api);let deck=null,picks=[],cur=0,noted=false;const G=()=>api.gloss?.(el);
 const setup=()=>{deck=null;el.innerHTML=`<div class="tr"><div class="tr-w"><h2>抽牌</h2><p>心里想一件事，抽出来，连成一段话。</p>${S.done.length?'':'<p><button data-ln="1">第一次来？先看八小步</button></p>'}
  <div class="tr-demo">${[id('p',8),id('c',4),id('w',3)].map((i,k)=>fig(i,0,POS[k])).join('')}</div>
  <h3>想问哪方面</h3><div class="tr-chips">${Object.keys(TOPIC).map(t=>`<button data-t="${t}" aria-pressed="${t===S.t}">${t}</button>`).join('')}</div>
  <p class="tr-ask">${S.n===3?TOPIC[S.t][0]:'今天在“'+S.t+'”上，我可以留意什么？'}</p>
  <h3>抽几张</h3><div class="tr-chips"><button data-n="1" aria-pressed="${S.n===1}">一张，当天提醒</button><button data-n="3" aria-pressed="${S.n===3}">三张，看一件事</button></div>
  <div class="tr-chips"><button data-rv="1" aria-pressed="${S.rv}">${S.rv?'✓ 会出现倒放的牌':'加上倒放的牌（熟了再开）'}</button></div>
  <button class="tr-go tr-big" data-go="1">洗牌</button>
  ${S.last?'<button class="tr-big" data-last="1">看上次抽的</button>':''}
  ${S.log.length?`<details class="tr-more"><summary>我记下的（${S.log.length}）</summary>${S.log.map((d,k)=>`<div class="tr-log"><div class="tr-mini">${d.c.map(c=>face(c.i,c.rev)).join('')}</div><div><p class="tr-k">${esc(d.d||'')}　${d.t}</p><p>${d.p?'打算：'+esc(d.p):'没有写打算'}</p><div class="tr-chips"><button data-lk="${k}" data-v="像" aria-pressed="${d.o==='像'}">后来像</button><button data-lk="${k}" data-v="不像" aria-pressed="${d.o==='不像'}">后来不像</button></div></div></div>`).join('')}</details>`:''}
  </div></div>`;G()};
 const pick=()=>{const left=S.n-picks.length;el.innerHTML=`<div class="tr"><div class="tr-w"><h2>${left===S.n?'凭感觉点':'再点'} ${left} 张</h2><p class="tr-ask">${S.n===3?TOPIC[S.t][0]:'今天可以留意什么？'}</p><div class="tr-fan">${deck.slice(0,12).map((c,k)=>{const o=picks.indexOf(k);return `<button data-pk="${k}" ${o>=0?'disabled':''} aria-label="第 ${k+1} 张${o>=0?'，已选':''}">${back()}${o>=0?`<i>${o+1}</i>`:''}</button>`}).join('')}</div><p class="tr-k">牌已经洗乱，点哪张都一样随机。</p></div></div>`};
 const show=()=>{const d=S.last,cs=d.c,one=cs.length===1,c=cs[cur],C=CARDS[c.i],end=cs[cs.length-1],E=CARDS[end.i],t=one?[`${state(c)}。`,c.rev?'逆位，读它不顺的一面':'正位，读它顺着的一面']:posText(c,cur);
  el.innerHTML=`<div class="tr"><div class="tr-w"><p class="tr-ask">${one?`今天在“${d.t}”上，我可以留意什么？`:TOPIC[d.t][0]}</p>
  <div class="tr-row ${one?'one':''}">${cs.map((x,k)=>`<button data-c="${k}" aria-pressed="${k===cur}">${face(x.i,x.rev)}<span><small>${one?'今天':POS[k]}</small>${CARDS[x.i].n}${x.rev?'<small>逆位</small>':''}</span></button>`).join('')}</div>
  <div class="tr-say"><h3>${one?'':POS[cur]+'：'}${C.n}</h3><p class="tr-kw">${C.kw.join('　')}</p><p>${C.pic}</p><p><b>${t[0]}</b></p><p class="tr-k">依据：${t[1]}。</p>${deep(C)}</div>
  <div class="tr-sum"><b>连成一段话</b><p>${story(cs,d.t)}</p></div>
  ${yesno(todo(end),E.no)}
  <p>对照一下：${TOPIC[d.t][1]}</p>
  ${noted?'<p class="tr-ok" role="status">记好了，在抽牌首页可以回头看。</p>':`<label class="tr-lab">我打算做的一件事<input id="tr-plan" maxlength="60" autocomplete="off" placeholder="比如：周三晚上给他打电话"></label><button data-note="1">记下来，过几天回头看</button>`}
  <div class="tr-nav"><button class="tr-go" data-again="1">重新抽</button></div>
  <p class="tr-k">牌是随机抽的，没有科学依据能预知将来。拿它换个角度想事情可以，健康、投资和法律上的事请另找懂行的人。</p></div></div>`;G()};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.t){S.t=d.t;save(api,S);setup();el.querySelector(`[data-t="${d.t}"]`).focus({preventScroll:true})}
  else if(d.n){S.n=+d.n;save(api,S);setup();el.querySelector(`[data-n="${d.n}"]`).focus({preventScroll:true})}
  else if(d.rv){S.rv=!S.rv;save(api,S);setup();el.querySelector('[data-rv]').focus({preventScroll:true})}
  else if(d.go){deck=shuf([...Array(78).keys()]).map(i=>({i,rev:S.rv&&!!coin()}));picks=[];pick();scrollTo(0,0)}
  else if(d.pk){picks.push(+d.pk);if(picks.length<S.n){pick();el.querySelector('[data-pk]:not(:disabled)').focus({preventScroll:true})}else{const n=new Date();S.last={t:S.t,c:picks.map(k=>deck[k]),d:`${n.getMonth()+1}月${n.getDate()}日`};save(api,S);cur=0;noted=false;show();scrollTo(0,0)}}
  else if(d.ln)location.hash='tarot-learn';
  else if(d.last){cur=0;noted=false;show();scrollTo(0,0)}
  else if(d.c){const v=el.querySelector('#tr-plan')?.value;cur=+d.c;show();const p=el.querySelector('#tr-plan');if(p&&v)p.value=v;el.querySelector(`[data-c="${cur}"]`).focus({preventScroll:true})}
  else if(d.note){S.log=[{...S.last,p:el.querySelector('#tr-plan').value.trim()},...S.log].slice(0,30);save(api,S);noted=true;show()}
  else if(d.lk){const x=S.log[+d.lk];x.o=x.o===d.v?'':d.v;save(api,S);setup();el.querySelector('details').open=true}
  else if(d.again){setup();scrollTo(0,0)}};
 setup()}

// ---- 入门八小步：每步一件事 ----
const three=(a,cap)=>`<div class="tr-three">${a.map((i,k)=>fig(i,0,cap?.[k])).join('')}</div>`;
const chips=(k,l,v)=>`<div class="tr-chips">${l.map(([a,t])=>`<button data-k="${k}" data-v="${a}" aria-pressed="${String(v)===String(a)}">${t}</button>`).join('')}</div>`;
const SPOT=[[55,14,'头抬着','只看天，没看路。这是“轻快”，也是“没留神”。'],[17,31,'小包袱','东西带得很少，说明轻装，也说明没多少准备。'],[88,33,'白花','手里拿着白玫瑰，常读作单纯的心意。'],[82,82,'小狗','在脚边跳，可以读成提醒，也可以读成陪伴。'],[45,92,'悬崖边','再走一步就没有路了。新的开始，总有点冒险。']];
const NUM=['起头','两样东西相对','有了结果的雏形','停稳','起冲突','缓过来','停下想一想','加速或离开','快到头，独自面对','满了，该换一轮'];
const STEPS=[
{t:'一副牌分两堆',s:{g:'m'},v:s=>chips('g',[['m','大牌 22 张'],['x','小牌 56 张']],s.g)+(s.g==='m'?three([0,10,21])+'<p>讲<b>大事</b>：开始、转变、完成。正式名字叫大阿卡那。</p>':three([id('w',2),id('c',2),id('p',2)])+'<p>讲<b>日常</b>：做事、感情、说话、过日子。正式名字叫小阿卡那。</p>'),
 q:['抽到三张都是小牌，多半在说什么？',['日常里能调整的事','一辈子的大转折','今天不该出门'],0,'小牌讲日常，调整一个做法就会有变化。'],
 m:'<p>塔罗在 15 世纪的意大利本来是一种纸牌游戏，拿来占卜的明确记录要到 18 世纪。</p><p>我们用的是 1909 年韦特请史密斯画的那一套，每张小牌都画了故事，最适合初学。更早的马赛牌，小牌大多只画几根杖、几只杯。</p>'},
{t:'先看图，再背意思',s:{p:0},v:s=>`<div class="tr-spot">${face(0)}${SPOT.map((p,k)=>`<button data-k="p" data-v="${k}" aria-pressed="${k===s.p}" aria-label="${p[2]}" style="left:${p[0]}%;top:${p[1]}%"><i>${k+1}</i></button>`).join('')}</div><p class="tr-tip"><b>${SPOT[s.p][2]}</b>　${SPOT[s.p][3]}</p><p>点图上的数字。五处连起来就是“愚者”：<b>轻快地开始一件没把握的事</b>。</p>`,
 q:['第一次看到一张陌生的牌，先做什么？',['说出图上的人在做什么','马上查好坏','再抽一张盖过去'],0,'先说画面：谁、在哪里、在做什么、表情怎样。意思多半就在画里。'],
 m:'<p>图上每样东西的意思，不是全都有出处。韦特写过悬崖、小狗、花和包袱，但没有逐个规定“代表什么”。上面的读法是现在常见的说法。</p>'},
{t:'四种花色，四个方面',s:{g:'w'},v:s=>chips('g',SUIT.map(x=>[x[1],x[0]]),s.g)+three([1,6,10].map(k=>id(s.g,k)))+`<p>${{w:'<b>权杖：行动。</b>木杖会发芽，像一股想动手的劲。',c:'<b>圣杯：感情。</b>杯子装水，像心里装的东西。',s:'<b>宝剑：想法和说话。</b>剑能切开，也会伤人。',p:'<b>星币：实际的事。</b>钱、工作、手艺、过日子。'}[s.g]}</p>`,
 q:['抽到两张宝剑，先往哪方面想？',['怎么想、怎么说','钱够不够','谁喜欢谁'],0,'宝剑讲想法和说话。先看是不是想太多，或者话没说清。'],
 m:'<p>四种花色常配四种元素：权杖配火，圣杯配水，宝剑配风，星币配土。这来自 19 世纪末的金色黎明会，多数人这样用，也有少数流派把权杖和宝剑对调。</p>'},
{t:'数字像一段路',s:{n:1,g:'c'},v:s=>chips('g',SUIT.map(x=>[x[1],x[0]]),s.g)+`<div class="tr-one">${fig(id(s.g,s.n),0)}</div><label class="tr-lab">从一走到十<input type="range" min="1" max="10" value="${s.n}" data-r="n"></label><p class="tr-tip"><b>${s.n}：${NUM[s.n-1]}</b>　${CARDS[id(s.g,s.n)].u}。</p>`,
 q:['五号牌常常在讲什么？',['起冲突','刚刚开始','圆满结束'],0,'四种花色的五号都不太平静。拖动上面的横条，换花色看看。'],
 m:'<p>“数字像一段路”是帮助记忆的现代讲法，韦特的占卜词没有这样统一。遇到对不上的牌，以画面为准。比如圣杯六是温暖的回忆，不必硬套。</p>'},
{t:'四种人物牌',s:{k:11,g:'w'},v:s=>chips('k',[[11,'侍从'],[12,'骑士'],[13,'王后'],[14,'国王']],s.k)+three(['w','c','s','p'].map(g=>id(g,+s.k)))+`<p>${{11:'<b>侍从：刚开始学。</b>好奇，还不熟。',12:'<b>骑士：正在冲。</b>有劲，有时过头。',13:'<b>王后：会照看。</b>把这方面养好。',14:'<b>国王：能拿主意。</b>把这方面管好。'}[s.k]}</p>`,
 q:['抽到“宝剑骑士”，可以怎么读？',['话说得又快又冲','慢慢攒钱','安静地照顾人'],0,'宝剑是说话和想法，骑士是正在冲，合起来就是又快又直。'],
 m:'<p>人物牌可以读成身边的某个人，也可以读成您自己的一种做法。韦特多半写成某个长相的人，现在更常读成做法。这里用后一种，和性别、年龄都没有关系。</p>'},
{t:'牌倒过来怎么读',s:{r:0},v:s=>chips('r',[[0,'正着'],[1,'倒过来']],s.r)+`<div class="tr-one">${fig(id('w',10),+s.r)}</div><p class="tr-tip"><b>${+s.r?'逆位：不顺的一面':'正位：顺着的一面'}</b>　${+s.r?CARDS[id('w',10)].x:CARDS[id('w',10)].u}。</p>`,
 q:['抽到逆位，最合适的反应是？',['看看哪里不顺，先理一理','赶紧重抽','当作一定会出事'],0,'逆位不是坏牌，只是提醒这股力气没走顺。'],
 m:'<p>逆位至少有三种读法：意思减弱、走向反面、力气往里收。也有人完全不用逆位。这个工具统一读成“不顺的一面”，刚学时可以先不开。</p><p>有些牌本来就难受，比如宝剑十，不少人把它的逆位读成“正在好转”。韦特也写了“好处，但不长久”。</p>'},
{t:'问题怎么问',s:{i:0},v:s=>{const Q=[['他会回来吗？','我和他之间卡在哪里，我可以先做什么？','把“别人会不会”换成“我能做什么”。'],['我能考上吗？','复习现在卡在哪里，这周先补哪一块？','把“能不能”换成“这周做什么”。'],['该不该辞职？','留下和离开，各要先弄清楚什么？','牌不能替您决定，但能帮您列出要查的事。']][s.i];return chips('i',[[0,'感情'],[1,'考试'],[2,'工作']],s.i)+`<div class="tr-qa"><p><small>难读的问法</small>${Q[0]}</p><p class="on"><small>好读的问法</small>${Q[1]}</p></div><p>${Q[2]}</p>`},
 q:['哪个问题最适合拿来抽牌？',['这周我可以怎么和同事说清分工？','我什么时候发财？','我身体有没有毛病？'],0,'问自己能做的事。身体不舒服请看医生，牌看不出来。'],
 m:'<p>健康、投资、官司，不适合用牌来定。替不在场的人抽牌，也只能看到您自己的想法。</p><p>同一个问题不要一天抽很多次。先照着做几天，再回头看。</p>'},
{t:'同一张牌，换个位置',s:{p:0},v:s=>{const c={i:id('w',8),rev:false},t=posText(c,+s.p);return `<div class="tr-one">${fig(c.i,0)}</div>`+chips('p',POS.map((x,k)=>[k,x]),s.p)+`<p class="tr-tip"><b>${PD[s.p]}</b><br>${t[0]}</p><p>牌没变，位置变了，读出来就不一样。</p>`},
 q:['一张好看的牌落在“卡点”，怎么读？',['看它用过头会怎样','当作没有卡点','换一张'],0,'再好的力气，用过头也会变成麻烦。'],
 m:'<p>“现状、卡点、可以怎么做”是现代常用的三张摆法，不是古法。韦特书里最有名的是十张的凯尔特十字，位置依次是：现在的情形、阻碍、目标、根基、刚过去的、快要来的、自己、环境、希望或担心、结果。熟了三张，再学十张。</p>'}];
function learn(el,api){const S=load(api);let at=null,st=null,ans=null,ord=null;
 const list=()=>{const n=STEPS.findIndex((_,i)=>!S.done.includes(i));el.innerHTML=`<div class="tr"><div class="tr-w"><h2>八小步，学会读牌</h2><p>每步只讲一件事，点一点，再答一题。</p><ol class="tr-list">${STEPS.map((x,i)=>`<li><button data-s="${i}" class="${i===n?'nx':''}"><b>${S.done.includes(i)?'✓':i+1}</b>${x.t}</button></li>`).join('')}</ol></div></div>`};
 const step=()=>{const x=STEPS[at],ok=ans!==null;el.innerHTML=`<div class="tr"><div class="tr-w tr-nar"><p><button class="tr-lk" data-s="list">全部八步</button>　第 ${at+1} 步</p><h2>${x.t}</h2>${x.v(st)}<details class="tr-more"><summary>想深入一点</summary>${x.m}</details>
  <div class="tr-quiz"><h3>${x.q[0]}</h3><div class="tr-opts">${ord.map(k=>`<button data-a="${k}" ${ok?'disabled':''} class="${ok?k===x.q[2]?'ok':k===ans?'no':'':''}">${x.q[1][k]}</button>`).join('')}</div><div aria-live="polite">${ok?`<p><b>${ans===x.q[2]?'答对了。':'再想想。'}</b>${x.q[3]}</p><button class="tr-go" data-s="${at<STEPS.length-1?at+1:'end'}">${at<STEPS.length-1?'下一步：'+STEPS[at+1].t:'看完整的例子'}</button>`:''}</div></div></div></div>`;api.gloss?.(el)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.s==='list'){at=null;list();scrollTo(0,0)}else if(d.s==='end')location.hash='tarot-cases';
  else if(d.s){at=+d.s;st={...STEPS[at].s};ans=null;ord=shuf([0,1,2]);step();scrollTo(0,0)}
  else if(d.k){st[d.k]=isNaN(d.v)?d.v:+d.v;step();el.querySelector(`[data-k="${d.k}"][data-v="${d.v}"]`).focus({preventScroll:true})}
  else if(d.a){ans=+d.a;if(!S.done.includes(at)){S.done.push(at);const n=load(api);n.done=S.done;save(api,n)}step()}};
 el.oninput=e=>{const k=e.target.dataset.r;if(!k)return;st[k]=+e.target.value;const c=id(st.g,st.n);el.querySelector('.tr-one').innerHTML=fig(c,0);el.querySelector('.tr-tip').innerHTML=`<b>${st.n}：${NUM[st.n-1]}</b>　${CARDS[c].u}。`};
 list()}

// ---- 例子：从问题到回头看 ----
const EX=[
{t:'要不要换工作',who:'小林，做设计三年，最近老想辞职。',q0:'我该不该辞职？',q1:'换工作这件事现在怎样，卡在哪里，我可以怎么做？',
 c:[{i:id('p',8)},{i:id('c',4)},{i:id('w',3)}],
 see:['有人低着头，一枚一枚地刻。小林一直在埋头练手艺。','有人抱着手，没看见递来的杯子。小林觉得没意思，也没留意新的可能。','有人站到高处，看船开出去。先往外看，先放消息。'],
 link:['低头刻，低头坐，第三张终于<b>抬头看远处</b>。三张图的人，视线在变。','星币是工作，圣杯是心情，权杖是行动：<b>手艺没问题，是心情发闷，要用行动来解</b>。','三张都是小牌，说的是可以调整的事，还不到非走不可。'],
 say:'小林的手艺是扎实的，这几年没有白做。发闷是因为一直低头，外面递来什么都没看见。所以现在要做的不是马上辞职，而是先抬头看一圈：外面有哪些船，要什么样的人。看清了，再决定走不走。',
 y:'这周约一位在目标公司工作的人聊二十分钟，只问三个问题：每天做什么、最缺什么人、最烦什么',n:'这周不递辞呈，也不在半夜刷招聘消息',
 alt:'圣杯四也有人读成“该休息了”。如果小林已经连着加班两个月，这种读法更贴切，第一步就变成先休两天。',
 back:'两周后回头看：聊过了吗？听完以后，更想走还是更想留？写一句就够。'},
{t:'和朋友冷下来了',who:'小周和好朋友三个星期没说话。',q0:'她还把我当朋友吗？',q1:'我们之间现在怎样，卡在哪里，我可以怎么做？',
 c:[{i:id('s',2)},{i:id('c',5)},{i:id('c',11)}],
 see:['蒙着眼，两把剑挡在胸前。两个人都在等，谁也不先开口。','盯着倒掉的三只杯，没看见身后两只。小周反复想那次吵架。','杯里探出一条鱼，年轻人好奇地看着。用一句轻轻的问候开头。'],
 link:['第一张蒙着眼，第二张低着头，第三张<b>看着对方</b>。变化就在“肯不肯看”。','后两张都是圣杯：<b>难处和办法都在感情里</b>，不用讲道理分输赢。','杯子从“倒掉的”变成“端在手里的”，说明还有东西可以递过去。'],
 say:'现在的安静，是两个人都在防着，不等于没有感情。小周卡在反复看那次吵架，忘了这些年剩下的东西。先不急着分对错，用一句小小的问候把杯子递过去，让对方有机会接。',
 y:'今天发一句只问近况的话，比如“你上次说的那个考试，考完了吗？”',n:'第一句不提吵架，也不写长消息解释',
 alt:'宝剑二在韦特书里偏向“武装中的和睦”。照这个读法，两个人是有默契地先冷一冷，那就可以再等几天，不算坏事。',
 back:'对方回了什么？没有回也记下来。牌看不到她的想法，只有她自己知道。'},
{t:'抽到“死神”怎么办',who:'阿清开了一年的小网店，越做越累。',q0:'网店会不会倒闭？',q1:'网店现在怎样，卡在哪里，我可以怎么做？',
 c:[{i:id('w',10),rev:true},{i:13},{i:14}],
 see:['抱着十根木杖的人倒过来了，担子在往下掉。阿清其实已经扛不动。','白马往前走，远处太阳在升。旧的一段该结束了，阿清却不肯放。','天使把水在两只杯子间慢慢倒。一点一点调，不用一刀切。'],
 link:['从“抱得太多”到“放下”再到“调匀”，<b>三张是一条线</b>。','后两张是大牌：<b>这不只是累，是做法该换了</b>。','死神落在“卡点”，读的是“不肯结束”，不是有人会出事。'],
 say:'阿清现在的累，是因为一个人扛着所有事，已经有几件在往下掉。真正卡住的，是有一段明明该结束却舍不得。不需要整个关掉，先停掉最不划算的那一块，把省下来的力气匀给还想做的部分。',
 y:'列出所有商品，停掉最费时间又最少人买的三样，并在店里写明',n:'不要再为这三样进货，也不要今晚就决定关店',
 alt:'有人会把权杖十逆位读成“正在卸下担子”，是好转。那么故事就是：阿清已经开始放了，只是心里还没承认。两种读法，下一步都一样。',
 back:'一个月后比一比：少了三样，每天多出多少时间？这段时间用在哪里了？'}];
const EN=['问题','抽到','看图','找联系','连成一段话','回头看'];
function cases(el,api){let k=0,s=0;
 const render=()=>{const x=EX[k],row=`<div class="tr-row">${x.c.map((c,i)=>`<div>${face(c.i,c.rev)}<span><small>${POS[i]}</small>${CARDS[c.i].n}${c.rev?'<small>逆位</small>':''}</span></div>`).join('')}</div>`;
  const body=[()=>`<p>${x.who}</p><div class="tr-qa"><p><small>一开始想问</small>${x.q0}</p><p class="on"><small>改成</small>${x.q1}</p></div><p>改过以后，答案里才有自己能做的事。</p>`,
   ()=>`${row}<p>三个位置先定好，再抽牌。抽完不换，也不补抽。</p>`,
   ()=>x.c.map((c,i)=>`<div class="tr-see"><div>${face(c.i,c.rev)}</div><div><small>${POS[i]}</small><h3>${CARDS[c.i].n}${c.rev?'（逆位）':''}</h3><p>${x.see[i]}</p></div></div>`).join(''),
   ()=>`${row}<ul class="tr-ul">${x.link.map(l=>`<li>${l}</li>`).join('')}</ul>`,
   ()=>`${row}<div class="tr-sum"><p>${x.say}</p></div>${yesno(x.y,x.n)}<details class="tr-more"><summary>换一种读法</summary><p>${x.alt}</p></details>`,
   ()=>`<div class="tr-sum"><p>${x.back}</p></div><p>记下像的，也记下不像的。只记得说中的那几次，会越来越信，却没有学到东西。</p><button class="tr-go tr-big" data-go="1">我也抽一次</button>`][s]();
  el.innerHTML=`<div class="tr"><div class="tr-w tr-nar"><h2>完整的例子</h2><div class="tr-chips">${EX.map((y,i)=>`<button data-x="${i}" aria-pressed="${i===k}">${y.t}</button>`).join('')}</div><p class="tr-k">人物是编的，牌是特意选来讲解的。</p>
  <div class="tr-dots" role="group" aria-label="步骤">${EN.map((t,i)=>`<button data-st="${i}" aria-current="${i===s}" aria-label="第 ${i+1} 步，${t}">${i+1}</button>`).join('')}</div><h3 class="tr-h">${s+1}. ${EN[s]}</h3>${body}
  <div class="tr-nav">${s?`<button data-st="${s-1}">上一步</button>`:'<span></span>'}${s<5?`<button class="tr-go" data-st="${s+1}">下一步：${EN[s+1]}</button>`:k<EX.length-1?`<button data-x="${k+1}">下一个例子</button>`:''}</div></div></div>`;api.gloss?.(el)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.go){location.hash='tarot-draw';return}if(d.x){k=+d.x;s=0}else if(d.st)s=+d.st;else return;render();scrollTo(0,0)};
 render()}

// ---- 牌库 ----
function lib(el,api){let g='m',cur=null,rev=false;
 const list=()=>{el.innerHTML=`<div class="tr"><div class="tr-w"><h2>78 张牌</h2>${chips('g',[['m','大牌'],...SUIT.map(x=>[x[1],x[0]])],g)}<div class="tr-grid">${CARDS.filter(c=>c.g===g).map(c=>`<button data-c="${c.i}">${face(c.i)}<b>${c.n}</b><small>${c.kw[0]}</small></button>`).join('')}</div>
  <details class="tr-more"><summary>图和牌义的出处</summary><p>牌面由帕梅拉·科尔曼·史密斯绘制，1909 年在伦敦出版，画家 1951 年去世。在美国，以及保护期为作者去世后 70 年的国家和地区（如英国），已属公版。这里用的是 1909 年老版的扫描图，不是 1971 年重新上色的版本。</p><p>韦特的牌义出自他 1910 年的书，也是公版。白话读法和“做、不做”是按现在通行的讲法改写的，每张牌的“想深入一点”里都写了韦特原来怎么说。</p></details></div></div>`;api.gloss?.(el)};
 const one=()=>{const c=CARDS[cur],a=CARDS.filter(x=>x.g===g),p=a.indexOf(c);el.innerHTML=`<div class="tr"><div class="tr-w"><p><button class="tr-lk" data-l="1">全部${g==='m'?'大牌':SUIT.find(x=>x[1]===g)[0]}</button></p><div class="tr-det"><div class="tr-one">${face(cur,rev)}<button data-r="1" aria-pressed="${rev}">${rev?'转回正着':'倒过来看'}</button></div><div><h2>${c.n}${g==='m'?` <small>第 ${c.k} 号</small>`:''}</h2><p class="tr-kw">${c.kw.join('　')}</p><p><small>图上</small>${c.pic}</p><p><small>${rev?'逆位，不顺的时候':'正位，顺着的时候'}</small><b>${rev?c.x:c.u}。</b></p>${yesno(rev?c.fix:c.yes,c.no)}${deep(c)}</div></div>
  <div class="tr-nav">${p?`<button data-c="${a[p-1].i}">${a[p-1].n}</button>`:'<span></span>'}${p<a.length-1?`<button data-c="${a[p+1].i}">${a[p+1].n}</button>`:''}</div></div></div>`;api.gloss?.(el)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.k){g=d.v;list();el.querySelector(`[data-v="${g}"]`).focus({preventScroll:true})}
  else if(d.c){cur=+d.c;rev=false;one();scrollTo(0,0)}
  else if(d.r){rev=!rev;const o=el.querySelector('details').open;one();el.querySelector('details').open=o;el.querySelector('[data-r]').focus({preventScroll:true})}
  else if(d.l){const y=cur;list();el.querySelector(`[data-c="${y}"]`).scrollIntoView({block:'center'})}};
 list()}

// ---- 练习 ----
function quiz(el,api){let q,n=0,ok=0;
 const others=(c,f)=>{const seen=new Set([f(c)]),o=[];for(const i of shuf([...Array(78).keys()])){const v=f(CARDS[i]);if(!seen.has(v)){seen.add(v);o.push(CARDS[i])}if(o.length===3)return o}};
 const next=()=>{const c=CARDS[shuf([...Array(78).keys()])[0]],t=n%3,o=t===2?null:shuf([c,...others(c,x=>x.kw[0])]);q={c,t,o,p:null};
  if(t===2)q.o=shuf(['w','c','s','p',...(c.g==='m'?['m']:[])]).filter((g,i,a)=>c.g!=='m'||g==='m'||a.filter(x=>x!=='m').indexOf(g)<3);render()};
 const render=()=>{const{c,t,o,p}=q,d=p!==null,cl=v=>d?v===(t===2?c.g:c.i)?'ok':v===p?'no':'':'';
  const T={m:'大方向',w:'行动',c:'感情',s:'想法和说话',p:'实际的事'};
  el.innerHTML=`<div class="tr"><div class="tr-w tr-nar"><h2>${t===0?'这张牌在说什么？':t===1?`哪一张在说“${c.kw[0]}”？`:'这张牌落在哪方面？'}</h2>${t===1?'':`<div class="tr-one">${face(c.i)}</div>`}
  <div class="tr-opts ${t===1?'pics':''}">${o.map((x,i)=>t===2?`<button data-a="${x}" ${d?'disabled':''} class="${cl(x)}">${T[x]}</button>`:`<button data-a="${x.i}" ${d?'disabled':''} class="${cl(x.i)}" ${t===1&&!d?`aria-label="第 ${i+1} 张"`:''}>${t===1?face(x.i)+(d?`<span>${x.n}</span>`:''):x.kw[0]}</button>`).join('')}</div>
  <div aria-live="polite">${d?`<p><b>${p===(t===2?c.g:c.i)?'答对了。':'再看看图。'}</b>${c.n}：${c.pic}说的是${c.kw.join('、')}。</p><button class="tr-go tr-big" data-nx="1">下一题</button>`:''}</div><p class="tr-k">${n?`答了 ${n} 题，对了 ${ok} 题。`:'先看图上的人在做什么，再选。'}</p></div></div>`;api.gloss?.(el)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.nx){next();scrollTo(0,0);return}if(b.dataset.a){q.p=q.t===2?b.dataset.a:+b.dataset.a;n++;if(q.p===(q.t===2?q.c.g:q.c.i))ok++;render()}};
 next()}

const terms=[
{w:'塔罗',a:['塔罗牌'],d:'一副 78 张、画着人物和故事的牌。',m:'15 世纪在意大利是纸牌游戏，18 世纪以后才普遍拿来占卜。'},
{w:'大阿卡那',a:['大牌'],d:'22 张有名字的牌，比如愚者、太阳，讲比较大的主题。',m:'“阿卡那”是秘密的意思，不用记，叫大牌就行。'},
{w:'小阿卡那',a:['小牌'],d:'56 张分四种花色的牌，讲日常的事。'},
{w:'花色',d:'小牌的四个种类：权杖、圣杯、宝剑、星币。',m:'和扑克的黑桃、红心、方块、梅花是同一个道理。'},
{w:'权杖',d:'画着木杖的一组牌，讲行动、干劲和想做的事。'},
{w:'圣杯',d:'画着杯子的一组牌，讲感情和人与人的关系。'},
{w:'宝剑',d:'画着剑的一组牌，讲想法、说话和做判断。'},
{w:'星币',a:['钱币','五角星'],d:'画着圆形星星的一组牌，讲钱、工作、手艺和过日子。'},
{w:'王牌',a:['首牌'],d:'每种花色的第一张，图上是一只手从云里伸出来，讲起头。',m:'英文是 Ace，所以也有人写成“圣杯 Ace”。'},
{w:'人物牌',a:['宫廷牌'],d:'侍从、骑士、王后、国王，每种花色四张，一共 16 张。',m:'可以读成某个人，也可以读成一种做法。'},
{w:'侍从',d:'人物牌的第一级，像刚开始学的人，好奇但还不熟。'},
{w:'正位',d:'抽出来是正着的牌，读它顺着的一面。'},
{w:'逆位',a:['倒放'],d:'抽出来是倒着的牌，这里读它不顺的一面。',m:'各家读法不同，也有人完全不用。'},
{w:'牌阵',a:['摆法'],d:'先定好几个位置，每个位置问一件事，再把牌放上去。'},
{w:'现状',d:'三张牌的第一个位置，看事情现在是什么样子。'},
{w:'卡点',d:'三张牌的第二个位置，看是什么让事情走不动。'},
{w:'韦特牌',a:['韦特'],d:'1909 年韦特设计、史密斯画的一套牌，现在最通用。',m:'韦特在 1910 年写书讲解了每张牌。小牌也画了故事，所以容易看图说话。'},
{w:'史密斯',d:'帕梅拉·科尔曼·史密斯，画出这套牌的画家。'},
{w:'马赛牌',d:'比韦特牌更早的法国样式，小牌大多只画花色的个数。'},
{w:'金色黎明会',a:['金色黎明'],d:'19 世纪末英国的一个神秘学团体，韦特和史密斯都参加过。',m:'现在很多塔罗的配法，比如花色配四种元素，都从那里来。'},
{w:'凯尔特十字',d:'一种摆十张牌的方法，韦特的书里写过，适合学熟以后再用。'}];
return{title:'塔罗',views:[{id:'draw',t:'抽牌',mount:draw},{id:'learn',t:'学',mount:learn},{id:'cases',t:'例子',mount:cases},{id:'lib',t:'牌库',mount:lib},{id:'quiz',t:'练习',mount:quiz}],terms,_t:{CARDS,story,posText,EX,STEPS}};
})();
