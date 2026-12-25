// 一张盘的完整解读：九张卡片。文字按盘里的字挑选组合，界面写明依据和分歧。用书面语，不用口语。
const STEM={
甲:{n:'甲木',s:'传统取象为乔木，主正直、向上、有主见。',good:'原则性强，能承担责任',mind:'不易变通，较少示弱'},
乙:{n:'乙木',s:'传统取象为藤萝花草，主柔韧、善于适应。',good:'适应力强，善于借助外部条件',mind:'顾虑较多，较少直接表达意见'},
丙:{n:'丙火',s:'传统取象为太阳，主热情、明朗、外向。',good:'待人慷慨，富有感染力',mind:'起步较快，持续性有时不足'},
丁:{n:'丁火',s:'传统取象为灯烛，主细致、专注、内敛。',good:'观察细致，专注度高',mind:'思虑较多'},
戊:{n:'戊土',s:'传统取象为高山厚土，主稳重、守信。',good:'沉稳可靠，信守承诺',mind:'转变较慢'},
己:{n:'己土',s:'传统取象为田园之土，主包容、务实。',good:'包容务实，善于培养和照顾他人',mind:'承接事务过多时，容易忽略自身'},
庚:{n:'庚金',s:'传统取象为刀剑矿石，主刚健、果断。',good:'决断力强，重情义',mind:'表达直接，可能令对方难以接受'},
辛:{n:'辛金',s:'传统取象为珠玉，主精细、敏锐。',good:'审美敏锐，注重细节与品质',mind:'标准较高，对评价较为敏感'},
壬:{n:'壬水',s:'传统取象为江河，主开阔、流动、应变。',good:'视野开阔，应变能力强',mind:'关注面过广，精力容易分散'},
癸:{n:'癸水',s:'传统取象为雨露，主沉静、细密。',good:'感受细腻，有耐心',mind:'易受环境情绪影响，较少表露想法'}};
const SEANOTE={春:'春季由寒转暖，寒暖不极端，调候一般不是重点。',夏:'夏季气候炎热，传统上注重以水调候。',秋:'秋季由热转凉，寒暖不极端，调候一般不是重点。',冬:'冬季气候寒冷，传统上注重以火调候。'};
const seaName=z=>'辰戌丑未'.includes(z)?SEA(z)+'季末':SEA(z)+'季';
// 日主与月令的关系，下标同 rel()
const SEAPOW=[['当令','月令与日主同类，日主得到的季节力量最强。'],['休','日主生月令，力量有所消耗。'],['囚','日主克月令，需要消耗自身力量。'],['死','月令克日主，日主得到的季节力量最弱。“死”是力量等级的名称，与生死无关。'],['相','月令生日主，日主得到生助，力量仅次于当令。']];
const seaSay=(me,z)=>`${seaName(z)}${zhiWx(z)}当令，${relText(me,zhiWx(z))}，${me}处于“${stateOf(me,zhiWx(z))}”。${'辰戌丑未'.includes(z)?`${z}月在季末，月支属土，同时带有${SEA(z)}季的气候。`:''}`;
// 偏强看哪种生扶最多，偏弱看哪种消耗最多，对应取用
const FIX={0:[1,'生扶的力量以比劫为主，取食伤疏导。'],4:[2,'生扶的力量以印星为主，取财星制约印星。'],1:[4,'消耗的力量以食伤为主，取印星制约食伤，并生扶日主。'],2:[0,'消耗的力量以财星为主，取比劫分担。'],3:[4,'克制的力量以官杀为主，取印星转化官杀，并生扶日主。']};
// 十神五类，下标同 rel()
const ROLE=[
{n:'比劫',w:'与日主五行相同',like:'兄弟姐妹、朋友、同事，也包括竞争者',
 work:'重视自主，愿意与人协作，授权明确时较能发挥。',people:'重情义；与人竞争时，不易退让。',stress:'倾向于独自承担，求助较晚。',few:'较少主动求助，多独立完成事务。',theme:'同辈关系、合作与自主',tip:'与人分工合作，避免独自承担全部事务',les:'练习合作，并明确各自的责任'},
{n:'食伤',w:'由日主所生',like:'表达、才艺、作品',
 work:'注重创造和成果的呈现，对重复性事务兴趣较低。',people:'乐于表达和分享；直言时，可能忽略对方的感受。',stress:'倾向于通过倾诉或创作来缓解。',few:'付出较多而表达较少，他人未必了解。',theme:'表达、技艺与创作',tip:'把想法整理成文字、讲述或作品',les:'学习一门技艺，并形成作品'},
{n:'财星',w:'受日主所克',like:'财物、资源、具体事务',
 work:'重视结果，善于安排时间、资源和人员。',people:'多以实际行动表达关心；急于解决问题时，倾听可能不足。',stress:'倾向于立即列出事项、寻找办法，不易停下休息。',few:'对财务和时间安排关注较少。',theme:'实务、财务与时间管理',tip:'承担一项具体、结果可检验的事务',les:'练习安排与取舍'},
{n:'官杀',w:'克制日主',like:'职责、规范、压力',
 work:'责任感较强，目标和标准明确时较能发挥。',people:'注重分寸和信用；内心的紧张，他人未必察觉。',stress:'倾向于提高对自己的要求，并承担他人的期待。',few:'对外部约束较不习惯，需要自行设定期限。',theme:'职责、规范与外部评价',tip:'设定明确的期限和标准',les:'适应更高的标准，同时区分哪些责任不属于自己'},
{n:'印星',w:'生助日主',like:'长辈、师长、学习、休养',
 work:'先理解、后行动，准备充分，需要安静和较充裕的时间。',people:'善于体谅和倾听；有意见时，较少当场说明。',stress:'倾向于先独处思考；思考过久，可能错过时机。',few:'多依靠自己摸索，较少得到指导，也较少安排休整。',theme:'学习、积累与外部支持',tip:'系统学习，向有经验的人请教，并安排休整',les:'巩固基础，寻求指导'}];
