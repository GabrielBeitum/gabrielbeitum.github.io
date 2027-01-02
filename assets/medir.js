// Medição do site, sem cookies e sem dado que identifique a pessoa. Só entra na página quando MEDIR_ID (build.py) tem o código do Umami.
// Visitas e páginas o Umami já conta. Aqui: segundos em cada parte, até onde a pessoa desceu, onde clicou e as partidas dos jogos.
(function () {
  var pagina = (location.pathname.split('/').pop() || 'index.html').replace('.html', ''), tempo = {}, fundo = 0, mexeu = Date.now(), enviado = false;
  var partes = [].slice.call(document.querySelectorAll('main .obra-passo, main section:not(.auto):not(.obra), .ig-area, .rodape')).filter(function (e) { return !e.parentNode.closest('section:not(.auto):not(.obra)'); });
  function nome(e) { if (!e) return 'topo'; if (e.dataset.parte) return e.dataset.parte; if (e.classList.contains('rodape')) return 'Rodapé'; var t = e.querySelector('h1, h2, h3'); return (t ? t.textContent : e.id || 'parte').replace(/\s+/g, ' ').trim().slice(0, 60); }
  function manda(ev, dados) { try { if (window.umami) window.umami.track(ev, dados); } catch (e) {} }
  function agora() { var m = innerHeight / 2, achou = null; partes.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.top <= m && r.bottom > m) achou = e; }); return achou; }
  ['scroll', 'pointermove', 'pointerdown', 'keydown'].forEach(function (n) { addEventListener(n, function () { mexeu = Date.now(); }, { passive: true }); });
  setInterval(function () { // só conta com a aba aberta e a pessoa presente (mexeu nos últimos 30 s)
    if (document.hidden || Date.now() - mexeu > 30000) return; var n = nome(agora()); tempo[n] = (tempo[n] || 0) + 1;
    fundo = Math.max(fundo, Math.min(100, Math.round((scrollY + innerHeight) / document.documentElement.scrollHeight * 100)));
  }, 1000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) return; var total = 0;
    Object.keys(tempo).forEach(function (k) { total += tempo[k]; if (tempo[k] > 1) manda('tempo', { pagina: pagina, parte: k, segundos: tempo[k] }); });
    if (total) manda('saida', { pagina: pagina, segundos: total, desceu: fundo }); tempo = {};
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a, button, select, summary'); if (!a) return;
    var onde = a.closest('.cabeca') ? 'Menu' : a.closest('.flutua') ? 'Botão flutuante' : nome(partes.filter(function (p) { return p.contains(a); })[0]);
    var texto = (a.getAttribute('aria-label') || a.textContent || (a.querySelector('img') || {}).alt || '').replace(/\s+/g, ' ').trim().slice(0, 60), href = a.getAttribute('href') || '';
    if (a.dataset.zap) return manda('whatsapp', { pagina: pagina, onde: onde, botao: a.dataset.zap });
    manda('clique', { pagina: pagina, onde: onde, texto: texto, para: /^mailto:/.test(href) ? 'e-mail' : href.split('?')[0].slice(0, 90) });
  }, true);
  document.addEventListener('jogo', function (e) { var d = e.detail, x = { jogo: d.jogo, acao: d.o }; if (d.n !== undefined) x.valor = d.n; manda('jogo', x); });
})();
