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
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', renderSiteShell);
    } else {
        renderSiteShell();
    }
})();