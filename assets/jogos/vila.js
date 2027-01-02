// Myrthavelle no site: a vila do próprio jogo para andar, de noite ou de dia. Só movimento. O cenário é montado por jogos/vila-*.py.
window.vila = function (caixa, aoJogar) {
  var base = caixa.dataset.base, ver = caixa.dataset.v, tela = caixa.querySelector('canvas'), x = tela.getContext('2d', { alpha: false }), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, toque = matchMedia('(pointer: coarse)').matches;
  var noite, dia, img = {}, M, W, H, frente, chao, chaoL, luz, larg = 1, alto = 1, Z = 1, D = 1, vivo = false, visivel = true, t = 0, ant = 0, claro = 0, querDia = false, desvio = 1, tecla = {}, dedo = null, andou = 0;
  var eu = { f: 'cav', x: 1170, y: 872, d: 2, q: 0, a: 2, v: 0 }, cao = { f: 'cao', x: 1076, y: 896, d: 0, q: 0, a: 1, v: 0 }, rastro = [], cam = { x: 0, y: 0, ok: false };
  var gente = [{ f: 'norma', x: 760, y: 560, rota: [[760, 560], [1240, 470], [1420, 700], [1290, 860], [800, 850], [660, 700]], i: 1, d: 0, q: 0, a: 1, v: 62, para: 0 }, { f: 'bento', x: 1660, y: 1010, rota: [[1660, 1010], [1900, 1110], [2280, 1260], [2520, 1420], [2280, 1260], [1900, 1110]], i: 1, d: 0, q: 0, a: 1, v: 70, para: 0 }];
  var lugares = [['Praça da fonte', 1040, 700, 420, 260], ['Posto da Guarda', 2080, 1090, 260, 130], ['Taverna do Pavio Torto', 2420, 980, 230, 120], ['Forja', 2980, 960, 330, 190], ['Campo de treino', 1500, 1500, 420, 300], ['Portão leste', 2660, 1500, 130, 90], ['Curtume', 3300, 1760, 340, 170]], vistos = {}, lugar = null;
  var fogos = [[1037, 612, .8], [2972, 815, 1.3], [3260, 990, 1.1], [3040, 1190, .9], [3026, 1250, .6]], fumo = [[3190, 352], [2542, 478], [2950, 250], [3684, 520], [340, 985]], oculta = {};
  function folha(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  var F = folha(160, 160), fx = F.getContext('2d'), MA = folha(80, 80), mx = MA.getContext('2d'), mi = mx.createImageData(80, 80), brilho;
  function sorte(a) { var s = Math.sin(a * 127.1) * 43758.5453; return s - Math.floor(s); }
  function prende(v, a, b) { return v < a ? a : v > b ? b : v; }
  function livre(a, b) { a = Math.round(a / 8); b = Math.round(b / 8); return a >= 0 && b >= 0 && a < chaoL && chao[b * chaoL + a] > (querDia ? 1 : 0); }
  function direcao(vx, vy) { return (Math.round(Math.atan2(vy, vx) / (Math.PI / 4)) + 8) % 8; } // leste 0, sul 2, oeste 4, norte 6

  // ---------- quem aparece na tela ----------
  function luzEm(a, b) { var k = (prende(Math.round(b / 16), 0, luz.height - 1) * luz.width + prende(Math.round(a / 16), 0, luz.width - 1)) * 4, d = luz.data; function c(i, m) { var n = Math.max(m, Math.min(255, d[k + i] * 1.25)); return Math.round(n + (255 - n) * claro); } return 'rgb(' + c(0, 104) + ',' + c(1, 100) + ',' + c(2, 138) + ')'; }
  function pinta1(p) {
    var g = M.g[p.f], px = Math.round(p.x - cam.x), py = Math.round(p.y - cam.y); if (px < -90 || py < -20 || px > larg / Z + 90 || py > alto / Z + 150) return;
    var n = g.q.length, c = 0, a = Math.min(p.a, n - 1); for (var i = 0; i < a; i++) c += g.q[i]; c += Math.floor(p.q) % g.q[a];
    var ox = 80 - g.x, oy = 146 - g.y;
    fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, 160, 160); fx.drawImage(img[p.f], c * g.l, p.d * g.a, g.l, g.a, ox, oy, g.l, g.a);
    fx.globalCompositeOperation = 'multiply'; fx.fillStyle = luzEm(p.x, p.y); fx.fillRect(0, 0, 160, 160);
    fx.globalCompositeOperation = 'destination-in'; fx.drawImage(img[p.f], c * g.l, p.d * g.a, g.l, g.a, ox, oy, g.l, g.a);
    fx.globalCompositeOperation = 'destination-over'; fx.fillStyle = 'rgba(8,10,26,.4)'; fx.beginPath(); fx.ellipse(80, 146, p.f === 'cao' ? 20 : 29, p.f === 'cao' ? 8 : 12, 0, 0, 7); fx.fill();
    // o que está na frente da pessoa (casa, árvore, poste) recorta a figura, ponto a ponto
    var w2 = W >> 1, h2 = H >> 1, x0 = Math.round((p.x - 80) / 2), y0 = Math.round((p.y - 146) / 2), m = mi.data, algo = false, j = 0; oculta = {};
    for (var b = 0; b < 80; b++) for (var e = 0; e < 80; e++, j += 4) {
      var u = x0 + e, v = y0 + b, id = u < 0 || v < 0 || u >= w2 || v >= h2 ? 0 : frente[v * w2 + u], tapa = 0;
      if (id) { tapa = oculta[id]; if (tapa === undefined) { var o = M.f[id - 1], dx = p.x - o[0]; tapa = oculta[id] = o && !(o[4] && claro < .5) && p.y < o[1] + (dx < 0 ? -dx * o[2] : dx * o[3]) ? 255 : 0; } }
      m[j + 3] = tapa; if (tapa) algo = true;
    }
    if (algo) { mx.putImageData(mi, 0, 0); fx.globalCompositeOperation = 'destination-out'; fx.imageSmoothingEnabled = false; fx.drawImage(MA, 0, 0, 160, 160); }
    x.drawImage(F, px - 80, py - 146);
  }
  function clarao(a, b, r, f) { x.globalAlpha = f; x.drawImage(brilho, a - cam.x - r, b - cam.y - r, r * 2, r * 2); }
  function vida() {
    var i, a, b, s, k, e = 1 - claro;
    img.fogo && x.drawImage(img.fogo, (calmo ? 0 : Math.floor(t * 9) % 8) * M.fogo[2], 0, M.fogo[2], M.fogo[3], Math.round(M.fogo[0] - cam.x), Math.round(M.fogo[1] - cam.y), M.fogo[2], M.fogo[3]);
    if (calmo) return;
    for (i = 0; i < 9; i++) { s = t * .5 + sorte(i) * 9; k = Math.floor(s); a = (sorte(k * 3 + i * 17) - .5) * 250; b = (sorte(k * 7 + i * 31) - .5) * 96; if (Math.abs(a) < 48 && b < 34) continue; x.globalAlpha = Math.sin((s - k) * Math.PI) * .7; x.fillStyle = claro > .5 ? '#d8fbff' : '#9cc4ff'; x.fillRect(Math.round(1038 + a - cam.x), Math.round(672 + b - cam.y), 7, 2); x.fillRect(Math.round(1041 + a - cam.x), Math.round(674 + b - cam.y), 9, 2); } // reflexos na água
    for (i = 0; i < fumo.length; i++) for (k = 0; k < 5; k++) { s = (t * .13 + k / 5 + i * .37) % 1; x.globalAlpha = Math.sin(s * Math.PI) * (.1 + claro * .12); x.fillStyle = claro > .5 ? '#f4f1ec' : '#8d8fb8'; x.beginPath(); x.arc(fumo[i][0] + s * 46 + Math.sin(s * 6 + k) * 7 - cam.x, fumo[i][1] - s * 120 - cam.y, 8 + s * 22, 0, 7); x.fill(); }
    x.globalCompositeOperation = 'lighter';
    if (e > .02) M.luzes.forEach(function (l, n) { clarao(l[0], l[1], 74, e * (.3 + .1 * Math.sin(t * 7 + n * 2) * Math.sin(t * 3.1 + n))); });
    fogos.forEach(function (f, n) {
      clarao(f[0], f[1], 105 * f[2], (.1 + e * .22) + .07 * Math.sin(t * 9 + n * 3) * Math.sin(t * 4.3 + n)); x.fillStyle = '#ffb347';
      for (k = 0; k < 5; k++) { s = (t * (.5 + sorte(k + n * 9) * .4) + sorte(k * 5 + n)) % 1; x.globalAlpha = (1 - s) * .9; x.fillRect(Math.round(f[0] + (sorte(k + n * 3) - .5) * 26 + Math.sin(s * 7 + k) * 6 - cam.x), Math.round(f[1] - 8 - s * 62 * f[2] - cam.y), 2, 2); }
    });
    if (e > .02) for (i = 0; i < 46; i++) { a = 120 + sorte(i * 3) * 3500 + Math.sin(t * .6 + i) * 34; b = 260 + sorte(i * 5) * 1900 + Math.cos(t * .5 + i * 2) * 20; s = Math.max(0, Math.sin(t * 1.3 + i * 1.7)); x.globalAlpha = s * e * .95; x.fillStyle = '#d9ff7a'; x.fillRect(Math.round(a - cam.x), Math.round(b - cam.y), 3, 3); clarao(a, b, 13, s * e * .5); } // vaga-lumes
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
    if (claro > .5) for (i = 0; i < 16; i++) { a = ((sorte(i * 7) * 1600 + t * 20 - cam.x * .98) % 1600 + 1600) % 1600; b = ((sorte(i * 9) * 1000 + t * 34 - cam.y * .98) % 1000 + 1000) % 1000; x.fillStyle = '#ffc2d6'; x.fillRect(Math.round(a + Math.sin(t + i) * 12), Math.round(b), 4, 3); }
  }
  function pinta() {
    if (!M) return; var vw = larg / Z, vh = alto / Z; x.setTransform(D * Z, 0, 0, D * Z, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.imageSmoothingEnabled = D * Z % 1 !== 0;
    var a = Math.round(cam.x * D) / D, b = Math.round(cam.y * D) / D, g = cam; cam = { x: a, y: b, ok: true };
    if (claro < 1 || !dia) x.drawImage(noite, a, b, vw, vh, 0, 0, vw, vh); if (claro > 0 && dia) { x.globalAlpha = claro; x.drawImage(dia, a, b, vw, vh, 0, 0, vw, vh); x.globalAlpha = 1; }
    [eu, cao].concat(gente).sort(function (p, q) { return p.y - q.y; }).forEach(pinta1); vida(); x.globalAlpha = 1; cam = g;
    if (dedo && dedo.toque) { x.setTransform(D, 0, 0, D, 0, 0); x.lineWidth = 2; x.strokeStyle = 'rgba(255,255,255,.55)'; x.fillStyle = 'rgba(255,255,255,.12)'; x.beginPath(); x.arc(dedo.ox, dedo.oy, 46, 0, 7); x.fill(); x.stroke(); var l = Math.hypot(dedo.x - dedo.ox, dedo.y - dedo.oy) || 1, k = Math.min(1, 46 / l); x.fillStyle = 'rgba(255,255,255,.85)'; x.beginPath(); x.arc(dedo.ox + (dedo.x - dedo.ox) * k, dedo.oy + (dedo.y - dedo.oy) * k, 18, 0, 7); x.fill(); }
  }

  // ---------- movimento ----------
  function camera(dt) {
    var vw = larg / Z, vh = alto / Z, lado = larg > 760 ? .2 : 0, baixo = larg > 760 ? 0 : .27, tx = eu.x - vw / 2 - vw * lado * desvio, ty = eu.y - 52 - vh / 2 + vh * baixo * desvio, k = cam.ok && dt ? 1 - Math.exp(-dt * 6) : 1;
    var cx = cam.x + (tx - cam.x) * k, cy = cam.y + (ty - cam.y) * k; cx = prende(cx, 0, Math.max(0, W - vw));
    var topo = Math.max(166 * prende((1484 - cx) / 200, 0, 1), 459 * prende((cx + vw - 3081) / 200, 0, 1)); cam.x = cx; cam.y = prende(cy, topo, Math.max(topo, H - vh)); cam.ok = true;
  }
  function passo(p, vx, vy, v, dt) { var da = vx * v * dt, db = vy * v * .62 * dt; if (livre(p.x + da, p.y + db) || !livre(p.x, p.y)) { p.x += da; p.y += db; } else if (da && livre(p.x + da, p.y)) p.x += da; else if (db && livre(p.x, p.y + db)) p.y += db; else if (da && livre(p.x + da, p.y + Math.abs(da) * .5)) { p.x += da; p.y += Math.abs(da) * .5; } else if (da && livre(p.x + da, p.y - Math.abs(da) * .5)) { p.x += da; p.y -= Math.abs(da) * .5; } else return false; return true; }
  function anda(dt) {
    var vx = (tecla.d || 0) - (tecla.a || 0), vy = (tecla.s || 0) - (tecla.w || 0), corre = !!tecla.corre;
    if (dedo) { vx = dedo.x - (dedo.toque ? dedo.ox : (eu.x - cam.x) * Z); vy = dedo.y - (dedo.toque ? dedo.oy : (eu.y - 40 - cam.y) * Z); var l0 = Math.hypot(vx, vy); corre = l0 > (dedo.toque ? 44 : 210); if (l0 < (dedo.toque ? 9 : 24)) vx = vy = 0; }
    var l = Math.hypot(vx, vy); if (!l) { eu.a = 2; eu.q += dt * 5; return; }
    vx /= l; vy /= l; eu.d = direcao(vx, vy); var ok = passo(eu, vx, vy, corre ? 290 : 168, dt); eu.a = ok ? corre ? 1 : 0 : 2; eu.q += dt * (ok ? corre ? 12 : 9.5 : 5); if (!ok) return;
    andou += dt; if (andou > 1.6) caixa.classList.add('andou'); var u = rastro[rastro.length - 1]; if (!u || Math.hypot(u[0] - eu.x, u[1] - eu.y) > 14) rastro.push([eu.x, eu.y]); if (rastro.length > 60) rastro.shift();
  }
  function segue(dt) { // o cachorro anda pelo caminho que a pessoa fez
    var longe = Math.hypot(eu.x - cao.x, (eu.y - cao.y) * 1.6), p = rastro[0]; if (longe < 84 || !p) { cao.a = 1; cao.q += dt * 5; return; }
    var dx = p[0] - cao.x, dy = p[1] - cao.y, l = Math.hypot(dx, dy); if (l < 12) { rastro.shift(); return segue(dt); } var v = Math.min(l, (longe > 190 ? 330 : 190) * dt); cao.x += dx / l * v; cao.y += dy / l * v; cao.d = direcao(dx, dy * 1.5); cao.a = 0; cao.q += dt * 11;
  }
  function moradores(dt) {
    gente.forEach(function (p) {
      var ex = eu.x - p.x, ey = eu.y - p.y; if (Math.hypot(ex, ey * 1.6) < 92) { p.a = 1; p.q += dt * 4; p.d = direcao(ex, ey * 1.6); return; } if (p.para > 0) { p.para -= dt; p.a = 1; p.q += dt * 4; return; }
      var r = p.rota[p.i], dx = r[0] - p.x, dy = r[1] - p.y, l = Math.hypot(dx, dy); if (l < 4) { p.i = (p.i + 1) % p.rota.length; p.para = 1.2 + sorte(p.i) * 2; return; }
      var k = p.v * dt / Math.hypot(dx, dy * 1.5) ; p.x += dx * Math.min(1, k); p.y += dy * Math.min(1, k); p.d = direcao(dx, dy * 1.5); p.a = 0; p.q += dt * 8;
    });
  }
  function onde() {
    var n = null; lugares.forEach(function (l) { var a = (eu.x - l[1]) / l[3], b = (eu.y - l[2]) / l[4]; if (a * a + b * b < 1) n = l[0]; }); if (n === lugar || !n) return; lugar = n; vistos[n] = 1;
    var e = caixa.querySelector('.vila-lugar'); e.innerHTML = '<b>' + n + '</b><span>' + Object.keys(vistos).length + ' de ' + lugares.length + ' lugares</span>'; e.classList.remove('surge'); void e.offsetWidth; e.classList.add('surge'); if (aoJogar) aoJogar('lugar', Object.keys(vistos).length);
  }
  function laco(a) {
    var dt = Math.min(.05, (a - ant) / 1000 || 0); ant = a;
    if (visivel && !document.hidden) { t += dt; if (vivo) { anda(dt); onde(); } else { eu.a = 2; eu.q += dt * 5; } segue(dt); moradores(dt); desvio += ((vivo ? 0 : 1) - desvio) * (1 - Math.exp(-dt * 4)); if (dia) claro = prende(claro + (querDia ? 1 : -1) * dt / .9, 0, 1); camera(dt); pinta(); }
    if (calmo && !vivo && claro === (querDia ? 1 : 0)) { laco.roda = false; return; } requestAnimationFrame(laco);
  }
  function liga() { if (laco.roda) return; laco.roda = true; ant = performance.now(); requestAnimationFrame(laco); }
  function mede() { var r = tela.getBoundingClientRect(); if (!r.width) return; D = Math.min(window.devicePixelRatio || 1, 2); Z = r.width < 760 ? .86 : r.width > 1700 ? 1.25 : 1; larg = r.width; alto = r.height; tela.width = Math.round(larg * D); tela.height = Math.round(alto * D); cam.ok = false; camera(0); pinta(); }

  // ---------- comandos ----------
  var TECLAS = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', w: 'w', a: 'a', s: 's', d: 'd', shift: 'corre' };
  function qual(e) { return TECLAS[e.key] || TECLAS[e.key.toLowerCase()]; }
  function solta() { tecla = {}; dedo = null; }
  tela.addEventListener('keydown', function (e) { if (e.key === 'Escape') return sai(); var k = qual(e); if (vivo && k) { tecla[k] = 1; e.preventDefault(); } });
  tela.addEventListener('keyup', function (e) { var k = qual(e); if (k) tecla[k] = 0; }); tela.addEventListener('blur', solta);
  function ponto(e) { var r = tela.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  tela.addEventListener('pointerdown', function (e) { if (!vivo || dedo) return; tela.setPointerCapture(e.pointerId); tela.focus({ preventScroll: true }); var p = ponto(e); dedo = { x: p[0], y: p[1], ox: p[0], oy: p[1], toque: e.pointerType !== 'mouse', id: e.pointerId }; });
  tela.addEventListener('pointermove', function (e) { if (dedo && e.pointerId === dedo.id) { var p = ponto(e); dedo.x = p[0]; dedo.y = p[1]; } }); ['pointerup', 'pointercancel'].forEach(function (n) { tela.addEventListener(n, function (e) { if (dedo && e.pointerId === dedo.id) dedo = null; }); });
  function entra() { vivo = true; lugar = null; caixa.classList.add('jogando'); caixa.scrollIntoView({ block: 'start', behavior: calmo ? 'auto' : 'smooth' }); tela.focus({ preventScroll: true }); liga(); if (aoJogar) aoJogar('comeco'); }
  function sai() { if (!vivo) return; vivo = false; solta(); caixa.classList.remove('jogando', 'andou'); caixa.querySelector('.jogo-vai').focus({ preventScroll: true }); if (aoJogar) aoJogar('fim', Math.round(andou)); }
  caixa.querySelector('.jogo-sai').addEventListener('click', sai);
  caixa.querySelectorAll('.vila-hora').forEach(function (b) { b.addEventListener('click', function () {
    querDia = !querDia; caixa.querySelectorAll('.vila-hora').forEach(function (o) { o.querySelector('span').textContent = querDia ? 'Ver de noite' : 'Ver de dia'; o.setAttribute('aria-pressed', querDia); }); if (vivo) tela.focus({ preventScroll: true });
    if (!dia && !dia_vem) { dia_vem = true; figura('dia').then(function (i) { dia = i; liga(); }, function () { dia_vem = false; }); } liga();
  }); });
  var dia_vem = false;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (i) { visivel = i[0].isIntersecting; if (!visivel) solta(); }).observe(tela);

  // ---------- carregar ----------
  function figura(n, ext) { return new Promise(function (ok, erro) { var i = new Image(); i.onload = function () { (i.decode ? i.decode() : Promise.resolve()).then(function () { ok(i); }, function () { ok(i); }); }; i.onerror = erro; i.src = base + 'vila-' + n + '.' + (ext || 'webp') + ver; }); }
  function pontos(i) { var c = folha(i.width, i.height), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height); }
  return Promise.all([fetch(base + 'vila.json' + ver).then(function (r) { if (!r.ok) throw 0; return r.json(); }), figura('noite'), figura('frente', 'png'), figura('chao', 'png'), figura('luz', 'png'), figura('cav'), figura('cao'), figura('norma'), figura('bento'), figura('fogo')]).then(function (r) {
    var p, i; W = r[0].l; H = r[0].a; noite = r[1]; img = { cav: r[5], cao: r[6], norma: r[7], bento: r[8], fogo: r[9] };
    p = pontos(r[2]).data; frente = new Uint8Array(p.length / 4); for (i = 0; i < frente.length; i++) frente[i] = p[i * 4];
    p = pontos(r[3]); chaoL = p.width; chao = new Uint8Array(p.data.length / 4); for (i = 0; i < chao.length; i++) chao[i] = p.data[i * 4 + 1] > 127 ? 2 : p.data[i * 4] > 127 ? 1 : 0; luz = pontos(r[4]);
    brilho = folha(128, 128); var g = brilho.getContext('2d'), d = g.createRadialGradient(64, 64, 0, 64, 64, 64); d.addColorStop(0, 'rgba(255,196,104,1)'); d.addColorStop(.35, 'rgba(255,150,60,.4)'); d.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = d; g.fillRect(0, 0, 128, 128);
    M = r[0]; mede(); if (!calmo) liga(); window.addEventListener('resize', mede); return { entra: entra, sai: sai, estado: function () { return { x: eu.x, y: eu.y, d: eu.d, a: eu.a, cao: cao, gente: gente, cam: cam, livre: livre, lugares: vistos, claro: claro, vai: function (a, b) { eu.x = a; eu.y = b; rastro = []; cao.x = a - 70; cao.y = b + 10; cam.ok = false; camera(0); } }; } };
  });
};