const TENSAY={比肩:'其中以“比肩”为主，偏重独立与对等合作',劫财:'其中以“劫财”为主，行动力较强，花费也较大方',食神:'其中以“食神”为主，表达温和，注重生活品质',伤官:'其中以“伤官”为主，见解尖锐，善于发现问题',偏财:'其中以“偏财”为主，偏重流动的资源和机会',正财:'其中以“正财”为主，偏重稳定的收入和积累',七杀:'其中以“七杀”为主，压力较直接，也能激发魄力',正官:'其中以“正官”为主，偏重制度和职责',偏印:'其中以“偏印”为主，偏重专门或冷门的知识，喜独立钻研',正印:'其中以“正印”为主，偏重系统学习和长辈的支持'};
const DUO={'01':'比劫与食伤并见，传统上看作乐于与人交往和表达。','02':'比劫与财星并见，传统上称为比劫争财，合作时应明确分工和账目。','03':'比劫与官杀并见，自主的愿望与外部约束并存，规则清楚且留有空间的环境较为合适。','04':'比劫与印星并见，自身力量与外部支持兼备，应注意主动接触新的环境。','12':'食伤生财，传统上看作以才艺和表达获得成果。','13':'食伤与官杀并见，创造与规范并存；配合得当时，既有新意又有分寸。','14':'食伤与印星并见，学习与表达兼备，适合教学、写作和研究。','23':'财星生官杀，成果越多，责任往往越重，应注意设定界限。','24':'财星与印星并见，实务与学习争夺时间，应排定先后。','34':'官杀与印星并见，传统上称为官印相生，外部要求可以通过学习和师长的支持来化解。'};
const VTXT={偏强:['日主偏强','生扶日主的力量较多，分析的重点是如何疏导和运用。'],偏弱:['日主偏弱','生扶日主的力量较少，分析的重点是如何得到生助。'],强弱难定:['日主强弱难定','生扶与消耗的力量接近，两种判断各有依据。']};
const PLACE=['年柱（祖辈、早年）','月柱（父母、工作环境）','日柱（自身、伴侣）','时柱（子女、晚年）'],PN2=['年','月','日','时'];
// 力量：天干每个 10 分；地支 10 分按藏干分配，月支加倍；日主自己不算
function power(c){const e={木:0,火:0,土:0,金:0,水:0},t={},add=(g,n)=>{e[ganWx(g)]+=n;const x=tenGod(c.day,g);t[x]=(t[x]||0)+n};
 c.p.forEach((p,i)=>{if(!p)return;if(i!==2)add(p[0],10);const h=[...HIDE[p[1]]],w=[[10],[7,3],[6,3,1]][h.length-1];h.forEach((g,k)=>add(g,w[k]*(i===1?2:1)))});
 const all=Object.values(e).reduce((a,b)=>a+b,0),me=ganWx(c.day),sh={};for(const k in e)sh[k]=e[k]/all;
 const role=[0,1,2,3,4].map(i=>({i,s:sh[WX[mod(WX.indexOf(me)+i,5)]],wx:WX[mod(WX.indexOf(me)+i,5)]}));
 return{sh,t,role,help:role[0].s+role[4].s}}
