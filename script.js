document.addEventListener('DOMContentLoaded', () => {
    initTyped();
    initUnfoldReveal();
    initHeader();
    initMobileNav();
    initPortfolioFilter();
    initFireworksCursor();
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

function initFireworksCursor() {
    if (window.innerWidth <= 768) return;

    const canvas = document.getElementById('fireworksCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const colors = ['#008000', '#00a83a', '#32cd32', '#006600'];
    const particles = [];
    const MAX = 90;
    let mx = -999;
    let my = -999;
    let lx = -999;
    let ly = -999;

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const addSpark = (x, y, intensity) => {
        if (particles.length >= MAX) particles.shift();

        const angle = Math.random() * Math.PI * 2;
        const force = 0.8 + Math.random() * 2.5 * intensity;

        particles.push({
            x,
            y,
            vx: Math.cos(angle) * force,
            vy: Math.sin(angle) * force - 0.4,
            life: 1,
            decay: 0.012 + Math.random() * 0.01,
            size: 2 + Math.random() * 3,
            color: colors[Math.floor(Math.random() * colors.length)],
        });
    };

    document.addEventListener('mousemove', (e) => {
        mx = e.clientX;
        my = e.clientY;

        const speed = Math.hypot(mx - lx, my - ly);
        const count = speed > 15 ? 3 : speed > 5 ? 2 : 1;

        for (let i = 0; i < count; i++) {
            addSpark(mx, my, 1 + speed * 0.05);
        }

        lx = mx;
        ly = my;
    }, { passive: true });

    document.addEventListener('mousedown', (e) => {
        mx = e.clientX;
        my = e.clientY;
        for (let i = 0; i < 10; i++) addSpark(mx, my, 2);
    });

    const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (mx > 0) {
            const g = ctx.createRadialGradient(mx, my, 0, mx, my, 22);
            g.addColorStop(0, 'rgba(0, 128, 0, 0.28)');
            g.addColorStop(1, 'rgba(0, 128, 0, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(mx, my, 22, 0, Math.PI * 2);
            ctx.fill();
        }

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.97;
            p.vy *= 0.97;
            p.life -= p.decay;

            if (p.life <= 0) {
                particles.splice(i, 1);
                continue;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life * 0.9;
            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;
            ctx.fill();
            ctx.globalAlpha = 1;
            ctx.shadowBlur = 0;
        }

        requestAnimationFrame(render);
    };

    render();
}
