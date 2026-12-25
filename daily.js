// “每日”：把学到的用在自我认识和习惯上。不算每日吉凶，不作预测。
// ctx 由 app.js 提供：chart() 当前盘、demo() 是否示例、nextLesson()、go(hash)、startQuiz()、backup()、restore(text)
window.DAILY=ctx=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// [原句, 出处, 白话, 今天问自己]。大象传原句已核对
const SAY=[
['天行健，君子以自强不息','乾卦','天体运行不息，君子效法它，自觉努力，不断进步。','今天要推进哪一件事？'],
['地势坤，君子以厚德载物','坤卦','大地承载万物，君子以宽厚的德行容纳他人。','今天在哪一件事上可以更宽厚地待人？'],
['君子以见善则迁，有过则改','益卦','见到善行就学习，有过失就改正。','近来从他人身上学到了什么？'],
['君子以惩忿窒欲','损卦','克制愤怒，节制欲望。','近来什么情形容易引起不快？如何应对？'],
['君子以慎言语，节饮食','颐卦','言语谨慎，饮食有节。','今天有哪一句话可以说得更妥当？'],
['君子以言有物而行有恒','家人卦','言之有物，行之有恒。','哪一件事值得连续坚持？'],
['君子以顺德，积小以高大','升卦','循序修养，由细微积累而至高大。','今天可以完成哪一个小步骤？'],
['君子以反身修德','蹇卦','处境艰难时，反省自身，修养德行。','眼前的困难中，哪一部分可以由自己改变？'],
['君子以虚受人','咸卦','以谦虚的态度接纳他人。','今天可以认真听取谁的意见？'],
['君子以朋友讲习','兑卦','与朋友共同讨论学习。','近来所学可以与谁讨论？'],
['君子以多识前言往行，以畜其德','大畜卦','多了解前人的言论和行为，以积累德行。','近来所学的内容，哪一条可以付诸实践？'],
['君子以果行育德','蒙卦','以果断的行动培养德行。','哪一件考虑已久的事可以在今天开始？'],
['君子以裒多益寡，称物平施','谦卦','减多补少，权衡事物而公平施予。','近来的时间安排中，哪些过多，哪些不足？'],
['君子以思患而豫防之','既济卦','事情已成之时，仍考虑可能的隐患并预先防范。','哪一项疏漏可以提前避免？'],
['君子以恐惧修省','震卦','因警惧而自我修正和反省。','最近一次意外带来了什么经验？'],
['君子以自昭明德','晋卦','彰显自身光明的德行。','今天可以在何处发挥自己的长处？'],
['君子以思不出其位','艮卦','思虑不超出自己的职分。','当前最应专注的是哪一件事？'],
['君子以常德行，习教事','坎卦','保持德行，反复熟习教化之事。','哪一个习惯值得重新开始？'],
['君子以制数度，议德行','节卦','制定礼数法度，评议德行。','今天需要为哪一件事设定限度？'],
['君子以独立不惧','大过卦','独立而不畏惧。','哪一件事需要依据自己的判断来决定？'],
['君子以遏恶扬善','大有卦','抑制恶行，发扬善行。','今天可以肯定谁的优点？']];
// 五组十神。长处和不足用于自我反思，不是定论
const GRP={
 比劫:{g:['比肩','劫财'],w:'与日主同类，代表自主与同辈关系',good:'有主见，有担当，重情义',over:'不易采纳意见，或不便拒绝他人',do:['作决定之前，征求一个人的意见','有人提出请求时，先确认时间再答复','肯定一位同事或朋友的长处']},
 食伤:{g:['食神','伤官'],w:'由日主所生，代表表达与才艺',good:'善于表达，有创意',over:'发言过快，或开始较多而完成较少',do:['发言之前停顿三秒','完成一件已经开始的事','写下一个想法，次日再决定是否实行']},
 财:{g:['正财','偏财'],w:'受日主所克，代表实务与资源',good:'务实，善于安排',over:'事务过多，或过于计较得失',do:['留出二十分钟，不安排任何事务','为家人或朋友做一件事','把当天的事项减为三件']},
 官杀:{g:['正官','七杀'],w:'克制日主，代表责任与规范',good:'负责，守信，能承受压力',over:'要求过严，担心出错',do:['删去一项不必要的事务','完成一件事后，记录自己做得好的部分','到预定时间即停止工作']},
 印:{g:['正印','偏印'],w:'生助日主，代表学习与支持',good:'好学，沉稳，善于体谅',over:'思考多而行动少，或有意见而不说明',do:['把所学的一点用于实际','主动说明一个意见','选定一件事，立即开始五分钟']}};
