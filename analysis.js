// 整盘判断：强弱、格局、需要什么、十神配合、大运作用、总结。都是入门级规则，界面上要写明有分歧。
const PN=['年','月','日','时'],EARTH='辰戌丑未',join=a=>a.join('、');
function strength(c){
 const me=ganWx(c.day),mw=zhiWx(c.p[1][1]),help=w=>[0,4].includes(rel(me,w)),ling=help(mw);
 const roots=c.p.map((x,i)=>x&&i!==1&&[...HIDE[x[1]]].some(g=>ganWx(g)===me)?PN[i]+'支'+x[1]:0).filter(Boolean);
 const hs=c.p.map((x,i)=>x&&i!==2&&help(ganWx(x[0]))?x[0]:0).filter(Boolean);
 const shi=hs.length>=2,sc=ling+(roots.length>0)+shi;
 let v=sc===3||(ling&&roots.length>=2)?'偏强':sc===0||(!ling&&sc===1)?'偏弱':'强弱难定';
 // 再和加权份量（reading.js 的 power）对一遍：一致才下结论，v3 是只看三项的结果
 const h=power(c).help,v3=v;v=v3==='偏强'?h>=.5?v3:'强弱难定':v3==='偏弱'?h<.5?v3:'强弱难定':h>=.6?'偏强':h<=.3?'偏弱':v3;
 return{me,mw,ling,roots,hs,shi,v,v3}}
// 月支藏干谁透出天干就取谁；主气优先；都不透取主气；和日主同类的月令另论
function pattern(c){
 const d=c.day,z=c.p[1][1],hid=[...HIDE[z]],st=c.p.map((x,i)=>x&&i!==2?x[0]:0),same=g=>ganWx(g)===ganWx(d);
 const where=g=>PN[st.indexOf(g)]+'干',out=hid.filter(g=>st.includes(g)),oth=out.filter(g=>!same(g));let name,why,alt='';
 if(same(hid[0])&&!EARTH.includes(z)){
  name=yang(hid[0])===yang(d)?'建禄格':yang(d)?'月刃格':'月劫格';why=`${z}的主气${hid[0]}和日主同类，不入常说的八格，另叫${name}，要到别处找能平衡它的字`;
  if(oth.length)alt=`${z}里藏的${join(oth)}透出天干，也是要留意的重点`}
 else{
  const pick=out.includes(hid[0])&&!same(hid[0])?hid[0]:oth[0]||(same(hid[0])?null:hid[0]);
  if(!pick){name='月令同类，另论';why=`${z}的主气${hid[0]}和日主同类，藏的其他字又没有透出，要看别处哪个字有力`}
  else{name=tenGod(d,pick)+'格';why=pick===hid[0]?(out.includes(pick)?`${z}的主气${pick}透出在${where(pick)}`:`${z}里藏的字没有合适的透出，取主气${pick}`):`${z}的主气${hid[0]}${same(hid[0])?'和日主同类':'没有透出'}，而藏着的${pick}透出在${where(pick)}，由它作主`;
   const rest=oth.filter(g=>g!==pick);if(rest.length)alt=`${join(rest)}也透出了，也有人会兼看${join(rest.map(g=>tenGod(d,g)+'格'))}`}}
 if(d==='戊'&&z==='巳'||d==='己'&&z==='午')alt=`${d}的禄在${z}，也有人看作建禄格`;
 if(d==='戊'&&z==='午')alt='也有人把戊生午月看作月刃格';
 return{name,why,alt}}
function needs(c){
 const s=strength(c),i=WX.indexOf(s.me),w=k=>WX[mod(i+k,5)],z=c.p[1][1];
 const fu=s.v==='偏强'?[[w(1),'食伤，疏导'],[w(2),'财，消耗'],[w(3),'官杀，克制']]:s.v==='偏弱'?[[w(4),'印，生助'],[w(0),'比劫，帮忙']]:[];
 const tiao='亥子丑'.includes(z)?'火':'巳午未'.includes(z)?'水':'';
 const at=x=>{const a=[];c.p.forEach((p,n)=>{if(!p)return;if(n!==2&&ganWx(p[0])===x)a.push(PN[n]+'干'+p[0]);if(zhiWx(p[1])===x)a.push(PN[n]+'支'+p[1])});if(a.length)return '盘里有'+join(a);
  const h=c.p.map((p,n)=>p&&[...HIDE[p[1]]].some(g=>ganWx(g)===x)?PN[n]+'支'+p[1]:0).filter(Boolean);return h.length?'只藏在'+join(h)+'里':'盘里没有'};
 return{s,fu,tiao,at,agree:tiao&&fu.length?fu.some(f=>f[0]===tiao):null}}
