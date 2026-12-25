// 一张盘的完整解读：九张卡片，每张一个意思。文字按盘里的字挑选组合，界面写明依据和分歧。
const STEM={
甲:{n:'大树',s:'像一棵往上长的大树，方向感强，认定的事不爱拐弯。',good:'站得直，能给别人遮风挡雨',mind:'不太愿意低头，累了也不说'},
乙:{n:'花藤',s:'像一株花藤，看着柔软，其实韧性很强，总能找到缝隙往前长。',good:'懂得适应，会借力，能和不同的人处得来',mind:'顾虑别人多，自己的想法容易收着'},
丙:{n:'太阳',s:'像太阳，热情外放，走到哪里都藏不住。',good:'大方，有感染力，愿意照亮别人',mind:'来得快也去得快，长久坚持比开头难'},
丁:{n:'灯火',s:'像一盏灯，光不大，却能照得很细、很久。',good:'细心，专注，能看见别人忽略的地方',mind:'心思细，也容易想多'},
戊:{n:'高山',s:'像一座山，稳稳地站在那里，让人觉得靠得住。',good:'沉稳，守信，扛得住事',mind:'转弯慢，别人要等您，您也容易觉得别人太急'},
己:{n:'田园',s:'像一片田，不显眼，但什么都能在上面长起来。',good:'包容，务实，擅长照顾和培养',mind:'什么都接过来，自己反而顾不上'},
庚:{n:'刀剑',s:'像一把剑，干脆利落，看不惯拖泥带水。',good:'果断，讲义气，敢做决定',mind:'说话直，出发点是好的，对方却可能受不住'},
辛:{n:'珠玉',s:'像一块玉，精致，敏锐，对品质有自己的标准。',good:'眼光好，做事讲究，在意细节',mind:'要求高，别人一句话也可能记很久'},
壬:{n:'大海',s:'像江河大海，心大，念头多，不喜欢被圈住。',good:'眼界开阔，应变快，敢去没去过的地方',mind:'方向太多，容易铺得太开'},
癸:{n:'雨露',s:'像雨露，安静，细密，不声不响就渗进去了。',good:'感觉灵敏，有耐心，能体察别人',mind:'容易受周围情绪影响，心里话不常说'}};
const SEASAY={
木:{春:'春天的草木，正是抽芽的时候，劲头足，想做的事多。',夏:'夏天的草木枝叶茂盛，也最费水。给出去的多，要记得补充。',秋:'秋天的草木开始落叶。外面修剪得多，枝干反而更结实。',冬:'冬天的草木看着安静，养分都收在根里，等一点暖意才舒展得开。'},
火:{春:'春天的火有新柴可烧，后劲足。',夏:'夏天的火正当季，热情最足，也最容易燥。',秋:'秋天的火像傍晚的阳光，不刺眼，力气要用在要紧的地方。',冬:'冬天的火，外面冷，所以特别被需要，也特别容易累。'},
土:{春:'春天的土被草木的根翻松了，忙着养别人。',夏:'夏天的土晒得结实厚重，只是有点干。',秋:'秋天的土刚收过庄稼，松了下来，养分给出去不少。',冬:'冬天的土冻住了，里面有东西，暖一暖才拿得出来。'},
金:{春:'春天的金属工具最忙，草木正旺，样样等着修剪。',夏:'夏天的金属像在炉子里，压力大，也正是成器的时候。',秋:'秋天的金属正当季，干净利落，锋芒明显。',冬:'冬天的金属清冷透亮，想法多，需要留一点暖意。'},
水:{春:'春天的水化开了，忙着浇灌草木，给出去的多。',夏:'夏天的水人人都要，蒸发也快，要有源头接上。',秋:'秋天的水源头足，又清又长。',冬:'冬天的水正当季，力量最大，也最冷，需要方向和一点温度。'}};
// 每季最后一个月（辰未戌丑）土最旺，和本季其他两个月分开说
const SEAEND={
木:{春:'春末的草木叶子长齐了，脚下的土也厚了，要往深处扎根。',夏:'夏末的草木又热又渴，土也干，最想要水。',秋:'秋末的草木叶子落了大半，土却很厚，力气都用在扎根上。',冬:'冬末的草木还冻着，芽已经在里面了，等天暖。'},
火:{春:'春末的火余温还在，柴却潮了，热情要省着用。',夏:'夏末的火还很热，只是盛夏已经过去，慢慢收着烧。',秋:'秋末的火像收进了炉子里，外面看不见，里面还有温度。',冬:'冬末的火点在最冷的时候，很珍贵，也要有人添柴。'},
土:{春:'春末的土湿润厚实，正好种东西。',夏:'夏末的土厚实，又热又干，有水就活了。',秋:'秋末的土干爽厚重，收成都存在里面。',冬:'冬末的土厚实，却冻着，暖一暖就能用。'},
金:{春:'春末的金属有厚土护着，慢慢养出亮光。',夏:'夏末的金属被热土包着，还差一点水来降温。',秋:'秋末的金属埋在厚土里，有分量，只怕埋得太深，不被看见。',冬:'冬末的金属又冷又沉，有土护着，也需要一点暖意。'},
水:{春:'春末的水被厚土拦着，流得慢，要找到出口。',夏:'夏末的水又热又少，土还在吸，最需要源头。',秋:'秋末的水浅而清，被土拦着，要慢慢积蓄。',冬:'冬末的水很冷，又被冻土拦着，力量在，却流不开。'}};
const seaSay=(me,z)=>('辰戌丑未'.includes(z)?SEAEND:SEASAY)[me][SEA(z)],seaName=z=>'辰戌丑未'.includes(z)?SEA(z)+'末':SEA(z)+'天';
const SEAPOW=[['正当季','季节和您同类，站在您这边。'],['一直在付出','季节从您这里取走力气，所以给出去的多。'],['要多使劲','您得花力气去管住这个季节，比较累。'],['季节不帮忙','季节的力量正好管着您，不占优势。'],['有季节养着','季节在养着您，有后劲。']];
// 偏强看哪种帮手最多，偏弱看哪种消耗最多，对应找平衡
const FIX={0:[1,'帮手里同伴最多，力气没处使，表达正好是出口。'],4:[2,'帮手里靠山最多，容易只想不做。有实事要管，就落了地。'],1:[4,'耗力气的里面，表达最多。力气一直往外走，靠山能补回来。'],2:[0,'耗力气的里面，要管的事最多。一个人忙不过来，同伴能分担。'],3:[4,'耗力气的里面，规矩最多。压力大，靠山能接过去，变成支持。']};
// 五种角色，下标同 rel()
const ROLE=[
{n:'同伴',o:'比劫',w:'和您同一类的',like:'兄弟、朋友，也包括对手',
 work:'喜欢自己拿主意，也愿意和人一起扛。最怕被管得太细，给您一块能做主的地方，做得最好。',people:'讲义气，朋友的事当自己的事。只是会较劲，不太肯先示弱。',stress:'第一反应是自己硬扛，扛不住了才说。',few:'不太习惯找人帮忙，很多事默默自己做完了。',theme:'朋友、同伴和自己做主',tip:'找人一起做，别一个人扛',les:'学着合作，也学着分清哪些是自己的事'},
{n:'表达',o:'食伤',w:'从您这里生出来的',like:'说的话、手艺、作品',
 work:'点子多，喜欢做出看得见的东西。重复又没有发挥余地的事，会让您很快没劲。',people:'愿意说，愿意分享，和您在一起不闷。话快的时候，也可能无意间伤到人。',stress:'会想说出来，或者去做点喜欢的事透气。憋着反而更难受。',few:'做了很多，说得很少，别人可能不知道您的付出。',theme:'表达、手艺和作品',tip:'把力气放出去：说出来，写下来，动手做出来',les:'学一门本事，把想法变成作品'},
{n:'资源',o:'财',w:'要您动手去管的',like:'钱、东西、具体的事',
 work:'看重结果，会安排时间、钱和人。事情交给您，多半能落地。',people:'用做事来表达关心，很实在。有时急着解决问题，忘了先听对方说完。',stress:'马上列清单、找办法。停不下来，是需要留意的地方。',few:'对安排钱和时间这类实务不太上心，有时忙了半天没留下结果。',theme:'做实事、管钱和管时间',tip:'给自己一件具体的事去管，要看得见结果',les:'练习安排和取舍，不必样样都抓'},
{n:'规矩',o:'官杀',w:'来管着您的',like:'责任、要求、压力',
 work:'有责任感，答应的事会当真。目标和标准清楚时，发挥得最好。',people:'有分寸，守信用，让人放心。别人未必看得出，您其实在紧张。',stress:'先要求自己做得更好，容易把别人的期待也背到身上。',few:'不太喜欢被管，没有人催的时候，期限要靠自己定。',theme:'责任、要求和被人看见',tip:'给自己定个期限，或者去一个标准高一点的环境',les:'面对更严的标准，也学着放下不必背的'},
{n:'靠山',o:'印',w:'来养着您的',like:'长辈、老师、学习、休息',
 work:'先弄懂再动手，准备充分。需要安静和时间，不喜欢被催。',people:'体谅人，愿意听。有话常常先放在心里，对方未必知道。',stress:'想退回来自己待一会儿，先想明白。想太久，就容易错过动手的时候。',few:'习惯自己摸索，少有人教，也很少停下来给自己补充。',theme:'学习、积累和得到支持',tip:'多学一点，多请教，按时休息',les:'打基础，找老师，恢复元气'}];
