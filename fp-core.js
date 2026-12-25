// 面相、手相共用的界面。需最先载入。对外只有 window.FP
window.FP=(()=>{
const SRC={古:'古籍有载',通:'通行说法',异:'各派不同'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const tag=s=>`<span class="fp-tag fp-${s}">${SRC[s]}</span>`;
const label=(x,y,t,i,on)=>{const w=t.length*16+12;x=Math.max(w/2+2,Math.min(398-w/2,x));return `<g class="fp-lb fp-z ${on?'on':''}" data-i="${i}"><rect x="${x-w/2}" y="${y-12}" width="${w}" height="24" rx="4"/><text x="${x}" y="${y+5.5}">${t}</text></g>`};

const layerOf=st=>st.layer;
const quote=t=>t?`<blockquote>“${t}”</blockquote>`:'';
function atlas(m){const{k,D,st}=m;const ln=layerOf(st),L=D.layers[ln];
 let card,chips='',pin='';
 if(L.years){pin=`<div class="fp-step fp-pin"><button data-age="-1" aria-label="减一岁">－</button><input type="range" min="1" max="99" value="${st.age}" id="face-age" aria-label="虚岁"><button data-age="1" aria-label="加一岁">＋</button></div>`;card=`<div id="face-yr">${m.yearCard(st,tag)}</div>`}
 else{const t=L.items[st.pick]||L.items[0];card=`<h3 class="han">${t[0]}</h3><p>${tag(t[3])}　${t[1]}</p>${t[4]?`<p>${t[4]}</p>`:''}${quote(t[5])}${t[6]?`<p>${t[6]}</p>`:''}`;
  chips=`<div class="fp-chips" style="margin:14px 0 0">${L.items.map((t,i)=>`<button data-i="${i}" aria-pressed="${i===st.pick}">${t[0]}</button>`).join('')}</div>`}
 return `<div class="fp-red"><div class="fp-w"><div class="fp-chips">${Object.keys(D.layers).map(n=>`<button data-layer="${n}" aria-pressed="${n===ln}">${n}</button>`).join('')}${k==='palm'?`<button data-flip="1">换成${st.right?'左':'右'}手</button>`:''}</div><p>${L.intro}</p>${pin}<div class="fp-stage"><div>${k==='face'?`<div class="fp-chips">${[[0,'面对面看'],[1,'照镜子看']].map(([v,t])=>`<button data-mirror="${v}" aria-pressed="${+!!st.mirror===v}">${t}</button>`).join('')}</div><p>${st.mirror?'图在镜子里：蓝色一侧是您的左脸，在图的<b>左边</b>，和照镜子一样。看自己用这个。':'面前坐着一个人：蓝色一侧是对方的左脸，在图的<b>右边</b>。看别人或照片用这个。'}</p>`:''}<div class="fp-pic">${m.pic(st)}</div></div><div><div class="fp-card" aria-live="polite">${card}</div>${chips}<p style="margin:14px 0 0;font-size:15px">${k==='face'?st.mirror?'簪子和蓝色都在左脸这一侧，方便辨认。':'簪子和蓝色都在左脸这一侧，方便辨认。':`图是${st.right?'右':'左'}手，掌心对着自己。`}</p></div></div></div></div>`}
function check(m){const{k,D,st}=m;const C=D.check,n=C.filter((c,i)=>st.ans[i]!=null).length;
 return `<div class="fp-body"><div class="fp-w"><h2>对照自己</h2><p>${k==='face'?'对着镜子，在自然光下放松表情':'摊开手，在明亮处放松手指'}，选最接近的一项。会告诉您传统上怎么说，以及这个说法从哪里来。</p>${C.map((c,i)=>{const a=st.ans[i],o=c[2][a];return `<fieldset><legend>${c[0]}：${c[1]}</legend><div class="fp-chips">${c[2].map((x,j)=>`<button data-c="${i}" data-o="${j}" aria-pressed="${j===a}">${x[0]}</button>`).join('')}</div>${o?`<div class="fp-ans" aria-live="polite">${tag(o[1])}${quote(o[2])}<p style="margin-top:8px">${o[3]}</p></div>`:''}</fieldset>`}).join('')}<p>已选 ${n} 项，共 ${C.length} 项。${n===C.length?'把几条放在一起看，常会发现它们互相矛盾。古人的办法是看整体是否匀称，不凭一处下结论。':''}</p>${n?'<button data-clear="1">清空重选</button>':''}<p class="fp-k" style="margin-top:12px">您的选择只存在这台设备的浏览器里，不会发送出去。这里不需要拍照，也不会要照片。</p></div></div>`}
function learn(m){const{k,D,st}=m;const L=D.lessons,l=L[st.les];
 return `<div class="fp-body"><div class="fp-w fp-learn"><ol class="fp-toc">${L.map((x,i)=>`<li><button data-les="${i}" aria-pressed="${i===st.les}">${i+1}. ${x[0]}</button></li>`).join('')}</ol><article class="fp-art"><h2>${l[0]}</h2>${l[1]}${st.les<L.length-1?`<button class="fp-go" data-les="${st.les+1}">下一课：${L[st.les+1][0]}</button>`:''}</article></div></div>`}
const R=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function ask(m){const{k,D,st}=m;const Ls=Object.entries(D.layers).filter(([,l])=>l.items);let q,a,pool,why;
 if(k==='face'&&Math.random()<.2){const y=R(m.years.filter(y=>y[0]>14&&y[0]<72));q=`虚岁 ${y[0]} 岁，流年走到哪个部位？`;a=y[2];pool=m.years.filter(z=>z[0]>14&&z[0]<72).map(z=>z[2]);why=`${y[2]}在${y[4]}。`}
 else{const[n,l]=R(Ls),t=R(l.items),bare=n==='掌中八卦'&&t[0]!=='明堂'?t[0]+'位':t[0];why=`${bare}：${t[1]}。${t[4]}`;
  if(Math.random()<.5){q=`${n}里，“${bare}”在哪里？`;a=t[1];pool=l.items.map(x=>x[1])}else{q=`${n}里，“${t[1]}”叫什么？`;a=t[0];pool=l.items.map(x=>x[0])}}
 st.q={q,a,why,o:shuf([a,...shuf([...new Set(pool)].filter(x=>x!==a)).slice(0,3)])}}
function quiz(m){const{k,D,st}=m;if(!st.q)ask(m);const q=st.q,d=q.p!=null;
 return `<div class="fp-body"><div class="fp-w"><h2>练习</h2><p class="han fp-q">${q.q}</p><div class="fp-opts">${q.o.map(o=>`<button data-ans="${esc(o)}" ${d?'disabled':''} class="${d&&o===q.a?'ok':d&&o===q.p?'no':''}">${o}</button>`).join('')}</div><div aria-live="polite" style="min-height:120px;margin-top:18px">${d?`<p><b>${q.p===q.a?'答对了。':'答案是：'+q.a+'。'}</b>${q.why}</p><button class="fp-go" data-next="1">下一题</button>`:''}</div><p class="fp-k">${st.n?`这次答了 ${st.n} 题，对了 ${st.ok} 题。`:'题目来自图解里的位置和名称，不考吉凶。'}</p></div></div>`}
function sources(m){const{k,D,st}=m;const t=D;return `<div class="fp-body"><div class="fp-w"><div class="fp-art"><h2>出处与可信度</h2><p>${tag('古')}　在古代相书里能找到原文。只说明古人这样写过，不说明它是真的。</p><p>${tag('通')}　现在的书和网上普遍这样讲，但没有找到古籍原文，或来自西洋手相。</p><p>${tag('异')}　不同的书或版本说法不一样，卡片里会写出差别。</p><h3>查对过的资料</h3><ul>${t.src.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul><p>${t.srcNote}</p><p>${k==='face'?'面相':'手相'}是传统文化，没有可靠的科学证据。请不要用它判断疾病、寿命，或评价别人。</p></div></div></div>`}

const VIEWS=[['map','图解',atlas],['check','对照',check],['learn','课程',learn],['quiz','练习',quiz],['src','出处',sources]];
const SAVED=['layer','les','age','right','mirror','ans'];
function make(m){
 const{k,D}=m,st=m.st={layer:Object.keys(D.layers)[0],pick:0,les:0,age:28,right:false,mirror:false,ans:{},q:null,n:0,ok:0};let loaded;
 function mount(el,api,render){
  if(!loaded){loaded=true;const o=api?.get?.(k);if(o&&typeof o==='object')for(const x of SAVED)if(o[x]!=null&&typeof o[x]===typeof st[x])st[x]=o[x];if(!D.layers[st.layer])st.layer=Object.keys(D.layers)[0];if(!D.lessons[st.les])st.les=0;st.age=Math.max(1,Math.min(99,Math.round(st.age)||28))}
  const save=()=>api?.set?.(k,Object.fromEntries(SAVED.map(x=>[x,st[x]])));
  const draw=()=>{el.innerHTML=render(m)};
  el.classList.add('fp');
  el.onclick=e=>{const b=e.target.closest('[data-layer],[data-flip],[data-mirror],[data-i],[data-age],[data-c],[data-clear],[data-les],[data-ans],[data-next]');if(!b||b.disabled)return;const d=b.dataset;let top=false;
   if(d.layer){st.layer=d.layer;st.pick=0}else if(d.flip)st.right=!st.right;else if(d.mirror)st.mirror=d.mirror==='1';else if(d.i!=null)st.pick=+d.i;
   else if(d.age)st.age=Math.max(1,Math.min(99,st.age+ +d.age));
   else if(d.c!=null)st.ans[d.c]=+d.o;else if(d.clear)st.ans={};
   else if(d.les!=null){st.les=+d.les;top=true}
   else if(d.ans!=null){st.q.p=d.ans;st.n++;if(d.ans===st.q.a)st.ok++}else if(d.next)ask(m);
   save();
   // 重画后把焦点放回同一个按钮
   const sel=[...b.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join('');
   const sx=el.querySelector('.fp-toc')?.scrollLeft||0;draw();const toc=el.querySelector('.fp-toc');if(toc)toc.scrollLeft=sx;
   (el.querySelector('[data-next]')||el.querySelector('button'+sel))?.focus({preventScroll:true});
   if(top&&el.getBoundingClientRect().top<0)el.scrollIntoView()};
  el.oninput=e=>{if(e.target.id==='face-age'){st.age=+e.target.value;save();el.querySelector('#face-yr').innerHTML=m.yearCard(st,tag);el.querySelector('.fp-pic').innerHTML=m.pic(st)}};
  draw()}
 return{title:D.name,views:VIEWS.map(([id,t,f])=>({id,t,mount:(el,api)=>mount(el,api,f)}))}}
return{make,layerOf,label};
})();
