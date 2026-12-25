// 把一张盘画成一幅画：日主是主角，季节和时辰是背景，其他五行按比例画成树、火、山、石、水。
const SEA=z=>'寅卯辰'.includes(z)?'春':'巳午未'.includes(z)?'夏':'申酉戌'.includes(z)?'秋':'冬';
const WHEN=z=>'亥子丑寅'.includes(z)||z==='戌'?'夜':'卯酉'.includes(z)?'晨昏':'昼';
const LEAF={春:['#8ccf6a','#6fb84f'],夏:['#3f9448','#2f7a3c'],秋:['#e0a03a','#c9772c'],冬:['#9fb5ad','#87a097']};
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,Ci=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const at=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
// 十天干各是一样东西。原点在脚下，约 90 高
const THING={
甲:s=>{const[a,b]=LEAF[s];return P('M-7 0L-5 -46L-16 -60L-12 -63L-2 -52L0 -72L4 -52L14 -64L18 -61L6 -45L8 0Q0 4 -7 0Z','#7a4b2a')+Ci(-20,-66,19,b)+Ci(21,-67,18,b)+Ci(0,-84,24,a)+Ci(-10,-70,15,a)+Ci(13,-74,14,a)+P('M-7 0Q-16 2 -20 6L-6 5L0 8L6 5L20 6Q14 1 8 0Z','#7a4b2a')},
乙:s=>{const[a,b]=LEAF[s],f=s==='冬'?'#f3dfe5':s==='秋'?'#f0b04a':'#f28aa5',fl=(x,y,r=5)=>[0,72,144,216,288].map(d=>{const t=d*Math.PI/180;return Ci(x+r*Math.cos(t),y+r*Math.sin(t),r*.8,f)}).join('')+Ci(x,y,r*.6,'#ffd84a');
 return `<path d="M0 0C-18 -18 20 -30 2 -50S-16 -76 8 -88" fill="none" stroke="#4f7f3a" stroke-width="4.5" stroke-linecap="round"/><path d="M4 -34C20 -36 26 -46 24 -56M-4 -62C-20 -62 -26 -70 -26 -78" fill="none" stroke="#4f7f3a" stroke-width="3" stroke-linecap="round"/>`+[[-10,-16,-30],[12,-24,30],[-8,-46,-20],[14,-74,35],[-14,-70,-10],[18,-42,40]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="10" ry="5" fill="${b}" transform="rotate(${r} ${x} ${y})"/>`).join('')+fl(10,-92,7)+fl(26,-60)+fl(-28,-82)+fl(-13,-28,4)},
丙:()=>Ci(0,-52,46,'#ffd45a','opacity=".28"')+[...Array(12)].map((_,i)=>`<rect x="-2.5" y="-46" width="5" height="13" rx="2.5" fill="#ffb52e" transform="translate(0 -52) rotate(${i*30})"/>`).join('')+Ci(0,-52,27,'#ff8a2b')+Ci(0,-52,22,'#ffa53a'),
丁:()=>Ci(0,-58,38,'#ffd45a','opacity=".25"')+P('M-20 0L20 0L14 -7L-14 -7Z','#6d4a2f')+P('M-4 -7L4 -7L4 -28L-4 -28Z','#8a6038')+P('M-20 -36Q0 -18 20 -36L15 -28Q0 -20 -15 -28Z','#b9772f')+P('M-20 -36Q0 -44 20 -36Q0 -28 -20 -36Z','#e2a24b')+P('M0 -80C12 -64 13 -50 0 -38C-13 -50 -9 -62 0 -80Z','#ff7a2f')+P('M0 -62C6 -54 6 -46 0 -40C-6 -46 -5 -54 0 -62Z','#ffe07a'),
戊:s=>P('M-82 0L-34 -62L-18 -44L6 -92L40 -40L50 -50L86 0Z','#8d6b45')+P('M6 -92L40 -40L50 -50L86 0L24 0L14 -46Z','#735434')+P(s==='冬'?'M-34 -62L-18 -44L6 -92L26 -61L12 -54L2 -64L-14 -34L-26 -46L-42 -52Z':'M6 -92L19 -72L10 -66L3 -72L-6 -68Z','#fff','opacity=".92"'),
己:s=>P('M-70 0L-44 -44L44 -44L70 0Z','#a9783f')+[-46,-16,16,46].map(x=>`<path d="M${x*1.2} -2L${x*.72} -42" stroke="#7e5427" stroke-width="5" stroke-linecap="round"/>`).join('')+(s==='冬'?P('M-48 -36L-44 -44L44 -44L48 -36Q0 -30 -48 -36Z','#fff','opacity=".9"'):[-46,-31,0,31,46].flatMap(x=>[-8,-22,-36].map(y=>{const k=(44+(-y))/80,u=x*(1.25-(-y)/90);return `<path d="M${u} ${y}q-7 -8 -8 -13M${u} ${y}q7 -8 8 -13" stroke="${s==='秋'?'#f1c24b':'#5da544'}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`})).join('')),
庚:()=>P('M-34 0L-26 -20L-8 -28L12 -24L30 -14L38 0Z','#7f858e')+P('M-8 -28L12 -24L30 -14L38 0L10 0Z','#666c76')+P('M-6 -24L-6 -66L6 -66L6 -24Z','#dfe5ec')+P('M0 -24L0 -66L6 -66L6 -24Z','#b5bec9')+P('M-17 -72L17 -72L17 -65L-17 -65Z','#c79a3b')+P('M-4 -88L4 -88L4 -72L-4 -72Z','#6b3f22')+Ci(0,-91,5,'#c79a3b'),
辛:()=>P('M-30 0Q0 -16 30 0Q0 12 -30 0Z','#a8323a')+P('M-24 -42L-14 -58L14 -58L24 -42L0 -10Z','#bfe3f2')+P('M-24 -42L-10 -42L0 -10Z','#8fc6de')+P('M24 -42L10 -42L0 -10Z','#7ab4d0')+P('M-14 -58L-10 -42L0 -58L10 -42L14 -58Z','#e6f6fd')+P('M-34 -70l3 -9l3 9l9 3l-9 3l-3 9l-3 -9l-9 -3ZM30 -76l2.4 -7l2.4 7l7 2.4l-7 2.4l-2.4 7l-2.4 -7l-7 -2.4Z','#fff'),
壬:()=>P('M-92 0L-92 -30Q-78 -44 -62 -30T-32 -30T-2 -30T28 -30T58 -30T92 -30L92 0Z','#2f77b8')+P('M-34 -28C-30 -66 8 -84 34 -62C46 -50 34 -38 26 -46C18 -54 2 -46 6 -28Z','#3f8fcf')+P('M34 -62C46 -50 34 -38 26 -46C30 -44 34 -50 28 -58C18 -68 0 -66 -10 -54C2 -76 24 -72 34 -62Z','#e9f6ff')+`<path d="M-88 -14Q-76 -22 -64 -14T-40 -14M-20 -12Q-8 -20 4 -12T28 -12M44 -16Q56 -24 68 -16T88 -16" stroke="#bfe2f8" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
癸:()=>`<ellipse cx="0" cy="-2" rx="40" ry="7" fill="#5aa2d6"/>`+Ci(-20,-76,15,'#eef4f8')+Ci(0,-84,19,'#fff')+Ci(21,-75,14,'#e2ebf2')+P('M-34 -74Q-34 -62 -20 -62L22 -62Q35 -63 35 -74Z','#eef4f8')+[[-18,-48],[0,-40],[18,-50],[-9,-24],[11,-22]].map(([x,y])=>P(`M${x} ${y-9}C${x+7} ${y} ${x+5} ${y+7} ${x} ${y+7}S${x-7} ${y} ${x} ${y-9}Z`,'#4b97d1')).join('')};
const TREE=s=>{const[a,b]=LEAF[s];return P('M-3 0L-2 -18L2 -18L3 0Z','#7a4b2a')+(s==='冬'?P('M0 -46L13 -14L-13 -14Z','#6f9484')+P('M0 -46L6 -31L-6 -31Z','#fff'):Ci(-8,-24,10,b)+Ci(8,-24,10,b)+Ci(0,-34,12,a))};
const FIRE=Ci(0,-10,20,'#ffcf5a','opacity=".3"')+P('M-12 0L12 -4L12 0L-12 -4Z','#6b3f22','stroke="#6b3f22" stroke-width="3"')+P('M0 -30C10 -18 10 -6 0 -3C-10 -6 -8 -16 0 -30Z','#ff6f2f')+P('M0 -18C5 -12 5 -6 0 -4C-5 -6 -4 -12 0 -18Z','#ffe07a');
const ROCK=P('M-16 0L-12 -14L-2 -22L8 -16L15 0Z','#aeb6c0')+P('M-2 -22L8 -16L15 0L2 0Z','#8b95a1')+P('M-9 -10L-3 -17L-1 -9Z','#e8edf2');
const HILL=['#c39a62','#ad8550'];
let _sid=0;
// sh 为五行占比（不含日主），z 时支可空；only 只画主角和季节
function scene(g,mz,hz,sh,o={}){
 const s=SEA(mz),w=hz?WHEN(hz):'昼',me=ganWx(g),id='sk'+(++_sid),t=g==='丙'&&w==='夜'?'晨昏':w;
 const sky={昼:{春:['#cfeaf6','#f3fbea'],夏:['#8fd3f2','#e6f7fb'],秋:['#f3dcae','#fdf3dc'],冬:['#c9d6df','#f1f5f7']}[s],晨昏:['#f1a66b','#fde3b8'],夜:['#1c2a52','#4a5a8c']}[t];
 const gr={春:'#a8cf7e',夏:'#7db95f',秋:'#d3ae66',冬:'#eef3f5'}[s],n=(x,k,m)=>sh?Math.min(m,Math.round((sh[x]||0)*k)):0;
 let h=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><clipPath id="c${id}"><rect width="360" height="220" rx="6"/></clipPath></defs><g clip-path="url(#c${id})"><rect width="360" height="220" fill="url(#${id})"/>`;
 if(t==='夜')h+=Ci(306,38,17,'#fdf0c0')+Ci(298,33,15,'#26345f')+[[40,30],[92,18],[140,40],[214,22],[258,52],[66,62],[334,84],[20,84]].map(([x,y])=>Ci(x,y,1.7,'#fff')).join('');
 else if(g!=='癸')h+=[[58,40,1],[288,54,.8]].map(([x,y,k])=>at(x,y,k,`<g opacity=".75">${Ci(-14,0,9,'#fff')}${Ci(0,-5,12,'#fff')}${Ci(15,0,9,'#fff')}<rect x="-22" y="0" width="45" height="9" rx="4.5" fill="#fff"/></g>`)).join('');
 // 土：远山高低
 const e=sh?Math.min(1,(sh.土||0)*2):0;if(e>.08){const y=150-26-e*50;h+=P(`M-10 156Q60 ${y} 130 156Z`,HILL[1])+P(`M220 156Q300 ${y+10} 372 156Z`,HILL[1])+(e>.55?P(`M70 156Q160 ${y+22} 260 156Z`,HILL[0]):'')}
 h+=`<path d="M0 152Q90 144 180 150T360 148V220H0Z" fill="${gr}"/>`;
 h+=[[36,158],[326,160],[84,152],[280,153]].slice(0,n('木',8,4)).map(([x,y])=>at(x,y,1.05,TREE(s))).join('');
 // 水：前景的河
 const r=sh?(sh.水||0):0;if(r>.03){const k=8+Math.min(.5,r)*62;h+=`<path d="M0 ${220-k}Q60 ${212-k} 120 ${220-k}T240 ${220-k}T360 ${220-k}V220H0Z" fill="#3f8fcf"/><path d="M30 ${226-k}q12 -6 24 0t24 0M200 ${228-k}q12 -6 24 0t24 0" stroke="#cfe9fa" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}
 const base=me==='水'&&g==='壬'?204:g==='丙'?142:190;
 h+=[[62,186],[304,188],[106,200]].slice(0,n('金',6,3)).map(([x,y])=>at(x,y,.95,ROCK)).join('');
 h+=at(180,base,g==='戊'?1.2:1.18,THING[g](s));
 h+=('戊己壬'.includes(g)?[[26,196],[336,196],[92,206]]:[[112,200],[252,200],[276,186]]).slice(0,n('火',6,3)).map(([x,y])=>at(x,y,.9,FIRE)).join('');
 if(s==='冬')h+=[[30,20],[80,70],[130,26],[170,14],[230,44],[276,84],[330,30],[110,104],[250,12],[346,112],[14,118]].map(([x,y])=>Ci(x,y,2.6,'#fff',t==='昼'?'stroke="#b8c8d2" stroke-width=".7"':'')).join('');
 if(s==='秋')h+=[[60,96,20],[118,64,60],[244,84,-30],[300,108,40],[226,44,10]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="2.6" fill="#d9792c" transform="rotate(${r} ${x} ${y})"/>`).join('');
 if(s==='春')h+=[[56,90,20],[120,58,60],[246,76,-30],[306,100,40]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="4.4" ry="2.6" fill="#f6a5bb" transform="rotate(${r} ${x} ${y})"/>`).join('');
 const tw=(o.tag||'您').length*15+16,ty=Math.max(3,base-{甲:108,乙:102,丙:102,丁:100,戊:94,己:60,庚:98,辛:86,壬:86,癸:104}[g]*1.18-33);
 if(!o.bare)h+=`<g><path d="M180 ${ty+31}l-6 -9h12Z" fill="#ffcb1f"/><rect x="${180-tw/2}" y="${ty}" width="${tw}" height="23" rx="11.5" fill="#ffcb1f"/><text x="180" y="${ty+17}" text-anchor="middle" font-size="14" font-weight="700" fill="#231513">${o.tag||'您'}</text></g>`;
 return `<svg class="sc" viewBox="0 0 360 220" role="img" aria-label="${o.alt||`${s}天里的${STEM[g].n}`}">${h}</g></svg>`}
const thing=(g,s='春')=>`<svg class="th" viewBox="-54 -112 108 126" aria-hidden="true">${g==='戊'||g==='壬'?`<g transform="scale(.55) translate(0 -20)">${THING[g](s)}</g>`:g==='己'?`<g transform="scale(.7) translate(0 -20)">${THING[g](s)}</g>`:THING[g](s)}</svg>`;
