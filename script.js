/* MobileHub — App Logic */

const PRODUCTS = [
  {
    id:'iphone-16',
    name:'iPhone 16',
    brand:'Apple',
    price:79900,
    image:'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-1.jpg',
    badge:'NEW',
    desc:'A total powerhouse with Apple Intelligence, the A18 chip and a stunning Super Retina XDR display. Designed for everything you do.',
    specs:{
      display:'6.1" Super Retina XDR OLED',
      processor:'Apple A18 Bionic',
      ram:'8 GB',
      storage:'128 / 256 / 512 GB',
      rearCamera:'48MP Fusion + 12MP Ultra Wide',
      frontCamera:'12MP TrueDepth',
      battery:'3561 mAh',
      charging:'25W Wired / 25W MagSafe',
      os:'iOS 18'
    }
  },
  {
    id:'iphone-16-pro',
    name:'iPhone 16 Pro',
    brand:'Apple',
    price:119900,
    image:'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-pro-1.jpg',
    badge:'PRO',
    desc:'Titanium design, the A18 Pro chip, a revolutionary camera system and the most advanced display ever on iPhone.',
    specs:{
      display:'6.3" LTPO Super Retina XDR 120Hz',
      processor:'Apple A18 Pro',
      ram:'8 GB',
      storage:'256 / 512 GB / 1 TB',
      rearCamera:'48MP + 48MP UW + 12MP 5x Tele',
      frontCamera:'12MP TrueDepth',
      battery:'3582 mAh',
      charging:'27W Wired / 25W MagSafe',
      os:'iOS 18'
    }
  },
  {
    id:'galaxy-s25',
    name:'Samsung Galaxy S25',
    brand:'Samsung',
    price:84999,
    image:'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-sm-s931-1.jpg',
    badge:'NEW',
    desc:'Galaxy AI in your pocket. Slim, light and powered by the latest Snapdragon 8 Elite for Galaxy.',
    specs:{
      display:'6.2" Dynamic AMOLED 2X 120Hz',
      processor:'Snapdragon 8 Elite for Galaxy',
      ram:'12 GB',
      storage:'128 / 256 / 512 GB',
      rearCamera:'50MP + 12MP UW + 10MP 3x',
      frontCamera:'12MP',
      battery:'4000 mAh',
      charging:'25W Wired / 15W Wireless',
      os:'Android 15 / One UI 7'
    }
  },
  {
    id:'galaxy-s25-ultra',
    name:'Samsung Galaxy S25 Ultra',
    brand:'Samsung',
    price:139999,
    image:'https://fdn2.gsmarena.com/vv/pics/samsung/samsung-galaxy-s25-ultra-sm-s938-1.jpg',
    badge:'ULTRA',
    desc:'The ultimate Galaxy with a 200MP camera, integrated S Pen experience and a brilliant 6.9" QHD+ display.',
    specs:{
      display:'6.9" Dynamic AMOLED 2X QHD+ 120Hz',
      processor:'Snapdragon 8 Elite for Galaxy',
      ram:'12 GB',
      storage:'256 / 512 GB / 1 TB',
      rearCamera:'200MP + 50MP UW + 50MP 5x + 10MP 3x',
      frontCamera:'12MP',
      battery:'5000 mAh',
      charging:'45W Wired / 15W Wireless',
      os:'Android 15 / One UI 7'
    }
  },
  {
    id:'xiaomi-15',
    name:'Xiaomi 15',
    brand:'Xiaomi',
    price:64999,
    image:'https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-15-1.jpg',
    badge:'HOT',
    desc:'Co-engineered with Leica. Compact flagship powered by Snapdragon 8 Elite with a stunning 1.5K display.',
    specs:{
      display:'6.36" LTPO AMOLED 1.5K 120Hz',
      processor:'Snapdragon 8 Elite',
      ram:'12 GB',
      storage:'256 / 512 GB',
      rearCamera:'50MP Leica + 50MP UW + 50MP Tele',
      frontCamera:'32MP',
      battery:'5400 mAh',
      charging:'90W Wired / 50W Wireless',
      os:'Android 15 / HyperOS 2'
    }
  },
  {
    id:'redmi-note',
    name:'Redmi Note Series',
    brand:'Xiaomi',
    price:32999,
    image:'https://fdn2.gsmarena.com/vv/pics/xiaomi/xiaomi-redmi-note-14-pro-plus-5g-1.jpg',
    desc:'Flagship-grade camera in the Redmi Note Series with a stunning curved AMOLED and 120W HyperCharge.',
    specs:{
      display:'6.67" Curved AMOLED 1.5K 120Hz',
      processor:'Snapdragon 7s Gen 3',
      ram:'8 / 12 GB',
      storage:'256 / 512 GB',
      rearCamera:'200MP OIS + 8MP UW + 2MP Macro',
      frontCamera:'20MP',
      battery:'5110 mAh',
      charging:'120W HyperCharge',
      os:'Android 14 / HyperOS'
    }
  },
  {
    id:'oneplus-13',
    name:'OnePlus 13',
    brand:'OnePlus',
    price:69999,
    image:'https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg',
    badge:'NEW',
    desc:'Never Settle. Built with Hasselblad cameras, Snapdragon 8 Elite and a brilliant ProXDR display.',
    specs:{
      display:'6.82" LTPO AMOLED QHD+ 120Hz',
      processor:'Snapdragon 8 Elite',
      ram:'12 / 16 / 24 GB',
      storage:'256 / 512 GB / 1 TB',
      rearCamera:'50MP Hasselblad + 50MP UW + 50MP 3x',
      frontCamera:'32MP',
      battery:'6000 mAh',
      charging:'100W SUPERVOOC / 50W AIRVOOC',
      os:'Android 15 / OxygenOS 15'
    }
  },
  {
    id:'oneplus-nord',
    name:'OnePlus Nord',
    brand:'OnePlus',
    price:29999,
    image:'https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-nord-ce4-lite-1.jpg',
    desc:'All-metal unibody design, Snapdragon 7+ Gen 3 power and a smooth 120Hz AMOLED display.',
    specs:{
      display:'6.74" AMOLED 1.5K 120Hz',
      processor:'Snapdragon 7+ Gen 3',
      ram:'8 / 12 / 16 GB',
      storage:'128 / 256 / 512 GB',
      rearCamera:'50MP OIS + 8MP UW',
      frontCamera:'16MP',
      battery:'5500 mAh',
      charging:'100W SUPERVOOC',
      os:'Android 14 / OxygenOS 14'
    }
  }
];

