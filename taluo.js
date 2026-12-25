// 塔罗模块。先载入 tarot-data.js，再载入本文件。对外只有 window.TAROT
window.TAROT=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const SUIT=[['权杖','w'],['圣杯','c'],['宝剑','s'],['星币','p']],RANK=['王牌','二','三','四','五','六','七','八','九','十','侍从','骑士','王后','国王'];
const THEME={m:'重大选择',w:'行动与意愿',c:'感情与关系',s:'思维与表达',p:'工作、财务等实际事务'};
const CARDS=window.TAROT_DATA.map((r,i)=>{const [n,pic,kw,u,x,yes,no,fix,wu,wr,diff,en,eu,er]=r,g=i<22?'m':SUIT[Math.floor((i-22)/14)][1],k=i<22?i:(i-22)%14;
 return{i,g,k,n:n||SUIT[Math.floor((i-22)/14)][0]+RANK[k],pic,kw:kw.split('、'),u,x,yes,no,fix,wu,wr,diff,en,eu,er}});
const id=(g,k)=>g==='m'?k:22+'wcsp'.indexOf(g)*14+k-1; // 小牌 k 从 1 数
// ---- 图 ----
const face=(i,rev,cls='')=>{const c=CARDS[i],cols=c.g==='m'?6:7,rows=c.g==='m'?4:2,x=c.k%cols,y=Math.floor(c.k/cols);
 return `<span class="tr-card ${rev?'rev':''} ${cls}" role="img" aria-label="${c.n}${rev?'，逆位':''}" style="background-image:url(tarot-${c.g}.webp);background-size:${cols*100}% ${rows*100}%;background-position:${x/(cols-1)*100}% ${y/(rows-1)*100}%"></span>`};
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
const TOPIC={做事:['此事现状如何，阻碍何在，可以采取什么行动？','此事最近一次停顿的原因是什么？'],关系:['双方关系现状如何，阻碍何在，可以采取什么行动？','最近一次感到不适是在哪一天，因哪句话而起？'],学习:['学习现状如何，阻碍何在，可以采取什么行动？','最近一次学习中断，停在哪一部分？'],自己:['近期状态如何，阻碍何在，可以采取什么行动？','本周哪一天的情形与此牌最为接近？']};
const TN={做事:'事务',关系:'关系',学习:'学习',自己:'自身'}; // 显示用；存档仍用原来的键
const POS=['现状','阻碍','建议方向'],PD=['当前的情形','妨碍进展的因素','可以先采取的行动'];
const nm=c=>`<b>${CARDS[c.i].n}${c.rev?'（逆位）':''}</b>`;
const state=c=>c.rev?CARDS[c.i].x:CARDS[c.i].u,todo=c=>c.rev?CARDS[c.i].fix:CARDS[c.i].yes;
function posText(c,p){const d=CARDS[c.i];
 if(p===0)return[`${state(c)}。`,c.rev?'逆位，取牌义受阻的一面':'正位，取牌义顺畅的一面'];
 if(p===1)return[`${d.x}。`,c.rev?'“阻碍”位置取牌义受阻的一面；此牌又为逆位，程度较重':'“阻碍”位置一律取牌义受阻的一面，正位也是如此'];
 return[`${todo(c)}。`,c.rev?'逆位，先处理受阻之处，再继续推进':'“建议方向”位置将牌义转为具体行动']}
function story(cs,t){
 if(cs.length===1)return `今日所得为${nm(cs[0])}：${state(cs[0])}。此牌对应的方面是${THEME[CARDS[cs[0].i].g]}。建议：${todo(cs[0])}。`;
 const[a,b,c]=cs,[A,B,C]=cs.map(x=>CARDS[x.i].g),big=[A,B,C].filter(g=>g==='m').length,rv=cs.filter(x=>x.rev).length;
 return `现状为${nm(a)}：${state(a)}。阻碍为${nm(b)}：${CARDS[b.i].x}。${A===B?`两张牌同属${THEME[A]}，现状与阻碍出自同一方面。`:`现状涉及${THEME[A]}，阻碍则在于${THEME[B]}。`}建议方向为${nm(c)}：${todo(c)}。${B===C?'建议与阻碍同属一个方面，可直接由此着手。':`因此可先从${THEME[C]}入手，再处理${THEME[B]}方面的阻碍。`}${big>1?`三张${big===3?'均为':'中有两张'}大牌，传统上视为涉及方向的议题，建议留出数日考虑。`:big===0?'三张均为小牌，所涉为日常可以调整的事项。':''}${rv>1?'逆位有两张以上，建议先处理受阻之处，再增加投入。':''}`}
