/* ══════════════════════════════════════════
   BORANI LOUNGE — App JS
   ══════════════════════════════════════════ */

'use strict';

/* ─── State ─────────────────────────────── */
let cart = [];
let currentPage = 'home';
let pageHistory = [];
let currentMenuCat = 'soyuq';
let currentProduct = null;
let currentVacancy = null;
let scrollPositions = {};

/* ─── DOM ready ──────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildMenu();
  buildFAQ();
  buildVacancy();
  setMinDate();
  renderCart();
  initMenuTabs();
});

/* ═══════════════════════════════════════════
   PAGE NAVIGATION
═══════════════════════════════════════════ */
function showHome() {
  const prevPos = scrollPositions['home'] || 0;
  hidePage(currentPage);
  currentPage = 'home';
  document.getElementById('homePage').classList.add('active');
  requestAnimationFrame(() => window.scrollTo(0, prevPos));
}

function showPage(name) {
  // save current scroll
  scrollPositions[currentPage] = window.scrollY;
  // push history
  pageHistory.push(currentPage);
  hidePage(currentPage);
  currentPage = name;

  const ids = {
    menu: 'menuPage',
    gallery: 'galleryPage',
    reservation: 'reservationPage',
    faq: 'faqPage',
    vacancy: 'vacancyPage'
  };
  const el = document.getElementById(ids[name]);
  if (el) {
    el.classList.add('active');
    const savedPos = scrollPositions[name] || 0;
    requestAnimationFrame(() => window.scrollTo(0, savedPos));
  }
}

function goBack() {
  scrollPositions[currentPage] = window.scrollY;
  const prev = pageHistory.pop();
  hidePage(currentPage);
  currentPage = prev || 'home';

  if (currentPage === 'home') {
    document.getElementById('homePage').classList.add('active');
  } else {
    const ids = { menu:'menuPage', gallery:'galleryPage', reservation:'reservationPage', faq:'faqPage', vacancy:'vacancyPage' };
    const el = document.getElementById(ids[currentPage]);
    if (el) el.classList.add('active');
  }
  const savedPos = scrollPositions[currentPage] || 0;
  requestAnimationFrame(() => window.scrollTo(0, savedPos));
}

function hidePage(name) {
  const ids = {
    home:'homePage', menu:'menuPage', gallery:'galleryPage',
    reservation:'reservationPage', faq:'faqPage', vacancy:'vacancyPage'
  };
  const el = document.getElementById(ids[name]);
  if (el) el.classList.remove('active');
}

/* ═══════════════════════════════════════════
   NAV
═══════════════════════════════════════════ */
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}
function closeNav() {
  document.getElementById('navLinks').classList.remove('open');
}
document.addEventListener('click', e => {
  const nav = document.querySelector('.navbar');
  if (nav && !nav.contains(e.target)) closeNav();
});

/* ═══════════════════════════════════════════
   MENU BUILD
═══════════════════════════════════════════ */
function buildMenu() {
  Object.keys(MENU_DATA).forEach(catKey => {
    const cat = MENU_DATA[catKey];
    const grid = document.getElementById('grid-' + catKey);
    if (!grid) return;
    grid.innerHTML = cat.items.map(item => menuCardHTML(item)).join('');
  });
}

function menuCardHTML(item) {
  const price = item.price.toFixed(2);
  return `
    <div class="menu-card" onclick="openProduct('${item.id}')">
      <img class="menu-card-img" src="${item.img}" alt="${esc(item.name)}" loading="lazy" />
      <div class="menu-card-body">
        <div class="menu-card-info">
          <div class="menu-card-name">${esc(item.name)}</div>
          <div class="menu-card-price">${price} AZN</div>
        </div>
        <button class="menu-add-btn" onclick="addToCartById('${item.id}', event)" aria-label="Səbətə əlavə et">+</button>
      </div>
    </div>`;
}

function initMenuTabs() {
  const tabs = document.querySelectorAll('.menu-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.cat;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.querySelectorAll('.menu-category').forEach(c => c.classList.remove('active'));
      const catEl = document.getElementById('cat-' + cat);
      if (catEl) catEl.classList.add('active');
      currentMenuCat = cat;
    });
  });
}

