(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  var logo = document.querySelector('.hero-logo'); // portada: el logo del menú aparece cuando este ya pasó por debajo
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (logo) header.classList.toggle('con-logo', logo.getBoundingClientRect().bottom < header.offsetHeight);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
  function menu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  toggle.addEventListener('click', function () { menu(!nav.classList.contains('is-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  var wa = document.querySelector('.wa-float');
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { menu(false); if (wa) wa.open = false; } });
  document.addEventListener('click', function (e) { if (wa && !wa.contains(e.target)) wa.open = false; });
  if (!reduce) {
    document.querySelectorAll('.stream ul').forEach(function (ul) {
      var copia = ul.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      ul.parentNode.appendChild(copia);
    });
  }
  var items = document.querySelectorAll('.reveal:not(.motor)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }
  var queHacemos = document.getElementById('que-hacemos'), porMenu = false;
  if (queHacemos) {
    var centrar = function (modo) {
      porMenu = true;
      var caja = queHacemos.getBoundingClientRect(), tope = header.offsetHeight;
      window.scrollTo({ top: window.scrollY + caja.top - tope - Math.max(-30, (window.innerHeight - tope - caja.height) / 2), behavior: modo });
    };
    nav.addEventListener('click', function (e) {
      if (!e.target.closest('a[href$="#que-hacemos"]') || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      history.pushState(null, '', '#que-hacemos');
      queHacemos.tabIndex = -1;
      queHacemos.focus({ preventScroll: true });
      centrar(reduce ? 'instant' : 'smooth');
    });
    if (location.hash === '#que-hacemos') {
      porMenu = true;
      window.addEventListener('load', function () { document.fonts.ready.then(function () { centrar('instant'); }); });
    }
  }
  var flow = document.querySelector('.flow');
  if (flow) {
    var arte = flow.querySelector('.flow-art'), angosta = window.matchMedia('(max-width: 860px)');
    var ANCHA = { caja: '0 0 1100 310', ruido: [15, 390, 12, 298], sueltos: 120, r: 4.4, paso: 8, fin: [917, 155, 64], grupos: [
      ['Temas', '#E40B7C', 34, 528, 62, [-32, 14, -24]],
      ['Emociones', '#7B83EB', 26, 652, 146, [-24, 24, 0]],
      ['Actores', '#283E8B', 20, 528, 246, [-6, 26, 26]],
      ['Bots', '#2FB457', 16, 440, 152, null, [100, 0]]] };
    var ALTA = { caja: '0 0 150 570', ruido: [6, 144, 6, 180], sueltos: 62, r: 2.9, paso: 5.2, fin: [75, 475, 44], grupos: [
      ['Temas', '#E40B7C', 34, 94, 238, [-24, 2, 0]],
      ['Emociones', '#7B83EB', 26, 117, 346, [-16, 16, 17]],
      ['Actores', '#283E8B', 20, 32, 340, [-14, 14, -17]],
      ['Bots', '#2FB457', 16, 27, 232, null, [10, 42]]] };
    var dibujarFlujo = function () {
      var m = angosta.matches ? ALTA : ANCHA, alta = m === ALTA, semilla = 11, hilos = '', savia = '', tanda = 0, tintas = '', puntosSvg = '', rotulos = '';
      var azar = function () { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; };
      var lugar = function () {
        var a = Math.pow(azar(), 1.5), b = azar(), z = m.ruido;
        return alta ? [z[0] + b * (z[1] - z[0]), z[2] + a * (z[3] - z[2])] : [z[0] + a * (z[1] - z[0]), z[2] + b * (z[3] - z[2])];
      };
      var circulo = function (x, y, r, resto) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" ' + resto + '/>'; };
      var colores = ['#AAB0C0', '#AAB0C0', '#AAB0C0', '#AAB0C0', '#AAB0C0', '#7B83EB', '#283E8B', '#E40B7C'];
      var virus = function (g) {
        var x = g[3], y = g[4], e = m.paso / 8, dentro = '';
        for (var k = 0; k < g[2]; k++) {
          var corona = k > 6, a = corona ? (k - 7) * 40 : k * 60, lejos = (corona ? 26 : k ? 10.5 : 0) * e, cos = Math.cos(a * Math.PI / 180), sen = Math.sin(a * Math.PI / 180);
          var px = x + lejos * cos, py = y + lejos * sen, de = lugar();
          if (corona) dentro += '<path class="pua" d="M' + (x + 15.5 * e * cos).toFixed(1) + ' ' + (y + 15.5 * e * sen).toFixed(1) + 'L' + (x + 21 * e * cos).toFixed(1) + ' ' + (y + 21 * e * sen).toFixed(1) + '"/>';
          dentro += '<g class="pt" fill="' + g[1] + '" style="--dx:' + (de[0] - px - g[6][0]).toFixed(1) + 'px;--dy:' + (de[1] - py - g[6][1]).toFixed(1) + 'px;--d:' + (azar() * .5).toFixed(2) + 's">' + circulo(px, py, m.r * .7, 'class="hueco"') + circulo(px, py, m.r * .85, 'class="bot"') + '</g>';
        }
        var ty = y + (alta ? -26 * e - 8 : 26 * e + 22), medio = alta ? 15 : 20;
        dentro += '<text class="rotulo" x="' + x + '" y="' + ty.toFixed(1) + '">' + g[0] + '</text><path class="tacha" pathLength="1" d="M' + (x - medio) + ' ' + (ty - (alta ? 4 : 5)).toFixed(1) + 'h' + 2 * medio + '"/>'
          + '<path class="tacha" pathLength="1" d="M' + (x - 24 * e).toFixed(1) + ' ' + (y + 24 * e).toFixed(1) + 'L' + (x + 24 * e).toFixed(1) + ' ' + (y - 24 * e).toFixed(1) + '"/>';
        rotulos += '<g class="bots" style="--dx:' + g[6][0] + 'px;--dy:' + g[6][1] + 'px">' + dentro + '</g>';
      };
      var puestos = [];
      for (var i = 0; i < m.sueltos * 12 && puestos.length < m.sueltos; i++) {
        var p = lugar(), r = m.r * (.55 + azar() * .75);
        if (puestos.every(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) > q[2] + r + m.r * .5; })) {
          puestos.push([p[0], p[1], r]);
          puntosSvg += circulo(p[0], p[1], r, 'fill="' + colores[Math.floor(azar() * colores.length)] + '"');
        }
      }
      m.grupos.forEach(function (g) {
        if (g[6]) { virus(g); return; }
        var x = g[3], y = g[4], radio = m.paso * Math.sqrt(g[2]), bolitas = [];
        for (var k = 0; k < g[2]; k++) {
          var giro = k * 2.39996, lejos = m.paso * Math.sqrt(k + .5), px = x + lejos * Math.cos(giro), py = y + lejos * Math.sin(giro), de = lugar();
          bolitas.push([px, py]);
          puntosSvg += circulo(px, py, m.r * .8, 'class="pt" fill="' + g[1] + '" style="--dx:' + (de[0] - px).toFixed(1) + 'px;--dy:' + (de[1] - py).toFixed(1) + 'px;--d:' + (azar() * .5).toFixed(2) + 's"');
        }
        rotulos += '<text class="rotulo" x="' + x + '" y="' + (alta ? y - radio - 5 : y + radio + 19).toFixed(1) + '">' + g[0] + '</text>';
        var fx = m.fin[0], fy = m.fin[1], fr = m.fin[2], tinta = 'tinta-' + g[0].toLowerCase();
        tintas += '<linearGradient id="' + tinta + '" gradientUnits="userSpaceOnUse" x1="' + (alta ? 0 : x) + '" y1="' + (alta ? y : 0) + '" x2="' + (alta ? 0 : fx - fr) + '" y2="' + (alta ? fy - fr : 0) + '"><stop offset=".15" stop-color="' + g[1] + '"/><stop offset="1" stop-color="#E40B7C"/></linearGradient>';
        var largo = alta ? 1 : 0, ancho = alta ? 0 : 1, centro = [x, y], salidas = [];
        var libres = bolitas.filter(function (q) {
          return q[largo] > centro[largo] + radio * .3 && bolitas.every(function (o) { return o[largo] <= q[largo] || Math.abs(o[ancho] - q[ancho]) > m.r * .8 + (alta ? 1 : 2); });
        });
        for (var n = 0; n < 5; n++) {
          var franja = centro[ancho] + g[5][0] + (g[5][1] - g[5][0]) * n / 4, mejor = null, nota = -1e9;
          libres.forEach(function (q) {
            var puntaje = q[largo] - 2 * Math.abs(q[ancho] - franja);
            if (salidas.indexOf(q) < 0 && Math.abs(q[ancho] - franja) < m.paso * 1.2 && puntaje > nota) { nota = puntaje; mejor = q; }
          });
          if (mejor) salidas.push(mejor);
        }
        salidas.sort(function (a, b) { return a[ancho] - b[ancho]; }).forEach(function (q, n) {
          var l = q[largo] + m.r * .8 + (alta ? 2.5 : 4), a = q[ancho], fin = m.fin[ancho] + g[5][2] + (n - (salidas.length - 1) / 2) * (alta ? 2.2 : 4);
          var llega = m.fin[largo] - fr + (alta ? 6 : 10), tiro = (llega - l) * (alta ? .45 : .5);
          var c = [[l, a], [l + tiro, a], [llega - tiro, fin], [llega, fin]];
          if (alta && g[0] === 'Temas') c = [[l, a], [l + 22, a], [l + 18, fin], [312, fin], [350, fin], [390, fin], [llega, fin]]; // pasa entre los dos grupos de abajo
          c = c.map(function (v) { return (alta ? [v[1], v[0]] : v).map(function (w) { return w.toFixed(1); }).join(' '); });
          var trazo = 'pathLength="1" stroke="url(#' + tinta + ')" d="M' + c[0] + 'C' + c.slice(1).join(' ') + '"/>';
          hilos += '<path class="hilo" ' + trazo;
          savia += '<path class="savia" style="--d:' + (tanda * 2 + (n * 2 % 5) * .14).toFixed(2) + 's" ' + trazo;
        });
        tanda++;
      });
      arte.setAttribute('viewBox', m.caja);
      arte.innerHTML = '<defs>' + tintas + '</defs>' + hilos + savia + puntosSvg + rotulos + '<g class="fin"><circle cx="' + m.fin[0] + '" cy="' + m.fin[1] + '" r="' + m.fin[2] + '"/><text x="' + m.fin[0] + '" y="' + (m.fin[1] + (alta ? 7 : 9)) + '">Valor</text></g>';
    };
    dibujarFlujo();
    angosta.addEventListener('change', dibujarFlujo);
    new IntersectionObserver(function (e) { flow.classList.toggle('fuera', !e[e.length - 1].isIntersecting); }).observe(arte);
    var botones = document.querySelectorAll('.hero .actions .btn');
    var arrancar = function () {
      var tope = header.offsetHeight, caja = arte.getBoundingClientRect();
      var seFueron = Array.prototype.every.call(botones, function (s) { return s.getBoundingClientRect().bottom <= tope; });
      if (!(seFueron || porMenu) || caja.top + caja.height * .4 > window.innerHeight || caja.bottom < tope) return;
      flow.classList.add('listo');
      window.removeEventListener('scroll', arrancar);
    };
    if (reduce) flow.classList.add('listo');
    else { window.addEventListener('scroll', arrancar, { passive: true }); arrancar(); }
  }
  var motor = document.querySelector('.motor');
  if (motor) {
    var arrancarMotor = function () {
      var palabra = Array.prototype.find.call(document.querySelectorAll('.flow-art .rotulo'), function (t) { return t.textContent === 'Emociones'; });
      var tope = header.offsetHeight, caja = motor.getBoundingClientRect();
      if (palabra && palabra.getBoundingClientRect().bottom > tope) return;
      if (caja.top + caja.height * .65 > window.innerHeight || caja.bottom < tope) return;
      motor.classList.add('is-visible');
      window.removeEventListener('scroll', arrancarMotor);
    };
    if (reduce) motor.classList.add('is-visible');
    else { window.addEventListener('scroll', arrancarMotor, { passive: true }); arrancarMotor(); }
  }
  var quien = document.querySelector('.quien');
  if (quien) {
    var lienzo = quien.querySelector('.quien-art'), opciones = Array.prototype.slice.call(quien.querySelectorAll('.quien-lista li'));
    var ROSA = '#E40B7C', LAVANDA = '#7B83EB', AZUL = '#283E8B', GRIS = '#AAB0C0', VERDE = '#2FB457';
    var rotulo = function (x, y, texto, clase) { return '<g transform="translate(' + x + ' ' + y + ')"><g class="rot"><text class="' + (clase || '') + '" y="5">' + texto + '</text></g></g>'; };
    var anchoPastilla = function (texto) { return Math.max.apply(null, texto.split('|').map(function (l) { return l.length; })) * 7.6 + (texto.indexOf('|') < 0 ? 26 : 12); };
    var altoPastilla = function (texto) { return 12 + 18 * texto.split('|').length; };
    var pastilla = function (x, y, texto, clase) {
      var ancho = anchoPastilla(texto), alto = altoPastilla(texto), lineas = texto.split('|');
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="rot"><rect x="' + -ancho / 2 + '" y="' + -alto / 2 + '" width="' + ancho + '" height="' + alto + '" rx="15" fill="#fff"/>'
        + lineas.map(function (l, i) { return '<text class="' + (clase || 'clave') + '" y="' + (5 + 18 * (i - (lineas.length - 1) / 2)) + '">' + l + '</text>'; }).join('') + '</g></g>';
    };
    var campanas = function () {
      var p = [], frente = '', regiones = '';
      [{ n: 74, x: 126, y: 160, paso: 11.4, radio: 122, color: ROSA, fondo: '#FDE7F1', nombre: 'Tu campaña', clase: 'clave', dichos: [[92, 106, 'Empleo'], [126, 160, '“Me da confianza”', 'dicho'], [164, 214, 'Salud']] },
        { n: 44, x: 448, y: 146, paso: 11.4, radio: 106, color: AZUL, fondo: '#E4EAF8', nombre: 'Adversario', clase: 'rival', dichos: [[448, 100, 'Inseguridad', 'rival'], [448, 146, '“No le creo”', 'dicho'], [448, 192, '“Se viste mal”', 'dicho']] }].forEach(function (g, cual) {
        for (var k = 0, van = 0; van < g.n; k++) {
          var a = k * 2.39996, l = g.paso * Math.sqrt(k + .5), x = g.x + l * Math.cos(a), y = g.y + l * Math.sin(a);
          if (l > g.radio - 9) break;
          if (g.dichos.some(function (d) { return Math.abs(x - d[0]) < anchoPastilla(d[2]) / 2 + 14 && Math.abs(y - d[1]) < 23.5; })) continue;
          p.push([x, y, g.color, cual]); van++;
        }
        regiones += '<circle cx="' + g.x + '" cy="' + g.y + '" r="' + g.radio + '" fill="' + g.fondo + '" stroke="#F7F8FB" stroke-width="7"/>';
        frente += rotulo(g.x, 22, g.nombre, 'titulo ' + g.clase) + g.dichos.map(function (d) { return pastilla(d[0], d[1], d[2], d[3]); }).join('');
      });
      var globo = function (color, dentro) { return '<path d="M-8-9H8a4 4 0 0 1 4 4V2a4 4 0 0 1-4 4H-1l-5 5V6h-2a4 4 0 0 1-4-4V-5a4 4 0 0 1 4-4z" fill="' + color + '"/>' + dentro; };
      var habla = '<path d="M-4.8-1.5h0M0-1.5h0M4.8-1.5h0" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>', grita = '<path d="M0-6v5M0 2.4v0" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>';
      var carriles = '', globos = '';
      [[92, 70, 1], [128, 118, -1], [164, 166, 1], [200, 214, -1]].forEach(function (c, i) {
        var ida = c[2] > 0, medio = 'Q292 ' + c[1] + ' ', ruta = ida ? 'M200 ' + c[0] + medio + '388 ' + c[0] : 'M388 ' + c[0] + medio + '200 ' + c[0];
        carriles += '<path d="' + ruta + '" fill="none" stroke="#DDE2EE" stroke-width="2" stroke-dasharray="1 7" stroke-linecap="round"/>';
        for (var k = 0; k < 2; k++) globos += '<g class="viajero globo" style="--donde:' + ((k / 2 + i * .13) % 1).toFixed(2) + ';offset-path:path(\'' + ruta + '\')">' + globo(ida ? ROSA : AZUL, (i + k) % 2 ? grita : habla) + '</g>';
      });
      var dichos = [[368, 313, '¡Qué charlatán!', 'bots'], [368, 357, '¡Es un corrupto!', 'bots']], telefonos = '', cables = '', envios = '';
      for (var f = 0; f < 4; f++) for (var c = 0; c < 13; c++) {
        var x = 368 + (c - 6) * 21, y = 335 + (f - 1.5) * 22;
        telefonos += '<rect x="' + (x - 7.5) + '" y="' + (y - 9.5) + '" width="15" height="19" rx="3.5"/>';
        if (c < 2 || c > 10) p.push([x, y, VERDE, 2]);
      }
      var maligno = '<g class="bot-malo"><path d="M0-8V-11.5" stroke="#1B7F3B" stroke-width="1.8"/><path d="M0-12.2v0" stroke="#1B7F3B" stroke-width="4" stroke-linecap="round"/><path d="M-10.6-2v4M10.6-2v4" stroke="#1B7F3B" stroke-width="2.4" stroke-linecap="round"/><rect x="-9.5" y="-8" width="19" height="16" rx="4.5" fill="#1B7F3B"/>'
        + '<path d="M-6.8-4.6L-1.2-1.6-1.9 1Q-5.8 1.4-6.8-4.6zM6.8-4.6L1.2-1.6 1.9 1Q5.8 1.4 6.8-4.6z" fill="#fff"/><path d="M-4.6 5.2l1.8-1.9 1.9 1.9 1.8-1.9 1.9 1.9 1.8-1.9" fill="none" stroke="#fff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/></g>';
      [['M250 313H214Q200 313 200 299V236', 200, 313], ['M250 335H176Q162 335 162 321V250', 162, 335], ['M250 357H138Q124 357 124 343V256', 124, 357]].forEach(function (c) {
        cables += '<path d="' + c[0] + '" fill="none" stroke="#A9DDB9" stroke-width="3"/>';
        for (var k = 0, son = c[2] > 340 ? 3 : 2; k < son; k++) envios += '<g class="viajero envio" style="--donde:' + (k / son).toFixed(3) + ';offset-path:path(\'' + c[0] + '\')">' + maligno + '</g>';
      });
      var granja = '<rect x="225.5" y="285" width="285" height="100" rx="16" fill="#fff" stroke="#CDD3E3" stroke-width="5"/><g fill="#D3EDDB">' + telefonos + '</g>';
      frente += rotulo(368, 266, 'Bots', 'titulo bots') + dichos.map(function (d) { return pastilla(d[0], d[1], d[2], d[3]); }).join('');
      return { puntos: p, fondo: carriles + globos + cables + envios + regiones + granja, frente: frente };
    };
    var gobiernos = function () {
      var avenida = function (x) { return 206 + 11 * Math.sin(x / 82); };
      var lugares = [[108, 284, 41, 31], [452, 268, 31, 25]];
      var orilla = function (x0, x1, alto) {
        var s = [];
        for (var i = 0; i <= 14; i++) { var x = x0 + (x1 - x0) * (1 - Math.cos(i / 14 * Math.PI)) / 2; s.push([x, 206 + alto * Math.pow(Math.max(0, 1 - Math.pow(Math.abs((x - 283) / 249), 2.4)), 1 / 2.4)]); }
        return s;
      };
      var N = -178, SUR = 158;
      var barrios = [
        [orilla(34, 196, N).concat([[180, 206]]), -14, VERDE, '#D9F0E0'],
        [orilla(196, 350, N).concat([[368, 206], [180, 206]]), 3, AZUL, '#C6D2F2'],
        [orilla(350, 532, N).concat([[368, 206]]), 15, ROSA, '#FBD3E6'],
        [orilla(34, 204, SUR).concat([[180, 206]]), 13, GRIS, '#EBEEF5'],
        [orilla(204, 356, SUR).concat([[368, 206], [180, 206]]), -4, '#9B6BEB', '#EADFFC'],
        [orilla(356, 532, SUR).concat([[368, 206]]), -17, GRIS, '#EBEEF5']];
      var dichos = [[112, 106, 'Plaza nueva', 'obra'], [112, 150, '“Quedó linda”', 'dicho'], [274, 74, 'Seguridad', 'rival'], [274, 130, '“El barrio está|más tranquilo”', 'dicho'], [446, 100, 'Agua'], [446, 144, '“No hay agua”', 'dicho'], [276, 276, 'Transporte', 'violeta'], [276, 320, '“Nunca pasa”', 'dicho']];
      var p = [], fondo = '', PASO = 22, LADO = 17.5;
      barrios.forEach(function (b, i) {
        var borde = b[0], giro = b[1] * Math.PI / 180, cos = Math.cos(giro), sen = Math.sin(giro), manzanas = '';
        var trazo = 'M' + borde.map(function (q) { return q.join(' '); }).join('L') + 'Z';
        var xs = borde.map(function (q) { return q[0]; }), ys = borde.map(function (q) { return q[1]; });
        var cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
        for (var f = -9; f <= 9; f++) for (var c = -9; c <= 9; c++) {
          var x = cx + PASO * (c * cos - f * sen), y = cy + PASO * (c * sen + f * cos), dentro = false, cerca = 1e9;
          borde.forEach(function (q, k) {
            var s = borde[(k + 1) % borde.length], dx = s[0] - q[0], dy = s[1] - q[1];
            if ((q[1] > y) !== (s[1] > y) && x < dx * (y - q[1]) / dy + q[0]) dentro = !dentro;
            var l = Math.max(0, Math.min(1, ((x - q[0]) * dx + (y - q[1]) * dy) / (dx * dx + dy * dy)));
            cerca = Math.min(cerca, Math.hypot(x - q[0] - l * dx, y - q[1] - l * dy));
          });
          if (!dentro && cerca > PASO) continue;
          if (lugares.some(function (g) { return Math.abs(x - g[0]) < g[2] + 5 && Math.abs(y - g[1]) < g[3] + 5; })) continue;
          manzanas += '<rect x="' + (x - LADO / 2).toFixed(1) + '" y="' + (y - LADO / 2).toFixed(1) + '" width="' + LADO + '" height="' + LADO + '" rx="3" transform="rotate(' + b[1] + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>';
          var libre = dichos.every(function (d) { return Math.abs(x - d[0]) > anchoPastilla(d[2]) / 2 + 19 || Math.abs(y - d[1]) > altoPastilla(d[2]) * .64 + 6; });
          if (dentro && cerca > 11 && Math.abs(y - avenida(x)) > 27 && libre) p.push([x, y, b[2]]);
        }
        fondo += '<clipPath id="barrio-' + i + '"><path d="' + trazo + '"/></clipPath><path d="' + trazo + '" fill="#fff"/><g clip-path="url(#barrio-' + i + ')" fill="' + b[3] + '">' + manzanas + '</g><path d="' + trazo + '" fill="none" stroke="#F7F8FB" stroke-width="8" stroke-linejoin="round"/>';
      });
      var CALLE = '#CDD3E3', eje = '';
      for (var r = 26; r <= 540; r += 10) eje += (eje ? 'L' : 'M') + r + ' ' + avenida(r).toFixed(1);
      var via = function (d, ancho) { return '<path d="' + d + '" fill="none" stroke="#F7F8FB" stroke-width="' + (ancho + 7) + '" stroke-linejoin="round"/><path d="' + d + '" fill="none" stroke="' + CALLE + '" stroke-width="' + ancho + '" stroke-linejoin="round"/>'; };
      var raya = function (d, trazos) { return '<path d="' + d + '" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="' + trazos + '"/>'; };
      var arbol = function (x, y, radio) { return '<g transform="translate(' + x + ' ' + y.toFixed(1) + ')" fill="#7CC593"><path d="M0-' + radio + 'a' + radio + ' ' + radio + ' 0 1 1-.1 0z"/><path d="M-' + radio * .3 + '-' + radio * .5 + 'a' + radio * .45 + ' ' + radio * .45 + ' 0 1 1-.1 0z" fill="#A9DDB9"/></g>'; };
      var carril = function (lado) {
        var s = [];
        for (var x = 26; x <= 540; x += 4) s.push(x + ' ' + (avenida(x) + lado * Math.max(6.2, Math.sqrt(Math.max(0, 310 - (x - 367) * (x - 367))))).toFixed(1));
        return 'M' + (lado > 0 ? s : s.reverse()).join('L');
      };
      var ida = carril(1), vuelta = carril(-1);
      var auto = function (ruta, donde, color, largo) {
        var l = largo || 14, h = largo ? 8 : 7;
        return '<g class="auto" style="--donde:' + donde + ';offset-path:path(\'' + ruta + '\')"><rect x="' + -l / 2 + '" y="' + -h / 2 + '" width="' + l + '" height="' + h + '" rx="2.6" fill="' + color + '"/>'
          + (largo ? '<path d="M-9-1.6h4v3.2h-4zM-2-1.6h4v3.2h-4zM5-1.6h4v3.2h-4z" fill="#fff" fill-opacity=".85"/>' : '<rect x="-3" y="-2.2" width="6" height="4.4" rx="1.2" fill="' + (color === '#fff' ? CALLE : '#fff') + '" fill-opacity=".8"/>') + '</g>';
      };
      var oeste = 'M196 31L180 206L204 361', este = 'M350 30L368 206L356 363', contorno = 'M' + orilla(34, 532, N).concat(orilla(532, 34, SUR)).map(function (q) { return q.join(' '); }).join('L') + 'Z';
      fondo += '<g clip-path="url(#barrio-0)"><rect x="40" y="82" width="144" height="92" rx="16" fill="#B9E3C6"/><path d="M40 82L184 174M184 82L40 174" stroke="#E4F5E9" stroke-width="6"/></g>'
        + [[58, 128], [168, 128], [176, 92], [84, 86], [174, 166], [60, 168]].map(function (q) { return arbol(q[0], q[1], 6.5); }).join('');
      fondo += '<path d="' + contorno + '" fill="none" stroke="' + CALLE + '" stroke-width="7" stroke-linejoin="round"/>'
        + via(oeste, 10) + via(este, 10) + raya(oeste, '6 6') + raya(este, '6 6') + via(eje, 25) + raya(eje, '9 7');
      var senda = ''; [160, 201].forEach(function (x) { for (var s = -9; s <= 9; s += 4.5) senda += 'M' + (x - 3.5) + ' ' + (avenida(x) + s).toFixed(1) + 'h7'; });
      fondo += '<path d="' + senda + '" stroke="#fff" stroke-width="2.4"/>';
      var gy = avenida(367).toFixed(1);
      fondo += '<circle cx="367" cy="' + gy + '" r="25" fill="' + CALLE + '" stroke="#F7F8FB" stroke-width="3.5"/><circle cx="367" cy="' + gy + '" r="17.5" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="367" cy="' + gy + '" r="11" fill="#B9E3C6"/><path d="M367 ' + (gy - 7) + 'l2.6 11h-5.2z" fill="#fff"/><circle cx="367" cy="' + gy + '" r="7.5" fill="none" stroke="#fff" stroke-width="1.2"/>';
      fondo += auto(ida, .08, ROSA) + auto(ida, .42, '#9B6BEB', 25) + auto(ida, .6, '#fff') + auto(ida, .88, ROSA) + auto(vuelta, .2, AZUL) + auto(vuelta, .47, '#F2A93B') + auto(vuelta, .61, '#fff') + auto(vuelta, .84, AZUL);
      fondo += '<g transform="translate(108 284) rotate(13)"><rect x="-38" y="-27" width="76" height="54" rx="27" fill="#D5DAE8"/><rect x="-31" y="-20" width="62" height="40" rx="20" fill="#fff"/><rect x="-23" y="-13" width="46" height="26" rx="4" fill="#A9DDB9"/><path d="M0-13v26M-23-6h6v12h-6M23-6h-6v12h6" fill="none" stroke="#fff" stroke-width="1.5"/><circle r="5" fill="none" stroke="#fff" stroke-width="1.5"/></g>'
        + '<g transform="translate(452 268) rotate(-17)"><rect x="-28" y="-21" width="56" height="42" rx="6" fill="#D5DAE8"/><rect x="-22" y="-15" width="44" height="30" rx="4" fill="#fff"/><path d="M0-9v18M-9 0h18" stroke="#E40B7C" stroke-width="5.5" stroke-linecap="butt"/></g>';
      for (var v = 44; v < 530; v += 27) if (Math.abs(v - 181) > 16 && Math.abs(v - 367) > 32) fondo += arbol(v, avenida(v) + (v % 2 ? 19 : -19), 4.4);
      return { puntos: p, fondo: fondo, frente: dichos.map(function (d) { return pastilla(d[0], d[1], d[2], d[3]); }).join('') };
    };
    var empresas = function () {
      var CX = 280, CY = 196, p = [], zonas = '', rutas = '', globos = '', dibujitos = '', frente = '';
      var signos = {
        corazon: '<path d="M0 3C-5.4-.8-4-5-1.500-4.800-.5-4.700 0-3.900 0-3.400 0-3.900.5-4.700 1.500-4.800 4-5 5.400-.8 0 3z" fill="#fff"/>',
        grito: '<path d="M0-6v5M0 2.400v0" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>',
        estrella: '<path d="M0-6.600l1.500 3.100 3.500.5-2.500 2.400.6 3.500L0 1.300l-3.100 1.600.6-3.500L-5-3l3.500-.5z" fill="#fff"/>',
        habla: '<path d="M-4.800-1.500h0M0-1.500h0M4.800-1.500h0" stroke="#fff" stroke-width="2.800" stroke-linecap="round"/>' };
      var globo = function (color, signo) { return '<path d="M-8-9H8a4 4 0 0 1 4 4V2a4 4 0 0 1-4 4H-1l-5 5V6h-2a4 4 0 0 1-4-4V-5a4 4 0 0 1 4-4z" fill="' + color + '" stroke="#fff" stroke-width="1.200"/>' + signos[signo]; };
      var regalo = '<g stroke-width="3" stroke-linecap="round"><path d="M-27-24l3 4M22-30l-3 4" stroke="#E40B7C"/><path d="M-8-33v4.500M31-13l-5 1" stroke="#F2A93B"/><path d="M9-34l2 4M-29-6l4 1" stroke="#2FB457"/></g>' + '<rect x="-17" y="-8" width="34" height="25" rx="3" fill="#7B83EB"/><rect x="-20" y="-13" width="40" height="9" rx="2.500" fill="#9AA0F2"/><path d="M0-13V17" stroke="#fff" stroke-width="5"/><path d="M0-14C-12-28-18-13 0-14 18-13 12-28 0-14z" fill="none" stroke="#7B83EB" stroke-width="3.400" stroke-linejoin="round"/>';
      var tormenta = '<path d="M-17-13a6 6 0 0 1 0-12 8 8 0 0 1 15.500-2A7 7 0 0 1 1-13z" fill="#F7B9D6"/><path d="M-13 3a9 9 0 0 1 0-18 12 12 0 0 1 23-3A10.500 10.500 0 0 1 14 3z" fill="#F08BBE"/><path d="M2-4l-8 12h6l-3 10L8 5H2l3-9z" fill="#E40B7C" stroke="#FDE7F1" stroke-width="1.500" stroke-linejoin="round"/>'
        + [[-14, 0], [-7, .5], [13, .25], [19, .75]].map(function (g) { return '<path class="gota" style="--donde:' + g[1] + '" d="M' + g[0] + ' 8l-2.500 6" stroke="#F08BBE" stroke-width="2.600" stroke-linecap="round"/>'; }).join('');
      var estrellas = '<rect x="-28" y="-23" width="56" height="41" rx="7" fill="#fff"/><path d="M-20 18l-3 8 11-8z" fill="#fff"/><circle cx="-17" cy="-12" r="5.500" fill="#7CC593"/><path d="M-7-14.500H17M-7-9H8" stroke="#CFEAD7" stroke-width="3.500" stroke-linecap="round"/>'
        + [-20, -10, 0, 10, 20].map(function (x) { return '<path transform="translate(' + x + ' 7) scale(.95)" d="M0-5l1.500 3.100 3.500.5-2.500 2.400.6 3.500L0 2.900l-3.100 1.600.6-3.500L-5-1.400l3.500-.5z" fill="#2FB457"/>'; }).join('');
      var vecinos = '<path d="M-28 17.500H30" stroke="#A3B2DE" stroke-width="2.500" stroke-linecap="round"/><path d="M2-21V-30" stroke="#283E8B" stroke-width="1.800"/><path d="M3-30h10l-3 3 3 3H3z" fill="#7B83EB"/><path d="M-15.500-12v-6" stroke="#7F92CC" stroke-width="1.800"/><path d="M-29 17v-5" stroke="#A98F7A" stroke-width="1.800"/><path d="M-29 8v0" stroke="#7CC593" stroke-width="10" stroke-linecap="round"/>' + '<rect x="-23" y="-12" width="15" height="29" rx="2" fill="#7F92CC"/><rect x="-6" y="-21" width="16" height="38" rx="2" fill="#283E8B"/><rect x="12" y="-5" width="13" height="22" rx="2" fill="#A3B2DE"/><path d="M-18.500-6h6M-18.500 0h6M-18.500 6h6M-1-15h6M-1-9h6M-1-3h6M-1 3h6M-1 9h6M16 1h5M16 7h5" stroke="#fff" stroke-width="2"/>';
      [{ s: [-1, -1], nombre: 'Lanzamientos', clase: 'lila', color: LAVANDA, fondo: '#E6E8FD', dicho: '“Lo quiero ya”', signo: 'corazon', dibujo: regalo },
        { s: [1, -1], nombre: 'Crisis', clase: 'clave', color: ROSA, fondo: '#FDE7F1', dicho: ' “No atendieron |mi reclamo”', signo: 'grito', dibujo: tormenta },
        { s: [-1, 1], nombre: 'Reputación', clase: 'bots', color: VERDE, fondo: '#E0F3E6', dicho: '“Son de confianza”', signo: 'estrella', dibujo: estrellas },
        { s: [1, 1], nombre: 'Tu sector', clase: 'rival', color: AZUL, fondo: '#E1E8F7', dicho: '“La otra es| más barata” ', signo: 'habla', dibujo: vecinos }].forEach(function (z, i) {
        var sx = z.s[0], x0 = sx < 0 ? 4 : 286, y0 = z.s[1] < 0 ? 8 : 202, tx = CX + sx * 158, ty = y0 + 26, dos = z.dicho.indexOf('|') > 0, py = ty + (dos ? 47 : 38), ix = CX + sx * 238, iy = y0 + 142;
        zonas += '<rect x="' + x0 + '" y="' + y0 + '" width="270" height="182" rx="22" fill="' + z.fondo + '"/><clipPath id="zona-' + i + '"><rect x="' + x0 + '" y="' + y0 + '" width="270" height="182" rx="22"/></clipPath><g clip-path="url(#zona-' + i + ')" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.500">' + [97, 135, 173, 211, 249, 287].map(function (o) { return '<circle cx="' + CX + '" cy="' + CY + '" r="' + (o + .5) + '"/>'; }).join('') + '</g>';
        var curva = function (a, m, b) { return { d: 'M' + a.join(' ') + 'Q' + m.join(' ') + ' ' + b.join(' '), toca: function (x, y) { for (var u = 0; u <= 1; u += .04) if (Math.hypot(x - ((1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * m[0] + u * u * b[0]), y - ((1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * m[1] + u * u * b[1])) < 18) return true; return false; } }; };
        var vias = [curva([CX + sx * 208, iy], z.s[1] < 0 ? [CX + sx * 104, iy + 23] : [CX + sx * 65, iy - 14], [CX, CY])];
        var ruta = vias[0].d;
        rutas += '<path d="' + vias.map(function (v) { return v.d; }).join('') + '" fill="none" stroke="#fff" stroke-width="2.400" stroke-dasharray="1 7" stroke-linecap="round"/>';
        for (var k = 0; k < 2; k++) globos += '<g class="viajero globo" style="--donde:' + ((k / 2 + i * .12) % 1).toFixed(2) + ';offset-path:path(\'' + ruta + '\')">' + globo(z.color, z.signo) + '</g>';
        for (var radio = 88; radio < 330; radio += 19) for (var g = 0, son = Math.round(Math.PI / 2 * radio / 21); g < son; g++) {
          var ang = (g + .5) / son * Math.PI / 2, x = CX + sx * radio * Math.cos(ang), y = CY + z.s[1] * radio * Math.sin(ang);
          if (x < x0 + 11 || x > x0 + 259 || y < y0 + 11 || y > y0 + 171 || vias.some(function (v) { return v.toca(x, y); })) continue;
          if (Math.abs(x - tx) < (z.nombre.length * 10 + 26) / 2 * 1.28 && Math.abs(y - ty) < 19 || Math.abs(x - tx) < anchoPastilla(z.dicho) / 2 * 1.28 + 6 && Math.abs(y - py) < altoPastilla(z.dicho) * .64 + 6 || Math.abs(x - ix) < 40 && Math.abs(y - iy) < 38) continue;
          p.push([x, y, z.color]);
        }
        dibujitos += '<g transform="translate(' + ix + ' ' + iy + ')">' + z.dibujo + '</g>';
        frente += rotulo(tx, ty, z.nombre, 'titulo ' + z.clase) + pastilla(tx, py, z.dicho, 'dicho');
      });
      var marca = '<circle cx="' + CX + '" cy="' + CY + '" r="69" fill="#F7F8FB"/><circle cx="' + CX + '" cy="' + CY + '" r="60" fill="#fff" stroke="#CDD3E3" stroke-width="5"/><g transform="translate(' + CX + ' ' + (CY + 14) + ')"><path d="M0-46V-58" stroke="#B8076B" stroke-width="2"/><path d="M1-58h13l-4 4 4 4H1z" fill="#E40B7C"/>'
        + '<rect x="-19" y="-46" width="38" height="46" rx="3" fill="#E40B7C"/><path d="M-12-37h6M-3-37h6M6-37h6M-12-28h6M-3-28h6M6-28h6M-12-19h6M6-19h6" stroke="#fff" stroke-width="5"/><rect x="-5" y="-14" width="10" height="14" rx="1.500" fill="#fff"/><path d="M-32 0H32" stroke="#CDD3E3" stroke-width="2.500" stroke-linecap="round"/><path d="M-26 0v-6M26 0v-6" stroke="#A98F7A" stroke-width="2"/><path d="M-26-11v0M26-11v0" stroke="#7CC593" stroke-width="12" stroke-linecap="round"/></g>';
      frente += rotulo(CX, CY + 31, 'Tu marca', 'clave');
      return { puntos: p, fondo: zonas + rutas + globos + marca + dibujitos, frente: frente };
    };

    var dibujos = [campanas(), gobiernos(), empresas()];
    var cuantos = Math.max.apply(null, dibujos.map(function (d) { return d.puntos.length; }));
    dibujos.forEach(function (d) {
      d.puntos.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
      var hay = d.puntos.length;
      d.orden = []; for (var i = 0; i < cuantos; i++) { var j = Math.floor(i * hay / cuantos); d.orden.push([d.puntos[j], i > 0 && j === Math.floor((i - 1) * hay / cuantos)]); }
    });
    var capas = function (cual) { return dibujos.map(function (d) { return '<g class="capa">' + d[cual] + '</g>'; }).join(''); };
    var bolas = '', al = 7, suerte = function () { al = (al * 16807) % 2147483647; return al / 2147483647; };
    for (var b = 0; b < cuantos; b++) bolas += '<circle class="bola" r="5" fill="' + GRIS + '" style="--d:' + (suerte() * .35).toFixed(2) + 's;transform:translate(' + (20 + suerte() * 520).toFixed(1) + 'px,' + (30 + suerte() * 320).toFixed(1) + 'px)"/>';
    lienzo.innerHTML = '<g>' + capas('fondo') + '</g><g>' + bolas + '</g><g>' + capas('frente') + '</g>';
    var bolitas = lienzo.querySelectorAll('.bola'), grupos = lienzo.querySelectorAll('.capa'), elegida = 0;
    var formar = function (n) {
      elegida = n; quien.dataset.dibujo = n;
      dibujos[n].orden.forEach(function (o, i) {
        bolitas[i].style.transform = 'translate(' + o[0][0].toFixed(1) + 'px,' + o[0][1].toFixed(1) + 'px)';
        bolitas[i].style.fill = o[0][2]; bolitas[i].style.opacity = o[1] ? 0 : 1; bolitas[i].dataset.grupo = o[0][3];
      });
      grupos.forEach(function (g, i) { g.classList.toggle('es-actual', i % 3 === n); });
      opciones.forEach(function (li, i) { li.classList.toggle('on', i === n); li.querySelector('button').setAttribute('aria-expanded', i === n); });
    };
    var irAlDibujo = function (n) { quien.classList.remove('solo'); void quien.offsetWidth; quien.classList.add('solo'); formar(n); };
    opciones.forEach(function (li, i) {
      li.querySelector('button').addEventListener('click', function () { irAlDibujo(i); });
      li.addEventListener('animationend', function (e) { if (e.animationName === 'avanza') formar((i + 1) % 3); });
    });
    var freno = quien.querySelector('.show-pause'), aLaVista = false, enPausa = false, conMouse = false, conTeclado = false;
    var marchar = function () {
      quien.classList.toggle('corre', aLaVista);
      quien.classList.toggle('en-pausa', enPausa);
      quien.classList.toggle('encima', conMouse || conTeclado);
      freno.setAttribute('aria-label', enPausa ? 'Reanudar' : 'Pausar');
    };
    quien.querySelectorAll('.quien-flechas button').forEach(function (f, i) { f.addEventListener('click', function () { irAlDibujo((elegida + (i ? 1 : 2)) % 3); }); });
    freno.addEventListener('click', function () { enPausa = !enPausa; marchar(); });
    quien.addEventListener('pointerenter', function (e) { conMouse = e.pointerType === 'mouse'; marchar(); });
    quien.addEventListener('pointerleave', function () { conMouse = false; marchar(); });
    quien.addEventListener('focusin', function (e) { conTeclado = e.target.matches(':focus-visible'); marchar(); });
    quien.addEventListener('focusout', function () { conTeclado = false; marchar(); });
    var dedoX = 0, dedoY = 0;
    lienzo.addEventListener('touchstart', function (e) { dedoX = e.touches[0].clientX; dedoY = e.touches[0].clientY; }, { passive: true });
    lienzo.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - dedoX, dy = e.changedTouches[0].clientY - dedoY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) irAlDibujo((elegida + (dx < 0 ? 1 : 2)) % 3);
    });
    quien.classList.add('solo');
    enPausa = reduce;
    if (reduce || !('IntersectionObserver' in window)) formar(0);
    if ('IntersectionObserver' in window) {
      var empezo = reduce;
      new IntersectionObserver(function (en) {
        aLaVista = en[en.length - 1].isIntersecting;
        marchar();
        if (aLaVista && !empezo) { empezo = true; formar(elegida); }
      }, { threshold: .5 }).observe(lienzo);
    } else aLaVista = true;
    marchar();
  }
  if ('IntersectionObserver' in window) {
    var miraFormas = new IntersectionObserver(function (en) { en.forEach(function (e) { e.target.classList.toggle('corre', e.isIntersecting); }); }, { threshold: .3 });
    document.querySelectorAll('.formas-art').forEach(function (f) { miraFormas.observe(f); });
  }
  var tipo = document.querySelector('#consulta [name="organizacion"]'), pedido = new URLSearchParams(location.search).get('organizacion');
  if (tipo && pedido && Array.prototype.some.call(tipo.options, function (o) { return o.value === pedido; })) tipo.value = pedido;
  var show = document.querySelector('.show');
  if (show) {
    var pila = show.querySelector('.show-stage'), pausa = show.querySelector('.show-pause'), enlace = show.querySelector('.show-link');
    var tapas = Array.prototype.slice.call(show.querySelectorAll('.show-cover'));
    var textos = show.querySelectorAll('.show-text'), puntos = show.querySelectorAll('.show-bars button');
    var total = tapas.length, quieta = show.dataset.segundos * 1000, PASO = 1000;
    var pos = 0;          // posición de la pila: un entero es una tapa al frente
    var viaje = null;     // desplazamiento en curso
    var actual = 0, encima = false, visible = true, espera = quieta, antes = 0;
    var RADIO = .582, FONDO = .17;
    var dibujar = function () {
      var base = Math.floor(pos + 1e-6), f = Math.max(0, pos - base);
      var num = function (n) { return ((n % total) + total) % total; };
      var enRonda = {};
      enRonda[num(f < .5 ? base - 1 : base + 2)] = f < .5 ? -120 - 120 * f : 240 - 120 * f;
      enRonda[num(base + 1)] = 120 - 120 * f;
      enRonda[num(base)] = -120 * f;
      tapas.forEach(function (t, i) {
        if (!(i in enRonda)) { t.style.visibility = 'hidden'; return; }
        var angulo = enRonda[i] * Math.PI / 180, cerca = Math.cos(angulo), escala = 1 / (1 + FONDO * (1 - cerca));
        t.style.transform = 'translateX(' + (-50 + 100 * RADIO * Math.sin(angulo) * escala).toFixed(3) + '%) scale(' + escala.toFixed(4) + ')';
        t.style.zIndex = Math.round(200 + 100 * cerca);
        t.style.visibility = 'visible';
        t.firstElementChild.style.opacity = Math.max(.5, 1 - (1 - cerca) / 3).toFixed(3); // velo blanco
      });
      var n = ((Math.round(pos) % total) + total) % total;
      if (n === actual) return;
      actual = n;
      espera = quieta;
      enlace.href = tapas[n].href; // el enlace no se mueve: solo cambia a qué informe lleva
      enlace.setAttribute('aria-label', 'Leer el informe: ' + textos[n].querySelector('h2').textContent);
      textos.forEach(function (t, i) { t.classList.toggle('es-actual', i === n); });
      puntos.forEach(function (p, i) { if (i === n) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current'); });
    };
    var quieto = function () { return encima || show.classList.contains('en-pausa'); };
    var viajar = function (hasta) {
      if (reduce) { viaje = null; pos = hasta; dibujar(); return; }
      viaje = { desde: pos, hasta: hasta, t: 0, dura: PASO * Math.max(.5, Math.min(1.5, Math.abs(hasta - pos))) };
    };
    var destino = function () { return viaje ? viaje.hasta : Math.round(pos); };
    var ir = function (paso) { viajar(destino() + paso); };
    var cuadro = function (ahora) {
      var dt = Math.min(50, ahora - antes);
      antes = ahora;
      if (visible && !document.hidden) {
        if (viaje) {
          viaje.t = Math.min(1, viaje.t + dt / viaje.dura);
          var k = viaje.t, suave = (1 - Math.cos(Math.PI * k)) / 2;
          pos = viaje.desde + (viaje.hasta - viaje.desde) * suave;
          if (k === 1) { pos = ((viaje.hasta % total) + total) % total; viaje = null; espera = quieta; }
          dibujar();
        } else if (!quieto()) {
          espera -= dt;
          if (espera <= 0) ir(1);
        }
      }
      if (puntos[actual]) puntos[actual].style.setProperty('--p', (1 - Math.max(0, espera) / quieta).toFixed(3)); // barra de progreso
      requestAnimationFrame(cuadro);
    };
    var pausar = function (si) {
      show.classList.toggle('en-pausa', si);
      pausa.setAttribute('aria-label', si ? 'Reanudar' : 'Pausar');
    };
    pausa.addEventListener('click', function () { pausar(!show.classList.contains('en-pausa')); });
    show.querySelector('.show-arrow--ant').addEventListener('click', function () { ir(-1); });
    show.querySelector('.show-arrow--sig').addEventListener('click', function () { ir(1); });
    var irA = function (i) {
      var d = (((i - destino()) % total) + total) % total;
      ir(d > total / 2 ? d - total : d);
    };
    puntos.forEach(function (p, i) { p.addEventListener('click', function () { irA(i); }); });
    tapas.forEach(function (t, i) { t.addEventListener('click', function (e) { if (i !== actual) { e.preventDefault(); irA(i); } }); });
    show.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { encima = true; } });
    show.addEventListener('pointerleave', function () { encima = false; });
    show.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) { encima = true; } });
    show.addEventListener('focusout', function () { encima = false; });
    var x0 = 0;
    show.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    show.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[en.length - 1].isIntersecting; }).observe(pila);
    dibujar();
    if (reduce) pausar(true);
    requestAnimationFrame(function (t) { antes = t; cuadro(t); });
  }
  function sinConectar(id, texto) {
    var form = document.getElementById(id);
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById(id + '-msg').textContent = texto;
    });
  }
  sinConectar('aviso', 'Formulario todavía no conectado: tu correo no se guardó.');
  sinConectar('consulta', 'Formulario todavía no conectado: tu consulta no se envió. Escríbenos por WhatsApp.');
  var grilla = document.getElementById('grilla');
  if (grilla) {
    var temas = document.querySelectorAll('[data-tema][aria-pressed]'), pais = document.getElementById('pais'), mas = document.getElementById('mas');
    var ultimo = document.getElementById('ultimo'), fichas = Array.prototype.slice.call(grilla.querySelectorAll('.report'));
    var ancho = window.innerWidth, tanda = ancho <= 600 ? 6 : ancho <= 1000 ? 9 : 8, // filas completas
         tope = tanda, elegido = '';
    var filtrar = function () {
      var van = fichas.filter(function (r) { return (!elegido || r.dataset.tema === elegido) && (!pais.value || r.dataset.pais === pais.value); });
      ultimo.hidden = !!(elegido || pais.value);
      fichas.forEach(function (r) { r.hidden = van.indexOf(r) < 0 || van.indexOf(r) >= tope; });
      document.getElementById('cuenta').textContent = van.length + (van.length === 1 ? ' publicación' : ' publicaciones');
      document.getElementById('sin-resultados').hidden = van.length > 0;
      mas.hidden = van.length <= tope;
    };
    temas.forEach(function (b) {
      b.addEventListener('click', function () {
        elegido = b.dataset.tema; tope = tanda;
        temas.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        filtrar();
      });
    });
    pais.addEventListener('change', function () { tope = tanda; filtrar(); });
    mas.addEventListener('click', function () {
      var primera = fichas.filter(function (r) { return !r.hidden; }).length;
      tope += tanda; filtrar();
      var nueva = fichas.filter(function (r) { return !r.hidden; })[primera];
      if (nueva) nueva.querySelector('.link-arrow').focus({ preventScroll: true });
    });
    filtrar();
  }
  document.querySelectorAll('[data-red]').forEach(function (b) {
    var url = location.href.split('#')[0], rotulo = b.querySelector('span'), texto = rotulo.textContent, vuelve;
    var aviso = function (t) { rotulo.style.minWidth = rotulo.offsetWidth + 'px'; rotulo.textContent = t; clearTimeout(vuelve); vuelve = setTimeout(function () { rotulo.textContent = texto; }, 1800); };
    b.addEventListener('click', function () {
      if (b.dataset.red === 'whatsapp') { window.open('https://wa.me/?text=' + encodeURIComponent(document.querySelector('h1').textContent + ' ' + url), '_blank', 'noopener'); return; }
      if (!navigator.clipboard) { aviso('No se pudo copiar'); return; }
      navigator.clipboard.writeText(url).then(function () { aviso('¡Copiado!'); }, function () { aviso('No se pudo copiar'); });
    });
  });
  var vivo = document.querySelector('.live-l');
  if (vivo && !reduce) {
    var lecturas = [
      'El agua concentra la conversación, con enojo alto.',
      'Vuelve el servicio en la zona norte y baja el enojo.',
      'Crece la preocupación por las personas mayores.',
      'La explicación de la cuadrilla genera confianza.',
      'Aparece la resignación: hay quienes ya no reclaman.',
      'La expectativa está puesta en la tarde de hoy.'
    ], paso = 0;
    setInterval(function () {
      if (document.hidden) return;
      var li = vivo.lastElementChild;
      vivo.querySelectorAll('.nuevo').forEach(function (n) { n.classList.remove('nuevo'); });
      li.classList.add('nuevo');
      vivo.insertBefore(li, vivo.firstElementChild);
      paso = (paso + 1) % lecturas.length;
      document.getElementById('lectura').textContent = lecturas[paso];
    }, 4500);
  }
  var petalos = document.querySelectorAll('.wheel .petal');
  if (petalos.length && !reduce) {
    var cual = -1;
    setInterval(function () {
      if (document.hidden) return;
      if (cual >= 0) petalos[cual].classList.remove('is-on');
      cual = (cual + 1) % petalos.length;
      petalos[cual].classList.add('is-on');
    }, 1400);
  }
})();
