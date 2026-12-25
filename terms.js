// 名词解释：正文里的词点一下出解释；名词页可搜索。面相、手相的词条由 face.js、palm.js 的 terms 提供。
const TERMS=[
{w:'八字',a:['四柱'],d:'出生的年、月、日、时，各写成两个字，一共八个字。',m:'一列两个字，像一根柱子，所以也叫四柱。它本质上就是一种写时间的办法。'},
{w:'天干',d:'甲乙丙丁戊己庚辛壬癸这十个字，写在每列的上面。',m:'古人拿它们来排日子的顺序，后来又配上了五行。'},
{w:'地支',d:'子丑寅卯辰巳午未申酉戌亥这十二个字，写在每列的下面。',m:'十二生肖和十二时辰用的就是它们。'},
{w:'五行',d:'木、火、土、金、水五类东西，用来形容事物的性质。'},
{w:'阴阳',d:'一件事的两面。放在字上，阳像大树、太阳，阴像花草、灯火。'},
{w:'相生',d:'一个帮助另一个，比如水浇树，树长大。'},
{w:'相克',d:'一个管住另一个，比如水浇灭火。管住不一定是坏事。'},
{w:'日主',a:['日元','日干'],d:'第三列上面的那个字，代表您自己。'},
{w:'日支',d:'第三列下面的那个字，看自己的内心和亲近的人。'},
{w:'月令',a:['月支'],d:'第二列下面的那个字，也就是出生的月份。八个字里它的分量最重。'},
{w:'当令',d:'正赶上自己最有力的季节，比如春天的木。'},
{w:'旺相休囚死',d:'季节给的力量，从最大排到最小的五个名字。',m:'死只是说这个季节力量最小，和生死没有关系。'},
{w:'藏干',d:'下面一排的每个字，里面还藏着一到三个上面那种字。',m:'好比一个箱子里装着别的东西。装得最多的那个叫主气。'},
{w:'主气',a:['本气'],d:'地支里藏的几个字中，力量最大的那一个。'},
{w:'透干',a:['透出'],d:'藏在下面的字，在上面一排也出现了，作用更明显。'},
{w:'通根',a:['有根'],d:'上面的字，在下面能找到同类，像树有根，站得稳。'},
{w:'十神',d:'别的字和您之间的关系，一共十种叫法。不是神仙。',m:'两两一组就是五种角色：同伴、表达、资源、规矩、靠山。'},
{w:'比劫',a:['比肩','劫财'],d:'和您同类的字，代表同伴：兄弟、朋友、对手。',m:'比肩是步调一致的朋友，劫财是爱和您比一比的朋友。'},
{w:'食伤',a:['食神','伤官'],d:'从您这里生出来的字，代表表达：说话、手艺、作品。',m:'食神温和，讲究舒服；伤官有锋芒，忍不住要说。'},
{w:'正财',a:['偏财'],d:'要您动手去管的字，代表资源：钱、东西、具体的事。',m:'正财像按月领的工钱，偏财像流动的机会。'},
{w:'官杀',a:['正官','七杀'],d:'来管着您的字，代表规矩：责任、要求、压力。',m:'正官像写明白的制度，七杀像突然来的考验。'},
{w:'正印',a:['偏印','枭神'],d:'来养着您的字，代表靠山：长辈、老师、学习、休息。',m:'正印像正规的学校，偏印像靠自己悟出来的门道。'},
{w:'得令',d:'出生的季节帮您。'},
{w:'得地',d:'下面一排有和您同类的字，脚下有根。'},
{w:'得势',d:'上面一排有两个以上帮您的字。'},
{w:'偏强',a:['身强','身旺'],d:'帮您的字多，自己力量够用。不等于命好。'},
{w:'偏弱',a:['身弱'],d:'帮您的字少，更需要支持。不等于命差。'},
{w:'用神',d:'盘里最需要的那样东西，有了它，画面更平衡。',m:'老书《子平真诠》里，用神指的是另一件事：由出生月份定下来的那个十神。读书时要分清。'},
{w:'扶抑',d:'按强弱找平衡：弱的扶一把，强的泄一泄。'},
{w:'调候',d:'按冷热找平衡：冬天加点火，夏天加点水。'},
{w:'格局',d:'主要看出生月份，给整张盘归的一个类型。',m:'入门可以先不管它，等前面几步熟了再学。'},
{w:'从格',a:['专旺'],d:'特别偏的盘，干脆顺着最强的力量走。各派争议很大。'},
{w:'大运',d:'每十年换一组的两个字，看这十年的背景。'},
{w:'流年',d:'每一年自己的两个字，比如丙午年。'},
{w:'起运',d:'第一个十年从几岁开始，由生日离节气的远近算出来。'},
{w:'节气',d:'按太阳位置定的二十四个日子，比如立春、清明。八字换月份就看它。'},
{w:'立春',d:'每年 2 月 4 日前后。八字从这一天换年，不是从春节。'},
{w:'真太阳时',d:'按当地太阳的高低来定的时间，和手表上的时间会差一点。'},
{w:'六合',d:'十二个地支两两配成的六对，互相吸引。'},
{w:'三合',a:['半合'],d:'三个地支聚成一团，一起加强某一种五行。只有两个就叫半合。'},
{w:'六冲',a:['相冲'],d:'十二地支围成一圈，正好面对面的两个。代表变动，不等于坏事。'},
{w:'六害',a:['相害'],d:'两个地支不太对付，像有话没说开。影响比较轻。'},
{w:'相刑',a:['自刑','三刑'],d:'几个地支互相别扭，像自己跟自己较劲。影响比较轻。'},
{w:'空亡',d:'排日子时落单的两个地支。有人认为落空的字力量会打折。'},
{w:'纳音',d:'给六十组干支另外起的五行名字，比如“海中金”。现在多作参考。'},
{w:'神煞',a:['桃花','驿马','天乙贵人'],d:'桃花、驿马这类小标签，种类很多，各书不一样，别单凭它下结论。'}];
// 八字以外的科目：要加新科目，在这里加一行，再到 index.html 和 build-github.py 里加上文件
const SUBJ=[['face','面相','先看图，再读脸',()=>window.FACE],['palm','手相','先看图，再读手',()=>window.PALM],['tarot','塔罗','先看画，再读牌',()=>window.TAROT]];
const TG={'':'八字',...Object.fromEntries(SUBJ.map(x=>[x[0],x[1]]))};
const allTerms=()=>[...TERMS.map(t=>({...t,g:''})),...SUBJ.flatMap(([k,,,m])=>(m()?.terms||[]).map(t=>({...t,g:k})))];
const findTerm=(w,g)=>{const l=allTerms().filter(t=>t.w===w||t.a?.includes(w));return l.find(t=>t.g===g)||l[0]};
let _re={};
const termRe=g=>_re[g]??=(()=>{const w=allTerms().filter(t=>t.g===g||g&&!t.g).flatMap(t=>[t.w,...(t.a||[])]).filter(x=>x.length>1);return new RegExp([...new Set(w)].sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'))})();
// 每个词只标第一次出现的地方；按钮、标题、图和 summary 里不标
function gloss(el,g=''){
 const re=termRe(g),seen=new Set;for(const b of el.querySelectorAll('.tm'))seen.add(findTerm(b.dataset.tm,g)?.w);
 const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p.closest('button,a,summary,h1,h2,h3,h4,svg,label,textarea,[data-noterm],.tm')||!p.closest('p,li,dd,td')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}}),l=[];
 while(w.nextNode())l.push(w.currentNode);
 for(let n of l){let from=0;for(;;){const m=n.data.slice(from).match(re);if(!m)break;const i=from+m.index,t=findTerm(m[0],g);
  if(seen.has(t.w)){from=i+m[0].length;continue}seen.add(t.w);
  const r=n.splitText(i),rest=r.splitText(m[0].length),b=document.createElement('span');b.tabIndex=0;b.setAttribute('role','button');b.className='tm';b.dataset.tm=m[0];b.dataset.g=g;b.textContent=m[0];r.replaceWith(b);n=rest;from=0}}}