const yesno=(y,n)=>`<div class="tr-yn"><div><b>建议</b><p>${y}。</p></div><div><b>避免</b><p>${n}。</p></div></div>`;
const deep=c=>`<details class="tr-more"><summary>补充说明</summary><p><b>韦特原书的正位：</b>${c.wu}。</p><p><b>韦特原书的逆位：</b>${c.wr}。</p>${c.diff?`<p><b>不同说法：</b>${c.diff}</p>`:''}<p class="tr-k" lang="en">${esc(c.eu)}${c.er?'<br>Reversed: '+esc(c.er):''}</p><p class="tr-k">英文出自韦特《塔罗图解》（The Pictorial Key to the Tarot，1910）。上文释义依现代通行读法写成，与韦特原义并非处处一致。</p></details>`;

// ---- 抽牌 ----
function draw(el,api){const S=load(api);let deck=null,picks=[],cur=0,noted=false;const G=()=>api.gloss?.(el);
 const setup=()=>{deck=null;el.innerHTML=`<div class="tr"><div class="tr-w"><h2>抽牌</h2><p>先确定一个问题，再抽牌，并将各牌连贯解读。</p>${S.done.length?'':'<p><button data-ln="1">初次使用，可先阅读入门八节</button></p>'}
  <div class="tr-demo">${[id('p',8),id('c',4),id('w',3)].map((i,k)=>fig(i,0,POS[k])).join('')}</div>
  <h3>问题类别</h3><div class="tr-chips">${Object.keys(TOPIC).map(t=>`<button data-t="${t}" aria-pressed="${t===S.t}">${TN[t]}</button>`).join('')}</div>
  <p class="tr-ask">${S.n===3?TOPIC[S.t][0]:'今日在“'+TN[S.t]+'”方面，有哪些事项值得留意？'}</p>
  <h3>抽牌张数</h3><div class="tr-chips"><button data-n="1" aria-pressed="${S.n===1}">一张：当日参考</button><button data-n="3" aria-pressed="${S.n===3}">三张：分析一件事</button></div>
  <div class="tr-chips"><button data-rv="1" aria-pressed="${S.rv}">${S.rv?'✓ 已启用逆位':'启用逆位（建议熟悉正位后使用）'}</button></div>
  <button class="tr-go tr-big" data-go="1">洗牌</button>
  ${S.last?'<button class="tr-big" data-last="1">查看上次结果</button>':''}
  ${S.log.length?`<details class="tr-more"><summary>记录（${S.log.length}）</summary>${S.log.map((d,k)=>`<div class="tr-log"><div class="tr-mini">${d.c.map(c=>face(c.i,c.rev)).join('')}</div><div><p class="tr-k">${esc(d.d||'')}　${TN[d.t]}</p><p>${d.p?'计划：'+esc(d.p):'未填写计划'}</p><div class="tr-chips"><button data-lk="${k}" data-v="像" aria-pressed="${d.o==='像'}">与后来相符</button><button data-lk="${k}" data-v="不像" aria-pressed="${d.o==='不像'}">与后来不符</button></div></div></div>`).join('')}</details>`:''}
  </div></div>`;G()};
 const pick=()=>{const left=S.n-picks.length;el.innerHTML=`<div class="tr"><div class="tr-w"><h2>${left===S.n?'请选择':'请再选择'} ${left} 张</h2><p class="tr-ask">${S.n===3?TOPIC[S.t][0]:'今日有哪些事项值得留意？'}</p><div class="tr-fan">${deck.slice(0,12).map((c,k)=>{const o=picks.indexOf(k);return `<button data-pk="${k}" ${o>=0?'disabled':''} aria-label="第 ${k+1} 张${o>=0?'，已选':''}">${back()}${o>=0?`<i>${o+1}</i>`:''}</button>`}).join('')}</div><p class="tr-k">牌序已随机排列，选择任意一张，概率相同。</p></div></div>`};
 const show=()=>{const d=S.last,cs=d.c,one=cs.length===1,c=cs[cur],C=CARDS[c.i],end=cs[cs.length-1],E=CARDS[end.i],t=one?[`${state(c)}。`,c.rev?'逆位，取牌义受阻的一面':'正位，取牌义顺畅的一面']:posText(c,cur);
  el.innerHTML=`<div class="tr"><div class="tr-w"><p class="tr-ask">${one?`今日在“${TN[d.t]}”方面，有哪些事项值得留意？`:TOPIC[d.t][0]}</p>
  <div class="tr-row ${one?'one':''}">${cs.map((x,k)=>`<button data-c="${k}" aria-pressed="${k===cur}">${face(x.i,x.rev)}<span><small>${one?'今日':POS[k]}</small>${CARDS[x.i].n}${x.rev?'<small>逆位</small>':''}</span></button>`).join('')}</div>
  <div class="tr-say"><h3>${one?'':POS[cur]+'：'}${C.n}</h3><p class="tr-kw">${C.kw.join('　')}</p><p>${C.pic}</p><p><b>${t[0]}</b></p><p class="tr-k">依据：${t[1]}。</p>${deep(C)}</div>
  <div class="tr-sum"><b>综合解读</b><p>${story(cs,d.t)}</p></div>
  ${yesno(todo(end),E.no)}
  <p>对照问题：${TOPIC[d.t][1]}</p>
  ${noted?'<p class="tr-ok" role="status">已保存，可在抽牌首页查看。</p>':`<label class="tr-lab">计划采取的一项行动<input id="tr-plan" maxlength="60" autocomplete="off" placeholder="例如：周三晚间致电对方"></label><button data-note="1">保存记录，日后对照</button>`}
  <div class="tr-nav"><button class="tr-go" data-again="1">重新抽牌</button></div>
  <p class="tr-k">牌由程序随机抽取。塔罗预知未来并无科学依据，仅可作为整理思路的参考；健康、投资与法律问题请咨询专业人士。</p></div></div>`;G()};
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

// ---- 入门八节 ----
const three=(a,cap)=>`<div class="tr-three">${a.map((i,k)=>fig(i,0,cap?.[k])).join('')}</div>`;
const chips=(k,l,v)=>`<div class="tr-chips">${l.map(([a,t])=>`<button data-k="${k}" data-v="${a}" aria-pressed="${String(v)===String(a)}">${t}</button>`).join('')}</div>`;
const SPOT=[[55,14,'仰首','视线朝向天空，未注意脚下，既可解作“轻快”，也可解作“疏忽”。'],[17,31,'行囊','携带的物品很少，既表示轻装，也表示准备有限。'],[88,33,'白花','手持白玫瑰，通常解作单纯的心意。'],[82,82,'小狗','在脚旁跃起，可解作提醒，也可解作陪伴。'],[45,92,'悬崖边缘','前方已无道路，表示新的开始带有风险。']];
const NUM=['开端','对立与平衡','初步成果','稳定','冲突','恢复','停顿与评估','加速或离开','接近终点，独自面对','完成与更替'];
const STEPS=[
{t:'大牌与小牌',s:{g:'m'},v:s=>chips('g',[['m','大牌 22 张'],['x','小牌 56 张']],s.g)+(s.g==='m'?three([0,10,21])+'<p>表示<b>重大主题</b>，如开始、转变、完成。正式名称为大阿卡那。</p>':three([id('w',2),id('c',2),id('p',2)])+'<p>表示<b>日常事务</b>，如行动、感情、沟通与生计。正式名称为小阿卡那。</p>'),
 q:['三张均为小牌时，通常表示什么？',['日常中可以调整的事项','影响一生的重大转折','当日应当避免外出'],0,'小牌对应日常事务，调整某一做法即可带来变化。'],
 m:'<p>塔罗在 15 世纪的意大利原为纸牌游戏，用于占卜的明确记录始见于 18 世纪。</p><p>本工具采用 1909 年由韦特设计、史密斯绘制的版本，其中每张小牌均有情景画面，便于初学。较早的马赛牌，小牌大多只绘花色与数目。</p>'},
{t:'先观察画面，再记忆牌义',s:{p:0},v:s=>`<div class="tr-spot">${face(0)}${SPOT.map((p,k)=>`<button data-k="p" data-v="${k}" aria-pressed="${k===s.p}" aria-label="${p[2]}" style="left:${p[0]}%;top:${p[1]}%"><i>${k+1}</i></button>`).join('')}</div><p class="tr-tip"><b>${SPOT[s.p][2]}</b>　${SPOT[s.p][3]}</p><p>点击图中数字查看说明。五处细节合起来，即为“愚者”的含义：<b>以轻快的心态开始一件尚无把握的事</b>。</p>`,
 q:['初次见到一张陌生的牌，应首先做什么？',['描述图中人物的动作','立即查阅含义的好坏','再抽一张作为替代'],0,'先描述画面：人物、地点、动作与神情。牌义大多由画面而来。'],
 m:'<p>图中各元素的含义并非全部有出处。韦特提及悬崖、小狗、花与行囊，但没有逐一规定其象征意义。上述读法为现代常见的解释。</p>'},
{t:'四种花色与对应方面',s:{g:'w'},v:s=>chips('g',SUIT.map(x=>[x[1],x[0]]),s.g)+three([1,6,10].map(k=>id(s.g,k)))+`<p>${{w:'<b>权杖：行动。</b>木杖萌发新叶，表示行动的意愿。',c:'<b>圣杯：感情。</b>杯用于盛水，表示内心的感受。',s:'<b>宝剑：思维与表达。</b>剑可以分割，也可以伤人。',p:'<b>星币：实际事务。</b>包括钱财、工作、技艺与生计。'}[s.g]}</p>`,
 q:['抽到两张宝剑，应首先考虑哪一方面？',['思维与表达','收入与支出','双方的感情'],0,'宝剑对应思维与表达，可先检查是否思虑过多，或表述不清。'],
 m:'<p>四种花色常与四种元素对应：权杖为火，圣杯为水，宝剑为风，星币为土。这一对应出自 19 世纪末的金色黎明会，现为多数人采用。</p>'},
{t:'数字的阶段含义',s:{n:1,g:'c'},v:s=>chips('g',SUIT.map(x=>[x[1],x[0]]),s.g)+`<div class="tr-one">${fig(id(s.g,s.n),0)}</div><label class="tr-lab">数字一至十<input type="range" min="1" max="10" value="${s.n}" data-r="n"></label><p class="tr-tip"><b>${s.n}：${NUM[s.n-1]}</b>　${CARDS[id(s.g,s.n)].u}。</p>`,
 q:['数字五的牌通常表示什么？',['冲突','开端','圆满结束'],0,'四种花色的数字五均带有不安定的成分。可拖动上方滑块，并切换花色进行比较。'],
 m:'<p>以数字表示阶段，是便于记忆的现代讲法，韦特的占卜义并没有如此统一。两者不一致时，以画面为准。例如圣杯六表示温暖的回忆，无需套用数字含义。</p>'},
{t:'四种人物牌',s:{k:11,g:'w'},v:s=>chips('k',[[11,'侍从'],[12,'骑士'],[13,'王后'],[14,'国王']],s.k)+three(['w','c','s','p'].map(g=>id(g,+s.k)))+`<p>${{11:'<b>侍从：初学阶段。</b>具有好奇心，经验尚浅。',12:'<b>骑士：行动阶段。</b>富有动力，有时失之过急。',13:'<b>王后：照料与维护。</b>使该方面得到滋养。',14:'<b>国王：决断与管理。</b>使该方面保持秩序。'}[s.k]}</p>`,
 q:['“宝剑骑士”可以如何解读？',['言辞迅速而尖锐','逐步积累钱财','安静地照顾他人'],0,'宝剑对应思维与表达，骑士对应行动阶段，两者结合，表示迅速而直接的表达。'],
 m:'<p>人物牌可以解作身边的某个人，也可以解作本人的一种处事方式。韦特多描述为具有某种外貌的人物，现代读法多解作处事方式。本工具采用后者，与性别、年龄无关。</p>'},
{t:'逆位的读法',s:{r:0},v:s=>chips('r',[[0,'正位'],[1,'逆位']],s.r)+`<div class="tr-one">${fig(id('w',10),+s.r)}</div><p class="tr-tip"><b>${+s.r?'逆位：受阻的一面':'正位：顺畅的一面'}</b>　${+s.r?CARDS[id('w',10)].x:CARDS[id('w',10)].u}。</p>`,
 q:['抽到逆位时，较为适当的处理是什么？',['检查受阻之处，并先行处理','立即重新抽牌','视为必然发生不利的事'],0,'逆位不等于负面，仅提示牌义未能顺畅发挥。'],
 m:'<p>逆位至少有三种读法：含义减弱、转向反面、作用转向内在。也有人完全不采用逆位。本工具统一解作“受阻的一面”，初学时可以暂不启用。</p><p>韦特书中多数牌列有逆位含义，圣杯二例外：占卜义正文没有列出，仅在补充牌义中写有“激情”。</p><p>部分牌的正位含义已较为沉重，例如宝剑十，不少人将其逆位解作“逐步好转”。韦特则写作“益处”，但并不长久。</p>'},
{t:'提问的方法',s:{i:0},v:s=>{const Q=[['对方会回来吗？','双方关系的阻碍何在，我可以先采取什么行动？','将“他人是否会”改为“自己可以做什么”。'],['我能否通过考试？','复习的阻碍何在，本周应先补习哪一部分？','将“能否”改为“本周的行动”。'],['是否应当辞职？','留任与离职，各需先查明哪些情况？','牌不能代替本人作决定，但有助于列出需要查明的事项。']][s.i];return chips('i',[[0,'感情'],[1,'考试'],[2,'工作']],s.i)+`<div class="tr-qa"><p><small>难以解读的提问</small>${Q[0]}</p><p class="on"><small>便于解读的提问</small>${Q[1]}</p></div><p>${Q[2]}</p>`},
 q:['下列哪个问题适合用于抽牌？',['本周如何与同事明确分工？','我何时能够致富？','我的身体是否患病？'],0,'提问应针对自己可以采取的行动。身体不适请就医，塔罗无法用于诊断。'],
 m:'<p>健康、投资与诉讼不适合以塔罗决定。为不在场的人抽牌，所得也只反映提问者自身的看法。</p><p>同一问题不建议在一日之内反复抽取。可先按结果实行数日，再作对照。</p>'},
{t:'牌位对牌义的影响',s:{p:0},v:s=>{const c={i:id('w',8),rev:false},t=posText(c,+s.p);return `<div class="tr-one">${fig(c.i,0)}</div>`+chips('p',POS.map((x,k)=>[k,x]),s.p)+`<p class="tr-tip"><b>${PD[s.p]}</b><br>${t[0]}</p><p>同一张牌处于不同位置，解读的角度随之改变。</p>`},
 q:['含义积极的牌位于“阻碍”时，应如何解读？',['考察其过度时的影响','视为没有阻碍','更换一张牌'],0,'积极的因素一旦过度，也可能成为阻碍。'],
 m:'<p>“现状、阻碍、建议方向”是现代常用的三张牌阵，并非古法。韦特书中最著名的是十张的凯尔特十字，各位置依次为：当前情形、阻碍、目标、根基、过去的影响、将来的影响、本人、环境、希望或忧虑、结果。建议熟悉三张牌阵之后再学习。</p>'}];
function learn(el,api){const S=load(api);let at=null,st=null,ans=null,ord=null;
 const list=()=>{const n=STEPS.findIndex((_,i)=>!S.done.includes(i));el.innerHTML=`<div class="tr"><div class="tr-w"><h2>入门八节</h2><p>每节讲解一个要点，并附一道练习题。</p><ol class="tr-list">${STEPS.map((x,i)=>`<li><button data-s="${i}" class="${i===n?'nx':''}"><b>${S.done.includes(i)?'✓':i+1}</b>${x.t}</button></li>`).join('')}</ol></div></div>`};
 const step=()=>{const x=STEPS[at],ok=ans!==null;el.innerHTML=`<div class="tr"><div class="tr-w tr-nar"><p><button class="tr-lk" data-s="list">全部八节</button>　第 ${at+1} 节</p><h2>${x.t}</h2>${x.v(st)}<details class="tr-more"><summary>补充说明</summary>${x.m}</details>
  <div class="tr-quiz"><h3>${x.q[0]}</h3><div class="tr-opts">${ord.map(k=>`<button data-a="${k}" ${ok?'disabled':''} class="${ok?k===x.q[2]?'ok':k===ans?'no':'':''}">${x.q[1][k]}</button>`).join('')}</div><div aria-live="polite">${ok?`<p><b>${ans===x.q[2]?'回答正确。':'回答有误。'}</b>${x.q[3]}</p><button class="tr-go" data-s="${at<STEPS.length-1?at+1:'end'}">${at<STEPS.length-1?'下一节：'+STEPS[at+1].t:'阅读完整示例'}</button>`:''}</div></div></div></div>`;api.gloss?.(el)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
  if(d.s==='list'){at=null;list();scrollTo(0,0)}else if(d.s==='end')location.hash='tarot-cases';
  else if(d.s){at=+d.s;st={...STEPS[at].s};ans=null;ord=shuf([0,1,2]);step();scrollTo(0,0)}
  else if(d.k){st[d.k]=isNaN(d.v)?d.v:+d.v;step();el.querySelector(`[data-k="${d.k}"][data-v="${d.v}"]`).focus({preventScroll:true})}
  else if(d.a){ans=+d.a;if(!S.done.includes(at)){S.done.push(at);const n=load(api);n.done=S.done;save(api,n)}step()}};
 el.oninput=e=>{const k=e.target.dataset.r;if(!k)return;st[k]=+e.target.value;const c=id(st.g,st.n);el.querySelector('.tr-one').innerHTML=fig(c,0);el.querySelector('.tr-tip').innerHTML=`<b>${st.n}：${NUM[st.n-1]}</b>　${CARDS[c].u}。`};
 list()}

// ---- 示例：从提问到对照 ----
const EX=[
{t:'是否更换工作',who:'小林从事设计三年，近期多次考虑辞职。',q0:'我是否应当辞职？',q1:'更换工作一事现状如何，阻碍何在，可以采取什么行动？',
 c:[{i:id('p',8)},{i:id('c',4)},{i:id('w',3)}],
 see:['工匠低头逐一雕刻星币，对应小林长期专注于磨炼技艺。','青年抱臂而坐，未注意递来的杯子，对应小林缺乏兴趣，也未留意新的可能。','男子立于高处目送船只远航，对应先了解外界情况，并放出求职的意向。'],
 link:['前两张的人物均低头，第三张的人物<b>望向远处</b>，视线由内转向外。','星币对应工作，圣杯对应感受，权杖对应行动：<b>技艺并无问题，倦怠来自感受，需要以行动改善</b>。','三张均为小牌，所涉为可以调整的事项，尚未到必须离职的程度。'],
 say:'小林技艺扎实，数年的积累具有价值。倦怠的原因在于长期专注于手头工作，未留意外部的机会。因此，当前的首要行动并非立即辞职，而是先了解外部职位及其要求，掌握情况之后再决定去留。',
 y:'本周约请一位在目标公司任职的人交谈二十分钟，询问三个问题：日常工作内容、最缺少的人才、最常遇到的困难',n:'本周提交辞呈，或在深夜浏览招聘信息',
 alt:'圣杯四也可解作“需要休息”。若小林已连续加班两个月，这一读法更为贴切，首要行动则改为先休息两日。',
 back:'两周后对照：是否已经交谈？交谈之后，更倾向于离职还是留任？以一句话记录即可。'},
{t:'与朋友关系疏远',who:'小周与好友已三周没有联系。',q0:'对方是否仍视我为朋友？',q1:'双方关系现状如何，阻碍何在，可以采取什么行动？',
 c:[{i:id('s',2)},{i:id('c',5)},{i:id('c',11)}],
 see:['女子蒙眼，双剑交叉于胸前，对应双方均在等待对方先开口。','人物注视倾倒的三只杯，未见身后的两只，对应小周反复回想那次争吵。','一条鱼自杯中探出，青年好奇地与其相视，对应以温和的问候重新开始。'],
 link:['第一张的人物蒙眼，第二张低头，第三张<b>注视对方</b>，变化在于是否愿意正视。','后两张均为圣杯：<b>阻碍与建议同属感情方面</b>，无需以争论分出胜负。','杯子由倾倒变为持于手中，表示双方仍有可以延续的情谊。'],
 say:'目前的沉默源于双方的戒备，并不等于感情消失。小周的阻碍在于反复回想争吵，忽视了多年情谊中仍然留存的部分。建议暂不追究对错，先以简短的问候恢复联系，使对方便于回应。',
 y:'当日发送一句只询问近况的话，例如“你上次提到的考试，结束了吗？”',n:'在第一句中提及争吵，或以长篇信息作解释',
 alt:'韦特将宝剑二解释为“武装中的和睦”。依此读法，双方是以默契暂时保持距离，可以再等待数日，并非关系恶化。',
 back:'记录对方的回应，没有回应也应记录。塔罗无法得知对方的想法，只有对方本人知道。'},
{t:'如何解读“死神”',who:'阿清经营网店一年，日益疲惫。',q0:'网店会倒闭吗？',q1:'网店现状如何，阻碍何在，可以采取什么行动？',
 c:[{i:id('w',10),rev:true},{i:13},{i:14}],
 see:['抱持十根木杖的人物呈倒置，对应阿清的负担已超出能力。','白马前行，远处旭日初升，对应某一阶段应当结束，而阿清尚未接受。','天使在两杯之间缓缓倾注，对应逐步调整，无需一次全部改变。'],
 link:['由“负担过重”至“结束”再至“调和”，<b>三张构成连续的过程</b>。','后两张为大牌：<b>问题不限于疲劳，经营方式也需要调整</b>。','死神位于“阻碍”，所指为“未能结束”，并不表示有人遭遇不幸。'],
 say:'阿清的疲惫源于独自承担全部事务，部分工作已难以维持。真正的阻碍在于应当结束的部分迟迟未予结束。网店无需全部关闭，可先停止收益最低的部分，将节省的时间用于希望继续的部分。',
 y:'列出全部商品，停售最耗费时间而销量最低的三种，并在店内公告',n:'继续为这三种商品进货，或当晚决定关店',
 alt:'也有人将权杖十逆位解作“正在卸下负担”，即情况好转。依此读法，阿清已经开始放下部分工作，只是尚未承认。两种读法所得的下一项行动相同。',
 back:'一个月后对照：停售三种商品之后，每日节省多少时间？这些时间用于何处？'}];
const EN=['提问','抽牌','观察画面','寻找关联','综合解读','事后对照'];
function cases(el,api){let k=0,s=0;
 const render=()=>{const x=EX[k],row=`<div class="tr-row">${x.c.map((c,i)=>`<div>${face(c.i,c.rev)}<span><small>${POS[i]}</small>${CARDS[c.i].n}${c.rev?'<small>逆位</small>':''}</span></div>`).join('')}</div>`;
  const body=[()=>`<p>${x.who}</p><div class="tr-qa"><p><small>最初的提问</small>${x.q0}</p><p class="on"><small>修改后的提问</small>${x.q1}</p></div><p>修改之后，解读才能指向本人可以采取的行动。</p>`,
   ()=>`${row}<p>先确定三个位置的含义，再抽牌。抽取之后不更换，也不补抽。</p>`,
   ()=>x.c.map((c,i)=>`<div class="tr-see"><div>${face(c.i,c.rev)}</div><div><small>${POS[i]}</small><h3>${CARDS[c.i].n}${c.rev?'（逆位）':''}</h3><p>${x.see[i]}</p></div></div>`).join(''),
   ()=>`${row}<ul class="tr-ul">${x.link.map(l=>`<li>${l}</li>`).join('')}</ul>`,
   ()=>`${row}<div class="tr-sum"><p>${x.say}</p></div>${yesno(x.y,x.n)}<details class="tr-more"><summary>另一种读法</summary><p>${x.alt}</p></details>`,
   ()=>`<div class="tr-sum"><p>${x.back}</p></div><p>相符与不符之处均应记录。若只记住相符的结果，会高估解读的准确程度。</p><button class="tr-go tr-big" data-go="1">开始抽牌</button>`][s]();
  el.innerHTML=`<div class="tr"><div class="tr-w tr-nar"><h2>完整示例</h2><div class="tr-chips">${EX.map((y,i)=>`<button data-x="${i}" aria-pressed="${i===k}">${y.t}</button>`).join('')}</div><p class="tr-k">人物为虚构，牌面经过选定，仅用于说明读法。</p>
  <div class="tr-dots" role="group" aria-label="小节">${EN.map((t,i)=>`<button data-st="${i}" aria-current="${i===s}" aria-label="第 ${i+1} 节，${t}">${i+1}</button>`).join('')}</div><h3 class="tr-h">${s+1}. ${EN[s]}</h3>${body}
  <div class="tr-nav">${s?`<button data-st="${s-1}">上一项</button>`:'<span></span>'}${s<5?`<button class="tr-go" data-st="${s+1}">下一项：${EN[s+1]}</button>`:k<EX.length-1?`<button data-x="${k+1}">下一个示例</button>`:''}</div></div></div>`;api.gloss?.(el)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.go){location.hash='tarot-draw';return}if(d.x){k=+d.x;s=0}else if(d.st)s=+d.st;else return;render();scrollTo(0,0)};
 render()}