const pad=n=>String(n).padStart(2,'0'),key=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const back=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return key(d)};
const cn=k=>{const[y,m,d]=k.split('-').map(Number);return `${m}月${d}日 周${'日一二三四五六'[new Date(y,m-1,d).getDay()]}`};
let api,habitEdit=false,dlK=null,dlOpen=false;
const days=()=>{const x=api.get('day');return x&&typeof x==='object'?x:{}},habit=()=>api.get('habit')||'';
const put=(k,o)=>{const x=days();api.set('day',{...x,[k]:{...x[k],...o}})};
// 最突出的两组和最少的一组，和“解读”用同一种算法
function rank(){const c=ctx.chart(),K=['比劫','食伤','财','官杀','印'],at=i=>rolesOf(c,i).map(k=>`${spot(k)}的“${chOf(c,k)}”`);
 return[...power(c).role].sort((a,b)=>b.s-a.s).map(r=>({k:K[r.i],i:r.i,s:r.s,at:at(r.i)}))}
function now(el){
 const k=key(),d=days()[k]||{},h=habit(),nl=ctx.nextLesson(),[y,m,dd]=k.split('-').map(Number),s=SAY[Math.floor(Date.UTC(y,m-1,dd)/864e5)%SAY.length],qn=Math.min(d.q||0,5);
 const n=(d.l?1:0)+(qn>=5?1:0)+(d.h?1:0);
 el.innerHTML=`<div class="red day-top"><div class="wrap"><p>${cn(k)}</p><p class="han day-say">${s[0]}</p><p>《周易》${s[1]}。${s[2]}</p></div></div>
 <div class="band"><div class="wrap">${window.DAYLUCK?DAYLUCK.html(ctx.chart(),k,dlK||k,{demo:ctx.demo(),open:dlOpen,y:days()[dlK||k]?.y}):''}<h2>今日计划</h2><p class="k">共三项，可以只完成其中一部分。</p>
 <div class="day-list">
 <div class="day-it ${d.l?'ok':''}"><b class="day-ck">${d.l?'✓':'1'}</b><div><h3>学习</h3><p>${d.l?'今日已完成。':nl?`第 ${nl.n} 节：${nl.t}`:'入门七节已完成，可以阅读名人案例。'}</p></div><button ${d.l?'':'class="go"'} data-act="learn">${d.l?'复习':'开始'}</button></div>
 <div class="day-it ${qn>=5?'ok':''}"><b class="day-ck">${qn>=5?'✓':'2'}</b><div><h3>练习五题</h3><p>${qn>=5?`今日已练习 ${d.q} 题。`:`${qn} / 5，内容限于已学部分。`}</p></div><button ${qn>=5?'':'class="go"'} data-act="quiz">${qn>=5?'继续':'开始'}</button></div>
 <div class="day-it ${d.h?'ok':''}"><b class="day-ck">${d.h?'✓':'3'}</b><div><h3>实践</h3><p>${h?esc(h):'尚未选定。可以从“自我认识”中选择一项。'}</p></div>${h?`<button ${d.h?'':'class="go"'} data-act="did">${d.h?'撤销':'已完成'}</button>`:'<button class="go" data-act="self">选择</button>'}</div>
 </div>${n===3?'<div class="mine"><b>今日三项均已完成。</b></div>':''}
 ${h&&!habitEdit?'<div class="chips"><button data-act="edit">更换实践内容</button></div>':''}${habitEdit?`<div class="day-edit"><label for="day-own">填写实践内容</label><input id="day-own" maxlength="40" value="${esc(h)}"><div class="chips"><button class="go" data-act="own">确定</button><button data-act="self">从建议中选择</button></div></div>`:''}
 <h2 style="margin-top:34px">每日记录</h2><label for="day-t">${s[3]}</label><textarea id="day-t" data-k="${k}" maxlength="500" rows="3" placeholder="也可以记录今天完成得较好的事，以及需要改进的地方。">${esc(d.t)}</textarea><p class="k" id="day-s">${d.t?'已保存':'内容自动保存，只存在本设备。'}</p>
 <p class="k">本页内容供学习和自我反思使用，不预测吉凶。</p></div></div>`}