const tenth=x=>x<.05?x>0?'不到一成':'没有':`约${'零一二三四五六七八九'[Math.min(9,Math.round(x*10))]}成`;
const rolesOf=(c,i)=>{const me=ganWx(c.day),a=[];c.p.forEach((p,n)=>{if(!p)return;if(n!==2&&rel(me,ganWx(p[0]))===i)a.push(n+'0');if(rel(me,zhiWx(p[1]))===i)a.push(n+'1')});return a};
const chOf=(c,k)=>c.p[+k[0]][+k[1]],spot=k=>`${PN2[+k[0]]}${k[1]==='0'?'干':'支'}`;
const strip=(c,hl=[])=>`<div class="rs" data-noterm role="img" aria-label="八个字：${c.p.filter(Boolean).join(' ')}">${c.p.map((p,i)=>p?`<div><small>${PN2[i]}</small>${[0,1].map(k=>`<b class="han${hl.includes(i+''+k)?' on':''}" style="color:var(--${k?zhiWx(p[1]):ganWx(p[0])})">${p[k]}</b>`).join('')}</div>`:`<div><small>时</small><b class="han">？</b><b class="han">？</b></div>`).join('')}</div>`;
// 各种小图
const legend=(c,pw,who)=>`<ul class="lg">${pw.role.map(r=>{return `<li><i style="background:var(--${r.wx})"></i><b>${r.wx}</b>${ROLE[r.i].n}<span>${tenth(r.s)}</span></li>`}).join('')}</ul>`;
const bars=pw=>`<div class="rb">${[...pw.role].sort((a,b)=>b.s-a.s).map(r=>`<div><b>${ROLE[r.i].n}</b><span><i style="width:${Math.max(2,Math.round(r.s*100))}%;background:var(--${r.wx})"></i></span><em>${tenth(r.s)}</em><small>${ROLE[r.i].w}，${ROLE[r.i].like}</small></div>`).join('')}</div>`;
const TNUM=n=>n<1?'不到一成':n>9?'九成多':`约${'零一二三四五六七八九'[n]}成`;
const scale=h=>{const hn=Math.round(h*10),L1=TNUM(hn),R1=TNUM(10-hn), a=Math.max(-15,Math.min(15,(h-.5)*40));
 const r=a*Math.PI/180,x=110*Math.cos(r),d=110*Math.sin(r);const P2=(sx,dy,t,s,f)=>`<path d="M${180+sx} ${76+dy}l-32 48h64Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M${142+sx} ${124+dy}h76q-6 26 -38 26t-38 -26Z" fill="${f}"/><text x="${180+sx}" y="${142+dy}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${s}</text><text x="${180+sx}" y="${170+dy}" text-anchor="middle" font-size="14" fill="currentColor">${t}</text>`;
 return `<svg class="sc" viewBox="0 0 360 226" role="img" aria-label="力量对比：生扶${L1}，消耗${R1}"><path d="M176 70h8l4 128h-16Z" fill="#8a6038"/><rect x="138" y="198" width="84" height="9" rx="4" fill="#8a6038"/><path d="M${180-x} ${76+d}L${180+x} ${76-d}" stroke="#8a6038" stroke-width="7" stroke-linecap="round"/><circle cx="180" cy="74" r="8" fill="#ffcb1f"/>${P2(-x,d,'生扶',L1,'#19753a')}${P2(x,-d,'消耗',R1,'#b3261b')}</svg>`};
