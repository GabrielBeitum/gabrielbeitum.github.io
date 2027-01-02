// Base comum dos sites (ver vida.css). Uso: <script src="../comum/vida.js" defer></script>
// Monta a barra que acompanha a página e o menu do celular a partir do .topo, e avisa quando .v-foto e .v-vem entram na tela.
(function () {
  var d = document, raiz = d.documentElement, topo = d.querySelector('.topo'), nav = topo && topo.querySelector('nav'), zap = d.querySelector('.capa .botao, .tem .botao'), io = 'IntersectionObserver' in window;
  if (topo && nav) {
    var risco = function (p) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="' + p + '"/></svg>'; };
    var faz = function (t, c) { var e = d.createElement(t); e.className = c; return e; }, copia = function (e) { var n = e.cloneNode(true); n.removeAttribute('id'); return n; };
    var barra = faz('div', 'v-barra'), menu = faz('dialog', 'v-menu'), fecha = faz('button', 'v-menu-b'), marca = copia(topo.querySelector('.marca')), nb = copia(nav), nm = copia(nav);
    var abre = function () { var b = faz('button', 'v-menu-b'); b.type = 'button'; b.setAttribute('aria-label', 'Abrir o menu'); b.innerHTML = risco('M3 8h18M3 16h18'); b.onclick = function () { menu.showModal(); raiz.style.overflow = 'hidden'; }; return b; };
    nb.setAttribute('aria-label', 'Seções, na barra'); nm.setAttribute('aria-label', 'Menu'); menu.setAttribute('aria-label', 'Menu');
    fecha.type = 'button'; fecha.setAttribute('aria-label', 'Fechar o menu'); fecha.innerHTML = risco('M5 5l14 14M19 5L5 19'); fecha.onclick = function () { menu.close(); };
    menu.append(fecha, nm); menu.addEventListener('close', function () { raiz.style.overflow = ''; });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.close(); });
    barra.append(marca, nb); if (zap) { barra.append(copia(zap)); menu.append(copia(zap)); }
    barra.append(abre()); topo.append(abre()); d.body.append(barra, menu);
    if (io) {
      new IntersectionObserver(function (e) { barra.classList.toggle('v-ve', !e[0].isIntersecting && e[0].boundingClientRect.top < 0); }).observe(d.querySelector('.capa'));
      var liga = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) nb.querySelectorAll('a').forEach(function (a) { a.toggleAttribute('aria-current', a.hash === '#' + e.target.id); }); }); }, { rootMargin: '-45% 0px -54%' });
      nav.querySelectorAll('a').forEach(function (a) { var s = a.hash && d.querySelector(a.hash); if (s) liga.observe(s); });
    }
  }
  if (!io) return;
  raiz.classList.add('v-js');
  var ve = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('v-ja'); ve.unobserve(e.target); } }); }, { rootMargin: '0px 0px -12%' });
  d.querySelectorAll('.v-vem').forEach(function (e) { [].forEach.call(e.children, function (f, k) { f.style.setProperty('--k', Math.min(k, 6)); }); });
  d.querySelectorAll('.v-foto, .v-vem').forEach(function (e) { ve.observe(e); });
})();
