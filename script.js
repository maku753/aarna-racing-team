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