const TENSAY={比肩:'这里的同伴多是“比肩”，像并肩走的朋友，步调一致，各做各的主',劫财:'这里的同伴多是“劫财”，像爱和您比一比的朋友，能激发行动，也容易花钱大方',食神:'这里的表达多是“食神”，慢悠悠的，讲究舒服和味道，不爱争',伤官:'这里的表达多是“伤官”，有锋芒，看得出问题，也忍不住要说',偏财:'这里的资源多是“偏财”，像流动的机会，出手大方，喜欢新鲜',正财:'这里的资源多是“正财”，像按月领的工钱，一点一点攒，踏实',七杀:'这里的规矩多是“七杀”，像突然来的考验，不讲情面，却能逼出魄力',正官:'这里的规矩多是“正官”，像写明白的制度，让人安心，也让人不敢松懈',偏印:'这里的靠山多是“偏印”，学的东西偏门，靠自己悟，喜欢独处',正印:'这里的靠山多是“正印”，像长辈和正规的学校，稳稳地教，稳稳地护'};
const DUO={'01':'身边有人，心里有话。一群人里，常常是您先把气氛带起来。','02':'人多，事也多。把分工和钱说清楚，合作才长久。','03':'自己想做主，外面又有要求，两股劲常常拉扯。找到一个既有规则又有空间的位置，会舒服很多。','04':'自己有主见，后面又有支持，底子厚。要提醒自己的是多出去试，别只待在熟悉的圈子里。','12':'想法能变成成果。点子、手艺和实际的收获，连得成一条线。','13':'一边想自由发挥，一边又在意规矩。处理好了，是有创意又有分寸；处理不好，会觉得处处受限。','14':'吸收得多，也说得出来。教人、写东西、做研究，这类先学后讲的事很合适。','23':'事情和责任连在一起。做得越好，交到手上的越多，要学会说“够了”。','24':'一边要做事，一边想静下来学，时间常常不够用。排好先后，比两头都抓更有用。','34':'有要求，也有支持。压力来的时候，学习和身边的前辈能帮您化开，越学越稳。'};
const VTXT={偏强:['底气足','自己的力量够用，难的是给它找个出口。闲着、憋着，反而不舒服。'],偏弱:['更需要帮手','您能把事做成，但很看状态和环境。睡得好、有人搭把手，差别会很大。'],强弱难定:['不强也不弱，说不准','有时觉得自己扛得住，有时又想有人帮。两种感觉可能都是真的。']};
const PLACE=['家里的老一辈和小时候','父母、同事和做事的环境','您自己和亲近的人','晚辈和以后的打算'],PN2=['年','月','日','时'];
// 力量：天干每个 10 分；地支 10 分按藏干分配，月支加倍；日主自己不算
function power(c){const e={木:0,火:0,土:0,金:0,水:0},t={},add=(g,n)=>{e[ganWx(g)]+=n;const x=tenGod(c.day,g);t[x]=(t[x]||0)+n};
 c.p.forEach((p,i)=>{if(!p)return;if(i!==2)add(p[0],10);const h=[...HIDE[p[1]]],w=[[10],[7,3],[6,3,1]][h.length-1];h.forEach((g,k)=>add(g,w[k]*(i===1?2:1)))});
 const all=Object.values(e).reduce((a,b)=>a+b,0),me=ganWx(c.day),sh={};for(const k in e)sh[k]=e[k]/all;
 const role=[0,1,2,3,4].map(i=>({i,s:sh[WX[mod(WX.indexOf(me)+i,5)]],wx:WX[mod(WX.indexOf(me)+i,5)]}));
 return{sh,t,role,help:role[0].s+role[4].s}}
