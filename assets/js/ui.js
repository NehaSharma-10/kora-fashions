/* KORA UI — shared header, footer, overlays and reusable components */

function headerHTML() {
    return `
    <div class="fixed top-0 left-0 w-full h-8 z-[60] bg-deepBlack text-bone flex items-center justify-center text-[10px] font-mono uppercase tracking-widest px-4 text-center">
        <span>Complimentary shipping on orders over ₹2,000</span>
        <span class="hidden sm:inline mx-4 text-butterYellow">/</span>
        <span class="hidden sm:inline">New season 2026 is live</span>
    </div>
    <header class="fixed top-8 left-0 w-full z-50 bg-bone/95 backdrop-blur-md border-b border-deepBlack/10">
        <div class="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <a href="index.html" class="text-2xl font-bold tracking-tighter text-deepBlack">KORA</a>
            <nav class="hidden md:flex items-center space-x-8 text-xs font-semibold tracking-widest uppercase">
                <a href="new.html" data-nav="new" class="nav-link hover:text-tomatoRed transition-colors">New</a>
                <a href="clothing.html" data-nav="clothing" class="nav-link hover:text-tomatoRed transition-colors">Clothing</a>
                <a href="sets.html" data-nav="sets" class="nav-link hover:text-tomatoRed transition-colors">Sets</a>
                <a href="essentials.html" data-nav="essentials" class="nav-link hover:text-tomatoRed transition-colors">Essentials</a>
                <a href="sale.html" data-nav="sale" class="nav-link hover:text-tomatoRed transition-colors">Sale</a>
            </nav>
            <div class="flex items-center space-x-5 text-xs font-semibold uppercase tracking-wider">
                <button type="button" data-action="search-open" class="hidden sm:block hover:text-tomatoRed transition-colors">Search</button>
                <a href="account.html" id="account-link" class="hidden sm:block hover:text-tomatoRed transition-colors">Account</a>
                <button type="button" data-action="cart-open" class="flex items-center space-x-1.5 bg-deepBlack text-bone px-4 py-2 hover:bg-tomatoRed transition-colors">
                    <span>Bag</span>
                    <span id="bag-count" class="bg-butterYellow text-deepBlack px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none">0</span>
                </button>
                <button type="button" data-action="menu-open" aria-label="Open menu" class="md:hidden text-deepBlack p-1">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                </button>
            </div>
        </div>
    </header>`;
}