function linkPic(c,rs){const X=[54,138,222,306],on=c.p.map(Boolean);let up=0,dn=0;
 const arcs=rs.filter(r=>r.a).map(r=>{const[i,j]=r.a,u=r.top,x1=X[i],x2=X[j],h=(u?up++:dn++)*13+Math.abs(j-i)*9+14,y=u?66:152,col=r.k==='合'?'var(--木)':'var(--rt)';return `<path d="M${x1} ${y}Q${(x1+x2)/2} ${u?y-h*1.7:y+h*1.7} ${x2} ${y}" fill="none" stroke="${col}" stroke-width="3" ${r.k==='合'?'':'stroke-dasharray="7 5"'}/><g><rect x="${(x1+x2)/2-13}" y="${(u?y-h*.85:y+h*.85)-12}" width="26" height="24" rx="12" fill="${col}"/><text x="${(x1+x2)/2}" y="${(u?y-h*.85:y+h*.85)+5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--bg)">${r.k}</text></g>`}).join('');
 return `<svg class="sc" viewBox="0 0 360 226" role="img" aria-label="${rs.map(r=>r.t).join('、')}">${c.p.map((p,i)=>on[i]?`<rect x="${X[i]-30}" y="68" width="60" height="82" rx="4" fill="var(--slip)" stroke="var(--line)"/>${[0,1].map(k=>`<text class="han" x="${X[i]}" y="${100+k*38}" text-anchor="middle" font-size="31" fill="var(--${k?zhiWx(p[1]):ganWx(p[0])})">${p[k]}</text>`).join('')}`:'').join('')}${arcs}</svg>`}
// 合冲关系的说明
function links(c){return relations(c).map(r=>{const m=r.t.match(/^([年月日时])([年月日时])(天干|地支)/),k=/冲/.test(r.t)?'冲':/害/.test(r.t)?'害':/刑/.test(r.t)?'刑':'合',a=m?[PN2.indexOf(m[1]),PN2.indexOf(m[2])]:null;
 let hl=[];if(a)hl=a.map(i=>i+(m[3]==='天干'?'0':'1'));else{const g=r.t.replace(/地支|半合.|三合.|三会.|三刑/g,'');c.p.forEach((p,i)=>p&&g.includes(p[1])&&hl.push(i+'1'))}
 const who=a?`${PLACE[a[0]]}与${PLACE[a[1]]}`:'';
 const near=a&&a[1]-a[0]>1?'两柱不相邻，影响较轻。':'';
 const say=!a?(k==='合'?`${hl.map(x=>chOf(c,x)).filter((x,i,l)=>l.indexOf(x)===i).join('、')}会合，${r.t.slice(-1)}的力量更为集中。`:`${hl.map(x=>chOf(c,x)).filter((x,i,l)=>l.indexOf(x)===i).join('、')}相刑，传统上看作互相牵制，事务容易反复。`)
 :{冲:`${who}相冲，传统上看作对立与变动，双方需要较多调整。${near}`,合:`${who}相合，传统上看作联系紧密，也可能互相牵制。${near}`,害:`${who}相害，传统上看作关系中有隐性的不协调，宜及早沟通。${near}`,刑:`${who}相刑，传统上看作内在的矛盾，或对分寸较为敏感。${near}`}[k];
 return{t:r.t,k,a,top:m&&m[3]==='天干',hl,say}})}
const RANGE=(l,b)=>`${l.from} 至 ${l.from+9} 年，${l.from-b} 至 ${l.from-b+9} 岁`;
// 大运与本盘取用方向的对照
function phase(c,l){const me=ganWx(c.day),a=rel(me,ganWx(l.gz[0])),b=rel(me,zhiWx(l.gz[1])),n=needs(c),want=n.fu.map(f=>f[0]).concat(n.tiao||[]);
 const ok=[want.includes(ganWx(l.gz[0])),want.includes(zhiWx(l.gz[1]))],v=!want.length?'难以判断':ok[0]&&ok[1]?'较为契合':ok[0]||ok[1]?'部分契合':'契合较少';
 return{a,b,v,say:a===b?`主题以${ROLE[a].theme}为主。方向是${ROLE[a].les}。`:`天干所主为${ROLE[a].theme}，地支所主为${ROLE[b].theme}。方向是${ROLE[a].les}；${ROLE[b].les}。`}}
