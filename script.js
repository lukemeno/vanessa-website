/* Alte Hettner Fabrik – gemeinsames Skript der Design-Varianten.
   Jeder Block prüft, ob sein Element existiert; so läuft dieselbe Datei
   auf allen drei Varianten. Ohne JS bleibt alles sichtbar und bedienbar. */
document.documentElement.classList.add('js');

const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {

    /* Kopfzeile bekommt Grund, sobald die Seite läuft */
    const kopf = document.getElementById('kopf');
    if (kopf) {
        const setze = () => kopf.classList.toggle('ist-gescrollt', window.scrollY > 24);
        setze();
        window.addEventListener('scroll', setze, { passive: true });
    }

    /* Mobiles Menü */
    const menueKnopf = document.querySelector('.kopf-menue');
    const menue = document.getElementById('menue');
    if (menueKnopf && menue) {
        const schalte = (auf) => {
            menue.hidden = !auf;
            menueKnopf.setAttribute('aria-expanded', String(auf));
            menueKnopf.setAttribute('aria-label', auf ? 'Menü schließen' : 'Menü öffnen');
            document.body.style.overflow = auf ? 'hidden' : '';
        };
        menueKnopf.addEventListener('click', () => schalte(menue.hidden));
        menue.addEventListener('click', (e) => { if (e.target.closest('a')) schalte(false); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menue.hidden) { schalte(false); menueKnopf.focus(); } });
    }

    /* Auftritt beim Scrollen */
    const zeigen = document.querySelectorAll('.zeigen');
    if (zeigen.length && 'IntersectionObserver' in window && !ruhig) {
        const io = new IntersectionObserver((eintraege) => {
            eintraege.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('ist-da'); io.unobserve(e.target); } });
        }, { rootMargin: '0px 0px -8% 0px' });
        zeigen.forEach((el) => io.observe(el));
    } else {
        zeigen.forEach((el) => el.classList.add('ist-da'));
    }

    /* Geschichte: die große Jahreszahl am Rand folgt der Station in Lesehöhe */
    const jahrAnzeige = document.querySelector('[data-jahr-anzeige]');
    const stationen = document.querySelectorAll('.station[data-jahr]');
    if (jahrAnzeige && stationen.length && 'IntersectionObserver' in window) {
        let aktuell = jahrAnzeige.textContent;
        const io = new IntersectionObserver((eintraege) => {
            eintraege.forEach((e) => {
                if (!e.isIntersecting) return;
                const jahr = e.target.dataset.jahr;
                if (jahr === aktuell) return;
                aktuell = jahr;
                stationen.forEach((s) => s.classList.toggle('ist-aktiv', s === e.target));
                if (ruhig) { jahrAnzeige.textContent = jahr; return; }
                jahrAnzeige.classList.add('ist-wechsel');
                setTimeout(() => { jahrAnzeige.textContent = jahr; jahrAnzeige.classList.remove('ist-wechsel'); }, 260);
            });
        }, { rootMargin: '-40% 0px -50% 0px' });
        stationen.forEach((s) => io.observe(s));
    }

    /* Leistungen: Bild wechselt mit dem Eintrag, auf den man zeigt oder der in Lesehöhe steht */
    const leistungen = document.querySelectorAll('.leistung[data-bild]');
    const leistungsBilder = document.querySelectorAll('.leistungen-bild img[data-bild]');
    if (leistungen.length && leistungsBilder.length) {
        const aktiviere = (nr) => {
            leistungen.forEach((l) => l.classList.toggle('ist-aktiv', l.dataset.bild === nr));
            leistungsBilder.forEach((b) => b.classList.toggle('ist-aktiv', b.dataset.bild === nr));
        };
        leistungen.forEach((l) => {
            l.addEventListener('mouseenter', () => aktiviere(l.dataset.bild));
            l.addEventListener('focus', () => aktiviere(l.dataset.bild));
        });
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((eintraege) => {
                eintraege.forEach((e) => { if (e.isIntersecting) aktiviere(e.target.dataset.bild); });
            }, { rootMargin: '-45% 0px -45% 0px' });
            leistungen.forEach((l) => io.observe(l));
        }
    }

    /* Szenen, die am Scrollfortschritt hängen (Variante B/C):
       jedes [data-szene] bekommt --p von 0 bis 1, während es durch den Viewport läuft. */
    const szenen = document.querySelectorAll('[data-szene]');
    if (szenen.length) {
        let geplant = false;
        const rechne = () => {
            geplant = false;
            const vh = window.innerHeight;
            szenen.forEach((s) => {
                const r = s.getBoundingClientRect();
                const strecke = Math.max(1, r.height - vh);
                const p = Math.min(1, Math.max(0, -r.top / strecke));
                s.style.setProperty('--p', p.toFixed(4));
                s.classList.toggle('ist-ende', p > 0.8);
            });
        };
        const plane = () => { if (!geplant) { geplant = true; requestAnimationFrame(rechne); } };
        rechne();
        if (!ruhig) {
            window.addEventListener('scroll', plane, { passive: true });
            window.addEventListener('resize', plane);
        }
    }

    /* Tag-und-Nacht-Übergang (Variante C): Seitengrund folgt dem Fortschritt durch [data-daemmerung] */
    const daemmerung = document.querySelector('[data-daemmerung]');
    if (daemmerung) {
        let geplant = false;
        const rechne = () => {
            geplant = false;
            const r = daemmerung.getBoundingClientRect();
            const vh = window.innerHeight;
            const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / (r.height)));
            document.documentElement.style.setProperty('--tag', p.toFixed(4));
            document.documentElement.classList.toggle('ist-tag', p > 0.55);
        };
        const plane = () => { if (!geplant) { geplant = true; requestAnimationFrame(rechne); } };
        rechne();
        window.addEventListener('scroll', plane, { passive: true });
        window.addEventListener('resize', plane);
    }

    /* Anfrageformular – Versand per fetch an contact.php, Rückmeldung inline */
    const form = document.getElementById('contactForm');
    if (form) {
        const knopf = form.querySelector('button[type="submit"]');
        const knopfText = knopf ? knopf.textContent : '';
        const status = document.getElementById('contactFormStatus');
        const zeige = (text, fehler) => {
            if (!status) { window.alert(text); return; }
            status.classList.toggle('is-error', Boolean(fehler));
            status.hidden = false;           // erst sichtbar, dann Text – sonst sagt die Live-Region nichts an
            status.textContent = text;
        };
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (status) status.hidden = true;
            if (knopf) { knopf.disabled = true; knopf.textContent = 'Wird gesendet …'; }
            try {
                const antwort = await fetch(form.getAttribute('action') || 'contact.php', {
                    method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form)
                });
                let daten = null;
                try { daten = await antwort.json(); } catch (_) { daten = null; }
                if (!antwort.ok || !daten || daten.success !== true) throw new Error('Versand fehlgeschlagen');
                zeige('Vielen Dank für Eure Nachricht! Ich melde mich schnellstmöglich bei Euch.', false);
                form.reset();
            } catch (_) {
                zeige('Beim Senden ist ein Fehler aufgetreten. Bitte versucht es erneut oder schreibt direkt an vanessa@events-altehettnerfabrik.de.', true);
            } finally {
                if (knopf) { knopf.disabled = false; knopf.textContent = knopfText; }
            }
        });
    }
});
