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
       Parallax Effect for Hero Section
    ---------------------------------------------------------------- */
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = 'translateY(' + (scrolled * 0.5) + 'px)';
        }
    });
    
    /* ----------------------------------------------------------------
       Slideshow Gallery Functionality
    ---------------------------------------------------------------- */
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.slide-prev');
    const nextBtn = document.querySelector('.slide-next');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        // Handle wrapping
        if (index >= slides.length) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = slides.length - 1;
        } else {
            currentSlide = index;
        }

        // Update slides
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === currentSlide) {
                slide.classList.add('active');
            }
        });

        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.remove('active');
            if (i === currentSlide) {
                dot.classList.add('active');
            }
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    // Auto-advance slideshow
    function startSlideshow() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function stopSlideshow() {
        clearInterval(slideInterval);
    }

    // Event listeners for navigation
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopSlideshow();
            startSlideshow();
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopSlideshow();
            startSlideshow();
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopSlideshow();
            startSlideshow();
        });
    });

    // Start automatic slideshow
    if (slides.length > 0) {
        startSlideshow();
    }

    // Pause on hover
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', stopSlideshow);
        slideshowContainer.addEventListener('mouseleave', startSlideshow);
    }

    /* ----------------------------------------------------------------
       Lightbox Functionality
    ---------------------------------------------------------------- */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    // Lightbox for slideshow images
    const slideImages = document.querySelectorAll('.slide img');
    slideImages.forEach(img => {
        img.addEventListener('click', function() {
            lightbox.style.display = "block";
            lightboxImg.src = this.src;
        });
    });
    
    if (lightboxClose) {
        lightboxClose.addEventListener('click', function() {
            lightbox.style.display = "none";
        });
    }
    
    // Close lightbox when clicking outside the image
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                lightbox.style.display = "none";
            }
        });
    }

    // Keyboard navigation for slideshow and lightbox
    document.addEventListener('keydown', function(e) {
        if (lightbox && lightbox.style.display === 'block') {
            if (e.key === 'Escape') {
                lightbox.style.display = 'none';
            }
        } else {
            if (e.key === 'ArrowLeft') {
                prevSlide();
                stopSlideshow();
                startSlideshow();
            } else if (e.key === 'ArrowRight') {
                nextSlide();
                stopSlideshow();
                startSlideshow();
            }
        }
    });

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
        const statusFeld = document.getElementById('contactFormStatus');

        /* Rueckmeldung inline statt per alert(): ein blockierender Dialog
           reisst aus dem Formular heraus, laesst sich nicht gestalten und
           ist auf dem Handy besonders stoerend.

           Reihenfolge ist hier wichtig: Ein Element mit hidden steht nicht
           im Accessibility Tree, und eine aria-live-Region meldet nur
           Aenderungen, die sie dort erlebt. Wird der Text vor dem Einblenden
           gesetzt, bleibt die Ansage aus. Also erst sichtbar machen, dann
           beschriften. */
        const zeigeStatus = (text, istFehler) => {
            if (!statusFeld) {
                // Ohne Statusfeld bliebe das Absenden voellig stumm -
                // dann lieber der alte Dialog als gar keine Rueckmeldung.
                window.alert(text);
                return;
            }
            statusFeld.classList.toggle('is-error', Boolean(istFehler));
            statusFeld.hidden = false;
            statusFeld.textContent = text;
        };

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            if (statusFeld) {
                statusFeld.hidden = true;
            }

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

                zeigeStatus('Vielen Dank für Eure Nachricht! Wir melden uns schnellstmöglich zurück.', false);
                contactForm.reset();
            } catch (error) {
                zeigeStatus('Beim Senden ist ein Fehler aufgetreten. Bitte versucht es erneut oder schreibt uns direkt an vanessa@events-altehettnerfabrik.de.', true);
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = defaultButtonLabel;
                }
            }
        });
    }
});



/* ----------------------------------------------------------------
   Leistungen: Karten-Karussell — Pfeile, Fortschritt, Tastatur
---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', function () {
    const rail = document.querySelector('.lc-rail');
    if (!rail) return;

    const arrows = Array.from(document.querySelectorAll('.lc-arrow'));
    const bar = document.querySelector('.lc-progress-bar');
    const cards = Array.from(rail.querySelectorAll('.lc-card'));

    function step() {
        const card = cards[0];
        if (!card) return 320;
        const gap = parseFloat(getComputedStyle(rail).columnGap) || 16;
        return card.getBoundingClientRect().width + gap;
    }

    function sync() {
        const max = rail.scrollWidth - rail.clientWidth;
        const ratio = max > 0 ? rail.scrollLeft / max : 0;
        const visible = rail.clientWidth / rail.scrollWidth;
        bar.style.width = `${Math.min(visible * 100, 100)}%`;
        bar.style.transform = `translateX(${ratio * (100 / Math.max(visible, 0.01) - 100)}%)`;
        arrows.forEach((arrow) => {
            const direction = Number(arrow.dataset.direction);
            arrow.disabled = direction < 0 ? rail.scrollLeft <= 1 : rail.scrollLeft >= max - 1;
        });
    }

    arrows.forEach((arrow) => {
        arrow.addEventListener('click', () => {
            rail.scrollBy({ left: Number(arrow.dataset.direction) * step(), behavior: 'smooth' });
        });
    });

    rail.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
});
