'use strict';
const svg=(kind,color='currentColor')=>{const icons={bag:'<path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',back:'<path d="M19 12H5m6-6-6 6 6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',trash:'<path d="M4 7h16M6 7l1 13h10l1-13M9 7V4h6v3M10 11v6m4-6v6"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',check:'<path d="m5 12 4 4L19 6"/>',spark:'<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2L12 2Z"/>',truck:'<path d="M3 6h12v11H3zM15 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',shield:'<path d="M12 2 4 6v5c0 5 3.5 8.5 8 11 4.5-2.5 8-6 8-11V6l-8-4Z"/><path d="m9 12 2 2 4-4"/>',home:'<path d="m3 10 9-7 9 7v11H3V10Z"/><path d="M9 21v-7h6v7"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.6-8 8-8s8 3 8 8"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',pill:'<path d="m7 17 10-10a4 4 0 0 0-6-6L1 11a4 4 0 0 0 6 6Z" transform="translate(3 3)"/><path d="m9 9 6 6"/>'};return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[kind]||icons.spark}</svg>`};
const products=[
{id:'glow-serum',name:'গ্লো বুস্টার ফেস সিরাম',en:'Radiance Glow Serum',cat:'medicine',price:850,old:1050,tag:'বেস্ট সেলার',size:'৩০ মি.লি.',desc:'ত্বকের দৈনন্দিন যত্নে হালকা ও আরামদায়ক ফেস সিরাম।'},
{id:'sun-cream',name:'সান প্রোটেকশন ক্রিম',en:'Sun Protection Cream',cat:'medicine',price:600,old:750,tag:'জনপ্রিয়',size:'৫০ গ্রাম',desc:'প্রতিদিনের স্কিনকেয়ার রুটিনে ব্যবহার উপযোগী সান কেয়ার ক্রিম। প্রকৃত লেবেল দেখুন।'},
{id:'skin-lotion',name:'ময়েশ্চারাইজিং লোশন',en:'Hydrating Body Lotion',cat:'medicine',price:450,old:550,tag:'নতুন',size:'২০০ মি.লি.',desc:'ত্বককে ময়েশ্চারাইজড রাখতে দৈনন্দিন ব্যবহারের লোশন।'},
{id:'care-tablet',name:'স্কিন কেয়ার ট্যাবলেট',en:'Wellness Tablet',cat:'medicine',price:270,old:320,size:'১০ টি',desc:'এটি একটি নমুনা প্রোডাক্ট। ওষুধ ব্যবহারের আগে চিকিৎসক বা ফার্মাসিস্টের পরামর্শ নিন।'},
{id:'facial-machine',name:'ফেসিয়াল কেয়ার মেশিন',en:'Facial Beauty Device',cat:'machinery',price:3950,old:4500,tag:'বেস্ট সেলার',size:'১ সেট',desc:'বিউটি পার্লার ও ব্যক্তিগত ফেসিয়াল কেয়ারের জন্য ডেমো বিউটি ডিভাইস।'},
{id:'nano-steamer',name:'ন্যানো ফেস স্টিমার',en:'Nano Face Steamer',cat:'machinery',price:1850,old:2200,tag:'জনপ্রিয়',size:'১ পিস',desc:'স্কিনকেয়ার রুটিনে ব্যবহারের উপযোগী ডেমো ফেস স্টিমার।'},
{id:'skin-scrubber',name:'আল্ট্রাসনিক স্কিন স্ক্রাবার',en:'Skin Scrubber',cat:'machinery',price:2450,old:2800,tag:'নতুন',size:'১ পিস',desc:'বিউটি কেয়ার সেশনের জন্য হ্যান্ডহেল্ড স্কিন কেয়ার ডিভাইসের ডেমো।'},
{id:'led-mask',name:'এলইডি ফেসিয়াল মাস্ক',en:'LED Beauty Mask',cat:'machinery',price:5200,old:5900,size:'১ সেট',desc:'আধুনিক বিউটি কেয়ার রুটিনে ব্যবহারের জন্য উদাহরণস্বরূপ এলইডি মাস্ক।'}];
// Osud v6: the catalog contains base products; additional sizes are independent cart SKUs.
const storefrontProducts = products.slice();
const variantsByBase = new Map(storefrontProducts.map(p=>[p.id,[p]]));
const variantConfig = window.OSUD_VARIANTS || {};
for (const base of storefrontProducts) {
  const entries = variantConfig[base.id];
  if (!Array.isArray(entries)) continue;
  for (const item of entries) {
    if (!item || typeof item.id !== 'string' || !/^[a-z0-9-]+$/.test(item.id) || products.some(p=>p.id===item.id) || typeof item.size !== 'string' || !item.size.trim() || !Number.isFinite(item.price) || item.price <= 0) continue;
    const sku={...base,id:item.id,baseId:base.id,imageId:base.id,size:item.size.trim(),price:item.price,old:Number.isFinite(item.old)&&item.old>=item.price?item.old:item.price};
    products.push(sku); variantsByBase.get(base.id).push(sku);
  }
}

const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const digits=s=>String(s??'').replace(/[০-৯]/g,c=>String('০১২৩৪৫৬৭৮৯'.indexOf(c)));
const safeNumber=n=>Number.isFinite(Number(n))&&Number(n)>=0?Number(n):0;
const money=n=>'৳'+safeNumber(n).toLocaleString('bn-BD',{maximumFractionDigits:0});
const MAX_QTY=99;
const safeQty=n=>{const s=digits(n).trim();if(!/^\d+$/.test(s))return 0;const v=Number(s);return Number.isSafeInteger(v)&&v>0?Math.min(v,MAX_QTY):0};
const formatQty=n=>safeQty(n).toLocaleString('bn-BD');
const load=(k,f='')=>{try{return localStorage.getItem(k)??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const cats={medicine:'মেডিসিন ও স্কিনকেয়ার',machinery:'বিউটি মেশিনারিজ'};
const codes=['S10','A20'];
const readCart=()=>{try{const x=JSON.parse(load('db_cart','{}'));return Object.fromEntries(products.map(p=>[p.id,safeQty(x?.[p.id])]).filter(([,n])=>n))}catch{return {}}};
let cart=readCart(),coupon=codes.includes(load('db_coupon'))?load('db_coupon'):'',query='',shipping='inside',checkoutPayment='cod';
const cartItems=()=>products.filter(p=>safeQty(cart[p.id])>0);
const count=()=>cartItems().reduce((s,p)=>s+safeQty(cart[p.id]),0);
const subtotal=()=>cartItems().reduce((s,p)=>s+p.price*safeQty(cart[p.id]),0);
const discount=()=>codes.includes(coupon)?Math.round(subtotal()*.1):0;
const delivery=()=>shipping==='inside'?80:130;
const persist=()=>{save('db_cart',JSON.stringify(cart));save('db_coupon',coupon)};
const route=()=>{try{return decodeURIComponent(location.hash.slice(1)||'/')}catch{return '/'}};
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function add(id,n=1){if(!products.some(p=>p.id===id))return;const q=safeQty(n)||1;const old=safeQty(cart[id]);if(old>=MAX_QTY){toast('সর্বোচ্চ ৯৯টি যোগ করা যাবে');return}cart[id]=Math.min(MAX_QTY,old+q);persist();render();motionCartFeedback();toast('পণ্যটি কার্টে যোগ হয়েছে ✓')}
function adjust(id,step){if(!products.some(p=>p.id===id)||!Number.isInteger(step))return;const q=Math.min(MAX_QTY,safeQty(cart[id])+step);if(q<=0)delete cart[id];else cart[id]=q;persist();render()}
function navigate(r){if(route()===r)render();else location.hash=r;window.scrollTo(0,0)}
function imageError(img){const id=img.dataset.imageId;if(img.dataset.stage==='local'){img.dataset.stage='remote';img.src='https://raw.githubusercontent.com/mdakbarhossain1/Dhaka-Beauty-Demo/main/assets/'+id+'.webp'}else if(img.dataset.stage==='remote'){img.dataset.stage='fallback';img.src='assets/'+id+'.svg'}else img.onerror=null}
function art(p,cls='product-photo'){const id=p.imageId||p.id;return `<img class="${cls}" src="assets/${id}.webp" data-image-id="${id}" data-stage="local" onerror="imageError(this)" alt="${esc(p.name)}" loading="lazy" decoding="async">`}
function logo(){return `<a href="#/" class="logo" aria-label="osud.com হোম"><span class="logo-ornament">✦ ❀ ✧</span><span class="logo-main">osud.com</span><span class="logo-bottom">BEAUTY & CARE</span></a>`}
function header(){return `<div class="announcement">${svg('spark')} সুন্দর থাকুন, নিজের যত্ন নিন ${svg('spark')}</div><header class="site-header"><div class="container header-inner"><button class="icon-button mobile-menu" aria-label="মেনু" aria-expanded="false" onclick="toggleMenu(this)">${svg('menu')}</button>${logo()}<nav class="desktop-nav"><a href="#/">হোম</a><a href="#/category/medicine">মেডিসিন</a><a href="#/category/machinery">মেশিনারিজ</a><a href="#/catalog">সব প্রোডাক্ট</a></nav><div class="header-actions"><button class="icon-button" aria-label="সার্চ" onclick="toggleSearch()">${svg('search')}</button><a href="#/cart" class="icon-button" aria-label="কার্ট, ${count()} টি পণ্য">${svg('bag')}<span class="cart-count">${count()}</span></a></div></div><form class="header-search container" id="header-search" onsubmit="searchProducts(event)"><input id="site-search" placeholder="প্রোডাক্ট খুঁজুন..." aria-label="প্রোডাক্ট খুঁজুন" value="${esc(query)}"><button>খুঁজুন</button></form><nav class="mobile-nav"><a href="#/">হোম</a><a href="#/category/medicine">মেডিসিন ও স্কিনকেয়ার</a><a href="#/category/machinery">বিউটি মেশিনারিজ</a><a href="#/catalog">সব প্রোডাক্ট</a></nav></header>`}
function toggleMenu(b){const open=document.body.classList.toggle('menu-open');b.setAttribute('aria-expanded',String(open))}
function toggleSearch(){const f=$('header-search');if(f.classList.toggle('visible'))$('site-search').focus()}
function searchProducts(e){e.preventDefault();query=$('site-search').value.trim();navigate('/catalog')}
function footer(){return `<footer class="footer"><div class="container footer-grid"><div>${logo()}<p>সৌন্দর্য, যত্ন ও ভালোবাসার ছোট্ট ঠিকানা। ক্লায়েন্ট প্রিভিউয়ের জন্য ডেমো ওয়েবসাইট।</p></div><div><h3>কুইক লিংক</h3><a href="#/">হোম</a><a href="#/catalog">সব প্রোডাক্ট</a><a href="#/cart">শপিং কার্ট</a></div><div><h3>ক্যাটাগরি</h3><a href="#/category/medicine">মেডিসিন ও স্কিনকেয়ার</a><a href="#/category/machinery">বিউটি মেশিনারিজ</a></div></div><div class="footer-bottom">© ${new Date().getFullYear()} osud.com · Demo storefront</div></footer>`}
function mobileBottom(){const r=route(),tab=(href,label,ic,active)=>`<a href="#${href}" class="${active?'active':''}" ${active?'aria-current="page"':''}>${svg(ic)}<span>${label}</span>${href==='/cart'&&count()?`<b class="nav-count">${count()}</b>`:''}</a>`;return `<nav class="bottom-nav" aria-label="মোবাইল নেভিগেশন">${tab('/','হোম','home',r==='/')}${tab('/catalog','প্রোডাক্ট','grid',r==='/catalog'||r.startsWith('/category'))}${tab('/cart','কার্ট','bag',r==='/cart')}${tab('/checkout','চেকআউট','user',r==='/checkout')}</nav>`}
function crumb(items){return `<nav class="breadcrumbs"><a href="#/">হোম</a>${items.map(x=>`<span>/</span>${x.url?`<a href="${x.url}">${esc(x.label)}</a>`:`<strong>${esc(x.label)}</strong>`}`).join('')}</nav>`}
function productCard(p){return `<article class="product-card"><a class="product-image" href="#/product/${p.id}">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}${art(p)}</a><div class="product-card-body"><span class="product-caption">${p.cat==='medicine'?'SKINCARE & WELLNESS':'BEAUTY TECHNOLOGY'}</span><a class="product-title" href="#/product/${p.id}">${p.name}</a><div class="product-size">${p.size}</div><div class="price-row"><strong>${money(p.price)}</strong>${p.old>p.price?`<del>${money(p.old)}</del><span class="mini-save">${Math.round((p.old-p.price)/p.old*100)}% ছাড়</span>`:''}</div><button class="btn btn-card" type="button" data-osud-product="${p.id}" onclick="openQuickOrder('${p.id}')">${svg('bag','#fff')} অর্ডার করুন</button></div></article>`}
// Category illustrations are local inline SVGs; no image requests or external dependencies.
function categoryCard(cat,label,en){
  const medicine=cat==='medicine';
  const illustration=medicine
    ? `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="7" y="16" width="28" height="38" rx="7" fill="#fffaf4" stroke="#a65e65" stroke-width="1.5"/><rect x="10" y="9" width="22" height="10" rx="3" fill="#a65e65"/><path d="M10 13h22" stroke="#f4c7c7" stroke-width="1.5"/><rect x="7.8" y="28" width="26.4" height="16" fill="#f3d2d2"/><path d="M21 31v10m-5-5h10" stroke="#a65e65" stroke-width="2.5" stroke-linecap="round"/><g transform="rotate(39 45 42)"><rect x="37" y="24" width="16" height="34" rx="8" fill="#fffaf4" stroke="#a65e65" stroke-width="1.5"/><path d="M37.8 41h14.4v9a7.2 7.2 0 0 1-14.4 0Z" fill="#c67d83"/><path d="M41 31v5" stroke="#eac5c3" stroke-width="2" stroke-linecap="round"/></g><path d="M48 8v10m-5-5h10" stroke="#b66f76" stroke-width="1.5" stroke-linecap="round"/></svg>`
    : `<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="6" y="10" width="44" height="37" rx="7" fill="#fffaf0" stroke="#95713d" stroke-width="1.5"/><rect x="11" y="15" width="34" height="22" rx="3" fill="#e4d4b3"/><path d="M15 28h5l3-7 5 12 4-8 3 3h6" stroke="#94703c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15" cy="42" r="1.8" fill="#a7844d"/><circle cx="21" cy="42" r="1.8" fill="#d9bd87"/><path d="M16 47v5h24v-5" stroke="#95713d" stroke-width="1.5" stroke-linecap="round"/><rect x="13" y="52" width="30" height="4" rx="2" fill="#bfa06b"/><g transform="rotate(21 51 40)"><rect x="46" y="24" width="10" height="29" rx="5" fill="#fffaf0" stroke="#95713d" stroke-width="1.5"/><rect x="47" y="24" width="8" height="9" rx="3" fill="#bfa06b"/><path d="M51 40v5" stroke="#95713d" stroke-width="1.5" stroke-linecap="round"/></g><path d="M56 7v8m-4-4h8" stroke="#b59056" stroke-width="1.5" stroke-linecap="round"/></svg>`;
  return `<button type="button" class="osud-category" data-osud-category="${cat}" aria-pressed="${homeCategory===cat}" onclick="setHomeCategory('${cat}')"><span class="osud-category-icon">${illustration}</span><span class="osud-category-copy"><span class="osud-category-name">${label}</span><span class="osud-category-en" lang="en">${en}</span></span><span class="osud-category-arrow" aria-hidden="true">${svg('arrow')}<span class="osud-category-check">${svg('check')}</span></span></button>`;
}
function homeProducts(){
  const visible=storefrontProducts.filter(p=>!homeCategory||p.cat===homeCategory);
  return `<div class="osud-list-heading"><h1 id="osud-product-heading">${homeCategory?cats[homeCategory]:'সব প্রোডাক্ট'}</h1><span>${visible.length.toLocaleString('bn-BD')} টি পণ্য</span>${homeCategory?'<button type="button" class="osud-reset" onclick="setHomeCategory()">সব দেখুন</button>':''}</div>
      <div class="product-grid">${visible.map(productCard).join('')}</div>`;
}
function home(){
  return `<main class="osud-home container">
    <nav class="osud-categories" aria-label="প্রোডাক্ট ক্যাটাগরি">
      ${categoryCard('medicine','মেডিসিন','Medicine')}
      ${categoryCard('machinery','মেশিনারিজ','Machinery')}
    </nav>
    <section class="osud-products" aria-labelledby="osud-product-heading">${homeProducts()}</section>
  </main>`;
}
function catalog(cat){const title=cat?cats[cat]:'সব প্রোডাক্ট';return `<main class="container page-content">${crumb([{label:title}])}<div class="catalog-banner"><h1>${title}</h1><p>আপনার পছন্দের প্রোডাক্টটি বেছে নিন</p></div><div class="catalog-bar"><div class="category-pills"><a class="pill ${!cat?'selected':''}" href="#/catalog">সবগুলো</a><a class="pill ${cat==='medicine'?'selected':''}" href="#/category/medicine">মেডিসিন</a><a class="pill ${cat==='machinery'?'selected':''}" href="#/category/machinery">মেশিনারিজ</a></div><label class="catalog-search">${svg('search')}<input aria-label="প্রোডাক্ট খুঁজুন" placeholder="প্রোডাক্ট খুঁজুন" value="${esc(query)}" oninput="query=this.value;updateCatalog()"></label></div><div id="catalog-results">${catalogResults(cat)}</div></main>`}
function catalogResults(cat){const filtered=storefrontProducts.filter(p=>(!cat||p.cat===cat)&&`${p.name} ${p.en}`.toLowerCase().includes(query.toLowerCase()));return `<p class="results-count">${filtered.length.toLocaleString('bn-BD')} টি প্রোডাক্ট পাওয়া গেছে</p><div class="product-grid">${filtered.map(productCard).join('')}</div>${filtered.length?'':'<div class="empty-state">কোনো প্রোডাক্ট পাওয়া যায়নি।</div>'}`}
function updateCatalog(){const r=route();const cat=r.startsWith('/category/')?r.split('/')[2]:null;if($('catalog-results'))$('catalog-results').innerHTML=catalogResults(cat)}
function productPage(p){return `<main class="container page-content">${crumb([{label:cats[p.cat],url:'#/category/'+p.cat},{label:p.name}])}<div class="detail-grid"><div><div class="detail-visual" id="detail-image">${art(p)}</div><div class="detail-thumbnails"><button aria-label="মূল ছবি" onclick="zoom(false)">${art(p)}</button><button aria-label="বড় ছবি" onclick="zoom(true)">${art(p)}</button></div></div><div class="detail-copy"><span class="stock-status">ডেমো প্রোডাক্ট · নমুনা স্টক</span><h1>${p.name}</h1><p class="english-name">${p.en}</p><div class="price-row"><strong>${money(p.price)}</strong><del>${money(p.old)}</del></div><p>${p.desc}</p><div class="product-meta"><span>সাইজ / পরিমাণ</span><strong>${p.size}</strong></div><div class="product-meta"><span>ক্যাটাগরি</span><strong>${cats[p.cat]}</strong></div><button class="btn btn-primary wide" data-osud-product="${p.id}" onclick="openQuickOrder('${p.id}')">অর্ডার করুন ${svg('arrow','#fff')}</button><p class="demo-hint">* পণ্যের ছবি, মূল্য ও স্টক সবই ডেমোর নমুনা তথ্য।</p></div></div><section class="related-section"><h2>আরও পছন্দ হতে পারে</h2><div class="product-grid">${storefrontProducts.filter(x=>x.cat===p.cat&&x.id!==(p.baseId||p.id)).map(productCard).join('')}</div></section></main>`}
function zoom(yes){$('detail-image')?.classList.toggle('zoomed',yes)}
function emptyCart(){return `<div class="empty-cart">${svg('bag')}<h2>আপনার কার্টটি এখন খালি</h2><p>পছন্দের কিছু প্রোডাক্ট যোগ করে শপিং শুরু করুন।</p><a href="#/" class="btn btn-primary">শপিং করুন ${svg('arrow','#fff')}</a></div>`}
function summary(checkout=false){return `<aside class="order-summary"><h2>অর্ডার সামারি</h2><div class="summary-line"><span>পণ্যের মূল্য</span><strong>${money(subtotal())}</strong></div><div class="summary-line"><span>কুপন ডিসকাউন্ট</span><strong>− ${money(discount())}</strong></div>${checkout?`<div class="summary-line"><span>ডেলিভারি চার্জ</span><strong>${money(delivery())}</strong></div>`:'<div class="summary-line"><span>ডেলিভারি চার্জ</span><small>চেকআউটে হিসাব হবে</small></div>'}<div class="coupon-box"><label for="coupon-input">কুপন কোড</label><div class="coupon-row"><input id="coupon-input" placeholder="কুপন কোড লিখুন" value="${esc(coupon)}"><button type="button" onclick="applyCoupon()">প্রয়োগ</button></div><div class="coupon-chips"><button type="button" onclick="setCoupon('S10')">S10</button><button type="button" onclick="setCoupon('A20')">A20</button>${coupon?'<button type="button" onclick="removeCoupon()">সরান ×</button>':''}</div><small>ডেমো: দুইটি কোডেই ১০% ছাড়</small></div><div class="summary-line grand-total"><strong>মোট</strong><strong>${money(subtotal()-discount()+(checkout?delivery():0))}</strong></div>${checkout?'':'<a class="btn btn-primary wide" href="#/checkout">চেকআউট করুন '+svg('arrow','#fff')+'</a>'}</aside>`}
function setCoupon(code){if(!codes.includes(code))return;coupon=code;persist();if($('checkout-form'))refreshCheckoutSummary();else render();toast('১০% কুপন ডিসকাউন্ট যুক্ত হয়েছে ✓')}
function removeCoupon(){coupon='';persist();if($('checkout-form'))refreshCheckoutSummary();else render();toast('কুপন সরানো হয়েছে')}
function applyCoupon(){const code=($('coupon-input')?.value||'').trim().toUpperCase();if(!codes.includes(code)){toast('ভুল কুপন কোড। S10 অথবা A20 লিখুন।');return}setCoupon(code)}
function cartPage(){return `<main class="container page-content">${crumb([{label:'শপিং কার্ট'}])}<h1>আপনার শপিং কার্ট (${count().toLocaleString('bn-BD')} টি)</h1>${count()?`<div class="checkout-grid"><div class="cart-list">${cartItems().map(p=>`<article class="cart-item"><a class="cart-thumb" href="#/product/${p.id}">${art(p)}</a><div class="cart-item-info"><a class="cart-name" href="#/product/${p.id}">${p.name}</a><span>${esc(p.size)}</span><strong>${money(p.price)}</strong><div class="quantity-selector"><button type="button" aria-label="কম করুন" onclick="adjust('${p.id}',-1)">${svg('minus')}</button><span>${formatQty(cart[p.id])}</span><button type="button" aria-label="বাড়ান" onclick="adjust('${p.id}',1)">${svg('plus')}</button></div></div><div class="cart-item-end"><button type="button" class="icon-button" aria-label="মুছে ফেলুন" onclick="adjust('${p.id}',-${safeQty(cart[p.id])})">${svg('trash')}</button><strong>${money(p.price*safeQty(cart[p.id]))}</strong></div></article>`).join('')}<a class="continue-shopping" href="#/">${svg('back')} আরও শপিং করুন</a></div>${summary()}</div>`:emptyCart()}</main>`}
const paymentOptions=[['cod','ক্যাশ অন ডেলিভারি','পণ্য হাতে পেয়ে পেমেন্ট করুন','৳'],['bkash','বিকাশ (bKash)','মোবাইল ব্যাংকিং','bKash'],['nagad','নগদ (Nagad)','মোবাইল ব্যাংকিং','নগদ'],['bank','ব্যাংক ট্রান্সফার','ব্যাংকের মাধ্যমে পেমেন্ট','BANK'],['card','কার্ড পেমেন্ট','ডেবিট / ক্রেডিট কার্ড','VISA']];
function checkoutSummary(){return summary(true)+`<div class="checkout-mini-list"><h3>আপনার পণ্য</h3>${cartItems().map(p=>`<div><span>${p.name} · ${esc(p.size)} × ${formatQty(cart[p.id])}</span><strong>${money(p.price*safeQty(cart[p.id]))}</strong></div>`).join('')}</div>`}
function checkoutPage(){if(!count())return `<main class="container page-content">${emptyCart()}</main>`;return `<main class="container page-content checkout-page">${crumb([{label:'কার্ট',url:'#/cart'},{label:'চেকআউট'}])}<h1>চেকআউট</h1><div class="checkout-steps">১. কার্ট <span>→</span> <strong>২. তথ্য ও পেমেন্ট</strong> <span>→</span> ৩. নিশ্চিতকরণ</div><form id="checkout-form" class="checkout-grid" onsubmit="placeOrder(event)"><div><section class="form-panel"><h2>১. ডেলিভারি তথ্য</h2><div class="form-grid"><label>আপনার নাম *<input name="customer" required minlength="2" autocomplete="name" placeholder="সম্পূর্ণ নাম"></label><label>মোবাইল নম্বর *<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="01XXXXXXXXX" pattern="01[0-9০-৯]{9}"></label><label class="full">সম্পূর্ণ ঠিকানা *<textarea name="address" rows="3" required autocomplete="street-address" placeholder="বাসা, রোড, এলাকা"></textarea></label><label>জেলা / শহর *<input name="city" required autocomplete="address-level2" placeholder="যেমন: ঢাকা"></label><label>পোস্ট কোড (ঐচ্ছিক)<input name="zip" autocomplete="postal-code"></label></div><h3>ডেলিভারি এরিয়া</h3><div class="delivery-options"><label><input type="radio" name="shipping" value="inside" ${shipping==='inside'?'checked':''} onchange="setShipping(this.value)"> ঢাকার ভিতরে ${money(80)}</label><label><input type="radio" name="shipping" value="outside" ${shipping==='outside'?'checked':''} onchange="setShipping(this.value)"> ঢাকার বাইরে ${money(130)}</label></div></section><section class="form-panel"><h2>২. পেমেন্ট পদ্ধতি</h2><p>ডেমোতে আপনার পছন্দের মাধ্যমটি নির্বাচন করুন</p><div class="payment-options">${paymentOptions.map(([v,n,d,m])=>`<label class="payment-tile"><input type="radio" name="payment" value="${v}" ${checkoutPayment===v?'checked':''} onchange="checkoutPayment=this.value"><span class="payment-mark ${v}">${m}</span><span><strong>${n}</strong><small>${d}</small></span></label>`).join('')}</div><p class="payment-notice">${svg('shield')} ডেমো মোড: বাস্তব লেনদেন বা কার্ডের তথ্য নেওয়া হবে না।</p></section><label class="form-note"><input type="checkbox" required> আমি বুঝেছি এটি একটি ডেমো অর্ডার; কোনো বাস্তব পেমেন্ট হবে না।</label><button type="submit" class="btn btn-primary wide place-order">ডেমো অর্ডার কনফার্ম করুন ${svg('arrow','#fff')}</button></div><div id="checkout-summary">${checkoutSummary()}</div></form><div class="checkout-mobile-total"><div><small>মোট পরিশোধযোগ্য</small><strong id="checkout-mobile-amount">${money(subtotal()-discount()+delivery())}</strong></div><button class="btn btn-primary" type="button" onclick="$('checkout-form').requestSubmit()">অর্ডার কনফার্ম</button></div></main>`}
function setShipping(value){shipping=value==='outside'?'outside':'inside';refreshCheckoutSummary()}
function refreshCheckoutSummary(){if($('checkout-summary'))$('checkout-summary').innerHTML=checkoutSummary();if($('checkout-mobile-amount'))$('checkout-mobile-amount').textContent=money(subtotal()-discount()+delivery())}
function placeOrder(e){e.preventDefault();if(!count()||!e.target.reportValidity())return;const fd=new FormData(e.target),phone=digits(fd.get('phone')).trim();if(!/^01\d{9}$/.test(phone)){toast('সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন');return}const payment=String(fd.get('payment'));if(!paymentOptions.some(p=>p[0]===payment))return;shipping=fd.get('shipping')==='outside'?'outside':'inside';const order={customer:String(fd.get('customer')).trim().slice(0,100),payment,total:subtotal()-discount()+delivery(),items:cartItems().map(p=>({name:p.name,size:p.size,qty:safeQty(cart[p.id])})),orderNo:'OS-'+Math.floor(100000+Math.random()*900000)};try{sessionStorage.setItem('osud_demo_order',JSON.stringify(order))}catch{}cart={};coupon='';persist();navigate('/success')}
function successPage(){let o;try{o=JSON.parse(sessionStorage.getItem('osud_demo_order'))}catch{}if(!o)return `<main class="container page-content">${emptyCart()}</main>`;return `<main class="container page-content"><div class="success-card"><div class="success-icon">${svg('check','#fff')}</div><span>ORDER CONFIRMED · DEMO</span><h1>ধন্যবাদ, ${esc(o.customer)}!</h1><p>আপনার ডেমো অর্ডারটি সফলভাবে তৈরি হয়েছে। কোনো বাস্তব অর্ডার জমা হয়নি বা টাকা কাটা হয়নি।</p><div class="success-data"><div><span>অর্ডার নম্বর</span><strong>${esc(o.orderNo)}</strong></div><div><span>পেমেন্ট পদ্ধতি</span><strong>${esc(paymentOptions.find(p=>p[0]===o.payment)?.[1]||'')}</strong></div><div><span>মোট</span><strong>${money(o.total)}</strong></div></div><a href="#/" class="btn btn-primary">হোমে ফিরে যান ${svg('arrow','#fff')}</a></div></main>`}
function render(){document.body.classList.remove('menu-open');const r=route();let page,title='সব প্রোডাক্ট';if(r==='/')page=home();else if(r==='/catalog')page=catalog();else if(r.startsWith('/category/')){const cat=r.split('/')[2];page=catalog(Object.hasOwn(cats,cat)?cat:null)}else if(r.startsWith('/product/')){const p=products.find(p=>p.id===r.split('/')[2]);page=p?productPage(p):catalog();if(p)title=p.name}else if(r==='/cart'){page=cartPage();title='কার্ট'}else if(r==='/checkout'){page=checkoutPage();title='চেকআউট'}else if(r==='/success'){page=successPage();title='অর্ডার নিশ্চিত'}else page=home();$('app').innerHTML=header()+page+footer()+mobileBottom();document.title=title+' — osud.com';motionRoute(r)}
// Osud v6: home filter and accessible, mobile-first quick-order bottom sheet.
let homeCategory = '';
let quickState = null;
let quickOrigin = null;
function setHomeCategory(cat=''){
  if (cat && !['medicine','machinery'].includes(cat)) return;
  homeCategory = homeCategory===cat?'':cat;
  const section=document.querySelector('.osud-home .osud-products');
  if(section){
    document.querySelectorAll('[data-osud-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.osudCategory===homeCategory)));
    section.innerHTML=homeProducts();
    motionProducts(section);
  }else render();
  const next = document.querySelector('[data-osud-category="'+cat+'"]') || document.getElementById('osud-product-heading');
  if(next){if(next.tagName==='H1')next.tabIndex=-1;next.focus({preventScroll:true});}
}
function quickDialog(){
  let dialog=$('osud-quick-order');
  if(dialog)return dialog;
  dialog=document.createElement('dialog');
  dialog.id='osud-quick-order';dialog.className='osud-dialog';
  dialog.setAttribute('aria-labelledby','osud-quick-title');
  dialog.innerHTML='<div class="osud-sheet"><div class="osud-sheet-head"><h2 id="osud-quick-title">অর্ডার করুন</h2><button type="button" class="osud-close" data-osud-action="close" aria-label="বন্ধ করুন">×</button></div><div id="osud-quick-content" class="osud-sheet-body"></div></div>';
  document.body.append(dialog);
  dialog.addEventListener('click',e=>{
    if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();return;}
    const button=e.target.closest('[data-osud-action]');if(!button)return;
    const action=button.dataset.osudAction;
    if(action==='close')dialog.close();
    if(action==='minus')setQuickQty(quickState.qty-1);
    if(action==='plus')setQuickQty(quickState.qty+1);
    if(action==='cart'||action==='checkout')submitQuickOrder(action==='checkout');
  });
  dialog.addEventListener('change',e=>{
    if(e.target.name==='osud-size'){
      const chosen=quickState.options.find(p=>p.id===e.target.value);
      if(chosen){quickState.selected=chosen;setQuickQty(quickState.qty);}
    }
    if(e.target.id==='osud-qty')setQuickQty(safeQty(e.target.value)||1);
  });
  dialog.addEventListener('close',()=>{
    // Native dialog close restores focus; fallback covers the app rerender after add-to-cart.
    if(dialog.open)return;
    document.body.classList.remove('osud-modal-open');
    const origin=quickOrigin;quickState=null;quickOrigin=null;
    if(origin && location.hash===origin.hash){
      const button=document.querySelector('[data-osud-product="'+origin.id+'"]');
      if(button)button.focus({preventScroll:true});
    }
  });
  return dialog;
}
function openQuickOrder(id){
  const product=products.find(p=>p.id===id);if(!product)return;
  const baseId=product.baseId||product.id;
  const options=variantsByBase.get(baseId)||[product];
  quickState={options,selected:product,qty:1};quickOrigin={id:baseId,hash:location.hash};
  const dialog=quickDialog();
  const p=product;
  $('osud-quick-content').innerHTML=
    '<div class="osud-quick-product">'+art(p,'osud-quick-image')+'<div><h3>'+esc(p.name)+'</h3><p>'+esc(p.en)+'</p><strong id="osud-unit-price"></strong></div></div>'+
    '<fieldset class="osud-size-field"><legend>সাইজ / পরিমাণ</legend><div class="osud-size-options">'+options.map(o=>'<label class="osud-size-option"><input type="radio" name="osud-size" value="'+esc(o.id)+'" '+(o.id===p.id?'checked':'')+'><span>'+esc(o.size)+'</span></label>').join('')+'</div></fieldset>'+
    '<div class="osud-qty-row"><label for="osud-qty">কতটি নেবেন?</label><div class="osud-qty-control"><button type="button" data-osud-action="minus" aria-label="কম করুন">−</button><input id="osud-qty" type="text" inputmode="numeric" maxlength="2" value="১" aria-label="পণ্যের সংখ্যা"><button type="button" data-osud-action="plus" aria-label="বাড়ান">+</button></div></div>'+
    '<div class="osud-quick-total"><div><span>পণ্যের মোট মূল্য</span><small>ডেলিভারি ও কুপন চেকআউটে হিসাব হবে</small></div><strong id="osud-quick-total" aria-live="polite"></strong></div><p id="osud-quick-limit" class="osud-limit" role="status" hidden></p>'+
    '<div class="osud-quick-actions"><button type="button" class="osud-add" data-osud-action="cart">'+svg('bag')+' কার্টে যোগ</button><button type="button" class="osud-order" data-osud-action="checkout">অর্ডার করুন '+svg('arrow','#fff')+'</button></div><p class="osud-demo-note">ডেমো অর্ডার — কোনো বাস্তব পেমেন্ট হবে না।</p>';
  setQuickQty(1);
  if(!dialog.open){dialog.showModal();document.body.classList.add('osud-modal-open');}
}
function setQuickQty(value){
  if(!quickState)return;
  const p=quickState.selected;
  const available=Math.max(0,MAX_QTY-safeQty(cart[p.id]));
  quickState.qty=available?Math.min(available,Math.max(1,safeQty(value)||1)):0;
  $('osud-qty').value=quickState.qty.toLocaleString('bn-BD');$('osud-qty').disabled=!available;
  $('osud-unit-price').textContent=money(p.price);
  $('osud-quick-total').textContent=money(p.price*quickState.qty);
  const dialog=$('osud-quick-order');
  dialog.querySelector('[data-osud-action="minus"]').disabled=quickState.qty<=1;
  dialog.querySelector('[data-osud-action="plus"]').disabled=quickState.qty>=available;
  for(const action of ['cart','checkout'])dialog.querySelector('[data-osud-action="'+action+'"]').disabled=!available;
  const limit=$('osud-quick-limit');limit.hidden=available===MAX_QTY;
  limit.textContent=available?'কার্টে এই সাইজের '+safeQty(cart[p.id]).toLocaleString('bn-BD')+'টি আছে; আরও '+available.toLocaleString('bn-BD')+'টি যোগ করা যাবে।':'এই সাইজের সর্বোচ্চ ৯৯টি কার্টে আছে।';
}
function submitQuickOrder(goToCheckout){
  if(!quickState)return;
  setQuickQty($('osud-qty').value);
  const {selected,qty}=quickState;if(!qty)return;
  $('osud-quick-order').close();
  add(selected.id,qty);
  if(goToCheckout)navigate('/checkout');
}
window.addEventListener('hashchange',()=>{const dialog=$('osud-quick-order');if(dialog?.open)dialog.close();});


// V6.2 motion: progressive enhancement, never blocks shopping or focus.
const motionEase='cubic-bezier(.22,1,.36,1)';
let lastMotionRoute=null;
const motionAllowed=()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function motionIn(el,dy=10,delay=0,duration=280){
  if(!el||!motionAllowed()||typeof el.animate!=='function')return;
  el.animate([{opacity:.25,transform:`translateY(${dy}px)`},{opacity:1,transform:'translateY(0)'}],{duration,delay,easing:motionEase,fill:'backwards'});
}
function motionProducts(root){
  if(!root||!motionAllowed())return;
  motionIn(root.querySelector('.osud-list-heading'),5,0,220);
  [...root.querySelectorAll('.product-card')].filter(el=>{const r=el.getBoundingClientRect();return r.top<innerHeight+100&&r.bottom>0}).slice(0,8).forEach((el,i)=>motionIn(el,12,Math.min(i,5)*35,300));
}
function motionRoute(r){
  if(lastMotionRoute===r)return;
  lastMotionRoute=r;
  if(!motionAllowed())return;
  if(r==='/'){
    document.querySelectorAll('.osud-category').forEach((el,i)=>motionIn(el,10,i*55,340));
    motionProducts(document.querySelector('.osud-products'));
  }else{
    motionIn(document.querySelector('main h1'),6,0,250);
  }
}
function motionCartFeedback(){
  if(!motionAllowed())return;
  document.querySelectorAll('.cart-count,.nav-count').forEach(el=>el.animate?.([{transform:'scale(1)'},{transform:'scale(1.25)',offset:.4},{transform:'scale(1)'}],{duration:280,easing:motionEase}));
}
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);render()});render();