function footerHTML() {
    return `
    <footer class="bg-deepBlack text-bone py-16 px-6 border-t border-bone/10">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 mb-16">
            <div class="md:col-span-1">
                <a href="index.html" class="text-2xl font-bold tracking-tighter block mb-3">KORA</a>
                <p class="text-xs text-bone/60 font-mono">EVERYDAY, REFINED.</p>
            </div>
            <div>
                <span class="text-xs uppercase tracking-widest text-bone/40 font-mono block mb-4">SHOP</span>
                <ul class="space-y-2 text-sm font-medium">
                    <li><a href="new.html" class="hover:text-butterYellow transition-colors">New Arrivals</a></li>
                    <li><a href="clothing.html" class="hover:text-butterYellow transition-colors">Clothing</a></li>
                    <li><a href="sets.html" class="hover:text-butterYellow transition-colors">Sets</a></li>
                    <li><a href="essentials.html" class="hover:text-butterYellow transition-colors">Essentials</a></li>
                    <li><a href="sale.html" class="hover:text-butterYellow transition-colors">Sale</a></li>
                </ul>
            </div>
            <div>
                <span class="text-xs uppercase tracking-widest text-bone/40 font-mono block mb-4">ABOUT</span>
                <ul class="space-y-2 text-sm font-medium">
                    <li><a href="about.html" class="hover:text-butterYellow transition-colors">Our Story</a></li>
                    <li><a href="materials.html" class="hover:text-butterYellow transition-colors">Materials</a></li>
                    <li><a href="contact.html" class="hover:text-butterYellow transition-colors">Contact</a></li>
                    <li><a href="faq.html" class="hover:text-butterYellow transition-colors">FAQs</a></li>
                </ul>
            </div>
            <div>
                <span class="text-xs uppercase tracking-widest text-bone/40 font-mono block mb-4">HELP</span>
                <ul class="space-y-2 text-sm font-medium">
                    <li><a href="shipping.html" class="hover:text-butterYellow transition-colors">Shipping</a></li>
                    <li><a href="returns.html" class="hover:text-butterYellow transition-colors">Returns</a></li>
                    <li><a href="size-guide.html" class="hover:text-butterYellow transition-colors">Size Guide</a></li>
                    <li><a href="account.html" class="hover:text-butterYellow transition-colors">My Account</a></li>
                </ul>
            </div>
            <div>
                <span class="text-xs uppercase tracking-widest text-bone/40 font-mono block mb-4">SOCIAL</span>
                <ul class="space-y-2 text-sm font-medium">
                    <li><a href="contact.html" class="hover:text-butterYellow transition-colors">Instagram</a></li>
                    <li><a href="contact.html" class="hover:text-butterYellow transition-colors">Pinterest</a></li>
                    <li><a href="privacy.html" class="hover:text-butterYellow transition-colors">Privacy</a></li>
                    <li><a href="terms.html" class="hover:text-butterYellow transition-colors">Terms</a></li>
                </ul>
            </div>
        </div>
        <div class="max-w-7xl mx-auto pt-8 border-t border-bone/10 flex flex-col sm:flex-row justify-between items-center text-xs text-bone/50 font-mono">
            <div>© 2026 KORA. ALL RIGHTS RESERVED.</div>
            <div class="mt-4 sm:mt-0">MADE WITH CARE IN INDIA</div>
        </div>
    </footer>`;
}

function overlaysHTML() {
    return `
    <div id="backdrop" data-action="close-overlays" class="hidden fixed inset-0 bg-deepBlack/60 z-[65]"></div>

    <aside id="cart-drawer" aria-label="Shopping bag" class="fixed top-0 right-0 h-full w-full sm:w-[460px] bg-bone z-[80] transform translate-x-full transition-transform duration-300 flex flex-col shadow-2xl">
        <div class="p-6 border-b border-deepBlack/10 flex items-center justify-between shrink-0">
            <div>
                <span class="text-xs font-mono uppercase tracking-widest text-tomatoRed">[ YOUR SELECTION ]</span>
                <h2 class="text-2xl font-bold tracking-tighter">SHOPPING BAG</h2>
            </div>
            <button type="button" data-action="close-overlays" aria-label="Close bag" class="p-2 hover:text-tomatoRed">✕</button>
        </div>
        <div id="drawer-items" class="flex-1 overflow-y-auto p-6"></div>
        <div id="drawer-footer" class="p-6 border-t border-deepBlack/10 shrink-0"></div>
    </aside>

    <div id="search-overlay" class="hidden fixed inset-0 z-[75] bg-bone overflow-y-auto">
        <div class="max-w-5xl mx-auto px-6 py-10">
            <div class="flex items-center justify-between mb-10">
                <span class="text-xs font-mono uppercase tracking-widest text-deepBlack/50">[ SEARCH THE COLLECTION ]</span>
                <button type="button" data-action="close-overlays" aria-label="Close search" class="p-2 hover:text-tomatoRed">✕</button>
            </div>
            <div class="flex items-center border-b-2 border-deepBlack pb-4 mb-10">
                <span class="text-2xl mr-4">⌕</span>
                <input id="search-input" type="search" placeholder="Try “linen shirt”, “co-ord”, “overshirt”…" class="w-full bg-transparent text-2xl sm:text-4xl font-bold tracking-tight placeholder-deepBlack/30 focus:outline-none">
            </div>
            <div id="search-results"></div>
        </div>
    </div>

    <!-- Mobile menu is deliberately outside the header: a blurred header would otherwise
         become the containing block for this fixed, full-screen panel. -->
    <div id="mobile-menu" class="fixed inset-0 bg-deepBlack text-bone z-[85] transform translate-x-full transition-transform duration-300 md:hidden flex flex-col justify-between p-8">
        <div class="flex justify-between items-center">
            <span class="text-2xl font-bold tracking-tighter">KORA</span>
            <button type="button" data-action="menu-close" aria-label="Close menu" class="text-bone p-2">✕</button>
        </div>
        <div class="flex flex-col space-y-5 text-2xl font-light">
            <a href="new.html" class="mobile-link hover:text-butterYellow transition-colors">New</a>
            <a href="clothing.html" class="mobile-link hover:text-butterYellow transition-colors">Clothing</a>
            <a href="sets.html" class="mobile-link hover:text-butterYellow transition-colors">Sets</a>
            <a href="essentials.html" class="mobile-link hover:text-butterYellow transition-colors">Essentials</a>
            <a href="sale.html" class="mobile-link hover:text-butterYellow transition-colors">Sale</a>
            <a href="about.html" class="mobile-link hover:text-butterYellow transition-colors">Our Story</a>
            <a href="contact.html" class="mobile-link hover:text-butterYellow transition-colors">Contact</a>
            <button type="button" data-action="search-open" class="text-left hover:text-butterYellow transition-colors">Search</button>
        </div>
        <div class="text-xs text-bone/60 font-mono">EVERYDAY, REFINED. · INDIA</div>
    </div>

    <div id="toasts" class="fixed bottom-6 right-6 z-[90] flex flex-col space-y-2 items-end"></div>`;
}

