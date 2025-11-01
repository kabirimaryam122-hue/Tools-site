/* ==========
   app.js — نسخهٔ کامل و نهایی (همراه با نمایش تصویر در سبد خرید)
   - این فایل تمام رفتارهای قبلی (جستجو، فیلتر، سبد خرید، مدال محصول، ادمین و ...) را دارد
   - تصاویر محصولات باید در پوشه‌ی images/ قرار داشته باشند با نام‌هایی که در sampleProducts آمده
   ========== */

const STORAGE_KEYS = { CART: 'lt_cart_red_v1', PRODUCTS: 'lt_products_red_v1' };

/* ===========================
   تعریف محصولات (9 محصول با مسیر تصویر دقیق)
   =========================== */
const sampleProducts = [
  {
    id: 'p1',
    title: 'دیسک سایش فلز Active',
    sku: 'AC-5016',
    price: 89000,
    stock: 24,
    colors: ['#222', '#555'],
    sizes: ['180mm'],
    desc: 'دیسک سایش حرفه‌ای مخصوص برش و پرداخت فلزات با دوام بالا و سرعت چرخش 8500RPM.',
    images: { main: 'images/Active-AC-5016-min-600x600.jpg.webp' }
  },
  {
    id: 'p2',
    title: 'قفل کتابی ISATIS به همراه ۳ کلید',
    sku: 'IS-60',
    price: 210000,
    stock: 15,
    colors: ['#000', '#555'],
    sizes: ['60mm'],
    desc: 'قفل فولادی ضد برش و مقاوم در برابر رطوبت، همراه با ۳ کلید با دوام.',
    images: { main: 'images/isatis-60-1-1-600x600.jpg.webp' }
  },
  {
    id: 'p3',
    title: 'انبردست صنعتی 4.5 اینچ',
    sku: 'P45',
    price: 179000,
    stock: 18,
    colors: ['#ff0000', '#000'],
    sizes: ['4.5 اینچ'],
    desc: 'انبردست دقیق و مقاوم با دسته ضدلغزش، مناسب کارهای فنی و تعمیرات.',
    images: { main: 'images/انبردست-4.5-600x600.jpg.webp' }
  },
  {
    id: 'p4',
    title: 'انبر قفلی صنعتی MOBINES',
    sku: 'MB-180',
    price: 249000,
    stock: 10,
    colors: ['#555'],
    sizes: ['7 اینچ'],
    desc: 'انبر قفلی فولادی سخت‌کاری‌شده با پیچ تنظیم گشتاور، مناسب مکانیک‌ها و کارگاه‌ها.',
    images: { main: 'images/انبر-قفلی-10-اینچ-600x600.webp' }
  },
  {
    id: 'p5',
    title: 'پمپ باد فندکی آریس اصلی',
    sku: 'AR-600',
    price: 598000,
    stock: 10,
    colors: ['#d32f2f', '#b71c1c'],
    sizes: ['12V', '150 PSI'],
    desc: 'پمپ باد فندکی قابل حمل با قدرت مناسب برای خودرو و موتور؛ سبک و قابل حمل.',
    images: { main: 'images/پمپ-باد-فندکی-آریس-اصلی-600x600.webp' }
  },
  {
    id: 'p6',
    title: 'پیچ‌گوشتی تنظیمی دوطرفه',
    sku: 'T-4',
    price: 89000,
    stock: 32,
    colors: ['#d32f2f', '#b71c1c'],
    sizes: ['استاندارد'],
    desc: 'پیچ‌گوشتی حرفه‌ای با دسته ضد لغزش و قابلیت تغییر جهت چرخش.',
    images: { main: 'images/پیچگوشتی-تنظیمی-دو-طرفه-1-600x600.webp' }
  },
  {
    id: 'p7',
    title: 'سیم‌چین صنعتی سبز',
    sku: 'SN-125',
    price: 165000,
    stock: 20,
    colors: ['#00c853', '#000'],
    sizes: ['5 اینچ'],
    desc: 'سیم‌چین مقاوم از فولاد سخت‌کاری‌شده با دسته ارگونومیک برای برش سیم‌ها و کابل‌ها.',
    images: { main: 'images/5f97561dbb833-600x600.jpg.webp' }
  },
  {
    id: 'p8',
    title: 'انبر قفلی ایران پتک',
    sku: 'IP-200',
    price: 275000,
    stock: 14,
    colors: ['#555', '#999'],
    sizes: ['10 اینچ'],
    desc: 'انبر قفلی ساخت ایران‌پتک، ساخته از فولاد آلیاژی با اهرم آزادکن سریع.',
    images: { main: 'images/انبر-قفلی-ایران-پتک-1-min-600x600.jpg.webp' }
  },
  {
    id: 'p9',
    title: 'سنباده لرزان دیواری اینتاف',
    sku: 'IN-450',
    price: 1180000,
    stock: 9,
    colors: ['#d32f2f', '#b71c1c'],
    sizes: ['450W'],
    desc: 'سنبادهٔ لرزان دیواری با موتور ۴۵۰ وات، مناسب پرداخت سطوح گچی و گچی-بتنی.',
    images: { main: 'images/اینتاف-سنباده-لرزان-دیواری-600x600.webp' }
  }
];

