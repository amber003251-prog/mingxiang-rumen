// “每日”：把学到的用在自我认识和习惯上。不算每日吉凶，不作预测。
// ctx 由 app.js 提供：chart() 当前盘、demo() 是否示例、nextLesson()、go(hash)、startQuiz()、backup()、restore(text)
window.DAILY=ctx=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
// [原句, 出处, 白话, 今天问自己]。大象传原句已核对
const SAY=[
['天行健，君子以自强不息','乾卦','天每天照常运转，人也可以每天往前走一点。','今天最想往前推进的一小步是什么？'],
['地势坤，君子以厚德载物','坤卦','大地承载万物。对人宽厚，自己也会更稳。','今天可以对谁多一点耐心？'],
['君子以见善则迁，有过则改','益卦','看到好的就学过来，发现不对就改掉。这就是最实在的“趋利避害”。','最近看到别人哪一点，值得学过来？'],
['君子以惩忿窒欲','损卦','压一压火气，也管一管过头的欲望。','今天哪一刻容易上火？可以怎样先停一下？'],
['君子以慎言语，节饮食','颐卦','从嘴里出去的话和吃进去的东西，都留一点分寸。','今天有没有一句话，可以换个说法？'],
['君子以言有物而行有恒','家人卦','说话有内容，做事能坚持。','有什么小事，您愿意连着做几天？'],
['君子以顺德，积小以高大','升卦','树是一点点长高的。小事积起来，才有大变化。','今天哪件小事做了就算赢？'],
['君子以反身修德','蹇卦','路不好走的时候，先回头看看自己能调整什么。','眼下的难处里，哪一部分是自己能动手的？'],
['君子以虚受人','咸卦','心里留出空位，才听得进别人的话。','今天可以认真听谁把话说完？'],
['君子以朋友讲习','兑卦','和朋友一起讨论学习，是件高兴的事。','学到的东西，可以讲给谁听？'],
['君子以多识前言往行，以畜其德','大畜卦','多了解前人说过的话、做过的事，慢慢积成自己的本事。','最近学到的哪一句，今天用得上？'],
['君子以果行育德','蒙卦','果断去做，在做里面成长。','哪件事想了很久，今天可以先做五分钟？'],
['君子以裒多益寡，称物平施','谦卦','多的匀一点出来，少的补一点上去，求个平衡。','这几天什么太多，什么太少？'],
['君子以思患而豫防之','既济卦','事情顺利时，也先想一想可能的疏漏。','有什么小麻烦，提前十分钟就能避开？'],
['君子以恐惧修省','震卦','受了惊吓之后，把它当成一次检查自己的机会。','最近一次慌乱，教会了您什么？'],
['君子以自昭明德','晋卦','像太阳升起一样，把自己的长处亮出来。','今天可以在哪里用上自己的长处？'],
['君子以思不出其位','艮卦','先把手头这件事想好、做好。','此刻最该专心的是哪一件？'],
['君子以常德行，习教事','坎卦','像流水一样不间断，反复练习。','哪个好习惯，断了也愿意再接上？'],
['君子以制数度，议德行','节卦','给事情定个限度，反而更自在。','今天给哪件事定一个停下来的时间？'],
['君子以独立不惧','大过卦','认准了对的事，一个人也能站得住。','哪件事，您想按自己的判断来？'],
['君子以遏恶扬善','大有卦','把不好的收一收，把好的传开。','今天可以夸谁一句？']];
// 五组十神。长处和过头是帮助反思的提问，不是定论
const GRP={
 比劫:{g:['比肩','劫财'],w:'同类，讲自己和同伴',good:'有主见，能扛事，讲义气',over:'不太听得进别人的话，爱较劲，或者不好意思拒绝',do:['做决定前，先问一个人的看法','有人请托时，先说“我想一想再回您”','夸一个平时会较劲的人']},
 食伤:{g:['食神','伤官'],w:'自己生出来的，讲表达和才艺',good:'会表达，有创意，懂得享受生活',over:'话说得太快，想法多、收尾少',do:['话出口前，先停三秒','把一件开了头的小事做完','把一个想法写下来，明天再看要不要做']},
 财:{g:['正财','偏财'],w:'自己去管的，讲做事和安排',good:'务实，会安排，肯动手',over:'操心太多，用忙来换安心，凡事先算得失',do:['留二十分钟，什么都不安排','为家人或朋友做一件不求回报的小事','把今天要做的事减到三件']},
 官杀:{g:['正官','七杀'],w:'约束自己的，讲责任和规矩',good:'负责，守信，扛得住压力',over:'对自己太严，怕出错，绷得太紧',do:['划掉一件其实不必做的事','做完一件事，先肯定自己一句','到了时间就停下来休息']},
 印:{g:['正印','偏印'],w:'生助自己的，讲学习和依靠',good:'爱学习，沉得住气，体谅人',over:'想得多、做得少，或者有话闷在心里',do:['把学到的一点，今天就用一次','有事主动开口说一句','想到就做，先做五分钟']}};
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
 <div class="band"><div class="wrap">${window.DAYLUCK?DAYLUCK.html(ctx.chart(),k,dlK||k,{demo:ctx.demo(),open:dlOpen,y:days()[dlK||k]?.y}):''}<h2>今天三件小事</h2><p class="k">做一件也算数，不必都做完。</p>
 <div class="day-list">
 <div class="day-it ${d.l?'ok':''}"><b class="day-ck">${d.l?'✓':'1'}</b><div><h3>学一点</h3><p>${d.l?'今天学过了。':nl?`接着学第 ${nl.n} 步：${nl.t}`:'七步都学完了，可以看看名人的盘。'}</p></div><button ${d.l?'':'class="go"'} data-act="learn">${d.l?'再看看':'去学'}</button></div>
 <div class="day-it ${qn>=5?'ok':''}"><b class="day-ck">${qn>=5?'✓':'2'}</b><div><h3>练五题</h3><p>${qn>=5?`今天练了 ${d.q} 题。`:`${qn} / 5，只出您学过的内容。`}</p></div><button ${qn>=5?'':'class="go"'} data-act="quiz">${qn>=5?'再练':'去练'}</button></div>
 <div class="day-it ${d.h?'ok':''}"><b class="day-ck">${d.h?'✓':'3'}</b><div><h3>做一件小事</h3><p>${h?esc(h):'还没有选。可以从自己的长处和容易过头的地方里挑一件。'}</p></div>${h?`<button ${d.h?'':'class="go"'} data-act="did">${d.h?'取消':'做到了'}</button>`:'<button class="go" data-act="self">去选</button>'}</div>
 </div>${n===3?'<div class="mine"><b>三件都做了。</b>今天可以安心收工。</div>':''}
 ${h&&!habitEdit?'<div class="chips"><button data-act="edit">换一件小事</button></div>':''}${habitEdit?`<div class="day-edit"><label for="day-own">自己写一件，越小越好</label><input id="day-own" maxlength="40" value="${esc(h)}"><div class="chips"><button class="go" data-act="own">就做这件</button><button data-act="self">从建议里挑</button></div></div>`:''}
 <h2 style="margin-top:34px">写一句</h2><label for="day-t">${s[3]}</label><textarea id="day-t" data-k="${k}" maxlength="500" rows="3" placeholder="也可以写：今天哪件事做得好，哪件事下次想换个做法。">${esc(d.t)}</textarea><p class="k" id="day-s">${d.t?'已保存':'写了会自动保存，只存在这台设备里。'}</p>
 <p class="k">这里不断吉凶。一天过得怎样，主要看怎么过。</p></div></div>`}
function self(el){
 const r=rank(),like=api.get('like')||{},h=habit(),demo=ctx.demo(),low=r[r.length-1];
 const card=(x,why)=>{const g=GRP[x.k],a=like[x.k];return `<div class="day-card"><h3>${ROLE[x.i].n}　<span class="k">${g.w}</span></h3><p class="k">${why}</p><p><b>长处：</b>${g.good}。</p><p><b>容易过头：</b>${g.over}。</p><p>您觉得像自己吗？</p><div class="chips">${['像','有一点','不像'].map(t=>`<button data-like="${x.k}" data-v="${t}" aria-pressed="${a===t}">${t}</button>`).join('')}</div>${a==='不像'?'<p>那就放下这一条，以您对自己的了解为准。</p>':`<p><b>可以试的小事</b>，选一件每天做：</p>${g.do.map(t=>`<button class="day-do" data-do="${t}" aria-pressed="${h===t}">${h===t?'✓ ':''}${t}</button>`).join('')}`}</div>`};
 el.innerHTML=`<div class="band"><div class="wrap"><h2>认识自己</h2><p>古人看盘，讲究“过”和“不及”：长处用过了头，就成了短处。这里从${demo?'示例盘':'您的盘'}里挑出最多的两种角色和最少的一种，当作一面镜子来问自己。</p>
 ${demo?'<div class="mine"><b>现在用的是示例盘。</b>填上您的生日，这里会换成您自己的。<div class="chips" style="margin:10px 0 0"><button class="go" data-act="birth">去填生日</button></div></div>':''}
 <div class="day-cards">${r.slice(0,2).map(x=>card(x,`盘里${tenth(x.s)}${x.at.length?'，看得到的在'+x.at.join('、'):'，藏在下面一排的字里'}。`)).join('')}${card(low,low.s?`盘里${tenth(low.s)}，最少，可以有意练一练。`:'盘里没有，不代表缺了什么，可以当作一个新角度。')}</div>
 <p class="k">这是按古人对每种角色的说法写的反思提问，没有科学证据证明它能测出性格。像不像，您说了算；健康、钱财、感情上的大事，请按实际情况决定。</p></div></div>`}
function look(el){
 const x=days(),h=habit(),ks=Array.from({length:28},(_,i)=>back(27-i)),cnt=f=>ks.filter(k=>x[k]&&f(x[k])).length;
 const lv=k=>{const d=x[k]||{};return(d.l?1:0)+((d.q||0)>=5?1:0)+(d.h?1:0)},any=d=>d.l||d.q||d.h||d.t,ys=Object.keys(x).filter(k=>x[k].y),yn=t=>ys.filter(k=>x[k].y===t).length;
 const notes=Object.keys(x).filter(k=>x[k].t).sort().reverse(),wk=Array.from({length:7},(_,i)=>back(i)).filter(k=>x[k]?.h).length;
 el.innerHTML=`<div class="band"><div class="wrap"><h2>回头看</h2><p>最近四周，有记录的日子 ${cnt(any)} 天，学了 ${cnt(d=>d.l)} 天，小事做到 ${cnt(d=>d.h)} 天。</p>
 <div class="day-grid" role="img" aria-label="最近四周的记录，颜色越深做得越多">${ks.map(k=>`<div class="l${lv(k)}${k===key()?' t':''}">${+k.slice(8)}</div>`).join('')}</div><p class="k">颜色越深，当天做得越多；带框的是今天。空着的日子不算失败，接着做就好。</p>
 ${h?`<div class="mine"><b>正在练：</b>${esc(h)}<br>最近七天做到 ${wk} 天。${wk>=5?'已经挺稳了，可以继续，也可以换一件新的。':wk?'有开始就好。如果总做不到，把它改得更小一点。':'还没开始也没关系。是不是太大了？可以改小一点。'}<div class="chips" style="margin:10px 0 0"><button data-act="edit">改一改</button></div></div>`:''}
 ${ys.length?`<div class="mine"><b>每日运势准不准：</b>记了 ${ys.length} 天，像 ${yn('像')} 天，有一点 ${yn('有一点')} 天，不像 ${yn('不像')} 天。${ys.length<20?'天数还少，多记一阵再看。':yn('像')>ys.length/2?'觉得像的多。这类话本来就容易让人觉得像，当提醒用就好。':'觉得像的不到一半，当提醒看看就好。'}</div>`:''}
 <h2 style="margin-top:34px">写过的话</h2>${notes.length?notes.slice(0,60).map(k=>`<div class="day-note"><b>${cn(k)}</b><p>${esc(x[k].t).replace(/\n/g,'<br>')}</p></div>`).join(''):'<p>还没有。在“今天”里写一句，就会出现在这里。</p>'}
 <h2 style="margin-top:34px">备份</h2><p>生日、进度、写过的话和“我的解读”都只在这台设备里。换手机或清理浏览器前，先备份一次。</p><div class="chips"><button class="go" data-act="copy">复制备份</button><button data-act="paste">恢复备份</button></div><p id="day-msg" role="status"></p><div id="day-bk" hidden><label for="day-code" id="day-bl"></label><textarea id="day-code" rows="4"></textarea><div class="chips"><button class="go" id="day-rs" data-act="restore">恢复</button></div></div>
 <p class="k">如果心里一直很难受，或者影响到吃饭睡觉，请和信得过的人说说，也可以找医生。</p></div></div>`}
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
  else if(act==='copy'){const t=ctx.backup();try{await navigator.clipboard.writeText(t);$('day-msg').textContent='已复制。请粘贴到备忘录里存好。里面有您的生日、写过的话和“我的解读”，不要发给别人。'}catch{$('day-bk').hidden=false;$('day-rs').hidden=true;$('day-bl').textContent='请长按全选，复制下面的文字';$('day-code').value=t;$('day-code').select()}}
  else if(act==='paste'){sure=false;$('day-bk').hidden=false;$('day-rs').hidden=false;$('day-rs').textContent='恢复';$('day-bl').textContent='把备份的文字粘贴到这里';$('day-code').value='';$('day-code').focus()}
  else if(act==='restore'){const t=$('day-code').value;const bad=ctx.check(t);if(bad){$('day-msg').textContent=bad;return}
   if(!sure){sure=true;b.textContent='会盖掉现在的记录，再点一次确定';return}ctx.restore(t)}};
 el.oninput=e=>{if(e.target.id==='day-t'){put(e.target.dataset.k,{t:e.target.value});el.querySelector('#day-s').textContent='已保存'}};
 if(draw===now){const t=key();dlK=null;dlOpen=false;el.addEventListener('toggle',e=>{if(e.target.id==='dl-more')dlOpen=e.target.open},true);
  // 手机桌面打开的网页会一直留着，过了半夜要换成新的一天
  let last=t;const f=()=>{if(!el.querySelector('.day-top')){document.removeEventListener('visibilitychange',f);return}if(!document.hidden&&key()!==last){last=key();dlK=null;dlOpen=false;D()}};document.addEventListener('visibilitychange',f)}
 D()}}
return{title:'每日',views:[{id:'now',t:'今天',mount:mounter(now)},{id:'self',t:'认识自己',mount:mounter(self)},{id:'back',t:'回头看',mount:mounter(look)}],
 mark(a,o){api=a;const k=key(),d=days()[k]||{};put(k,o==='q'?{q:(d.q||0)+1}:{l:1})}}};
