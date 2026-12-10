// ---- Owner-editable settings ----
const WA='917396188377';
const P=[
 {id:'leaf',n:'Leaf Plate',t:'Natural leaf plates, stitched and pressed for functions and feasts.'},
 {id:'dona',n:'Dona',t:'Small serving bowls for sides, sweets and curries.'},
 {id:'plate',n:'Plate',t:'Everyday plates in 3-compartment and 4-compartment styles.'},
 {id:'thali',n:'Thali Plate',t:'Round, partitioned thali plates for a complete meal.'},
 {id:'bowl',n:'Bowl',t:'Bowls and leaf-style plates for snacks, sweets and sides.'},
 {id:'glass',n:'Water Glass',t:'Disposable glasses for water and drinks.'}
];
const RECIPES={wedding:{leaf:1,dona:3,glass:1},meal:{thali:1,glass:1},snack:{bowl:1,glass:1}}; // items per guest
const BUFFER=1.05;
// ---------------------------------
const $=s=>document.querySelector(s),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const get=id=>P.find(p=>p.id===id);
const q=new Map();
const wa=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

// collection showcase (scroll-driven)
$('#frame').innerHTML=P.map(p=>`<img src="assets/${p.id}.jpg" alt="${p.n}">`).join('');
$('#info').innerHTML=P.map(p=>`<div class="slide"><h2>${p.n}</h2><p>${p.t}</p><div class="spec"><span>Sizes: [owner to confirm]</span><span>Material: [owner to confirm]</span><span>Bulk rates on request</span></div><button class="btn add" data-id="${p.id}">Add to quote</button></div>`).join('');
$('#idx').innerHTML=P.map((p,i)=>`<li><button aria-label="${p.n}" data-i="${i}"></button></li>`).join('');
const imgs=[...document.querySelectorAll('#frame img')],slides=[...document.querySelectorAll('.slide')],dots=[...document.querySelectorAll('#idx button')],sec=$('#collection');
let cur=-1;
function setIdx(i){if(i===cur)return;cur=i;imgs.forEach((e,k)=>e.classList.toggle('on',k===i));slides.forEach((e,k)=>e.classList.toggle('on',k===i));dots.forEach((e,k)=>e.classList.toggle('on',k===i))}
function onScroll(){const r=sec.getBoundingClientRect(),tot=r.height-innerHeight,p=cl(-r.top/tot);setIdx(Math.min(P.length-1,Math.floor(p*P.length)))}
if(matchMedia('(prefers-reduced-motion:reduce)').matches){imgs.forEach(e=>e.classList.add('on'));slides.forEach(e=>e.classList.add('on'));$('#idx').hidden=true}
else{addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll()}
$('#idx').onclick=e=>{const b=e.target.closest('button');if(!b)return;const r=sec.getBoundingClientRect(),tot=r.height-innerHeight;scrollTo({top:scrollY+r.top+tot*((+b.dataset.i+.5)/P.length)})};

// hero parallax
const ar=$('#arches');
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelector('.hero').addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;ar.querySelectorAll('figure').forEach(f=>{const d=+f.dataset.d;f.style.transform=`translate(${-x*d*2}px,${-y*d*2}px)`})});

// quote basket
function render(){
 const items=[...q.entries()];
 $('#count').textContent=items.length;
 $('#empty').hidden=items.length>0;
 $('#items').innerHTML=items.map(([id,n])=>`<li><img src="assets/${id}.jpg" alt=""><div><b>${get(id).n}</b><br><input type="number" min="50" step="50" value="${n}" data-q="${id}" aria-label="Quantity for ${get(id).n}"></div><button class="rm" data-rm="${id}" aria-label="Remove">&times;</button></li>`).join('');
 const lines=items.map(([id,n])=>`- ${get(id).n}: ${n} pcs`).join('\n');
 const msg=items.length?`Hello Thulasi Industries, I'd like a quote for:\n${lines}\nPlease share rates and delivery details.`:'Hello Thulasi Industries, I would like to enquire about your products.';
 $('#send').href=wa(msg);$('#footWa').href=wa(msg);
}
function add(id,n=500){q.set(id,(q.get(id)||0)+n);render();open()}
function open(){$('#drawer').hidden=false;$('#scrim').hidden=false}
function close(){$('#drawer').hidden=true;$('#scrim').hidden=true}
$('#openBasket').onclick=open;$('#closeBasket').onclick=close;$('#scrim').onclick=close;
addEventListener('keydown',e=>e.key==='Escape'&&close());
document.addEventListener('click',e=>{const a=e.target.closest('.add');if(a)add(a.dataset.id);const r=e.target.closest('[data-rm]');if(r){q.delete(r.dataset.rm);render()}});
$('#items').addEventListener('change',e=>{const i=e.target.dataset.q;if(i){q.set(i,Math.max(50,+e.target.value||50));render()}});
render();

// event planner
let occ='wedding',plan={};
function calc(){const g=+$('#guests').value;$('#gOut').textContent=g;plan={};
 for(const [id,per] of Object.entries(RECIPES[occ]))plan[id]=Math.ceil(g*per*BUFFER/10)*10;
 $('#res').innerHTML=Object.entries(plan).map(([id,n])=>`<div><b>${n.toLocaleString('en-IN')}</b><span>${get(id).n}</span></div>`).join('')}
$('#guests').oninput=calc;
$('#occ').onclick=e=>{const b=e.target.closest('button');if(!b)return;occ=b.dataset.k;document.querySelectorAll('#occ button').forEach(x=>x.classList.toggle('on',x===b));calc()};
$('#addAll').onclick=()=>{for(const [id,n] of Object.entries(plan))q.set(id,n);render();open()};
calc();