const COMBO=[
 {n:'食神制杀',a:['食神'],b:['七杀'],how:'食神克住七杀',when:'七杀有压力，食神能管住它，压力变成动力。食神太重、七杀太轻，又会管过头'},
 {n:'伤官见官',a:['伤官'],b:['正官'],how:'伤官克正官',when:'一个不服管，一个讲规矩，容易顶撞。有印管住伤官，或有财在中间过渡，矛盾会缓和'},
 {n:'官印相生',a:['正官'],b:['正印','偏印'],how:'官生印，印生日主',when:'约束转成了支持，日主偏弱时尤其合适'},
 {n:'杀印相生',a:['七杀'],b:['正印','偏印'],how:'杀生印，印生日主',when:'把压力化成助力，也叫化杀，日主偏弱时尤其合适'},
 {n:'伤官配印',a:['伤官'],b:['正印','偏印'],how:'印克伤官，又生日主',when:'才气有了分寸，适合伤官重而日主偏弱的盘'},
 {n:'食伤生财',a:['食神','伤官'],b:['正财','偏财'],how:'日主生食伤，食伤生财',when:'靠才艺和表达换来收获。日主要有力，太弱会吃不消'},
 {n:'财生官杀',a:['正财','偏财'],b:['正官','七杀'],how:'财生官杀',when:'生正官多看作好的配合；生七杀会加重压力，日主弱时要小心'},
 {n:'枭神夺食',a:['偏印'],b:['食神'],how:'偏印克食神',when:'食神正派上用场时，被偏印压住就可惜。有财管住偏印可以缓解'},
 {n:'财坏印',a:['正财','偏财'],b:['正印','偏印'],how:'财克印',when:'日主弱、正要靠印时最怕这样。印太多时，财来克反而合适'},
 {n:'比劫夺财',a:['比肩','劫财'],b:['正财','偏财'],how:'比劫克财',when:'日主强、同类多而财少时，像僧多粥少。日主弱、财太多时，比劫反而是帮手'},
 {n:'官杀混杂',a:['正官'],b:['七杀'],how:'正官和七杀同时出现',when:'约束来自两头，不够清爽。去掉或合住一个，就清楚了'}];
// 只看天干和地支主气，至少一方在天干上才算
function combos(c){
 const at={};c.p.forEach((p,i)=>{if(!p)return;if(i!==2)(at[tenGod(c.day,p[0])]??=[]).push([PN[i]+'干'+p[0],1]);(at[tenGod(c.day,HIDE[p[1]][0])]??=[]).push([PN[i]+'支'+p[1],0])});
 const get=l=>l.flatMap(t=>at[t]||[]);
 return COMBO.map(k=>{const a=get(k.a),b=get(k.b),up=x=>x.some(y=>y[1]);
  if(!a.length||!b.length||!(up(a)||up(b))||k.n==='比劫夺财'&&a.length<2)return 0;
  return{...k,both:up(a)&&up(b),at:`${join(a.map(x=>x[0]))} 对 ${join(b.map(x=>x[0]))}`}}).filter(Boolean).sort((x,y)=>y.both-x.both)}