const tenth=x=>x<.05?x>0?'不到一成':'没有':`约${'零一二三四五六七八九'[Math.min(9,Math.round(x*10))]}成`;
const rolesOf=(c,i)=>{const me=ganWx(c.day),a=[];c.p.forEach((p,n)=>{if(!p)return;if(n!==2&&rel(me,ganWx(p[0]))===i)a.push(n+'0');if(rel(me,zhiWx(p[1]))===i)a.push(n+'1')});return a};
const chOf=(c,k)=>c.p[+k[0]][+k[1]],spot=k=>`${PN2[+k[0]]}柱${k[1]==='0'?'上':'下'}面`;
const strip=(c,hl=[])=>`<div class="rs" data-noterm role="img" aria-label="八个字：${c.p.filter(Boolean).join(' ')}">${c.p.map((p,i)=>p?`<div><small>${PN2[i]}</small>${[0,1].map(k=>`<b class="han${hl.includes(i+''+k)?' on':''}" style="color:var(--${k?zhiWx(p[1]):ganWx(p[0])})">${p[k]}</b>`).join('')}</div>`:`<div><small>时</small><b class="han">？</b><b class="han">？</b></div>`).join('')}</div>`;
// 各种小图
const legend=(c,pw,who)=>`<ul class="lg">${pw.role.map(r=>{const T={木:'树',火:'火堆',土:'远山',金:'石头',水:'河'}[r.wx];return `<li><i style="background:var(--${r.wx})"></i><b>${T}</b>${ROLE[r.i].n}<span>${tenth(r.s)}</span></li>`}).join('')}</ul>`;
const bars=pw=>`<div class="rb">${[...pw.role].sort((a,b)=>b.s-a.s).map(r=>`<div><b>${ROLE[r.i].n}</b><span><i style="width:${Math.max(2,Math.round(r.s*100))}%;background:var(--${r.wx})"></i></span><em>${tenth(r.s)}</em><small>${ROLE[r.i].w}，${ROLE[r.i].like}</small></div>`).join('')}</div>`;
const TNUM=n=>n<1?'不到一成':n>9?'九成多':`约${'零一二三四五六七八九'[n]}成`;
const scale=h=>{const hn=Math.round(h*10),L1=TNUM(hn),R1=TNUM(10-hn), a=Math.max(-15,Math.min(15,(h-.5)*40));
 const r=a*Math.PI/180,x=110*Math.cos(r),d=110*Math.sin(r);const P2=(sx,dy,t,s,f)=>`<path d="M${180+sx} ${76+dy}l-32 48h64Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M${142+sx} ${124+dy}h76q-6 26 -38 26t-38 -26Z" fill="${f}"/><text x="${180+sx}" y="${142+dy}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${s}</text><text x="${180+sx}" y="${170+dy}" text-anchor="middle" font-size="14" fill="currentColor">${t}</text>`;
 return `<svg class="sc" viewBox="0 0 360 226" role="img" aria-label="天平：帮的力量${L1}，要出力的${R1}"><path d="M176 70h8l4 128h-16Z" fill="#8a6038"/><rect x="138" y="198" width="84" height="9" rx="4" fill="#8a6038"/><path d="M${180-x} ${76+d}L${180+x} ${76-d}" stroke="#8a6038" stroke-width="7" stroke-linecap="round"/><circle cx="180" cy="74" r="8" fill="#ffcb1f"/>${P2(-x,d,'帮您的',L1,'#19753a')}${P2(x,-d,'要您出力的',R1,'#b3261b')}</svg>`};
