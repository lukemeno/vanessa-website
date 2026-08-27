document.addEventListener('DOMContentLoaded', function() {
    
    /* ----------------------------------------------------------------
       Scroll Animation (Intersection Observer)
    ---------------------------------------------------------------- */
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Element ist sichtbar - füge 'visible' Klasse hinzu und beobachte nicht mehr
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
            // WICHTIG: Wenn Element aus Viewport scrollt, entferne NICHT die 'visible' Klasse
            // Die Klasse bleibt erhalten, damit das Element sichtbar bleibt
        });
    }, appearOptions);
    
    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });
    
    /* ----------------------------------------------------------------
       Header Scroll Effect
    ---------------------------------------------------------------- */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    /* ----------------------------------------------------------------
       Mobile Menu Toggle
    ---------------------------------------------------------------- */
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu a');
    
    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }
    
    mobileMenuToggle.addEventListener('click', toggleMenu);
    mobileMenuClose.addEventListener('click', toggleMenu);
    
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.classList.remove('no-scroll');
        });
    });
    
    /* ----------------------------------------------------------------
       Hero-to-gallery Scroll Scene
    ---------------------------------------------------------------- */
    const heroJourney = document.querySelector('.hero-journey');
    const galleryPreview = document.querySelector('.gallery-preview');
    const heroTitle = document.getElementById('hero-title');
    const heroLogoFlight = document.querySelector('.hero-logo-flight');
    const logoPlaceholder = document.querySelector('.logo-placeholder');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let heroFrameRequested = false;
    let logoSource = null;

    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const lerp = (start, end, progress) => start + ((end - start) * progress);
    const smoothstep = (start, end, value) => {
        const progress = clamp((value - start) / (end - start), 0, 1);
        return progress * progress * (3 - (2 * progress));
    };

    function measureLogoSource() {
        if (!heroTitle || !heroLogoFlight) return null;

        const titleStyle = window.getComputedStyle(heroTitle);
        const titleRect = heroTitle.getBoundingClientRect();
        heroLogoFlight.style.fontSize = titleStyle.fontSize;
        const flightRect = heroLogoFlight.getBoundingClientRect();

        return {
            x: (window.innerWidth - flightRect.width) / 2,
            y: titleRect.top + ((titleRect.height - flightRect.height) / 2),
            width: flightRect.width,
            height: flightRect.height,
            fontSize: Number.parseFloat(titleStyle.fontSize)
        };
    }

    function renderLogoFlight(progress) {
        if (!heroLogoFlight || !logoPlaceholder || !heroTitle) return;

        if (!logoSource) logoSource = measureLogoSource();
        if (!logoSource) return;

        const destinationRect = logoPlaceholder.getBoundingClientRect();
        const destinationScale = destinationRect.width / logoSource.width;
        const logoProgress = smoothstep(0.06, 0.38, progress);
        const scale = lerp(1, destinationScale, logoProgress);
        const destinationY = destinationRect.top + ((destinationRect.height - (logoSource.height * destinationScale)) / 2);
        const x = lerp(logoSource.x, destinationRect.left, logoProgress);
        const y = lerp(logoSource.y, destinationY, logoProgress);
        const colorProgress = smoothstep(0.2, 0.76, logoProgress);
        const colorChannel = Math.round(lerp(255, 76, colorProgress));

        heroLogoFlight.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        heroLogoFlight.style.color = `rgb(${colorChannel}, ${Math.round(lerp(255, 61, colorProgress))}, ${Math.round(lerp(255, 25, colorProgress))})`;
        heroLogoFlight.style.textShadow = `0 ${lerp(4, 0, logoProgress)}px ${lerp(28, 0, logoProgress)}px rgba(0, 0, 0, ${lerp(0.34, 0, logoProgress)})`;
    }

    function renderHeroJourney() {
        heroFrameRequested = false;
        if (!heroJourney || !galleryPreview) return;

        const staticLayout = window.innerWidth <= 992 || reducedMotion.matches;
        heroJourney.classList.toggle('is-static', staticLayout);
        heroLogoFlight?.classList.toggle('is-static', staticLayout);

        if (staticLayout) {
            galleryPreview.tabIndex = 0;
            galleryPreview.removeAttribute('aria-hidden');
            galleryPreview.style.pointerEvents = 'auto';
            return;
        }

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const journeyRect = heroJourney.getBoundingClientRect();
        const scrollRange = Math.max(heroJourney.offsetHeight - viewportHeight, 1);
        const progress = clamp(-journeyRect.top / scrollRange, 0, 1);
        const imageProgress = smoothstep(0.08, 0.74, progress);
        const copyProgress = smoothstep(0.06, 0.34, progress);
        const galleryProgress = smoothstep(0.42, 0.82, progress);

        renderLogoFlight(progress);

        const outerInset = clamp(viewportWidth * 0.055, 44, 88);
        const gap = clamp(viewportWidth * 0.028, 26, 42);
        const finalGalleryWidth = clamp(viewportWidth * 0.23, 260, 330);
        const availableWidth = Math.min(viewportWidth - (outerInset * 2), 1240);
        const finalImageWidth = availableWidth - finalGalleryWidth - gap;
        const finalHeight = Math.min(viewportHeight * 0.62, 520, finalImageWidth / 1.65);
        const finalGroupWidth = finalImageWidth + gap + finalGalleryWidth;
        const finalLeft = (viewportWidth - finalGroupWidth) / 2;
        const finalTop = (viewportHeight - finalHeight) / 2;

        heroJourney.style.setProperty('--hero-left', `${lerp(0, finalLeft, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-top', `${lerp(0, finalTop, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-width', `${lerp(viewportWidth, finalImageWidth, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-height', `${lerp(viewportHeight, finalHeight, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-radius', `${lerp(0, 18, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-copy-opacity', `${1 - copyProgress}`);
        heroJourney.style.setProperty('--hero-copy-shift', `${lerp(0, -28, copyProgress)}px`);
        heroJourney.style.setProperty('--hero-shade-opacity', `${lerp(1, 0.28, imageProgress)}`);
        heroJourney.style.setProperty('--gallery-left', `${finalLeft + finalImageWidth + gap}px`);
        heroJourney.style.setProperty('--gallery-width', `${finalGalleryWidth}px`);
        heroJourney.style.setProperty('--gallery-opacity', `${galleryProgress}`);
        heroJourney.style.setProperty('--gallery-shift', `${lerp(120, 0, galleryProgress)}px`);

        const galleryReady = galleryProgress > 0.92;
        galleryPreview.tabIndex = galleryReady ? 0 : -1;
        galleryPreview.toggleAttribute('aria-hidden', !galleryReady);
        galleryPreview.style.pointerEvents = galleryReady ? 'auto' : 'none';
    }

    function requestHeroRender() {
        if (heroFrameRequested) return;
        heroFrameRequested = true;
        window.requestAnimationFrame(renderHeroJourney);
    }

    if (heroJourney) {
        renderHeroJourney();
        window.addEventListener('scroll', requestHeroRender, { passive: true });
        window.addEventListener('resize', () => {
            logoSource = null;
            requestHeroRender();
        });
        reducedMotion.addEventListener('change', requestHeroRender);
    }

    /* ----------------------------------------------------------------
       Full Gallery Dialog
    ---------------------------------------------------------------- */
    const galleryDialog = document.getElementById('gallery-dialog');
    const galleryClose = document.querySelector('.gallery-dialog-close');

    function openGallery() {
        if (!galleryDialog || galleryDialog.open) return;
        galleryDialog.showModal();
        galleryDialog.scrollTop = 0;
        document.body.classList.add('gallery-open');
    }

    function closeGallery() {
        if (galleryDialog && galleryDialog.open) galleryDialog.close();
    }

    if (galleryPreview && galleryDialog) {
        galleryPreview.addEventListener('click', openGallery);
        galleryClose.addEventListener('click', closeGallery);
        galleryDialog.addEventListener('click', event => {
            if (event.target === galleryDialog) closeGallery();
        });
        galleryDialog.addEventListener('close', () => {
            document.body.classList.remove('gallery-open');
        });
    }

    /* ----------------------------------------------------------------
       Smooth Scrolling for Anchor Links (Polyfill-like behavior)
    ---------------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    /* ----------------------------------------------------------------
       Accordion Toggle for Hochzeitsguide
    ---------------------------------------------------------------- */
    const accordionToggles = document.querySelectorAll('.accordion-toggle');

    accordionToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const accordionGroup = this.closest('.accordion-group');
            accordionGroup.classList.toggle('open');
        });
    });

    /* ----------------------------------------------------------------
       Team Cards Keyboard Accessibility
    ---------------------------------------------------------------- */
    const teamCards = document.querySelectorAll('.team-card');

    function syncTeamCardState(card) {
        card.setAttribute('aria-pressed', card.classList.contains('flipped') ? 'true' : 'false');
    }

    teamCards.forEach(card => {
        syncTeamCardState(card);

        card.addEventListener('click', () => {
            syncTeamCardState(card);
        });

        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                card.classList.toggle('flipped');
                syncTeamCardState(card);
            }
        });
    });

    /* ----------------------------------------------------------------
       Form Handling
    ---------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const defaultButtonLabel = submitButton ? submitButton.textContent : '';

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Wird gesendet...';
            }

            const formData = new FormData(contactForm);
            const endpoint = contactForm.getAttribute('action') || 'contact.php';

            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: {
                        Accept: 'application/json'
                    },
                    body: formData
                });

                let payload = null;
                try {
                    payload = await response.json();
                } catch (parseError) {
                    payload = null;
                }

                if (!response.ok || !payload || payload.success !== true) {
                    throw new Error('Formular konnte nicht gesendet werden.');
                }

                alert('Vielen Dank für Ihre Nachricht! Wir melden uns schnellstmöglich zurück.');
                contactForm.reset();
            } catch (error) {
                alert('Beim Senden ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder schreiben Sie direkt an vanessa@events-altehettnerfabrik.de.');
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = defaultButtonLabel;
                }
            }
        });
    }
});
