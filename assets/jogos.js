// Páginas dos jogos: carrega cada jogo só quando ele chega perto da tela (vila) ou quando a pessoa toca em jogar (torre).
(function () {
  function traz(src) { return new Promise(function (ok, erro) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = erro; document.head.appendChild(s); }); }
  function conta(qual) { return function (o, n) { document.dispatchEvent(new CustomEvent('jogo', { detail: { jogo: qual, o: o, n: n } })); }; }
  function avisa(c) { c.classList.remove('abrindo'); c.querySelector('.jogo-aviso').hidden = false; }
  var v = document.querySelector('.jogo-vila'), t = document.querySelector('.jogo-torre');
  if (v) (function () {
    var espera, jogo; function prepara() { return espera || (espera = traz(v.dataset.base + 'vila.js' + v.dataset.v).then(function () { return window.vila(v, conta('vila')); }).then(function (j) { jogo = j; window.vilaJogo = j; v.classList.add('pronto'); return j; })); }
    if ('IntersectionObserver' in window) { var o = new IntersectionObserver(function (i) { if (i[0].isIntersecting) { o.disconnect(); prepara().catch(function () {}); } }, { rootMargin: '300px' }); o.observe(v); }
    v.querySelector('.jogo-vai').addEventListener('click', function () { v.classList.add('abrindo'); prepara().then(function (j) { v.classList.remove('abrindo'); j.entra(); }, function () { avisa(v); }); });
  })();
  if (t) (function () {
    var vai = t.querySelector('.jogo-vai'), tela = t.querySelector('.jogo-tela'), avisos = conta('torre'); tela.parado = true;
    function sai() { tela.parado = true; t.classList.remove('jogando'); vai.focus({ preventScroll: true }); }
    vai.addEventListener('click', function () {
      function entra() { t.classList.remove('abrindo'); t.classList.add('jogando', 'pronto'); tela.parado = false; window.TORRE.jogo.mede(); window.TORRE.jogo.comeca(); window.TORRE.jogo.foca(); avisos('comeco'); t.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
      if (window.TORRE && window.TORRE.jogo) return entra();
      t.classList.add('abrindo'); window.TORRE = { caixa: tela, conta: function (o, n) { if (o === 'sair') return sai(); avisos(o, n); } };
      traz(t.dataset.base + 'torre.js' + t.dataset.v).then(function () { if (!window.TORRE.jogo) throw 0; entra(); }).catch(function () { avisa(t); });
    });
    t.querySelector('.jogo-sai').addEventListener('click', sai);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (i) { if (t.classList.contains('jogando')) tela.parado = !i[0].isIntersecting; }).observe(tela);
  })();
  // Vila de dia e de noite: a régua corta a imagem da noite por cima da do dia
  var cena = document.querySelector('.vista-cena');
  if (cena) { var r = cena.querySelector('input'); r.disabled = false; r.addEventListener('input', function () { cena.style.setProperty('--corte', r.value + '%'); }); }
})();
