// Merchi tellimisleht: tooted, ostukorv ja tellimuse saatmine e-postile.
// Uue värvi või toote lisamiseks täienda allolevat nimekirja; pildid on kaustas assets/merch.
(() => {
    const list = document.getElementById('shop-list');
    if (!list) return;

    const EMAIL = 'markenjarv@gmail.com';

    // Suuruse järel riidelt mõõdetud rinna laius sentimeetrites
    const PRODUCTS = [
        {
            id: 'pusa', name: 'Pusa', choice: 'Värv', sides: true,
            text: 'Kapuutsiga unisex pusa. Rinnal klubi logo, seljal rada ja selle koordinaadid.',
            sizes: { XXS: 51, XS: 53, S: 55, M: 59, L: 62, XL: 65, XXL: 69, '3XL': 73 },
            variants: [
                ['1', 'black', 'Black', '#23282a'], ['2', 'redbrown', 'Redbrown', '#463138'],
                ['3', 'dark-heather-grey', 'Dark heather grey', '#3d4445'], ['4', 'burgundy', 'Burgundy', '#5b2a30'],
                ['5', 'khaki', 'Khaki', '#53544e'], ['6', 'bright-blue', 'Bright blue', '#5f77a6'],
                ['7', 'latte', 'Latte', '#caa883'], ['8', 'faded-olive', 'Faded olive', '#a19364'],
                ['9', 'cotton-pink', 'Cotton pink', '#e9c9ce'], ['10', 'lavender', 'Lavender', '#b2b0c5'],
                ['11', 'lilac-dream', 'Lilac dream', '#c899a9'],
            ],
        },
        {
            id: 'tsark', name: 'T-särk', choice: 'Värv', sides: true,
            text: 'Unisex T-särk orgaanilisest puuvillast. Rinnal Aarna, seljal suur klubi logo.',
            sizes: { XXS: 45.5, XS: 47.5, S: 49.5, M: 53.5, L: 56.5, XL: 59.5, XXL: 63.5, '3XL': 67.5 },
            variants: [
                ['T1', 'black', 'Black', '#23282a'], ['T2', 'latte', 'Latte', '#cca984'],
                ['T3', 'dark-heather-grey', 'Dark heather grey', '#3d4445'], ['T4', 'white', 'White', '#f3f3f1'],
                ['T5', 'redbrown', 'Redbrown', '#4a3339'], ['T6', 'lavender', 'Lavender', '#b4b3c5'],
                ['T7', 'heritage-brown', 'Heritage brown', '#9d5a4a'], ['T8', 'faded-olive', 'Faded olive', '#a29465'],
                ['T9', 'cotton-pink', 'Cotton pink', '#eacad0'],
            ],
        },
        {
            id: 'vest', name: 'Vest', choice: 'Kujundus rinnal',
            text: 'Must softshell vest, tuulekindel ja vett hülgav. Naiste lõige on vöökohast kergelt kitsam.',
            cuts: ['Meeste', 'Naiste'],
            sizes: { S: 53, M: 56, L: 60, XL: 64, XXL: 68, '3XL': 72 },
            variants: [['V1', 'logo', 'Logo'], ['V2', 'aarna', 'Aarna']],
        },
        {
            id: 'tutimyts', name: 'Tutimüts', choice: 'Kujundus',
            text: 'Must kahekordse koega soe müts. Üks suurus.',
            variants: [['M1', 'rada', 'Rada'], ['M2', 'aarna', 'Aarna'], ['M3', 'logo', 'Logo']],
        },
        {
            id: 'nokamyts', name: 'Nokamüts', choice: 'Kujundus',
            text: 'Must võrguga nokamüts, tagant takjaga reguleeritav. Üks suurus.',
            variants: [['N1', 'rada', 'Rada'], ['N2', 'aarna', 'Aarna']],
        },
    ];

    const MAX = 50;
    const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
    const image = (p, slug, side) => `assets/merch/${p.id}-${slug}${p.sides ? '-' + side : ''}.webp`;
    const clamp = (n) => Math.min(MAX, Math.max(1, Math.round(Number(n)) || 1));

    /* ---------- Tooted ---------- */

    const chips = (p, field, legend, options) => `
        <fieldset class="shop-field" data-field="${field}">
            <legend>${legend}</legend>
            <div class="shop-chips">${options.map((o) => `
                <label class="shop-chip"><input type="radio" name="${p.id}-${field}" value="${o}"><span>${o}</span></label>`).join('')}
            </div>
        </fieldset>`;

    list.innerHTML = PRODUCTS.map((p) => `
        <article class="shop-item" id="${p.id}" data-id="${p.id}">
            <div class="shop-media">
                <div class="shop-photo"><img alt="" width="640" height="700" loading="lazy" decoding="async"></div>
                ${p.sides ? `<div class="shop-sides" role="group" aria-label="Pildi külg">
                    <button type="button" data-side="ees" aria-pressed="true">Eest</button>
                    <button type="button" data-side="taga" aria-pressed="false">Tagant</button>
                </div>` : ''}
            </div>
            <div class="shop-info">
                <h2>${p.name}</h2>
                <p class="shop-text">${p.text}</p>
                <fieldset class="shop-field" data-field="variant">
                    <legend>${p.choice}: <b class="shop-variant"></b></legend>
                    <div class="${p.variants[0][3] ? 'shop-swatches' : 'shop-chips'}">${p.variants.map(([, slug, name, color], i) => (color
        ? `<label class="shop-swatch" title="${name}"><input type="radio" name="${p.id}-variant" value="${slug}" aria-label="${name}"${i ? '' : ' checked'}><span style="background:${color}"></span></label>`
        : `<label class="shop-chip"><input type="radio" name="${p.id}-variant" value="${slug}"${i ? '' : ' checked'}><span>${name}</span></label>`)).join('')}
                    </div>
                </fieldset>
                ${p.cuts ? chips(p, 'cut', 'Lõige', p.cuts) : ''}
                ${p.sizes ? chips(p, 'size', 'Suurus', Object.keys(p.sizes)) + '<p class="shop-hint">Vali suurus, siis näed riide mõõtu.</p>' : ''}
                <div class="shop-buy">
                    <div class="stepper" role="group" aria-label="Kogus">
                        <button type="button" data-step="-1" aria-label="Vähem">−</button>
                        <input type="number" class="shop-qty" value="1" min="1" max="${MAX}" inputmode="numeric" aria-label="Kogus">
                        <button type="button" data-step="1" aria-label="Rohkem">+</button>
                    </div>
                    <button type="button" class="btn btn-gold shop-add">Lisa ostukorvi</button>
                </div>
                <p class="shop-msg" role="status" aria-live="polite"></p>
            </div>
        </article>`).join('');

    list.querySelectorAll('.shop-item').forEach((el) => {
        const p = byId[el.dataset.id];
        const img = el.querySelector('.shop-photo img');
        const qty = el.querySelector('.shop-qty');
        const msg = el.querySelector('.shop-msg');
        const hint = el.querySelector('.shop-hint');
        const picked = (field) => el.querySelector(`input[name="${p.id}-${field}"]:checked`)?.value;
        let side = 'ees';

        const setSide = (next) => {
            side = next;
            el.querySelectorAll('[data-side]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.side === side)));
        };
        const draw = () => {
            const v = p.variants.find((x) => x[1] === picked('variant'));
            img.src = image(p, v[1], side);
            img.alt = `${p.name}, ${v[2]}${p.sides ? (side === 'ees' ? ', eest' : ', tagant') : ''}`;
            el.querySelector('.shop-variant').textContent = v[2];
        };

        el.addEventListener('change', (event) => {
            const field = event.target.closest('.shop-field');
            if (field) field.classList.remove('invalid');
            if (event.target === qty) qty.value = clamp(qty.value);
            if (event.target.name === `${p.id}-size`) {
                hint.textContent = `${event.target.value}: rinna laius ${String(p.sizes[event.target.value]).replace('.', ',')} cm, mõõdetud siledalt laual.`;
            }
            msg.textContent = '';
            msg.className = 'shop-msg';
            draw();
        });

        el.addEventListener('click', (event) => {
            const b = event.target.closest('button');
            if (!b) return;
            if (b.dataset.side) { setSide(b.dataset.side); draw(); }
            if (b.dataset.step) qty.value = clamp(clamp(qty.value) + Number(b.dataset.step));
            if (b.classList.contains('shop-add')) {
                const missing = [['cut', p.cuts, 'lõige'], ['size', p.sizes, 'suurus']].filter(([f, has]) => has && !picked(f));
                missing.forEach(([f]) => el.querySelector(`[data-field="${f}"]`).classList.add('invalid'));
                if (missing.length) {
                    msg.textContent = `Vali enne ${missing.map((m) => m[2]).join(' ja ')}.`;
                    msg.className = 'shop-msg error';
                    return;
                }
                const n = clamp(qty.value);
                add({ id: p.id, variant: picked('variant'), cut: picked('cut') || '', size: picked('size') || '', qty: n });
                qty.value = 1;
                msg.textContent = `Lisatud ostukorvi: ${n} tk.`;
                msg.className = 'shop-msg success';
            }
        });
        draw();
    });

    /* ---------- Ostukorv ---------- */

    const KEY = 'art-ostukorv';
    const cartList = document.getElementById('cart-list');
    const cartEmpty = document.getElementById('cart-empty');
    const cartBar = document.getElementById('cart-bar');
    const form = document.getElementById('order-form');
    const status = form.querySelector('.form-status');
    const submitBtn = form.querySelector('.join-submit');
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
        const v = p.variants.find((x) => x[1] === it.variant);
        return { p, v, details: [v[2], it.cut && it.cut + ' lõige', it.size].filter(Boolean).join(', ') };
    };
    const total = () => cart.reduce((sum, it) => sum + it.qty, 0);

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
                <img src="${image(p, it.variant, 'ees')}" alt="" width="56" height="64">
                <div class="cart-name"><strong>${p.name}</strong><span>${details}</span></div>
                <div class="stepper small" role="group" aria-label="Kogus: ${p.name}, ${details}">
                    <button type="button" data-step="-1" aria-label="Vähem">−</button>
                    <b>${it.qty}</b>
                    <button type="button" data-step="1" aria-label="Rohkem">+</button>
                </div>
                <button type="button" class="cart-remove" aria-label="Eemalda: ${p.name}, ${details}">×</button>
            </li>`;
        }).join('');
        const n = total();
        document.querySelectorAll('[data-cart-count]').forEach((el) => { el.textContent = n; });
        cartEmpty.hidden = n > 0 || !done.hidden;
        form.hidden = n === 0;
        cartBar.hidden = n === 0;
    }

    cartList.addEventListener('click', (event) => {
        const b = event.target.closest('button');
        if (!b) return;
        const i = Number(b.closest('.cart-item').dataset.i);
        const next = b.dataset.step ? cart[i].qty + Number(b.dataset.step) : 0;
        if (next < 1) cart.splice(i, 1); else cart[i].qty = clamp(next);
        render();
    });

    // Telefonis on all riba ostukorvini; kui ostukorv ise on ekraanil, riba kaob
    new IntersectionObserver(([entry]) => cartBar.classList.toggle('away', entry.isIntersecting))
        .observe(document.getElementById('ostukorv'));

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
            done.scrollIntoView({ behavior: 'smooth', block: 'center' });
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

    render();

    // Otselink tootele, nt merch.html#pusa
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) addEventListener('load', () => target.scrollIntoView({ block: 'start' }));
})();