// ---- 牌库 ----
function lib(el,api){let g='m',cur=null,rev=false;
 const list=()=>{el.innerHTML=`<div class="tr"><div class="tr-w"><h2>78 张牌</h2>${chips('g',[['m','大牌'],...SUIT.map(x=>[x[1],x[0]])],g)}<div class="tr-grid">${CARDS.filter(c=>c.g===g).map(c=>`<button data-c="${c.i}">${face(c.i)}<b>${c.n}</b><small>${c.kw[0]}</small></button>`).join('')}</div>
  <details class="tr-more"><summary>牌面与牌义的出处</summary><p>牌面由帕梅拉·科尔曼·史密斯绘制，1909 年在伦敦出版，画家 1951 年去世。在美国，以及保护期为作者去世后 70 年的国家和地区（如英国），已属公版。本工具采用 1909 年早期版本的扫描图，而非 1971 年重新上色的版本。</p><p>韦特的牌义出自其 1910 年的著作，同属公版。释义、“建议”与“避免”由本工具依现代通行读法写成，没有单一出处；每张牌的“补充说明”列有韦特的原义与英文原文。</p></details></div></div>`;api.gloss?.(el)};
 const one=()=>{const c=CARDS[cur],a=CARDS.filter(x=>x.g===g),p=a.indexOf(c);el.innerHTML=`<div class="tr"><div class="tr-w"><p><button class="tr-lk" data-l="1">全部${g==='m'?'大牌':SUIT.find(x=>x[1]===g)[0]}</button></p><div class="tr-det"><div class="tr-one">${face(cur,rev)}<button data-r="1" aria-pressed="${rev}">${rev?'查看正位':'查看逆位'}</button></div><div><h2>${c.n}${g==='m'?` <small>第 ${c.k} 号</small>`:''}</h2><p class="tr-kw">${c.kw.join('　')}</p><p><small>画面</small>${c.pic}</p><p><small>${rev?'逆位，受阻的一面':'正位，顺畅的一面'}</small><b>${rev?c.x:c.u}。</b></p>${yesno(rev?c.fix:c.yes,c.no)}${deep(c)}</div></div>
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
  const T={m:'重大主题',w:'行动',c:'感情',s:'思维与表达',p:'实际事务'};
  el.innerHTML=`<div class="tr"><div class="tr-w tr-nar"><h2>${t===0?'此牌的主要含义是什么？':t===1?`哪一张牌表示“${c.kw[0]}”？`:'此牌对应哪一方面？'}</h2>${t===1?'':`<div class="tr-one">${face(c.i)}</div>`}
  <div class="tr-opts ${t===1?'pics':''}">${o.map((x,i)=>t===2?`<button data-a="${x}" ${d?'disabled':''} class="${cl(x)}">${T[x]}</button>`:`<button data-a="${x.i}" ${d?'disabled':''} class="${cl(x.i)}" ${t===1&&!d?`aria-label="第 ${i+1} 张"`:''}>${t===1?face(x.i)+(d?`<span>${x.n}</span>`:''):x.kw[0]}</button>`).join('')}</div>
  <div aria-live="polite">${d?`<p><b>${p===(t===2?c.g:c.i)?'回答正确。':'回答有误。'}</b>${c.n}：${c.pic}主要含义为${c.kw.join('、')}。</p><button class="tr-go tr-big" data-nx="1">下一题</button>`:''}</div><p class="tr-k">${n?`已答 ${n} 题，答对 ${ok} 题。`:'请先观察图中人物的动作，再作选择。'}</p></div></div>`;api.gloss?.(el)};
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.nx){next();scrollTo(0,0);return}if(b.dataset.a){q.p=q.t===2?b.dataset.a:+b.dataset.a;n++;if(q.p===(q.t===2?q.c.g:q.c.i))ok++;render()}};
 next()}

const terms=[
{w:'塔罗',a:['塔罗牌'],d:'一副 78 张、绘有人物与情景的纸牌。',m:'15 世纪在意大利为纸牌游戏，18 世纪以后才逐渐用于占卜。'},
{w:'大阿卡那',a:['大牌'],d:'22 张具有专名的牌，如愚者、太阳，表示重大主题。',m:'“阿卡那”原义为秘密，通常简称大牌。'},
{w:'小阿卡那',a:['小牌'],d:'56 张分属四种花色的牌，表示日常事务。'},
{w:'花色',d:'小牌的四个类别：权杖、圣杯、宝剑、星币。',m:'与扑克牌的黑桃、红心、方块、梅花作用相同。'},
{w:'权杖',d:'以木杖为标志的花色，对应行动与意愿。'},
{w:'圣杯',d:'以杯为标志的花色，对应感情与人际关系。'},
{w:'宝剑',d:'以剑为标志的花色，对应思维、表达与判断。'},
{w:'星币',a:['钱币','五角星'],d:'以五角星圆币为标志的花色，对应钱财、工作与技艺。'},
{w:'王牌',a:['首牌'],d:'每种花色的第一张，图中一只手自云中伸出，表示开端。',m:'英文为 Ace，因此也写作“圣杯 Ace”。'},
{w:'人物牌',a:['宫廷牌'],d:'侍从、骑士、王后、国王，每种花色四张，共 16 张。',m:'可以解作某个人，也可以解作一种处事方式。'},
{w:'侍从',d:'人物牌的第一级，表示初学阶段，好奇而经验尚浅。'},
{w:'正位',d:'抽出时牌面方向为正，取牌义顺畅的一面。'},
{w:'逆位',a:['倒放'],d:'抽出时牌面倒置，本工具取牌义受阻的一面。',m:'各家读法不同，也有人完全不采用。'},
{w:'牌阵',a:['摆法'],d:'预先规定各位置所问的内容，再依次放置抽出的牌。'},
{w:'现状',d:'作牌位名称时，指三张牌阵的第一个位置，表示当前情形。'},
{w:'阻碍',d:'作牌位名称时，指三张牌阵的第二个位置，表示妨碍进展的因素。'},
{w:'建议方向',d:'三张牌阵的第三个位置，表示可以先采取的行动。'},
{w:'韦特牌',a:['韦特'],d:'1909 年由韦特设计、史密斯绘制的塔罗牌，现今最为通行。',m:'韦特在 1910 年的著作中逐张讲解。小牌也绘有情景，便于依据画面解读。'},
{w:'史密斯',d:'帕梅拉·科尔曼·史密斯，韦特牌的绘制者。'},
{w:'马赛牌',d:'早于韦特牌的法国样式，小牌大多只绘花色与数目。'},
{w:'金色黎明会',a:['金色黎明'],d:'19 世纪末英国的神秘学团体，韦特与史密斯均曾加入。',m:'现代塔罗的许多对应关系，如花色配四元素，出自该会。'},
{w:'凯尔特十字',d:'使用十张牌的牌阵，见于韦特的著作，适合熟悉基础之后学习。'}];
return{title:'塔罗',views:[{id:'draw',t:'抽牌',mount:draw},{id:'learn',t:'入门',mount:learn},{id:'cases',t:'示例',mount:cases},{id:'lib',t:'牌库',mount:lib},{id:'quiz',t:'练习',mount:quiz}],terms,_t:{CARDS,story,posText,EX,STEPS}};
})();
