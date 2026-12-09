/* =========================================================
   AURA & ESSENCE — storefront logic (vanilla JS)
   Modules: data · state · catalog · quick view · cart · quiz · checkout · ui helpers
   ========================================================= */
(() => {
  'use strict';

  /* ---------- DATA ---------- */
  const IMG = id => `https://images.unsplash.com/${id}?w=900&q=80&auto=format&fit=crop`;
  const FALLBACK = IMG('photo-1541643600914-78b084683601');
  const PRODUCTS = [
    { id:'santal-noir', name:'Santal Noir', family:'Woody', price:{50:145,100:220}, rating:4.9, reviews:312,
      img:IMG('photo-1592945403244-b3fbafd7f539'), tag:'Bestseller',
      desc:'Creamy Mysore sandalwood wrapped in smoke and leather.',
      notes:{top:'Cardamom, Pink Pepper',heart:'Sandalwood, Iris',base:'Leather, Cedar, Musk'},
      profile:{occasion:'evening',vibe:'mysterious',intensity:'bold'} },
    { id:'rose-velours', name:'Rose Velours', family:'Floral', price:{50:135,100:205}, rating:4.8, reviews:248,
      img:IMG('photo-1588405748880-12d1d2a59f75'), tag:'New',
      desc:'Damask rose petals dusted with violet and soft suede.',
      notes:{top:'Lychee, Bergamot',heart:'Damask Rose, Violet',base:'Suede, White Musk'},
      profile:{occasion:'evening',vibe:'romantic',intensity:'moderate'} },
    { id:'mer-blanche', name:'Mer Blanche', family:'Fresh', price:{50:120,100:180}, rating:4.7, reviews:189,
      img:IMG('photo-1523293182086-7651a899d37f'),
      desc:'A salt-kissed morning on the Riviera, bright and airy.',
      notes:{top:'Sea Salt, Lemon',heart:'Neroli, Sage',base:'Driftwood, Ambrette'},
      profile:{occasion:'day',vibe:'fresh',intensity:'light'} },
    { id:'ambre-imperial', name:'Ambre Impérial', family:'Oriental', price:{50:165,100:250}, rating:4.9, reviews:276,
      img:IMG('photo-1563170351-be82bc888aa4'), tag:'Limited',
      desc:'Golden amber, saffron and oud — opulence in a bottle.',
      notes:{top:'Saffron, Cinnamon',heart:'Oud, Labdanum',base:'Amber, Vanilla, Benzoin'},
      profile:{occasion:'evening',vibe:'mysterious',intensity:'bold'} },
    { id:'jardin-secret', name:'Jardin Secret', family:'Floral', price:{50:125,100:190}, rating:4.6, reviews:154,
      img:IMG('photo-1595425970377-c9703cf48b6d'),
      desc:'White jasmine and tuberose blooming in a moonlit garden.',
      notes:{top:'Green Pear, Mandarin',heart:'Jasmine, Tuberose',base:'Sandalwood, Musk'},
      profile:{occasion:'day',vibe:'romantic',intensity:'moderate'} },
    { id:'cedre-atlas', name:'Cèdre Atlas', family:'Woody', price:{50:130,100:195}, rating:4.7, reviews:201,
      img:IMG('photo-1587017539504-67cfbddac569'),
      desc:'Dry Atlas cedar and vetiver for quiet, grounded confidence.',
      notes:{top:'Grapefruit, Juniper',heart:'Cedarwood, Vetiver',base:'Patchouli, Ambergris'},
      profile:{occasion:'work',vibe:'fresh',intensity:'moderate'} },
    { id:'the-blanc', name:'Thé Blanc', family:'Fresh', price:{50:110,100:165}, rating:4.5, reviews:133,
      img:IMG('photo-1608528577891-eb055944f2e7'),
      desc:'Delicate white tea and fig leaf — clean, calm, effortless.',
      notes:{top:'White Tea, Bergamot',heart:'Fig Leaf, Lily',base:'Cashmere Wood, Musk'},
      profile:{occasion:'work',vibe:'fresh',intensity:'light'} },
    { id:'nuit-de-velours', name:'Nuit de Velours', family:'Oriental', price:{50:155,100:235}, rating:4.8, reviews:221,
      img:IMG('photo-1610461888750-10bfc601b874'),
      desc:'Dark plum, tonka and black orchid for unforgettable nights.',
      notes:{top:'Plum, Black Currant',heart:'Black Orchid, Rum',base:'Tonka, Vanilla, Oud'},
      profile:{occasion:'evening',vibe:'romantic',intensity:'bold'} },
  ];
  const FREE_SHIP = 250;
  const CART_KEY = 'aura-cart-v1';
  const money = n => `$${n.toLocaleString('en-US')}`;
  const byId = id => PRODUCTS.find(p => p.id === id);
  const $ = s => document.querySelector(s);

  /* ---------- STATE ---------- */
  const state = { family:'All', sort:'featured', query:'', sizes:{} };
  PRODUCTS.forEach(p => state.sizes[p.id] = 50);
  let cart = load();

  function load(){ try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
  function save(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

  /* ---------- CATALOG ---------- */
  const stars = r => {
    let s=''; for(let i=1;i<=5;i++) s += `<i class="fa-${r>=i-0.25?'solid':'regular'} fa-star"></i>`;
    return s;
  };

  function visibleProducts(){
    const q = state.query.trim().toLowerCase();
    let list = PRODUCTS.filter(p =>
      (state.family==='All' || p.family===state.family) &&
      (!q || [p.name,p.family,p.desc,...Object.values(p.notes)].join(' ').toLowerCase().includes(q)));
    if(state.sort==='low') list = [...list].sort((a,b)=>a.price[50]-b.price[50]);
    if(state.sort==='high') list = [...list].sort((a,b)=>b.price[50]-a.price[50]);
    return list;
  }

  function renderGrid(){
    const list = visibleProducts();
    $('#empty').hidden = list.length > 0;
    $('#grid').innerHTML = list.map((p,i) => {
      const size = state.sizes[p.id];
      return `<article class="card" style="animation-delay:${i*60}ms">
        <div class="card__media">
          <img src="${p.img}" alt="${p.name} perfume bottle" loading="lazy" onerror="this.src='${FALLBACK}'">
          ${p.tag?`<span class="card__tag">${p.tag}</span>`:''}
          <button class="card__quick" data-quick="${p.id}">Quick View</button>
        </div>
        <div class="card__body">
          <p class="eyebrow" style="margin:0">${p.family}</p>
          <h3 class="card__title">${p.name}</h3>
          <div class="stars">${stars(p.rating)}<small>${p.rating} (${p.reviews})</small></div>
          <p class="card__desc">${p.desc}</p>
          <div class="card__row">
            <span class="price">${money(p.price[size])}</span>
            <div class="sizes">${[50,100].map(s=>`<button class="size ${s===size?'is-active':''}" data-size="${s}" data-pid="${p.id}">${s}ml</button>`).join('')}</div>
          </div>
          <button class="btn btn--dark" data-add="${p.id}">Add to Cart</button>
        </div>
      </article>`;
    }).join('');
  }

  /* ---------- MODAL ---------- */
  const modal = $('#modal');
  function openModal(html){ $('#modalBody').innerHTML = html; modal.classList.add('show'); modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  function closeModal(){ modal.classList.remove('show'); modal.setAttribute('aria-hidden','true'); if(!drawer.classList.contains('open')) document.body.style.overflow=''; }

  function quickView(id){
    const p = byId(id), size = state.sizes[id];
    openModal(`<div class="qv">
      <img src="${p.img}" alt="${p.name}" onerror="this.src='${FALLBACK}'">
      <div class="qv__info">
        <p class="eyebrow" style="margin:0">${p.family} · Eau de Parfum</p>
        <h2>${p.name}</h2>
        <div class="stars">${stars(p.rating)}<small>${p.rating} · ${p.reviews} reviews</small></div>
        <p class="muted">${p.desc}</p>
        <div class="notes">
          <div><b>Top</b><span>${p.notes.top}</span></div>
          <div><b>Heart</b><span>${p.notes.heart}</span></div>
          <div><b>Base</b><span>${p.notes.base}</span></div>
        </div>
        <div class="card__row"><span class="price" id="qvPrice">${money(p.price[size])}</span>
          <div class="sizes">${[50,100].map(s=>`<button class="size ${s===size?'is-active':''}" data-size="${s}" data-pid="${p.id}" data-qv>${s}ml</button>`).join('')}</div></div>
        <button class="btn btn--dark btn--full" data-add="${p.id}" data-close>Add to Cart</button>
      </div></div>`);
  }

  /* ---------- CART ---------- */
  const drawer = $('#drawer'), overlay = $('#overlay');
  function openCart(){ drawer.classList.add('open'); overlay.classList.add('show'); document.body.style.overflow='hidden'; }
  function closeCart(){ drawer.classList.remove('open'); overlay.classList.remove('show'); document.body.style.overflow=''; }

  function addToCart(id, size = state.sizes[id]){
    const line = cart.find(l => l.id===id && l.size===size);
    line ? line.qty++ : cart.push({ id, size, qty:1 });
    save(); renderCart(); openCart();
    toast(`${byId(id).name} (${size}ml) added to your bag`);
    const c = $('#cartCount'); c.classList.add('bump'); setTimeout(()=>c.classList.remove('bump'),300);
  }
  function changeQty(i, d){ cart[i].qty += d; if(cart[i].qty<1) cart.splice(i,1); save(); renderCart(); }
  function removeLine(i){ cart.splice(i,1); save(); renderCart(); }
  const subtotal = () => cart.reduce((t,l)=>t + byId(l.id).price[l.size]*l.qty, 0);
  const count = () => cart.reduce((t,l)=>t+l.qty,0);

  function renderCart(){
    cart = cart.filter(l => byId(l.id)); // drop stale items
    $('#cartCount').textContent = count();
    const sub = subtotal();
    $('#subtotal').textContent = money(sub);
    const left = FREE_SHIP - sub;
    $('#shipMsg').innerHTML = left > 0 ? `You're <strong>${money(left)}</strong> away from complimentary shipping` : `<i class="fa-solid fa-check" style="color:var(--gold)"></i> You've unlocked complimentary shipping`;
    $('#shipBar').style.width = Math.min(100, sub/FREE_SHIP*100) + '%';
    $('#checkoutBtn').disabled = !cart.length; $('#checkoutBtn').style.opacity = cart.length?1:.4;
    $('#cartItems').innerHTML = cart.length ? cart.map((l,i)=>{ const p=byId(l.id); return `
      <div class="line">
        <img src="${p.img}" alt="${p.name}" onerror="this.src='${FALLBACK}'">
        <div><h4>${p.name}</h4><small>${l.size}ml · ${p.family}</small>
          <div class="qty"><button data-dec="${i}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-inc="${i}" aria-label="Increase">+</button></div></div>
        <div class="line__right"><strong>${money(p.price[l.size]*l.qty)}</strong><button class="remove" data-remove="${i}">Remove</button></div>
      </div>`;}).join('')
      : `<div class="drawer__empty"><i class="fa-solid fa-bag-shopping"></i>Your bag is empty.<br><br><a href="#shop" class="btn btn--outline" data-close-cart>Shop the Collection</a></div>`;
  }

  /* ---------- QUIZ ---------- */
  const QUIZ = [
    { key:'occasion', q:'Where will you wear it?', opts:[['day','Daytime','Brunch, strolls, sunlight'],['work','The Office','Polished and understated'],['evening','After Dark','Dinners, dates, the night']]},
    { key:'vibe', q:'Which mood calls to you?', opts:[['fresh','Fresh & Clean','Airy, crisp, effortless'],['romantic','Romantic','Soft, floral, tender'],['mysterious','Mysterious','Smoky, deep, magnetic']]},
    { key:'intensity', q:'How present should it be?', opts:[['light','Whisper','A skin scent, close and intimate'],['moderate','Conversation','Noticed when you lean in'],['bold','Statement','Leaves a trail in the room']]},
  ];
  let answers = {};
  function quizStep(n){
    if(n >= QUIZ.length) return quizResult();
    const s = QUIZ[n];
    openModal(`<div class="quiz">
      <div class="quiz__progress">${QUIZ.map((_,i)=>`<span class="${i<=n?'on':''}"></span>`).join('')}</div>
      <p class="eyebrow">Question ${n+1} of ${QUIZ.length}</p><h2>${s.q}</h2>
      <div class="options">${s.opts.map(([v,t,d])=>`<button class="opt" data-answer="${v}" data-key="${s.key}" data-step="${n}"><strong>${t}</strong><span>${d}</span></button>`).join('')}</div>
    </div>`);
  }
  function quizResult(){
    // Score each product: weighted matches on occasion, vibe, intensity
    const w = { occasion:2, vibe:3, intensity:1 };
    const best = PRODUCTS.map(p => ({ p, score:Object.keys(w).reduce((t,k)=>t+(p.profile[k]===answers[k]?w[k]:0),0) + p.rating/10 }))
      .sort((a,b)=>b.score-a.score)[0].p;
    openModal(`<div class="quiz">
      <p class="eyebrow">Your Signature Scent</p>
      <div class="result"><img src="${best.img}" alt="${best.name}" onerror="this.src='${FALLBACK}'">
        <div><h3>${best.name}</h3><p class="muted" style="margin:.5rem 0 1rem">${best.desc}</p>
        <p style="font-size:.85rem"><b>Notes:</b> ${best.notes.top} · ${best.notes.heart} · ${best.notes.base}</p>
        <p class="price" style="margin-top:.8rem">From ${money(best.price[50])}</p></div></div>
      <div class="quiz__actions"><button class="btn btn--dark" data-add="${best.id}" data-close>Add to Cart</button>
      <button class="btn btn--outline" data-quiz-restart>Retake Quiz</button></div></div>`);
  }

  /* ---------- CHECKOUT ---------- */
  function checkout(){
    closeCart();
    const sub = subtotal(), ship = sub>=FREE_SHIP?0:15;
    openModal(`<div class="checkout"><p class="eyebrow">Secure Checkout</p><h2>Shipping Details</h2>
      <form class="form" id="checkoutForm" novalidate>
        <label>Full Name<input name="fullname" required></label>
        <label>Email<input name="email" type="email" required></label>
        <label class="full">Address<input name="address" required></label>
        <label>City<input name="city" required></label>
        <label>Postal Code<input name="zip" required></label>
        <label class="full">Card Number<input name="card" inputmode="numeric" placeholder="4242 4242 4242 4242" required></label>
        <div class="summary" style="grid-column:1/-1">
          <div class="row"><span>Subtotal (${count()} items)</span><span>${money(sub)}</span></div>
          <div class="row"><span>Shipping</span><span>${ship?money(ship):'Complimentary'}</span></div>
          <div class="row"><strong>Total</strong><strong>${money(sub+ship)}</strong></div>
        </div>
        <button class="btn btn--dark btn--full" style="grid-column:1/-1" type="submit">Place Order</button>
      </form></div>`);
  }
  function submitOrder(form){
    let ok = true;
    form.querySelectorAll('input').forEach(i=>{
      let valid = i.value.trim() !== '';
      if(i.type==='email') valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value);
      if(i.name==='card') valid = i.value.replace(/\D/g,'').length >= 12;
      i.classList.toggle('bad', !valid); ok = ok && valid;
    });
    if(!ok) return toast('Please complete all fields correctly');
    const order = 'AE-' + Math.floor(100000 + Math.random()*900000);
    const name = form.elements.fullname.value.trim().split(' ')[0];
    cart = []; save(); renderCart();
    openModal(`<div class="confirm"><i class="fa-regular fa-circle-check"></i><p class="eyebrow">Order ${order}</p>
      <h2>Merci, ${name}.</h2><p>Your order is being hand-wrapped in our atelier. A confirmation has been sent to your inbox.</p>
      <button class="btn btn--dark" data-close>Continue Shopping</button></div>`);
  }

  /* ---------- UI HELPERS ---------- */
  let toastTimer;
  function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2200); }

  /* ---------- EVENTS (delegated) ---------- */
  const navLinks = $('#navLinks');
  document.addEventListener('click', e => {
    const t = e.target.closest('button, a'); if(!t) return;
    const d = t.dataset;
    if(d.family){ state.family=d.family; document.querySelectorAll('.chip').forEach(c=>c.classList.toggle('is-active',c===t)); renderGrid(); }
    else if(d.size){
      state.sizes[d.pid] = +d.size; renderGrid();
      if(d.qv!==undefined){ t.parentElement.querySelectorAll('.size').forEach(b=>b.classList.toggle('is-active',b===t)); $('#qvPrice').textContent = money(byId(d.pid).price[d.size]); }
    }
    else if(d.quick) quickView(d.quick);
    else if(d.add){ if(d.close!==undefined) closeModal(); addToCart(d.add); }
    else if(d.inc) changeQty(+d.inc, 1);
    else if(d.dec) changeQty(+d.dec, -1);
    else if(d.remove) removeLine(+d.remove);
    else if(d.answer){ answers[d.key]=d.answer; quizStep(+d.step+1); }
    else if(d.quizRestart!==undefined){ answers={}; quizStep(0); }
    else if(d.openQuiz!==undefined){ e.preventDefault(); answers={}; navLinks.classList.remove('open'); quizStep(0); }
    else if(d.closeCart!==undefined) closeCart();
    else if(d.close!==undefined) closeModal();
  });
  $('#burger').addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.addEventListener('click', e => { if(e.target.tagName==='A') navLinks.classList.remove('open'); });
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  overlay.addEventListener('click', closeCart);
  $('#checkoutBtn').addEventListener('click', () => cart.length && checkout());
  $('#closeModal').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if(e.target===modal) closeModal(); });
  document.addEventListener('keydown', e => { if(e.key==='Escape'){ closeModal(); closeCart(); } });
  $('#sort').addEventListener('change', e => { state.sort=e.target.value; renderGrid(); });
  ['#search','#searchMobile'].forEach(sel => $(sel).addEventListener('input', e => {
    state.query = e.target.value;
    $('#search').value = $('#searchMobile').value = state.query;
    renderGrid();
    if(state.query) document.getElementById('shop').scrollIntoView({behavior:'smooth'});
  }));
  document.addEventListener('submit', e => {
    e.preventDefault();
    if(e.target.id==='checkoutForm') return submitOrder(e.target);
    if(e.target.id==='newsletter'){
      const email=$('#email').value.trim(), msg=$('#formMsg'), valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      e.target.classList.toggle('invalid',!valid);
      msg.className='form-msg '+(valid?'ok':'err');
      msg.textContent = valid ? 'Welcome to the maison. Check your inbox.' : 'Please enter a valid email address.';
      if(valid) e.target.reset();
    }
  });

  /* ---------- INIT ---------- */
  renderGrid(); renderCart();
})();