function linkPic(c,rs){const X=[54,138,222,306],on=c.p.map(Boolean);let up=0,dn=0;
 const arcs=rs.filter(r=>r.a).map(r=>{const[i,j]=r.a,u=r.top,x1=X[i],x2=X[j],h=(u?up++:dn++)*13+Math.abs(j-i)*9+14,y=u?66:152,col=r.k==='合'?'var(--木)':'var(--rt)';return `<path d="M${x1} ${y}Q${(x1+x2)/2} ${u?y-h*1.7:y+h*1.7} ${x2} ${y}" fill="none" stroke="${col}" stroke-width="3" ${r.k==='合'?'':'stroke-dasharray="7 5"'}/><g><rect x="${(x1+x2)/2-13}" y="${(u?y-h*.85:y+h*.85)-12}" width="26" height="24" rx="12" fill="${col}"/><text x="${(x1+x2)/2}" y="${(u?y-h*.85:y+h*.85)+5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--bg)">${r.k}</text></g>`}).join('');
 return `<svg class="sc" viewBox="0 0 360 226" role="img" aria-label="${rs.map(r=>r.t).join('、')}">${c.p.map((p,i)=>on[i]?`<rect x="${X[i]-30}" y="68" width="60" height="82" rx="4" fill="var(--slip)" stroke="var(--line)"/>${[0,1].map(k=>`<text class="han" x="${X[i]}" y="${100+k*38}" text-anchor="middle" font-size="31" fill="var(--${k?zhiWx(p[1]):ganWx(p[0])})">${p[k]}</text>`).join('')}`:'').join('')}${arcs}</svg>`}
// 把合冲关系整理成白话
function links(c){return relations(c).map(r=>{const m=r.t.match(/^([年月日时])([年月日时])(天干|地支)/),k=/冲/.test(r.t)?'冲':/害/.test(r.t)?'害':/刑/.test(r.t)?'刑':'合',a=m?[PN2.indexOf(m[1]),PN2.indexOf(m[2])]:null;
 let hl=[];if(a)hl=a.map(i=>i+(m[3]==='天干'?'0':'1'));else{const g=r.t.replace(/地支|半合.|三合.|三会.|三刑/g,'');c.p.forEach((p,i)=>p&&g.includes(p[1])&&hl.push(i+'1'))}
 const who=a?`${PLACE[a[0]]}，跟${PLACE[a[1]]}`:'';
 const near=a&&a[1]-a[0]>1?'两个字离得远，影响轻一些。':'';
 const say=!a?(k==='合'?`${hl.map(x=>chOf(c,x)).filter((x,i,l)=>l.indexOf(x)===i).join('、')}聚成一团，${r.t.slice(-1)}的力量更集中。`:`${hl.map(x=>chOf(c,x)).filter((x,i,l)=>l.indexOf(x)===i).join('、')}互相牵制，做事容易绕回原处，要一件一件理。`)
 :{冲:`${who}，像两股往不同方向走的力。古人看作变动多，想法和环境常要重新磨合。${near}`,合:`${who}，像牵着手。古人看作有牵挂、靠得近，也可能因此放不开手脚。${near}`,害:`${who}，像有话没说开。遇事早点讲明白，比猜来猜去好。${near}`,刑:`${who}，像自己跟自己较劲，对分寸特别在意。${near}`}[k];
 return{t:r.t,k,a,top:m&&m[3]==='天干',hl,say}})}
