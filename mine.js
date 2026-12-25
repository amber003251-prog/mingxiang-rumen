// 我的解读：用户自己粘贴的文字，只存在这台设备的浏览器里（bz-fp-my），不发送到任何地方。这里不能写入任何人的真实内容。
// 认得的写法：标题：… / 日期：2026-01-01 / 【节名】或 # 节名 / 置信度：高，说明 / 依据：… / - 条目。认不出的行原样显示。
window.MINE=(ctx)=>{
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';'),pad=n=>String(n).padStart(2,'0');
const today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const cn=d=>{const[y,m,x]=d.split('-').map(Number);return `${y}年${m}月${x}日`};
const line=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
function parse(raw){
 const L=raw.replace(/\r\n?/g,'\n').split('\n').filter(x=>!/^\s*```\w*\s*$/.test(x)),o={t:'',d:'',pre:[],secs:[]};let cur=null;
 const one=L.some(x=>/^\s*#\s+\S/.test(x)),H=one?/^\s*#\s+(.+?)\s*$/:/^\s*##\s+(.+?)\s*$/;
 for(const s of L){let m;
  if((m=s.match(/^\s*【(.+)】\s*$/))||(m=s.match(H))){cur={t:m[1].replace(/\*\*/g,''),c:'',b:[]};o.secs.push(cur);continue}
  if(!cur){
   if(!o.t&&(m=s.match(/^\s*标题\s*[：:]\s*(.+?)\s*$/))){o.t=m[1];continue}
   if(!o.d&&(m=s.match(/^\s*日期\s*[：:]\s*(\d{4})\D(\d{1,2})\D(\d{1,2})日?\s*$/))&&+m[2]<13&&+m[2]&&+m[3]<32&&+m[3]){o.d=`${m[1]}-${pad(m[2])}-${pad(m[3])}`;continue}
  }else if(!cur.c&&(m=s.match(/^\s*(?:[-·•]\s*)?\**置信度\**\s*[：:]\s*\**\s*(.+?)\s*$/))){cur.c=m[1].replace(/\*\*/g,'');continue}
  (cur?cur.b:o.pre).push(s)}
 return o}
function body(b){let h='',ul=false;const end=()=>{if(ul){h+='</ul>';ul=false}};
 for(const s of b){let m;if(!s.trim()){end();continue}
  if(m=s.match(/^\s*[-·•*]\s+(.+)$/)){if(!ul){h+='<ul>';ul=true}h+=`<li>${line(m[1])}</li>`;continue}
  end();
  if(m=s.match(/^\s*#{1,6}\s+(.+)$/))h+=`<h3>${line(m[1])}</h3>`;
  else if(/^\s*依据\s*[：:]/.test(s))h+=`<p class="k">${line(s.trim())}</p>`;
  else h+=`<p class="my-l">${line(s)}</p>`}
 end();return h}
const conf=c=>{const m=c.match(/^(很高|较高|中高|中等|中低|较低|很低|高|中|低)(?:\s*[，,。；;（(｜|]\s*|\s+|$)(.*)$/);return m?{k:m[1],x:m[2].replace(/[）)]$/,'')}:{k:'',x:c}};
let sel=null,add=false,draft='',msg='';
function mount(el,api){
 const list=()=>{const x=api.get('my');return Array.isArray(x)?x.filter(r=>r&&typeof r.raw==='string'&&/^\d{4}-\d\d-\d\d$/.test(r.d)):[]};
 // 存完再读一遍，存不进去要告诉用户
 const save=x=>{api.set('my',x);try{return localStorage.getItem('bz-fp-my')===JSON.stringify(x)}catch{return false}};
 const D=()=>{const A=list().sort((a,b)=>b.d.localeCompare(a.d)||b.id-a.id),r=A.find(x=>x.id===sel)||A[0],form=add||!A.length;let h='';
  if(r&&!form){const o=parse(r.raw);
   h+=`<h2>${esc(o.t||'我的解读')}</h2><p class="k">${cn(r.d)}</p>`;
   if(A.length>1)h+=`<div class="chips" aria-label="选哪一份">${A.map(x=>`<button data-id="${x.id}" aria-pressed="${x===r}">${cn(x.d)}${A.filter(y=>y.d===x.d).length>1?'（'+(A.filter(y=>y.d===x.d).reverse().indexOf(x)+1)+'）':''}</button>`).join('')}</div>`;
   if(o.pre.some(s=>s.trim()))h+=`<div class="${o.secs.length?'my-pre':'my-c my-raw'}">${body(o.pre)}</div>`;
   if(o.secs.length>1)h+='<div class="chips"><button data-act="all">全部展开</button></div>';
   h+=o.secs.map((s,i)=>{const c=s.c&&conf(s.c);return `<details class="my-c" ${i?'':'open'}><summary><span class="han">${esc(s.t)}</span>${c&&c.k?`<span class="my-k">置信度 ${esc(c.k)}</span>`:''}</summary>${c&&c.x?`<p class="k">${c.k?'':'置信度：'}${line(c.x)}</p>`:''}${body(s.b)}</details>`}).join('');
   h+=`<div class="chips" style="margin-top:22px"><button class="go" data-act="add">放一份新的</button><button data-act="raw">看原文</button><button data-act="del">删除这一份</button></div><textarea id="my-raw" rows="10" readonly aria-label="原文" hidden>${esc(r.raw)}</textarea><div id="my-del" class="mine" hidden><p><b>删掉${cn(r.d)}这一份？</b>删了就找不回来，除非您另外备份过。</p><div class="chips" style="margin:0"><button data-act="keep">不删</button><button data-act="sure" data-del="${r.id}">确定删除</button></div></div>`}
  if(form)h+=`<h2>${A.length?'放一份新的':'我的解读'}</h2><p>把整理好的解读整段复制，粘贴到下面，点保存，就会排成一张张卡片。${A.length?'原来的会按日期留着。':''}</p><label for="my-t">解读文字</label><textarea id="my-t" rows="9" placeholder="长按这里，选“粘贴”">${esc(draft)}</textarea><div class="chips" style="margin-top:12px"><button class="go" data-act="save">保存</button>${A.length?'<button data-act="cancel">取消</button>':''}</div>`;
  h+=`<p id="my-m" role="status">${esc(msg)}</p><div class="my-note"><b>只存在这台手机里</b><p>不会上传，别人打开这个网页看不到。如果您平时从桌面图标打开，就在那里粘贴。删掉桌面图标、清理浏览器或换手机，都可能会丢，请先备份。</p><button data-act="bk">去备份</button></div>`;
  msg='';el.innerHTML=`<div class="band"><div class="wrap my">${h}</div></div>`;api.gloss?.(el.querySelector('.my'))};
 const say=t=>{el.querySelector('#my-m').textContent=t};
 el.oninput=e=>{if(e.target.id==='my-t')draft=e.target.value};
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.act,q=i=>el.querySelector(i);
  if(b.dataset.id){sel=+b.dataset.id;D()}
  else if(a==='all'){const d=[...el.querySelectorAll('details.my-c')],on=d.some(x=>!x.open);d.forEach(x=>{x.open=on});b.textContent=on?'全部收起':'全部展开'}
  else if(a==='add'){add=true;D();q('#my-t').focus();scrollTo(0,0)}
  else if(a==='cancel'){add=false;D()}
  else if(a==='raw'){const t=q('#my-raw');t.hidden=!t.hidden;b.textContent=t.hidden?'看原文':'收起原文'}
  else if(a==='del'){q('#my-del').hidden=false;q('[data-act=keep]').focus()}
  else if(a==='keep')q('#my-del').hidden=true;
  else if(a==='sure'){const ok=save(list().filter(x=>x.id!==+b.dataset.del));sel=null;msg=ok?'已删除。':'这个浏览器不让保存，删除可能没有生效。';D()}
  else if(a==='bk')ctx.go('day-back');
  else if(a==='save'){const t=q('#my-t').value;
   if(!t.trim())return say('还没有内容。先把解读粘贴进来。');
   if(t.includes('命相入门备份：'))return say('这是整个工具的备份，不是解读。请到“每日”的“回头看”里恢复。');
   const L=list(),old=L.find(x=>x.raw.trim()===t.trim());if(old){sel=old.id;add=false;draft='';msg='这一份已经存过了。';return D()}
   const id=Math.max(Date.now(),...L.map(x=>x.id+1)),nx=[...L,{id,d:parse(t).d||today(),raw:t}];
   if(!save(nx)){api.set('my',L);return say('没有存进去，可能是无痕浏览，或存储空间满了。文字还在上面，请先别关。')}
   sel=id;add=false;draft='';msg='已保存在这台手机里。';D();scrollTo(0,0)}};
 D()}
return{title:'我的',views:[{id:'read',t:'我的解读',mount}]}};
