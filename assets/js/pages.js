/* KORA pages — one renderer per page, selected from <body data-page> */

let shopList = [];
let pdp = { id: null, size: 'M', color: null, qty: 1 };

function renderPage() {
    const page = document.body.dataset.page;
    const el = $('#page-content');
    if (!el) return;
    if (page === 'home') { initHome(); return; }
    switch (page) {
        case 'shop': el.innerHTML = renderShopPage(); break;
        case 'product': el.innerHTML = renderProductPage(); break;
        case 'cart': el.innerHTML = renderCartPage(); break;
        case 'checkout': el.innerHTML = renderCheckoutPage(); toggleCardFields(); break;
        case 'order': el.innerHTML = renderOrderPage(); break;
        case 'account': el.innerHTML = renderAccountPage(); break;
        case 'contact': el.innerHTML = renderContactPage(); break;
        case 'faq': el.innerHTML = renderFaqPage(); break;
        case 'size-guide': el.innerHTML = renderSizeGuidePage(); break;
        default: el.innerHTML = renderInfoPage(page);
    }
    el.classList.add('fade-in');
}

/* ---- home ---- */
function initHome() {
    const grid = $('#new-arrivals-grid');
    if (grid) grid.innerHTML = PRODUCTS.filter(p => p.collections.includes('new')).slice(0, 4).map(productCard).join('');
}

/* ---- collection pages ---- */
function renderShopPage() {
    const cat = document.body.dataset.category;
    const meta = {
        new: ['[ THE LATEST ]', 'NEW ARRIVALS', 'Fresh cuts in breathable cotton, linen and handloom blends.'],
        clothing: ['[ DIRECTORY / 01 ]', 'CLOTHING', 'Considered separates designed to work together and on their own.'],
        sets: ['[ DIRECTORY / 02 ]', 'SETS', 'Two pieces, endless combinations. Our easiest way to get dressed.'],
        essentials: ['[ DIRECTORY / 03 ]', 'ESSENTIALS', 'The quiet foundations of a good wardrobe. Made to be worn often.'],
        sale: ['[ END OF SEASON ]', 'SALE EDIT', 'Last pieces from the season, at 20–30% off. Final stock.']
    }[cat] || ['[ COLLECTION ]', 'THE COLLECTION', ''];;
    shopList = PRODUCTS.filter(p => cat === 'sale' ? p.collections.includes('sale') : cat === 'new' ? p.collections.includes('new') : p.category.toLowerCase() === cat);
    return `<div class="max-w-7xl mx-auto px-6 pb-24">
        ${crumbs([{ label: meta[1] }])}
        ${pageHead(meta[0], meta[1], meta[2])}
        <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
            <p class="text-xs font-mono uppercase text-deepBlack/50">${shopList.length} pieces</p>
            <label class="text-xs font-mono uppercase flex items-center gap-3">Sort by
                <select data-action="sort-shop" class="border border-deepBlack/30 bg-transparent px-3 py-2 text-xs font-sans">
                    <option value="featured">Featured</option>
                    <option value="low">Price: low to high</option>
                    <option value="high">Price: high to low</option>
                </select>
            </label>
        </div>
        <div id="shop-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">${shopList.map(productCard).join('')}</div>
    </div>`;
}

function sortShop(value) {
    let list = shopList;
    if (value === 'low') list = [...shopList].sort((a, b) => a.price - b.price);
    if (value === 'high') list = [...shopList].sort((a, b) => b.price - a.price);
    $('#shop-grid').innerHTML = list.map(productCard).join('');
}