const RANGE=(l,b)=>`${l.from} 到 ${l.from+9} 年，${l.from-b} 到 ${l.from-b+9} 岁`;
// 大运：和这张盘需要的对一对
function phase(c,l){const me=ganWx(c.day),a=rel(me,ganWx(l.gz[0])),b=rel(me,zhiWx(l.gz[1])),n=needs(c),want=n.fu.map(f=>f[0]).concat(n.tiao||[]);
 const ok=[want.includes(ganWx(l.gz[0])),want.includes(zhiWx(l.gz[1]))],v=!want.length?'说不准':ok[0]&&ok[1]?'比较顺手':ok[0]||ok[1]?'一半顺手，一半费力':'比较费力';
 return{a,b,v,say:a===b?`主要的功课是${ROLE[a].theme}。${ROLE[a].les}。`:`前半段多是${ROLE[a].theme}，后半段多是${ROLE[b].theme}。${ROLE[a].les}；${ROLE[b].les}。`}}
// 生成九张卡片
function readCards(c,o={}){
 const d=c.day,me=ganWx(d),mz=c.p[1][1],mw=zhiWx(mz),s=strength(c),pw=power(c),S0=STEM[d],sea=SEA(mz),sn=seaName(mz),hz=c.p[3]&&c.p[3][1],r0=rel(me,mw),n=needs(c),tag=o.tag||'您';
 const rk=[...pw.role].sort((a,b)=>b.s-a.s),A=rk[0],B=rk[1],Z0=rk[4],pic=(x,p2)=>scene(d,x||mz,hz,p2?pw.sh:null,{tag});
 const seat=rel(me,zhiWx(c.p[2][1])),seatT=['脚下踩着同类，心里有底，主意自己拿','脚下是表达，心里藏不住事，喜欢做自己想做的','脚下是资源，踏实，在意生活里具体的好坏','脚下是规矩，自我要求高，不太敢松懈','脚下是靠山，内心需要安静，也常得到照顾'][seat];
 const cards=[];
 cards.push({t:`${tag}是什么`,pic:pic(),hl:['20','21'],say:`您是${S0.n}。`,b:[S0.s,`长处是${S0.good}。`,`要留意的是${S0.mind}。`],why:`八个字里，第三列上面的“${d}”代表您自己。${d}属${me}，古人把它比作${S0.n}。`,more:`<p>它下面的“${c.p[2][1]}”，是您脚下的地面：${seatT}。</p><p>古人把代表自己的这个字叫日主。比喻是帮助理解的，同样是${S0.n}，生在不同季节、周围有不同的字，差别会很大，所以要接着往下看。</p>`});
 cards.push({t:'生在什么季节',pic:pic(),hl:['11'],say:`您是${sn}的${S0.n}，${SEAPOW[r0][0]}。`,b:[seaSay(me,mz),SEAPOW[r0][1]],why:`第二列下面的“${mz}”是出生的月份，属${sn}，这时${mw}的力量最大。${mw===me?`您也属${me}，是同一类。`:`您属${me}，${['',`您要拿力气去养${mw}`,`您要花力气去管${mw}`,`${mw}正好管着您`,`${mw}正好养着您`][r0]}。`}`,more:`<p>月份是八个字里分量最重的一个，叫月令。</p><p>书里用旺、相、休、囚、死五个字说季节给的力量，从强到弱。您这里是“${stateOf(me,mw)}”。${stateOf(me,mw)==='死'?'名字难听，意思只是季节力量最小，和生死没有关系。':'它们只是力量大小的名称，不是好坏。'}</p>${'辰戌丑未'.includes(mz)?`<p>${mz}月在一季的末尾，古人算作土的月份，所以这里同时有${sea}天的气候和土的力量。</p>`:''}`});
 const zero=pw.role.filter(r=>r.s===0);
 cards.push({t:'周围有谁',pic:pic(0,1)+legend(c,pw),hl:rolesOf(c,A.i),say:`身边最多的是${ROLE[A.i].n}，最少的是${ROLE[Z0.i].n}。`,b:[`除了您自己，其余的字都各有角色。${ROLE[A.i].n}是${ROLE[A.i].w}，比如${ROLE[A.i].like}。`,`${ROLE[Z0.i].n}是${ROLE[Z0.i].w}，比如${ROLE[Z0.i].like}。`],why:`${ROLE[A.i].n}属${A.wx}，${tenth(A.s)}。${rolesOf(c,A.i).length?'表面看得到的在'+rolesOf(c,A.i).map(k=>`${spot(k)}的“${chOf(c,k)}”`).join('、')+'。':'它们藏在下面一排的字里。'}`,more:`<p>五种角色的多少：</p>${bars(pw)}<p>几成是本工具的算法：上面一排每个字算一份，下面一排按里面藏的字来分，月份那个字算双份。别的工具算法不同，数字会不一样。</p>${zero.length?`<p>${zero.map(r=>ROLE[r.i].n).join('、')}一点都没有。没有不等于缺陷，“缺什么补什么”是常见的误解。</p>`:''}`});
 const tri=[['季节帮忙吗？',s.ling,s.ling?`帮。${mz}月的${mw}${mw===me?'和您同类':'在养着您'}`:`不帮。${mz}月是${mw}的季节`],['脚下有根吗？',s.roots.length>0,s.roots.length?`有。${s.roots.join('、')}里藏着和您同类的字`:'没有。其他三个地支里没有和您同类的字'],['身边有帮手吗？',s.shi,s.shi?`有。上面一排的${s.hs.join('、')}都帮您`:s.hs.length?`只有${s.hs[0]}一个，不太够`:'上面一排没有帮您的字']];
 const vt=VTXT[s.v];
 cards.push({t:'撑得住，还是要人帮',pic:scale(pw.help).replace(/您/g,o.pro||'您'),hl:rolesOf(c,0).concat(rolesOf(c,4)),say:s.v==='强弱难定'?`这张盘${vt[0]}。`:`这张盘${vt[0]}。`,b:[vt[1],s.v==='强弱难定'?'':`这叫${s.v}。强不等于好，弱也不等于差，只决定后面要找什么来配。`].filter(Boolean),why:`<ul class="tri">${tri.map(x=>`<li class="${x[1]?'y':''}"><b>${x[1]?'✓':'✗'}</b><span>${x[0]}<small>${x[2]}</small></span></li>`).join('')}</ul>`,more:`<p>三个问题在书里叫得令、得地、得势。本工具把它们和左右两边的份量放在一起看，一致才下结论，不一致就写“说不准”。</p><p>“帮您的”是同伴和靠山，“要您出力的”是表达、资源和规矩。</p><p>判断强弱是八字里分歧最多的一步。看重月份的人和看重总数的人，结论可能相反。</p>${pw.help<.13?'<p>帮手少到这种程度，有一派会当作“从格”：干脆顺着最强的那股力走，后面的结论会反过来。</p>':pw.help>.87?'<p>几乎全是帮手，有一派会当作“专旺”的特别格局：顺着它走，不去压它，后面的结论会反过来。</p>':''}`});
 const tt=ROLE[A.i],tg=TEN[A.i].map(x=>[x,pw.t[x]||0]).sort((a,b)=>b[1]-a[1])[0][0],key=[A.i,B.i].sort().join(''),kb=combos(c).filter(x=>x.both).slice(0,2);
 const over=s.v==='偏强'?'您底气足，这个特点会更明显，也更容易用过头。':s.v==='偏弱'?'您更需要帮手，所以这个特点也可能变成负担：要做的、要应付的太多，自己却没有歇。':'它是长处还是负担，看您当时的状态。';
 cards.push({t:'最突出的特点',pic:`<div class="tz">${thing(d,sea)}<div><p>${S0.n}身边</p><b class="han" style="color:var(--${A.wx})">${ROLE[A.i].n}</b><small>${tenth(A.s)}，最多</small></div><div><p>&nbsp;</p><b class="han" style="color:var(--${B.wx})">${ROLE[B.i].n}</b><small>${tenth(B.s)}，第二</small></div></div>`,hl:rolesOf(c,A.i).concat(rolesOf(c,B.i)),say:`${tt.n}和${ROLE[B.i].n}最显眼。`,b:[DUO[key],`<b>做事：</b>${tt.work}`,`<b>和人相处：</b>${A.s-B.s>.25?tt.people:ROLE[B.i].people}`,`<b>压力来时：</b>${tt.stress}`,over],why:`${tt.n}${tenth(A.s)}，${ROLE[B.i].n}${tenth(B.s)}。${TENSAY[tg]}。`,more:`<p><b>用得最少的是${ROLE[Z0.i].n}。</b>${ROLE[Z0.i].few}</p>${kb.length?`<p>书里还会看两种角色怎么配合。这张盘上面一排有：</p>${kb.map(x=>`<p><b>${x.n}</b>：${x.how}。${x.when}。</p>`).join('')}`:''}<p>这是按古人对每种角色的说法组合出来的描述。它说的是倾向，没有科学证据证明能测出性格。</p>`});
 const lk=links(c);
 if(lk.length){const f=[...lk].sort((x,y)=>'冲合刑害'.indexOf(x.k)-'冲合刑害'.indexOf(y.k)||((x.a?x.a[1]-x.a[0]:1)-(y.a?y.a[1]-y.a[0]:1)))[0];
 cards.push({t:'字和字的牵连',pic:linkPic(c,lk),hl:f.hl,say:f.k==='冲'?'盘里有两个字正面相对。':f.k==='合'?'盘里有几个字互相拉着。':'盘里有一点小别扭。',b:[f.say],why:`${f.hl.map(k=>`${spot(k)}的“${chOf(c,k)}”`).join('，')}，在书里是固定的一组，叫${f.t.replace(/^[年月日时]{2}/,'').replace(/^天干|^地支/,'')}。`,more:`${lk.filter(x=>x!==f).length?`<p>另外还有：</p>${lk.filter(x=>x!==f).slice(0,4).map(x=>`<p><b>${x.t}</b>：${x.say}</p>`).join('')}`:''}<p>四列各有传统上代表的人和时期：年是老一辈和小时候，月是父母和做事的环境，日是自己和亲近的人，时是晚辈和以后。</p><p>冲不是坏事的信号，合也不保证好。它们只说明这几个字会互相影响。</p>`})}
 const lead=(s.v==='偏强'?[0,4]:[1,2,3]).map(i=>pw.role[i]).sort((x,y)=>y.s-x.s)[0].i,fx=FIX[lead],wf=pw.role[fx[0]].wx;
 const best=n.fu.length?(n.agree===true?n.fu.find(f=>f[0]===n.tiao):[wf]):null,byRule=best&&best[0]===wf;
 const bi=best?rel(me,best[0]):null,cl=n.tiao?`另外，${sea}天出生的盘偏${n.tiao==='火'?'冷':'热'}，古人会加一点${n.tiao==='火'?'火来取暖':'水来降温'}。`:'';
 const bs={...pw.sh};const wb=best?best[0]:n.tiao;if(wb)bs[wb]=Math.max(.34,(bs[wb]||0)+.2);
 cards.push({t:'什么能让画更平衡',pic:scene(d,mz,hz,bs,{tag}),hl:c.p.flatMap((p,i)=>!p?[]:[i!==2&&ganWx(p[0])===wb?i+'0':0,zhiWx(p[1])===wb?i+'1':0]).filter(Boolean),
  say:best?`多一点${ROLE[bi].n}，也就是${best[0]}。`:n.tiao?`先调冷热：多一点${n.tiao}。`:'这张盘不急着添什么。',
  b:best?[byRule?fx[1]:s.v==='偏强'?'您力量够，要给它找个去处。':'您帮手少，要先补给。',`放到生活里，就是${ROLE[bi].tip}。`,n.agree===true?`${sea}天出生的盘偏${n.tiao==='火'?'冷':'热'}，刚好也需要${n.tiao}。两个角度答案一致。`:cl].filter(Boolean):[`强弱说不准，所以不硬选。状态好的时候，${ROLE[1].tip}；累的时候，${ROLE[4].tip}。`,cl].filter(Boolean),
  why:wb?`${wb}${n.at(wb).replace('盘里有','在盘里有').replace(/年干|月干|日干|时干/g,x=>x[0]+'柱上面的').replace(/年支|月支|日支|时支/g,x=>x[0]+'柱下面的')}。${n.at(wb)==='盘里没有'?'盘里没有，更多要靠自己平时去做。':'把它画多一些，画面就匀称了。'}`:'两边没有一边倒，也就没有哪一种明显不够。',
  more:`<p>书里把盘里需要的东西叫用神。现代人多用两个办法找：看强弱的叫扶抑，看冷热的叫调候。${n.agree===false?'这张盘两个办法答案不同，各派会争论先顾哪一个。':''}</p><p>这里说的“多一点”，是平时怎么做事、怎么休息。不需要改名字、换颜色，也不需要买东西。</p>`});
 if(o.luck!==false){const by=o.by??c.by,ny=o.now,cur=c.luck.findIndex(l=>ny>=l.from&&ny<l.from+10),L=c.luck[Math.max(0,cur)],ph=phase(c,L);
 cards.push({t:'人生的各个阶段',luck:cur,pic:'',hl:[],say:o.ev?'点一点，看看每个十年。':cur<0?`第一个十年从 ${L.from} 年左右开始。`:`现在走在 ${L.from} 到 ${L.from+9} 年这一段。`,b:[ph.say,ph.v==='说不准'?'':`按这张盘需要的来对，这十年${ph.v}。`].filter(Boolean),why:`这一段的两个字是“${L.gz}”。上面的${L.gz[0]}是${ROLE[ph.a].n}，下面的${L.gz[1]}是${ROLE[ph.b].n}。`,more:`<p>每十年换两个字，叫大运，从出生月份那一列往${c.fwd===false?'前':'后'}数。它们像新来的客人，看看来的是不是这张画需要的。有人把十年分成前五年看上面的字、后五年看下面的字，也有人主张两个字十年一起看。</p><p>“顺手”“费力”说的是客人合不合这张画，不能说明那几年会发生什么。已经过去的阶段，可以自己回想一下像不像。</p>`})}
 // 合起来
 const un=[];if(!c.p[3])un.push('不知道出生时辰，少了两个字，几成的比例和强弱都可能变。');if(s.v==='强弱难定')un.push('强弱说不准，所以“需要什么”只能两边都看。');if(s.v3&&s.v3!==s.v&&s.v!=='强弱难定')un.push('三个问题的答案不一致，强弱是靠总份量定的，换一派可能不同。');if(pw.help<.13||pw.help>.87)un.push('这张盘很偏，有一派会用完全相反的办法来看。');if(n.agree===false)un.push('看强弱和看冷热，得到的答案不一样。');if(o.edge)un.push(...o.edge);if(!un.length)un.push('各个角度比较一致，但别的派别仍可能有不同的看法。');
 cards.push({t:'合起来说',pic:pic(0,1),hl:[],say:`${sn}的${S0.n}，身边多是${ROLE[A.i].n}和${ROLE[B.i].n}。`,b:[`${S0.s.replace(/^像/,'您像')}${seaSay(me,mz)}`,`${DUO[key]}${vt[1]}`,best?`想让自己更舒服，可以从这里开始：${ROLE[bi].tip}。`:`顺着状态来：有劲时多做多说，累了就停下来补充。`],why:`<p style="margin:0"><b>拿不准的地方</b></p><ul>${un.map(x=>`<li>${x}</li>`).join('')}</ul>`,more:''});
 const fix=x=>o.pro?x.replace(/您自己/g,o.pro+'自己').replace(/您/g,o.pro):x;
 if(o.pro)for(const k of cards){for(const f of['t','say','why','more'])k[f]=fix(k[f]);k.b=k.b.map(fix)}
 return cards}

