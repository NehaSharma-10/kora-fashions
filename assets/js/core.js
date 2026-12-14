/* KORA core — helpers, persisted state and cart operations */

const $ = (sel) => document.querySelector(sel);
const money = (n) => '₹' + Number(n).toLocaleString('en-IN');
const getProduct = (id) => PRODUCTS.find(p => p.id === id);
const productUrl = (id) => 'product-' + id + '.html';
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Broken remote images fall back to a local, inline placeholder */
const FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><rect width="100%" height="100%" fill="#D9D7D1"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="46" fill="#111111">KORA</text></svg>');
document.addEventListener('error', function (e) {
    if (e.target instanceof HTMLImageElement && !e.target.dataset.fb) {
        e.target.dataset.fb = '1';
        e.target.src = FALLBACK;
    }
}, true);

const store = {
    get(key, fallback) {
        try { const v = localStorage.getItem('kora_' + key); return v === null ? fallback : JSON.parse(v); }
        catch (e) { return fallback; }
    },
    set(key, val) { try { localStorage.setItem('kora_' + key, JSON.stringify(val)); } catch (e) { /* private mode */ } },
    remove(key) { try { localStorage.removeItem('kora_' + key); } catch (e) { /* private mode */ } }
};

let cart = store.get('cart', []).filter(l => getProduct(l.id));
let orders = store.get('orders', []);
let user = store.get('user', null);
let wishlist = store.get('wishlist', []).filter(id => getProduct(id));

function toast(message) {
    const el = document.createElement('div');
    el.className = 'fade-in bg-deepBlack text-bone px-6 py-3 text-xs font-mono uppercase tracking-widest shadow-2xl border border-bone/20 max-w-sm';
    el.textContent = message;
    const box = $('#toasts');
    if (!box) return;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3200);
}

function saveCart() {
    store.set('cart', cart);
    updateBagCount();
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
}

function updateBagCount() {
    const el = $('#bag-count');
    if (!el) return;
    el.textContent = cart.reduce((n, l) => n + l.qty, 0);
    el.classList.add('scale-125');
    setTimeout(() => el.classList.remove('scale-125'), 200);
}

const lineKey = (l) => l.id + '|' + l.size + '|' + l.color;

function addToCart(id, size, color, qty = 1) {
    const p = getProduct(id);
    if (!p) return;
    const key = lineKey({ id, size, color });
    const existing = cart.find(l => lineKey(l) === key);
    if (existing) existing.qty += qty;
    else cart.push({ id, size, color, qty });
    saveCart();
    toast('Added — ' + p.name);
    openCart();
}

function quickAdd(id) {
    const p = getProduct(id);
    if (p) addToCart(id, 'M', COLORS[p.colors[0]].name, 1);
}

function changeQty(key, delta) {
    const line = cart.find(l => lineKey(l) === key);
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) cart = cart.filter(l => lineKey(l) !== key);
    saveCart();
    if (document.body.dataset.page === 'cart' || document.body.dataset.page === 'checkout') renderPage();
}

function removeFromCart(key) {
    cart = cart.filter(l => lineKey(l) !== key);
    saveCart();
    if (document.body.dataset.page === 'cart' || document.body.dataset.page === 'checkout') renderPage();
    toast('Removed from bag');
}

function cartTotals() {
    const subtotal = cart.reduce((sum, l) => sum + getProduct(l.id).price * l.qty, 0);
    const shipping = subtotal === 0 || subtotal >= 2000 ? 0 : 149;
    return { subtotal, shipping, total: subtotal + shipping };
}

function colorHex(name) {
    const found = Object.values(COLORS).find(c => c.name === name);
    return found ? found.hex : '#111111';
}

function cartLines(editable = true) {
    if (!cart.length) return '<p class="text-sm text-deepBlack/60 font-mono py-10 text-center">Your bag is empty.</p>';
    return cart.map(l => {
        const p = getProduct(l.id);
        const key = lineKey(l);
        const controls = editable
            ? `<div class="flex items-center border border-deepBlack/20 w-fit">
                    <button type="button" data-action="qty-dec" data-key="${esc(key)}" class="w-8 h-8 hover:bg-deepBlack hover:text-bone" aria-label="Decrease quantity">−</button>
                    <span class="w-8 text-center text-xs font-mono">${l.qty}</span>
                    <button type="button" data-action="qty-inc" data-key="${esc(key)}" class="w-8 h-8 hover:bg-deepBlack hover:text-bone" aria-label="Increase quantity">+</button>
               </div>
               <button type="button" data-action="cart-remove" data-key="${esc(key)}" class="text-[10px] font-mono uppercase underline text-deepBlack/50 hover:text-tomatoRed">Remove</button>`
            : `<span class="text-xs font-mono text-deepBlack/60">Qty ${l.qty}</span>`;
        return `<div class="flex gap-4 py-5 border-b border-deepBlack/10">
            <div class="w-20 h-24 bg-softGrey shrink-0 overflow-hidden cursor-pointer" data-action="open-product" data-id="${p.id}">
                <img src="${p.images[0]}" alt="${esc(p.name)}" class="w-full h-full object-cover">
            </div>
            <div class="flex-1 min-w-0">
                <div class="flex justify-between gap-3">
                    <button type="button" data-action="open-product" data-id="${p.id}" class="text-sm font-bold text-left hover:text-tomatoRed">${esc(p.name)}</button>
                    <span class="text-sm font-bold shrink-0">${money(p.price * l.qty)}</span>
                </div>
                <div class="text-[10px] font-mono uppercase text-deepBlack/50 mt-1 flex items-center gap-2">
                    <span class="w-3 h-3 rounded-full inline-block border border-deepBlack/20" style="background:${colorHex(l.color)}"></span>
                    ${esc(l.color)} · ${esc(l.size)}
                </div>
                <div class="flex items-center justify-between mt-3">${controls}</div>
            </div>
        </div>`;
    }).join('');
}

function summaryHTML() {
    const t = cartTotals();
    return `<div class="space-y-2 text-sm font-mono border-t border-deepBlack/20 pt-4">
        <div class="flex justify-between"><span class="text-deepBlack/60">Subtotal</span><span>${money(t.subtotal)}</span></div>
        <div class="flex justify-between"><span class="text-deepBlack/60">Shipping</span><span>${t.shipping ? money(t.shipping) : 'FREE'}</span></div>
        <div class="flex justify-between text-base font-bold border-t border-deepBlack/10 pt-3"><span>Total</span><span>${money(t.total)}</span></div>
    </div>`;
}

function isWishlisted(id) { return wishlist.includes(id); }

function toggleWishlist(id) {
    wishlist = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id];
    store.set('wishlist', wishlist);
    const btn = $('[data-action="wishlist"]');
    if (btn) btn.textContent = wishlist.includes(id) ? '♥ SAVED TO WISHLIST' : '♡ SAVE TO WISHLIST';
    toast(wishlist.includes(id) ? 'Saved to wishlist' : 'Removed from wishlist');
}