/* ---- product detail ---- */
function renderProductPage() {
    const id = document.body.dataset.product || new URLSearchParams(location.search).get('id');
    const p = getProduct(id) || PRODUCTS[0];
    pdp = { id: p.id, size: 'M', color: COLORS[p.colors[0]].name, qty: 1 };
    const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    const related = PRODUCTS.filter(x => x.id !== p.id && (x.category === p.category || x.collections.some(c => p.collections.includes(c)))).slice(0, 4);
    return `<div class="max-w-7xl mx-auto px-6 pb-24">
        ${crumbs([{ label: p.category }, { label: p.name }])}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div class="lg:col-span-7">
                <div class="bg-softGrey h-[480px] sm:h-[720px] relative overflow-hidden">
                    <img id="pdp-image" src="${p.images[0]}" alt="${esc(p.name)}" class="w-full h-full object-cover">
                    ${p.badge ? `<div class="absolute top-4 left-4 bg-deepBlack text-bone px-3 py-1 text-xs font-mono uppercase">${esc(p.badge)}</div>` : ''}
                    ${discount ? `<div class="absolute top-4 right-4 bg-tomatoRed text-bone px-3 py-1 text-xs font-mono uppercase">-${discount}%</div>` : ''}
                </div>
                <div class="flex gap-3 mt-3">
                    ${p.images.map((img, i) => `<button type="button" data-action="pdp-image" data-index="${i}" class="w-20 h-24 bg-softGrey overflow-hidden border-2 ${i === 0 ? 'border-deepBlack' : 'border-transparent'} hover:border-deepBlack" aria-label="View image ${i + 1}"><img src="${img}" alt="${esc(p.name)} view ${i + 1}" class="w-full h-full object-cover"></button>`).join('')}
                </div>
            </div>
            <div class="lg:col-span-5">
                <div class="lg:sticky lg:top-32">
                    <span class="text-xs font-mono uppercase tracking-widest text-tomatoRed">KORA / ${esc(p.category.toUpperCase())}</span>
                    <h1 class="text-4xl sm:text-5xl font-bold tracking-tight mt-3">${esc(p.name)}</h1>
                    <div class="flex items-baseline gap-3 mt-4">
                        <span class="text-2xl font-bold font-mono">${money(p.price)}</span>
                        ${p.oldPrice ? `<span class="text-base text-deepBlack/40 line-through font-mono">${money(p.oldPrice)}</span>` : ''}
                    </div>
                    <p class="text-sm text-deepBlack/70 mt-6 leading-relaxed">${esc(p.description)}</p>

                    <div class="mt-8">
                        <span class="block text-xs font-mono uppercase text-deepBlack/60 mb-3">Color: <span id="pdp-color-label" class="font-bold text-deepBlack">${esc(pdp.color)}</span></span>
                        <div class="flex gap-3">
                            ${p.colors.map(c => `<button type="button" data-action="pdp-color" data-color="${COLORS[c].name}" title="${COLORS[c].name}" class="w-9 h-9 rounded-full border-2 border-deepBlack/20 ring-2 ring-offset-2 ring-transparent hover:ring-deepBlack transition-all ${COLORS[c].name === pdp.color ? 'ring-deepBlack' : ''}" style="background:${COLORS[c].hex}"></button>`).join('')}
                        </div>
                    </div>

                    <div class="mt-8">
                        <div class="flex justify-between items-center mb-3">
                            <span class="text-xs font-mono uppercase text-deepBlack/60">Select size</span>
                            <a href="size-guide.html" class="text-xs underline text-deepBlack/60 hover:text-tomatoRed">Size Guide</a>
                        </div>
                        <div class="grid grid-cols-5 gap-2">
                            ${SIZES.map(s => `<button type="button" data-action="pdp-size" data-size="${s}" class="pdp-size py-3 text-xs font-bold border ${s === 'M' ? 'border-deepBlack bg-deepBlack text-bone' : 'border-deepBlack/20 hover:border-deepBlack'} transition-colors">${s}</button>`).join('')}
                        </div>
                    </div>

                    <div class="mt-8 flex items-center gap-4">
                        <span class="text-xs font-mono uppercase text-deepBlack/60">Quantity</span>
                        <div class="flex items-center border border-deepBlack/30">
                            <button type="button" data-action="pdp-qty" data-delta="-1" class="w-10 h-10 hover:bg-deepBlack hover:text-bone">−</button>
                            <span id="pdp-qty" class="w-10 text-center text-sm font-mono">1</span>
                            <button type="button" data-action="pdp-qty" data-delta="1" class="w-10 h-10 hover:bg-deepBlack hover:text-bone">+</button>
                        </div>
                    </div>

                    <button type="button" data-action="add-pdp" class="w-full bg-deepBlack text-bone py-4 mt-8 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">ADD TO BAG — ${money(p.price)}</button>
                    <button type="button" data-action="wishlist" data-id="${p.id}" class="w-full border border-deepBlack py-4 mt-2 text-xs font-semibold uppercase tracking-widest hover:bg-deepBlack hover:text-bone transition-colors">${isWishlisted(p.id) ? '♥ SAVED TO WISHLIST' : '♡ SAVE TO WISHLIST'}</button>

                    <div class="mt-8 border-t border-deepBlack/10">
                        ${accordion('Details & fit', `<ul class="space-y-2 text-sm text-deepBlack/70 leading-relaxed"><li>${esc(p.fabric)}</li><li>${esc(p.fit)}</li>${p.details.map(d => `<li>${esc(d)}</li>`).join('')}</ul>`)}
                        ${accordion('Care', `<p class="text-sm text-deepBlack/70 leading-relaxed">${esc(p.care)}. Store flat or folded in a cool, dry place.</p>`)}
                        ${accordion('Shipping & returns', `<p class="text-sm text-deepBlack/70 leading-relaxed">Free shipping above ₹2,000. Easy 14-day returns on unworn pieces with tags attached. <a href="shipping.html" class="underline">Read more →</a></p>`)}
                    </div>
                </div>
            </div>
        </div>
        <section class="mt-24 border-t border-deepBlack/10 pt-16">
            <h2 class="text-3xl sm:text-5xl font-bold tracking-tighter mb-10">YOU MAY ALSO LIKE</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">${related.map(productCard).join('')}</div>
        </section>
    </div>`;
}