// 新来的干支（大运、流年）和原盘发生的关系
function meet(c,n){
 const a=[],pz=c.p.filter(Boolean).map(x=>x[1]),eq=(l,x,y)=>l.some(q=>q[0]===x&&q[1]===y||q[0]===y&&q[1]===x),[g,z]=n;
 c.p.forEach((x,i)=>{if(!x)return;const T=PN[i]+'干'+x[0],B=PN[i]+'支'+x[1];
  if(eq(PAIR.天干冲,g,x[0]))a.push('冲'+T);if(eq(PAIR.五合,g,x[0]))a.push('合'+T);
  if(eq(PAIR.六冲,z,x[1]))a.push('冲'+B);if(eq(PAIR.六合,z,x[1]))a.push('合'+B);if(eq(PAIR.六害,z,x[1]))a.push('害'+B);
  if(eq(['子卯'],z,x[1])||z===x[1]&&'辰午酉亥'.includes(z))a.push('刑'+B)});
 const done=l=>l.includes(z)&&!pz.includes(z)&&l.every(y=>y===z||pz.includes(y));
 for(const t of['三合','三会'])for(const l of PAIR[t])if(done(l.slice(0,3)))a.push(`凑齐${l.slice(0,3).join('')}${t}${l[3]}`);
 for(const l of['寅巳申','丑戌未'])if(done([...l]))a.push(`凑齐${l}三刑`);
 for(const l of PAIR.半合)if(done(l.slice(0,2))&&!PAIR.三合.some(t=>t[3]===l[2]&&done(t.slice(0,3))))a.push(`和${l[0]===z?l[1]:l[0]}半合${l[2]}`);
 return a}
function luckView(c,l){
 const n=needs(c),want=n.fu.map(f=>f[0]).concat(n.tiao||[]),[g,z]=l.gz,gw=ganWx(g),zw=zhiWx(z),m=meet(c,l.gz);
 const f=(x,w,t)=>`${x}属${w}，是${t}${want.length?`，${n.fu.some(y=>y[0]===w)&&n.tiao===w?'扶抑和调候都需要它':n.fu.some(y=>y[0]===w)?'扶抑需要它':n.tiao===w?'调候需要它':'不在需要之列'}`:''}`;
 return{g:f(g,gw,tenGod(c.day,g)),z:f(z,zw,tenGod(c.day,HIDE[z][0])),m}}
function story(c,l){ // 五句话总结
 const s=strength(c),p=pattern(c),n=needs(c),r=relations(c),k=combos(c),v=l&&luckView(c,l);
 return[
 `日主${c.day}${s.me}，生在${c.p[1][1]}月，${s.mw}当令，处于“${stateOf(s.me,s.mw)}”。`,
 `${s.ling?'得令':'不得令'}，${s.roots.length?'有根':'没有根'}，${s.hs.length?`天干有${join(s.hs)}帮身`:'天干没有帮手'}，${s.v==='强弱难定'?'强弱不好一口说定':'初步看'+s.v}。`,
 `${p.name.endsWith('格')?'月令取'+p.name:p.name}${k.length?`，十神配合上最先看到的是${k[0].n}`:''}。`,
 `${n.fu.length?`按扶抑，可以找${join(n.fu.map(f=>f[0]))}`:'按扶抑，两边的理由都要列出来'}${n.tiao?`；按调候，要留意${n.tiao}`:''}。${r.length?`合冲方面有${join(r.slice(0,2).map(x=>x.t))}。`:'没有明显的合冲刑害。'}`,
 v?`看${l.gz}大运：天干${v.g}；地支${v.z}。${v.m.length?'它和原盘的关系是：'+join(v.m)+'。':''}`:''].filter(Boolean)}
