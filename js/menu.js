const THEMES={ink:'#17181c',ocean:'#12303f',forest:'#16301f',sand:'#3a2e22'};
const PHONES={se:{n:'Small phone',w:320,h:568},std:{n:'Standard phone',w:360,h:780},ios:{n:'iPhone size',w:390,h:844},big:{n:'Large phone',w:412,h:915},tab:{n:'Tablet',w:600,h:900}};
let phoneOpen=false;
function applyPhone(k){
 const p=PHONES[k]||PHONES.std,e=document.getElementById('phone'),c=document.getElementById('canvas'),st=e.parentNode;
 const z=Math.min(1,st.clientWidth*.92/p.w,(st.clientHeight-2*parseFloat(getComputedStyle(st).paddingTop))/p.h);
 Object.assign(e.style,{width:p.w*z+'px',height:p.h*z+'px',minHeight:'0',aspectRatio:'auto',display:'flex',flexDirection:'column',overflow:'hidden'});
 Object.assign(c.style,{flex:'1',minHeight:'0',overflowY:'auto',scrollbarWidth:'none'});
}
addEventListener('resize',()=>{if(!/INPUT|TEXTAREA/.test(document.activeElement.tagName))applyPhone(S.phone)});
function setPhone(k){S.phone=k;phoneOpen=false;applyPhone(k);save();drawMenu();toggleMenu(false)}
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1800)}
function toggleMenu(o){document.body.classList.toggle('menu',o)}
function setTheme(t){document.body.dataset.theme=t;S.theme=t;save();drawMenu()}
function drawMenu(){
 const d=document.getElementById('drawer');
 d.innerHTML='<b>DropKit</b><h4>Theme</h4><div class="sw"></div><h4>Screen</h4><div id="ph"></div><h4>More</h4>'+
 ['Projects','Plugins','Settings','Help'].map(x=>'<button class="m" data-m="1">'+x+'<small>soon</small></button>').join('');
 const sw=d.querySelector('.sw');
 Object.keys(THEMES).forEach(k=>{const b=document.createElement('button');b.style.background=THEMES[k];b.style.outline='1px solid #ffffff40';if(S.theme===k)b.className='on';b.onclick=()=>setTheme(k);sw.appendChild(b)});
 d.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>toast('Coming soon'));
 const ph=d.querySelector('#ph'),pb=document.createElement('button');
 pb.className='m';pb.textContent='Phone type: '+(PHONES[S.phone]||PHONES.std).n;pb.onclick=()=>{phoneOpen=!phoneOpen;drawMenu()};ph.appendChild(pb);
 if(phoneOpen)Object.keys(PHONES).forEach(k=>{const b=document.createElement('button');b.className='m';b.textContent=PHONES[k].n+' '+PHONES[k].w+'x'+PHONES[k].h;if(S.phone===k)b.style.fontWeight='700';b.onclick=()=>setPhone(k);ph.appendChild(b)});
}
