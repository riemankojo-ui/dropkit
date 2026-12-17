const PLUGINS=[
 ['files','Files & folders',['Photos','Videos','Audio','Documents','Pick a folder','All files']],
 ['notif','Notifications',['Show alerts','Scheduled','Push messages','Read other notifications']],
 ['default','Default app',['Assistant','Browser','Home screen','Phone','SMS']],
 ['camera','Camera',['Take photo','Record video','Scan QR code']],
 ['mic','Microphone',['Record audio','Speech to text']],
 ['location','Location',['Approximate','Precise','Background']],
 ['contacts','Contacts',['Read','Add or edit']],
 ['calendar','Calendar',['Read events','Add events']],
 ['phone','Phone & SMS',['Make calls','Call log','Send SMS','Read SMS']],
 ['nearby','Connections',['Internet','Wi-Fi','Bluetooth','NFC']],
 ['screen','Screen',['Display over apps','Screenshot','Keep awake','Full screen']],
 ['device','Device',['Vibration','Flashlight','Biometric unlock','Sensors']],
 ['back','Background',['Run in background','Start on boot','Exact alarms']]
];
function drawAndroid(box){
 let A={};try{A=JSON.parse(localStorage.dkA||'{}')}catch(e){}
 const keep=()=>{try{localStorage.dkA=JSON.stringify(A)}catch(e){}};
 const list=document.createElement('div');list.className='droid';
 PLUGINS.forEach(([id,name,types])=>{
  const a=A[id]||(A[id]={on:false,types:[]});
  const card=document.createElement('div');card.className='pl';
  card.innerHTML='<div class="plr"><button class="plm"><i class="tick"></i>'+name+'</button><button class="plt">Types &#9662;</button></div><div class="pls"></div>';
  const main=card.querySelector('.plm'),sub=card.querySelector('.pls');
  const paint=()=>{main.classList.toggle('ck',a.on);sub.querySelectorAll('button').forEach(b=>b.classList.toggle('ck',a.types.includes(b.dataset.v)))};
  types.forEach(t=>{const b=document.createElement('button');b.dataset.v=t;b.innerHTML='<i class="tick"></i>'+t;b.onclick=()=>{a.types=a.types.includes(t)?a.types.filter(x=>x!==t):a.types.concat(t);if(a.types.length)a.on=true;paint();keep()};sub.appendChild(b)});
  main.onclick=()=>{a.on=!a.on;if(!a.on)a.types=[];paint();keep()};
  card.querySelector('.plt').onclick=()=>card.classList.toggle('open');
  paint();list.appendChild(card);
 });
 box.appendChild(list);
}
const BLOCKS={
 text:{n:'Text',d:{text:'Your text here',color:'#26272b',bg:'transparent',size:18,radius:0}},
 button:{n:'Button',d:{text:'Tap me',color:'#ffffff',bg:'#26272b',size:16,radius:12}},
 image:{n:'Image',d:{text:'Image',color:'#777777',bg:'#e6e6e1',size:16,radius:12}},
 list:{n:'List',d:{text:'Item one\nItem two\nItem three',color:'#26272b',bg:'#f1f1ed',size:15,radius:12}},
 music:{n:'Music',d:{text:'Now playing',color:'#ffffff',bg:'#3b3d49',size:15,radius:14}},
 link:{n:'Link',c:'links',d:{text:'Open website',url:'https://',color:'#6ea8ff',bg:'transparent',size:16,radius:0}},
 call:{n:'Call',c:'links',d:{text:'Call us',url:'',color:'#ffffff',bg:'#2f6b43',size:16,radius:12}},
 email:{n:'Email',c:'links',d:{text:'Send email',url:'',color:'#ffffff',bg:'#4b6a9b',size:16,radius:12}},
 whatsapp:{n:'WhatsApp',c:'links',d:{text:'Chat on WhatsApp',url:'',color:'#ffffff',bg:'#25805a',size:16,radius:12}}
};
Object.assign(BLOCKS,{
 heading:{n:'Heading',d:{text:'Big title',color:'#17181c',bg:'transparent',size:28,radius:0}},
 card:{n:'Card',d:{text:'Card title\nWrite a short description here',color:'#26272b',bg:'#ffffff',size:15,radius:18}},
 divider:{n:'Divider',d:{text:'',color:'#c9c9c4',bg:'transparent',size:14,radius:0}},
 spacer:{n:'Spacer',d:{text:'',color:'#26272b',bg:'transparent',size:14,radius:0}},
 input:{n:'Input',d:{text:'Type here...',color:'#777777',bg:'#ffffff',size:15,radius:12}},
 switch:{n:'Switch',d:{text:'Dark mode',color:'#26272b',bg:'#ffffff',size:15,radius:14}},
 progress:{n:'Progress',d:{text:'Loading',color:'#26272b',bg:'transparent',size:14,radius:0}}
});
function renderBlock(b){
 const e=baseBlock(b),t=b.type,p=b.p;
 const make=(css,text)=>{const d=document.createElement('div');d.style.cssText=css;if(text!==undefined)d.textContent=text;e.appendChild(d);return d};
 if(t==='heading')e.style.fontWeight='800';
 if(t==='card'){e.textContent='';e.style.boxShadow='0 4px 14px #00000018';const [a,...r]=p.text.split('\n');make('font-weight:700;margin-bottom:4px',a);make('opacity:.7;white-space:pre-line',r.join('\n'))}
 if(t==='divider'){e.textContent='';make('height:2px;background:'+p.color)}
 if(t==='spacer'){e.textContent='';if(!p.h)e.style.height='32px'}
 if(t==='input')e.style.border='1px solid #00000030';
 if(t==='switch'){e.textContent='';e.style.display='flex';e.style.alignItems='center';e.style.justifyContent='space-between';make('',p.text);make('width:42px;height:24px;border-radius:12px;background:#4b6a9b;box-shadow:inset 18px 0 0 #4b6a9b,inset -3px 0 0 #4b6a9b;border:3px solid #4b6a9b;position:relative').appendChild(Object.assign(document.createElement('div'),{style:'width:18px;height:18px;border-radius:50%;background:#fff;margin-left:18px'}))}
 if(t==='progress')make('height:8px;margin-top:8px;border-radius:4px;background:#00000018;overflow:hidden').appendChild(Object.assign(document.createElement('div'),{style:'width:60%;height:100%;background:#4b6a9b'}));
 return e;
}
function baseBlock(b){
 const e=document.createElement('div'),p=b.p;
 e.className='blk k-'+b.type;e.dataset.id=b.id;
 e.style.cssText='color:'+p.color+';background:'+p.bg+';font-size:'+p.size+'px;border-radius:'+p.radius+'px;flex-shrink:0';
 if(p.w){e.style.width=p.w+'px';e.style.alignSelf='center';e.style.overflow='hidden';if(p.w<40)e.style.paddingLeft=e.style.paddingRight='0'}
 if(p.h){e.style.height=p.h+'px';e.style.overflow='hidden';if(p.h<40)e.style.paddingTop=e.style.paddingBottom='0'}
 if(b.type==='list')p.text.split('\n').forEach(t=>{const l=document.createElement('div');l.className='li';l.textContent=t;e.appendChild(l)});
 else if(b.type==='music'){e.textContent='\u25B6  '+p.text;const r=document.createElement('div');r.className='bar';e.appendChild(r)}
 else e.textContent=p.text;
 return e;
}
