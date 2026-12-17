const ICONS={
'Home':'house door-open door-closed bed bed-double sofa armchair lamp lamp-desk bath shower-head refrigerator microwave washing-machine heater',
'Menus':'menu ellipsis ellipsis-vertical grip grip-vertical list list-ordered list-checks layout-grid layout-list layout-dashboard panel-left panel-right panel-top panel-bottom',
'Arrows':'arrow-up arrow-down arrow-left arrow-right arrow-up-right arrow-down-left chevron-up chevron-down chevron-left chevron-right chevrons-up chevrons-down refresh-cw rotate-ccw move',
'Actions':'plus minus x check pencil trash-2 copy scissors clipboard save download upload share-2 search filter',
'People':'user users user-plus user-minus user-check user-x circle-user contact baby accessibility smile frown meh hand thumbs-up',
'Messages':'mail mail-open send inbox message-circle message-square messages-square phone phone-call phone-off at-sign rss megaphone bell bell-off',
'Music':'play pause square skip-back skip-forward rewind fast-forward repeat shuffle volume-2 volume-x music mic headphones radio',
'Art & photos':'camera image images video film clapperboard aperture crop palette brush pen-tool eraser pipette wand-sparkles frame',
'Files':'file file-text file-plus file-check file-x files folder folder-open folder-plus archive paperclip book book-open bookmark newspaper',
'Shopping':'shopping-cart shopping-bag store package gift tag tags percent receipt credit-card wallet banknote coins piggy-bank truck',
'Travel':'map map-pin navigation compass globe plane car bus train-front bike ship rocket fuel luggage ticket',
'Buildings':'building building-2 hotel hospital school university church factory warehouse landmark castle tent fence construction library',
'Weather':'sun moon cloud cloud-rain cloud-snow cloud-lightning cloud-sun wind snowflake droplet umbrella thermometer rainbow sunrise sunset',
'Nature':'leaf flower flower-2 tree-pine tree-deciduous mountain waves flame sprout bug bird cat dog fish rabbit',
'Food':'coffee cup-soda wine beer pizza sandwich salad soup apple cherry carrot cake ice-cream-cone croissant utensils',
'Devices':'smartphone tablet laptop monitor tv watch keyboard mouse printer cpu hard-drive usb battery plug wifi',
'Security':'lock lock-open key shield shield-check shield-alert eye eye-off fingerprint scan qr-code log-in log-out ban triangle-alert',
'Health & sport':'heart heart-pulse activity pill syringe stethoscope bandage brain bone dumbbell trophy medal target timer cross',
'Time':'clock clock-3 clock-9 alarm-clock alarm-clock-check calendar calendar-days calendar-check calendar-plus calendar-x calendar-clock calendar-range hourglass history timer-reset',
'Settings':'settings settings-2 sliders-horizontal sliders-vertical wrench hammer power toggle-left toggle-right info circle-help circle-alert circle-check circle-x star'
};
function iconSvg(name,size){
 const key=name.split('-').map(w=>w[0].toUpperCase()+w.slice(1)).join('');
 if(!window.lucide||!lucide.icons[key])return '';
 const s=lucide.createElement(lucide.icons[key]);
 s.setAttribute('width',size);s.setAttribute('height',size);
 return s.outerHTML;
}
BLOCKS.icon={n:'Icon',c:'hidden',d:{text:'',color:'#26272b',bg:'transparent',size:48,radius:0}};
const oldRender=renderBlock;
renderBlock=function(b){
 const e=oldRender(b);
 if(b.type==='icon'){e.innerHTML=b.p.svg||'';e.style.textAlign='center'}
 return e;
};
const oldStyle=drawStyle;
drawStyle=function(){
 oldStyle();
 const p=$('#pStyle'),b=cur().blocks.find(x=>x.id===sel);
 if(!b)return;
 if(b.type==='icon')p.querySelector('#fT').parentNode.remove();
 [['up','arrow-up'],['dn','arrow-down'],['dup','copy'],['del','trash-2']].forEach(([a,n])=>{
  const x=p.querySelector('[data-a="'+a+'"]'),svg=iconSvg(n,18);
  if(!svg)return;
  x.setAttribute('aria-label',x.textContent);x.innerHTML=svg;
  x.style.display='flex';x.style.alignItems='center';x.style.justifyContent='center';
 });
};
const oldBlocks=drawBlocks;
drawBlocks=function(){
 oldBlocks();
 const p=$('#pBlocks'),on=cat==='icons',tabBtn=document.createElement('button');
 tabBtn.textContent='Icons';if(on)tabBtn.className='on';
 tabBtn.onclick=()=>{cat='icons';drawBlocks()};
 p.querySelector('.cats').appendChild(tabBtn);
 if(!on)return;
 document.body.classList.add('full');
 p.querySelector('.chips').remove();p.querySelector('.hint').remove();
 if(!window.lucide){p.insertAdjacentHTML('beforeend','<p class="hint">Icons could not load. Check your internet and reload.</p>');return}
 Object.entries(ICONS).forEach(([group,names])=>{
  const h=document.createElement('p'),g=document.createElement('div');
  h.className='hint';h.textContent=group;
  g.style.cssText='display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:14px';
  names.split(' ').forEach(n=>{
   const svg=iconSvg(n,24);if(!svg)return;
   const x=document.createElement('button');
   x.title=n;x.innerHTML=svg;
   x.style.cssText='height:48px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:12px;background:#ffffff0a';
   x.onclick=()=>{add('icon');cur().blocks.find(k=>k.id===sel).p.svg=iconSvg(n,'1em');draw();toast('Icon added')};
   g.appendChild(x)});
  p.append(h,g)});
};
BLOCKS.colorbox={n:'Add color',c:'hidden',d:{text:'',color:'#26272b',bg:'#e5f1fb',size:16,radius:12}};
const FLOATS=[['','In page'],['top','Top'],['bottom','Bottom'],['page','Full page']];
const floatRender=renderBlock;
renderBlock=function(b){
 const e=floatRender(b),p=b.p;
 if(b.type!=='colorbox')return e;
 if(!p.float){if(!p.h)e.style.height='80px';return e}
 Object.assign(e.style,{position:'absolute',left:'0',right:'0',margin:'0 auto',zIndex:'3'});
 if(p.float==='bottom')e.style.bottom='0';else e.style.top='var(--bar,0px)';
 if(p.float==='page'&&!p.h)e.style.bottom='0';
 else if(!p.h)e.style.height='60px';
 return e;
};
$('#phone').style.position='relative';
$('#phone').style.setProperty('--bar','30px');
const navBar=document.createElement('div');
navBar.style.cssText='order:2;flex:0 0 40px;display:flex;background:#000;color:#fff';
[['Back','<path d="M15 5L6 12l9 7z"/>'],['Home','<circle cx="12" cy="12" r="7"/>'],['Recent','<rect x="6" y="6" width="12" height="12" rx="2"/>']].forEach(([n,d])=>{
 const x=document.createElement('button');x.setAttribute('aria-label',n);x.style.flex='1';
 x.innerHTML='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:middle">'+d+'</svg>';
 x.onclick=()=>{if(n==='Recent')return;S.cur=n==='Home'?0:Math.max(0,S.cur-1);sel=null;draw()};
 navBar.appendChild(x)});