const INR = n => '₹' + n.toLocaleString('en-IN');
const FALLBACK_PHONE_IMAGE = 'https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-16-1.jpg';
const safeImg = src => src || FALLBACK_PHONE_IMAGE;

/* ============ CART ============ */
const cartKey = 'mobilehub_cart_v1';
const getCart = () => { try { return JSON.parse(localStorage.getItem(cartKey)) || []; } catch { return []; } };
const setCart = c => { localStorage.setItem(cartKey, JSON.stringify(c)); renderCart(); };
function addToCart(id){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  const cart = getCart();
  const ex = cart.find(i=>i.id===id);
  if(ex) ex.qty++; else cart.push({id:p.id,name:p.name,price:p.price,image:p.image,qty:1});
  setCart(cart);
  toast(`${p.name} added to cart`);
  openCart();
}
function removeFromCart(id){ setCart(getCart().filter(i=>i.id!==id)); }
function changeQty(id,delta){
  const cart = getCart();
  const it = cart.find(i=>i.id===id); if(!it) return;
  it.qty = Math.max(1, it.qty+delta);
  setCart(cart);
}
function cartTotal(){ return getCart().reduce((s,i)=>s+i.price*i.qty,0); }

function renderCart(){
  const cart = getCart();
  document.querySelectorAll('.cart-count').forEach(el=>{
    const n = cart.reduce((s,i)=>s+i.qty,0);
    el.textContent = n; el.style.display = n? 'flex':'none';
  });
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  if(!body) return;
  if(cart.length===0){
    body.innerHTML = `<div class="cart-empty"><i class="bi bi-bag" style="font-size:3rem;opacity:.4"></i><p class="mt-3">Your cart is empty</p></div>`;
    foot.style.display='none'; return;
  }
  foot.style.display='block';
  body.innerHTML = cart.map(i=>`
    <div class="cart-item">
      <img src="${safeImg(i.image)}" alt="${i.name}" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMAGE}'">
      <div class="flex-grow-1">
        <div class="ci-name">${i.name}</div>
        <div class="ci-price mt-1">${INR(i.price)}</div>
        <div class="d-flex align-items-center gap-2 mt-2">
          <button class="btn btn-sm btn-ghost" onclick="changeQty('${i.id}',-1)" style="padding:.2rem .55rem">−</button>
          <span style="min-width:24px;text-align:center">${i.qty}</span>
          <button class="btn btn-sm btn-ghost" onclick="changeQty('${i.id}',1)" style="padding:.2rem .55rem">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart('${i.id}')"><i class="bi bi-trash"></i></button>
    </div>`).join('');
  document.getElementById('cartTotal').textContent = INR(cartTotal());
}
function openCart(){ document.getElementById('cartDrawer')?.classList.add('open'); document.getElementById('cartBackdrop')?.classList.add('open'); }
function closeCart(){ document.getElementById('cartDrawer')?.classList.remove('open'); document.getElementById('cartBackdrop')?.classList.remove('open'); }

