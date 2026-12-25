// 排盘引擎：节气时刻取自 lunar.js（寿星天文历算法），四柱、起运在这里推算。
// 年柱、月柱按绝对时刻与节气比较；日柱、时柱按当地时间（可选真太阳时）。
const GAN='甲乙丙丁戊己庚辛壬癸',ZHI='子丑寅卯辰巳午未申酉戌亥',WX='木火土金水';
const HIDE={子:'癸',丑:'己癸辛',寅:'甲丙戊',卯:'乙',辰:'戊乙癸',巳:'丙庚戊',午:'丁己',未:'己丁乙',申:'庚壬戊',酉:'辛',戌:'戊辛丁',亥:'壬甲'};
const JIE=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
const MIN=60000,DAY=1440*MIN,mod=(a,b)=>((a%b)+b)%b;
const gz=i=>GAN[mod(i,10)]+ZHI[mod(i,12)];
const ganWx=g=>WX[GAN.indexOf(g)>>1],zhiWx=z=>ganWx(HIDE[z][0]),yang=g=>GAN.indexOf(g)%2===0;
// 关系：0 同我 1 我生 2 我克 3 克我 4 生我
const rel=(me,it)=>mod(WX.indexOf(it)-WX.indexOf(me),5);
const TEN=[['比肩','劫财'],['食神','伤官'],['偏财','正财'],['七杀','正官'],['偏印','正印']];
const tenGod=(day,g)=>TEN[rel(ganWx(day),ganWx(g))][yang(day)===yang(g)?0:1];

const jieCache={};
function jieList(Y){ // 某年前后的十二节，时刻为真正的 UTC 毫秒
  if(jieCache[Y])return jieCache[Y];
  const map={};
  for(const y of[Y-1,Y,Y+1]){
    const t=Solar.fromYmd(y,6,1).getLunar().getJieQiTable();
    for(const k in t){
      const n={DA_XUE:'大雪',XIAO_HAN:'小寒',LI_CHUN:'立春',JING_ZHE:'惊蛰'}[k]||k,i=JIE.indexOf(n);
      if(i<0)continue;
      const s=t[k],ms=Date.UTC(s.getYear(),s.getMonth()-1,s.getDay(),s.getHour(),s.getMinute(),s.getSecond())-480*MIN;
      map[Math.round(ms/DAY)]={name:n,i,ms};
    }
  }
  return jieCache[Y]=Object.values(map).sort((a,b)=>a.ms-b.ms);
}
const fmtCache={};
function offsetAt(ms,zone){ // 该时区在该时刻与 UTC 相差的分钟数（含历史夏令时）
  const f=fmtCache[zone]||(fmtCache[zone]=new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));
  const p={};for(const x of f.formatToParts(ms))p[x.type]=+x.value;
  return Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute,p.second)-Math.floor(ms/1000)*1000)/MIN);
}
function wallToUtc(wall,zone){let u=wall-480*MIN;for(let i=0;i<3;i++)u=wall-offsetAt(u,zone)*MIN;return u}
function eot(ms){ // 均时差（分钟），NOAA 近似式
  const d=new Date(ms),n=(ms-Date.UTC(d.getUTCFullYear(),0,1))/DAY,g=2*Math.PI/365*(n-.5);
  return 229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
}
// b:{y,m,d,h,mi,noHour,sex:'男'|'女',zone,lon,solar:bool,zi:'23'|'0'}
function cast(b){
  const wall=Date.UTC(b.y,b.m-1,b.d,b.noHour?12:b.h,b.noHour?0:b.mi),utc=wallToUtc(wall,b.zone);
  const off=offsetAt(utc,b.zone),std=Math.min(offsetAt(Date.UTC(b.y,0,5),b.zone),offsetAt(Date.UTC(b.y,6,5),b.zone));
  const dst=Math.max(0,off-std);
  const local=b.noHour?wall:b.solar?utc+b.lon*4*MIN+eot(utc)*MIN:wall-dst*MIN;
  const js=jieList(b.y),k=js.findLastIndex?js.findLastIndex(j=>j.ms<=utc):js.reduce((a,j,i)=>j.ms<=utc?i:a,-1);
  const prev=js[k],next=js[k+1];
  const lichun=js.filter(j=>j.name==='立春'&&j.ms<=utc).pop();
  const by=new Date(lichun.ms+480*MIN).getUTCFullYear();
  const yi=mod(by-4,60),mStem=mod((yi%10)*2+2+prev.i,10),mBr=mod(prev.i+2,12);
  let mi=0;while(mi%10!==mStem||mi%12!==mBr)mi++;
  const L=new Date(local),h=L.getUTCHours(),dn=Math.floor(local/DAY);
  const late=!b.noHour&&h===23,di=mod(dn+17+(late&&b.zi==='23'?1:0),60);
  const hb=((h+1)>>1)%12,hs=mod((dn+17+(late?1:0))*2+hb,10);
  const p=[gz(yi),gz(mi),gz(di),b.noHour?null:GAN[hs]+ZHI[hb]];
  const fwd=(yi%2===0)===(b.sex==='男');
  const gap=Math.floor((fwd?next.ms-utc:utc-prev.ms)/MIN);
  const qy=Math.floor(gap/4320),qm=Math.floor(gap%4320/360),qd=Math.floor(gap%360/12);
  const s=new Date(wall);s.setUTCFullYear(s.getUTCFullYear()+qy);s.setUTCMonth(s.getUTCMonth()+qm);s.setUTCDate(s.getUTCDate()+qd);
  const sy=s.getUTCFullYear();
  const luck=Array.from({length:9},(_,i)=>({gz:gz(mi+(fwd?1:-1)*(i+1)),from:sy+i*10,age:sy+i*10-b.y}));
  return{p,by,utc,local,dst,late,prev,next,fwd,start:{y:qy,m:qm,d:qd,date:s},luck,day:p[2][0]};
}
const yearGz=y=>gz(y-4);
if(typeof module!=='undefined')module.exports={cast,jieList,gz,tenGod,offsetAt,eot,mod};
