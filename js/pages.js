function openPage(c,host){
 var looks={Soft:['#ffffff','#26272b',22],Sharp:['#ffffff','#26272b',0],Dark:['#1e1f23','#e9e8e4',22],Cream:['#fbf5e6','#26272b',22],Blue:['#e5f1fb','#17304a',22]};
 var l=looks[c.look],k=c.kind,r=l[2]+'px',n=c.size+'px';
 var w=document.createElement('div'),s=document.createElement('div'),x=document.createElement('button'),h=document.createElement('h3'),t=document.createElement('div');
 w.style.cssText='position:absolute;inset:0;z-index:20;overflow:hidden;background:#0006';
 s.style.cssText='position:absolute;overflow:auto;padding:18px;box-sizing:border-box;max-width:100%;max-height:100%;background:'+l[0]+';color:'+l[1];
 var pos={full:{inset:'0'},left:{left:'0',top:'0',bottom:'0',width:n,borderRadius:'0 '+r+' '+r+' 0'},right:{right:'0',top:'0',bottom:'0',width:n,borderRadius:r+' 0 0 '+r},top:{top:'0',left:'0',right:'0',height:n,borderRadius:'0 0 '+r+' '+r},bottom:{bottom:'0',left:'0',right:'0',height:n,borderRadius:r+' '+r+' 0 0'},center:{left:'7%',right:'7%',top:'0',bottom:'0',margin:'auto 0',height:n,borderRadius:r}};
 Object.assign(s.style,pos[k]);
 x.textContent='\u2715';x.style.cssText='float:right;border:0;background:none;color:inherit;font-size:18px;padding:6px';
 h.textContent=c.title;t.textContent=c.text;t.style.whiteSpace='pre-wrap';
 x.onclick=function(){w.remove()};w.onclick=function(e){e.stopPropagation();if(e.target===w)w.remove()};
 s.append(x,h,t);w.appendChild(s);host.appendChild(w);
 var from={left:'translateX(-100%)',right:'translateX(100%)',top:'translateY(-100%)',bottom:'translateY(100%)',full:'translateY(100%)',center:'translateY(60px)'};
 var a=c.anim==='Fade'?{opacity:0}:c.anim==='Zoom'?{opacity:0,transform:'scale(.6)'}:{transform:from[k]};
 s.animate([a,{opacity:1,transform:'none'}],{duration:c.ms,easing:c.anim==='Bounce'?'cubic-bezier(.34,1.56,.64,1)':'ease-out'});
}
const LOOKS=['Soft','Sharp','Dark','Cream','Blue'],ANIMS=['Slide','Fade','Zoom','Bounce','None'];
const PAGES=[];
[['full','Full screen'],['left','Left side menu'],['right','Right side sheet'],['top','Pull from top'],['bottom','Pull from bottom'],['center','Center popup']].forEach(([kind,name])=>{
 const list=kind==='full'?ANIMS:kind==='left'||kind==='right'?[180,220,260,300]:[160,260,360,460];
 list.forEach(v=>LOOKS.forEach(look=>PAGES.push({group:name,kind,look,size:kind==='full'?0:v,anim:kind==='full'?v:'Slide',ms:300,title:name,text:'Write your page here'})));
});
function popBox(css){
 const d=document.createElement('div');d.style.cssText='position:fixed;z-index:46;overflow:auto;background:var(--card);color:#d9d8d4;padding:16px;'+css;
 document.body.appendChild(d);return d;
}
function setPage(b,c){snap();b.p.page=Object.assign({},c);delete b.p.page.group;draw();toast('Page added')}
function editPage(b,c,done){
 const v=Object.assign({},c);
 const d=popBox('left:16px;right:16px;top:8%;max-height:84%;border:1px solid var(--line);border-radius:20px;z-index:47');
 d.innerHTML='<b>Edit page</b><label style="margin-top:10px">Title<input type="text" data-k="title"></label><label>Text<textarea data-k="text"></textarea></label><label>Animation<select data-k="anim" style="width:100%;padding:8px;background:var(--bg);color:var(--ink)">'+ANIMS.map(a=>'<option>'+a+'</option>').join('')+'</select></label>'+(v.kind==='full'?'':'<label>Size px<input type="text" inputmode="numeric" data-k="size"></label>')+'<label>Opening time (ms, 1000 = 1 second)<input type="text" inputmode="numeric" data-k="ms"></label><div class="row acts"><button>Cancel</button><button>Preview</button><button>Set</button></div>';
 d.querySelectorAll('[data-k]').forEach(f=>{const k=f.dataset.k;f.value=v[k];f.oninput=()=>{v[k]=k==='size'||k==='ms'?Math.max(0,parseInt(f.value)||0):f.value}});
 const [no,see,ok]=d.querySelectorAll('.acts button');
 no.onclick=()=>d.remove();
 see.onclick=()=>{openPage(v,document.body);const w=document.body.lastChild;w.style.position='fixed';w.style.zIndex='48'};
 ok.onclick=()=>{d.remove();done();setPage(b,v)};
}
function pagePicker(b){
 const d=popBox('inset:0;z-index:45');
 d.innerHTML='<div style="display:flex;align-items:center"><b style="flex:1">Add page</b><button style="width:40px;height:40px">&#10005;</button></div>';
 d.querySelector('button').onclick=()=>d.remove();
 let group='';
 PAGES.forEach(c=>{
  if(c.group!==group){group=c.group;const h=document.createElement('p');h.className='hint';h.textContent=group;d.appendChild(h)}
  const row=document.createElement('div');row.style.cssText='display:flex;gap:8px;margin-bottom:8px';
  row.innerHTML='<button style="flex:1;text-align:left;padding:12px;border:1px solid var(--line);border-radius:14px">'+c.look+' · '+(c.size?c.size+'px':c.anim)+'</button><button style="padding:0 14px;border:1px solid var(--line);border-radius:14px">Edit</button>';
  row.firstChild.onclick=()=>{d.remove();setPage(b,c)};
  row.lastChild.onclick=()=>editPage(b,c,()=>d.remove());
  d.appendChild(row)});
}
const pageHold=holdCard;
holdCard=function(b){
 pageHold(b);
 const back=document.body.lastChild,card=back.firstChild;
 const btn=(name,fn)=>{const x=document.createElement('button');x.className='sizebtn';x.textContent=name;x.onclick=()=>{back.remove();fn()};card.appendChild(x)};
 btn('Add page',()=>pagePicker(b));
 if(b.p.page){
  btn('Open page',()=>openPage(b.p.page,$('#phone')));
  btn('Edit page',()=>editPage(b,b.p.page,()=>{}));
  btn('Remove page',()=>{snap();delete b.p.page;draw()});
 }
};
const phonePages=()=>[...$('#phone').children].filter(x=>x.id!=='nbar'&&x!==cv&&x!==navBar&&!x.dataset.ph);
const goBack=()=>{const o=phonePages().pop();if(o)o.remove();return !!o};
const headBtn=(text,label)=>{const x=document.createElement('button');x.className='sb';x.textContent=text;x.setAttribute('aria-label',label);return x};
const backBtn=headBtn('\u2190','Back'),pvBtn=headBtn('Preview','Preview');
$('#btnMenu').after(backBtn,pvBtn);
backBtn.style.display='none';backBtn.onclick=goBack;
new MutationObserver(()=>{backBtn.style.display=phonePages().length?'':'none'}).observe($('#phone'),{childList:true});
const oldNavBack=navBar.firstChild.onclick;
navBar.firstChild.onclick=()=>{if(!goBack())oldNavBack()};
pvBtn.onclick=()=>{
 const on=document.body.classList.toggle('pv');
 pvBtn.textContent=on?'Edit':'Preview';
 ['#btnAdd','#btnUndo','#btnRedo'].forEach(s=>$(s).style.visibility=on?'hidden':'');
 document.body.classList.remove('sh');sel=null;
 phonePages().forEach(x=>x.remove());draw();
};
const oldSetPage=setPage;
setPage=function(b,c){const keep=b.p.page&&b.p.page.blocks;oldSetPage(b,c);if(keep&&!b.p.page.blocks)b.p.page.blocks=keep;document.body.classList.remove('sh');openPage(b.p.page,$('#phone'))};
const pvRender=renderBlock;
renderBlock=function(b){
 const e=pvRender(b);
 if(b.p.page)e.setAttribute('data-page','1');
 if(!document.body.classList.contains('pv'))return e;
 const n=e.cloneNode(true);n.style.touchAction='auto';
 n.addEventListener('touchstart',v=>v.stopPropagation(),{passive:true});
 n.onclick=v=>{
  v.stopPropagation();
  const u=(b.p.url||'').trim();
  if(b.p.page)openPage(b.p.page,$('#phone'));
  else if(u&&u!=='https://')window.open(b.type==='call'?'tel:'+u:b.type==='email'?'mailto:'+u:b.type==='whatsapp'?'https://wa.me/'+u.replace(/\D/g,''):/^https?:/.test(u)?u:'https://'+u,'_blank');
 };
 return n;
};
$('.dock [data-t="pScreens"]').textContent='Pages';
let pgId=null,pgTop=null;
const allB=(l=S.screens.flatMap(s=>s.blocks))=>l.flatMap(b=>[b].concat(b.p.page&&b.p.page.blocks?allB(b.p.page.blocks):[]));
const pageData=()=>{const b=allB().find(x=>x.id===pgId);return b&&b.p.page};
cur=function(){const d=pgId&&pageData();if(!d)return S.screens[S.cur];if(!d.blocks)d.blocks=[];return{get blocks(){return d.blocks},set blocks(v){d.blocks=v},get name(){return d.title},get bg(){return S.screens[S.cur].bg},set bg(v){d.bg=v}}};
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'[data-pg]>*{pointer-events:auto}.blk-s{padding:12px 14px;word-break:break-word;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}'}));
function pgSync(){
 const ph=$('#phone'),ps=phonePages(),top=ps[ps.length-1]||null;
 if(top===pgTop)return;
 const b=top&&top._c&&allB().find(x=>x.p.page===top._c);
 if(top&&!b)return;
 pgTop=top;
 if(top){
  if(cv.parentNode===ph){const g=cv.cloneNode(true);g.removeAttribute('id');g.dataset.ph='1';g.style.pointerEvents='none';g.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));ph.insertBefore(g,cv)}
  if(cv._h===undefined)cv._h=cv.style.cssText;
  const s=top.firstChild;s.appendChild(cv);
  const t=[...s.children].filter(x=>x!==cv).reduce((m,k)=>Math.max(m,k.offsetTop+k.offsetHeight),0)+8;
  Object.assign(cv.style,{position:'absolute',left:'0',right:'0',top:t+'px',bottom:'0',flex:'none',pointerEvents:'none'});
  cv.dataset.pg='1';pgId=b.id;
  if(!s._d){s._d=1;s.addEventListener('click',e=>{if(!e.target.closest('.blk')&&sel){sel=null;draw();document.body.classList.remove('sh')}})}
 }else{
  const g=ph.querySelector('[data-ph]');
  ph.insertBefore(cv,g||navBar);if(g)g.remove();
  cv.style.cssText=cv._h;delete cv.dataset.pg;pgId=null;
 }
 sel=null;draw();
}
new MutationObserver(pgSync).observe($('#phone'),{childList:true});
const pgDraw=draw;
draw=function(){
 if(pgId&&!pageData()){phonePages().forEach(x=>x.remove());pgSync();return}
 pgDraw();
 const d=pgId&&pageData();
 if(d&&d.bg&&pgTop)pgTop.firstChild.style.background=d.bg;
 const here=cur().blocks.map(b=>b.id);
 allB().filter(b=>b.p.stay&&!here.includes(b.id)).forEach(b=>{const e=renderBlock(b);e.classList.remove('blk','sel');e.classList.add('blk-s');cv.appendChild(e)});
};
const oldScreens=drawScreens;
drawScreens=function(){
 oldScreens();
 $('#pScreens').querySelectorAll('button').forEach(x=>x.textContent=x.textContent.replace('Screen','Page'));
};
const pageRender=renderBlock;
renderBlock=function(b){const e=pageRender(b);if(b.p.page)e.setAttribute('data-page',JSON.stringify(b.p.page));return e};
if(window.appHtml){
 const pageHtml=appHtml;
 appHtml=function(){
  const js='<script>'+openPage.toString()+';document.addEventListener("click",function(e){var b=e.target.closest("[data-page]");if(b)openPage(JSON.parse(b.getAttribute("data-page")),document.body)})</'+'script></body>';
  return pageHtml().replace('</body>',()=>js);
 };
}
openPage=function openPage(c,host){
 var looks={Soft:['#ffffff','#26272b',22],Sharp:['#ffffff','#26272b',0],Dark:['#1e1f23','#e9e8e4',22],Cream:['#fbf5e6','#26272b',22],Blue:['#e5f1fb','#17304a',22]};
 var l=looks[c.look]||looks.Soft,k=c.kind,r=l[2]+'px',n=c.size+'px',t=c.tpl||'Text';
 function el(tag,css,text,to){var e=document.createElement(tag);e.style.cssText=css||'';if(text!==undefined)e.textContent=text;(to||s).appendChild(e);return e}
 var w=el('div','position:absolute;'+(host.id==='phone'?'top:30px;bottom:40px;left:0;right:0':'inset:0')+';z-index:20;overflow:hidden;background:#0006','',host),s=el('div','position:absolute;overflow:auto;padding:18px;box-sizing:border-box;max-width:100%;max-height:100%;background:'+l[0]+';color:'+l[1],'',w);
 var pos={full:{inset:'0'},left:{left:'0',top:'0',bottom:'0',width:n,borderRadius:'0 '+r+' '+r+' 0'},right:{right:'0',top:'0',bottom:'0',width:n,borderRadius:r+' 0 0 '+r},top:{top:'0',left:'0',right:'0',height:n,borderRadius:'0 0 '+r+' '+r},bottom:{bottom:'0',left:'0',right:'0',height:n,borderRadius:r+' '+r+' 0 0'},center:{left:'7%',right:'7%',top:'0',bottom:'0',margin:'auto 0',height:n,borderRadius:r}};
 Object.assign(s.style,pos[k]);
 el('button','float:right;border:0;background:none;color:inherit;font-size:18px','\u2715').onclick=function(){w.remove()};
 w.onclick=function(e){e.stopPropagation();if(e.target===w)w.remove()};
 w._c=c;el('h3','margin:4px 0 16px',c.title);
 var a=String(c.text).split('\n'),soft='background:#8882;border-radius:'+r+';',btn='display:block;width:100%;padding:13px;margin-top:10px;border:0;color:#fff;background:#4b6a9b;border-radius:'+r,row='display:flex;justify-content:space-between;align-items:center;padding:14px 2px;border-bottom:1px solid #8884',field='display:block;width:100%;box-sizing:border-box;padding:12px;margin-bottom:10px;border:1px solid #8886;color:inherit;background:none;border-radius:'+r;
 function grid(cols){return el('div','display:grid;gap:8px;grid-template-columns:repeat('+cols+',1fr)','')}
 function input(v,to){var i=el('input',field,undefined,to);i.placeholder=v;return i}
 function each(f){a.forEach(f)}
 if(t==='Menu')each(function(v){var d=el('div',row,v);el('b','','\u203a',d)});
 else if(t==='Login'){each(function(v,i){if(i<a.length-1)input(v)});el('button',btn,a[a.length-1])}
 else if(t==='Profile'){el('div','width:84px;height:84px;border-radius:50%;margin:0 auto 10px;background:#4b6a9b','');el('h2','text-align:center;margin:0 0 14px',a[0]);each(function(v,i){if(i)el('div',row,v)})}
 else if(t==='Settings')each(function(v){var d=el('div',row,v),p=el('i','width:40px;height:22px;border-radius:11px;background:#8886;position:relative','',d),o=el('i','position:absolute;top:2px;left:2px;width:18px;height:18px;border-radius:50%;background:#fff','',p),on=false;d.onclick=function(){on=!on;p.style.background=on?'#4b6a9b':'#8886';o.style.left=on?'20px':'2px'}});
 else if(t==='Gallery'){var g=grid(3);each(function(v){el('div',soft+'aspect-ratio:1;display:flex;align-items:end;padding:6px;font-size:11px',v,g)})}
 else if(t==='Share'){var g2=grid(4);each(function(v){var d=el('div','text-align:center;font-size:11px','',g2);el('div','width:48px;height:48px;border-radius:50%;margin:0 auto 4px;background:#4b6a9b;color:#fff;line-height:48px;font-size:18px',v.charAt(0),d);el('span','',v,d)})}
 else if(t==='Player'){el('div',soft+'height:180px;font-size:60px;text-align:center;line-height:180px','\u266b');el('h2','text-align:center;margin:12px 0',a[0]);el('div','height:4px;background:#4b6a9b;width:60%','');el('div','text-align:center;font-size:30px;margin-top:16px;word-spacing:24px','\u23ee \u25b6 \u23ed')}
 else if(t==='Shop'){var g3=grid(2);each(function(v){var d=el('div',soft+'padding:8px','',g3);el('div','height:70px;background:#8883;border-radius:10px','',d);el('div','margin-top:6px;font-weight:700',v,d);el('button',btn,'Add',d).onclick=function(){this.textContent='Added \u2713'}})}
 else if(t==='Chat'){var box=el('div','display:flex;flex-direction:column;gap:8px','');each(function(v,i){el('div','max-width:75%;padding:10px 14px;border-radius:16px;align-self:'+(i%2?'flex-end;background:#4b6a9b;color:#fff':'flex-start;background:#8882'),v,box)});var i1=input('Message');i1.style.marginTop='14px';i1.onkeydown=function(e){if(e.key==='Enter'&&i1.value){el('div','align-self:flex-end;padding:10px 14px;border-radius:16px;background:#4b6a9b;color:#fff',i1.value,box);i1.value=''}}}
 else if(t==='Search'){var q=input('Search'),rows=a.map(function(v){return el('div',row,v)});q.oninput=function(){rows.forEach(function(d){d.style.display=d.textContent.toLowerCase().indexOf(q.value.toLowerCase())<0?'none':'flex'})}}
 else if(t==='Calendar'){var g4=grid(7);for(var day=1;day<=31;day++)el('button','aspect-ratio:1;border:0;color:inherit;'+soft,day,g4).onclick=function(){var me=this;[].forEach.call(g4.children,function(x){x.style.outline='none'});me.style.outline='2px solid #4b6a9b'}}
 else if(t==='Alerts')each(function(v){el('div',soft+'padding:14px;margin-bottom:8px;border-left:4px solid #4b6a9b',v)});
 else if(t==='Checkout'){each(function(v){el('div',row,v)});el('button',btn,'Pay now')}
 else if(t==='Confirm'){el('p','text-align:center;font-size:17px',a[0]);el('button',btn,a[1]||'Yes').onclick=function(){w.remove()};el('button',btn,a[2]||'No').onclick=function(){w.remove()}}
 else if(t==='Stats'){var g5=grid(2);each(function(v){var d=el('div',soft+'padding:16px;text-align:center','',g5),p=v.split(' ');el('div','font-size:26px;font-weight:800',p.shift(),d);el('div','opacity:.7',p.join(' '),d)})}
 else if(t==='Welcome'){el('div','width:150px;height:150px;border-radius:50%;margin:20px auto;background:linear-gradient(135deg,#4b6a9b,#8fb5e8)','');el('h2','text-align:center',a[0]);el('p','text-align:center;opacity:.7',a[1]||'');el('button',btn,a[2]||'Start').onclick=function(){w.remove()}}
 else if(t==='Form'){each(function(v){input(v)});el('textarea',field+';height:90px','').placeholder='Message';el('button',btn,'Send')}
 else if(t==='Checklist')each(function(v){var d=el('div',row,'\u2610  '+v),on=false;d.style.justifyContent='start';d.onclick=function(){on=!on;d.textContent=(on?'\u2611  ':'\u2610  ')+v}});
 else if(t==='Rating'){el('p','text-align:center',a[0]);var st=el('div','text-align:center;font-size:40px','');[1,2,3,4,5].forEach(function(i){el('span','','\u2606',st).onclick=function(){[].forEach.call(st.children,function(x,j){x.textContent=j<i?'\u2605':'\u2606'})}});el('button',btn,a[1]||'Send')}
 else if(t==='Keypad'){var out=el('div','font-size:32px;text-align:right;min-height:44px',''),g6=grid(3);'123456789*0#'.split('').forEach(function(v){el('button','padding:16px;border:0;color:inherit;font-size:20px;'+soft,v,g6).onclick=function(){out.textContent+=v}})}
 else el('div','white-space:pre-wrap',c.text);
 var from={left:'translateX(-100%)',right:'translateX(100%)',top:'translateY(-100%)',bottom:'translateY(100%)',full:'translateY(100%)',center:'translateY(60px)'};
 var first=c.anim==='Fade'?{opacity:0}:c.anim==='Zoom'?{opacity:0,transform:'scale(.6)'}:{transform:from[k]};
 if(c.anim!=='None')s.animate([first,{opacity:1,transform:'none'}],{duration:c.ms,easing:c.anim==='Bounce'?'cubic-bezier(.34,1.56,.64,1)':'ease-out'});
};
const TPL={Menu:'Home,Profile,Orders,Help,Log out',Login:'Email,Password,Sign in',Profile:'Your name,My posts,Followers,Edit profile',Settings:'Notifications,Dark mode,Sound,Location',Gallery:'One,Two,Three,Four,Five,Six',Share:'WhatsApp,Email,SMS,Copy,Drive,Print,Save,More',Player:'Song name',Shop:'Shoes,Bag,Watch,Hat',Chat:'Hello!,Hi there,How can I help?',Search:'Apples,Bananas,Mangoes,Oranges',Calendar:'',Alerts:'Your order shipped,New message,Update ready',Checkout:'Item  $10,Delivery  $2,Total  $12',Confirm:'Delete this item?,Delete,Cancel',Stats:'120 Visits,45 Orders,9 Reviews,3 Returns',Welcome:'Welcome,Get started in seconds,Start',Form:'Name,Email',Checklist:'Buy milk,Call mum,Send report',Rating:'How was it?,Send',Keypad:''};
PAGES.length=0;
[['full','Full screen',0],['left','Left side menu',260],['right','Right side sheet',260],['top','Pull from top',420],['bottom','Pull from bottom',420],['center','Center popup',420]].forEach(([kind,group,size])=>Object.entries(TPL).forEach(([tpl,text])=>PAGES.push({group,kind,size,tpl,title:tpl,text:text.split(',').join('\n'),look:'Soft',anim:'Slide',ms:300})));
pagePicker=function(b){
 const d=popBox('inset:0;z-index:45');let look=b.p.page?b.p.page.look:'Soft';
 const paint=()=>{
  const top=d.scrollTop,now=b.p.page;
  d.innerHTML='<div style="display:flex;align-items:center"><b style="flex:1">Add page</b><button style="width:40px;height:40px">&#10005;</button></div><div class="scr"></div>';
  d.querySelector('button').onclick=()=>d.remove();
  LOOKS.forEach(n=>{const x=document.createElement('button');x.textContent=n;if(n===look)x.className='on';x.onclick=()=>{look=n;paint()};d.lastChild.appendChild(x)});
  let group='';
  PAGES.forEach(p=>{
   if(p.group!==group){group=p.group;const h=document.createElement('p');h.className='hint';h.textContent=group;d.appendChild(h)}
   const c=Object.assign({},p,{look}),on=!!now&&now.kind===c.kind&&(now.tpl||'Text')===c.tpl;
   const row=document.createElement('div');row.style.cssText='display:flex;align-items:center;gap:8px;margin-bottom:8px;border:1px solid var(--line);border-radius:14px;padding:4px 10px';
   row.innerHTML='<button style="flex:1;text-align:left;padding:10px 0">'+c.tpl+'</button>';
   row.firstChild.onclick=()=>{openPage(on?now:c,document.body);const w=document.body.lastChild;w.style.position='fixed';w.style.zIndex='48'};
   if(!now||on){
    const edit=document.createElement('button');edit.textContent='Edit';edit.style.padding='8px';
    edit.onclick=()=>editPage(b,on?now:c,()=>d.remove());
    const sw=document.createElement('button');sw.setAttribute('aria-label','Use page');
    sw.style.cssText='width:44px;height:24px;border-radius:12px;padding:3px;background:'+(on?'var(--acc)':'#ffffff30');
    sw.innerHTML='<i style="display:block;width:18px;height:18px;border-radius:50%;background:#fff;margin-left:'+(on?'20px':'0')+'"></i>';
    sw.onclick=()=>{if(on){snap();delete b.p.page;draw();paint()}else{d.remove();setPage(b,c)}};
    row.append(edit,sw);
   }
   d.appendChild(row)});
  d.scrollTop=top;
 };
 paint();
};
draw();