function updatePdpImage(i) {
    const img = $('#pdp-image');
    if (img) img.src = getProduct(pdp.id).images[i];
    document.querySelectorAll('[data-action="pdp-image"]').forEach((b, n) => {
        b.classList.toggle('border-deepBlack', n === i);
        b.classList.toggle('border-transparent', n !== i);
    });
}

function updatePdpColor(name, btn) {
    pdp.color = name;
    $('#pdp-color-label').textContent = name;
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('ring-deepBlack'));
    btn.classList.add('ring-deepBlack');
}

function updatePdpSize(size, btn) {
    pdp.size = size;
    btn.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('bg-deepBlack', 'text-bone', 'border-deepBlack'));
    btn.classList.add('bg-deepBlack', 'text-bone', 'border-deepBlack');
}

function updatePdpQty(delta) {
    pdp.qty = Math.max(1, Math.min(10, pdp.qty + delta));
    $('#pdp-qty').textContent = pdp.qty;
}

/* ---- bag ---- */
function renderCartPage() {
    return `<div class="max-w-6xl mx-auto px-6 pb-24">
        ${crumbs([{ label: 'Shopping bag' }])}
        ${pageHead('[ YOUR SELECTION ]', 'SHOPPING BAG', 'Review your pieces before checkout.')}
        ${cart.length ? `<div class="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div class="lg:col-span-7">${cartLines(true)}
                <a href="new.html" class="inline-block mt-6 text-xs font-mono uppercase underline hover:text-tomatoRed">← Continue shopping</a>
            </div>
            <div class="lg:col-span-5">
                <div class="bg-bone border border-deepBlack/20 p-8 sticky top-32">
                    <h2 class="text-xl font-bold tracking-tight mb-6">ORDER SUMMARY</h2>
                    ${summaryHTML()}
                    <a href="checkout.html" class="block w-full bg-deepBlack text-bone py-4 mt-8 text-xs font-semibold uppercase tracking-widest text-center hover:bg-tomatoRed transition-colors">Proceed to checkout →</a>
                    <div class="mt-6 pt-6 border-t border-deepBlack/10 space-y-2 text-xs font-mono text-deepBlack/60">
                        <div>✓ Complimentary shipping over ₹2,000</div><div>✓ 14-day easy returns</div><div>✓ Secure payments</div>
                    </div>
                </div>
            </div>
        </div>` : `<div class="text-center py-24 border border-deepBlack/10">
            <div class="text-5xl mb-4">◇</div>
            <h2 class="text-3xl font-bold tracking-tight mb-4">YOUR BAG IS EMPTY</h2>
            <p class="text-sm text-deepBlack/60 mb-8">Good things start with one piece.</p>
            <a href="new.html" class="inline-block bg-deepBlack text-bone px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Shop new arrivals →</a>
        </div>`}
    </div>`;
}