// 生成九张卡片
function readCards(c,o={}){
 const d=c.day,me=ganWx(d),mz=c.p[1][1],mw=zhiWx(mz),s=strength(c),pw=power(c),S0=STEM[d],sea=SEA(mz),sn=seaName(mz),hz=c.p[3]&&c.p[3][1],r0=rel(me,mw),n=needs(c),tag=o.tag||'日主';
 const rk=[...pw.role].sort((a,b)=>b.s-a.s),A=rk[0],B=rk[1],Z0=rk[4],pic=(x,p2)=>scene(d,x||mz,hz,p2?pw.sh:null,{tag});
 const dz=c.p[2][1],seat=rel(me,zhiWx(dz));
 const cards=[];
 cards.push({t:'日主',pic:pic(),hl:['20','21'],say:`日主为${S0.n}，属${yang(d)?'阳':'阴'}干。`,b:[S0.s,`<b>取象中的长处：</b>${S0.good}。`,`<b>取象中的不足：</b>${S0.mind}。`],why:`日柱的天干“${d}”称为日主，代表命主本人，是分析其余七个字的参照。`,more:`<p><b>日支：</b>${dz}，主气属${zhiWx(dz)}，为日主的${ROLE[seat].n}。传统上，日支用来看命主自身和伴侣。</p><p>取象是历代命书对十天干的比拟，用来帮助理解，不能单凭一个字断定性格。日主相同而月令不同，结论可以有很大差别。</p>`});
 cards.push({t:'月令',pic:pic(),hl:['11'],say:`生于${mz}月，日主处于“${stateOf(me,mw)}”。`,b:[seaSay(me,mz),SEAPOW[r0][1],SEANOTE[sea]],why:`月支“${mz}”称为月令，主气属${mw}。${relText(me,mw)}，按“旺、相、休、囚、死”的次序，${me}为“${stateOf(me,mw)}”。`,more:`<p>月令是出生月份的地支，传统上看作八个字中分量最重的一个。</p><p>旺、相、休、囚、死依次表示五行在某一季节中的力量，由强到弱。它们是力量等级的名称，不是吉凶。</p>${'辰戌丑未'.includes(mz)?`<p>${mz}月的归属有分歧：一种做法整月按土计算；另一种做法只把立春、立夏、立秋、立冬前约十八天归土，其余仍按本季计算。本工具采用前一种。</p>`:''}`});
 const zero=pw.role.filter(r=>r.s===0);
 cards.push({t:'十神分布',pic:pic(0,1)+legend(c,pw),hl:rolesOf(c,A.i),say:`${ROLE[A.i].n}最多，${ROLE[Z0.i].n}最少。`,b:[`<b>${ROLE[A.i].n}：</b>${ROLE[A.i].w}，传统上代表${ROLE[A.i].like}。`,`<b>${ROLE[Z0.i].n}：</b>${ROLE[Z0.i].w}，传统上代表${ROLE[Z0.i].like}。`],why:`${ROLE[A.i].n}属${A.wx}，占${tenth(A.s)}。${rolesOf(c,A.i).length?'见于'+rolesOf(c,A.i).map(k=>`${spot(k)}“${chOf(c,k)}”`).join('、')+'。':'只见于地支藏干。'}`,more:`<p>五类十神的比例：</p>${bars(pw)}<p>比例是本工具的算法：天干每字计一份；地支按藏干分配；月支加倍；日主不计。其他工具的算法不同，数值也会不同。</p>${zero.length?`<p>本盘没有${zero.map(r=>ROLE[r.i].n).join('、')}。没有某一类十神不等于缺陷，“缺什么补什么”是常见的误解。</p>`:''}`});
 const tri=[['得令',s.ling,s.ling?`${mz}月${mw}当令，${mw===me?'与日主同类':'生助日主'}`:`${mz}月${mw}当令，不生扶日主`],['得地',s.roots.length>0,s.roots.length?`${s.roots.join('、')}藏有同类天干，日主有根`:'年、日、时支没有同类藏干，日主无根'],['得势',s.shi,s.shi?`天干${s.hs.join('、')}生扶日主`:s.hs.length?`天干只有${s.hs[0]}生扶日主，不足两个`:'其余天干没有生扶日主的字']];
 const vt=VTXT[s.v];
 cards.push({t:'日主强弱',pic:scale(pw.help),hl:rolesOf(c,0).concat(rolesOf(c,4)),say:`${vt[0]}。`,b:[vt[1],s.v==='强弱难定'?'':'强弱只说明力量对比，不表示命运的好坏。'].filter(Boolean),why:`<ul class="tri">${tri.map(x=>`<li class="${x[1]?'y':''}"><b>${x[1]?'✓':'✗'}</b><span>${x[0]}<small>${x[2]}</small></span></li>`).join('')}</ul>`,more:`<p>得令、得地、得势是判断强弱的三个常用角度。本工具把三项结果与加权比例对照，一致时才下结论，不一致时标为“强弱难定”。</p><p>比劫和印星计为生扶，食伤、财星和官杀计为消耗。</p><p>强弱是八字分析中分歧较多的一步：注重月令与注重总量的做法，结论可能相反。</p>${pw.help<.13?'<p>生扶的力量极少，有一派按“从格”处理，即顺从最强的五行，取用与此处相反。</p>':pw.help>.87?'<p>生扶的力量占绝对多数，有一派按“专旺”格处理，即顺其旺势，取用与此处相反。</p>':''}`});
 const tt=ROLE[A.i],tg=TEN[A.i].map(x=>[x,pw.t[x]||0]).sort((a,b)=>b[1]-a[1])[0][0],key=[A.i,B.i].sort().join(''),kb=combos(c).filter(x=>x.both).slice(0,2);
 const over=s.v==='偏强'?'日主偏强，这一特点较为明显，应注意适度。':s.v==='偏弱'?'日主偏弱，这一特点可能带来负担，应注意取得支持。':'这一特点是长处还是负担，取决于具体情况。';
 cards.push({t:'主要特点',pic:`<div class="tz">${thing(d,sea)}<div><p>第一</p><b class="han" style="color:var(--${A.wx})">${ROLE[A.i].n}</b><small>${tenth(A.s)}</small></div><div><p>第二</p><b class="han" style="color:var(--${B.wx})">${ROLE[B.i].n}</b><small>${tenth(B.s)}</small></div></div>`,hl:rolesOf(c,A.i).concat(rolesOf(c,B.i)),say:`以${tt.n}和${ROLE[B.i].n}为主。`,b:[DUO[key],`<b>处事：</b>${tt.work}`,`<b>人际：</b>${A.s-B.s>.25?tt.people:ROLE[B.i].people}`,`<b>压力：</b>${tt.stress}`,over],why:`${tt.n}占${tenth(A.s)}，${ROLE[B.i].n}占${tenth(B.s)}。${tt.n}${TENSAY[tg].replace(/^其中/,'')}。`,more:`<p><b>最少的是${ROLE[Z0.i].n}：</b>${ROLE[Z0.i].few}</p>${kb.length?`<p>十神之间的配合，本盘天干上有：</p>${kb.map(x=>`<p><b>${x.n}</b>：${x.how}。${x.when}。</p>`).join('')}`:''}<p>以上描述由传统上对十神的解释组合而成，表示倾向，没有科学证据证明可以测定性格。</p>`});
 const lk=links(c);
 if(lk.length){const f=[...lk].sort((x,y)=>'冲合刑害'.indexOf(x.k)-'冲合刑害'.indexOf(y.k)||((x.a?x.a[1]-x.a[0]:1)-(y.a?y.a[1]-y.a[0]:1)))[0];
 cards.push({t:'干支关系',pic:linkPic(c,lk),hl:f.hl,say:`${f.t}。`,b:[f.say],why:`${f.hl.map(k=>`${spot(k)}“${chOf(c,k)}”`).join('与')}构成“${f.t.replace(/^[年月日时]{2}/,'').replace(/^天干|^地支/,'')}”，属于固定的组合。`,more:`${lk.filter(x=>x!==f).length?`<p>其他关系：</p>${lk.filter(x=>x!==f).slice(0,4).map(x=>`<p><b>${x.t}：</b>${x.say}</p>`).join('')}`:''}<p>四柱在传统上各有所指：年柱指祖辈和早年，月柱指父母和工作环境，日柱指自身和伴侣，时柱指子女和晚年。</p><p>冲不表示必有坏事，合也不保证顺利，它们只说明干支之间存在相互作用。</p>`})}
 const lead=(s.v==='偏强'?[0,4]:[1,2,3]).map(i=>pw.role[i]).sort((x,y)=>y.s-x.s)[0].i,fx=FIX[lead],wf=pw.role[fx[0]].wx;
 const best=n.fu.length?(n.agree===true?n.fu.find(f=>f[0]===n.tiao):[wf]):null,byRule=best&&best[0]===wf;
 const bi=best?rel(me,best[0]):null,cl=n.tiao?`按调候，${sea}季出生的命盘偏${n.tiao==='火'?'寒，宜用火':'热，宜用水'}。`:'';
 const bs={...pw.sh};const wb=best?best[0]:n.tiao;if(wb)bs[wb]=Math.max(.34,(bs[wb]||0)+.2);
 cards.push({t:'用神方向',pic:scene(d,mz,hz,bs,{tag}),hl:c.p.flatMap((p,i)=>!p?[]:[i!==2&&ganWx(p[0])===wb?i+'0':0,zhiWx(p[1])===wb?i+'1':0]).filter(Boolean),
  say:best?`可取${best[0]}，即${ROLE[bi].n}。`:n.tiao?`按调候，可取${n.tiao}。`:'暂不确定用神。',
  b:best?[byRule?fx[1]:s.v==='偏强'?'日主偏强，宜取疏导或消耗之力。':'日主偏弱，宜取生扶之力。',`<b>对应的行为方向：</b>${ROLE[bi].tip}。`,n.agree===true?`${cl}扶抑与调候的结论一致。`:cl].filter(Boolean):['日主强弱难定，扶抑一法没有明确结论，故不强行取用。',cl].filter(Boolean),
  why:wb?`${wb}${n.at(wb).replace('盘里有','见于').replace('盘里没有','不见于本盘，藏干中也没有')}。`:'生扶与消耗的力量接近，没有明显不足的一方。',
  more:`<p>此处的“用神”指命盘最需要的五行或十神。常用的取法有两种：依据强弱的称为扶抑，依据寒暖的称为调候。${n.agree===false?'本盘用这两种方法得到的结论不同，各派取舍不一。':''}</p><p>《子平真诠》中的“用神”含义不同，指由月令确定的十神，阅读时应加以区分。</p><p>取用只作为行为方向的参考，不需要因此改名、更换颜色或购买物品。</p>`});
 if(o.luck!==false){const by=o.by??c.by,ny=o.now,cur=c.luck.findIndex(l=>ny>=l.from&&ny<l.from+10),L=c.luck[Math.max(0,cur)],ph=phase(c,L);
 cards.push({t:'大运',luck:cur,pic:'',hl:[],say:o.ev?'各步大运与生平对照。':cur<0?`第一步大运约从 ${L.from} 年开始。`:`当前大运为${L.gz}，${L.from} 至 ${L.from+9} 年。`,b:[ph.say,ph.v==='难以判断'?'':`与本盘的取用方向对照，这一步大运${ph.v}。`].filter(Boolean),why:`大运干支为“${L.gz}”。天干${L.gz[0]}为${ROLE[ph.a].n}，地支${L.gz[1]}为${ROLE[ph.b].n}。`,more:`<p>大运每十年一换，由月柱${c.fwd===false?'逆':'顺'}推得出。一种做法把前五年看天干、后五年看地支；另一种做法干支合看十年。</p><p>“契合”只说明大运干支与本盘取用方向是否一致，不能说明这一时期会发生什么。</p>`})}
 const un=[];if(!c.p[3])un.push('出生时辰不详，缺少时柱，比例和强弱都可能变化。');if(s.v==='强弱难定')un.push('日主强弱难定，扶抑取用没有明确结论。');if(s.v3&&s.v3!==s.v&&s.v!=='强弱难定')un.push('得令、得地、得势三项与加权比例的结论不一致，此处以加权比例为准，其他做法可能不同。');if(pw.help<.13||pw.help>.87)un.push('本盘五行极偏，按从格或专旺格处理时，取用相反。');if(n.agree===false)un.push('扶抑与调候的结论不同。');if(o.edge)un.push(...o.edge);if(!un.length)un.push('本工具采用的几种方法结论较为一致，其他流派仍可能有不同看法。');
 cards.push({t:'综合',pic:pic(0,1),hl:[],say:`${S0.n}生于${sn}，以${ROLE[A.i].n}和${ROLE[B.i].n}为主。`,b:[`${seaSay(me,mz)}${vt[1]}`,DUO[key],best?`取用方向为${best[0]}（${ROLE[bi].n}），对应的行为方向是：${ROLE[bi].tip}。`:'取用方向暂不确定。'],why:`<p style="margin:0"><b>存疑之处</b></p><ul>${un.map(x=>`<li>${x}</li>`).join('')}</ul>`,more:''});
 return cards}