$('#phone').appendChild(navBar);
const navRender=renderBlock;
renderBlock=function(b){
 const e=navRender(b);
 if(e.style.position==='absolute'&&e.style.bottom)e.style.bottom='40px';
 return e;
};
function colorPopup(){
 let color='#e5f1fb',float='';
 const back=document.createElement('div');back.style.cssText='position:fixed;inset:0;z-index:45;background:#0008;display:flex;align-items:center;justify-content:center;padding:16px';
 const card=document.createElement('div');card.style.cssText='width:100%;max-width:360px;max-height:90%;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;color:#d9d8d4';
 card.innerHTML='<b>Add color</b><div class="cg" style="display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:12px 0"></div><label>Your own color<input type="color" value="'+color+'"></label><label>Float</label><div class="fl" style="display:flex;gap:6px;margin-bottom:10px"></div><div class="row"><label>Width px<input type="text" inputmode="numeric" placeholder="auto"></label><label>Height px<input type="text" inputmode="numeric" placeholder="auto"></label></div><div class="row acts"><button>Cancel</button><button>Set</button></div>';
 const grid=card.querySelector('.cg'),own=card.querySelector('input[type=color]'),fl=card.querySelector('.fl');
 const mark=()=>grid.querySelectorAll('button').forEach(x=>x.style.outline=x.dataset.c===color?'3px solid var(--acc)':'none');
 ['#ffffff','#f6f6f3','#fbf5e6','#f1e7d3','#fbeaea','#fdeadd','#fcf3c7','#e6f4ea','#e5f1fb','#eeeafa','#4b6a9b','#2f6b43','#a8703a','#b3453f','#4a4c55','#2b2c31','#121316','#000000'].forEach(c=>{
  const x=document.createElement('button');x.dataset.c=c;x.setAttribute('aria-label',c);
  x.style.cssText='height:38px;border-radius:10px;border:1px solid #ffffff33;background:'+c;
  x.onclick=()=>{color=c;own.value=c;mark()};grid.appendChild(x)});
 own.oninput=()=>{color=own.value;mark()};
 FLOATS.forEach(([v,n])=>{
  const x=document.createElement('button');x.textContent=n;
  const paint=()=>fl.querySelectorAll('button').forEach(k=>k.style.background=k.textContent===FLOATS.find(f=>f[0]===float)[1]?'var(--acc)':'none');
  x.style.cssText='flex:1;padding:8px 2px;font-size:12px;border:1px solid var(--line);border-radius:8px';
  x.onclick=()=>{float=v;paint()};fl.appendChild(x);if(v===float)x.style.background='var(--acc)'});
 const [w,h]=card.querySelectorAll('input[type=text]'),[no,ok]=card.querySelectorAll('.acts button');
 no.onclick=()=>back.remove();
 ok.onclick=()=>{
  add('colorbox');const p=cur().blocks.find(k=>k.id===sel).p,v=parseInt(color.slice(1),16);
  p.bg=color;p.float=float;
  p.color=(v>>16)*.3+(v>>8&255)*.59+(v&255)*.11>150?'#26272b':'#ffffff';
  if(parseInt(w.value)>0)p.w=parseInt(w.value);
  if(parseInt(h.value)>0)p.h=parseInt(h.value);
  back.remove();draw()};
 mark();back.appendChild(card);document.body.appendChild(back);
}
const colorBlocks=drawBlocks;
drawBlocks=function(){
 colorBlocks();
 if(cat!=='basic')return;
 const x=document.createElement('div');x.className='chip';x.textContent='Add color';x.onclick=colorPopup;
 $('#pBlocks .chips').appendChild(x);
};
const isDark=c=>{const v=parseInt((c||'#f6f6f3').slice(1),16);return (v>>16)*.3+(v>>8&255)*.59+(v&255)*.11<140};
function iconColors(e,b){
 const s=S.screens.find(x=>x.blocks.includes(b))||cur(),p=b.p;
 const c=p.own||p.color!=='#26272b'?p.color:isDark(s.bg)?'#ffffff':'#000000';
 e.style.color=c;e.style.background='transparent';
 const svg=e.querySelector('svg');
 if(svg)svg.setAttribute('fill',p.look==='solid'?c:p.look==='two'?(isDark(c)?'#ffffff':'#000000'):'none');
}
const tintRender=renderBlock;
renderBlock=function(b){const e=tintRender(b);if(b.type==='icon')iconColors(e,b);return e};
const tintBg=applyBg;
applyBg=function(){
 tintBg();
 cur().blocks.forEach(b=>{const e=$('#canvas [data-id="'+b.id+'"]');if(e&&b.type==='icon')iconColors(e,b)});
};
const tintStyle=drawStyle;
drawStyle=function(){
 tintStyle();
 const b=cur().blocks.find(x=>x.id===sel);
 if(!b||b.type!=='icon')return;
 $('#fC').closest('.row').remove();
 const box=document.createElement('div');
 box.innerHTML='<label>Icon color<input type="color"></label><div class="row acts" style="margin-bottom:8px"><button>Auto</button><button data-l="">Outline</button><button data-l="two">Two-tone</button><button data-l="solid">Solid</button></div>';
 const i=box.querySelector('input'),[auto,...looks]=box.querySelectorAll('button');
 const upd=()=>{const o=$('#canvas [data-id="'+b.id+'"]'),n=renderBlock(b);n.classList.add('sel');o.replaceWith(n);save()};
 i.value=b.p.own||b.p.color!=='#26272b'?b.p.color:isDark(cur().bg)?'#ffffff':'#000000';
 i.onfocus=snap;
 i.oninput=()=>{b.p.color=i.value;b.p.own=true;upd()};
 auto.onclick=()=>{snap();delete b.p.own;b.p.color='#26272b';draw()};
 looks.forEach(x=>{
  if((b.p.look||'')===x.dataset.l)x.style.background='var(--acc)';
  x.onclick=()=>{snap();b.p.look=x.dataset.l;draw()}});
 $('#pStyle').prepend(box);
};
const moveRender=renderBlock;
renderBlock=function(b){
 const e=moveRender(b);
 if(b.type==='icon'&&!b.p.w)e.style.alignSelf='center';
 if(b.p.x)e.style.translate=b.p.x+'px 0';
 return e;
};
(()=>{
 const c=$('#canvas');let m=null;
 c.style.overflowX='hidden';
 c.addEventListener('touchstart',e=>{
  const el=e.target.closest('.blk'),b=el&&cur().blocks.find(k=>k.id===el.dataset.id);
  if(!b){m=null;return}
  const r=el.getBoundingClientRect(),q=c.getBoundingClientRect(),x=b.p.x||0;
  m={el,b,x,sx:e.touches[0].clientX,min:x-(r.left-q.left),max:x+(q.right-r.right)};
 },{passive:true});
 c.addEventListener('touchmove',e=>{
  if(!m||!m.el.classList.contains('drag'))return;
  const x=Math.round(Math.max(m.min,Math.min(m.max,m.x+e.touches[0].clientX-m.sx)));
  m.b.p.x=x;m.el.style.translate=x+'px 0';
 },{passive:true});
})();
const dropRender=renderBlock;
renderBlock=function(b){
 const e=dropRender(b);
 if(b.p.y&&!b.p.float)e.style.marginTop=b.p.y+'px';
 return e;
};
(()=>{
 const c=$('#canvas');let d=null;
 const find=id=>c.querySelector('[data-id="'+id+'"]');
 c.addEventListener('touchstart',e=>{
  const el=e.target.closest('.blk');
  d=el?{id:el.dataset.id,grab:e.touches[0].clientY-el.getBoundingClientRect().top,y:0,moved:false}:null;
 },{passive:true});
 c.addEventListener('touchmove',e=>{
  if(!d||!find(d.id)?.classList.contains('drag'))return;
  d.y=e.touches[0].clientY;d.moved=true;
 },{passive:true});
 c.addEventListener('touchend',()=>{
  if(!d||!d.moved)return;
  const b=cur().blocks.find(k=>k.id===d.id),el=find(d.id);
  if(b&&el&&!b.p.float){
   const top=el.getBoundingClientRect().top-(b.p.y||0);
   b.p.y=Math.max(0,Math.round(d.y-d.grab-top));
   draw();
  }
  d=null;
 });
})();
BLOCKS.navi={n:'Navigator',c:'hidden',d:{text:'',color:'#26272b',bg:'#ffffff',size:26,radius:0,float:'bottom',h:60,items:['house','search','user']}};
const naviRender=renderBlock;
renderBlock=function(b){
 const e=naviRender(b),p=b.p;
 if(b.type!=='navi')return e;
 e.textContent='';
 Object.assign(e.style,{display:'flex',alignItems:'center',justifyContent:'space-around',padding:'0',color:p.color==='#26272b'&&isDark(p.bg)?'#ffffff':p.color});
 if(p.float)Object.assign(e.style,{position:'absolute',left:'0',right:'0',bottom:'40px',zIndex:'3',translate:'none'});
 p.items.forEach(n=>{const s=document.createElement('span');s.innerHTML=iconSvg(n,'1em');e.appendChild(s)});
 return e;
};
const naviStyle=drawStyle;
drawStyle=function(){
 naviStyle();
 const b=cur().blocks.find(x=>x.id===sel);
 if(!b||b.type!=='navi')return;
 $('#fT').parentNode.remove();
 const box=document.createElement('div');
 box.innerHTML='<label>Navigator icons</label><div class="row" style="margin-bottom:8px"></div><div class="row acts" style="margin-bottom:8px"><button>Add icon</button><button>Remove icon</button></div>';
 const row=box.querySelector('.row'),[more,less]=box.querySelectorAll('button');
 const set=list=>{snap();b.p.items=list;draw()};
 b.p.items.forEach((name,i)=>{
  const s=document.createElement('select');s.style.cssText='flex:1;min-width:0;padding:8px 2px;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:8px';
  Object.values(ICONS).join(' ').split(' ').forEach(n=>s.add(new Option(n,n)));
  s.value=name;s.onchange=()=>set(b.p.items.map((v,k)=>k===i?s.value:v));row.appendChild(s)});
 more.onclick=()=>{if(b.p.items.length<5)set(b.p.items.concat('heart'))};
 less.onclick=()=>{if(b.p.items.length>3)set(b.p.items.slice(0,-1))};
 $('#pStyle').prepend(box);
};
const naviBlocks=drawBlocks;
drawBlocks=function(){
 naviBlocks();
 if(cat!=='basic')return;
 const x=document.createElement('div');x.className='chip';x.textContent='Navigator';x.onclick=()=>add('navi');
 $('#pBlocks .chips').appendChild(x);
};
$('#canvas').style.position='relative';
const freeRender=renderBlock;
renderBlock=function(b){
 const e=freeRender(b),p=b.p;
 if(b.type!=='icon')return e;
 if(p.fx===undefined){
  const n=cur().blocks.filter(k=>k.type==='icon'&&k.p.fx!==undefined).length;
  p.fx=5+(n%4)*24;p.fy=14+Math.floor(n/4)*70;
 }
 Object.assign(e.style,{position:'absolute',left:p.fx+'%',top:p.fy+'px',margin:'0',padding:'2px',translate:'none',touchAction:'none',zIndex:'2',lineHeight:'0'});
 let s=null,moved=false;
 e.addEventListener('touchstart',v=>v.stopPropagation(),{passive:true});
 e.onpointerdown=v=>{e.setPointerCapture(v.pointerId);moved=false;s={x:v.clientX,y:v.clientY,l:e.offsetLeft,t:e.offsetTop}};
 e.onpointermove=v=>{
  if(!s)return;
  const dx=v.clientX-s.x,dy=v.clientY-s.y,c=$('#canvas');
  if(!moved){if(Math.hypot(dx,dy)<6)return;moved=true;snap()}
  const l=Math.max(0,Math.min(c.clientWidth-e.offsetWidth,s.l+dx));
  p.fx=+(l/c.clientWidth*100).toFixed(2);p.fy=Math.max(0,Math.round(s.t+dy));
  e.style.left=p.fx+'%';e.style.top=p.fy+'px';
 };
 e.onpointerup=e.onpointercancel=()=>{s=null;if(moved)save()};
 e.onclick=v=>{if(moved)v.stopPropagation()};
 return e;
};
function freeDrag(e,p){
 let s=null,moved=false;
 e.addEventListener('touchstart',v=>v.stopPropagation(),{passive:true});
 e.onpointerdown=v=>{e.setPointerCapture(v.pointerId);moved=false;s={x:v.clientX,y:v.clientY,l:e.offsetLeft,t:e.offsetTop}};
 e.onpointermove=v=>{
  if(!s)return;
  const dx=v.clientX-s.x,dy=v.clientY-s.y,c=$('#canvas');
  if(!moved){if(Math.hypot(dx,dy)<6)return;moved=true;snap()}
  const l=Math.max(0,Math.min(c.clientWidth-e.offsetWidth,s.l+dx));
  p.fx=+(l/c.clientWidth*100).toFixed(2);p.fy=Math.max(0,Math.round(s.t+dy));
  e.style.left=p.fx+'%';e.style.top=p.fy+'px';
 };
 e.onpointerup=e.onpointercancel=()=>{s=null;if(moved)save()};
 e.onclick=v=>{if(moved)v.stopPropagation()};
}
const allRender=renderBlock;
renderBlock=function(b){
 const e=allRender(b),p=b.p;
 if(p.float){
  e.style.zIndex=b.type==='navi'?'3':'1';
  if(p.float==='bottom')e.style.bottom='0';else e.style.top='0';
  if(p.float==='page'&&!p.h)e.style.bottom='0';
  return e;
 }
 e.style.zIndex=b.type==='colorbox'?'1':'2';
 if(b.type==='icon'||p.fx===undefined)return e;
 Object.assign(e.style,{position:'absolute',left:p.fx+'%',top:p.fy+'px',margin:'0',translate:'none',touchAction:'none',width:p.w?p.w+'px':'60%'});
 freeDrag(e,p);
 return e;
};
const allDraw=draw;
draw=function(){
 allDraw();
 const list=cur().blocks.filter(b=>!b.p.float),find=b=>$('#canvas [data-id="'+b.id+'"]');
 let y=14;
 list.filter(b=>b.p.fx!==undefined).forEach(b=>{const e=find(b);y=Math.max(y,e.offsetTop+e.offsetHeight+10)});
 list.filter(b=>b.p.fx===undefined&&b.type!=='icon').forEach(b=>{
  b.p.fx=5;b.p.fy=y;
  const old=find(b),n=renderBlock(b);if(b.id===sel)n.classList.add('sel');
  old.replaceWith(n);y+=n.offsetHeight+10;
 });
 save();
};
const barColor=k=>k==='bar'?S.bar||'#4b6a9b':S.nav||'#000000';
const sysBg=applyBg;
applyBg=function(){
 sysBg();
 navBar.style.background=barColor('nav');
 navBar.style.color=isDark(barColor('nav'))?'#ffffff':'#000000';
};
function barPicker(k,title){
 const full=document.createElement('div');full.style.cssText='position:fixed;inset:0;z-index:45;overflow:auto;background:var(--card);color:#d9d8d4;padding:16px';
 full.innerHTML='<div style="display:flex;align-items:center"><b style="flex:1">'+title+'</b><button style="width:40px;height:40px">&#10005;</button></div><label style="margin-top:12px">Your own color<input type="color"></label><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px"></div>';
 const set=v=>{snap();S[k]=v;draw();full.remove()};
 full.querySelector('button').onclick=()=>full.remove();
 const own=full.querySelector('input');own.value=barColor(k);own.onchange=()=>set(own.value);
 ['#ffffff','#f6f6f3','#fbf5e6','#fbeaea','#fdeadd','#e6f4ea','#e5f1fb','#eeeafa','#4b6a9b','#1f6f8b','#2f6b43','#a8703a','#b3453f','#6b4b9a','#4a4c55','#2b2c31','#17181c','#000000'].forEach(v=>{
  const x=document.createElement('button');x.setAttribute('aria-label',v);
  x.style.cssText='height:70px;border-radius:14px;border:1px solid #ffffff33;background:'+v;
  x.onclick=()=>set(v);full.lastChild.appendChild(x)});
 document.body.appendChild(full);
}
const sysBlocks=drawBlocks;
drawBlocks=function(){
 sysBlocks();
 if(cat!=='android')return;
 [['nav','Navigation bar color'],['bar','Status bar color']].forEach(([k,title])=>{
  const x=document.createElement('button');x.className='sizebtn';x.textContent=title;
  x.onclick=()=>barPicker(k,title);
  $('#pBlocks .cats').after(x)});
};
const sameHtml=window.appHtml;
appHtml=function(){
 return sameHtml().replace('width=device-width,initial-scale=1','width='+$('#canvas').clientWidth).replace('</style>','.page{position:relative}.blk{flex-shrink:0}</style>');
};
function styleStep(){
 const item=(n,v)=>'<item name="android:'+n+'">'+v+'</item>';
 const items=item('statusBarColor',barColor('bar'))+item('navigationBarColor',barColor('nav'))+item('windowLightStatusBar',!isDark(barColor('bar')))+item('windowLightNavigationBar',!isDark(barColor('nav')))+item('windowOptOutEdgeToEdgeEnforcement',true);
 return "      - run: |\n          sed -i 's|\\(name=\"AppTheme.NoActionBar\"[^>]*>\\)|\\1"+items+"|' android/app/src/main/res/values/styles.xml";
}
const cv=$('#canvas');
const syncLock=()=>cv.querySelectorAll('[data-lock]').forEach(e=>e.style.translate='0 '+cv.scrollTop+'px');
cv.addEventListener('scroll',syncLock,{passive:true});
function holdCard(b){
 const back=document.createElement('div');back.style.cssText='position:fixed;inset:0;z-index:45;background:#0006;display:flex;align-items:center;justify-content:center';
 const card=document.createElement('div');card.style.cssText='width:230px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:6px 14px;color:#d9d8d4';
 [['nodrag','Stop drag'],['lock','Lock in scroll'],['stay','Stay in other pages']].forEach(([k,name])=>{
  const x=document.createElement('button');x.style.cssText='display:flex;align-items:center;justify-content:space-between;width:100%;padding:12px 0';
  x.innerHTML='<span>'+name+'</span><i style="width:42px;height:24px;border-radius:12px;padding:3px;display:block"><i style="display:block;width:18px;height:18px;border-radius:50%;background:#fff;transition:margin .2s"></i></i>';
  const pill=x.lastChild,dot=pill.firstChild;
  const paint=()=>{pill.style.background=b.p[k]?'var(--acc)':'#ffffff30';dot.style.marginLeft=b.p[k]?'18px':'0'};
  x.onclick=()=>{
   snap();b.p[k]=!b.p[k];
   const e=cv.querySelector('[data-id="'+b.id+'"]');
   if(k==='lock'&&!b.p.float&&b.p.fy!==undefined&&e){
    b.p.fy=b.p.lock?Math.max(0,Math.min(cv.clientHeight-e.offsetHeight,b.p.fy-cv.scrollTop)):b.p.fy+cv.scrollTop;
   }
   const top=cv.scrollTop;draw();cv.scrollTop=top;syncLock();paint();
  };
  paint();card.appendChild(x)});
 back.onpointerdown=v=>{if(v.target===back)back.remove()};
 back.appendChild(card);document.body.appendChild(back);
}
const holdRender=renderBlock;
renderBlock=function(b){
 const e=holdRender(b),p=b.p;
 let timer,held=false,x=0,y=0;
 const stop=()=>clearTimeout(timer);
 e.addEventListener('touchstart',v=>v.stopPropagation(),{passive:true});
 e.addEventListener('pointerdown',v=>{held=false;x=v.clientX;y=v.clientY;stop();timer=setTimeout(()=>{held=true;if(navigator.vibrate)navigator.vibrate(15);holdCard(b)},500)});
 e.addEventListener('pointermove',v=>{if(Math.hypot(v.clientX-x,v.clientY-y)>6)stop()});
 e.addEventListener('pointerup',stop);e.addEventListener('pointercancel',stop);
 e.addEventListener('click',v=>{if(held)v.stopPropagation()});
 e.oncontextmenu=v=>v.preventDefault();
 if(p.nodrag){e.onpointerdown=e.onpointermove=e.onpointerup=e.onpointercancel=null;e.style.touchAction='auto'}
 if(p.lock&&!p.float){e.setAttribute('data-lock','');e.style.zIndex='3'}
 return e;
};
const holdDraw=draw;
draw=function(){holdDraw();syncLock()};
if(window.appHtml){
 const lockHtml=appHtml;
 appHtml=function(){
  return lockHtml().replace(/translate: ?0(px)? [\d.]+px;?/g,'').replace('</body>','<script>document.querySelectorAll(".page").forEach(function(p){p.onscroll=function(){p.querySelectorAll("[data-lock]").forEach(function(e){e.style.translate="0 "+p.scrollTop+"px"})}})</script></body>');
 };
}
drawBlocks();draw();