/* ===========================
   Helpers
   =========================== */
function formatPrice(n) { return n.toLocaleString('fa-IR') + ' تومان'; }
const el = id => document.getElementById(id);

/* ===========================
   Load / init data (localStorage)
   =========================== */
let PRODUCTS = JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || 'null');
if (!PRODUCTS) {
  PRODUCTS = sampleProducts;
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(PRODUCTS));
} else {
  // اگر ساختار ذخیره‌شده قدیمی است، مطمئن می‌شویم فیلد images وجود دارد
  PRODUCTS = PRODUCTS.map(p => {
    if (!p.images) p.images = { main: p.image || ('images/' + (p.sku || p.id) + '.jpg') };
    return p;
  });
}

let CART = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');

/* ===========================
   State
   =========================== */
const state = { filters: { maxPrice: 20000000, sizes: [], colors: [] }, q: '' };

/* ===========================
   Render Filters & Products
   =========================== */
function renderFilters() {
  const types = [...new Set(PRODUCTS.flatMap(p => p.sizes))];
  const colors = [...new Set(PRODUCTS.flatMap(p => p.colors))];
  if (el('typeChips')) el('typeChips').innerHTML = types.map(t => `<div class="chip" data-val="${t}">${t}</div>`).join('');
  if (el('colorChips')) el('colorChips').innerHTML = colors.map(c => `<div class="chip" data-val="${c}" style="background:${c};width:30px;height:30px;border-radius:50%"></div>`).join('');
}

function matchesFilters(p) {
  if (p.price > state.filters.maxPrice) return false;
  if (state.filters.sizes.length && !p.sizes.some(s => state.filters.sizes.includes(s))) return false;
  if (state.filters.colors.length && !p.colors.some(c => state.filters.colors.includes(c))) return false;
  if (state.q && !(p.title + ' ' + p.sku).toLowerCase().includes(state.q.toLowerCase())) return false;
  return true;
}

function renderProducts() {
  const grid = el('productGrid');
  if (!grid) return;
  const products = PRODUCTS.filter(matchesFilters);
  el('productCount').textContent = products.length;
  grid.innerHTML = products.map(p => `
    <div class="card" data-id="${p.id}">
      <div class="thumb"><img src="${p.images.main}" alt="${p.title}" /></div>
      <div class="title">${p.title}</div>
      <div class="meta">${p.sku}</div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div class="price">${formatPrice(p.price)}</div>
        <div>${p.stock <= 5 ? `<span class="low-stock">فقط ${p.stock} باقی</span>` : `<span class="meta">موجود</span>`}</div>
      </div>
      <div class="actions">
        <button class="btn" onclick="openProductModal('${p.id}')">نمایش</button>
        <button class="btn primary" onclick="addToCart('${p.id}',1)">افزودن به سبد</button>
      </div>
    </div>
  `).join('');
}

/* ===========================
   Cart logic & UI (با نمایش تصویر)
   =========================== */
function persistCart() { localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(CART)); renderCartBadge(); renderCartDrawer(); }
function renderCartBadge() { const count = CART.reduce((s, it) => s + it.qty, 0); if (el('cartCount')) el('cartCount').textContent = count; }
function openCart() { const d = el('cartDrawer'); if (d) { d.classList.add('open'); d.setAttribute('aria-hidden', 'false'); renderCartDrawer(); } }
function closeCart() { const d = el('cartDrawer'); if (d) { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); } }

