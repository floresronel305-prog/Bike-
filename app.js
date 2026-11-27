'use strict';
/* VELOUR demo storefront. All product data is SAMPLE data: edit PRODUCTS below. */
const PRODUCTS = [
 {id:1,name:'12-Speed Cassette 10-51T',brand:'Shimano',cat:'Drivetrain',sub:'Cassettes',price:6490,was:7490,stock:14,sku:'VL-DT-001',date:'2026-10-01',feat:1,specs:{Speeds:'12',Range:'10-51T',Use:'MTB'},desc:'Sample listing. Wide-range cassette for trail drivetrains.'},
 {id:2,name:'Hydraulic Disc Brake Set',brand:'SRAM',cat:'Braking',sub:'Hydraulic brakes',price:9800,stock:6,sku:'VL-BR-002',date:'2026-09-12',feat:1,specs:{Type:'Hydraulic',Rotor:'Sold separately'},desc:'Sample listing. Four-piston hydraulic brake set.'},
 {id:3,name:'Trail Fork 140mm 29"',brand:'FOX',cat:'Suspension',sub:'Front forks',price:42500,stock:2,sku:'VL-SU-003',date:'2026-11-10',feat:1,specs:{Travel:'140mm',Wheel:'29"'},desc:'Sample listing. Air fork for trail and all-mountain bikes.'},
 {id:4,name:'Alloy MTB Wheelset',brand:'DT Swiss',cat:'Wheels & Tires',sub:'Wheelsets',price:38900,stock:0,sku:'VL-WH-004',date:'2026-08-20',specs:{Size:'29"',Axle:'Boost'},desc:'Sample listing. Tubeless-ready alloy wheelset.'},
 {id:5,name:'MTB Tire 29x2.4 Tubeless',brand:'Maxxis',cat:'Wheels & Tires',sub:'Tires',price:2890,was:3290,stock:25,sku:'VL-TI-005',date:'2026-10-25',specs:{Size:'29x2.4',Type:'Tubeless ready'},desc:'Sample listing. Aggressive trail tire.'},
 {id:6,name:'Dropper Seatpost 150mm',brand:'OneUp Components',cat:'Saddles & Seatposts',sub:'Dropper posts',price:11200,stock:8,sku:'VL-SP-006',date:'2026-11-02',specs:{Travel:'150mm',Diameter:'30.9mm'},desc:'Sample listing. Internally routed dropper post.'},
 {id:7,name:'Alloy Handlebar 800mm',brand:'Race Face',cat:'Cockpit',sub:'Handlebars',price:3950,stock:19,sku:'VL-CK-007',date:'2026-07-15',specs:{Width:'800mm',Clamp:'31.8mm'},desc:'Sample listing. Riser bar for trail riding.'},
 {id:8,name:'Floor Pump with Gauge',brand:'Topeak',cat:'Accessories',sub:'Pumps',price:2250,stock:30,sku:'VL-AC-008',date:'2026-06-30',specs:{Valve:'Presta/Schrader'},desc:'Sample listing. High-volume floor pump.'},
 {id:9,name:'Chain Wax Lubricant 120ml',brand:'Park Tool',cat:'Maintenance',sub:'Chain lubricants',price:690,stock:60,sku:'VL-MT-009',date:'2026-10-18',specs:{Volume:'120ml'},desc:'Sample listing. Wax-based chain lube.'},
 {id:10,name:'Cycling Computer GPS',brand:'Garmin',cat:'Accessories',sub:'Cycling computers',price:15900,stock:5,sku:'VL-AC-010',date:'2026-11-15',feat:1,specs:{Display:'Color',Nav:'Yes'},desc:'Sample listing. GPS bike computer.'}
];
const COLLECTIONS=[['MTB Performance','Drivetrain','Trail-ready shifting.'],['Suspension Systems','Suspension','Forks and shocks.'],['Wheelsets','Wheels & Tires','Wheels and rubber.'],['Workshop Essentials','Maintenance','Keep it running.'],['Road and Gravel','Cockpit','Cockpit and contact points.'],['Braking','Braking','Stopping power.']];
const $=s=>document.querySelector(s), peso=n=>'₱'+n.toLocaleString('en-PH');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
let cart=load('vl_cart',{}), wish=load('vl_wish',[]);
const find=id=>PRODUCTS.find(p=>p.id==id);
const art=`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="50" cy="50" r="40"/><circle cx="50" cy="50" r="12"/><circle cx="50" cy="50" r="30" stroke-dasharray="3 4"/></g></svg>`;

