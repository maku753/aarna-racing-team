// Merch: tootekaardid (avaleht ja merch.html), tootevaade, ostukorv ja tellimuse saatmine e-postile.
// Uue värvi või toote lisamiseks täienda allolevat nimekirja; pildid on kaustas assets/merch.
(() => {
    const EMAIL = 'markenjarv@gmail.com';
    const MAX = 50;

    // sizes: suurus ja riidelt mõõdetud rinna laius sentimeetrites
    const PRODUCTS = [
        {
            id: 'pusa', name: 'Pusa', choice: 'Värv', count: '11 värvi', sides: true,
            text: 'Kapuutsiga unisex pusa. Rinnal klubi logo, seljal rada ja selle koordinaadid.',
            sizes: { XXS: 51, XS: 53, S: 55, M: 59, L: 62, XL: 65, XXL: 69, '3XL': 73 },
            variants: [
                ['1', 'black', 'Black', '#23282a'], ['2', 'redbrown', 'Redbrown', '#463138'],
                ['3', 'dark-heather-grey', 'Dark heather grey', '#4a5152'], ['4', 'burgundy', 'Burgundy', '#5b2a30'],
                ['5', 'khaki', 'Khaki', '#5f6058'], ['6', 'bright-blue', 'Bright blue', '#5f77a6'],
                ['7', 'latte', 'Latte', '#caa883'], ['8', 'faded-olive', 'Faded olive', '#a19364'],
                ['9', 'cotton-pink', 'Cotton pink', '#e9c9ce'], ['10', 'lavender', 'Lavender', '#b2b0c5'],
                ['11', 'lilac-dream', 'Lilac dream', '#c899a9'],
            ],
        },
        {
            id: 'tsark', name: 'T-särk', choice: 'Värv', count: '9 värvi', sides: true,
            text: 'Unisex T-särk orgaanilisest puuvillast. Rinnal Aarna, seljal suur klubi logo.',
            sizes: { XXS: 45.5, XS: 47.5, S: 49.5, M: 53.5, L: 56.5, XL: 59.5, XXL: 63.5, '3XL': 67.5 },
            variants: [
                ['T1', 'black', 'Black', '#23282a'], ['T2', 'latte', 'Latte', '#cca984'],
                ['T3', 'dark-heather-grey', 'Dark heather grey', '#4a5152'], ['T4', 'white', 'White', '#ffffff'],
                ['T5', 'redbrown', 'Redbrown', '#4a3339'], ['T6', 'lavender', 'Lavender', '#b4b3c5'],
                ['T7', 'heritage-brown', 'Heritage brown', '#9d5a4a'], ['T8', 'faded-olive', 'Faded olive', '#a29465'],
                ['T9', 'cotton-pink', 'Cotton pink', '#eacad0'],
            ],
        },
        {
            id: 'vest', name: 'Vest', choice: 'Kujundus rinnal', count: '2 kujundust',
            text: 'Must softshell vest, tuulekindel ja vett hülgav. Naiste lõige on vöökohast kergelt kitsam.',
            cuts: ['Meeste', 'Naiste'],
            sizes: { S: 53, M: 56, L: 60, XL: 64, XXL: 68, '3XL': 72 },
            variants: [['V1', 'logo', 'Logo'], ['V2', 'aarna', 'Aarna']],
        },
        {
            id: 'tutimyts', name: 'Tutimüts', choice: 'Kujundus', count: '3 kujundust',
            text: 'Must kahekordse koega soe müts. Üks suurus.',
            variants: [['M1', 'rada', 'Rada'], ['M2', 'aarna', 'Aarna'], ['M3', 'logo', 'Logo']],
        },
        {
            id: 'nokamyts', name: 'Nokamüts', choice: 'Kujundus', count: '2 kujundust',
            text: 'Must võrguga nokamüts, tagant takjaga reguleeritav. Üks suurus.',
            variants: [['N1', 'rada', 'Rada'], ['N2', 'aarna', 'Aarna']],
        },
    ];

    const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
    const variantOf = (p, slug) => p.variants.find((v) => v[1] === slug) || p.variants[0];
    const sidesOf = (p) => (p.sides ? ['ees', 'taga'] : ['']);
    const image = (p, slug, side) => `assets/merch/${p.id}-${slug}${side ? '-' + side : ''}.webp`;
    const altOf = (p, v, side) => `${p.name}, ${v[2]}${side ? (side === 'ees' ? ', eest' : ', tagant') : ''}`;
    const photo = (p, v, side, lazy) => `<img src="${image(p, v[1], side)}" alt="${altOf(p, v, side)}" data-side="${side}" width="720" height="800"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
    const clamp = (n) => Math.min(MAX, Math.max(1, Math.round(Number(n)) || 1));

    /* ---------- Tootekaardid ---------- */

    // Laial kaardil on pusa/särk eest ja tagant, kitsal kaardil üks pilt
    const card = (p, wide) => {
        const v = p.variants[0];
        const sides = !p.sides ? [''] : wide ? ['ees', 'taga'] : [p.id === 'tsark' ? 'taga' : 'ees'];
        return `
        <article class="m-card${wide ? ' wide' : ''}" data-id="${p.id}">
            <a class="m-link" href="merch.html#${p.id}">
                <span class="m-photos">${sides.map((s) => photo(p, v, s, true)).join('')}</span>
                <strong>${p.name}</strong>
            </a>
            <div class="m-foot">
                <span class="m-count">${p.count}</span>
                <div class="m-options" role="group" aria-label="${p.name}: ${p.choice.toLowerCase()}">${p.variants.map((x, i) => `
                    <button type="button" class="${x[3] ? 'dot' : 'thumb'}" data-variant="${x[1]}" title="${x[2]}" aria-label="${x[2]}" aria-pressed="${i === 0}"${x[3] ? ` style="--c:${x[3]}"` : ''}>${x[3] ? '' : x[2]}</button>`).join('')}
                </div>
            </div>
        </article>`;
    };

    const drawCards = (grid, products, wideIds) => {
        grid.innerHTML = products.map((p) => card(p, wideIds.includes(p.id))).join('');
    };

    const pick = (event) => {
        const b = event.target.closest('.m-options button');
        if (!b || b.getAttribute('aria-pressed') === 'true') return;
        const el = b.closest('.m-card');
        const p = byId[el.dataset.id];
        const v = variantOf(p, b.dataset.variant);
        el.querySelectorAll('.m-options button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        el.querySelectorAll('.m-photos img').forEach((img) => {
            img.src = image(p, v[1], img.dataset.side);
            img.alt = altOf(p, v, img.dataset.side);
        });
        el.querySelector('.m-link').href = `merch.html#${p.id}-${v[1]}`;
    };
    const wireGrid = (grid) => {
        grid.addEventListener('click', pick);
        // Hiirega värvile minnes vahetub pilt kohe, klõpsata pole vaja
        grid.addEventListener('pointerover', (event) => { if (event.pointerType === 'mouse') pick(event); });
        // Kui hiir jõuab kaardile, laadime teised värvid ette
        grid.addEventListener('pointerover', (event) => {
            const el = event.target.closest('.m-card');
            if (!el || el.dataset.ready) return;
            el.dataset.ready = '1';
            const p = byId[el.dataset.id];
            el.querySelectorAll('.m-photos img').forEach((img) => p.variants.forEach((v) => { new Image().src = image(p, v[1], img.dataset.side); }));
        });
    };

    const homeGrid = document.getElementById('merch-home');
    if (homeGrid) {
        drawCards(homeGrid, PRODUCTS, ['pusa']);
        wireGrid(homeGrid);
    }

    const shop = document.getElementById('shop');
    if (!shop) return;

    /* ---------- Merchi leht: kõik tooted ja tootevaade ---------- */

    const listing = document.getElementById('shop-list');
    const intro = document.getElementById('shop-intro');
    const view = document.getElementById('shop-product');
    const moreTitle = document.getElementById('shop-more');
    wireGrid(listing);

    const chips = (field, legend, options, extra = '') => `
        <fieldset class="p-field" data-field="${field}">
            <legend>${legend}</legend>
            <div class="p-chips">${options.map((o) => `
                <label class="p-chip"><input type="radio" name="${field}" value="${o}"><span>${o}</span></label>`).join('')}
            </div>${extra}
        </fieldset>`;

    function showProduct(p, slug) {
        let v = variantOf(p, slug);
        view.innerHTML = `
            <a class="p-back" href="#kollektsioon">← Kõik tooted</a>
            <div class="p-grid">
                <div class="p-photos${p.sides ? '' : ' single'}">${sidesOf(p).map((s) => `<figure>${photo(p, v, s)}</figure>`).join('')}</div>
                <div class="p-info">
                    <h1 tabindex="-1">${p.name}</h1>
                    <p class="p-text">${p.text}</p>
                    <fieldset class="p-field" data-field="variant">
                        <legend>${p.choice}: <b id="p-variant"></b></legend>
                        <div class="${v[3] ? 'p-swatches' : 'p-chips'}">${p.variants.map((x) => (x[3]
        ? `<label class="p-swatch" title="${x[2]}"><input type="radio" name="variant" value="${x[1]}" aria-label="${x[2]}"${x === v ? ' checked' : ''}><span style="--c:${x[3]}"></span></label>`
        : `<label class="p-chip"><input type="radio" name="variant" value="${x[1]}"${x === v ? ' checked' : ''}><span>${x[2]}</span></label>`)).join('')}
                        </div>
                    </fieldset>
                    ${p.cuts ? chips('cut', 'Lõige', p.cuts) : ''}
                    ${p.sizes ? chips('size', 'Suurus', Object.keys(p.sizes), '<p class="p-hint">Vali suurus, siis näed riide mõõtu.</p>') : ''}
                    <div class="p-buy">
                        <div class="stepper" role="group" aria-label="Kogus">
                            <button type="button" data-step="-1" aria-label="Vähem">−</button>
                            <input type="number" id="p-qty" value="1" min="1" max="${MAX}" inputmode="numeric" aria-label="Kogus">
                            <button type="button" data-step="1" aria-label="Rohkem">+</button>
                        </div>
                        <button type="button" class="m-btn p-add">Lisa ostukorvi</button>
                    </div>
                    <p class="p-msg" role="alert"></p>
                    <p class="p-price">Hinna saad pärast tellimuse saatmist otse Markenilt.</p>
                </div>
            </div>`;

        const qty = view.querySelector('#p-qty');
        const msg = view.querySelector('.p-msg');
        const picked = (field) => view.querySelector(`input[name="${field}"]:checked`)?.value;
        const draw = () => {
            v = variantOf(p, picked('variant'));
            view.querySelector('#p-variant').textContent = v[2];
            view.querySelectorAll('.p-photos img').forEach((img) => {
                img.src = image(p, v[1], img.dataset.side);
                img.alt = altOf(p, v, img.dataset.side);
            });
        };
        draw();

        view.onchange = (event) => {
            const field = event.target.closest('.p-field');
            if (field) field.classList.remove('invalid');
            msg.textContent = '';
            if (event.target === qty) qty.value = clamp(qty.value);
            if (event.target.name === 'size') {
                view.querySelector('.p-hint').textContent = `Suuruse ${event.target.value} rinna laius on ${String(p.sizes[event.target.value]).replace('.', ',')} cm (mõõdetud riidelt siledal pinnal).`;
            }
            if (event.target.name === 'variant') {
                draw();
                history.replaceState(null, '', `#${p.id}-${v[1]}`);
            }
        };
        view.onclick = (event) => {
            const b = event.target.closest('button');
            if (!b) return;
            if (b.dataset.step) qty.value = clamp(clamp(qty.value) + Number(b.dataset.step));
            if (b.classList.contains('p-add')) {
                const missing = [['cut', p.cuts, 'lõige'], ['size', p.sizes, 'suurus']].filter(([f, has]) => has && !picked(f));
                missing.forEach(([f]) => view.querySelector(`[data-field="${f}"]`).classList.add('invalid'));
                if (missing.length) { msg.textContent = `Vali enne ${missing.map((m) => m[2]).join(' ja ')}.`; return; }
                add({ id: p.id, variant: v[1], cut: picked('cut') || '', size: picked('size') || '', qty: clamp(qty.value) });
                qty.value = 1;
                openCart();
            }
        };
    }

    // Aadress määrab vaate: #pusa või #pusa-burgundy avab toote, muu näitab kõiki tooteid
    function route() {
        const hash = decodeURIComponent(location.hash.slice(1));
        const id = hash.split('-')[0];
        const p = byId[id];
        view.hidden = !p;
        intro.hidden = !!p;
        moreTitle.hidden = !p;
        listing.classList.toggle('more', !!p);
        if (p) {
            showProduct(p, hash.slice(id.length + 1));
            drawCards(listing, PRODUCTS.filter((x) => x !== p), []);
        } else {
            drawCards(listing, PRODUCTS, ['pusa', 'tsark']);
        }
        document.title = `${p ? p.name + ' | ' : ''}Merch | Aarna Racing Team`;
    }
    addEventListener('hashchange', () => {
        route();
        scrollTo({ top: 0, behavior: 'instant' });
        view.querySelector('h1')?.focus({ preventScroll: true });
    });

    /* ---------- Ostukorv ---------- */

    const KEY = 'art-ostukorv';
    const dialog = document.getElementById('ostukorv');
    const cartList = document.getElementById('cart-list');
    const cartEmpty = document.getElementById('cart-empty');
    const form = document.getElementById('order-form');
    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('[type="submit"]');
    const done = document.getElementById('order-done');

    const valid = (it) => {
        const p = it && byId[it.id];
        return p && p.variants.some((v) => v[1] === it.variant)
            && (p.sizes ? it.size in p.sizes : !it.size) && (p.cuts ? p.cuts.includes(it.cut) : !it.cut);
    };
    let cart = [];
    try { cart = JSON.parse(localStorage.getItem(KEY) || '[]').filter(valid).map((it) => ({ ...it, qty: clamp(it.qty) })); } catch (e) { cart = []; }

    const same = (a, b) => ['id', 'variant', 'cut', 'size'].every((k) => a[k] === b[k]);
    const describe = (it) => {
        const p = byId[it.id];
        const v = variantOf(p, it.variant);
        return { p, v, details: [v[2], it.cut && it.cut + ' lõige', it.size].filter(Boolean).join(', ') };
    };
    const total = () => cart.reduce((sum, it) => sum + it.qty, 0);

    function openCart() { if (!dialog.open) dialog.showModal(); }

    function add(item) {
        const found = cart.find((it) => same(it, item));
        if (found) found.qty = clamp(found.qty + item.qty); else cart.push(item);
        done.hidden = true;
        render();
    }

    function render() {
        try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* salvestamine pole kohustuslik */ }
        cartList.innerHTML = cart.map((it, i) => {
            const { p, details } = describe(it);
            return `
            <li class="cart-item" data-i="${i}">
                <img src="${image(p, it.variant, p.sides ? 'ees' : '')}" alt="" width="72" height="80">
                <div class="cart-name"><strong>${p.name}</strong><span>${details}</span>
                    <div class="stepper small" role="group" aria-label="Kogus: ${p.name}, ${details}">
                        <button type="button" data-step="-1" aria-label="Vähem">−</button>
                        <b>${it.qty}</b>
                        <button type="button" data-step="1" aria-label="Rohkem">+</button>
                    </div>
                </div>
                <button type="button" class="cart-remove" aria-label="Eemalda: ${p.name}, ${details}">Eemalda</button>
            </li>`;
        }).join('');
        const n = total();
        document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; });
        cartEmpty.hidden = n > 0 || !done.hidden;
        form.hidden = n === 0;
    }

    document.getElementById('cart-open').addEventListener('click', openCart);
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog || event.target.closest('[data-close]')) dialog.close();
    });
    cartList.addEventListener('click', (event) => {
        const b = event.target.closest('button');
        if (!b) return;
        const i = Number(b.closest('.cart-item').dataset.i);
        const next = b.dataset.step ? cart[i].qty + Number(b.dataset.step) : 0;
        if (next < 1) cart.splice(i, 1); else cart[i].qty = clamp(next);
        render();
    });

    /* ---------- Tellimuse saatmine ---------- */

    const setStatus = (text, type) => {
        status.textContent = text;
        status.className = 'form-status' + (type ? ' ' + type : '');
    };
    form.addEventListener('input', (event) => event.target.classList.remove('invalid'));

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (submitBtn.disabled || !cart.length) return;

        let ok = true;
        form.querySelectorAll('[required]').forEach((input) => {
            input.value = input.value.trim();
            const fine = input.checkValidity();
            input.classList.toggle('invalid', !fine);
            if (!fine) ok = false;
        });
        if (!ok) { setStatus('Palun täida nimi, e-post ja telefon korrektselt.', 'error'); return; }

        const nr = 'ART-' + Date.now().toString(36).toUpperCase().slice(-6);
        const lines = cart.map((it) => {
            const { p, v, details } = describe(it);
            return `${p.name} (${v[0]}): ${details}, ${it.qty} tk`;
        });
        const contact = new FormData(form);
        const data = new FormData();
        const put = (k, v) => data.append(k, v);
        put('_subject', `Merchi tellimus ${nr} - ${contact.get('Nimi')}`);
        put('_template', 'table');
        put('_captcha', 'false');
        put('_honey', contact.get('_honey'));
        put('_replyto', contact.get('E-mail'));
        put('Tellimus', nr);
        ['Nimi', 'E-mail', 'Telefon'].forEach((k) => put(k, contact.get(k)));
        lines.forEach((line, i) => put(`Toode ${i + 1}`, line));
        put('Kokku', `${total()} tk`);
        put('Märkused', contact.get('Märkused').trim() || '-');

        submitBtn.disabled = true;
        setStatus('Saadan...', '');
        try {
            const response = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
                method: 'POST', headers: { Accept: 'application/json' }, body: data,
            });
            const answer = await response.json().catch(() => ({}));
            if (!response.ok || String(answer.success) !== 'true') throw new Error(answer.message || 'Saatmine ebaõnnestus');

            cart = [];
            form.reset();
            setStatus('', '');
            done.querySelector('[data-order]').textContent = nr;
            done.hidden = false;
            render();
        } catch (error) {
            // Ostukorv jääb alles; tellimuse saab saata ka tavalise kirjaga
            console.error('Tellimus:', error);
            setStatus('Tellimus ei läinud teele. Proovi uuesti või ', 'error');
            const a = document.createElement('a');
            a.textContent = 'saada see e-kirjaga';
            a.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Merchi tellimus ' + nr)}&body=${encodeURIComponent(
                [...lines, '', contact.get('Nimi'), contact.get('Telefon'), contact.get('Märkused')].join('\n'))}`;
            status.append(a, '.');
        } finally {
            submitBtn.disabled = false;
        }
    });

    route();
    render();
})();
