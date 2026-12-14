/* KORA app — initialises the current page and handles all interactions via delegation */

let featureColor = 'Black';
let featureSize = 'M';

document.addEventListener('DOMContentLoaded', () => {
    // Old product.html?id=… links still work, but redirect to the indexable per-product URL.
    if (document.body.dataset.page === 'product-redirect') {
        const id = new URLSearchParams(location.search).get('id');
        location.replace(getProduct(id) ? productUrl(id) : 'new.html');
        return;
    }
    renderLayout();
    renderPage();
    updateBagCount();
    renderCartDrawer();
    if (user && $('#account-link')) $('#account-link').textContent = 'Hi, ' + user.name.split(' ')[0];
});

document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    switch (action) {
        case 'cart-open': openCart(); break;
        case 'close-overlays': closeOverlays(); break;
        case 'search-open': openSearch(); break;
        case 'menu-open': openMobile(); break;
        case 'menu-close': closeMobile(); break;
        case 'open-product': location.href = productUrl(el.dataset.id); break;
        case 'quick-add': quickAdd(el.dataset.id); break;
        case 'qty-inc': changeQty(el.dataset.key, 1); break;
        case 'qty-dec': changeQty(el.dataset.key, -1); break;
        case 'cart-remove': removeFromCart(el.dataset.key); break;
        case 'go-checkout': closeOverlays(); location.href = 'checkout.html'; break;
        case 'accordion': el.parentElement.classList.toggle('open'); break;
        case 'wishlist': toggleWishlist(el.dataset.id); break;

        case 'pdp-image': updatePdpImage(Number(el.dataset.index)); break;
        case 'pdp-color': updatePdpColor(el.dataset.color, el); break;
        case 'pdp-size': updatePdpSize(el.dataset.size, el); break;
        case 'pdp-qty': updatePdpQty(Number(el.dataset.delta)); break;
        case 'add-pdp': addToCart(pdp.id, pdp.size, pdp.color, pdp.qty); break;

        case 'feature-color': {
            featureColor = el.dataset.color;
            $('#feature-color').textContent = featureColor;
            el.parentElement.querySelectorAll('button').forEach(b => b.classList.remove('ring-deepBlack', 'ring-cobalt', 'ring-transparent', 'ring-2'));
            el.classList.add('ring-2', 'ring-deepBlack');
            break;
        }
        case 'feature-size': {
            featureSize = el.dataset.size;
            el.parentElement.querySelectorAll('button').forEach(b => {
                b.classList.remove('bg-deepBlack', 'text-bone');
                b.classList.add('border-deepBlack/20');
            });
            el.classList.add('bg-deepBlack', 'text-bone');
            el.classList.remove('border-deepBlack/20');
            break;
        }
        case 'add-feature': addToCart('everyday-set', featureSize, featureColor, 1); break;
        case 'sign-out':
            user = null;
            store.remove('user');
            toast('Signed out');
            location.reload();
            break;
    }
});

document.addEventListener('change', (e) => {
    if (e.target.dataset.action === 'sort-shop') sortShop(e.target.value);
    if (e.target.name === 'payment') toggleCardFields();
});

document.addEventListener('input', (e) => {
    if (e.target.id === 'search-input') renderSearchResults();
});

document.addEventListener('submit', (e) => {
    const form = e.target;
    switch (form.dataset.form) {
        case 'newsletter':
            e.preventDefault();
            $('#newsletter-msg').classList.remove('hidden');
            form.reset();
            toast("You're on the list");
            break;
        case 'checkout':
            e.preventDefault();
            placeOrder(form);
            break;
        case 'contact':
            e.preventDefault();
            $('#contact-msg').classList.remove('hidden');
            form.reset();
            toast('Message sent');
            break;
        case 'signin': {
            e.preventDefault();
            const f = new FormData(form);
            user = { name: f.get('name'), email: f.get('email') };
            store.set('user', user);
            toast('Welcome, ' + user.name.split(' ')[0]);
            location.reload();
            break;
        }
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeOverlays(); closeMobile(); }
});
