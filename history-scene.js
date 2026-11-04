/* ------------------------------------------------------------------
   Geschichte — Serpentinen-Pfad und Materialtextur

   Zwei voneinander unabhaengige Teile. Faellt einer aus, bleibt die
   Section vollstaendig benutzbar:

   1. Pfad: misst die tatsaechlichen Knotenpositionen und baut daraus
      die SVG-Kurve. Dadurch stimmt die Linie auch dann, wenn Texte
      unterschiedlich lang umbrechen oder das Layout umbricht.
   2. Textur: rendert eine langsam driftende Metallpatina in WebGL.
      Rein prozedural, also ohne Bild-Asset und ohne Bibliothek.
   ------------------------------------------------------------------ */
(function () {
    'use strict';

    var section = document.querySelector('.history-path');
    if (!section) return;

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    var clamp = function (v, min, max) { return Math.min(Math.max(v, min), max); };

    /* --------------------------------------------------------------
       1. Serpentinen-Pfad
       -------------------------------------------------------------- */
    (function initPath() {
        var track = section.querySelector('.history-path-track');
        var svg = section.querySelector('.history-path-line');
        var basePath = section.querySelector('.history-path-line-base');
        var drawPath = section.querySelector('.history-path-line-draw');
        var stations = Array.prototype.slice.call(
            section.querySelectorAll('.history-station')
        );
        if (!track || !svg || !stations.length) return;

        var ratios = [];
        var frameQueued = false;

        function measure() {
            var trackRect = track.getBoundingClientRect();
            if (!trackRect.height) return;

            var points = stations.map(function (station) {
                var node = station.querySelector('.history-station-node');
                var r = node.getBoundingClientRect();
                return {
                    x: r.left - trackRect.left + r.width / 2,
                    y: r.top - trackRect.top + r.height / 2
                };
            });

            var d = 'M ' + points[0].x + ' ' + points[0].y;
            for (var i = 1; i < points.length; i++) {
                var a = points[i - 1];
                var b = points[i];
                if (Math.abs(a.x - b.x) < 1) {
                    d += ' L ' + b.x + ' ' + b.y;
                    continue;
                }
                // Der seitliche Schwung kommt erst unterhalb des nächsten Textblocks.
                var turn = 6;
                d += ' C ' + a.x + ' ' + (b.y - turn) +
                     ', ' + b.x + ' ' + (b.y - turn) +
                     ', ' + b.x + ' ' + b.y;

            }

            svg.setAttribute('viewBox', '0 0 ' + trackRect.width + ' ' + trackRect.height);
            basePath.setAttribute('d', d);
            drawPath.setAttribute('d', d);

            ratios = points.map(function (p) { return p.y / trackRect.height; });
        }

        function update() {
            frameQueued = false;
            if (!ratios.length) return;

            var rect = track.getBoundingClientRect();
            var vh = window.innerHeight;

            // 0 sobald der Track von unten hereinkommt, 1 wenn er oben
            // wieder herauslaeuft.
            var progress = clamp(
                (vh * 0.78 - rect.top) / (rect.height + vh * 0.28),
                0, 1
            );

            drawPath.style.setProperty('--draw-offset', String(1 - progress));

            for (var i = 0; i < stations.length; i++) {
                stations[i].classList.toggle('is-lit', progress >= ratios[i] - 0.03);
            }
        }

        function onScroll() {
            if (frameQueued) return;
            frameQueued = true;
            window.requestAnimationFrame(update);
        }

        function onResize() {
            measure();
            update();
        }

        if (reduced.matches) {
            // Ohne Bewegung: Pfad vollstaendig zeichnen, alles aktiv.
            measure();
            stations.forEach(function (s) { s.classList.add('is-lit'); });
            drawPath.style.setProperty('--draw-offset', '0');
        } else {
            measure();
            update();
            window.addEventListener('scroll', onScroll, { passive: true });
        }

        window.addEventListener('resize', onResize);
        // Nach dem Laden der Schriften koennen sich Umbrueche und damit
        // die Knotenpositionen noch verschieben.
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(onResize);
        }
        window.addEventListener('load', onResize);
    }());

    /* --------------------------------------------------------------
       2. Materialtextur (WebGL)
       -------------------------------------------------------------- */
    function initSurface() {
        var canvas = section.querySelector('.history-path-surface');
        if (!canvas || reduced.matches) return;

        var gl = canvas.getContext('webgl', {
            alpha: false, antialias: false, depth: false, stencil: false,
            powerPreference: 'low-power'
        }) || canvas.getContext('experimental-webgl');
        if (!gl) return; // CSS-Verlauf traegt die Section allein

        var VERT = [
            'attribute vec2 a_pos;',
            'void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }'
        ].join('\n');

        var FRAG = [
            'precision mediump float;',
            'uniform vec2 u_res;',
            'uniform float u_time;',

            'float hash(vec2 p) {',
            '  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);',
            '}',

            'float noise(vec2 p) {',
            '  vec2 i = floor(p), f = fract(p);',
            '  vec2 u = f * f * (3.0 - 2.0 * f);',
            '  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),',
            '             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);',
            '}',

            'float fbm(vec2 p) {',
            '  float v = 0.0, a = 0.5;',
            '  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }',
            '  return v;',
            '}',

            'void main() {',
            '  vec2 uv = gl_FragCoord.xy / u_res;',
            '  vec2 p = vec2(uv.x * (u_res.x / u_res.y), uv.y);',
            '  float t = u_time * 0.011;',
            // stark in y gestreckte Struktur: liest sich wie gewalztes,
            // patiniertes Blech statt wie generisches Wolkenrauschen
            '  vec2 q = vec2(p.x * 1.3, p.y * 4.6 + t);',
            '  float n = fbm(q * 2.1 + fbm(q * 1.05) * 0.85);',
            '  float grain = fbm(p * 58.0) * 0.055;',

            '  vec3 deep = vec3(0.052, 0.060, 0.041);',
            '  vec3 mid  = vec3(0.122, 0.142, 0.088);',
            '  vec3 warm = vec3(0.230, 0.180, 0.078);',

            '  vec3 col = mix(deep, mid, smoothstep(0.34, 0.72, n));',
            '  col = mix(col, warm, smoothstep(0.68, 0.96, n) * 0.5);',
            '  col += grain;',
            '  gl_FragColor = vec4(col, 1.0);',
            '}'
        ].join('\n');

        function compile(type, src) {
            var sh = gl.createShader(type);
            gl.shaderSource(sh, src);
            gl.compileShader(sh);
            if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
                gl.deleteShader(sh);
                return null;
            }
            return sh;
        }

        var vs = compile(gl.VERTEX_SHADER, VERT);
        var fs = compile(gl.FRAGMENT_SHADER, FRAG);
        if (!vs || !fs) return;

        var prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
        gl.useProgram(prog);

        var buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        var aPos = gl.getAttribLocation(prog, 'a_pos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

        var uRes = gl.getUniformLocation(prog, 'u_res');
        var uTime = gl.getUniformLocation(prog, 'u_time');

        // Bewusst unter Geraeteaufloesung gerendert: die Textur ist
        // weich, der Unterschied nicht sichtbar, die Fuellrate aber
        // deutlich geringer.
        var SCALE = 0.55;

        function resize() {
            var w = Math.max(1, Math.round(section.clientWidth * SCALE));
            var h = Math.max(1, Math.round(section.clientHeight * SCALE));
            if (canvas.width === w && canvas.height === h) return;
            canvas.width = w;
            canvas.height = h;
            gl.viewport(0, 0, w, h);
        }

        var running = false;
        var inView = false;
        var rafId = 0;
        // Verstrichene Animationszeit wird ueber Pausen hinweg
        // aufsummiert, damit die Textur beim Fortsetzen nicht springt.
        var elapsed = 0;
        var lastNow = 0;

        function frame(now) {
            if (!running) return;
            elapsed += (now - lastNow) / 1000;
            lastNow = now;
            resize();
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, elapsed);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            rafId = window.requestAnimationFrame(frame);
        }

        function play() {
            if (running || !inView || document.hidden) return;
            running = true;
            canvas.classList.add('is-live');
            lastNow = window.performance.now();
            rafId = window.requestAnimationFrame(frame);
        }

        function pause() {
            if (!running) return;
            running = false;
            window.cancelAnimationFrame(rafId);
        }

        // Nur rendern, solange die Section im Blick und der Tab aktiv ist.
        var io = new IntersectionObserver(function (entries) {
            inView = entries[0].isIntersecting;
            if (inView) play(); else pause();
        }, { rootMargin: '120px 0px' });

        io.observe(section);

        document.addEventListener('visibilitychange', function () {
            if (document.hidden) pause(); else play();
        });

        window.addEventListener('resize', resize);
        resize();
    }

    // Shader-Kompilierung erst nahe am Abschnitt, damit sie den Seitenstart nicht blockiert.
    if ('IntersectionObserver' in window && !reduced.matches) {
        var surfaceObserver = new IntersectionObserver(function (entries) {
            if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
            surfaceObserver.disconnect();
            initSurface();
        }, { rootMargin: '120px 0px' });
        surfaceObserver.observe(section);
    }
}());
