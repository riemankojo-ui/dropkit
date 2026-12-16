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
function renderBlock(b){
 const e=document.createElement('div'),p=b.p;
 e.className='blk k-'+b.type;e.dataset.id=b.id;
 e.style.cssText='color:'+p.color+';background:'+p.bg+';font-size:'+p.size+'px;border-radius:'+p.radius+'px';
 if(b.type==='list')p.text.split('\n').forEach(t=>{const l=document.createElement('div');l.className='li';l.textContent=t;e.appendChild(l)});
 else if(b.type==='music'){e.textContent='\u25B6  '+p.text;const r=document.createElement('div');r.className='bar';e.appendChild(r)}
 else e.textContent=p.text;
 return e;
}
