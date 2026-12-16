var $=s=>document.querySelector(s);
function load(){try{return JSON.parse(localStorage.dk)}catch(e){}}
let S=load()||{screens:[{name:'Screen 1',blocks:[]}],cur:0,theme:'ink'},sel=null,hist=[];
function save(){try{localStorage.dk=JSON.stringify(S)}catch(e){}}
const cur=()=>S.screens[S.cur];
let fut=[];
function snap(){fut=[];hist.push(JSON.stringify(S));if(hist.length>30)hist.shift()}
function undo(){if(!hist.length)return toast('Nothing to undo');fut.push(JSON.stringify(S));S=JSON.parse(hist.pop());sel=null;draw()}
function redo(){if(!fut.length)return toast('Nothing to redo');hist.push(JSON.stringify(S));S=JSON.parse(fut.pop());sel=null;draw()}
function tab(id){document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',p.id===id));document.querySelectorAll('.dock button').forEach(b=>b.classList.toggle('on',b.dataset.t===id))}
function applyBg(){$('#phone').style.background=cur().bg||''}
function draw(){
 const c=$('#canvas');c.innerHTML='';
 if(!cur().blocks.length)c.innerHTML='<div class="empty">Tap or drag a block here</div>';
 cur().blocks.forEach(b=>{const e=renderBlock(b);if(b.id===sel)e.classList.add('sel');c.appendChild(e)});
 $('#scrName').textContent=cur().name;applyBg();drawStyle();drawScreens();save();
}
function add(type,i){
 snap();const bl=cur().blocks,b={id:'b'+Date.now()+Math.floor(Math.random()*99),type:type,p:Object.assign({},BLOCKS[type].d)};
 bl.splice(i==null?bl.length:i,0,b);sel=b.id;draw();
}
let cat='basic';
function drawBlocks(){
 const p=$('#pBlocks');p.innerHTML='<div class="cats"><button data-c="basic">Basic</button><button data-c="links">Links</button></div><div class="chips"></div><p class="hint">Tap to add, or hold and drag onto the screen.</p>';p.querySelectorAll('.cats button').forEach(b=>{if(b.dataset.c===cat)b.className='on';b.onclick=()=>{cat=b.dataset.c;drawBlocks()}});const ch=p.querySelector('.chips');
 Object.keys(BLOCKS).filter(k=>(BLOCKS[k].c||'basic')===cat).forEach(k=>{const c=document.createElement('div');c.className='chip';c.textContent=BLOCKS[k].n;c.onpointerdown=e=>{e.preventDefault();dragStart(e,k)};c.oncontextmenu=e=>e.preventDefault();ch.appendChild(c)});
 const bc=document.createElement('div');bc.className='chip';bc.style.position='relative';bc.textContent='Background';
 const bi=document.createElement('input');bi.type='color';bi.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0';bi.onfocus=()=>{snap();bi.value=cur().bg||'#f6f6f3'};bi.oninput=()=>{cur().bg=bi.value;applyBg();save()};bc.appendChild(bi);if(cat==='basic')ch.appendChild(bc);
}
const inPhone=e=>{const r=$('#phone').getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
function indexAt(y){const k=[...$('#canvas').querySelectorAll('.blk')];for(let i=0;i<k.length;i++){const r=k[i].getBoundingClientRect();if(y<r.top+r.height/2)return i}return k.length}
function dragStart(ev,type){
 const sx=ev.clientX,sy=ev.clientY;let g=null;
 const mv=e=>{if(!g&&Math.hypot(e.clientX-sx,e.clientY-sy)>8){g=document.createElement('div');g.className='ghost';g.textContent=BLOCKS[type].n;document.body.appendChild(g)}
  if(g){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';$('#canvas').classList.toggle('over',inPhone(e))}};
 const up=e=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  $('#canvas').classList.remove('over');
  if(!g){add(type);return}
  g.remove();if(e.type==='pointerup'&&inPhone(e))add(type,indexAt(e.clientY))};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);
}
function drawStyle(){
 const p=$('#pStyle'),b=cur().blocks.find(x=>x.id===sel);
 if(!b){p.innerHTML='<p class="hint">Tap a block on the screen to edit it.</p>';return}
 p.innerHTML='<label>Text<textarea id="fT"></textarea></label>'+(b.p.url!==undefined?'<label>Link, number or email<input type="text" id="fU"></label>':'')+
 '<div class="row"><label>Text color<input type="color" id="fC"></label><label>Background<input type="color" id="fB"></label></div>'+
 '<div class="row"><label>Size<input type="range" id="fS" min="10" max="40"></label><label>Round<input type="range" id="fR" min="0" max="30"></label></div>'+
 '<div class="row acts"><button data-a="up">Up</button><button data-a="dn">Down</button><button data-a="dup">Copy</button><button data-a="del">Delete</button></div>';
 const m={fT:'text',fC:'color',fB:'bg',fS:'size',fR:'radius'};if(b.p.url!==undefined)m.fU='url';
 Object.keys(m).forEach(id=>{const f=$('#'+id),k=m[id];f.value=(k==='bg'&&b.p.bg==='transparent')?'#ffffff':b.p[k];
  f.oninput=()=>{b.p[k]=(k==='size'||k==='radius')?+f.value:f.value;const o=$('#canvas [data-id="'+b.id+'"]'),n=renderBlock(b);n.classList.add('sel');o.replaceWith(n);save()};
  f.onfocus=snap});
 p.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>act(x.dataset.a,b));
}
function act(a,b){
 const bl=cur().blocks,i=bl.indexOf(b);snap();
 if(a==='del'){bl.splice(i,1);sel=null}
 if(a==='dup'){const c={id:'b'+Date.now(),type:b.type,p:Object.assign({},b.p)};bl.splice(i+1,0,c);sel=c.id}
 if(a==='up'&&i>0){bl[i]=bl[i-1];bl[i-1]=b}
 if(a==='dn'&&i<bl.length-1){bl[i]=bl[i+1];bl[i+1]=b}
 draw();
}
function drawScreens(){
 const p=$('#pScreens');p.innerHTML='<div class="scr"></div>';
 S.screens.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.name;if(i===S.cur)b.className='on';b.onclick=()=>{S.cur=i;sel=null;draw()};p.firstChild.appendChild(b)});
 const a=document.createElement('button');a.textContent='+ Screen';a.onclick=()=>{snap();S.screens.push({name:'Screen '+(S.screens.length+1),blocks:[]});S.cur=S.screens.length-1;sel=null;draw()};p.firstChild.appendChild(a);
}
$('#canvas').onclick=e=>{const k=e.target.closest('.blk');sel=k?k.dataset.id:null;draw();if(k){tab('pStyle');document.body.classList.add('sh')}else document.body.classList.remove('sh')};
document.querySelectorAll('.dock button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
$('#btnMenu').onclick=()=>toggleMenu(true);$('#scrim').onclick=()=>toggleMenu(false);
$('#btnUndo').onclick=undo;
$('#btnRedo').onclick=redo;
$('#btnAdd').onclick=()=>{document.body.classList.add('sh')};
$('#btnX').onclick=()=>{document.body.classList.remove('sh')};
$('#btnDl').onclick=()=>toast('APK builder comes in the next update');
function blockDrag(){
 const c=$('#canvas');let el=null,tm=null,on=false,sx=0,sy=0,grab=0;
 c.addEventListener('touchstart',e=>{const k=e.target.closest('.blk');if(!k||e.touches.length>1)return;
  const t=e.touches[0];sx=t.clientX;sy=t.clientY;el=k;on=false;clearTimeout(tm);
  tm=setTimeout(()=>{if(!el)return;on=true;snap();grab=sy-el.getBoundingClientRect().top;el.classList.add('drag');if(navigator.vibrate)navigator.vibrate(15)},300)},{passive:true});
 c.addEventListener('touchmove',e=>{if(!el)return;const t=e.touches[0];
  if(!on){if(Math.hypot(t.clientX-sx,t.clientY-sy)>8){clearTimeout(tm);el=null}return}
  e.preventDefault();el.style.transform='none';
  const h=el.getBoundingClientRect().height,want=t.clientY-grab;
  let ref=null;for(const s of c.querySelectorAll('.blk')){if(s===el)continue;const q=s.getBoundingClientRect();if(want+h/2<q.top+q.height/2){ref=s;break}}
  c.insertBefore(el,ref);
  el.style.transform='translateY('+(want-el.getBoundingClientRect().top)+'px)'},{passive:false});
 const end=()=>{clearTimeout(tm);if(el&&on){const ids=[...c.querySelectorAll('.blk')].map(x=>x.dataset.id),bl=cur().blocks;cur().blocks=ids.map(id=>bl.find(b=>b.id===id));el.style.transform='';draw()}el=null;on=false};
 c.addEventListener('touchend',end);c.addEventListener('touchcancel',end);c.oncontextmenu=e=>e.preventDefault();
}
blockDrag();
document.body.dataset.theme=S.theme;applyPhone(S.phone);drawMenu();drawBlocks();draw();