function self(el){
 const r=rank(),like=api.get('like')||{},h=habit(),demo=ctx.demo(),low=r[r.length-1];
 const card=(x,why)=>{const g=GRP[x.k],a=like[x.k];return `<div class="day-card"><h3>${ROLE[x.i].n}　<span class="k">${g.w}</span></h3><p class="k">${why}</p><p><b>长处：</b>${g.good}。</p><p><b>可能的不足：</b>${g.over}。</p><p>是否符合您对自己的了解？</p><div class="chips">${[['像','符合'],['有一点','部分符合'],['不像','不符合']].map(([t,n])=>`<button data-like="${x.k}" data-v="${t}" aria-pressed="${a===t}">${n}</button>`).join('')}</div>${a==='不像'?'<p>以您对自己的了解为准，此项可以忽略。</p>':`<p><b>实践建议</b>（选择一项，每日执行）：</p>${g.do.map(t=>`<button class="day-do" data-do="${t}" aria-pressed="${h===t}">${h===t?'✓ ':''}${t}</button>`).join('')}`}</div>`};
 el.innerHTML=`<div class="band"><div class="wrap"><h2>自我认识</h2><p>传统命理重视“中和”，过与不及都需要调整。以下列出${demo?'示例命盘':'您的命盘'}中比例最高的两类十神和最低的一类，供自我反思。</p>
 ${demo?'<div class="mine"><b>当前为示例命盘。</b>填写生日后，将显示您自己的结果。<div class="chips" style="margin:10px 0 0"><button class="go" data-act="birth">填写生日</button></div></div>':''}
 <div class="day-cards">${r.slice(0,2).map(x=>card(x,`占${tenth(x.s)}${x.at.length?'，见于'+x.at.join('、'):'，只见于地支藏干'}。`)).join('')}${card(low,low.s?`占${tenth(low.s)}，比例最低。`:'本盘没有这一类十神，这不等于缺陷。')}</div>
 <p class="k">以上内容依据十神的传统含义编写，用于自我反思，没有科学证据证明可以测定性格。健康、财务和感情方面的重要事项，请依据实际情况决定。</p></div></div>`}
function look(el){
 const x=days(),h=habit(),ks=Array.from({length:28},(_,i)=>back(27-i)),cnt=f=>ks.filter(k=>x[k]&&f(x[k])).length;
 const lv=k=>{const d=x[k]||{};return(d.l?1:0)+((d.q||0)>=5?1:0)+(d.h?1:0)},any=d=>d.l||d.q||d.h||d.t,ys=Object.keys(x).filter(k=>x[k].y),yn=t=>ys.filter(k=>x[k].y===t).length;
 const notes=Object.keys(x).filter(k=>x[k].t).sort().reverse(),wk=Array.from({length:7},(_,i)=>back(i)).filter(k=>x[k]?.h).length;
 el.innerHTML=`<div class="band"><div class="wrap"><h2>回顾</h2><p>最近四周有记录 ${cnt(any)} 天，其中学习 ${cnt(d=>d.l)} 天，完成实践 ${cnt(d=>d.h)} 天。</p>
 <div class="day-grid" role="img" aria-label="最近四周的记录，颜色越深，完成的项目越多">${ks.map(k=>`<div class="l${lv(k)}${k===key()?' t':''}">${+k.slice(8)}</div>`).join('')}</div><p class="k">颜色越深，表示当日完成的项目越多；带边框的为今天。</p>
 ${h?`<div class="mine"><b>当前实践：</b>${esc(h)}<br>最近七天完成 ${wk} 天。${wk>=5?'执行较为稳定，可以继续，或更换新的内容。':wk?'如难以坚持，可以降低难度。':'尚未开始，可以选择更容易执行的内容。'}<div class="chips" style="margin:10px 0 0"><button data-act="edit">修改</button></div></div>`:''}
 ${ys.length?`<div class="mine"><b>每日运势核对：</b>共记录 ${ys.length} 天：相符 ${yn('像')} 天，部分相符 ${yn('有一点')} 天，不符 ${yn('不像')} 天。${ys.length<20?'记录天数较少，暂不作分析。':yn('像')>ys.length/2?'相符的比例较高。需要注意，概括性的描述本身就容易使人认同（心理学称为巴纳姆效应），不能据此认为方法有效。':'相符的比例不足一半，建议仅作参考。'}</div>`:''}
 <h2 style="margin-top:34px">历史记录</h2>${notes.length?notes.slice(0,60).map(k=>`<div class="day-note"><b>${cn(k)}</b><p>${esc(x[k].t).replace(/\n/g,'<br>')}</p></div>`).join(''):'<p>暂无记录。在“今日”中填写后，将显示在此处。</p>'}
 <h2 style="margin-top:34px">备份</h2><p>生日、学习进度、每日记录和“我的解读”只存在本设备。更换手机或清理浏览器之前，请先备份。</p><div class="chips"><button class="go" data-act="copy">复制备份</button><button data-act="paste">恢复备份</button></div><p id="day-msg" role="status"></p><div id="day-bk" hidden><label for="day-code" id="day-bl"></label><textarea id="day-code" rows="4"></textarea><div class="chips"><button class="go" id="day-rs" data-act="restore">恢复</button></div></div>
 <p class="k">如果情绪持续低落，或影响饮食和睡眠，请与可信任的人交流，或咨询医生。</p></div></div>`}