function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2000)}

/* Filters */
const cats=[...new Set(PRODUCTS.map(p=>p.cat))].sort(), brands=[...new Set(PRODUCTS.map(p=>p.brand))].sort();
$('#cat').innerHTML='<option value="">All categories</option>'+cats.map(c=>`<option>${esc(c)}</option>`).join('');
$('#brand').innerHTML='<option value="">All brands</option>'+brands.map(c=>`<option>${esc(c)}</option>`).join('');
$('#collGrid').innerHTML=COLLECTIONS.map(c=>`<button data-cat="${esc(c[1])}"><strong>${esc(c[0])}</strong><span>${esc(c[2])}</span></button>`).join('');

function render(){
  const q=$('#q').value.trim().toLowerCase(), cat=$('#cat').value, br=$('#brand').value, st=$('#stock').checked, so=$('#sort').value;
  let r=PRODUCTS.filter(p=>(!q||[p.name,p.brand,p.cat,p.sub,p.sku].join(' ').toLowerCase().includes(q))&&(!cat||p.cat===cat)&&(!br||p.brand===br)&&(!st||p.stock>0));
  const s={rec:(a,b)=>(b.feat||0)-(a.feat||0),new:(a,b)=>b.date.localeCompare(a.date),lo:(a,b)=>a.price-b.price,hi:(a,b)=>b.price-a.price,az:(a,b)=>a.name.localeCompare(b.name)}[so];
  r.sort(s);
  $('#count').textContent=r.length+' of '+PRODUCTS.length+' products';
  $('#grid').innerHTML=r.length?r.map(card).join(''):'<div class="empty"><h3>No products match</h3><p>Try a different search or clear the filters.</p></div>';
}
function card(p){
  const av=p.stock<=0?['Out of stock','out']:p.stock<=5?['Only '+p.stock+' left','low']:['In stock',''];
  const w=wish.includes(p.id);
  return `<article class="card"><div class="thumb">${art}${p.was?'<span class="tag">Sale (sample)</span>':''}</div><div class="card-b">
  <span class="brand">${esc(p.brand)}</span><h3>${esc(p.name)}</h3>
  <div class="price">${peso(p.price)}${p.was?`<s>${peso(p.was)}</s>`:''}</div><span class="avail ${av[1]}">${av[0]}</span>
  <div class="acts"><button class="btn primary" data-add="${p.id}" ${p.stock<=0?'disabled':''}>Add to bag</button><button class="btn" data-view="${p.id}">Details</button><button class="btn" data-wish="${p.id}" aria-pressed="${w}" aria-label="Wishlist">${w?'Saved':'Save'}</button></div></div></article>`;
}