/* ============ TOAST ============ */
function toast(msg){
  let t = document.getElementById('mhToast');
  if(!t){
    t = document.createElement('div'); t.id='mhToast';
    t.style.cssText='position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:var(--surface-2);color:#fff;padding:.8rem 1.4rem;border-radius:12px;border:1px solid var(--border);z-index:2000;font-weight:600;font-size:.9rem;box-shadow:var(--shadow);opacity:0;transition:.3s;pointer-events:none';
    document.body.appendChild(t);
  }
  t.textContent = msg; t.style.opacity='1'; t.style.transform='translateX(-50%) translateY(0)';
  clearTimeout(t._h); t._h = setTimeout(()=>{ t.style.opacity='0'; },2200);
}

/* ============ PRODUCT CARD ============ */
function productCard(p, opts={}){
  const checked = compareSel.includes(p.id) ? 'active' : '';
  const compareText = checked ? 'Selected' : 'Compare';
  return `
  <div class="col">
    <div class="product-card" data-id="${p.id}">
      <div class="product-media">
        ${p.badge?`<span class="badge-new">${p.badge}</span>`:''}
        <img src="${safeImg(p.image)}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMAGE}'">
      </div>
      <div class="product-brand">${p.brand}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-price">${INR(p.price)}</div>
      <div class="product-actions">
        <button class="btn btn-ghost" onclick="openDetails('${p.id}')"><i class="bi bi-eye"></i> Details</button>
        <button class="btn btn-mh" onclick="addToCart('${p.id}')"><i class="bi bi-bag-plus"></i> Add</button>
      </div>
      ${opts.compare!==false?`<button class="btn btn-outline-mh compare-card-btn ${checked}" onclick="toggleCompare('${p.id}',event)"><i class="bi bi-arrow-left-right"></i> <span>${compareText}</span></button>`:''}
    </div>
  </div>`;
}

/* ============ DETAILS MODAL ============ */
function openDetails(id){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  const html = `
    <div class="modal-header">
      <div><span class="pd-brand">${p.brand}</span><div class="pd-name mt-1">${p.name}</div></div>
      <button class="btn-close" data-bs-dismiss="modal"></button>
    </div>
    <div class="modal-body">
      <div class="row g-4">
        <div class="col-md-6"><div class="pd-media"><img src="${safeImg(p.image)}" alt="${p.name}" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMAGE}'"></div></div>
        <div class="col-md-6">
          <div class="pd-price" style="background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent">${INR(p.price)}</div>
          <p class="pd-desc">${p.desc}</p>
          <div class="spec-grid">
            ${Object.entries(p.specs).map(([k,v])=>`<div class="k">${specLabel(k)}</div><div class="v">${v}</div>`).join('')}
          </div>
          <div class="d-flex gap-2 mt-4">
            <button class="btn btn-ghost flex-grow-1" onclick="addToCart('${p.id}')"><i class="bi bi-bag-plus"></i> Add to cart</button>
            <button class="btn btn-mh flex-grow-1" onclick="addToCart('${p.id}');closeModal('detailsModal')"><i class="bi bi-lightning-charge-fill"></i> Buy now</button>
          </div>
        </div>
      </div>
    </div>`;
  document.querySelector('#detailsModal .modal-content').innerHTML = html;
  new bootstrap.Modal(document.getElementById('detailsModal')).show();
}
function closeModal(id){ bootstrap.Modal.getInstance(document.getElementById(id))?.hide(); }
function specLabel(k){
  const m = {display:'Display',processor:'Processor',ram:'RAM',storage:'Storage',rearCamera:'Rear Camera',frontCamera:'Front Camera',battery:'Battery',charging:'Charging Speed',os:'Operating System'};
  return m[k]||k;
}