/* ---- checkout ---- */
function renderCheckoutPage() {
    if (!cart.length) return renderCartPage();
    const t = cartTotals();
    return `<div class="max-w-6xl mx-auto px-6 pb-24">
        ${crumbs([{ label: 'Bag' }, { label: 'Checkout' }])}
        ${pageHead('[ ALMOST THERE ]', 'CHECKOUT', 'A few details and your KORA pieces are on their way.')}
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <form data-form="checkout" class="lg:col-span-7 space-y-10">
                <section>
                    <h2 class="text-xs font-mono uppercase tracking-widest text-tomatoRed mb-5">01 / Contact</h2>
                    <div class="grid sm:grid-cols-2 gap-4">
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">Full name
                            <input name="name" required value="${esc(user ? user.name : '')}" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="Your name"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">Email address
                            <input name="email" type="email" required value="${esc(user ? user.email : '')}" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="you@example.com"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60 sm:col-span-2">Phone
                            <input name="phone" type="tel" required pattern="[0-9+\s\-]{10,15}" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="+91 98765 43210"></label>
                    </div>
                </section>
                <section>
                    <h2 class="text-xs font-mono uppercase tracking-widest text-tomatoRed mb-5">02 / Delivery address</h2>
                    <div class="grid sm:grid-cols-2 gap-4">
                        <label class="block text-xs font-mono uppercase text-deepBlack/60 sm:col-span-2">Street address
                            <input name="address" required class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="Flat, building, street"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">City
                            <input name="city" required class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="New Delhi"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">State
                            <input name="state" required class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="Delhi"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">PIN code
                            <input name="pin" required pattern="[0-9]{6}" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="110001"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">Landmark (optional)
                            <input name="landmark" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="Near metro station"></label>
                    </div>
                </section>
                <section>
                    <h2 class="text-xs font-mono uppercase tracking-widest text-tomatoRed mb-5">03 / Payment</h2>
                    <div class="space-y-3">
                        <label class="flex items-start gap-3 border border-deepBlack/30 p-4 cursor-pointer hover:border-deepBlack">
                            <input type="radio" name="payment" value="UPI" checked class="mt-1 accent-tomatoRed">
                            <span><span class="block text-sm font-bold">UPI</span><span class="block text-xs text-deepBlack/60 mt-1">Pay using any UPI app · instant confirmation</span></span></label>
                        <label class="flex items-start gap-3 border border-deepBlack/30 p-4 cursor-pointer hover:border-deepBlack">
                            <input type="radio" name="payment" value="Card" class="mt-1 accent-tomatoRed">
                            <span><span class="block text-sm font-bold">Credit / Debit card</span><span class="block text-xs text-deepBlack/60 mt-1">Visa, Mastercard, RuPay</span></span></label>
                        <label class="flex items-start gap-3 border border-deepBlack/30 p-4 cursor-pointer hover:border-deepBlack">
                            <input type="radio" name="payment" value="Cash on delivery" class="mt-1 accent-tomatoRed">
                            <span><span class="block text-sm font-bold">Cash on delivery</span><span class="block text-xs text-deepBlack/60 mt-1">Pay when your order arrives · ₹50 handling fee</span></span></label>
                    </div>
                    <div id="card-fields" class="hidden grid sm:grid-cols-2 gap-4 mt-4 border border-deepBlack/10 p-4">
                        <label class="block text-xs font-mono uppercase text-deepBlack/60 sm:col-span-2">Card number
                            <input name="card" inputmode="numeric" maxlength="19" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="0000 0000 0000 0000"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">Expiry
                            <input name="expiry" maxlength="5" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="MM/YY"></label>
                        <label class="block text-xs font-mono uppercase text-deepBlack/60">CVV
                            <input name="cvv" type="password" maxlength="4" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="•••"></label>
                    </div>
                </section>
                <button type="submit" class="w-full bg-deepBlack text-bone py-5 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Place order — ${money(t.total)}</button>
                <p class="text-[10px] font-mono uppercase text-deepBlack/50 text-center">By placing an order you agree to our <a href="terms.html" class="underline">Terms</a> and <a href="privacy.html" class="underline">Privacy Policy</a>.</p>
            </form>
            <aside class="lg:col-span-5">
                <div class="border border-deepBlack/20 p-8 sticky top-32">
                    <h2 class="text-xl font-bold tracking-tight mb-6">YOUR ORDER (${cart.reduce((n, l) => n + l.qty, 0)})</h2>
                    <div class="max-h-80 overflow-y-auto">${cartLines(false)}</div>
                    ${summaryHTML()}
                </div>
            </aside>
        </div>
    </div>`;
}