// 阅读器：一次一张，也可以整篇看。st 由调用方保存 {i,all,l}
function reader(el,c,o,st,after){
 const K=()=>{const k=readCards(c,o);return o.extra?k.concat(o.extra):k};
 const luckBox=(k)=>{const i=st.l??Math.max(0,k.luck),l=c.luck[i],ph=phase(c,l),by=o.by??c.by,f=x=>o.pro?x.replace(/您/g,o.pro):x;
  return `<div class="lk" data-noterm>${c.luck.slice(0,o.max||9).map((x,n)=>{const v=phase(c,x).v;return `<button data-rl="${n}" aria-pressed="${n===i}" class="${v==='比较顺手'?'g':v==='比较费力'?'b':'m'}"><span>${x.from}</span><b class="han">${x.gz}</b><small>${Math.max(0,x.from-by)} 岁起${n===k.luck?'<br><em>现在</em>':''}</small></button>`}).join('')}</div>${needs(c).fu.length||needs(c).tiao?'<p class="k" style="margin:0">下边的颜色：绿是比较顺手，黄是一半一半，红是比较费力。</p>':''}<div class="lkd" aria-live="polite"><h4>${RANGE(l,by)}</h4><p>${f(ph.say)}</p>${ph.v==='说不准'?'<p>强弱说不准，顺不顺手也就不好说。</p>':`<p>按这张盘需要的来对：<b>${ph.v}</b>。</p>`}${o.ev?`<p class="ev"><b>实际发生的事</b>${o.ev[l.from]||'没有收录这一段的记载。'}</p>`:''}<div class="ry"><b class="ryh">依据</b><p>这一段的两个字是“${l.gz}”。上面的${l.gz[0]}是${ROLE[ph.a].n}，下面的${l.gz[1]}是${ROLE[ph.b].n}。</p></div></div>`};
 const card=(k,i,n)=>`<article class="rc${k.pic||k.luck!==undefined?'':' np'}">${k.luck!==undefined?`<div class="rp wide"><p class="rn">${i+1} / ${n}　${k.t}</p><h3 class="rh">${k.say}</h3>${luckBox(k)}</div>`:k.pic?`<div class="rp">${k.pic}</div>`:''}<div class="rt${k.luck!==undefined?' wide':''}">${k.luck!==undefined?'':`<p class="rn">${i+1} / ${n}　${k.t}</p><h3 class="rh">${k.say}</h3>`+k.b.map(x=>`<p>${x}</p>`).join('')}${k.why&&k.luck===undefined?`<div class="ry"><b class="ryh">${k.whyT||(/拿不准/.test(k.why)?'':'依据')}</b>${/^<(ul|p)/.test(k.why)?k.why:`<p>${k.why}</p>`}</div>`:''}${k.more?`<details class="rm"${st.open===i?' open':''}><summary>想深入一点</summary>${k.more}</details>`:''}</div></article>`;
 const draw=focus=>{const k=K(),n=k.length;st.i=Math.max(0,Math.min(n-1,st.i||0));
  el.innerHTML=st.all?`${strip(c)}${k.map((x,i)=>card(x,i,n)).join('')}<div class="rnav"><button data-rall="0">改回一张一张看</button></div>`
  :`${strip(c,k[st.i].hl)}${card(k[st.i],st.i,n)}<div class="rnav"><button data-rgo="-1" ${st.i?'':'disabled'}>上一张</button><span class="rd" aria-hidden="true">${k.map((_,i)=>`<i class="${i===st.i?'on':''}"></i>`).join('')}</span>${st.i<n-1?'<button class="go" data-rgo="1">下一张</button>':'<button class="go" data-rgo="0">从头看</button>'}</div><div class="rnav s"><button data-rall="1">整篇一起看</button></div>`;
  after?.(el);if(focus)el.querySelector(focus)?.focus({preventScroll:true})};
 el.onclick=e=>{const b=e.target.closest('[data-rgo],[data-rall],[data-rl]');if(!b)return;const d=b.dataset;
  if(d.rl!=null){st.l=+d.rl;const x=el.querySelector('.lk').scrollLeft;draw(`[data-rl="${d.rl}"]`);el.querySelector('.lk').scrollLeft=x;return}
  if(d.rall!=null){st.all=d.rall==='1';draw()}else{st.i=d.rgo==='0'?0:st.i+ +d.rgo;draw('.rnav .go')}
  const t=el.getBoundingClientRect().top;if(t<60||d.rall)el.scrollIntoView()};
 draw()}
