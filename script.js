const header = document.querySelector('.site-header');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') {
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

window.addEventListener('scroll', () => {
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 30);
    }
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('section').forEach((section) => {
    // Väga pikad jaotised (nt tulemuste leht telefonis) ei jõua kunagi 12% nähtavuseni – need näitame kohe
    if (section.classList.contains('results-page') || section.offsetHeight > window.innerHeight * 3) return;
    section.classList.add('hidden');
    observer.observe(section);
});

if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
        const isOpen = siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            siteNav.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Galerii lightbox
const lightbox = document.getElementById('lightbox');
const galleryLinks = Array.from(document.querySelectorAll('[data-lightbox]'));

if (lightbox && galleryLinks.length) {
    const lbImg = lightbox.querySelector('.lightbox-img');
    let current = 0;

    const show = (index) => {
        current = (index + galleryLinks.length) % galleryLinks.length;
        const link = galleryLinks[current];
        lbImg.src = link.getAttribute('href');
        lbImg.alt = link.querySelector('img')?.alt || '';
    };

    const open = (index) => {
        show(index);
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const close = () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    galleryLinks.forEach((link, index) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            open(index);
        });
    });

    lightbox.querySelector('.lightbox-close').addEventListener('click', close);
    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) close();
    });

    document.addEventListener('keydown', (event) => {
        if (!lightbox.classList.contains('open')) return;
        if (event.key === 'Escape') close();
        if (event.key === 'ArrowLeft') show(current - 1);
        if (event.key === 'ArrowRight') show(current + 1);
    });
}

// Liitu klubiga vorm
const joinForm = document.getElementById('join-form');

if (joinForm) {
    const statusEl = joinForm.querySelector('.form-status');
    const submitBtn = joinForm.querySelector('.join-submit');

    const setStatus = (text, type) => {
        statusEl.textContent = text;
        statusEl.className = 'form-status' + (type ? ' ' + type : '');
    };

    joinForm.querySelectorAll('input[required]').forEach((input) => {
        input.addEventListener('input', () => input.classList.remove('invalid'));
    });

    joinForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        let valid = true;
        joinForm.querySelectorAll('input[required]').forEach((input) => {
            input.value = input.value.trim();
            const ok = input.checkValidity();
            input.classList.toggle('invalid', !ok);
            if (!ok) valid = false;
        });

        if (!valid) {
            setStatus('Palun täida kõik väljad korrektselt.', 'error');
            return;
        }

        submitBtn.disabled = true;
        setStatus('Saadan...', '');

        // Pärast tavalist saatmist suunatakse tagasi siia lehele
        const nextInput = joinForm.querySelector('input[name="_next"]');
        if (nextInput) {
            nextInput.value = window.location.origin + window.location.pathname + '?liitumine=ok#join';
        }

        try {
            const response = await fetch(joinForm.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: new FormData(joinForm),
            });
            const data = await response.json().catch(() => ({}));

            if (response.ok && (data.success === 'true' || data.success === true)) {
                joinForm.reset();
                setStatus('Aitäh! Sinu liitumissoov on saadetud. Võtame sinuga peagi ühendust.', 'success');
                submitBtn.disabled = false;
                return;
            }

            // Nt "vorm vajab aktiveerimist" – näita teenuse enda teadet
            if (data.message) {
                setStatus(data.message, 'error');
                submitBtn.disabled = false;
                return;
            }

            throw new Error('Tundmatu vastus');
        } catch (error) {
            // Varuvariant: saada vorm tavalisel viisil
            HTMLFormElement.prototype.submit.call(joinForm);
        }
    });
}

// Teade pärast tavalist vormi saatmist
if (joinForm && new URLSearchParams(window.location.search).get('liitumine') === 'ok') {
    const statusEl = joinForm.querySelector('.form-status');
    statusEl.textContent = 'Aitäh! Sinu liitumissoov on saadetud. Võtame sinuga peagi ühendust.';
    statusEl.className = 'form-status success';
}