function addToCart(productId, qty = 1, opts = {}) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) { alert('محصول موجود نیست'); return; }
  const existing = CART.find(i => i.id === productId && i.color === (opts.color || p.colors[0]) && i.size === (opts.size || p.sizes[0]));
  const existingQty = existing ? existing.qty : 0;
  if (existingQty + qty > p.stock) { alert('موجودی کافی نیست'); return; }
  if (existing) {
    existing.qty += qty;
  } else {
    CART.push({ id: productId, qty, color: opts.color || p.colors[0], size: opts.size || p.sizes[0] });
  }
  persistCart();
  flashMessage('به سبد اضافه شد');
}

function updateCartItem(index, newQty) {
  if (newQty <= 0) { CART.splice(index, 1); persistCart(); return; }
  const item = CART[index];
  const p = PRODUCTS.find(pp => pp.id === item.id);
  if (newQty > p.stock) { alert('موجودی کافی نیست'); return; }
  item.qty = newQty;
  persistCart();
}

function removeCartItem(index) { CART.splice(index, 1); persistCart(); }
function clearCart() { if (!confirm('آیا می‌خواهید سبد را پاک کنید؟')) return; CART = []; persistCart(); }

function cartTotals() {
  const subtotal = CART.reduce((s, it) => { const p = PRODUCTS.find(pp => pp.id === it.id); return s + (p ? p.price * it.qty : 0); }, 0);
  const tax = Math.round(subtotal * 0.09);
  const shipping = subtotal > 0 ? 30000 : 0;
  const total = subtotal + tax + shipping;
  return { subtotal, tax, shipping, total };
}