function toggleCardFields() {
    const fields = $('#card-fields');
    if (!fields) return;
    const checked = document.querySelector('input[name="payment"]:checked');
    const isCard = checked && checked.value === 'Card';
    fields.classList.toggle('hidden', !isCard);
    fields.querySelectorAll('input').forEach(i => { i.required = !!isCard; });
}

function placeOrder(form) {
    const f = new FormData(form);
    const payment = f.get('payment');
    const t = cartTotals();
    const fee = payment === 'Cash on delivery' ? 50 : 0;
    const id = 'KR' + Date.now().toString().slice(-8);
    const order = {
        id, items: cart, total: t.total + fee, payment,
        customer: { name: f.get('name'), email: f.get('email'), phone: f.get('phone') },
        address: [f.get('address'), f.get('city'), f.get('state'), f.get('pin')].filter(Boolean).join(', '),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        status: 'Processing'
    };
    orders.unshift(order);
    store.set('orders', orders);
    if (!user) { user = { name: order.customer.name, email: order.customer.email }; store.set('user', user); }
    cart = [];
    saveCart();
    toast('Order placed successfully');
    location.href = 'order.html?id=' + encodeURIComponent(id);
}

function renderOrderPage() {
    const id = new URLSearchParams(location.search).get('id') || '';
    const o = orders.find(x => String(x.id).toLowerCase() === id.toLowerCase()) || orders[0];
    if (!o) return renderNotFound();
    return `<div class="max-w-3xl mx-auto px-6 pb-24 text-center">
        ${crumbs([{ label: 'Order confirmation' }])}
        <div class="w-16 h-16 rounded-full bg-deepBlack text-bone flex items-center justify-center text-2xl mx-auto mb-8">✓</div>
        <span class="text-xs font-mono uppercase tracking-widest text-tomatoRed">[ ORDER CONFIRMED ]</span>
        <h1 class="text-4xl sm:text-6xl font-bold tracking-tighter mt-3">THANK YOU, ${esc(o.customer.name.split(' ')[0]).toUpperCase()}.</h1>
        <p class="text-sm text-deepBlack/60 mt-5 max-w-lg mx-auto leading-relaxed">Your order is confirmed. We've sent the details to ${esc(o.customer.email)}. You'll hear from us again when it ships.</p>
        <div class="border border-deepBlack/20 p-8 mt-12 text-left">
            <div class="grid sm:grid-cols-2 gap-6 text-xs font-mono uppercase">
                <div><span class="text-deepBlack/50 block mb-1">Order number</span><span class="font-bold text-base">${esc(o.id)}</span></div>
                <div><span class="text-deepBlack/50 block mb-1">Order date</span><span class="font-bold text-base">${esc(o.date)}</span></div>
                <div><span class="text-deepBlack/50 block mb-1">Payment</span><span class="font-bold text-base">${esc(o.payment)}</span></div>
                <div><span class="text-deepBlack/50 block mb-1">Total paid</span><span class="font-bold text-base">${money(o.total)}</span></div>
                <div class="sm:col-span-2"><span class="text-deepBlack/50 block mb-1">Delivering to</span><span class="font-bold text-base normal-case">${esc(o.address)}</span></div>
            </div>
            <div class="border-t border-deepBlack/10 mt-8 pt-6 space-y-3">
                ${o.items.map(l => { const p = getProduct(l.id); return `<div class="flex justify-between text-sm"><span>${esc(p.name)} <span class="text-deepBlack/50 font-mono text-xs">(${esc(l.size)} · ${esc(l.color)} · ×${l.qty})</span></span><span class="font-bold">${money(p.price * l.qty)}</span></div>`; }).join('')}
            </div>
        </div>
        <div class="mt-10 flex flex-col sm:flex-row justify-center gap-3">
            <a href="new.html" class="bg-deepBlack text-bone px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Continue shopping →</a>
            <a href="account.html" class="border border-deepBlack px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-deepBlack hover:text-bone transition-colors">View my orders</a>
        </div>
    </div>`;
}