/* Cart */
function add(id,n=1){
  const p=find(id); if(!p||p.stock<=0)return;
  const cur=cart[id]||0, next=Math.min(p.stock,Math.max(0,cur+n));
  if(cur+n>p.stock)toast('Stock limit reached');
  if(next<=0)delete cart[id];else cart[id]=next;
  save('vl_cart',cart);updateCart();
}
function updateCart(){
  const items=Object.keys(cart).map(id=>[find(id),cart[id]]).filter(x=>x[0]);
  $('#cartCount').textContent=items.reduce((a,x)=>a+x[1],0);
  $('#wishCount').textContent=wish.length;
  if($('#drawer').classList.contains('open'))drawer();
}
function drawer(mode){
  const d=$('#drawerBody');
  if(mode==='wish'){
    $('#drawerTitle').textContent='Wishlist';
    d.innerHTML=wish.length?wish.map(id=>{const p=find(id);return `<div class="line"><div><strong>${esc(p.name)}</strong><br>${peso(p.price)}</div><div><button class="btn" data-add="${p.id}">Move to bag</button> <button class="btn" data-wish="${p.id}">Remove</button></div></div>`}).join(''):'<p class="note">No saved items yet.</p>';
    return;
  }
  $('#drawerTitle').textContent='Bag';
  const items=Object.keys(cart).map(id=>[find(id),cart[id]]).filter(x=>x[0]);
  if(!items.length){d.innerHTML='<p class="note">Your bag is empty. Browse the shop to add components.</p>';return}
  const sub=items.reduce((a,x)=>a+x[0].price*x[1],0);
  d.innerHTML=items.map(([p,n])=>`<div class="line"><div><strong>${esc(p.name)}</strong><br>${peso(p.price)}</div><div class="qty"><button data-dec="${p.id}" aria-label="Decrease">-</button><span>${n}</span><button data-add="${p.id}" aria-label="Increase">+</button></div></div>`).join('')+
  `<div class="totals"><div><span>Subtotal</span><span>${peso(sub)}</span></div><div><span>Shipping</span><span>Calculated later (placeholder)</span></div><div><strong>Total</strong><strong>${peso(sub)}</strong></div>
  <p class="note">Demo checkout: no payment is taken and no order is placed. Never enter card details here.</p><button class="btn primary" id="checkout">Continue (demo)</button></div>`;
}
function open(mode){drawer(mode);$('#drawer').classList.add('open');$('#drawer').setAttribute('aria-hidden','false');$('#scrim').hidden=false;$('#closeDrawer').focus()}
function close(){$('#drawer').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');$('#scrim').hidden=true;$('#modal').hidden=true}

/* Quick view */
function view(id){
  const p=find(id),m=$('#modal');
  m.innerHTML=`<div class="modal-in"><div class="thumb">${art}</div><div class="modal-b"><span class="brand">${esc(p.brand)}</span><h2 id="mTitle">${esc(p.name)}</h2><p>${esc(p.desc)}</p>
  <table>${Object.entries(p.specs).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}<tr><td>SKU</td><td>${esc(p.sku)}</td></tr><tr><td>Category</td><td>${esc(p.cat)} / ${esc(p.sub)}</td></tr></table>
  <p class="note">Sample data. Verify compatibility with the manufacturer before buying.</p><div class="price">${peso(p.price)}</div>
  <div class="acts"><button class="btn primary" data-add="${p.id}" ${p.stock<=0?'disabled':''}>Add to bag</button><button class="btn" id="mClose">Close</button></div></div></div>`;
  m.hidden=false;$('#mClose').focus();
}

/* Events */
document.addEventListener('click',e=>{
  const t=e.target.closest('button,[data-cat]'); if(!t)return;
  if(t.dataset.add){add(+t.dataset.add);toast('Added to bag')}
  else if(t.dataset.dec)add(+t.dataset.dec,-1);
  else if(t.dataset.view)view(+t.dataset.view);
  else if(t.dataset.wish){const id=+t.dataset.wish;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];save('vl_wish',wish);render();updateCart();if($('#drawerTitle').textContent==='Wishlist')drawer('wish')}
  else if(t.dataset.cat){$('#cat').value=t.dataset.cat;render();$('#shop').scrollIntoView()}
  else if(t.id==='cartBtn')open();else if(t.id==='wishBtn')open('wish');
  else if(t.id==='closeDrawer'||t.id==='mClose')close();
  else if(t.id==='checkout')toast('Demo only: no order placed');
  else if(t.id==='clear'){$('#q').value='';$('#cat').value='';$('#brand').value='';$('#stock').checked=false;$('#sort').value='rec';render()}
  else if(t.id==='menuBtn'){const o=$('#nav').classList.toggle('open');t.setAttribute('aria-expanded',o)}
});
$('#scrim').addEventListener('click',close);
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
['q','cat','brand','stock','sort'].forEach(i=>$('#'+i).addEventListener('input',render));
$('#nav').addEventListener('click',()=>$('#nav').classList.remove('open'));
$('#contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=$('#cn').value.trim(),m=$('#ce').value.trim(),b=$('#cm').value.trim();
  if(!n||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)||b.length<10){$('#cerr').textContent='Enter your name, a valid email, and a message of at least 10 characters.';return}
  $('#cerr').textContent='';e.target.reset();toast('Demo only: message not sent');
});
/* Active nav indicator */
const secs=[...document.querySelectorAll('nav a')];
new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)secs.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id))}),{threshold:.4}).observe&&
document.querySelectorAll('main section[id]').forEach(s=>new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)secs.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+s.id))}),{threshold:.4}).observe(s));

/* Skeleton then render */
$('#grid').innerHTML='<div class="skel"></div>'.repeat(4);
setTimeout(render,250);updateCart();