/* ─── Product modal ──────────────────────── */
function getItemById(id) {
  for (const catKey of Object.keys(MENU_DATA)) {
    const found = MENU_DATA[catKey].items.find(i => i.id === id);
    if (found) return found;
  }
  return null;
}

function openProduct(id) {
  const item = getItemById(id);
  if (!item) return;
  currentProduct = item;

  document.getElementById('modalName').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalPrice').textContent = item.price.toFixed(2) + ' AZN';

  const imgWrap = document.getElementById('modalImgWrap');
  imgWrap.innerHTML = `<img src="${item.img}" alt="${esc(item.name)}" />`;

  const modal = document.getElementById('productModal');
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeProductModal(e) {
  if (e && e.target !== document.getElementById('productModal') && !e.target.classList.contains('modal-close') && !e.target.closest('.modal-close')) return;
  document.getElementById('productModal').classList.remove('show');
  document.body.style.overflow = '';
  currentProduct = null;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeProductModal();
    closeVacancyModal();
    closeCart();
  }
});

/* ═══════════════════════════════════════════
   CART
═══════════════════════════════════════════ */
function addToCartById(id, e) {
  if (e) { e.stopPropagation(); }
  const item = getItemById(id);
  if (!item) return;
  addToCart(item);
}

function addToCart(item) {
  const existing = cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
  flashCartBtn();
  // If modal is open, close it
  document.getElementById('productModal').classList.remove('show');
  document.body.style.overflow = '';
  currentProduct = null;
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const countEl  = document.getElementById('cartCount');
  const totalEl  = document.getElementById('cartTotal');

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const totalQty = cart.reduce((s, c) => s + c.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = total.toFixed(2) + ' AZN';

  if (cart.length === 0) {
    emptyEl.style.display = 'flex';
    footerEl.style.display = 'none';
    // Remove old items
    document.querySelectorAll('.cart-item').forEach(el => el.remove());
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = 'block';

  // Rebuild items
  document.querySelectorAll('.cart-item').forEach(el => el.remove());
  const frag = document.createDocumentFragment();
  cart.forEach(c => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${esc(c.name)}</div>
        <div class="cart-item-price">${(c.price * c.qty).toFixed(2)} AZN</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty('${c.id}', -1)">−</button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" onclick="changeQty('${c.id}', 1)">+</button>
        <button class="cart-item-remove" onclick="removeFromCart('${c.id}')"><i class="fas fa-trash-alt"></i></button>
      </div>`;
    frag.appendChild(div);
  });
  itemsEl.insertBefore(frag, footerEl);
}

function flashCartBtn() {
  const btn = document.getElementById('cartBtn');
  btn.style.transform = 'scale(1.2)';
  setTimeout(() => { btn.style.transform = ''; }, 200);
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = sidebar.classList.contains('open');
  if (isOpen) {
    closeCart();
  } else {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
  document.body.style.overflow = '';
}

function submitOrder() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);
  let msg = '🍽 *Borani Lounge Sifarişi*\n\n';
  cart.forEach(c => {
    msg += `• ${c.name} x${c.qty} — ${(c.price * c.qty).toFixed(2)} AZN\n`;
  });
  msg += `\n💰 *Cəmi: ${total.toFixed(2)} AZN*\n\n_Sifariş saytdan göndərildi_`;
  const encoded = encodeURIComponent(msg);
  window.open(`https://wa.me/994559406018?text=${encoded}`, '_blank');
}

/* Product modal add btn */
document.addEventListener('click', e => {
  if (e.target.id === 'modalAddBtn' || e.target.closest('#modalAddBtn')) {
    if (currentProduct) addToCart(currentProduct);
  }
});

/* ═══════════════════════════════════════════
   FAQ
═══════════════════════════════════════════ */
function buildFAQ() {
  const list = document.getElementById('faqList');
  if (!list) return;
  list.innerHTML = FAQ_DATA.map((item, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFAQ(${i})">
        <span>${esc(item.q)}</span>
        <i class="fas fa-chevron-down"></i>
      </button>
      <div class="faq-answer">${esc(item.a)}</div>
    </div>`).join('');
}

function toggleFAQ(i) {
  const item = document.getElementById('faq-' + i);
  if (!item) return;
  item.classList.toggle('open');
}

/* ═══════════════════════════════════════════
   VACANCY
═══════════════════════════════════════════ */
function buildVacancy() {
  const grid = document.getElementById('vacancyGrid');
  if (!grid) return;
  grid.innerHTML = VACANCY_DATA.map(v => `
    <div class="vacancy-card" onclick="openVacancy('${v.id}')">
      <span class="vacancy-badge">${esc(v.badge)}</span>
      <h3>${esc(v.title)}</h3>
      <p>${esc(v.shortDesc)}</p>
      <div class="vacancy-card-footer">
        <span class="vacancy-type"><i class="fas fa-briefcase"></i> ${esc(v.type)}</span>
        <span class="vacancy-apply">Ətraflı Bax →</span>
      </div>
    </div>`).join('');
}

function openVacancy(id) {
  const v = VACANCY_DATA.find(x => x.id === id);
  if (!v) return;
  currentVacancy = v;

  const reqList = v.requirements.map(r => `<li>${esc(r)}</li>`).join('');
  const whatsappMsg = encodeURIComponent(
    `👔 *Vakansiya Müraciəti*\n\nVəzifə: ${v.title}\n\nAdım: \nNömrəm: \n\n_Borani Lounge saytından müraciət_`
  );

  document.getElementById('vacancyModalBody').innerHTML = `
    <div class="vacancy-modal-content">
      <span class="vm-badge">${esc(v.badge)} · ${esc(v.type)}</span>
      <h2>${esc(v.title)}</h2>
      <div class="vm-section">
        <h4>Haqqında</h4>
        <p>${esc(v.fullDesc)}</p>
      </div>
      <div class="vm-section">
        <h4>Tələblər</h4>
        <ul>${reqList}</ul>
      </div>
      <div class="vm-section">
        <h4>Şərtlər</h4>
        <p>${esc(v.conditions)}</p>
      </div>
      <a href="https://wa.me/994559406018?text=${whatsappMsg}" target="_blank" class="vacancy-apply-btn">
        <i class="fab fa-whatsapp"></i> WhatsApp ilə Müraciət Et
      </a>
    </div>`;

  document.getElementById('vacancyModal').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeVacancyModal(e) {
  if (e && e.target !== document.getElementById('vacancyModal') && !e.target.classList.contains('modal-close') && !e.target.closest('.modal-close')) return;
  document.getElementById('vacancyModal').classList.remove('show');
  document.body.style.overflow = '';
  currentVacancy = null;
}

/* ═══════════════════════════════════════════
   RESERVATION
═══════════════════════════════════════════ */
function setMinDate() {
  const dateInput = document.getElementById('resDate');
  if (!dateInput) return;
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm   = String(today.getMonth() + 1).padStart(2, '0');
  const dd   = String(today.getDate()).padStart(2, '0');
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

function submitReservation(e) {
  e.preventDefault();
  const name   = document.getElementById('resName').value.trim();
  const phone  = document.getElementById('resPhone').value.trim();
  const date   = document.getElementById('resDate').value;
  const time   = document.getElementById('resTime').value;
  const guests = document.getElementById('resGuests').value;
  const note   = document.getElementById('resNote').value.trim();

  if (!name || !phone || !date || !time || !guests) {
    alert('Zəhmət olmasa bütün məcburi sahələri doldurun.');
    return;
  }

  // Format date
  const [y, m, d] = date.split('-');
  const fDate = `${d}.${m}.${y}`;

  let msg = `📅 *Borani Lounge — Rezervasiya*\n\n`;
  msg += `👤 Ad Soyad: ${name}\n`;
  msg += `📞 Telefon: ${phone}\n`;
  msg += `📆 Tarix: ${fDate}\n`;
  msg += `⏰ Saat: ${time}\n`;
  msg += `👥 Qonaq sayı: ${guests}\n`;
  if (note) msg += `📝 Qeyd: ${note}\n`;
  msg += `\n_Borani Lounge saytından rezervasiya_`;

  const encoded = encodeURIComponent(msg);
  window.open(`https://wa.me/994559406018?text=${encoded}`, '_blank');
  document.getElementById('reservationForm').reset();
}

/* ═══════════════════════════════════════════
   UTILS
═══════════════════════════════════════════ */
function esc(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