function renderCartDrawer() {
  const container = el('cartItems');
  if (!container) return;
  container.innerHTML = CART.length ? CART.map((it, idx) => {
    const p = PRODUCTS.find(pp => pp.id === it.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.images.main}" alt="${p.title}" />
        <div class="info">
          <div class="title">${p.title}</div>
          <div class="meta">${it.size} - ${it.color}</div>
          <div class="price">${formatPrice(p.price)}</div>
        </div>
        <div class="qty-controls">
          <button onclick="updateCartItem(${idx}, ${it.qty - 1})">-</button>
          <span>${it.qty}</span>
          <button onclick="updateCartItem(${idx}, ${it.qty + 1})">+</button>
          <button onclick="removeCartItem(${idx})" style="margin-right:8px">✕</button>
        </div>
      </div>
    `;
  }).join('') : '<div class="muted" style="text-align:center">سبد خرید خالی است</div>';

  const { subtotal, tax, shipping, total } = cartTotals();
  if (el('subtotal')) el('subtotal').textContent = formatPrice(subtotal);
  if (el('tax')) el('tax').textContent = formatPrice(tax);
  if (el('shipping')) el('shipping').textContent = formatPrice(shipping);
  if (el('total')) el('total').textContent = formatPrice(total);
}

/* ===========================
   Product Modal
   =========================== */
let currentModalProduct = null;
function openProductModal(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentModalProduct = p;
  const modal = el('productModal');
  if (!modal) return;
  modal.style.display = 'flex';
  modal.setAttribute('aria-hidden', 'false');
  el('modalTitle').textContent = p.title;
  el('modalMeta').textContent = p.sku;
  el('modalPrice').textContent = formatPrice(p.price);
  el('modalStock').textContent = p.stock <= 5 ? `فقط ${p.stock} عدد باقی` : '';
  el('modalDesc').textContent = p.desc;
  el('modalImage').innerHTML = `<img src="${p.images.main}" alt="${p.title}" style="max-width:100%;max-height:100%" />`;
  el('modalColors').innerHTML = p.colors.map(c => `<div class="chip" data-val="${c}" style="background:${c};width:30px;height:30px;border-radius:50%" onclick="selectColor(this)"></div>`).join('');
  el('modalSizes').innerHTML = p.sizes.map(s => `<div class="chip" data-val="${s}" onclick="selectSize(this)">${s}</div>`).join('');
  el('modalThumbs').innerHTML = p.images.main ? `<div class="chip active" onclick="setModalImage('${p.images.main}')"><img src="${p.images.main}" style="width:50px;height:50px;object-fit:cover" /></div>` : '';
}

function closeModal() { const m = el('productModal'); if (m) { m.style.display = 'none'; m.setAttribute('aria-hidden', 'true'); } }
function selectColor(el) { document.querySelectorAll('#modalColors .chip').forEach(c => c.classList.remove('active')); el.classList.add('active'); }
function selectSize(el) { document.querySelectorAll('#modalSizes .chip').forEach(c => c.classList.remove('active')); el.classList.add('active'); }
function setModalImage(src) { el('modalImage').innerHTML = `<img src="${src}" alt="" style="max-width:100%;max-height:100%" />`; }

function addToCartFromModal() {
  if (!currentModalProduct) return;
  const color = document.querySelector('#modalColors .chip.active')?.dataset.val || currentModalProduct.colors[0];
  const size = document.querySelector('#modalSizes .chip.active')?.dataset.val || currentModalProduct.sizes[0];
  const qty = parseInt(el('qtyInput').value) || 1;
  addToCart(currentModalProduct.id, qty, { color, size });
  closeModal();
}

/* ===========================
   Search & Filters
   =========================== */
function applySearch() { renderProducts(); }
function applyFilters() {
  state.filters.maxPrice = parseInt(el('priceRange').value) * 1000;
  state.filters.sizes = [...document.querySelectorAll('#typeChips .chip.active')].map(c => c.dataset.val);
  state.filters.colors = [...document.querySelectorAll('#colorChips .chip.active')].map(c => c.dataset.val);
  renderProducts();
}

function clearFilters() {
  state.filters = { maxPrice: 20000000, sizes: [], colors: [] };
  state.q = '';
  el('priceRange').value = 2000;
  el('priceVal').textContent = '0 - 2,000,000';
  el('searchInput').value = '';
  document.querySelectorAll('.chip.active').forEach(c => c.classList.remove('active'));
  renderProducts();
}

/* ===========================
   Admin Panel
   =========================== */
function toggleAdminPanel() {
  const panel = el('adminPanelWrapper');
  if (!panel) return;
  panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
  if (panel.style.display === 'block') renderAdminTable();
}

function renderAdminTable() {
  const tbody = el('adminTableBody');
  if (!tbody) return;
  tbody.innerHTML = PRODUCTS.map((p, idx) => `
    <tr>
      <td>${p.title}</td>
      <td>${p.sku}</td>
      <td>${formatPrice(p.price)}</td>
      <td>${p.stock}</td>
      <td class="row-actions">
        <button class="btn" onclick="editProduct(${idx})">ویرایش</button>
        <button class="btn" onclick="deleteProduct(${idx})">حذف</button>
      </td>
    </tr>
  `).join('');
}

let editingIndex = -1;
function editProduct(idx) {
  const p = PRODUCTS[idx];
  editingIndex = idx;
  el('pTitle').value = p.title;
  el('pSKU').value = p.sku;
  el('pPrice').value = p.price;
  el('pStock').value = p.stock;
  el('pColors').value = p.colors.join(', ');
  el('pSizes').value = p.sizes.join(', ');
  el('adminForm').style.display = 'block';
}

function deleteProduct(idx) {
  if (!confirm('آیا از حذف این محصول مطمئنید؟')) return;
  PRODUCTS.splice(idx, 1);
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(PRODUCTS));
  renderAdminTable();
  renderProducts();
}

function saveProduct() {
  const title = el('pTitle').value.trim();
  const sku = el('pSKU').value.trim();
  const price = parseInt(el('pPrice').value);
  const stock = parseInt(el('pStock').value);
  const colors = el('pColors').value.split(',').map(s => s.trim()).filter(Boolean);
  const sizes = el('pSizes').value.split(',').map(s => s.trim()).filter(Boolean);
  if (!title || !sku || isNaN(price) || isNaN(stock) || !colors.length || !sizes.length) {
    alert('لطفاً همهٔ فیلدها را پر کنید');
    return;
  }
  const productData = { id: 'p' + Date.now(), title, sku, price, stock, colors, sizes, desc: 'توضیحات محصول', images: { main: 'images/default.jpg' } };
  if (editingIndex >= 0) {
    productData.id = PRODUCTS[editingIndex].id;
    productData.images = PRODUCTS[editingIndex].images;
    PRODUCTS[editingIndex] = productData;
  } else {
    PRODUCTS.push(productData);
  }
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(PRODUCTS));
  renderAdminTable();
  renderProducts();
  el('adminForm').style.display = 'none';
  editingIndex = -1;
}

/* ===========================
   Chat Widget
   =========================== */
function toggleChat() {
  const w = el('chatWidget');
  if (!w) return;
  w.style.display = w.style.display === 'none' ? 'flex' : 'none';
}

function sendChat() {
  const inp = el('chatInput');
  const msg = inp.value.trim();
  if (!msg) return;
  const msgs = el('chatMessages');
  msgs.innerHTML += `<div style="text-align:left;margin-bottom:6px"><span style="background:var(--accent);color:#f5f5f5;padding:6px 10px;border-radius:8px;display:inline-block">${msg}</span></div>`;
  inp.value = '';
  setTimeout(() => {
    msgs.innerHTML += `<div style="text-align:right;margin-bottom:6px"><span style="background:rgba(255,255,255,0.05);color:#f0f0f0;padding:6px 10px;border-radius:8px;display:inline-block">پیام شما دریافت شد. همکاران ما به زودی پاسخ می‌دهند.</span></div>`;
    msgs.scrollTop = msgs.scrollHeight;
  }, 1000);
  msgs.scrollTop = msgs.scrollHeight;
}

/* ===========================
   Misc UI helpers
   =========================== */
function flashMessage(msg) {
  const el = document.createElement('div');
  el.textContent = msg;
  el.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);background:var(--accent);color:#f5f5f5;padding:10px 18px;border-radius:8px;z-index:9999;font-weight:700';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

function checkout() {
  if (!CART.length) { alert('سبد خرید خالی است'); return; }
  if (confirm('آیا می‌خواهید به صفحهٔ پرداخت منتقل شوید؟')) {
    alert('در حال انتقال به درگاه پرداخت...');
    // در حالت واقعی اینجا کاربر به درگاه پرداخت هدایت می‌شود
  }
}

/* ===========================
   Event Listeners
   =========================== */
document.addEventListener('DOMContentLoaded', () => {
  renderFilters();
  renderProducts();
  renderCartBadge();

  // فیلتر قیمت
  const priceRange = el('priceRange');
  if (priceRange) {
    priceRange.addEventListener('input', () => {
      const val = parseInt(priceRange.value);
      el('priceVal').textContent = `0 - ${(val * 1000).toLocaleString('fa-IR')}`;
      applyFilters();
    });
  }

  // فیلتر نوع و رنگ
  document.addEventListener('click', e => {
    if (e.target.classList.contains('chip') && e.target.parentElement.id.includes('Chips')) {
      e.target.classList.toggle('active');
      applyFilters();
    }
  });

  // جستجو
  const searchInput = el('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => { state.q = searchInput.value; applySearch(); });
  }

  // دکمه‌های عمومی
  if (el('clearFilters')) el('clearFilters').addEventListener('click', clearFilters);
  if (el('closeModal')) el('closeModal').addEventListener('click', closeModal);
  if (el('addToCartBtn')) el('addToCartBtn').addEventListener('click', addToCartFromModal);
  if (el('cartBtn')) el('cartBtn').addEventListener('click', openCart);
  if (el('closeCart')) el('closeCart').addEventListener('click', closeCart);
  if (el('clearCart')) el('clearCart').addEventListener('click', clearCart);
  if (el('checkoutNow')) el('checkoutNow').addEventListener('click', checkout);
  if (el('adminToggle')) el('adminToggle').addEventListener('click', toggleAdminPanel);
  if (el('adminClose')) el('adminClose').addEventListener('click', toggleAdminPanel);
  if (el('adminAdd')) el('adminAdd').addEventListener('click', () => {
    editingIndex = -1;
    ['pTitle','pSKU','pPrice','pStock','pColors','pSizes'].forEach(id => el(id).value = '');
    el('adminForm').style.display = 'block';
  });
  if (el('saveProduct')) el('saveProduct').addEventListener('click', saveProduct);
  if (el('chatToggle')) el('chatToggle').addEventListener('click', toggleChat);
  if (el('chatSend')) el('chatSend').addEventListener('click', sendChat);
  if (el('chatInput')) el('chatInput').addEventListener('keypress', e => { if (e.key === 'Enter') sendChat(); });

  // کلیک خارج از مدال
  window.addEventListener('click', e => { if (e.target.id === 'productModal') closeModal(); });
});

// برای دسترسی از HTML
window.openProductModal = openProductModal;
window.addToCart = addToCart;
window.updateCartItem = updateCartItem;
window.removeCartItem = removeCartItem;
window.selectColor = selectColor;
window.selectSize = selectSize;
window.setModalImage = setModalImage;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.toggleChat = toggleChat;
window.sendChat = sendChat;