function renderLayout() {
    $('#site-header').innerHTML = headerHTML();
    $('#site-footer').innerHTML = footerHTML();
    $('#site-overlays').innerHTML = overlaysHTML();
    const active = document.body.dataset.nav;
    if (active) document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('text-tomatoRed', a.dataset.nav === active));
}

/* ---- reusable bits ---- */
function productCard(p) {
    const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    return `<article class="group cursor-pointer fade-in" data-action="open-product" data-id="${p.id}">
        <div class="h-[420px] overflow-hidden bg-softGrey relative mb-4">
            <img src="${p.images[0]}" alt="${esc(p.name)}" class="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-300">
            <img src="${p.images[1]}" alt="${esc(p.name)} alternate" class="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            ${p.badge ? `<div class="absolute top-3 left-3 bg-deepBlack text-bone px-2.5 py-1 text-[10px] font-mono uppercase">${esc(p.badge)}</div>` : ''}
            ${discount ? `<div class="absolute top-3 right-3 bg-tomatoRed text-bone px-2.5 py-1 text-[10px] font-mono uppercase">-${discount}%</div>` : ''}
            <button type="button" data-action="quick-add" data-id="${p.id}" class="absolute bottom-0 left-0 w-full bg-deepBlack/90 text-bone py-3 text-center text-xs font-semibold uppercase tracking-widest transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">QUICK ADD +</button>
        </div>
        <div class="flex justify-between items-start gap-3">
            <div>
                <h3 class="font-bold text-base">${esc(p.name)}</h3>
                <p class="text-xs text-deepBlack/60 font-mono mt-1">${p.colors.map(c => COLORS[c].name).join(' / ')}</p>
            </div>
            <div class="text-right shrink-0">
                <span class="font-bold text-sm block">${money(p.price)}</span>
                ${p.oldPrice ? `<span class="text-xs text-deepBlack/40 line-through font-mono">${money(p.oldPrice)}</span>` : ''}
            </div>
        </div>
    </article>`;
}

function accordion(title, body) {
    return `<div class="accordion border-b border-deepBlack/10">
        <button type="button" data-action="accordion" class="w-full flex items-center justify-between py-5 text-left text-xs font-semibold uppercase tracking-widest">
            <span>${esc(title)}</span><span class="accordion-plus text-lg leading-none">+</span>
        </button>
        <div class="accordion-body pb-6">${body}</div>
    </div>`;
}