/* ---- account ---- */
function renderAccountPage() {
    if (!user) return `<div class="max-w-md mx-auto px-6 pb-24">
        ${crumbs([{ label: 'Account' }])}
        ${pageHead('[ YOUR SPACE ]', 'ACCOUNT', 'Sign in to view orders and your wishlist.')}
        <form data-form="signin" class="border border-deepBlack/20 p-8 space-y-5">
            <label class="block text-xs font-mono uppercase text-deepBlack/60">Name
                <input name="name" required class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="Your name"></label>
            <label class="block text-xs font-mono uppercase text-deepBlack/60">Email address
                <input name="email" type="email" required class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="you@example.com"></label>
            <button type="submit" class="w-full bg-deepBlack text-bone py-4 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Sign in →</button>
            <p class="text-[10px] font-mono text-deepBlack/50 leading-relaxed">This demo account is stored locally on your device. No password needed.</p>
        </form>
    </div>`;
    return `<div class="max-w-5xl mx-auto px-6 pb-24">
        ${crumbs([{ label: 'My account' }])}
        ${pageHead('[ YOUR SPACE ]', 'HELLO, ' + user.name.split(' ')[0].toUpperCase(), user.email)}
        <div class="grid md:grid-cols-2 gap-10">
            <section>
                <h2 class="text-xs font-mono uppercase tracking-widest text-tomatoRed mb-5">Order history</h2>
                ${orders.length ? orders.map(o => `<div class="border border-deepBlack/20 p-5 mb-3 flex justify-between items-start gap-4">
                    <div><div class="font-bold text-sm">${esc(o.id)}</div><div class="text-xs font-mono text-deepBlack/50 mt-1">${esc(o.date)} · ${o.items.reduce((n, l) => n + l.qty, 0)} item(s)</div><div class="text-xs font-mono mt-2 text-tomatoRed">${esc(o.status)}</div></div>
                    <div class="text-right"><div class="font-bold">${money(o.total)}</div><a href="order.html?id=${encodeURIComponent(o.id)}" class="text-[10px] font-mono underline">Details →</a></div>
                </div>`).join('') : '<p class="text-sm text-deepBlack/60 font-mono">No orders yet. <a href="new.html" class="underline">Start shopping →</a></p>'}
            </section>
            <section>
                <h2 class="text-xs font-mono uppercase tracking-widest text-tomatoRed mb-5">Wishlist</h2>
                ${wishlist.length ? `<div class="grid grid-cols-2 gap-4">${wishlist.map(getProduct).filter(Boolean).map(productCard).join('')}</div>` : '<p class="text-sm text-deepBlack/60 font-mono">Nothing saved yet. Tap the heart on a product to save it here.</p>'}
                <button type="button" data-action="sign-out" class="mt-10 border border-deepBlack px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-deepBlack hover:text-bone transition-colors">Sign out</button>
            </section>
        </div>
    </div>`;
}

