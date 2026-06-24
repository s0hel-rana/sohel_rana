document.addEventListener('DOMContentLoaded', () => {
    initTyped();
    initUnfoldReveal();
    initHeader();
    initMobileNav();
    initPortfolioFilter();
});

function initTyped() {
    if (typeof Typed === 'undefined') return;

    new Typed('.animate', {
        strings: ['Sohel Rana', 'a Laravel Dev', 'a Full-Stack Dev'],
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 2000,
        loop: true,
    });
}

function initUnfoldReveal() {
    const items = document.querySelectorAll('.unfold-item');

    items.forEach((item) => {
        const delay = item.dataset.delay || 0;
        item.style.setProperty('--delay', `${delay}ms`);
    });

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((item) => {
        observer.observe(item);
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            item.classList.add('visible');
        }
    });

    const skillCards = document.querySelectorAll('.skill-card.unfold-item');
    const skillObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: 0.3 }
    );

    skillCards.forEach((card) => skillObserver.observe(card));
}

function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('open');
    });

    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            menu.classList.remove('open');
        });
    });
}

function initPortfolioFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.portfolio-card');

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            buttons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            cards.forEach((card) => {
                const category = card.dataset.category;
                const show = filter === 'all' || category === filter;
                card.classList.toggle('hidden-filter', !show);

                if (show) {
                    card.classList.remove('visible');
                    requestAnimationFrame(() => {
                        card.classList.add('visible');
                    });
                }
            });
        });
    });
}