function crumbs(items) {
    return `<div class="text-[10px] font-mono uppercase tracking-widest text-deepBlack/50 flex flex-wrap items-center gap-2 mb-6">
        <a href="index.html" class="hover:text-tomatoRed">Home</a>${items.map(i => `<span>/</span><span class="text-deepBlack">${esc(i.label)}</span>`).join('')}
    </div>`;
}

function pageHead(label, title, copy) {
    return `<div class="mb-14 border-b border-deepBlack/20 pb-8">
        <span class="text-xs uppercase tracking-widest font-mono text-tomatoRed">${esc(label)}</span>
        <h1 class="text-5xl sm:text-7xl font-bold tracking-tighter mt-3">${esc(title)}</h1>
        ${copy ? `<p class="text-sm sm:text-base text-deepBlack/60 max-w-2xl mt-5 leading-relaxed">${esc(copy)}</p>` : ''}
    </div>`;
}

/* ---- drawer + search ---- */
function renderCartDrawer() {
    const items = $('#drawer-items');
    const footer = $('#drawer-footer');
    if (!items || !footer) return;
    items.innerHTML = cartLines(true);
    footer.innerHTML = cart.length
        ? `${summaryHTML()}
           <button type="button" data-action="go-checkout" class="w-full mt-5 bg-deepBlack text-bone py-4 text-xs font-semibold uppercase tracking-widest hover:bg-tomatoRed transition-colors">Proceed to checkout →</button>
           <a href="cart.html" class="block w-full mt-2 border border-deepBlack py-3 text-xs font-semibold uppercase tracking-widest text-center hover:bg-deepBlack hover:text-bone transition-colors">View full bag</a>
           <p class="text-[10px] font-mono uppercase text-deepBlack/50 mt-4 text-center">Taxes included · Secure checkout</p>`
        : `<a href="new.html" class="block w-full mt-4 bg-deepBlack text-bone py-4 text-xs font-semibold uppercase tracking-widest text-center hover:bg-tomatoRed transition-colors">Explore the collection →</a>`;
}

function openCart() {
    renderCartDrawer();
    $('#backdrop').classList.remove('hidden');
    $('#cart-drawer').classList.remove('translate-x-full');
    document.body.style.overflow = 'hidden';
}

function openSearch() {
    closeMobile();
    $('#backdrop').classList.remove('hidden');
    $('#search-overlay').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderSearchResults();
    setTimeout(() => $('#search-input').focus(), 50);
}

function closeOverlays() {
    $('#cart-drawer').classList.add('translate-x-full');
    $('#search-overlay').classList.add('hidden');
    $('#backdrop').classList.add('hidden');
    document.body.style.overflow = '';
}

function openMobile() {
    $('#mobile-menu').classList.remove('translate-x-full');
}
function closeMobile() {
    const m = $('#mobile-menu');
    if (m) m.classList.add('translate-x-full');
}

function renderSearchResults() {
    const input = $('#search-input');
    if (!input) return;
    const q = input.value.trim().toLowerCase();
    const list = q
        ? PRODUCTS.filter(p => (p.name + ' ' + p.category + ' ' + p.description + ' ' + p.fabric).toLowerCase().includes(q))
        : PRODUCTS.filter(p => p.collections.includes('new')).slice(0, 8);
    $('#search-results').innerHTML = `<p class="text-[10px] font-mono uppercase tracking-widest text-deepBlack/50 mb-6">${q ? list.length + ' results for “' + esc(q) + '”' : 'Popular right now'}</p>
        ${list.length
            ? `<div class="grid grid-cols-2 sm:grid-cols-4 gap-6">${list.map(productCard).join('')}</div>`
            : '<p class="text-sm text-deepBlack/60 font-mono">No matches. Try “linen”, “set” or “shirt”.</p>'}`;
}
