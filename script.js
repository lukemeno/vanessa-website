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
       Leistungen: weich ausweichende Prozesslinie
    ---------------------------------------------------------------- */
    const servicesTimeline = document.querySelector('.services-timeline');

    if (servicesTimeline) {
        const serviceSteps = Array.from(servicesTimeline.querySelectorAll('.service-step'));
        const servicePath = servicesTimeline.querySelector('.services-path-line');
        const serviceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        const serviceY = [80, 240, 400, 560];
        let currentServiceX = serviceSteps.map((_, index) => index === 0 ? 54 : 22);
        let targetServiceX = [...currentServiceX];
        let serviceAnimationFrame = null;

        function buildServicePath(points) {
            const segments = [`M ${points[0].toFixed(2)} 0`, `L ${points[0].toFixed(2)} ${serviceY[0]}`];

            for (let index = 0; index < points.length - 1; index += 1) {
                const startY = serviceY[index];
                const endY = serviceY[index + 1];
                const controlOffset = (endY - startY) * 0.52;
                segments.push(`C ${points[index].toFixed(2)} ${(startY + controlOffset).toFixed(2)}, ${points[index + 1].toFixed(2)} ${(endY - controlOffset).toFixed(2)}, ${points[index + 1].toFixed(2)} ${endY}`);
            }

            segments.push(`L ${points[points.length - 1].toFixed(2)} 640`);
            return segments.join(' ');
        }

        function drawServicePath() {
            serviceAnimationFrame = null;
            let moving = false;

            currentServiceX = currentServiceX.map((value, index) => {
                const difference = targetServiceX[index] - value;
                if (Math.abs(difference) > 0.04) moving = true;
                return serviceMotionQuery.matches ? targetServiceX[index] : value + difference * 0.13;
            });

            servicePath.setAttribute('d', buildServicePath(currentServiceX));

            if (moving && !serviceMotionQuery.matches) {
                serviceAnimationFrame = window.requestAnimationFrame(drawServicePath);
            }
        }

        function activateService(index) {
            servicesTimeline.dataset.activeService = String(index);
            targetServiceX = serviceSteps.map((_, stepIndex) => stepIndex === index ? 54 : 22);

            serviceSteps.forEach((step, stepIndex) => {
                const isActive = stepIndex === index;
                step.classList.toggle('is-active', isActive);
                step.setAttribute('aria-pressed', String(isActive));
            });

            if (serviceAnimationFrame === null) {
                serviceAnimationFrame = window.requestAnimationFrame(drawServicePath);
            }
        }

        serviceSteps.forEach((step, index) => {
            step.addEventListener('mouseenter', () => activateService(index));
            step.addEventListener('focus', () => activateService(index));
            step.addEventListener('click', () => activateService(index));
        });

        serviceMotionQuery.addEventListener('change', () => activateService(Number(servicesTimeline.dataset.activeService)));
        servicePath.setAttribute('d', buildServicePath(currentServiceX));
    }
    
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
