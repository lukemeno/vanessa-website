document.addEventListener('DOMContentLoaded', function() {
    
    /* ----------------------------------------------------------------
       Scroll Animation (Intersection Observer)
    ---------------------------------------------------------------- */
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const appearOnScroll = 'IntersectionObserver' in window ? new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Element ist sichtbar - füge 'visible' Klasse hinzu und beobachte nicht mehr
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
            // WICHTIG: Wenn Element aus Viewport scrollt, entferne NICHT die 'visible' Klasse
            // Die Klasse bleibt erhalten, damit das Element sichtbar bleibt
        });
    }, appearOptions) : null;
    
    fadeElements.forEach(element => {
        if (appearOnScroll && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            element.classList.add('is-observed');
            appearOnScroll.observe(element);
        }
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
       Hero-to-gallery Scroll Scene
    ---------------------------------------------------------------- */
    const heroJourney = document.querySelector('.hero-journey');
    const heroTitle = document.getElementById('hero-title');
    const heroLogoFlight = document.querySelector('.hero-logo-flight');
    const logoPlaceholder = document.querySelector('.logo-placeholder');
    const galleryDeckCards = [...document.querySelectorAll('.gallery-deck-card')];
    const actionCursor = document.querySelector('.action-cursor');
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
        if (!heroJourney) return;

        const staticLayout = window.innerWidth <= 992 || reducedMotion.matches;
        heroJourney.classList.toggle('is-static', staticLayout);
        heroLogoFlight?.classList.toggle('is-static', staticLayout);

        if (staticLayout) {
            heroJourney.classList.remove('deck-ready', 'copy-hidden');
            galleryDeckCards.forEach(card => {
                card.tabIndex = -1;
                card.style.pointerEvents = 'none';
            });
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
        const stackProgress = smoothstep(0.3, 0.72, progress);
        const galleryTitleProgress = smoothstep(0.34, 0.7, progress);

        renderLogoFlight(progress);

        const outerInset = clamp(viewportWidth * 0.055, 44, 88);

        const availableWidth = Math.min(viewportWidth - (outerInset * 2), 1240);
        const finalImageWidth = availableWidth;
        const finalHeight = Math.min(viewportHeight * 0.62, 520, finalImageWidth / 1.65);
        const finalGroupWidth = finalImageWidth;
        const finalLeft = (viewportWidth - finalGroupWidth) / 2;
        const titleClearance = clamp(viewportHeight * 0.045, 24, 40);
        const finalTop = ((viewportHeight - finalHeight) / 2) + titleClearance;

        heroJourney.style.setProperty('--hero-left', `${lerp(0, finalLeft, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-top', `${lerp(0, finalTop, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-width', `${lerp(viewportWidth, finalImageWidth, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-height', `${lerp(viewportHeight, finalHeight, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-radius', `${lerp(0, 18, imageProgress)}px`);
        heroJourney.style.setProperty('--hero-copy-opacity', `${1 - copyProgress}`);
        heroJourney.style.setProperty('--hero-copy-shift', `${lerp(0, -28, copyProgress)}px`);
        // Ausgeblendeter Text: Button darf weder fokussierbar noch klickbar bleiben
        heroJourney.classList.toggle('copy-hidden', copyProgress > 0.98);
        heroJourney.style.setProperty('--hero-shade-opacity', `${lerp(1, 0.28, imageProgress)}`);
        heroJourney.style.setProperty('--gallery-stack-opacity', `${stackProgress}`);
        heroJourney.style.setProperty('--gallery-stack-shift', `${lerp(24, 0, stackProgress)}px`);
        heroJourney.style.setProperty('--gallery-title-opacity', `${galleryTitleProgress}`);
        heroJourney.style.setProperty('--gallery-title-shift', `${lerp(18, 0, galleryTitleProgress)}px`);

        const galleryReady = galleryProgress > 0.92;
        heroJourney.classList.toggle('deck-ready', galleryReady);
        galleryDeckCards.forEach(card => {
            const grabbable = galleryReady && card.classList.contains('is-active');
            card.tabIndex = grabbable ? 0 : -1;
            card.style.pointerEvents = grabbable ? 'auto' : 'none';
        });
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
       Instagram-Raster: Entfaltung beim Scrollen
       Bewusst dieselbe Mechanik wie die Hero-Szene: Scroll-Fortschritt
       0..1, gestaffelte smoothstep-Fenster pro Kachel, Werte als CSS
       Custom Properties, rAF-gedrosselt.
    ---------------------------------------------------------------- */
    const igSection = document.querySelector('.ig-section');
    const igGrid = document.getElementById('ig-grid');
    let igItems = igGrid ? [...igGrid.children] : [];
    let igFrameRequested = false;

    const IG_STAGGER = 0.045;  // Versatz pro Kachel
    const IG_WINDOW = 0.45;    // Laenge des Einzelfensters

    function renderInstagramGrid() {
        igFrameRequested = false;
        if (!igSection || !igItems.length) return;

        const staticLayout = window.innerWidth <= 992 || reducedMotion.matches;
        igSection.classList.toggle('is-static', staticLayout);

        if (staticLayout) {
            igItems.forEach(item => {
                item.style.removeProperty('--ig-tile-opacity');
                item.style.removeProperty('--ig-tile-shift');
                item.style.removeProperty('--ig-tile-scale');
            });
            return;
        }

        const viewportHeight = window.innerHeight;
        const rect = igSection.getBoundingClientRect();
        const start = viewportHeight * 0.95;
        const end = viewportHeight * 0.25;
        const progress = clamp((start - rect.top) / (start - end), 0, 1);

        igItems.forEach((item, index) => {
            const from = index * IG_STAGGER;
            const tileProgress = smoothstep(from, from + IG_WINDOW, progress);
            item.style.setProperty('--ig-tile-opacity', `${tileProgress}`);
            item.style.setProperty('--ig-tile-shift', `${lerp(42, 0, tileProgress)}px`);
            item.style.setProperty('--ig-tile-scale', `${lerp(0.92, 1, tileProgress)}`);
        });
    }

    function requestIgRender() {
        if (igFrameRequested) return;
        igFrameRequested = true;
        window.requestAnimationFrame(renderInstagramGrid);
    }

    if (igSection && igItems.length) {
        renderInstagramGrid();
        window.addEventListener('scroll', requestIgRender, { passive: true });
        window.addEventListener('resize', requestIgRender);
        window.addEventListener('load', requestIgRender);
        reducedMotion.addEventListener('change', requestIgRender);
    }

    const igProfile = document.getElementById('ig-profile');

    function isInstagramLink(value) {
        try {
            const url = new URL(value);
            return url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname);
        } catch { return false; }
    }

    function isInstagramImage(value) {
        try {
            const url = new URL(value, location.href);
            return url.origin === location.origin && url.pathname.endsWith('/instagram.php')
                && url.searchParams.get('action') === 'image';
        } catch { return false; }
    }

    function buildIgTile(entry, index) {
        const item = document.createElement('li');
        item.className = 'ig-item';
        item.style.setProperty('--i', index);
        const link = document.createElement('a');
        link.className = 'ig-link';
        link.href = entry.permalink;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', entry.caption ? `Auf Instagram ansehen: ${entry.caption.slice(0, 160)}` : 'Beitrag auf Instagram ansehen');
        const image = document.createElement('img');
        image.src = entry.src;
        image.alt = entry.caption?.slice(0, 240) || 'Einblick in die Alte Hettner Fabrik';
        image.loading = 'lazy';
        image.decoding = 'async';
        image.referrerPolicy = 'no-referrer';
        image.addEventListener('error', () => { image.hidden = true; item.classList.add('ig-image-unavailable'); }, { once: true });
        link.appendChild(image);
        if (entry.type === 'VIDEO' || entry.type === 'CAROUSEL_ALBUM') {
            const badge = document.createElement('span');
            badge.className = 'ig-media-badge';
            badge.textContent = entry.type === 'VIDEO' ? 'Reel ↗' : 'Mehrere Bilder ↗';
            link.appendChild(badge);
        }
        item.appendChild(link);
        return item;
    }

    async function loadInstagramFeed() {
        igGrid.setAttribute('aria-busy', 'true');
        try {
            const response = await fetch('instagram.php?action=feed', { headers: { Accept: 'application/json' } });
            if (!response.ok) throw new Error('Feed unavailable');
            const feed = await response.json();
            const entries = Array.isArray(feed.items) ? feed.items.filter(entry => entry
                && typeof entry.src === 'string' && isInstagramImage(entry.src)
                && typeof entry.permalink === 'string' && isInstagramLink(entry.permalink)
                && (entry.caption === undefined || typeof entry.caption === 'string')) : [];
            if (feed.username && /^[a-zA-Z0-9_.]{1,30}$/.test(feed.username)) {
                igProfile.href = `https://www.instagram.com/${feed.username}/`;
                igProfile.textContent = `@${feed.username} ↗`;
                igProfile.hidden = false;
            }
            // Ohne Beiträge bleiben die eigenen Fotos aus dem HTML stehen
            if (!entries.length) return;
            igGrid.replaceChildren(...entries.slice(0, 12).map(buildIgTile));
            igGrid.setAttribute('aria-label', 'Aktuelle Instagram-Beiträge');
            igItems = [...igGrid.children];
            requestIgRender();
        } catch {
            // Feed nicht erreichbar: eigene Fotos bleiben sichtbar
        } finally {
            igGrid.setAttribute('aria-busy', 'false');
        }
    }

    if (igGrid) {
        const feedObserver = new IntersectionObserver(entries => {
            if (!entries.some(entry => entry.isIntersecting)) return;
            feedObserver.disconnect();
            loadInstagramFeed();
        }, { rootMargin: '600px' });
        feedObserver.observe(igGrid);
    }

    /* ----------------------------------------------------------------
       Interactive Gallery Deck
    ---------------------------------------------------------------- */
    let activeGalleryCard = Math.max(0, galleryDeckCards.findIndex(card => card.classList.contains('is-active')));

    function applyGalleryDeckState(nextIndex) {
        activeGalleryCard = nextIndex;
        const deckReady = heroJourney.classList.contains('deck-ready');

        galleryDeckCards.forEach((card, index) => {
            const distance = (activeGalleryCard - index + galleryDeckCards.length) % galleryDeckCards.length;
            card.classList.remove('is-active', 'is-back-1', 'is-back-2', 'is-back-3');
            card.classList.add(distance === 0 ? 'is-active' : `is-back-${distance}`);
            const placeholder = card.querySelector('source[data-static-placeholder]');
            if (placeholder) {
                placeholder.media = distance === 0 ? 'not all' : '(max-width: 992px), (prefers-reduced-motion: reduce)';
            }
            card.setAttribute('aria-pressed', distance === 0 ? 'true' : 'false');
            card.tabIndex = distance === 0 && deckReady ? 0 : -1;
            card.style.pointerEvents = distance === 0 && deckReady ? 'auto' : 'none';
        });
    }

    function rotateGalleryDeck() {
        heroJourney.style.setProperty('--deck-drag-y', '0px');
        applyGalleryDeckState((activeGalleryCard - 1 + galleryDeckCards.length) % galleryDeckCards.length);
    }

    /*
       Die Karte kommt beim Ziehen nie frei: sie folgt dem Zeiger mit abnehmendem
       Ertrag und federt zurueck. Das entspricht dragConstraints {top: 0, bottom: 0}
       der Referenz -- der Zug ist eine Geste, kein Wegwerfen. Richtung und Weite
       sind egal, jedes Loslassen rueckt den Stapel um eine Karte weiter.
    */
    const DECK_DRAG_THRESHOLD = 4;

    function rubberBand(delta, dimension) {
        const resistance = 0.55;
        return (delta * resistance * dimension) / (dimension + (resistance * Math.abs(delta)));
    }

    let deckPointerId = null;
    let deckDragStartY = 0;
    let deckDragDistance = 0;

    function beginDeckDrag(event) {
        const card = event.currentTarget;
        if (deckPointerId !== null || event.button > 0) return;
        if (!card.classList.contains('is-active')) return;
        if (!heroJourney.classList.contains('deck-ready')) return;

        deckPointerId = event.pointerId;
        deckDragStartY = event.clientY;
        deckDragDistance = 0;
        card.classList.add('is-dragging');

        // Der Capture haelt den Zug auch dann bei der Karte, wenn der Zeiger sie
        // verlaesst. Schlaegt er fehl, funktioniert das Ziehen weiterhin -- nur
        // eben nur solange der Zeiger auf der Karte bleibt.
        try {
            card.setPointerCapture(deckPointerId);
        } catch (error) {
            console.debug('Pointer-Capture nicht verfuegbar:', error);
        }
    }

    function moveDeckDrag(event) {
        if (event.pointerId !== deckPointerId) return;
        deckDragDistance = event.clientY - deckDragStartY;
        const height = event.currentTarget.offsetHeight || 1;
        heroJourney.style.setProperty('--deck-drag-y', `${rubberBand(deckDragDistance, height)}px`);
    }

    function finishDeckDrag(card, rotates) {
        if (card.hasPointerCapture(deckPointerId)) card.releasePointerCapture(deckPointerId);
        deckPointerId = null;
        deckDragDistance = 0;
        card.classList.remove('is-dragging');

        if (rotates) {
            rotateGalleryDeck();
        } else {
            heroJourney.style.setProperty('--deck-drag-y', '0px');
        }
    }

    function endDeckDrag(event) {
        if (event.pointerId !== deckPointerId) return;
        const rotates = event.type === 'pointerup' && Math.abs(deckDragDistance) > DECK_DRAG_THRESHOLD;
        finishDeckDrag(event.currentTarget, rotates);
    }

    galleryDeckCards.forEach(card => {
        card.addEventListener('pointerdown', beginDeckDrag);
        card.addEventListener('pointermove', moveDeckDrag);
        card.addEventListener('pointerup', endDeckDrag);
        card.addEventListener('pointercancel', endDeckDrag);

        // Ohne Maus bleibt der Stapel sonst unbedienbar.
        card.addEventListener('keydown', event => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            if (!card.classList.contains('is-active')) return;
            event.preventDefault();
            rotateGalleryDeck();
        });
    });

    // Sicherheitsnetz: geht das Loslassen ausserhalb der Karte verloren, bliebe der
    // Stapel sonst dauerhaft im Zieh-Zustand. Die Karte selbst behandelt den Regelfall
    // zuerst und setzt deckPointerId zurueck, deshalb greift das hier nur im Ausnahmefall.
    window.addEventListener('pointerup', event => {
        if (deckPointerId === null || event.pointerId !== deckPointerId) return;
        finishDeckDrag(galleryDeckCards[activeGalleryCard], Math.abs(deckDragDistance) > DECK_DRAG_THRESHOLD);
    });

    /* ----------------------------------------------------------------
       Context-aware Hover Cursor
    ---------------------------------------------------------------- */
    let cursorTargetX = -200;
    let cursorTargetY = -200;
    let cursorCurrentX = -200;
    let cursorCurrentY = -200;
    let cursorFrame = null;
    const actionCursorLabel = actionCursor?.querySelector('span');

    function renderActionCursor() {
        cursorCurrentX += (cursorTargetX - cursorCurrentX) * 0.24;
        cursorCurrentY += (cursorTargetY - cursorCurrentY) * 0.24;
        actionCursor.style.transform = `translate3d(${cursorCurrentX - 39}px, ${cursorCurrentY - 39}px, 0)`;

        if (Math.abs(cursorTargetX - cursorCurrentX) > 0.1 || Math.abs(cursorTargetY - cursorCurrentY) > 0.1) {
            cursorFrame = window.requestAnimationFrame(renderActionCursor);
        } else {
            cursorFrame = null;
        }
    }

    function moveActionCursor(event) {
        cursorTargetX = event.clientX;
        cursorTargetY = event.clientY;
        if (!cursorFrame) cursorFrame = window.requestAnimationFrame(renderActionCursor);
    }

    function showActionCursor(event, onLightSurface, label) {
        if (!actionCursor || event.pointerType === 'touch') return;
        cursorCurrentX = event.clientX;
        cursorCurrentY = event.clientY;
        moveActionCursor(event);
        if (actionCursorLabel) actionCursorLabel.textContent = label;
        actionCursor.classList.toggle('is-on-light', onLightSurface);
        actionCursor.classList.add('is-visible');
    }

    function hideActionCursor() {
        actionCursor?.classList.remove('is-visible');
    }

    function bindActionCursor(element, onLightSurface, label) {
        if (!element || !actionCursor) return;
        element.addEventListener('pointerenter', event => showActionCursor(event, onLightSurface, label));
        element.addEventListener('pointermove', moveActionCursor);
        element.addEventListener('pointerleave', hideActionCursor);
        element.addEventListener('click', hideActionCursor);
    }

    galleryDeckCards.forEach(card => bindActionCursor(card, false, 'Ziehen'));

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
       Team: Person waehlen, Buehne fuer den Resttext umdrehen
    ---------------------------------------------------------------- */
    const teamSection = document.querySelector('.team-section');

    if (teamSection) {
        const people = teamSection.querySelectorAll('.team-person');
        const figures = teamSection.querySelectorAll('.team-stage-figure');
        const quotes = teamSection.querySelectorAll('.team-quote');
        const stage = teamSection.querySelector('.team-stage');
        const stageBack = teamSection.querySelector('.team-stage-back');
        const moreButton = teamSection.querySelector('.team-bio-more');
        const photoCaption = teamSection.querySelector('.team-photo-caption');

        function flipStage(open) {
            if (!stage) return;
            stage.classList.toggle('is-flipped', open);
            stage.style.height = '';

            if (stageBack) {
                stageBack.setAttribute('aria-hidden', String(!open));
            }

            if (moreButton) {
                moreButton.setAttribute('aria-expanded', String(open));
                moreButton.textContent = open ? 'Weniger anzeigen' : 'Weiterlesen';
            }
        }

        function activateTeamPerson(key) {
            flipStage(false);

            people.forEach(person => {
                const isActive = person.dataset.teamPerson === key;
                person.classList.toggle('is-active', isActive);
                const toggle = person.querySelector('.team-person-toggle');
                toggle.setAttribute('aria-pressed', String(isActive));
                if (toggle.dataset.teamTarget === 'vanessa') {
                    toggle.setAttribute('aria-expanded', String(isActive));
                    person.querySelector('.team-bio')
                          ?.setAttribute('aria-hidden', String(!isActive));
                }
            });

            figures.forEach(figure => {
                const isActive = key === null
                    ? figure.dataset.teamFigure === 'team'
                    : figure.dataset.teamFigure === key;
                figure.classList.toggle('is-active', isActive);
                figure.setAttribute('aria-hidden', String(!isActive));
            });

            quotes.forEach(quote => {
                const isActive = key !== null && quote.dataset.teamQuote === key;
                quote.classList.toggle('is-active', isActive);
                quote.setAttribute('aria-hidden', String(!isActive));
            });

            if (photoCaption) {
                const captions = {
                    team: 'Vanessa & Sebastian · Foto: Glorious Pictures',
                    vanessa: 'Vanessa · Foto: Glorious Pictures',
                    sebastian: 'Sebastian · Foto: Glorious Pictures'
                };
                photoCaption.textContent = captions[key ?? 'team'];
            }
        }

        teamSection.querySelectorAll('.team-person-toggle').forEach(toggle => {
            toggle.addEventListener('click', () => {
                const person = toggle.closest('.team-person');
                const isActive = person?.classList.contains('is-active');
                activateTeamPerson(isActive ? null : toggle.dataset.teamTarget);
            });
        });

        if (stageBack) {
            stageBack.setAttribute('aria-hidden', 'true');
        }

        if (moreButton) {
            moreButton.addEventListener('click', () => {
                const open = !stage.classList.contains('is-flipped');
                flipStage(open);

                if (open && stageBack && stageBack.firstElementChild) {
                    stageBack.firstElementChild.focus({ preventScroll: true });
                } else if (!open && moreButton) {
                    moreButton.focus({ preventScroll: true });
                }
            });
        }
    }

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
