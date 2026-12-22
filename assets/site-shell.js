/* ==========================================================================
   /assets/site-shell.js - County Heritage Records Single Source of Truth
   Manages: Site Navigation (Drawer + Footer), Social Links, Copyright & Menu
   ========================================================================== */

(function () {
    const SITE_CONFIG = {
        brandName: 'County Heritage Records',
        copyrightText: '© 2026 County Heritage Records',

        // Social Links (Rendered in Footer)
        socialLinks: [
            {
                name: 'Facebook',
                href: 'https://www.facebook.com/OurCountyCountryRadio/',
                iconClass: 'fab fa-facebook'
            },
            {
                name: 'Instagram',
                href: 'https://www.instagram.com/ourcountycountryradio/',
                iconClass: 'fab fa-instagram'
            },
            {
                name: 'TikTok',
                href: 'https://www.tiktok.com/@occradio',
                iconClass: 'fab fa-tiktok'
            },
            {
                name: 'YouTube',
                href: 'https://www.youtube.com/@OurCountyCountryRadio',
                iconClass: 'fab fa-youtube'
            }
        ],

        // Webpage Links (Rendered in Slide-Out Menu Drawer & Footer)
        navLinks: [
            {
                drawerLabel: 'Home',
                footerLabel: 'Home',
                href: '/',
                homeHref: '#top',
                showInDrawer: true,
                showInFooter: true
            },
            {
                drawerLabel: 'Label Artists',
                footerLabel: 'Label Artists',
                href: '/#artists',
                homeHref: '#artists',
                showInDrawer: true,
                showInFooter: false
            },
            {
                drawerLabel: 'All Artists',
                footerLabel: 'All Artists',
                href: '/chr-artists/',
                showInDrawer: true,
                showInFooter: true
            },
            {
                drawerLabel: 'Albums/EPs',
                footerLabel: 'Albums/EPs',
                href: '/chr-albums/',
                showInDrawer: true,
                showInFooter: true
            },
            {
                drawerLabel: 'Music',
                footerLabel: 'Music',
                href: '/chr-music/',
                showInDrawer: true,
                showInFooter: true
            },
            {
                drawerLabel: 'News',
                footerLabel: 'News',
                href: '/news/',
                showInDrawer: true,
                showInFooter: true
            },
            {
                drawerLabel: 'Radio',
                footerLabel: 'Radio',
                href: '/radio/',
                showInDrawer: true,
                showInFooter: true
            },
            {
                drawerLabel: 'Airplay',
                footerLabel: 'Airplay',
                href: '/radiospin/',
                showInDrawer: true,
                showInFooter: false
            },
            {
                drawerLabel: 'About Us',
                footerLabel: 'About Us',
                href: '/about/',
                showInDrawer: true,
                showInFooter: true
            },
            {
                drawerLabel: 'Connect',
                footerLabel: 'Connect',
                href: '/#contact',
                homeHref: '#contact',
                showInDrawer: true,
                showInFooter: false
            },
            {
                drawerLabel: 'Creator Services',
                footerLabel: 'Creator Services',
                href: '/services/',
                drawerClass: 'nav-link-creator-services',
                showInDrawer: true,
                showInFooter: true
            }
        ]
    };

    window.CHR_SITE_CONFIG = SITE_CONFIG;

    function normalizePath(path) {
        if (!path) return '/';
        return path.replace(/index\.html$/i, '').replace(/\/+$/, '') || '/';
    }

    function isHomePage() {
        return normalizePath(window.location.pathname) === '/';
    }

    function isExternalUrl(href) {
        return /^https?:\/\//i.test(href);
    }

    function resolveHref(item) {
        if (isHomePage() && item.homeHref) {
            return item.homeHref;
        }
        return item.href;
    }

    function isActiveLink(href) {
        if (!href || href.startsWith('#') || href.includes('#') || isExternalUrl(href)) {
            return false;
        }
        const current = normalizePath(window.location.pathname);
        const target = normalizePath(href);
        if (target === '/') {
            return current === '/';
        }
        return current === target || current.startsWith(`${target}/`);
    }

    function buildLinkAttributes(href) {
        if (isExternalUrl(href)) {
            return ' target="_blank" rel="noopener noreferrer"';
        }
        return '';
    }

    function renderSiteShell() {
        // 1. Update Brand Names
        document.querySelectorAll('.site-brand, .footer-brand').forEach((el) => {
            el.textContent = SITE_CONFIG.brandName;
        });

        // 2. Render Slide-Out Drawer Links
        const drawerList = document.querySelector('.nav-links');
        if (drawerList) {
            drawerList.innerHTML = SITE_CONFIG.navLinks
                .filter((item) => item.showInDrawer !== false)
                .map((item) => {
                    const resolvedHref = resolveHref(item);
                    const activeClass = isActiveLink(item.href) ? ' active-page' : '';
                    const extraClass = item.drawerClass ? ` ${item.drawerClass}` : '';
                    const externalAttrs = buildLinkAttributes(resolvedHref);
                    return `<li><a href="${resolvedHref}" class="drawer-link${extraClass}${activeClass}"${externalAttrs}>${item.drawerLabel}</a></li>`;
                })
                .join('');
        }

        // 3. Render Footer Social Icons
        const footerSocials = document.querySelector('.footer-socials');
        if (footerSocials) {
            footerSocials.innerHTML = SITE_CONFIG.socialLinks
                .map(
                    (social) =>
                        `<a href="${social.href}" target="_blank" rel="noopener noreferrer" aria-label="${social.name}"><i class="${social.iconClass}"></i></a>`
                )
                .join('');
        }

        // 4. Render Footer Webpage Links
        const footerNav = document.querySelector('.footer-nav');
        if (footerNav) {
            footerNav.innerHTML = SITE_CONFIG.navLinks
                .filter((item) => item.showInFooter !== false)
                .map((item) => {
                    const resolvedHref = resolveHref(item);
                    const externalAttrs = buildLinkAttributes(resolvedHref);
                    return `<a href="${resolvedHref}"${externalAttrs}>${item.footerLabel || item.drawerLabel}</a>`;
                })
                .join('');
        }

        // 5. Render Copyright Statements (Drawer Footer + Main Footer)
        document.querySelectorAll('.nav-drawer-footer').forEach((el) => {
            el.textContent = SITE_CONFIG.copyrightText;
        });

        document.querySelectorAll('.footer-copyright').forEach((el) => {
            el.innerHTML = `${SITE_CONFIG.copyrightText}<br><span style="display:inline-block;margin-top:6px;font-size:0.75rem;opacity:0.75;"><a href="/terms/" style="color:inherit;text-decoration:underline;">Terms</a> &bull; <a href="/privacy/" style="color:inherit;text-decoration:underline;">Privacy</a> &bull; <a href="/report/" style="color:inherit;text-decoration:underline;">Report / DMCA</a></span>`;
        });

        // 6. Wire Hamburger Menu Drawer Behavior
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const navDrawer = document.getElementById('navDrawer');
        const navOverlay = document.getElementById('navOverlay');

        if (hamburgerBtn && navDrawer && navOverlay && !hamburgerBtn.dataset.shellBound) {
            hamburgerBtn.dataset.shellBound = 'true';

            function toggleMenu(forceClose = false) {
                const isOpen = forceClose ? false : !navDrawer.classList.contains('open');
                navDrawer.classList.toggle('open', isOpen);
                navOverlay.classList.toggle('open', isOpen);
                hamburgerBtn.classList.toggle('active', isOpen);
                hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
            }

            hamburgerBtn.addEventListener('click', () => toggleMenu());
            navOverlay.addEventListener('click', () => toggleMenu(true));

            if (drawerList) {
                drawerList.addEventListener('click', (e) => {
                    if (e.target.closest('a')) {
                        toggleMenu(true);
                    }
                });
            }

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && navDrawer.classList.contains('open')) {
                    toggleMenu(true);
                }
            });
        }

        // 7. Auto-inject "READ MORE" 4-slot Carousel on News / Blog / HERITAGE article pages
        initNewsReadMoreCarousel();
    }

    function normalizeNewsPath(raw) {
        const cleaned = String(raw || '').trim().toLowerCase().split('?')[0].split('#')[0];
        if (!cleaned) return '';
        const withLead = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
        return withLead.endsWith('/') ? withLead : `${withLead}/`;
    }

    function escReadMore(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function injectReadMoreStyles() {
        if (document.getElementById('chr-read-more-styles')) return;
        const style = document.createElement('style');
        style.id = 'chr-read-more-styles';
        style.textContent = `
            .chr-read-more-section {
                background: #f1eee9;
                border-top: 1px solid #e0dbd1;
                padding: 52px 24px 56px;
            }
            .chr-read-more-inner {
                max-width: 1080px;
                margin: 0 auto;
            }
            .chr-read-more-header {
                text-align: center;
                margin-bottom: 28px;
            }
            .chr-read-more-header h2 {
                font-family: 'Libre Baskerville', Georgia, serif;
                font-size: 1.65rem;
                letter-spacing: 0.16em;
                text-transform: uppercase;
                color: #141414;
                margin: 0;
            }
            .chr-read-more-divider {
                width: 48px;
                height: 2px;
                background: #991b26;
                margin: 12px auto 0;
            }
            .chr-rm-carousel {
                position: relative;
                width: 100%;
            }
            .chr-rm-track {
                display: flex;
                flex-wrap: nowrap;
                gap: 24px;
                overflow-x: auto;
                scroll-snap-type: x mandatory;
                scroll-behavior: smooth;
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none;
                padding: 4px 2px 10px;
            }
            .chr-rm-track::-webkit-scrollbar { display: none; }
            .chr-rm-track.is-centered { justify-content: center; }
            .chr-rm-card {
                flex: 0 0 calc((100% - 24px) / 2);
                max-width: calc((100% - 24px) / 2);
                scroll-snap-align: start;
                background: #ffffff;
                border: 1px solid #e0dbd1;
                text-decoration: none;
                color: #141414;
                display: flex;
                flex-direction: column;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
                transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
                box-sizing: border-box;
                overflow: hidden;
            }
            .chr-rm-track.is-scrollable .chr-rm-card {
                flex: 0 0 calc((100% - 24px) / 2.15);
                max-width: calc((100% - 24px) / 2.15);
            }
            @keyframes chr-rm-nudge {
                0% { transform: translateX(0); }
                45% { transform: translateX(-34px); }
                78% { transform: translateX(4px); }
                100% { transform: translateX(0); }
            }
            .chr-rm-track.is-nudging {
                animation: chr-rm-nudge 0.72s ease-in-out;
            }
            @media (prefers-reduced-motion: reduce) {
                .chr-rm-track.is-nudging { animation: none; }
            }
            .chr-rm-card:hover {
                transform: translateY(-2px);
                border-color: #1f4378;
                box-shadow: 0 6px 18px rgba(0, 0, 0, 0.09);
            }
            .chr-rm-img-wrap {
                position: relative;
                width: 100%;
                aspect-ratio: 16 / 9;
                overflow: hidden;
                background: #0a0a0a;
            }
            .chr-rm-img-wrap img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
            }
            .chr-rm-badge {
                position: absolute;
                top: 10px;
                left: 10px;
                display: inline-flex;
                align-items: center;
                gap: 5px;
                padding: 5px 10px;
                font-family: 'Libre Baskerville', Georgia, serif;
                font-size: 0.65rem;
                font-weight: 700;
                letter-spacing: 0.12em;
                text-transform: uppercase;
                color: #ffffff;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
            }
            .chr-rm-badge.is-highlighted { background: #8a6d3b; }
            .chr-rm-badge.is-trending { background: #1f4378; }
            .chr-rm-badge.is-recent { background: #991b26; }
            .chr-rm-content {
                padding: 16px 18px 18px;
                display: flex;
                flex-direction: column;
                flex: 1;
            }
            .chr-rm-meta {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                margin-bottom: 8px;
                font-size: 0.72rem;
                color: #5c5346;
            }
            .chr-rm-topic {
                text-transform: uppercase;
                letter-spacing: 0.08em;
                font-weight: 700;
                color: #1f4378;
            }
            .chr-rm-title {
                font-family: 'Libre Baskerville', Georgia, serif;
                font-size: 1.02rem;
                line-height: 1.38;
                margin: 0 0 8px;
                color: #141414;
            }
            .chr-rm-excerpt {
                font-size: 0.86rem;
                line-height: 1.5;
                color: #4a453d;
                margin: 0 0 12px;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
            }
            .chr-rm-read {
                margin-top: auto;
                font-family: 'Libre Baskerville', Georgia, serif;
                font-size: 0.72rem;
                font-weight: 700;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                color: #991b26;
            }
            .chr-rm-arrow {
                position: absolute;
                top: 40%;
                transform: translateY(-50%);
                z-index: 6;
                width: 38px;
                height: 38px;
                border-radius: 50%;
                border: 1px solid rgba(255, 255, 255, 0.25);
                background: rgba(10, 10, 10, 0.86);
                color: #f3ebd8;
                font-size: 0.9rem;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
                transition: background 0.2s ease, transform 0.2s ease;
            }
            .chr-rm-arrow:hover {
                background: #991b26;
                border-color: #991b26;
                transform: translateY(-50%) scale(1.06);
            }
            .chr-rm-arrow.is-hidden,
            .chr-rm-dots.is-hidden { display: none; }
            .chr-rm-prev { left: -16px; }
            .chr-rm-next { right: -16px; }
            .chr-rm-dots {
                display: flex;
                justify-content: center;
                gap: 8px;
                margin-top: 14px;
            }
            .chr-rm-dot {
                width: 9px;
                height: 9px;
                border-radius: 50%;
                border: 0;
                padding: 0;
                background: rgba(20, 20, 20, 0.22);
                cursor: pointer;
            }
            .chr-rm-dot.active {
                background: #991b26;
                transform: scale(1.25);
            }
            @media (max-width: 768px) {
                .chr-read-more-section { padding: 40px 16px 46px; }
                .chr-rm-track { gap: 16px; }
                .chr-rm-card {
                    flex: 0 0 100%;
                    max-width: 100%;
                    scroll-snap-align: center;
                }
                .chr-rm-track.is-scrollable .chr-rm-card {
                    flex: 0 0 85%;
                    max-width: 85%;
                    scroll-snap-align: start;
                }
                .chr-rm-arrow { width: 34px; height: 34px; top: 34%; }
                .chr-rm-prev { left: 6px; }
                .chr-rm-next { right: 6px; }
            }
        `;
        document.head.appendChild(style);
    }

    async function initNewsReadMoreCarousel() {
        const currentPath = normalizeNewsPath(window.location.pathname);
        if (!currentPath.startsWith('/news/') || currentPath === '/news/') return;
        if (document.getElementById('chrReadMoreSection')) return;

        const footer = document.querySelector('footer.site-footer');
        if (!footer || !footer.parentNode) return;

        try {
            const [newsRes, viewsRes] = await Promise.all([
                fetch('/news/news.json', { cache: 'no-cache' }),
                fetch('https://app.countyheritagerecords.com/api/public/news-views', {
                    cache: 'no-store',
                }).catch(() => null),
            ]);

            if (!newsRes.ok) return;
            const posts = await newsRes.json();
            if (!Array.isArray(posts) || posts.length === 0) return;

            let viewsByPath = {};
            if (viewsRes && viewsRes.ok) {
                const vJson = await viewsRes.json();
                if (vJson && vJson.viewsByPath) viewsByPath = vJson.viewsByPath;
            }

            const candidates = posts.filter((p) => {
                const pUrl = normalizeNewsPath(p.url || `/news/${p.slug}/`);
                return pUrl && pUrl !== currentPath;
            });

            if (candidates.length === 0) return;

            const getViews = (p) => {
                const pUrl = normalizeNewsPath(p.url || `/news/${p.slug}/`);
                return Number(viewsByPath[pUrl] || 0);
            };
            const getTime = (p) => {
                const t = Date.parse(p.isoDate || p.date || '');
                return Number.isNaN(t) ? 0 : t;
            };

            const byViews = [...candidates].sort((a, b) => {
                const diff = getViews(b) - getViews(a);
                return diff !== 0 ? diff : getTime(b) - getTime(a);
            });
            const byRecent = [...candidates].sort((a, b) => getTime(b) - getTime(a));

            const used = new Set();
            const slots = [];
            const pick = (list, badgeText, badgeClass, iconHtml) => {
                const found = list.find((p) => {
                    const key = normalizeNewsPath(p.url || `/news/${p.slug}/`);
                    return !used.has(key);
                });
                if (!found) return false;
                used.add(normalizeNewsPath(found.url || `/news/${found.slug}/`));
                slots.push({ post: found, badgeText, badgeClass, iconHtml });
                return true;
            };

            // Slot 1: Pinned article ("HIGHLIGHTED STORY")
            const pinnedCandidates = candidates.filter((p) => Boolean(p.pinned));
            pick(pinnedCandidates, 'Highlighted Story', 'is-highlighted', '<i class="fas fa-star" aria-hidden="true"></i>');

            // Slot 2: Most viewed in last 30 days ("TRENDING")
            pick(byViews, 'Trending', 'is-trending', '<i class="fas fa-arrow-up" aria-hidden="true"></i>');

            // Slot 3: Most recent article ("MOST RECENT")
            pick(byRecent, 'Most Recent', 'is-recent', '');

            // Slot 4: 2nd most viewed in last 30 days ("TRENDING")
            pick(byViews, 'Trending', 'is-trending', '<i class="fas fa-arrow-up" aria-hidden="true"></i>');

            // Fill any remaining open slots (up to 4) if pinned was absent or overlapped
            while (slots.length < 4 && used.size < candidates.length) {
                const added = pick(byViews, 'Trending', 'is-trending', '<i class="fas fa-arrow-up" aria-hidden="true"></i>');
                if (!added) break;
            }

            if (slots.length === 0) return;

            injectReadMoreStyles();

            const section = document.createElement('section');
            section.id = 'chrReadMoreSection';
            section.className = 'chr-read-more-section';
            section.innerHTML = `
                <div class="chr-read-more-inner">
                    <div class="chr-read-more-header">
                        <h2>Read More</h2>
                        <div class="chr-read-more-divider"></div>
                    </div>
                    <div class="chr-rm-carousel">
                        <button type="button" class="chr-rm-arrow chr-rm-prev is-hidden" aria-label="Previous stories">
                            <i class="fas fa-chevron-left"></i>
                        </button>
                        <div class="chr-rm-track">
                            ${slots.map(({ post, badgeText, badgeClass, iconHtml }) => {
                                const href = post.url || `/news/${post.slug}/`;
                                const img = post.bannerImage || post.image || '/news/images/newsheader.jpg';
                                return `
                                    <a href="${escReadMore(href)}" class="chr-rm-card">
                                        <div class="chr-rm-img-wrap">
                                            <img src="${escReadMore(img)}" alt="${escReadMore(post.title)}" loading="lazy">
                                            <span class="chr-rm-badge ${badgeClass}">${iconHtml}${escReadMore(badgeText)}</span>
                                        </div>
                                        <div class="chr-rm-content">
                                            <div class="chr-rm-meta">
                                                <span class="chr-rm-topic">${escReadMore(post.topic || 'News')}</span>
                                                <span>${escReadMore(post.date || '')}</span>
                                            </div>
                                            <h3 class="chr-rm-title">${escReadMore(post.title)}</h3>
                                            <p class="chr-rm-excerpt">${escReadMore(post.excerpt || '')}</p>
                                            <span class="chr-rm-read">Read Article &rarr;</span>
                                        </div>
                                    </a>
                                `;
                            }).join('')}
                        </div>
                        <button type="button" class="chr-rm-arrow chr-rm-next is-hidden" aria-label="Next stories">
                            <i class="fas fa-chevron-right"></i>
                        </button>
                        <div class="chr-rm-dots is-hidden" aria-label="Read more pages"></div>
                    </div>
                </div>
            `;

            footer.parentNode.insertBefore(section, footer);

            const track = section.querySelector('.chr-rm-track');
            const prevBtn = section.querySelector('.chr-rm-prev');
            const nextBtn = section.querySelector('.chr-rm-next');
            const dotsEl = section.querySelector('.chr-rm-dots');

            function updateRmControls() {
                const perView = window.innerWidth <= 768 ? 1 : 2;
                const totalPages = Math.max(1, Math.ceil(slots.length / perView));
                track.classList.toggle('is-centered', slots.length < perView);
                const show = slots.length > perView;
                track.classList.toggle('is-scrollable', show);
                prevBtn.classList.toggle('is-hidden', !show);
                nextBtn.classList.toggle('is-hidden', !show);
                dotsEl.classList.toggle('is-hidden', !show);
                if (!show) { dotsEl.innerHTML = ''; return; }
                dotsEl.innerHTML = Array.from({ length: totalPages }, (_, i) =>
                    `<button type="button" class="chr-rm-dot${i === 0 ? ' active' : ''}" data-page="${i}" aria-label="Page ${i + 1}"></button>`
                ).join('');
                updateRmDots();
            }

            function updateRmDots() {
                const dots = dotsEl.querySelectorAll('.chr-rm-dot');
                if (dots.length <= 1) return;
                const maxScroll = Math.max(1, track.scrollWidth - track.clientWidth);
                const active = Math.round((track.scrollLeft / maxScroll) * (dots.length - 1));
                dots.forEach((d, i) => d.classList.toggle('active', i === active));
            }

            function goRmPage(delta) {
                const count = dotsEl.querySelectorAll('.chr-rm-dot').length || 1;
                const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
                const cur = Math.round((track.scrollLeft / Math.max(1, maxScroll)) * (count - 1));
                const next = ((cur + delta) % count + count) % count;
                track.scrollTo({ left: count <= 1 ? 0 : (next / (count - 1)) * maxScroll, behavior: 'smooth' });
            }

            prevBtn.addEventListener('click', () => goRmPage(-1));
            nextBtn.addEventListener('click', () => goRmPage(1));
            dotsEl.addEventListener('click', (e) => {
                const btn = e.target.closest('.chr-rm-dot');
                if (!btn) return;
                const count = dotsEl.querySelectorAll('.chr-rm-dot').length || 1;
                const target = Number(btn.getAttribute('data-page') || 0);
                const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
                track.scrollTo({ left: count <= 1 ? 0 : (target / (count - 1)) * maxScroll, behavior: 'smooth' });
            });
            let rmUserScrolled = false;
            track.addEventListener('scroll', () => {
                if (track.scrollLeft > 4) rmUserScrolled = true;
                window.requestAnimationFrame(updateRmDots);
            }, { passive: true });
            track.addEventListener('touchstart', () => {
                rmUserScrolled = true;
                track.classList.remove('is-nudging');
            }, { passive: true });
            window.addEventListener('resize', updateRmControls);
            updateRmControls();

            if (
                !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
                'IntersectionObserver' in window
            ) {
                const rmObs = new IntersectionObserver((entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        rmObs.disconnect();
                        if (rmUserScrolled || track.scrollLeft > 4 || !track.classList.contains('is-scrollable')) return;
                        setTimeout(() => {
                            if (rmUserScrolled || track.scrollLeft > 4) return;
                            track.classList.add('is-nudging');
                            track.addEventListener('animationend', () => {
                                track.classList.remove('is-nudging');
                            }, { once: true });
                        }, 220);
                    });
                }, { threshold: 0.35 });
                rmObs.observe(section);
            }
        } catch (err) {
            console.warn('READ MORE carousel skipped:', err);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderSiteShell);
    } else {
        renderSiteShell();
    }
})();