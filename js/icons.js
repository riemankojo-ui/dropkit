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
drawBlocks();draw();