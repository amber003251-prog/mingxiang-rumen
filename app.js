{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`),pad=n=>String(n).padStart(2,'0');
const N=['年','月','日','时'],Q=Array.from;
// 名称 经度 时区
const CITY=('北京 116.4,上海 121.5,天津 117.2,重庆 106.5,石家庄 114.5,太原 112.5,呼和浩特 111.7,沈阳 123.4,大连 121.6,长春 125.3,哈尔滨 126.6,南京 118.8,苏州 120.6,杭州 120.2,宁波 121.6,合肥 117.3,福州 119.3,厦门 118.1,南昌 115.9,济南 117.0,青岛 120.4,郑州 113.6,武汉 114.3,长沙 113.0,广州 113.3,深圳 114.1,南宁 108.3,海口 110.3,成都 104.1,贵阳 106.7,昆明 102.7,拉萨 91.1,西安 108.9,兰州 103.8,西宁 101.8,银川 106.3,乌鲁木齐 87.6').split(',').map(s=>[...s.split(' '),'Asia/Shanghai'])
.concat([['香港',114.2,'Asia/Hong_Kong'],['澳门',113.5,'Asia/Macau'],['台北',121.5,'Asia/Taipei'],['新加坡',103.8,'Asia/Singapore'],['吉隆坡',101.7,'Asia/Kuala_Lumpur'],['东京',139.7,'Asia/Tokyo'],['首尔',127,'Asia/Seoul'],['悉尼',151.2,'Australia/Sydney'],['伦敦',-.1,'Europe/London'],['巴黎',2.35,'Europe/Paris'],['纽约',-74,'America/New_York'],['芝加哥',-87.6,'America/Chicago'],['洛杉矶',-118.2,'America/Los_Angeles'],['温哥华',-123.1,'America/Vancouver'],['多伦多',-79.4,'America/Toronto']]);
const ZONES=[['北京时间（中国大陆）','Asia/Shanghai'],...CITY.slice(37).map(c=>[c[0]+'时间',c[2]])];
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const DEMO={demo:true,name:'',cal:'公历',sex:'女',y:1993,m:12,d:20,h:20,mi:0,noHour:false,leap:false,city:'北京',lon:116.4,zone:'Asia/Shanghai',zi:'23',solar:false};
const S={b:store.get('bz-cur')||DEMO,saved:store.get('bz-saved')||[],done:store.get('bz-done')||[],wrong:store.get('bz-wrong')||[],ud:store.get('bz-u')||[],rd:{i:0},u:null,us:{},who:null,wr:{},tm:{q:'',g:'全部'},les:0,pick:[2,0],luck:null,year:null,wx:'木',topic:'学过的',right:0,total:0,draft:null};
let c,q;

// 表单
$('f-city').innerHTML=CITY.map(x=>`<option>${x[0]}</option>`).join('')+'<option>其他地方</option>';
$('f-zone').innerHTML=ZONES.map(z=>`<option value="${z[1]}">${z[0]}</option>`).join('');
let seg={cal:'公历',sex:'女'};
const segs=()=>{document.querySelectorAll('.seg').forEach(s=>s.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',seg[s.dataset.f]===b.value)));$('leapbox').hidden=seg.cal!=='农历';$('lonbox').hidden=$('zonebox').hidden=$('f-city').value!=='其他地方';$('f-h').disabled=$('f-mi').disabled=$('f-no').checked};
const F={y:'f-y',m:'f-m',d:'f-d',h:'f-h',mi:'f-mi',name:'f-name',city:'f-city',lon:'f-lon',zone:'f-zone',zi:'f-zi'},CK={leap:'f-leap',noHour:'f-no',solar:'f-solar'};
function fill(b){seg={cal:b.cal,sex:b.sex};for(const k in F)$(F[k]).value=b[k]??'';for(const k in CK)$(CK[k]).checked=!!b[k];segs()}
const raw=()=>{const b={...seg};for(const k in F)b[k]=$(F[k]).value.trim();for(const k in CK)b[k]=$(CK[k]).checked;return b};
function openForm(o){$('form').hidden=!o;$('edit').setAttribute('aria-expanded',o);$('edit').textContent=o?'收起':S.b.demo?'换成我的生日':'修改生日'}
$('edit').onclick=()=>{const o=$('form').hidden;if(o){fill(S.b.demo?{...DEMO,y:'',m:'',d:'',h:'',mi:''}:S.b)}openForm(o)};
document.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{seg[b.parentNode.dataset.f]=b.value;segs()});
$('f-city').onchange=$('f-no').onchange=segs;
// 农历转公历后再排盘
function toCast(b){let{y,m,d}=b;if(b.cal==='农历'){const s=Lunar.fromYmd(y,b.leap?-m:m,d).getSolar();y=s.getYear();m=s.getMonth();d=s.getDay()}return{...b,y,m,d}}
$('form').onsubmit=e=>{e.preventDefault();const b=raw(),bad=t=>{$('err').textContent=t;$('err').hidden=false};
 const int=(v,a,z)=>/^\d+$/.test(v)&&+v>=a&&+v<=z;
 if(!int(b.y,1902,2098))return bad('年份请填 1902 到 2098 之间的四位数。');
 if(!int(b.m,1,12))return bad('月份请填 1 到 12。');
 if(!int(b.d,1,31))return bad('日期请填 1 到 31。');
 if(b.noHour){b.h='12';b.mi='0'}
 if(!int(b.h,0,23))return bad('小时请填 0 到 23，下午 3 点填 15。不清楚的话，勾选“不知道出生时辰”。');
 if(b.mi==='')b.mi='0';if(!int(b.mi,0,59))return bad('分钟请填 0 到 59。');
 for(const k of['y','m','d','h','mi'])b[k]=+b[k];
 const ct=CITY.find(x=>x[0]===b.city);
 if(ct){b.lon=+ct[1];b.zone=ct[2]}else{if(b.lon===''||!(Math.abs(+b.lon)<=180))return bad('经度请填 -180 到 180 之间的数。');b.lon=+b.lon}
 if(b.cal==='公历'){const t=new Date(Date.UTC(b.y,b.m-1,b.d));if(t.getUTCDate()!==b.d)return bad(`${b.y}年${b.m}月没有${b.d}日，请检查日期。`)}
 else try{const L=Lunar.fromYmd(b.y,b.leap?-b.m:b.m,b.d);if(L.getSolar().getLunar().getDay()!==b.d)throw 0}catch{return bad(`农历${b.y}年没有${b.leap?'闰':''}${b.m}月${b.d}日，请检查日期和闰月。`)}
 $('err').hidden=true;S.b=b;store.set('bz-cur',b);
 S.saved=[b,...S.saved.filter(x=>JSON.stringify(x)!==JSON.stringify(b)&&!(b.name&&x.name===b.name))].slice(0,12);store.set('bz-saved',S.saved);
 S.pick=[2,0];S.rd={i:0,all:S.rd.all};S.luck=S.year=null;openForm(false);chart();scrollTo(0,0)};

const label=b=>b.name||`${b.y}.${b.m}.${b.d}`;
const fmt=ms=>{const t=new Date(ms);return `${t.getUTCMonth()+1}月${t.getUTCDate()}日 ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}`};
const nowYear=()=>{const t=Date.now(),y=new Date().getFullYear();return jieList(y).filter(j=>j.name==='立春'&&j.ms<=t).map(j=>new Date(j.ms+288e5).getUTCFullYear()).pop()};

function chart(){
 const b=S.b,cb=toCast(b);c=cast(cb);const o=x=>cast({...cb,...x}).p;
 const so=Solar.fromYmd(cb.y,cb.m,cb.d),lu=so.getLunar();
 $('who').innerHTML=(b.demo?'示例盘　':b.name?`<b>${esc(b.name)}</b>　`:'')+`${esc(b.sex)}　公历${cb.y}年${cb.m}月${cb.d}日 ${b.noHour?'时辰不详':pad(b.h)+':'+pad(b.mi)}<br>农历${lu.getYearInChinese()}年${lu.getMonthInChinese()}月${lu.getDayInChinese()}　${esc(b.city)}`;
 openForm(!$('form').hidden);
 $('saved').hidden=!S.saved.length;
 $('saved').innerHTML=S.saved.map((x,i)=>`<button data-i="${i}" aria-pressed="${JSON.stringify(x)===JSON.stringify(b)}" style="border-color:#fff">${esc(label(x))}</button>`).join('')+(S.saved.length&&!b.demo?'<button data-del="1">删除当前</button>':'');
 $('slips').innerHTML=c.p.map((p,i)=>p?`<div class="slip${i===2?' me':''}"><small>${N[i]}柱</small><small>${i===2?'日主':tenGod(c.day,p[0])}</small>${[0,1].map(k=>`<button class="han" data-p="${i}${k}" aria-pressed="false" aria-label="${N[i]}${k?'支':'干'}${p[k]}" style="color:var(--${k?zhiWx(p[1]):ganWx(p[0])})">${p[k]}</button>`).join('')}<div class="hide">${Q(HIDE[p[1]],g=>`<div><b style="color:var(--${ganWx(g)})">${g}</b> ${tenGod(c.day,g)}</div>`).join('')}</div></div>`:`<div class="slip"><small>时柱</small><small>不详</small><p style="padding:24px 6px;font-size:14px">知道时辰后再补上</p></div>`).join('');
 // 校准提示
 const n=[];
 if(c.dst)n.push(`出生时当地实行夏令时，钟表拨快了 ${c.dst} 分钟，已自动减回再排时柱。`);
 for(const[j,s]of[[c.prev,'之后'],[c.next,'之前']]){const g=Math.abs(j.ms-c.utc)/MIN;if(b.noHour?g<1440:g<=180){n.push(`出生在${j.name}（北京时间${fmt(j.ms+288e5)}）${s} ${g<60?Math.round(g)+' 分钟':'约 '+Math.round(g/60)+' 小时'}，${j.name==='立春'?'年柱和月柱':'月柱'}正好在这里换。${b.noHour?'时辰不详，请两种都看看。':'请确认出生时间准确。'}`)}}
 if(!b.noHour){
  if(c.late){const x=o({zi:b.zi==='23'?'0':'23'});n.push(`出生在 23 点后。现在按“${b.zi==='23'?'23 点换日':'0 点换日'}”，日柱是${c.p[2]}；另一派会排成${x[2]}。可在修改生日里切换。`)}
  const x=o({solar:!b.solar});if(x[2]!==c.p[2]||x[3]!==c.p[3])n.push(`${b.solar?'如果不用真太阳时':'如果按真太阳时'}，日时两柱会变成${x[2]} ${x[3]}。要不要用真太阳时，各派意见不一。`);
  if(b.solar){const t=new Date(c.local);n.push(`当地真太阳时约为 ${pad(t.getUTCHours())}:${pad(t.getUTCMinutes())}。`)}
 }else n.push('时辰不详，只排前三柱。起运时间按中午估算。');
 if(cb.y<1949&&cb.zone==='Asia/Shanghai')n.push('1949 年以前各地用的时间并不统一，这里按上海的历史时间推算，时柱仅供参考。');
 $('notes').innerHTML=n.map(t=>`<li>${esc(t)}</li>`).join('');
 const ex=[];if(Math.min(...[c.prev,c.next].map(j=>Math.abs(j.ms-c.utc)/MIN))<(b.noHour?1440:180))ex.push('出生时间正好在换月的边上，差一点月份的两个字就会变，请核对。');if(c.late)ex.push('出生在夜里 23 点以后，算当天还是第二天，两派做法不同。');
 $('rdtip').hidden=!b.demo;reader($('read'),c,{now:nowYear(),edge:ex},S.rd,e=>gloss(e));
 say();steps();luck();gloss($('deep'));if(S.view==='learn')learn();
}
$('saved').onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.del){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='再点一次删除';return}S.saved=S.saved.filter(x=>JSON.stringify(x)!==JSON.stringify(S.b));store.set('bz-saved',S.saved);S.b=S.saved[0]||DEMO}else S.b=S.saved[t.dataset.i];store.set('bz-cur',S.b);S.pick=[2,0];S.rd={i:0,all:S.rd.all};S.luck=S.year=null;openForm(false);chart()};
$('slips').onclick=e=>{const t=e.target.closest('[data-p]');if(t){S.pick=[+t.dataset.p[0],+t.dataset.p[1]];say()}};
function say(){let[i,k]=S.pick;if(!c.p[i])[i,k]=S.pick=[2,0];
 document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===`${i}${k}`));
 const x=c.p[i][k],me=ganWx(c.day),w=k?zhiWx(x):ganWx(x),PL=['年柱传统上看祖辈和早年，有的书也看父母','月柱传统上看父母、兄弟和青年时期','日柱看自己，日支看伴侣','时柱传统上看子女和晚年'][i];let h=`<h3>${k?Z(x):G(x)}　${N[i]}${k?'支':'干'}</h3>`;
 if(!k&&i===2)h+=`<p>这是<b>日主</b>，代表这张盘的主人。${x}是${yang(x)?'阳':'阴'}${w}，像${GINFO[x]}。</p><p>其他七个字都要和它比较，才知道各自的角色。</p>`;
 else if(!k){const t=tenGod(c.day,x);h+=`<p>${x}是${yang(x)?'阳':'阴'}${w}，像${GINFO[x].split('。')[0]}。</p><p>和日主${c.day}（${yang(c.day)?'阳':'阴'}${me}）比：${relText(me,w)}，阴阳${yang(x)===yang(c.day)?'相同':'不同'}，所以是<b>${t}</b>。</p><p>${t}：${TINFO[t]}。</p>`}
 else h+=`<p>${x}属${w}，生肖${ZM[ZHI.indexOf(x)]}，${i===3?`时辰是 ${hours(x)}`:`对应月份是${MONTH[x]}`}。</p><p>里面藏着${Q(HIDE[x],g=>`${g}（${tenGod(c.day,g)}）`).join('、')}，第一个是主气。</p>${i===1?`<p>这是<b>月令</b>，判断强弱时最重要。日主${c.day}属${me}，在这个月处于“${stateOf(me,w)}”的状态。</p>`:''}`;
 $('say').innerHTML=h+`<p class="k">${PL}。点盘里其他字继续看。</p>`}

function steps(){
 const me=ganWx(c.day),p=c.p.filter(Boolean),mz=c.p[1][1],mw=zhiWx(mz);
 const{ling,roots,hs,shi,v}=strength(c),verdict={偏强:'三项大多占到，初步看偏强',偏弱:'占到的不多，初步看偏弱',强弱难定:'有得有失，强弱难定，需要细看'}[v],nh=c.p[3]?'':'<p class="k">时辰不详，这一步少了时柱，只能参考。</p>';
 const v3=strength(c).v3,pt=pattern(c),nd=needs(c),cb=combos(c),ny=nowYear(),li=c.luck.findIndex(l=>ny>=l.from&&ny<l.from+10),L=c.luck[Math.max(li,0)],lv=luckView(c,L);
 const cnt={};[...WX].forEach(w=>cnt[w]=0);p.forEach(x=>{cnt[ganWx(x[0])]++;cnt[zhiWx(x[1])]++});
 const inner=w=>p.some(x=>[...HIDE[x[1]]].some(g=>ganWx(g)===w));
 const miss=[...WX].filter(w=>!cnt[w]);
 const gods={};c.p.forEach((x,i)=>{if(!x)return;if(i!==2)(gods[tenGod(c.day,x[0])]??=[]).push(N[i]+'干');(gods[tenGod(c.day,HIDE[x[1]][0])]??=[]).push(N[i]+'支主气')});
 const top=Object.entries(gods).sort((a,b)=>b[1].length-a[1].length),r=relations(c);
 $('steps').innerHTML=[
 ['找日主',`<p>日主是${G(c.day)}，${yang(c.day)?'阳':'阴'}${me}。${GINFO[c.day]}。</p>`],
 ['看月令',`<p>生在${mz}月，${mw}当令。${relText(me,mw)}，日主处于“<b>${stateOf(me,mw)}</b>”。</p><p class="k">从强到弱依次是旺、相、休、囚、死，只是季节力量的名称，不是吉凶。</p>`],
 ['估强弱',`<p>得令：${ling?'有':'没有'}。得地：${roots.length?'有根，在'+roots.join('、'):'没有根'}。得势：${shi?'有，'+hs.join('、')+'帮身':hs.length?'不够，只有'+hs[0]+'帮身':'没有帮身的天干'}。</p><p><b>${v3===v?verdict:v}。</b>${v3!==v?'只看这三项会说'+v3+'，再算上每个字的份量，结论改成'+v+'。':''}</p><p class="k">这是入门用的粗略判断，深入分析还要看合冲、寒暖和字与字的远近。得地只算年、日、时支里的同类，印不算；算法不同，结论也会不同。</p>${nh}`],
 ['数五行',[...WX].map(w=>`<div class="bar"><b style="color:var(--${w})">${w}</b><i style="width:${cnt[w]/p.length/2*200>100?100:cnt[w]/p.length/2*200}%;background:var(--${w})"></i><span>${cnt[w]} 个</span></div>`).join('')+`<p class="k" style="margin-top:8px">${miss.length?`表面上没有${miss.join('、')}${miss.filter(inner).length?`，不过${miss.filter(inner).join('、')}藏在地支里`:''}。`:'五行都出现了。'}“缺什么补什么”是常见误解，缺的未必需要，要看强弱。</p>`],
 ['认十神',top.slice(0,4).map(([t,w])=>`<p><b>${t}</b>（${w.join('、')}）${TINFO[t].split('。').slice(1).join('。')}。</p>`).join('')+(cb.length?`<p>配合：${cb.slice(0,3).map(x=>`<b>${x.n}</b>（${x.at}）`).join('、')}。怎么看，见课程“十神怎么配合”。</p>`:'')],
 ['查合冲',r.length?r.map(x=>`<p><b>${x.t}</b>：${x.d}。</p>`).join(''):'<p>没有明显的合冲刑害，盘面比较安静。</p>'],
 ['定格局',`<p><b>${pt.name}</b>。${pt.why}。</p>${pt.alt?`<p>${pt.alt}。</p>`:''}<p class="k">规则：先看月支藏的字，谁透出天干就取谁，主气优先；都不透就取主气。会局等变化这里没有算进去。</p>`],
 ['看需要什么',`${nd.fu.length?`<p>按扶抑，日主${v}，可以找：</p>${nd.fu.map(([w,t])=>`<p>${han(w,w)}（${t}）：${nd.at(w)}。</p>`).join('')}`:'<p>按扶抑，强弱难定，先不急着选。把说它强和说它弱的理由各列一遍，再看哪边更站得住。</p>'}<p>${nd.tiao?`按调候，生在${nd.tiao==='火'?'冬天，要火来暖':'夏天，要水来润'}：${nd.at(nd.tiao)}。`:'按调候，春秋两季冷暖不极端，一般不是重点。'}${nd.agree===true?'两条思路有相同的答案，判断比较稳。':nd.agree===false?'两条思路答案不同，要取舍，这正是各派分歧的地方。':''}</p><p class="k">这是可以考虑的方向，不是定论。</p>${nh}`],
 ['看大运',`<p>${li<0?'第一步':'现在走的'}大运是<b>${L.gz}</b>（${L.from}年起）。</p><p>天干${lv.g}。</p><p>地支${lv.z}。</p><p>${lv.m.length?'和原盘：'+lv.m.join('、')+'。':'和原盘没有明显的合冲。'}</p><p class="k">天干地支分开看，常常一半合适一半不合适。流年也用同样的办法。</p>`]
 ].map(([t,h],i)=>{const k=[2,5,5,1,4,6,7,7,7][i];return `<details class="st"${i<3?' open':''}><summary>第${'一二三四五六七八九'[i]}步　${t}</summary>${h}<button class="ls" data-les="${k}">学这一步：第 ${ORD.indexOf(k)+1} 课</button></details>`}).join('');
 $('sum').innerHTML=story(c,L).map(x=>`<p>${x}</p>`).join('')+nh}

$('steps').onclick=e=>{const t=e.target.closest('[data-les]');if(t){S.les=+t.dataset.les;S.u='adv';location.hash='learn'}};
$('allst').onclick=()=>$('steps').querySelectorAll('details').forEach(d=>d.open=true);
function luck(){
 const ny=nowYear(),s=c.start,t=s.date;
 $('luckinfo').innerHTML=`大运${c.fwd?'顺':'逆'}推，出生后约${s.y}年${s.m}个月起运，大约在${t.getUTCFullYear()}年${t.getUTCMonth()+1}月。之后十年一换，下面标的是周岁。`;
 const cur=c.luck.findIndex(l=>ny>=l.from&&ny<l.from+10);
 if(S.luck===null)S.luck=cur<0?0:cur;
 $('luck').innerHTML=c.luck.map((l,i)=>`<button data-i="${i}" aria-pressed="${i===S.luck}"><span class="han">${l.gz}</span>${l.from}<br>${l.age}–${l.age+9} 岁${i===cur?'<span class="now">现在</span>':''}</button>`).join('');
 const l=c.luck[S.luck],d=c.day,desc=z=>`天干${z[0]}是${tenGod(d,z[0])}，地支${z[1]}主气是${tenGod(d,HIDE[z[1]][0])}`;
 const hit=z=>{const m=meet(c,z);return m.length?'；和原盘的关系：'+m.join('、'):'；和原盘没有明显的合冲'};
 $('lucksay').innerHTML=`<b>${l.gz}大运</b>　${desc(l.gz)}${hit(l.gz)}。`;
 const ys=Q({length:10},(_,i)=>l.from+i);if(!ys.includes(S.year))S.year=ys.includes(ny)?ny:ys[0];
 $('years').innerHTML=ys.map(y=>`<button data-y="${y}" aria-pressed="${y===S.year}"><span class="han">${yearGz(y)}</span>${y}${y===ny?'<span class="now">今年</span>':''}</button>`).join('');
 $('yearsay').innerHTML=`<b>${S.year}年${yearGz(S.year)}</b>　${desc(yearGz(S.year))}${hit(yearGz(S.year))}。流年从当年立春算起。`}
$('luck').onclick=e=>{const t=e.target.closest('button');if(t){const x=$('luck').parentNode.scrollLeft;S.luck=+t.dataset.i;S.year=null;luck();$('luck').parentNode.scrollLeft=x}};
$('years').onclick=e=>{const t=e.target.closest('button');if(t){S.year=+t.dataset.y;luck()}};

// 入门七步
const unitNext=()=>UNITS.findIndex((_,i)=>!S.ud.includes(i));
function learn(){
 $('v-learn').querySelector('.learn').hidden=S.u!=='adv';$('unit').hidden=S.u==='adv';
 if(S.u==='adv')return lesson();
 if(S.u===null){const n=unitNext();
  $('unit').innerHTML=`<h2>七小步，看懂一张盘</h2><p>每步只讲一件事，动手玩一下，再答一道小题。</p><ol class="ul">${UNITS.map((x,i)=>`<li><button data-un="${i}" class="${i===n?'nx':''}"><b>${S.ud.includes(i)?'✓':i+1}</b><span>${x.t}</span></button></li>`).join('')}</ol><div class="mine"><b>${n<0?'七步都学完了。':'学完以后'}</b><br>想看书里的正式名称和规则，再读十节进阶课。<div class="chips" style="margin:10px 0 0"><button data-un="adv">看进阶课${S.done.length?`（学过 ${S.done.length} 节）`:''}</button></div></div>`;return}
 const i=S.u,x=UNITS[i],st=S.us[i]??={...x.s},A=x.ask,ok=st._p!==undefined;
 st._o??=shuf([0,1,2]);
 $('unit').innerHTML=`<p class="rn"><button data-un="list" class="lk0">全部七步</button>　第 ${i+1} 步</p><h2>${x.t}</h2><div class="u2"><div class="up">${x.pic(st,c)}</div><div>${x.b.map(t=>`<p>${t}</p>`).join('')}${x.mine?`<div class="mine"><b>${S.b.demo?'示例盘':'您的盘'}</b><br>${S.b.demo?x.mine(c).replace(/^您/,'主角').replace(/代表您/,'代表主角'):x.mine(c)}</div>`:''}<details class="rm"><summary>想深入一点</summary>${x.more}</details></div></div>
 <div class="uq"><h3>${A[0]}</h3><div class="opts">${st._o.map(k=>`<button data-ua="${k}" ${ok?'disabled':''} class="${ok&&k===A[2]?'ok':ok&&k===st._p?'no':''}">${A[1][k]}</button>`).join('')}</div><div aria-live="polite">${ok?`<p style="margin:14px 0"><b>${st._p===A[2]?'答对了。':'再想想。'}</b>${A[3]}</p><div class="chips">${i<UNITS.length-1?`<button class="go" data-un="${i+1}">下一步：${UNITS[i+1].t}</button>`:'<button class="go" data-un="end">去看名人的盘</button>'}${UQ[i]?`<button data-uz="${UQ[i]}">练几道类似的</button>`:''}</div>`:''}</div></div>`;
 gloss($('unit'))}
const uset=(k,v)=>{const st=S.us[S.u];if(k==='wx'){st.a=st.b;st.b=v}else{st[k]=v;if(k==='k'&&S.u===6)st.o=0}};
$('unit').onclick=e=>{const b=e.target.closest('[data-un],[data-u],[data-ua],[data-uz]');if(!b||b.disabled||b.tagName==='INPUT')return;const d=b.dataset;
 if(d.un!=null){if(d.un==='end'){location.hash='cases';return}S.u=d.un==='list'?null:d.un==='adv'?'adv':+d.un;learn();scrollTo(0,0);return}
 if(d.uz){S.topic=d.uz;ask();location.hash='quiz';return}
 if(d.ua!=null){S.us[S.u]._p=+d.ua;if(!S.ud.includes(S.u)){S.ud=[...S.ud,S.u];store.set('bz-u',S.ud)}DAY.mark(api,'l');learn();return}
 uset(d.u,d.v);learn();$('unit').querySelector(`[data-u="${d.u}"][data-v="${CSS.escape(d.v)}"]`)?.focus({preventScroll:true})};
$('unit').onkeydown=e=>{const g=e.target.closest('g[data-u]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
$('unit').oninput=e=>{const d=e.target.dataset;if(d.u){uset(d.u,e.target.value);const u=$('unit').querySelector('.up'),x=UNITS[S.u],t=document.createElement('div');t.innerHTML=x.pic(S.us[S.u],c);u.querySelector('.rs').replaceWith(t.querySelector('.rs'));u.querySelector('.ur b').textContent=t.querySelector('.ur b').textContent}};

// 进阶课程
function lesson(){
 const i=S.les,l=LESSONS[i],d=S.done;
 $('toc').innerHTML=ORD.map((k,n)=>{const x=LESSONS[k];return `<li><button data-i="${k}" ${k===i?'aria-current="true"':''}>${n+1}. ${x.t}${d.includes(k)?' ✓':''}</button></li>`}).join('');
 $('lesson').innerHTML=`<p><button id="uback">回到七小步</button></p><h2>${l.t}</h2>${l.b({...c,demo:S.b.demo})}<div class="mine"><b>${S.b.demo?'对照示例盘':'对照您的盘'}</b><br>${l.m(c)}</div><div class="chips"><button class="go" id="ok">${d.includes(i)?'取消“学会了”':'学会了'}</button>${l.q?`<button id="toq">练${l.q}</button>`:''}${ORD.indexOf(i)<ORD.length-1?'<button id="nx">下一课</button>':''}</div>`;
 $('uback').onclick=()=>{S.u=null;learn();scrollTo(0,0)};
 $('ok').onclick=()=>{S.done=d.includes(i)?d.filter(x=>x!==i):[...d,i];store.set('bz-done',S.done);if(S.done.includes(i))DAY.mark(api,'l');lesson()};
 if($('toq'))$('toq').onclick=()=>{S.topic=l.q;ask();location.hash='quiz'};
 if($('nx'))$('nx').onclick=()=>{S.les=ORD[ORD.indexOf(i)+1];lesson();scrollTo(0,0)};
 if($('wxsvg'))wheel();
 if($('tensel')){$('tensel').value=c.day;const f=()=>$('tentab').innerHTML=T.ten($('tensel').value);$('tensel').onchange=f;f()}
 const a=$('toc').querySelector('[aria-current]');$('toc').scrollLeft=a.offsetLeft-$('toc').offsetLeft-16}
$('toc').onclick=e=>{const t=e.target.closest('button');if(t){S.les=+t.dataset.i;lesson()}};
function wheel(){
 const P=[...WX].map((w,i)=>{const a=(-90+72*i)*Math.PI/180;return[170+118*Math.cos(a),165+118*Math.sin(a)]}),me=S.wx,m=WX.indexOf(me);
 const line=(i,j,k)=>{const[a,b]=P[i],[x,y]=P[j],L=Math.hypot(x-a,y-b),u=(x-a)/L,v=(y-b)/L,on=i===m||j===m;return `<line x1="${a+u*38}" y1="${b+v*38}" x2="${x-u*44}" y2="${y-v*44}" stroke="var(--${k?'rt':'木'})" stroke-width="${on?4:1.5}" opacity="${on?1:.4}" ${k?'stroke-dasharray="7 6"':''} marker-end="url(#a${k})"/>`};
 $('wxsvg').innerHTML=`<svg viewBox="0 0 340 320" role="group" aria-label="五行生克图"><defs>${[0,1].map(k=>`<marker id="a${k}" viewBox="0 0 8 8" refX="5" refY="4" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L8 4L0 8Z" fill="var(--${k?'rt':'木'})"/></marker>`).join('')}</defs>${P.map((_,i)=>line(i,(i+1)%5,0)+line(i,(i+2)%5,1)).join('')}${P.map(([x,y],i)=>`<g role="button" tabindex="0" aria-label="${WX[i]}" data-w="${WX[i]}"><circle cx="${x}" cy="${y}" r="34" fill="var(--${WX[i]})" stroke="var(--yel)" stroke-width="${i===m?6:0}"/><text x="${x}" y="${y+11}" text-anchor="middle" class="han" font-size="30" fill="var(--bg)">${WX[i]}</text></g>`).join('')}</svg>`;
 const w=k=>{const x=WX[mod(m+k,5)];return `<b style="color:var(--${x})">${x}</b>`};
 $('wxsay').innerHTML=`<h3>以${me}为中心</h3><p>同类：${w(0)}（比劫）<br>${me}生${w(1)}（食伤）<br>${me}克${w(2)}（财）<br>${w(3)}克${me}（官杀）<br>${w(4)}生${me}（印）</p><p class="k">绿色实线是生，红色虚线是克。括号里是十神的分组，第五课会讲。</p>`;
 $('wxsvg').querySelectorAll('g[data-w]').forEach(g=>{g.onclick=()=>{S.wx=g.dataset.w;wheel()};g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();S.wx=g.dataset.w;wheel();$('wxsvg').querySelector(`[data-w=${S.wx}]`).focus()}}})}

// 看盘实例
const mini=(x,full)=>`<div class="mini"><div class="slips">${x.p.map((p,n)=>`<div class="slip${n===2?' me':''}"><small>${N[n]}柱</small><small>${n===2?'日主':full?tenGod(x.day,p[0]):'　'}</small>${G(p[0])}${Z(p[1])}${full?`<div class="hide">${Q(HIDE[p[1]],g=>`<div><b style="color:var(--${ganWx(g)})">${g}</b> ${tenGod(x.day,g)}</div>`).join('')}</div>`:''}</div>`).join('')}</div></div>`;
function kase(){const w=S.who,box=$('case');
 if(w===null){box.innerHTML=`<h2>名人的盘</h2><p>拿真实的人来对照。先看盘怎么讲，再看这个人实际怎么过，像的和不像的都写出来。</p><div class="pg">${PEOPLE.map((x,i)=>{const y=personChart(x);return `<button data-w="${i}">${scene(y.day,y.p[1][1],y.p[3]&&y.p[3][1],power(y).sh,{tag:x.n})}<b class="han">${x.n}</b><span>${x.life.replace(/^.*?，/,'')}　${seaName(y.p[1][1])}的${STEM[y.day].n}</span></button>`}).join('')}</div>
 <h2 style="margin-top:34px">四季示例</h2><p>特意挑的四张盘，不是真人。放在一起比，差别最清楚。</p><div class="pg">${CASES.map((k,i)=>{const y=cast({...DEMO,...k.b});return `<button data-w="e${i}">${scene(y.day,y.p[1][1],y.p[3][1],power(y).sh,{tag:'主角'})}<b class="han">${k.t}</b><span>${k.s}</span></button>`}).join('')}</div><p class="k">只用已经去世的历史人物。对照是事后做的，知道结局再去找相似，总能找到一些，所以不能证明八字准。</p>`;return}
 const ex=typeof w==='string',x=ex?CASES[+w[1]]:PEOPLE[w],y=ex?cast({...DEMO,...x.b}):personChart(x),st=S.wr[w]??={i:0,...(ex?{}:{l:y.luck.findIndex(l=>x.ev[l.from])})},list='<p class="rn"><button data-w="list" class="lk0">全部例子</button></p>';
 box.innerHTML=ex?`${list}<h2>${x.t}</h2><p>${x.b.sex}，${x.b.y}年${x.b.m}月${x.b.d}日 ${x.b.h} 点，北京。不是真人。</p><div class="rdr" id="crd"></div><details class="rm"><summary>书里会怎么讲（进阶）</summary>${x.q.map(([q,a])=>`<h3>${q}</h3>${a}`).join('')}<div class="mine">${x.z}</div></details><div class="chips" style="margin-top:16px"><button data-w="open">在排盘里打开</button></div>`
 :`${list}<h2>${x.n}</h2><p class="k">${x.life}</p><p>${x.who}</p><div class="pb"><p><b>生日：</b>${x.when}</p><p><b>${x.cred}。</b>${x.credT}</p>${x.old?`<blockquote>“${x.old[0]}”<cite>${x.old[1]}</cite></blockquote><p>${x.oldT}</p>`:''}</div><h3 style="margin:26px 0 10px">按本工具的方法来讲</h3><div class="rdr" id="crd"></div><h3 style="margin:30px 0 10px">和真实的人生对一对</h3><div class="yn"><div><h4>像的地方</h4><ul>${x.yes.map(t=>`<li>${t}</li>`).join('')}</ul></div><div><h4>不像的地方</h4><ul>${x.no.map(t=>`<li>${t}</li>`).join('')}</ul></div></div><p class="k">这是知道结局以后再来对照，总能找到像的地方，不能证明八字准。</p><details class="rm"><summary>资料出处</summary><ul>${x.src.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul><p class="k">古代日期按当时的历法换算。大运从哪年开始，前后可能差一年。</p></details><div class="chips" style="margin-top:16px">${w<PEOPLE.length-1?`<button class="go" data-w="${w+1}">下一位：${PEOPLE[w+1].n}</button>`:''}</div>`;
 reader($('crd'),y,ex?{luck:false,tag:'主角',pro:'主角'}:{now:0,tag:x.n,pro:x.pro,by:x.by,ev:x.ev,max:y.luck.findLastIndex(l=>x.ev[l.from])+1},st,e=>gloss(e));gloss(box)}
$('case').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;const d=b.dataset.w;
 if(d==='open'){S.b={...DEMO,...CASES[+S.who[1]].b};S.pick=[2,0];S.rd={i:0};S.luck=S.year=null;openForm(false);chart();location.hash='chart';return}
 S.who=d==='list'?null:/^e/.test(d)?d:+d;kase();scrollTo(0,0)});

// 练习
const R=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mk=(q,a,pool,why)=>({q,a,why,o:shuf([a,...shuf([...new Set(pool)].filter(x=>x!==a)).slice(0,3)])});
const QZ={
 看图:()=>{const g=R(GAN),x=mk(R([0,1])?'这是哪个字？':'图里的东西，古人用哪个字来比？',g,[...GAN],`${g}像${STEM[g].n}，属${ganWx(g)}。`);x.img=g;return x},
 季节:()=>{const g=R(['甲','乙','丙','丁','庚','辛','壬','癸']),w=ganWx(g),a={木:'春天',火:'夏天',金:'秋天',水:'冬天'}[w];return mk(`${STEM[g].n}属${w}，在哪个季节最有力？`,a,['春天','夏天','秋天','冬天'],`${w}在${a}正当季。`)},
 角色:()=>{const d=R(GAN),k=R([0,1,2,3,4]),me=ganWx(d),w=WX[mod(WX.indexOf(me)+k,5)];return mk(`您是${STEM[d].n}，属${me}。见到${w}，它是什么角色？`,ROLE[k].n,ROLE.map(r=>r.n),`${relText(me,w)}。${ROLE[k].w}就是${ROLE[k].n}，书里叫${ROLE[k].o}。`)},
 五行:()=>{const a=R(WX),k=R([1,2,3,4]),b=WX[mod(WX.indexOf(a)+k,5)];return mk([,`${a}生什么？`,`${a}克什么？`,`什么克${a}？`,`什么生${a}？`][k],b,[...WX],relText(a,b)+'。')},
 天干:()=>{const g=R(GAN),a=(yang(g)?'阳':'阴')+ganWx(g);return mk(`“${g}”的阴阳五行是？`,a,[...WX].flatMap(w=>['阳'+w,'阴'+w]),`${g}是${a}，取象是${GINFO[g].split('。')[0]}。`)},
 地支:()=>{const z=R(ZHI),k=R([0,1,2]),i=ZHI.indexOf(z);return k===0?mk(`“${z}”的主气五行是？`,zhiWx(z),[...WX],`${z}藏${[...HIDE[z]].join('、')}，主气${HIDE[z][0]}属${zhiWx(z)}。`):k===1?mk(`${hours(z)}是什么时辰？`,z+'时',[...ZHI].map(x=>x+'时'),`${z}时是 ${hours(z)}。`):mk(`${MONTH[z]}是哪个月？`,z+'月',[...ZHI].map(x=>x+'月'),`从${MONTH[z].split('到')[0]}那一刻起进入${z}月。`)},
 十神:()=>{const d=R(GAN),g=R(GAN),a=tenGod(d,g);return mk(`日主是${d}，见到${g}是什么？`,a,[...new Set([...TEN[rel(ganWx(d),ganWx(g))],...shuf(TEN.flat())])].slice(0,4),`${relText(ganWx(d),ganWx(g))}，阴阳${yang(d)===yang(g)?'相同':'不同'}，所以是${a}。`)},
 旺衰:()=>{const w=R(WX),z=R(ZHI),a=stateOf(w,zhiWx(z));return mk(`${w}在${z}月处于什么状态？`,a,['旺','相','休','囚','死'],`${z}月${zhiWx(z)}当令，${relText(w,zhiWx(z))}，所以是“${a}”。`)},
 合冲:()=>{const k=R([0,1,2]);if(k===0){const p=R(PAIR.六冲),f=R([0,1]);return mk(`和“${p[f]}”相冲的是？`,p[1-f],[...ZHI].filter(x=>x!==p[f]),`${p}相冲，在十二地支的圆上正好相对。`)}if(k===1){const p=R(PAIR.六合),f=R([0,1]);return mk(`和“${p[f]}”六合的是？`,p[1-f],[...ZHI].filter(x=>x!==p[f]),`${p[0]}${p[1]}六合。`)}const p=R(PAIR.三合);return mk(`${p.slice(0,3).join('')}三合成什么局？`,p[3]+'局',['水局','木局','火局','金局'],`中间的${p[1]}是${p[3]}最旺的一支，所以合${p[3]}局。`)},
 藏干:()=>{const z=R(ZHI);return R([0,1])?mk(`“${z}”里藏着哪些天干？`,[...HIDE[z]].join('、'),Object.values(HIDE).map(h=>[...h].join('、')),`${z}藏${[...HIDE[z]].join('、')}，${HIDE[z][0]}是主气。`):mk(`“${z}”的主气是哪个天干？`,HIDE[z][0],[...HIDE[z],...GAN],`${z}藏${[...HIDE[z]].join('、')}，排第一的是主气。`)},
 配合:()=>{const x=R(COMBO);return mk(`“${x.how}”，这种配合叫什么？`,x.n,COMBO.map(y=>y.n),x.when+'。')}
};
const WQ='整盘';
// “学过的”只出已学课程的题；答错的进错题本，再答对就移出
const known=()=>{const t=[...S.ud.map(i=>UQ[i]),...S.done.map(i=>LESSONS[i]?.q)].filter(x=>QZ[x]);if(t.includes('地支'))t.push('藏干');return t.length?t:['看图']};
const keep=(x,ok)=>{const y=S.wrong.filter(z=>z.q!==x.q||z.a!==x.a);S.wrong=(ok?y:[{q:x.q,img:x.img,a:x.a,why:x.why,o:x.o,k:x.k},...y]).slice(0,50);store.set('bz-wrong',S.wrong)};
function ask(){if(S.topic==='错题'){const l=S.wrong.length>1&&q?S.wrong.filter(x=>x.q!==q.q||x.a!==q.a):S.wrong,x=l.length?R(l):null;q=x?{...x,o:shuf(x.o)}:{k:'空'};return quiz()}if(S.topic===WQ){q={k:WQ,...wholeQuiz(mk,R)};return quiz()}const k=S.topic==='全部'?R(Object.keys(QZ)):S.topic==='学过的'?R(known()):S.topic;q=QZ[k]();q.k=k;quiz()}
function whole(){const x=cast({...DEMO,...q.b}),t=q.qs[q.i],done=t&&t.pick!==undefined,end=q.i>=q.qs.length,ok=q.qs.filter(y=>y.pick===y.a).length;
 $('quiz').innerHTML=mini(x,end)+(end?`<p class="q han" style="min-height:0">六题对了 ${ok} 题</p>${q.qs.map((y,n)=>`<p>${y.pick===y.a?'✓':'✗'} ${n+1}. ${y.q}<b>${y.a}</b></p>`).join('')}<div class="mine"><b>连成一段话</b><br>${story(x).join('')}</div><div class="chips"><button class="go" id="nq">换一张盘</button><button id="wo">在排盘里打开</button></div>`:`<p class="k">第 ${q.i+1} 题，共 ${q.qs.length} 题</p><p class="q han">${t.q}</p><div class="opts">${t.o.map(o=>`<button ${done?'disabled':''} class="${done&&o===t.a?'ok':done&&o===t.pick?'no':''}">${o}</button>`).join('')}</div><div aria-live="polite" style="min-height:120px;margin-top:18px">${done?`<p><b>${t.pick===t.a?'答对了。':'答案是'+t.a+'。'}</b>${t.why}</p><button class="go" id="nq">${q.i<q.qs.length-1?'下一题':'看总结'}</button>`:''}</div>`);
 if($('nq')){$('nq').onclick=()=>{if(end)return ask();q.i++;whole()};if(done)$('nq').focus({preventScroll:true})}
 if($('wo'))$('wo').onclick=()=>{S.b={...DEMO,...q.b};S.pick=[2,0];S.rd={i:0,all:S.rd.all};S.luck=S.year=null;openForm(false);chart();location.hash='chart'}}
function quiz(){
 $('topics').innerHTML=(S.more||!['学过的','错题','看图','五行','季节','角色'].includes(S.topic)?['学过的','错题','全部',...Object.keys(QZ),WQ]:['学过的','错题','看图','五行','季节','角色','更难的']).map(t=>`<button data-t="${t}" aria-pressed="${t===S.topic}">${t}${t==='错题'&&S.wrong.length?' '+S.wrong.length:''}</button>`).join('');
 if(q.k===WQ)return whole();
 if(q.k==='空'){$('quiz').innerHTML='<p>没有错题。答错的题会自动收到这里，再答对就移出去。</p>';return}
 const done=q.pick!==undefined;
 $('quiz').innerHTML=`${q.img&&STEM[q.img]?`<div class="qi">${thing(q.img)}</div>`:''}<p class="q han">${q.q}</p><div class="opts">${q.o.map(o=>`<button ${done?'disabled':''} class="${done&&o===q.a?'ok':done&&o===q.pick?'no':''}">${o}</button>`).join('')}</div><div aria-live="polite" style="min-height:120px;margin-top:18px">${done?`<p><b>${q.pick===q.a?'答对了。':'答案是'+q.a+'。'}</b>${q.why}</p><button class="go" id="nq">下一题</button>`:''}</div><p class="k">${S.total?`这次答了 ${S.total} 题，对了 ${S.right} 题。${S.topic==='学过的'?'每学一步，这里就会多出一类题。':''}`:'每题答完都会告诉您为什么。'}</p>`;
 if(done){$('nq').onclick=ask;$('nq').focus({preventScroll:true})}}
$('quiz').onclick=e=>{const t=e.target.closest('.opts button');if(!t)return;if(q.k===WQ){const w=q.qs[q.i];if(w.pick===undefined){w.pick=t.textContent;DAY.mark(api,'q');whole()}return}if(q.pick!==undefined)return;q.pick=t.textContent;S.total++;if(q.pick===q.a)S.right++;keep(q,q.pick===q.a);DAY.mark(api,'q');quiz()};
$('topics').onclick=e=>{const t=e.target.closest('button');if(t){if(t.dataset.t==='更难的'){S.more=true;quiz();return}S.topic=t.dataset.t;ask()}};

$('tables').innerHTML=`<div><h3>十天干</h3>${T.gan()}<h3>五行旺相休囚死</h3>${T.state()}<h3>合冲刑害</h3>${T.rel()}</div><div><h3>十二地支</h3>${T.zhi()}<h3>十神</h3>${T.tinfo()}</div>`;
// 导航：八字的五个页面写在 index.html；面相、手相的页面由 face.js、palm.js 提供
const BZ=[['chart','解读'],['learn','学'],['cases','名人'],['quiz','练习'],['tables','名词']],FPM=Object.fromEntries(SUBJ.map(([k,,,m])=>[k,m()]).filter(x=>x[1]));
const TOP=[['bz','chart','八字'],...SUBJ.filter(x=>FPM[x[0]]).map(x=>[x[0],x[0],x[1]]),['day','day-now','每日'],['my','my-read','我的']];
$('mods').innerHTML=TOP.map(x=>`<a href="#${x[1]}">${x[2]}</a>`).join('');
const LEAD={my:'只有您自己看得到',day:'每天一点，慢慢变好',bz:'把八个字，看成一幅画',...Object.fromEntries(SUBJ.map(x=>[x[0],x[2]]))};
const fpMem={},api={gloss:e=>{const k=S.view.split('-')[0];gloss(e,FPM[k]&&SUBJ.some(x=>x[0]===k)?k:'')},get:k=>fpMem[k]??store.get('bz-fp-'+k),set:(k,v)=>{fpMem[k]=v;store.set('bz-fp-'+k,v)}};
// 备份：只认这些键
const BK=['bz-cur','bz-saved','bz-done','bz-u','bz-wrong','bz-fp-day','bz-fp-habit','bz-fp-like','bz-fp-my',...SUBJ.map(x=>'bz-fp-'+x[0])],HEAD='命相入门备份：';
const unpack=t=>{const i=t.indexOf('{'),o=JSON.parse(t.slice(i,t.lastIndexOf('}')+1));if(!t.includes(HEAD)||typeof o!=='object')throw 0;if(o['bz-cur'])cast(toCast(o['bz-cur']));return o};
const go=h=>{location.hash=h};
const DAY=window.DAILY({chart:()=>c,demo:()=>!!S.b.demo,go,
 nextLesson:()=>{const k=unitNext();return k<0?null:{n:k+1,t:UNITS[k].t}},
 goLesson:()=>{const k=unitNext();S.u=k<0?null:k;go('learn');if(S.view==='learn')learn()},
 startQuiz:()=>{S.topic='学过的';ask();go('quiz')},
 birth:()=>{go('chart');if($('form').hidden)$('edit').click()},
 backup:()=>{const o={};for(const k of BK){const v=k.startsWith('bz-fp-')?api.get(k.slice(6)):store.get(k);if(v!=null)o[k]=v}return HEAD+JSON.stringify(o)},
 check:t=>{try{unpack(t);return ''}catch{return '这段文字不完整，或不是本工具的备份。请重新复制全部文字。'}},
 restore:t=>{const o=unpack(t);for(const k of BK)if(o[k]!=null){store.set(k,o[k]);if(k.startsWith('bz-fp-'))fpMem[k.slice(6)]=o[k]}
  S.b=store.get('bz-cur')||DEMO;S.saved=store.get('bz-saved')||[];S.done=store.get('bz-done')||[];S.ud=store.get('bz-u')||[];S.wrong=store.get('bz-wrong')||[];S.pick=[2,0];S.rd={i:0,all:S.rd.all};S.luck=S.year=null;chart();go('day-now')}});
FPM.day=DAY;FPM.my=window.MINE({go});
function route(){const h=location.hash.slice(1)||'chart',[mk0,vid]=h.split('-'),M=FPM[mk0],fv=M&&(M.views.find(x=>x.id===vid)||M.views[0]);
 const mod=fv?mk0:'bz',v=fv?mk0+'-'+fv.id:BZ.some(x=>x[0]===h)?h:'chart',ch=S.view&&S.view!==v;S.view=v;
 for(const[x]of BZ)$('v-'+x).hidden=x!==v;$('v-fp').hidden=!fv;
 $('lead').textContent=LEAD[mod];
 const cur=(e,on)=>on?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current');
 TOP.forEach((x,n)=>cur($('mods').children[n],x[0]===mod));{const m=$('mods'),a=m.querySelector('[aria-current]');if(a.offsetLeft+a.offsetWidth>m.scrollLeft+m.clientWidth||a.offsetLeft<m.scrollLeft)m.scrollLeft=a.offsetLeft-16}
 $('views').innerHTML=(fv?M.views.map(x=>[mk0+'-'+x.id,x.t]):BZ).map(x=>`<a href="#${x[0]}">${x[1]}</a>`).join('');
 for(const e of $('views').children)cur(e,e.hash==='#'+v);
 if(fv&&(ch||!$('v-fp').firstChild)){const f=$('v-fp');f.innerHTML=f.className='';f.onclick=f.oninput=null;fv.mount($('v-fp'),api)}
 if(v==='learn')learn();if(v==='cases')kase();if(v==='tables')termPage($('terms'),S.tm);if(ch)scrollTo(0,0)}
addEventListener('hashchange',route);
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({S,q,fpMem,form:$('form').hidden?null:raw()}));
const start=d=>{if(d&&d.S){Object.assign(S,d.S);q=d.q;Object.assign(fpMem,d.fpMem)}chart();if(q)quiz();else ask();route();if(d&&d.form){fill(d.form);openForm(true)}};
hot?.ready?hot.ready(start):start(hot?.data);
}