// 整盘练习：随机排一张盘，出六道题
function wholeQuiz(mk,R){
 let c,b,p;do{b={sex:R(['男','女']),y:R(Array.from({length:50},(_,i)=>1960+i)),m:R([1,2,3,4,5,6,7,8,9,10,11,12]),d:R(Array.from({length:28},(_,i)=>i+1)),h:R([2,4,6,8,10,12,14,16,18,20,22]),mi:0};c=cast({...b,zone:'Asia/Shanghai',lon:116.4,zi:'23'});p=pattern(c)}while(c.dst||strength(c).v!==strength(c).v3||p.alt||!p.name.endsWith('格'));
 const z=c.p[1][1],s=strength(c),me=s.me,rt=s.roots.length?join(s.roots.map(x=>x.slice(0,2))):'都没有',r=relations(c),no='没有明显的合冲刑害';
 const oth=[];while(oth.length<6){const y=wholeRel(R);if(!r.some(x=>x.t===y)&&!oth.includes(y))oth.push(y)}
 const some=r.length?R(r):null,fg=['正官格','七杀格','正财格','偏财格','正印格','偏印格','食神格','伤官格','建禄格',yang(c.day)?'月刃格':'月劫格'];
 const qs=[
 mk(`月支${z}的主气是哪个字？`,HIDE[z][0],[...HIDE[z],...GAN],`${z}藏${join([...HIDE[z]])}，排第一的是主气。`),
 mk(`日主${c.day}在${z}月处于什么状态？`,stateOf(me,s.mw),['旺','相','休','囚','死'],`${s.mw}当令，${relText(me,s.mw)}。`),
 mk('年、日、时三个地支里，哪里有日主的根？',rt,['都没有','年支','日支','时支','年支、日支','年支、时支','日支、时支','年支、日支、时支'],`${c.day}属${me}。${c.p.map((x,i)=>i===1?'':`${PN[i]}支${x[1]}藏${join([...HIDE[x[1]]])}`).filter(Boolean).join('；')}。藏有${me}的才算根。`),
 mk('按得令、得地、得势三项看，日主强弱如何？',s.v,['偏强','偏弱','强弱难定'],`${s.ling?'得令':'不得令'}；${s.roots.length?'得地，'+join(s.roots)+'有根':'不得地，没有根'}；${s.shi?`得势，${join(s.hs)}帮身`:s.hs.length?`只有${s.hs[0]}帮身，不算得势`:'天干没有帮手，不得势'}。这是本工具的入门算法。`),
 mk('月令取什么格？',p.name,fg,p.why+'。'),
 mk('这张盘里有下面哪种关系？',some?some.t:no,some?[...oth.slice(0,3)]:[...oth.slice(0,3)],r.length?'全部关系：'+join(r.map(x=>x.t))+'。':'逐对查过，没有合冲刑害。')];
 return{b,qs,i:0}}
function wholeRel(R){const w=R(['年月','年日','年时','月日','月时','日时']);const k=R(['六合','六冲','六害','五合','天干冲']),x=R(PAIR[k]);
 return k==='五合'?`${w}天干${x[0]}${x[1]}合`:k==='天干冲'?`${w}天干${x}冲`:k==='六合'?`${w}地支${x[0]}${x[1]}六合`:`${w}地支${x}${k[1]}`}
LESSONS.push({t:'十神怎么配合',q:'配合',b:c=>{const k=combos(c),s=strength(c);return `<p>单看一个十神，只知道它叫什么。真正有用的是看<b>两个十神碰在一起会怎样</b>。办法还是五行生克：谁生谁，谁克谁，结果对日主是帮忙还是添乱。</p>
<h3>先记总原则</h3><p>《子平真诠》把月令上的十神分两类：财、官、印、食神，宜顺着用，要有字去生它、护它；七杀、伤官、偏印、阳刃，宜逆着用，要有字去制住它、化解它。</p><p>注意，“宜顺”和“宜逆”说的是处理办法，不是说这个人好或坏。</p>
<h3>最常见的十一种配合</h3>${tbl(['名称','怎么回事','什么时候合适'],COMBO.map(x=>[`<b>${x.n}</b>`,x.how,x.when]))}
<h3>判断三步</h3><p>一看<b>位置</b>：两个字都在天干上，又紧挨着，作用最明显；只藏在地支里，就弱得多。二看<b>力量</b>：在月令当令、地支有根的一方占上风。三看<b>强弱</b>：同一种配合，日主强和日主弱时，结论常常相反。</p>
<h3>${c.demo?'示例盘':'您的盘'}里有哪些</h3>${k.length?k.slice(0,5).map(x=>`<p><b>${x.n}</b>（${x.at}）${x.both?'双方都在天干上，比较明显。':'有一方只在地支，作用较暗。'}</p>`).join(''):'<p>没有特别明显的配合，十神比较分散。</p>'}<p>这张盘日主${s.v==='强弱难定'?'强弱难定，每种配合都要两面看':s.v+'，对照上表最后一栏来想'}。</p><p class="k">这里只按天干和地支主气来找，至少一方在天干上才列出。名称各书略有不同。</p>`},m:c=>{const k=combos(c);return k.length?`最先看到的是${k[0].n}：${k[0].when}。`:'这张盘的十神没有特别明显的配合。'}});
// 显示顺序；已学进度按 LESSONS 下标保存，所以新课加在末尾、只调整显示顺序
const ORD=[0,1,2,3,4,5,6,9,7,8];
