/* ====================================================
   HANOI SIGNATURE - MAIN JAVASCRIPT
   ==================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ---- 1. AOS INIT ----
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 900,
            easing: 'ease-in-out',
            once: true,
            offset: 80
        });
    }

    // ---- 2. HEADER SCROLL EFFECT ----
    const header = document.getElementById('header');
    function updateHeader() {
        if (window.scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

    // ---- 3. MOBILE HAMBURGER MENU ----
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    if (hamburger && mobileNav) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('open');
            mobileNav.classList.toggle('open');
        });
        // Close on link click
        mobileNav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                hamburger.classList.remove('open');
                mobileNav.classList.remove('open');
            });
        });
    }

    // ---- 4. APARTMENT TABS (old section kept for fallback) ----
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const target = this.dataset.tab;
            tabBtns.forEach(function (b) { b.classList.remove('active'); });
            tabPanels.forEach(function (p) { p.classList.remove('active'); });
            this.classList.add('active');
            const panel = document.getElementById('tab-' + target);
            if (panel) panel.classList.add('active');
        });
    });

    // ---- 4B. MẶT BẰNG TẦNG - FLOOR PLAN IMAGE SWITCHER ----
    const matbangTabs = document.querySelectorAll('.matbang-tab');
    const matbangImg = document.getElementById('matbangImg');

    matbangTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            if (this.classList.contains('active')) return;
            const newSrc = this.dataset.img;

            // Deactivate all tabs
            matbangTabs.forEach(function (t) { t.classList.remove('active'); });
            this.classList.add('active');

            // Fade out → swap src → fade in
            if (matbangImg) {
                matbangImg.classList.add('fading');
                setTimeout(function () {
                    matbangImg.src = newSrc;
                    matbangImg.onload = function () {
                        matbangImg.classList.remove('fading');
                    };
                    // Fallback if already cached
                    if (matbangImg.complete) {
                        matbangImg.classList.remove('fading');
                    }
                }, 350);
            }
        });
    });



    // ---- 5. IMAGE SLIDER (APARTMENT STYLE) ----
    const slides = document.querySelector('.apartment-slides');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let autoSlide;

    function goToSlide(idx) {
        const total = document.querySelectorAll('.apartment-slide').length;
        currentSlide = (idx + total) % total;
        if (slides) {
            slides.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
        }
        dots.forEach(function (d, i) {
            d.classList.toggle('active', i === currentSlide);
        });
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    if (prevBtn) prevBtn.addEventListener('click', function () { prevSlide(); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { nextSlide(); resetAuto(); });

    dots.forEach(function (dot) {
        dot.addEventListener('click', function () {
            goToSlide(parseInt(this.dataset.idx));
            resetAuto();
        });
    });

    function startAuto() { autoSlide = setInterval(nextSlide, 4500); }
    function resetAuto() { clearInterval(autoSlide); startAuto(); }
    startAuto();

    // ---- 6. VIDEO PLAYER ----
    const playBtn = document.getElementById('playBtn');
    const videoThumb = document.getElementById('videoThumb');
    const videoIframe = document.getElementById('videoIframe');
    const ytFrame = document.getElementById('ytFrame');
    const YT_VIDEO_ID = 'oMVyMWcUfHo';

    if (playBtn && videoThumb && videoIframe && ytFrame) {
        playBtn.addEventListener('click', function () {
            ytFrame.src = 'https://www.youtube.com/embed/' + YT_VIDEO_ID + '?autoplay=1&rel=0';
            videoThumb.style.display = 'none';
            videoIframe.style.display = 'block';
        });
    }

    // ---- 7. CONTACT FORM ----
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('fname').value.trim();
            const phone = document.getElementById('fphone').value.trim();
            if (!name) { alert('Vui lòng nhập họ và tên!'); return; }
            if (!phone || !/^[0-9]{9,11}$/.test(phone.replace(/[\s\-]/g, ''))) {
                alert('Vui lòng nhập số điện thoại hợp lệ!');
                return;
            }
            // Simulate submission
            contactForm.style.display = 'none';
            if (formSuccess) formSuccess.style.display = 'block';
        });
    }

    // ---- 8. SCROLL TO TOP ----
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        }, { passive: true });
        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ---- 9. SMOOTH SCROLL FOR NAV LINKS ----
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerH = window.innerWidth <= 768 ? 65 : 90;
                const top = target.getBoundingClientRect().top + window.scrollY - headerH;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    // ---- 10. FLOATING SIDEBAR HIDE ON MOBILE SCROLL ----
    const floatSidebar = document.getElementById('floatingSidebar');
    let lastScrollY = window.scrollY;
    if (floatSidebar && window.innerWidth <= 768) {
        window.addEventListener('scroll', function () {
            lastScrollY = window.scrollY;
        }, { passive: true });
    }

    // ---- 11. ACTIVE NAV LINK HIGHLIGHT ----
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar a, .mobile-nav a');
    window.addEventListener('scroll', function () {
        let current = '';
        sections.forEach(function (section) {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = '#' + section.id;
            }
        });
        navLinks.forEach(function (link) {
            link.style.color = '';
            if (link.getAttribute('href') === current) {
                link.style.color = 'var(--gold)';
            }
        });
    }, { passive: true });

});