function termPop(w,g,back){let x=document.getElementById('tmp');if(!x){x=document.createElement('div');x.id='tmp';x.setAttribute('role','dialog');x.setAttribute('aria-label','名词解释');document.body.append(x)}
 const t=findTerm(w,g);if(!t)return;const al=t.w!==w;
 x.innerHTML=`<div>${al?`<p class="k">“${w}”归在“${t.w}”里解释</p>`:''}<h3>${t.w}</h3><p>${t.d}</p>${t.m?`<p>${t.m}</p>`:''}<div class="chips"><button class="go" data-x>知道了</button>${t.h?`<a class="bt" href="${t.h}" data-x>看图</a>`:''}<a class="bt" href="#tables" data-x>全部名词</a></div></div>`;
 x.hidden=false;const close=()=>{x.hidden=true;back?.focus?.({preventScroll:true})};
 x.onclick=e=>{if(e.target===x||e.target.closest('[data-x]'))close()};x.onkeydown=e=>{if(e.key==='Escape')close()};x.querySelector('[data-x]').focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest?.('.tm');if(b){e.preventDefault();e.stopPropagation();termPop(b.dataset.tm,b.dataset.g,b)}},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('tm')){e.preventDefault();e.target.click()}});
function termPage(el,st){
 const L=allTerms(),gs=['',...SUBJ.map(x=>x[0])].filter(g=>L.some(t=>t.g===g));
 const list=()=>{const q=st.q.trim(),r=L.filter(t=>(st.g==='全部'||t.g===st.g)&&(!q||[t.w,...(t.a||[]),t.d].join().includes(q)));return r.length?r.map(t=>`<div class="ti"><h3>${t.w}${t.a?` <small>也叫${t.a.join('、')}</small>`:''}${gs.length>1&&st.g==='全部'?`<small class="tg">${TG[t.g]}</small>`:''}</h3><p>${t.d}</p>${t.m?`<p class="k">${t.m}</p>`:''}${t.h?`<a href="${t.h}">看图</a>`:''}</div>`).join(''):`<p>没有找到“${st.q.replace(/[&<>"]/g,'')}”。换个短一点的词试试。</p>`};
 el.innerHTML=`<label for="tq">搜一个词</label><input id="tq" type="search" autocomplete="off" placeholder="比如：日主、大运">${gs.length>1?`<div class="chips" style="margin:12px 0 0">${['全部',...gs].map(g=>`<button data-tg="${g}" aria-pressed="${st.g===g}">${TG[g]||g}</button>`).join('')}</div>`:''}<div class="tl" id="tl" aria-live="polite">${list()}</div>`;
 const i=el.querySelector('#tq');i.value=st.q;i.oninput=()=>{st.q=i.value;el.querySelector('#tl').innerHTML=list()};
 el.onclick=e=>{const b=e.target.closest('[data-tg]');if(b){st.g=b.dataset.tg;termPage(el,st)}}}
