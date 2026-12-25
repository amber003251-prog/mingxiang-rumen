// 面相、手相共用的界面。需最先载入。对外只有 window.FP
window.FP=(()=>{
const SRC={古:'古籍有载',西:'西洋手相书',通:'通行说法',异:'各派不同'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const tag=s=>`<span class="fp-tag fp-${s}">${SRC[s]}</span>`;
const quote=t=>t?`<blockquote>“${t}”</blockquote>`:'';
const label=(x,y,t,i,on)=>{const w=t.length*16+12;x=Math.max(w/2+2,Math.min(398-w/2,x));return `<g class="fp-lb fp-z ${on?'on':''}" data-i="${i}"><rect x="${x-w/2}" y="${y-12}" width="${w}" height="24" rx="4"/><text x="${x}" y="${y+5.5}">${t}</text></g>`};
const layerOf=st=>st.layer;
const Rnd=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* 数据约定
 D.parts：[{k 部位键, n 名称, q 怎么看, at 选填时的问题, o:[{v 画图用的值, n 名称, s 一句话, t 出处标记, c 原文, d 展开的解释, ax 倾向, say 写进解读的话}]}]
 倾向四条轴：动（外放+ 内敛-）刚（果断+ 谨慎-）实（务实+ 重想象-）独（自主+ 重关系-） */
const AX={动:['外放','内敛'],刚:['果断','谨慎'],实:['务实','重想象'],独:['自主','重关系']};
// 每种倾向对应的说明文字
const PH={外放:'情绪和想法易于表露，乐于与人交往',内敛:'言语较少，需要独处以恢复精力',果断:'决定迅速，较少拖延',谨慎:'先思考后行动，不轻易表态',务实:'重视实用性和可行性',重想象:'思虑长远，较多依靠直觉',自主:'习惯自行决定，较少求助',重关系:'重视他人感受，决策时常先考虑他人'};
const part=(D,k)=>D.parts.find(p=>p.k===k),opt=(D,k,v)=>part(D,k)?.o.find(o=>o.v===v);
const selOf=(D,me)=>Object.fromEntries(Object.entries(me).filter(([k,v])=>opt(D,k,v)));

// ---- 解读：先分段讲，再看哪几处互相印证、哪几处矛盾，最后合成一段话 ----
function analyse(m,me){const{D}=m,sel=selOf(D,me),ks=D.parts.map(p=>p.k).filter(k=>sel[k]),got=k=>opt(D,k,sel[k]);
 const votes=Object.keys(AX).map(a=>{const v=ks.map(k=>[k,got(k).ax?.[a]||0]).filter(x=>x[1]);return{a,v,sum:v.reduce((s,x)=>s+x[1],0),pos:v.filter(x=>x[1]>0),neg:v.filter(x=>x[1]<0)}});
 const nm=x=>x.map(([k])=>`${part(D,k).n}（${got(k).n}）`).join('、');
 const main=votes.filter(v=>v.sum).sort((x,y)=>Math.abs(y.sum)-Math.abs(x.sum));
 const agree=votes.filter(v=>(v.pos.length>1&&!v.neg.length)||(v.neg.length>1&&!v.pos.length));
 const clash=votes.filter(v=>v.pos.length&&v.neg.length);
 const word=v=>AX[v.a][v.sum>0?0:1];
 const groups=D.groups.map(([t,keys])=>({t,ks:keys.filter(k=>sel[k])})).filter(g=>g.ks.length);
 const rules=D.rules.filter(r=>Object.entries(r.w).every(([k,vs])=>sel[k]&&vs.includes(sel[k])));
 // 有矛盾时：一边多出两处以上就从多数，否则从主要部位
 const lead=v=>{const d=v.pos.length-v.neg.length;if(Math.abs(d)>1)return{most:1,w:AX[v.a][d>0?0:1],few:d>0?v.neg:v.pos,many:d>0?v.pos:v.neg,fw:AX[v.a][d>0?1:0]};
  const all=[...v.pos,...v.neg],w=D.lead.map(l=>all.find(([k])=>k===l)).find(Boolean)||[...all].sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))[0];return{k:w[0],w:AX[v.a][w[1]>0?0:1],fw:AX[v.a][w[1]>0?1:0]}};
 return{sel,ks,got,nm,main,agree,clash,word,groups,rules,lead}}
function story(m,me){const{D}=m,A=analyse(m,me),{agree,clash,word,rules,lead}=A;if(A.ks.length<3)return'';
 const N=x=>x.map(([k])=>part(D,k).n).join('、'),s=[];
 const sure=[...agree.map(v=>({w:word(v),from:[...v.pos,...v.neg],n:v.pos.length+v.neg.length})),...clash.filter(v=>lead(v).most).map(v=>{const l=lead(v);return{w:l.w,from:l.many,few:l.few,fw:l.fw,n:l.many.length-l.few.length}})].sort((a,b)=>b.n-a.n).slice(0,3);
 sure.forEach((x,i)=>s.push(`${['依据最充分的倾向为','其次为','再次为'][i]}<b>${x.w}</b>：${PH[x.w]}。${N(x.from)}的说法一致${x.few?`，仅${N(x.few)}偏${x.fw}，属于例外`:''}。`));
 if(!sure.length)s.push('各部位没有突出的共同倾向，解释为性情较为均衡。');
 const tie=clash.find(v=>!lead(v).most);if(tie){const l=lead(tie);s.push(`说法不一致之处：${N(tie.pos)}偏${AX[tie.a][0]}，${N(tie.neg)}偏${AX[tie.a][1]}。${part(D,l.k).n}在主次上居先，因此解释为平时偏<b>${l.w}</b>，${PH[l.w]}；${l.fw}的一面仅在特定情形下出现。`)}
 rules.filter(r=>r.z).slice(0,2).forEach(r=>s.push(r.z));
 return s.join('')}
function reading(m,me){const{D}=m,A=analyse(m,me),{ks,got,groups,rules,agree,clash,word,nm,lead}=A;
 if(ks.length<3)return `<p>再选择 ${3-ks.length} 个部位即可生成解读。所选部位越多，解读越完整。</p>`;
 const ref=k=>`<span class="fp-ref">${part(D,k).n}：${got(k).n} ${tag(got(k).t)}</span>`;
 const ask=[...new Set([...agree,...clash].map(v=>D.ask[v.a]))].slice(0,2);
 return `<div class="fp-sum"><b>综合解读</b><p>${story(m,me)}</p></div>
 ${groups.map(g=>`<h3>${g.t}</h3><p>${g.ks.map((k,i)=>(i?D.link?.[k]||'':'')+got(k).say).join('')}</p><p class="fp-refs">${g.ks.map(ref).join('')}</p>`).join('')}
 ${rules.length?`<h3>部位组合分析</h3>${rules.slice(0,5).map(r=>`<p><b>${r.n}</b>　${r.x} ${tag(r.t)}</p>`).join('')}`:''}
 ${agree.length?`<h3>相互印证之处</h3>${agree.map(v=>`<p>${nm([...v.pos,...v.neg])}均偏<b>${word(v)}</b>。多处说法一致时，传统上视为更可采信。</p>`).join('')}`:''}
 ${clash.length?`<h3>相互矛盾之处</h3>${clash.map(v=>`<p>${nm(v.pos)}偏<b>${AX[v.a][0]}</b>，${nm(v.neg)}偏<b>${AX[v.a][1]}</b>。${lead(v).most?`多数部位偏“${lead(v).w}”，结论从多数，其余视为例外。`:`两方依据相当，按传统方法区分主次：以${part(D,lead(v).k).n}为主，取“${lead(v).w}”，另一方作为补充。`}</p>`).join('')}`:''}
 ${D.extra?D.extra(A,tag):''}
 ${ask.length?`<h3>可供对照的问题</h3><ul>${ask.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
 <p class="fp-k">以上内容依据所选形态汇集传统说法而成，不是测量结果，也没有经过科学验证。</p>`}

// ---- 看我的 ----
const minis=(m,p,me,o={})=>p.o.map(x=>`<button class="fp-opt" data-p="${p.k}" data-v="${x.v}" aria-pressed="${me[p.k]===x.v}">${m.thumb(p.k,x.v)}<span>${x.n}</span></button>`).join('');
function mine(m){const{D,st}=m,me=selOf(D,st.me),n=Object.keys(me).length;if(!part(D,st.step))st.step=D.parts[0].k;const i=D.parts.findIndex(p=>p.k===st.step),p=D.parts[i];
 return `<div class="fp-red"><div class="fp-w"><h2>${D.mineT}</h2><p>${D.mineS}</p><div class="fp-stage fp-try"><div class="fp-pic">${m.whole(me,{hi:[p.k],right:st.right})}</div><div class="fp-card" id="${m.k}-step"><p class="fp-k">第 ${i+1} 项，共 ${D.parts.length} 项${n?`，已选 ${n} 项`:''}</p><h3 class="han">${p.n}</h3><p>${p.at}</p><div class="fp-opts2">${minis(m,p,me)}</div><div class="fp-chips" style="margin:14px 0 0">${i?`<button data-step="${D.parts[i-1].k}">上一项</button>`:''}${i<D.parts.length-1?`<button class="${me[p.k]?'fp-go':''}" data-step="${D.parts[i+1].k}">${me[p.k]?'下一项':'无法判断，跳过'}</button>`:''}</div></div></div>
 <div class="fp-dots">${D.parts.map(x=>`<button data-step="${x.k}" aria-pressed="${x.k===p.k}">${me[x.k]?'✓ ':''}${x.n}</button>`).join('')}</div></div></div>
 <div class="fp-body"><div class="fp-w fp-art"><h2>解读</h2><div aria-live="polite">${n?reading(m,me):`<p>尚未选择。请先在上方选择形态，或载入示例。</p><button class="fp-go" data-demo="1">载入示例</button>`}</div>${n?'<button data-clear="1">清除全部选择</button>':''}<p class="fp-k" style="margin-top:12px">选择结果仅保存在本设备中，不会上传，也无需照片。</p>${sources(m)}</div></div>`}

// ---- 看图学 ----
function types(m){const{D,st}=m;if(!part(D,st.part))st.part=D.parts[0].k;const p=part(D,st.part);
 return `<div class="fp-body"><div class="fp-w"><div class="fp-tabs2">${D.parts.map(x=>`<button data-part="${x.k}" aria-pressed="${x.k===p.k}">${x.n}</button>`).join('')}</div><h2>${p.n}</h2><p>${p.q}</p><div class="fp-grid">${p.o.map(x=>{const on=st.open===x.v;return `<div class="fp-type ${on?'on':''}"><button data-open="${x.v}" aria-expanded="${on}">${m.thumb(p.k,x.v)}<b>${x.n}</b></button><p>${x.s}</p>${on?`<div class="fp-more"><p>${tag(x.t)}</p>${quote(x.c)}<p>${x.d}</p>${x.e?`<p class="fp-k" lang="en">Cheiro 1916: “${x.e}”</p>`:''}</div>`:''}</div>`}).join('')}</div>${p.z?`<div class="fp-sum"><b>观察注意事项</b><p>${p.z}</p></div>`:''}<p class="fp-k">点击图示可查看原文和补充说明。</p>${sources(m)}</div></div>`}

// ---- 案例 ----
function cases(m){const{D,st}=m;let i=Math.min(st.kase||0,D.cases.length-1);const c=D.cases[i];
 const body=c.steps?`<div class="fp-stage"><div>${c.two?`<div class="fp-two">${c.two.map(([t,s,r])=>`<figure><div class="fp-pic">${m.whole(s,{right:r,hi:c.hi||[]})}</div><figcaption>${t}</figcaption></figure>`).join('')}</div>`:`<div class="fp-pic fp-line">${m.whole(c.sel,{hi:c.hi||[],nums:1})}</div>`}</div><div><h2>${c.t}</h2><p>${c.b}</p><ol class="fp-steps">${c.steps.map(([h,k,v,x])=>`<li>${k?`<div class="fp-ico">${m.thumb(k,v)}</div>`:''}<div><b>${h}</b><p>${x}</p></div></li>`).join('')}</ol></div></div>
 <div class="fp-art"><h3>综合分析</h3>${c.mix.map(x=>`<p>${x}</p>`).join('')}<div class="fp-sum"><b>解读示例</b><p>${c.z}</p></div><div class="fp-sum fp-alt"><b>要点</b><p>${c.k}</p></div></div>`
 :`<div class="fp-stage"><div><div class="fp-pic">${c.img?c.img():m.whole(c.sel,{ring:c.ring,cap:c.cap})}</div><p class="fp-k">${c.pn}</p></div><div><h2>${c.t}</h2><p><b>${c.b}</b></p>${c.qs.map(([q,s])=>`${quote(q)}<p class="fp-k">${s}</p>`).join('')}<p><b>可信度：</b>${c.cr}</p></div></div>
 <div class="fp-art"><h3>相书的解释</h3>${c.how.map(([x,t])=>`<p>${tag(t)}　${x}</p>`).join('')}<h3>与生平对照</h3><div class="fp-vs"><div><b>相符之处</b>${c.yes.map(x=>`<p>${x}</p>`).join('')}</div><div><b>不符之处</b>${c.no.map(x=>`<p>${x}</p>`).join('')}</div></div><div class="fp-sum fp-alt"><b>评注</b><p>${c.k}</p></div></div>`;
 return `<div class="fp-body"><div class="fp-w"><div class="fp-tabs2">${D.cases.map((x,j)=>`<button data-kase="${j}" aria-pressed="${j===i}">${x.n}</button>`).join('')}</div>${body}${i<D.cases.length-1?`<button class="fp-go" data-kase="${i+1}" data-top="1">下一项：${D.cases[i+1].n}</button>`:''}${sources(m)}</div></div>`}

// ---- 部位图 ----
function atlas(m){const{k,D,st}=m,ln=st.layer,L=D.layers[ln];let card,chips='',pin='';
 if(L.years){pin=`<div class="fp-step fp-pin"><button data-age="-1" aria-label="减一岁">－</button><input type="range" min="1" max="99" value="${st.age}" id="face-age" aria-label="虚岁"><button data-age="1" aria-label="加一岁">＋</button></div>`;card=`<div id="face-yr">${m.yearCard(st,tag)}</div>`}
 else{const t=L.items[st.pick]||L.items[0];card=`<h3 class="han">${t[0]}</h3><p>${tag(t[3])}　${t[1]}</p>${t[4]?`<p>${t[4]}</p>`:''}${quote(t[5])}${t[6]?`<p>${t[6]}</p>`:''}`;
  chips=`<div class="fp-chips" style="margin:14px 0 0">${L.items.map((t,i)=>`<button data-i="${i}" aria-pressed="${i===st.pick}">${t[0]}</button>`).join('')}</div>`}
 return `<div class="fp-red"><div class="fp-w"><div class="fp-chips">${Object.keys(D.layers).map(n=>`<button data-layer="${n}" aria-pressed="${n===ln}">${n}</button>`).join('')}${k==='palm'?`<button data-flip="1">换成${st.right?'左':'右'}手</button>`:''}</div><p>${L.intro}</p>${pin}<div class="fp-stage"><div>${k==='face'?`<div class="fp-chips">${[[0,'对面视角'],[1,'镜中视角']].map(([v,t])=>`<button data-mirror="${v}" aria-pressed="${+!!st.mirror===v}">${t}</button>`).join('')}</div><p>${st.mirror?'镜中视角：蓝色一侧为自己的左脸，位于图的<b>左侧</b>，与照镜所见一致。适用于观察自己。':'对面视角：蓝色一侧为对方的左脸，位于图的<b>右侧</b>。适用于观察他人或照片。'}</p>`:''}<div class="fp-pic">${m.pic(st)}</div></div><div><div class="fp-card" aria-live="polite">${card}</div>${chips}<p style="margin:14px 0 0;font-size:15px">${k==='face'?'发簪和蓝色均位于左脸一侧，用于标示方向。':`图示为${st.right?'右':'左'}手，掌心朝向观察者。`}</p></div></div></div></div><div class="fp-body"><div class="fp-w fp-art">${sources(m)}</div></div>`}

// ---- 认一认 ----
function ask(m){const{D,st}=m,p=Rnd(D.parts),x=Rnd(p.o),old=st.q;if(old&&old.k===p.k&&old.a===x.v)return ask(m);
 const o=[x,...shuf(p.o.filter(y=>y!==x)).slice(0,3)];st.q={k:p.k,a:x.v,o:shuf(o).map(y=>y.v),rev:Math.random()<.5}}
function quiz(m){const{D,st}=m;if(!st.q||!opt(D,st.q.k,st.q.a))ask(m);const q=st.q,d=q.p!=null,p=part(D,q.k),x=opt(D,q.k,q.a),cl=v=>d&&v===q.a?'ok':d&&v===q.p?'no':'';
 return `<div class="fp-body"><div class="fp-w"><h2>识图练习</h2><p class="han fp-q">${q.rev?`下列图示中，哪一项为“${x.n}”？`:`图示的${p.n}属于哪一类？`}</p>${q.rev?'':`<div class="fp-qp">${m.thumb(q.k,q.a)}</div>`}<div class="fp-opts ${q.rev?'pics':''}">${q.o.map((v,i)=>`<button data-ans="${v}" ${d?'disabled':''} class="${cl(v)}" ${q.rev?`aria-label="第 ${i+1} 项"`:''}>${q.rev?m.thumb(q.k,v)+(d?`<span>${opt(D,q.k,v).n}</span>`:''):opt(D,q.k,v).n}</button>`).join('')}</div><div aria-live="polite" style="min-height:120px;margin-top:18px">${d?`<p><b>${q.p===q.a?'回答正确。':'回答有误，正确答案为“'+x.n+'”。'}</b>${x.s}</p><button class="fp-go" data-next="1">下一题</button>`:''}</div><p class="fp-k">${st.n?`本次已答 ${st.n} 题，正确 ${st.ok} 题。`:'练习仅涉及形态辨认。'}</p></div></div>`}

const sources=({D,k})=>`<details class="fp-src"><summary>出处与可信度</summary><p>${tag('古')}　古代相书中可查到原文，仅说明古籍有此记载，不代表其内容属实。</p>${k==='palm'?`<p>${tag('西')}　出自 20 世纪初的西洋手相著作，书名见下。</p>`:''}<p>${tag('通')}　现代普遍流传的说法，尚未找到古籍原文。</p><p>${tag('异')}　不同著作或版本的说法不一致。</p><ul>${D.src.map(s=>`<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul><p>${D.srcNote}</p>${D.study}</details>`;

const VIEWS=[['me','观察',mine],['types','分类',types],['cases','案例',cases],['map','部位图',atlas],['quiz','练习',quiz]];
const SAVED=['layer','age','right','mirror','me','step','part','kase'];
function make(m){
 const{k,D}=m,st=m.st={layer:Object.keys(D.layers)[0],pick:0,age:28,right:false,mirror:false,me:{},step:'',part:'',open:null,kase:0,q:null,n:0,ok:0};let loaded;
 function mount(el,api,render){
  if(!loaded){loaded=true;const o=api?.get?.(k);if(o&&typeof o==='object')for(const x of SAVED)if(o[x]!=null&&typeof o[x]===typeof st[x])st[x]=o[x];if(!D.layers[st.layer])st.layer=Object.keys(D.layers)[0];st.me=selOf(D,st.me);st.age=Math.max(1,Math.min(99,Math.round(st.age)||28));st.kase=Math.max(0,Math.min(D.cases.length-1,Math.round(st.kase)||0))}
  const save=()=>api?.set?.(k,Object.fromEntries(SAVED.map(x=>[x,st[x]])));
  const draw=()=>{el.innerHTML=(m.defs||'')+render(m);api?.gloss?.(el)};
  el.classList.add('fp');
  el.onclick=e=>{const b=e.target.closest('[data-layer],[data-flip],[data-mirror],[data-i],[data-age],[data-clear],[data-ans],[data-next],[data-p],[data-step],[data-part],[data-open],[data-kase],[data-demo]');if(!b||b.disabled)return;const d=b.dataset;let top=false;
   if(d.layer){st.layer=d.layer;st.pick=0}else if(d.flip)st.right=!st.right;else if(d.mirror)st.mirror=d.mirror==='1';else if(d.i!=null)st.pick=+d.i;
   else if(d.age)st.age=Math.max(1,Math.min(99,st.age+ +d.age));
   else if(d.p){if(st.me[d.p]===d.v)delete st.me[d.p];else st.me[d.p]=d.v}
   else if(d.step)st.step=d.step;else if(d.part){st.part=d.part;st.open=null}
   else if(d.open)st.open=st.open===d.open?null:d.open;
   else if(d.kase){st.kase=+d.kase;top=!!d.top}
   else if(d.demo)st.me={...D.demo};else if(d.clear){st.me={};st.step=D.parts[0].k;top=true}
   else if(d.ans!=null){st.q.p=d.ans;st.n++;if(d.ans===st.q.a)st.ok++}else if(d.next)ask(m);
   save();
   // 重画后把焦点放回同一个按钮，横向标签保持原来的位置
   const sel=[...b.attributes].filter(a=>a.name.startsWith('data-')).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join(''),bars=()=>[...el.querySelectorAll('.fp-tabs2,.fp-dots')],sx=bars().map(x=>x.scrollLeft);
   draw();bars().forEach((x,i)=>{x.scrollLeft=sx[i]||0;const on=x.querySelector('[aria-pressed=true]');if(on&&(on.offsetLeft<x.scrollLeft||on.offsetLeft+on.offsetWidth>x.scrollLeft+x.clientWidth))x.scrollLeft=on.offsetLeft-20});
   (el.querySelector('[data-next]')||el.querySelector('button'+sel))?.focus({preventScroll:true});
   if(top&&el.getBoundingClientRect().top<0)el.scrollIntoView()};
  el.oninput=e=>{if(e.target.id==='face-age'){st.age=+e.target.value;save();const y=el.querySelector('#face-yr');y.innerHTML=m.yearCard(st,tag);el.querySelector('.fp-pic').innerHTML=m.pic(st);api?.gloss?.(y)}};
  draw()}
 return{title:D.name,terms:D.terms,views:VIEWS.map(([id,t,f])=>({id,t,mount:(el,api)=>mount(el,api,f)}))}}
return{make,layerOf,label,story,reading};
})();