/* ---- editorial / help pages ---- */
function renderInfoPage(key) {
    const d = INFO[key];
    if (!d) return renderNotFound();
    return `<div class="max-w-5xl mx-auto px-6 pb-24">
        ${crumbs([{ label: d.title }])}
        ${pageHead(d.label, d.title, d.intro)}
        ${d.stats.length ? `<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">${d.stats.map(s => `<div class="bg-deepBlack text-bone p-6"><div class="text-2xl font-bold tracking-tight">${esc(s[0])}</div><div class="text-[10px] font-mono uppercase text-bone/60 mt-2">${esc(s[1])}</div></div>`).join('')}</div>` : ''}
        <div class="grid md:grid-cols-2 gap-x-16 gap-y-10">
            ${d.sections.map((s, i) => `<section><span class="text-xs font-mono text-tomatoRed">0${i + 1} /</span><h2 class="text-2xl font-bold tracking-tight mt-2 mb-4">${esc(s[0])}</h2><p class="text-sm text-deepBlack/70 leading-relaxed">${esc(s[1])}</p></section>`).join('')}
        </div>
        <div class="mt-20 border-t border-deepBlack/10 pt-10 flex flex-wrap gap-4">
            <a href="contact.html" class="bg-deepBlack text-bone px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Contact us →</a>
            <a href="new.html" class="border border-deepBlack px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-deepBlack hover:text-bone transition-colors">Shop the collection</a>
        </div>
    </div>`;
}

function renderContactPage() {
    return `<div class="max-w-5xl mx-auto px-6 pb-24">
        ${crumbs([{ label: 'Contact' }])}
        ${pageHead('[ SAY HELLO ]', "WE'RE LISTENING.", 'Questions about fit, fabric, or an order? Write to us — a real person will reply within one working day.')}
        <div class="grid md:grid-cols-3 gap-10">
            <div class="md:col-span-1 space-y-8">
                <div><span class="text-xs font-mono uppercase text-deepBlack/50">Email</span><a href="mailto:hello@kora.studio" class="block text-lg font-bold mt-2 hover:text-tomatoRed">hello@kora.studio</a></div>
                <div><span class="text-xs font-mono uppercase text-deepBlack/50">Studio</span><p class="text-lg font-bold mt-2">Jaipur, Rajasthan<br>India</p></div>
                <div><span class="text-xs font-mono uppercase text-deepBlack/50">Hours</span><p class="text-sm text-deepBlack/70 mt-2 leading-relaxed">Monday – Saturday<br>10:00 AM – 6:00 PM IST</p></div>
            </div>
            <form data-form="contact" class="md:col-span-2 border border-deepBlack/20 p-8 space-y-5">
                <div class="grid sm:grid-cols-2 gap-5">
                    <label class="block text-xs font-mono uppercase text-deepBlack/60">Your name<input name="name" required class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="Your name"></label>
                    <label class="block text-xs font-mono uppercase text-deepBlack/60">Email<input name="email" type="email" required class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="you@example.com"></label>
                </div>
                <label class="block text-xs font-mono uppercase text-deepBlack/60">Order number (optional)<input name="order" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="KR12345678"></label>
                <label class="block text-xs font-mono uppercase text-deepBlack/60">Message<textarea name="message" required rows="5" class="w-full border border-deepBlack/30 bg-transparent px-4 py-3 mt-2 text-sm font-sans" placeholder="How can we help?"></textarea></label>
                <button type="submit" class="bg-deepBlack text-bone px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Send message →</button>
                <div id="contact-msg" class="text-xs font-mono text-tomatoRed hidden">Thanks for writing. We'll be in touch shortly.</div>
            </form>
        </div>
    </div>`;
}

function renderFaqPage() {
    return `<div class="max-w-4xl mx-auto px-6 pb-24">
        ${crumbs([{ label: 'FAQs' }])}
        ${pageHead('[ GOOD QUESTIONS ]', 'FAQS', 'Everything people ask us most. Still stuck? Write to hello@kora.studio.')}
        <div class="border-t border-deepBlack/20">
            ${FAQS.map((f, i) => accordion(`0${i + 1} / ${f[0]}`, `<p class="text-sm text-deepBlack/70 leading-relaxed">${esc(f[1])}</p>`)).join('')}
        </div>
        <div class="mt-16 bg-deepBlack text-bone p-10 text-center">
            <h2 class="text-2xl font-bold tracking-tight mb-3">STILL NEED A HAND?</h2>
            <p class="text-sm text-bone/60 mb-6">Our studio team replies within one working day.</p>
            <a href="contact.html" class="inline-block bg-bone text-deepBlack px-8 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-butterYellow transition-colors">Contact us →</a>
        </div>
    </div>`;
}

function renderSizeGuidePage() {
    const rows = [['XS', '32', '26', '34', '36'], ['S', '34', '28', '36', '38'], ['M', '36', '30', '38', '40'], ['L', '38', '32', '40', '42'], ['XL', '40', '34', '42', '44']];
    return `<div class="max-w-4xl mx-auto px-6 pb-24">
        ${crumbs([{ label: 'Size guide' }])}
        ${pageHead('[ FIND YOUR FIT ]', 'SIZE GUIDE', 'All measurements are in inches and refer to the body, not the garment. Our fits are relaxed — if you\'re between sizes, size up.')}
        <div class="overflow-x-auto border border-deepBlack/20">
            <table class="w-full text-sm min-w-[560px]">
                <thead class="bg-deepBlack text-bone text-xs font-mono uppercase tracking-widest">
                    <tr><th class="text-left p-4">Size</th><th class="text-left p-4">Chest</th><th class="text-left p-4">Waist</th><th class="text-left p-4">Hip</th><th class="text-left p-4">Shoulder</th></tr>
                </thead>
                <tbody>${rows.map(r => `<tr class="border-b border-deepBlack/10"><td class="p-4 font-bold">${r[0]}</td>${r.slice(1).map(v => `<td class="p-4 font-mono text-deepBlack/70">${v}″</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
        </div>
        <div class="grid sm:grid-cols-2 gap-8 mt-12">
            <div><h2 class="text-xl font-bold tracking-tight mb-3">How to measure</h2><p class="text-sm text-deepBlack/70 leading-relaxed">Chest: around the fullest part, keeping the tape level. Waist: at the narrowest point. Hip: around the fullest part. Shoulder: from one seam to the other across the back.</p></div>
            <div><h2 class="text-xl font-bold tracking-tight mb-3">Between sizes?</h2><p class="text-sm text-deepBlack/70 leading-relaxed">Our separates are cut with room to move. For structured pieces like the waistcoat, choose your exact chest measurement. For sets and tees, size up for an easier drape.</p></div>
        </div>
        <a href="contact.html" class="inline-block mt-12 border border-deepBlack px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-deepBlack hover:text-bone transition-colors">Ask about fit →</a>
    </div>`;
}

function renderNotFound() {
    return `<div class="max-w-2xl mx-auto px-6 pb-24 text-center">
        ${pageHead('[ 404 ]', 'NOTHING HERE.', 'This page may have moved, or the link is incorrect.')}
        <a href="index.html" class="inline-block bg-deepBlack text-bone px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Back to home →</a>
    </div>`;
}