// 阅读器：一次一张，也可以整篇看。st 由调用方保存 {i,all,l}
function reader(el,c,o,st,after){
 const K=()=>{const k=readCards(c,o);return o.extra?k.concat(o.extra):k};
 const luckBox=(k)=>{const i=st.l??Math.max(0,k.luck),l=c.luck[i],ph=phase(c,l),by=o.by??c.by,f=x=>o.pro?x.replace(/您/g,o.pro):x;
  return `<div class="lk" data-noterm>${c.luck.slice(0,o.max||9).map((x,n)=>{const v=phase(c,x).v;return `<button data-rl="${n}" aria-pressed="${n===i}" class="${v==='较为契合'?'g':v==='契合较少'?'b':'m'}"><span>${x.from}</span><b class="han">${x.gz}</b><small>${Math.max(0,x.from-by)} 岁起${n===k.luck?'<br><em>现在</em>':''}</small></button>`}).join('')}</div>${needs(c).fu.length||needs(c).tiao?'<p class="k" style="margin:0">颜色说明：绿色为较为契合，黄色为部分契合，红色为契合较少。</p>':''}<div class="lkd" aria-live="polite"><h4>${RANGE(l,by)}</h4><p>${f(ph.say)}</p>${ph.v==='难以判断'?'<p>日主强弱难定，契合程度难以判断。</p>':`<p>与本盘取用方向对照：<b>${ph.v}</b>。</p>`}${o.ev?`<p class="ev"><b>生平记载</b>${o.ev[l.from]||'本工具未收录这一时期的记载。'}</p>`:''}<div class="ry"><b class="ryh">依据</b><p>大运干支为“${l.gz}”。天干${l.gz[0]}为${ROLE[ph.a].n}，地支${l.gz[1]}为${ROLE[ph.b].n}。</p></div></div>`};
 const card=(k,i,n)=>`<article class="rc${k.pic||k.luck!==undefined?'':' np'}">${k.luck!==undefined?`<div class="rp wide"><p class="rn">${i+1} / ${n}　${k.t}</p><h3 class="rh">${k.say}</h3>${luckBox(k)}</div>`:k.pic?`<div class="rp">${k.pic}</div>`:''}<div class="rt${k.luck!==undefined?' wide':''}">${k.luck!==undefined?'':`<p class="rn">${i+1} / ${n}　${k.t}</p><h3 class="rh">${k.say}</h3>`+k.b.map(x=>`<p>${x}</p>`).join('')}${k.why&&k.luck===undefined?`<div class="ry"><b class="ryh">${k.whyT||(/存疑/.test(k.why)?'':'依据')}</b>${/^<(ul|p)/.test(k.why)?k.why:`<p>${k.why}</p>`}</div>`:''}${k.more?`<details class="rm"${st.open===i?' open':''}><summary>补充说明</summary>${k.more}</details>`:''}</div></article>`;
 const draw=focus=>{const k=K(),n=k.length;st.i=Math.max(0,Math.min(n-1,st.i||0));
  el.innerHTML=st.all?`${strip(c)}${k.map((x,i)=>card(x,i,n)).join('')}<div class="rnav"><button data-rall="0">逐项阅读</button></div>`
  :`${strip(c,k[st.i].hl)}${card(k[st.i],st.i,n)}<div class="rnav"><button data-rgo="-1" ${st.i?'':'disabled'}>上一项</button><span class="rd" aria-hidden="true">${k.map((_,i)=>`<i class="${i===st.i?'on':''}"></i>`).join('')}</span>${st.i<n-1?'<button class="go" data-rgo="1">下一项</button>':'<button class="go" data-rgo="0">返回第一项</button>'}</div><div class="rnav s"><button data-rall="1">查看全文</button></div>`;
  after?.(el);if(focus)el.querySelector(focus)?.focus({preventScroll:true})};
 el.onclick=e=>{const b=e.target.closest('[data-rgo],[data-rall],[data-rl]');if(!b)return;const d=b.dataset;
  if(d.rl!=null){st.l=+d.rl;const x=el.querySelector('.lk').scrollLeft;draw(`[data-rl="${d.rl}"]`);el.querySelector('.lk').scrollLeft=x;return}
  if(d.rall!=null){st.all=d.rall==='1';draw()}else{st.i=d.rgo==='0'?0:st.i+ +d.rgo;draw('.rnav .go')}
  const t=el.getBoundingClientRect().top;if(t<60||d.rall)el.scrollIntoView()};
 draw()}
