// 名词解释：点按正文里的词出解释；名词页可搜索。面相、手相的词条由 face.js、palm.js 的 terms 提供。
const TERMS=[
{w:'八字',a:['四柱'],d:'用干支记录的出生年、月、日、时，每柱两个字，共八个字。',m:'一柱由一个天干和一个地支组成，因此又称四柱。'},
{w:'天干',d:'甲乙丙丁戊己庚辛壬癸，共十个，每柱的上一字。',m:'最初用于纪日，后与五行相配。'},
{w:'地支',d:'子丑寅卯辰巳午未申酉戌亥，共十二个，每柱的下一字。',m:'也用于表示月份、时辰和生肖。'},
{w:'五行',d:'木、火、土、金、水五种类别，用来描述事物的性质及其关系。'},
{w:'阴阳',d:'事物相对的两个方面。甲、丙、戊、庚、壬为阳干，其余为阴干。'},
{w:'相生',d:'五行之间的资助关系：木生火，火生土，土生金，金生水，水生木。'},
{w:'相克',d:'五行之间的制约关系：木克土，土克水，水克火，火克金，金克木。',m:'相克不一定有害，取决于力量是否均衡。'},
{w:'日主',a:['日元','日干'],d:'日柱的天干，代表命主本人，是分析其余七字的参照。'},
{w:'日支',d:'日柱的地支，传统上用来看命主自身和伴侣。'},
{w:'月令',a:['月支'],d:'月柱的地支，表示出生的节令，是判断强弱和格局的主要依据。'},
{w:'当令',d:'某一五行处于自身最旺的季节，如木在春季。'},
{w:'旺相休囚死',d:'五行在某一季节中的力量等级，由强到弱。',m:'“死”表示力量最弱，与生死无关。'},
{w:'藏干',d:'地支之中所含的天干，每个地支含一至三个。',m:'其中力量最大的称为主气，也称本气。'},
{w:'主气',a:['本气'],d:'地支藏干中力量最大的一个。'},
{w:'透干',a:['透出'],d:'地支所藏的天干，同时出现在四柱天干上。'},
{w:'通根',a:['有根'],d:'天干在地支藏干中有同类五行。'},
{w:'十神',d:'其他干支与日主之间关系的名称，共十种。',m:'按生克关系归为五类：比劫、食伤、财星、官杀、印星。'},
{w:'比劫',a:['比肩','劫财'],d:'与日主五行相同。传统上代表兄弟姐妹、朋友和竞争者。',m:'阴阳相同为比肩，阴阳相异为劫财。'},
{w:'食伤',a:['食神','伤官'],d:'由日主所生。传统上代表表达、才艺和作品。',m:'阴阳相同为食神，阴阳相异为伤官。'},
{w:'财星',a:['正财','偏财'],d:'受日主所克。传统上代表财物、资源和具体事务。',m:'阴阳相异为正财，阴阳相同为偏财。'},
{w:'官杀',a:['正官','七杀'],d:'克制日主。传统上代表职责、规范和压力。',m:'阴阳相异为正官，阴阳相同为七杀，又称偏官。'},
{w:'印星',a:['正印','偏印','枭神'],d:'生助日主。传统上代表长辈、师长和学习。',m:'阴阳相异为正印，阴阳相同为偏印，又称枭神。'},
{w:'得令',d:'月令与日主同类，或生助日主。'},
{w:'得地',d:'年、日、时支藏有与日主同类的天干。'},
{w:'得势',d:'其余天干中有两个以上生扶日主的字。'},
{w:'偏强',a:['身强','身旺'],d:'生扶日主的力量较多。不表示命运较好。'},
{w:'偏弱',a:['身弱'],d:'生扶日主的力量较少。不表示命运较差。'},
{w:'用神',d:'命盘最需要的五行或十神，这是现代较常见的用法。',m:'《子平真诠》中的用神含义不同，指由月令确定的十神。'},
{w:'扶抑',d:'依据强弱取用：偏弱者生扶，偏强者克泄。'},
{w:'调候',d:'依据寒暖取用：冬季多用火，夏季多用水。'},
{w:'格局',d:'主要依据月令，对命盘作出的分类。',m:'常见的有正官、七杀、正财、偏财、正印、偏印、食神、伤官八格。'},
{w:'从格',a:['专旺'],d:'五行极偏的命盘，顺从其最强的力量取用。各派分歧较大。'},
{w:'大运',d:'由月柱推出的干支，每十年一换。'},
{w:'流年',d:'每一年的干支，如 2026 年为丙午年。'},
{w:'起运',d:'第一步大运开始的年龄，由出生时刻与相邻节气的距离折算。'},
{w:'节气',d:'依据太阳位置划分的二十四个时点。八字以其中的十二节换月。'},
{w:'立春',d:'二十四节气之一，约在 2 月 4 日前后。八字以立春换年。'},
{w:'真太阳时',d:'依据当地太阳位置确定的时间，与标准时间有差值。'},
{w:'六合',d:'十二地支两两相配的六组组合，如子丑合。'},
{w:'三合',a:['半合'],d:'三个地支会合成一种五行，如申子辰合水。只见其中两个称为半合。'},
{w:'六冲',a:['相冲'],d:'十二地支中位置相对的六组，如子午冲。传统上看作对立与变动。'},
{w:'六害',a:['相害'],d:'地支之间的六组相妨关系，如子未害。影响较冲为轻。'},
{w:'相刑',a:['自刑','三刑'],d:'地支之间的特定组合，如子卯刑。各派对其成立条件看法不一。'},
{w:'空亡',d:'每旬十天中，没有天干相配的两个地支。传统上认为其力量减弱。'},
{w:'纳音',d:'六十甲子每两组相配的五行名称，如“海中金”。'},
{w:'神煞',a:['桃花','驿马','天乙贵人'],d:'由干支推出的各种名目，如桃花、驿马。各书不一，不宜单独作为依据。'}];
// 八字以外的科目：要加新科目，在这里加一行，再到 index.html 和 build-github.py 里加上文件
const SUBJ=[['face','面相','传统面相学入门',()=>window.FACE],['palm','手相','传统手相学入门',()=>window.PALM],['tarot','塔罗','塔罗牌的牌面与读法',()=>window.TAROT]];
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
 x.innerHTML=`<div>${al?`<p class="k">“${w}”归在“${t.w}”里解释</p>`:''}<h3>${t.w}</h3><p>${t.d}</p>${t.m?`<p>${t.m}</p>`:''}<div class="chips"><button class="go" data-x>关闭</button>${t.h?`<a class="bt" href="${t.h}" data-x>看图</a>`:''}<a class="bt" href="#tables" data-x>全部名词</a></div></div>`;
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