/* ============ COMPARE ============ */
let compareSel = JSON.parse(sessionStorage.getItem('mh_compare')||'[]');
function persistCompare(){ sessionStorage.setItem('mh_compare', JSON.stringify(compareSel)); }
function toggleCompare(id,ev){
  ev?.stopPropagation();
  const i = compareSel.indexOf(id);
  if(i>-1) compareSel.splice(i,1);
  else {
    if(compareSel.length>=2){ toast('You can compare only 2 phones'); return; }
    compareSel.push(id);
  }
  persistCompare();
  document.querySelectorAll('.compare-card-btn').forEach(el=>{
    const pid = el.closest('.product-card')?.dataset.id;
    const active = compareSel.includes(pid);
    el.classList.toggle('active', active);
    const label = el.querySelector('span');
    if(label) label.textContent = active ? 'Selected' : 'Compare';
  });
  renderCompareBar();
  renderComparePage();
}
function renderCompareBar(){
  const bar = document.getElementById('compareBar'); if(!bar) return;
  bar.classList.toggle('show', compareSel.length>0);
  const slots = bar.querySelectorAll('.compare-slot');
  for(let i=0;i<2;i++){
    const id = compareSel[i];
    const p = id ? PRODUCTS.find(x=>x.id===id) : null;
    slots[i].innerHTML = p ? `<img src="${safeImg(p.image)}" alt="${p.name}" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMAGE}'">` : `<i class="bi bi-plus"></i>`;
  }
  bar.querySelector('.btn-mh').disabled = compareSel.length!==2;
}
function resetCompare(){
  compareSel=[]; persistCompare(); renderCompareBar(); renderComparePage();
  document.querySelectorAll('.compare-card-btn').forEach(el=>{
    el.classList.remove('active');
    const label = el.querySelector('span');
    if(label) label.textContent = 'Compare';
  });
}
function goCompare(){
  if(compareSel.length!==2){ toast('Please select exactly 2 phones'); return; }
  location.href = 'compare.html';
}
function openCompareModal(){ goCompare(); }
function compareRows(){
  return [
    ['Product Image','image'],['Product Name','name'],['Brand','brand'],['Price','priceFmt'],
    ['Display','specs.display'],['Processor','specs.processor'],['RAM','specs.ram'],['Storage','specs.storage'],
    ['Rear Camera','specs.rearCamera'],['Front Camera','specs.frontCamera'],['Battery','specs.battery'],
    ['Charging Speed','specs.charging'],['Operating System','specs.os']
  ];
}
function getCompareValue(obj,path){
  if(path==='priceFmt') return INR(obj.price);
  if(path==='image') return `<img src="${safeImg(obj.image)}" alt="${obj.name}" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMAGE}'">`;
  return path.split('.').reduce((o,k)=>o?.[k],obj);
}
function renderCompareTable(a,b){
  return `
    <div class="table-responsive compare-wrap">
      <table class="table compare-table align-middle mb-0">
        <thead><tr>
          <th>Specification</th>
          <td class="ph-head"><img src="${safeImg(a.image)}" alt="${a.name}" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMAGE}'"><div class="pd-brand">${a.brand}</div><div class="pd-name">${a.name}</div></td>
          <td class="ph-head"><img src="${safeImg(b.image)}" alt="${b.name}" onerror="this.onerror=null;this.src='${FALLBACK_PHONE_IMAGE}'"><div class="pd-brand">${b.brand}</div><div class="pd-name">${b.name}</div></td>
        </tr></thead>
        <tbody>
          ${compareRows().map(([label,path])=>{
            const va = getCompareValue(a,path), vb = getCompareValue(b,path);
            const diff = va!==vb ? 'diff' : '';
            return `<tr><th>${label}</th><td class="${diff}">${va}</td><td class="${diff}">${vb}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>`;
}
function renderComparePage(){
  const picker = document.getElementById('comparePicker');
  const result = document.getElementById('compareResult');
  if(!picker || !result) return;
  picker.innerHTML = PRODUCTS.map(p=>productCard(p)).join('');
  const selected = compareSel.map(id=>PRODUCTS.find(p=>p.id===id)).filter(Boolean);
  document.getElementById('compareCount').textContent = `${selected.length}/2 selected`;
  if(selected.length!==2){
    result.innerHTML = `<div class="compare-empty"><i class="bi bi-phone"></i><h3>Select exactly 2 smartphones</h3><p>Use the Compare buttons below, then press Compare Now to view a side-by-side table.</p></div>`;
    return;
  }
  const [a,b] = selected;
  result.innerHTML = renderCompareTable(a,b);
}
function showCompareOnPage(){
  if(compareSel.length!==2){ toast('Please select exactly 2 phones'); return; }
  renderComparePage();
  document.getElementById('compareResult')?.scrollIntoView({behavior:'smooth',block:'start'});
}

/* ============ RENDER LISTS ============ */
function renderProductsGrid(targetId, list){
  const t = document.getElementById(targetId); if(!t) return;
  t.innerHTML = list.length ? list.map(p=>productCard(p)).join('') :
    `<div class="col-12 text-center py-5 text-muted">No products match your filters.</div>`;
}

/* ============ FILTERS (products page) ============ */
function initProductsPage(){
  const grid = document.getElementById('productsGrid'); if(!grid) return;
  const search = document.getElementById('search');
  const brandChecks = document.querySelectorAll('[name="brand"]');
  const priceRange = document.getElementById('priceRange');
  const priceLabel = document.getElementById('priceLabel');
  const sortSel = document.getElementById('sortBy');

  function apply(){
    const q = (search.value||'').toLowerCase().trim();
    const brands = Array.from(brandChecks).filter(b=>b.checked).map(b=>b.value);
    const max = +priceRange.value;
    priceLabel.textContent = `Up to ${INR(max)}`;
    let list = PRODUCTS.filter(p=>{
      if(q && !(p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q))) return false;
      if(brands.length && !brands.includes(p.brand)) return false;
      if(p.price>max) return false;
      return true;
    });
    const s = sortSel.value;
    if(s==='low') list.sort((a,b)=>a.price-b.price);
    else if(s==='high') list.sort((a,b)=>b.price-a.price);
    else if(s==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
    renderProductsGrid('productsGrid', list);
    initReveal();
  }
  search.addEventListener('input',apply);
  brandChecks.forEach(b=>b.addEventListener('change',apply));
  priceRange.addEventListener('input',apply);
  sortSel.addEventListener('change',apply);
  apply();

  // preselect via URL ?brand=Apple
  const urlBrand = new URLSearchParams(location.search).get('brand');
  if(urlBrand){
    brandChecks.forEach(b=>{ b.checked = b.value===urlBrand; });
    apply();
  }
}

/* ============ HOME PAGE ============ */
function initHome(){
  const feat = document.getElementById('featuredGrid');
  if(feat){
    const list = ['iphone-16-pro','galaxy-s25-ultra','xiaomi-15','oneplus-13']
      .map(id=>PRODUCTS.find(p=>p.id===id));
    feat.innerHTML = list.map(p=>productCard(p)).join('');
  }
  const latest = document.getElementById('latestGrid');
  if(latest){
    const list = ['iphone-16','galaxy-s25','redmi-note','oneplus-nord']
      .map(id=>PRODUCTS.find(p=>p.id===id));
    latest.innerHTML = list.map(p=>productCard(p)).join('');
  }
}

/* ============ BRANDS PAGE ============ */
function initBrands(){
  ['Apple','Samsung','Xiaomi','OnePlus'].forEach(b=>{
    const el = document.getElementById('brand-'+b);
    if(el) el.innerHTML = PRODUCTS.filter(p=>p.brand===b).map(p=>productCard(p)).join('');
  });
}

/* ============ REVEAL ON SCROLL ============ */
function initReveal(){
  const els = document.querySelectorAll('.fade-up:not(.in)');
  const io = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.12});
  els.forEach(el=>io.observe(el));
}

/* ============ POINTER GLOW (product cards) ============ */
document.addEventListener('mousemove',e=>{
  const c = e.target.closest?.('.product-card'); if(!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx',(e.clientX-r.left)+'px');
  c.style.setProperty('--my',(e.clientY-r.top)+'px');
});

/* ============ CONTACT FORM ============ */
function handleContact(e){
  e.preventDefault();
  toast('Message sent! We will reply within 24h.');
  e.target.reset();
}

/* ============ INIT ============ */
document.addEventListener('DOMContentLoaded',()=>{
  renderCart();
  initHome();
  initProductsPage();
  initBrands();
  renderCompareBar();
  renderComparePage();
  initReveal();

  document.getElementById('cartOpenBtn')?.addEventListener('click',openCart);
  document.getElementById('cartCloseBtn')?.addEventListener('click',closeCart);
  document.getElementById('cartBackdrop')?.addEventListener('click',closeCart);
});