function mounter(draw){return(el,a)=>{api=a;const D=()=>draw(el);let sure=false;
 el.onclick=async e=>{const b=e.target.closest('button');if(!b)return;const{act,like,v,dl,y}=b.dataset,$=i=>el.querySelector('#'+i);
  if(dl||y){dlOpen=true;const t=b.getBoundingClientRect().top;if(dl)dlK=dl===key()?null:dl;else{const k=dlK||key();put(k,{y:days()[k]?.y===y?undefined:y})}D();const n=el.querySelector(dl?`[data-dl="${dl}"]`:`[data-y="${y}"]`);n.focus({preventScroll:true});if(y)scrollBy(0,n.getBoundingClientRect().top-t);else el.querySelector('.dl').scrollIntoView();return}
  if(like){const o=api.get('like')||{};api.set('like',{...o,[like]:o[like]===v?undefined:v});D();return}
  if(b.dataset.do){api.set('habit',b.dataset.do);habitEdit=false;D();return}
  if(act==='learn')ctx.goLesson();
  else if(act==='quiz')ctx.startQuiz();
  else if(act==='did'){const k=key();put(k,{h:days()[k]?.h?0:1});D()}
  else if(act==='self'){habitEdit=false;ctx.go('day-self')}
  else if(act==='birth')ctx.birth();
  else if(act==='edit'){habitEdit=true;if(draw===now){D();$('day-own').focus()}else ctx.go('day-now')}
  else if(act==='own'){const t=$('day-own').value.trim();if(t){api.set('habit',t);habitEdit=false;D()}}
  else if(act==='copy'){const t=ctx.backup();try{await navigator.clipboard.writeText(t);$('day-msg').textContent='已复制，请粘贴到备忘录中保存。内容包含生日、每日记录和“我的解读”，请勿转发他人。'}catch{$('day-bk').hidden=false;$('day-rs').hidden=true;$('day-bl').textContent='请全选并复制以下文字';$('day-code').value=t;$('day-code').select()}}
  else if(act==='paste'){sure=false;$('day-bk').hidden=false;$('day-rs').hidden=false;$('day-rs').textContent='恢复';$('day-bl').textContent='请粘贴备份文字';$('day-code').value='';$('day-code').focus()}
  else if(act==='restore'){const t=$('day-code').value;const bad=ctx.check(t);if(bad){$('day-msg').textContent=bad;return}
   if(!sure){sure=true;b.textContent='将覆盖现有记录，再次点按以确认';return}ctx.restore(t)}};
 el.oninput=e=>{if(e.target.id==='day-t'){put(e.target.dataset.k,{t:e.target.value});el.querySelector('#day-s').textContent='已保存'}};
 if(draw===now){const t=key();dlK=null;dlOpen=false;el.addEventListener('toggle',e=>{if(e.target.id==='dl-more')dlOpen=e.target.open},true);
  // 手机桌面打开的网页会一直留着，过了半夜要换成新的一天
  let last=t;const f=()=>{if(!el.querySelector('.day-top')){document.removeEventListener('visibilitychange',f);return}if(!document.hidden&&key()!==last){last=key();dlK=null;dlOpen=false;D()}};document.addEventListener('visibilitychange',f)}
 D()}}
return{title:'每日',views:[{id:'now',t:'今日',mount:mounter(now)},{id:'self',t:'自我认识',mount:mounter(self)},{id:'back',t:'回顾',mount:mounter(look)}],
 mark(a,o){api=a;const k=key(),d=days()[k]||{};put(k,o==='q'?{q:(d.q||0)+1}:{l:1})}}};