// Tulemused (andmed failis results-data.js)
(() => {
    const data = window.ART_RESULTS;
    const grid = document.getElementById('results-grid');
    if (!data) return;

    const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    document.querySelectorAll('[data-season]').forEach((el) => { el.textContent = data.season; });

    // Esiletõstetud tulemused
    const hl = document.getElementById('results-highlights');
    const tops = [];
    data.riders.forEach((r) => r.results.forEach((res) => { if (res.top) tops.push({ r, res }); }));
    if (hl) {
        hl.innerHTML = tops.slice(0, 4).map(({ r, res }) => `
            <article class="highlight-card">
                <span class="hl-result">${esc(res.result.split(/[–,(]/)[0].trim())}</span>
                <span class="hl-event">${esc(res.event)}</span>
                <span class="hl-name">${esc(r.name)}</span>
            </article>`).join('');
        if (!tops.length) hl.remove();
    }

    if (!grid) return; // avalehel on ainult esiletõstetud tulemused

    // Sõitjate kaardid
    grid.innerHTML = data.riders.map((r) => `
        <article class="rider-card" data-type="${esc(r.type)}">
            <div class="rider-head">
                <div class="rider-num">${r.number ? '#' + esc(r.number) : '–'}</div>
                <div><h3>${esc(r.name)}</h3><span>${esc(r.class)}</span></div>
            </div>
            <ul class="result-list">
                ${r.results.map((res) => `
                <li>
                    <time>${esc(res.date)}</time>
                    <div>
                        <strong>${esc(res.result)}</strong>
                        <span class="r-event">${esc(res.event)}</span>
                        ${res.source ? `<a class="r-src" href="${esc(res.source)}" target="_blank" rel="noreferrer">Allikas</a>` : ''}
                    </div>
                </li>`).join('')}
            </ul>
        </article>`).join('');

    // Filtrid: tüüp (kõik / külgvankrid / soolo) ja sõitja nimi
    const btns = document.querySelectorAll('.filter-btn');
    const sel = document.getElementById('rider-filter');
    const empty = document.getElementById('results-empty');
    const cards = [...grid.querySelectorAll('.rider-card')];
    let typeF = 'all';

    // Iga inimene eraldi – ka ekipaažide liikmed ("Janno Kuus / Cheron Lukk" → kaks nime)
    const people = [...new Set(data.riders.flatMap((r) => r.name.split('/').map((n) => n.trim())))]
        .sort((a, b) => a.localeCompare(b, 'et'));
    if (sel) {
        sel.insertAdjacentHTML('beforeend', people.map((n) => `<option value="${esc(n)}">${esc(n)}</option>`).join(''));
    }
    cards.forEach((card, i) => { card.dataset.people = data.riders[i].name.split('/').map((n) => n.trim()).join('|'); });

    const apply = () => {
        const who = sel ? sel.value : '';
        let shown = 0;
        cards.forEach((card) => {
            const okType = typeF === 'all' || card.dataset.type === typeF;
            const okName = !who || card.dataset.people.split('|').includes(who);
            card.hidden = !(okType && okName);
            if (!card.hidden) shown++;
        });
        if (empty) empty.hidden = shown > 0;
        try { if (who) history.replaceState(null, '', '#' + encodeURIComponent(who.replace(/\s+/g, '-'))); else history.replaceState(null, '', location.pathname); } catch (e) {}
    };

    btns.forEach((btn) => btn.addEventListener('click', () => {
        typeF = btn.dataset.filter;
        btns.forEach((b) => { const on = b === btn; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
        apply();
    }));
    if (sel) sel.addEventListener('change', apply);

    // Otselink konkreetse sõitja tulemustele, nt tulemused.html#Kaarel-Tilk
    if (sel && location.hash) {
        const want = decodeURIComponent(location.hash.slice(1)).replace(/-/g, ' ');
        const match = people.find((n) => n.toLowerCase() === want.toLowerCase());
        if (match) { sel.value = match; apply(); }
    }

    // Ootel sõitjad
    const pend = document.getElementById('results-pending');
    const wrap = document.getElementById('results-pending-wrap');
    if (pend && data.pending && data.pending.length) {
        pend.innerHTML = data.pending.map((p) => `<li>${p.number ? `<b>#${esc(p.number)}</b>` : ''}${esc(p.name)}${p.class ? `<small>${esc(p.class)}</small>` : ''}</li>`).join('');
    } else if (wrap) {
        wrap.remove();
    }
})();
