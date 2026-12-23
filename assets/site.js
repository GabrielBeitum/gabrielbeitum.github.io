// gabrielbeitum.ai — menu, animações de entrada e a sequência de cards.
(function () {
  var cabeca = document.querySelector('.cabeca');
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');

  if (burger && menu) {
    burger.addEventListener('click', function () {
      var aberto = menu.classList.toggle('aberto');
      burger.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      burger.setAttribute('aria-label', aberto ? 'Fechar o menu' : 'Abrir o menu');
    });
  }
  if (cabeca) {
    var marca = function () { cabeca.classList.toggle('rolou', window.scrollY > 8); };
    marca();
    window.addEventListener('scroll', marca, { passive: true });
  }

  // Entrada dos blocos quando aparecem na tela
  var alvos = document.querySelectorAll('.reveal, .fluxo, .celular, .relat, .cena');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) {
        if (it.isIntersecting) { it.target.classList.add('visto'); obs.unobserve(it.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    alvos.forEach(function (el) { obs.observe(el); });
  } else {
    alvos.forEach(function (el) { el.classList.add('visto'); });
  }

  var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Fluxo em movimento: as etapas acendem e a conversa aparece junto. A ordem vem de data-seq (n = etapa, m = mensagem).
  document.querySelectorAll('.demo').forEach(function (demo) {
    var abas = [].slice.call(demo.querySelectorAll('[role="tab"]'));
    var paineis = [].slice.call(demo.querySelectorAll('.demo-painel'));
    var relogio = null, ativo = 0;

    function para() {
      clearTimeout(relogio);
      paineis.forEach(function (p) {
        p.classList.remove('rodando');
        p.querySelectorAll('.on, .agora').forEach(function (e) { e.classList.remove('on', 'agora'); });
        var nome = p.querySelector('.cel-nome small');
        if (nome && nome.dataset.texto) nome.textContent = nome.dataset.texto;
      });
    }
    function roda() {
      para();
      if (semMovimento) return;
      var p = paineis[ativo];
      var etapas = p.querySelectorAll('.no'), msgs = p.querySelectorAll('.msg');
      var nome = p.querySelector('.cel-nome small');
      if (nome && !nome.dataset.texto) nome.dataset.texto = nome.textContent;
      var seq = p.dataset.seq.split(' '), k = 0;
      p.classList.add('rodando');
      (function passo() {
        var antes = p.querySelector('.agora');
        if (antes) antes.classList.remove('agora');
        if (k >= seq.length) return;
        var item = seq[k], num = +item.slice(1), espera = 800;
        k++;
        if (item[0] === 'n') { etapas[num].classList.add('on', 'agora'); }
        else { msgs[num].classList.add('on'); espera = 1150; }
        var prox = seq[k];
        var digita = !!prox && prox[0] === 'm' && msgs[+prox.slice(1)].classList.contains('atendente');
        if (nome) nome.textContent = digita ? 'digitando…' : nome.dataset.texto;
        relogio = setTimeout(passo, espera);
      })();
    }
    function abre(k, foco) {
      ativo = k;
      abas.forEach(function (a, i) { a.setAttribute('aria-selected', i === k ? 'true' : 'false'); a.tabIndex = i === k ? 0 : -1; });
      paineis.forEach(function (p, i) { p.hidden = i !== k; });
      if (foco) abas[k].focus();
      roda();
    }
    abas.forEach(function (a, i) {
      a.addEventListener('click', function () { abre(i); });
      a.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); abre((i + d + abas.length) % abas.length, true); }
      });
    });
    demo.querySelector('.demo-de-novo').addEventListener('click', roda);
    if (!semMovimento && 'IntersectionObserver' in window) {
      var olho = new IntersectionObserver(function (itens) {
        if (itens.some(function (i) { return i.isIntersecting; })) { olho.disconnect(); roda(); }
      }, { threshold: 0.35 });
      olho.observe(demo);
    }
  });

  // Abertura: o site de exemplo rola sozinho; ao fim, passa para o próximo. Para depois de uma volta ou quando a pessoa escolhe.
  document.querySelectorAll('.vitrine').forEach(function (v) {
    var faixa = v.querySelector('.vit-troca'), botoes = [].slice.call(faixa.querySelectorAll('button'));
    var telas = [].slice.call(v.querySelectorAll('.vit-tela'));
    var link = v.querySelector('.vit-pe a'), voltas = 0, manual = false, atual = -1, pedido = 0;
    function traz(k) { telas.forEach(function (t) { var img = t.children[k]; if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); } }); }
    function marca(k) {
      botoes.forEach(function (b, i) { b.setAttribute('aria-pressed', i === k ? 'true' : 'false'); });
      link.setAttribute('href', botoes[k].dataset.abre);
      faixa.style.setProperty('--x', botoes[k].offsetLeft + 'px'); faixa.style.setProperty('--l', botoes[k].offsetWidth + 'px');
      faixa.scrollTo({ left: botoes[k].offsetLeft - 24, behavior: semMovimento || atual < 0 ? 'auto' : 'smooth' });
    }
    // O site novo entra pelo lado e o antigo sai por trás, parado na altura em que estava.
    function troca(k) {
      var antes = atual; atual = k;
      telas.forEach(function (t) {
        t.style.setProperty('--lado', k > antes ? 1 : -1);
        [].forEach.call(t.children, function (img, i) {
          img.classList.remove('entra', 'sai');
          if (i !== k && i !== antes) img.classList.remove('rola');
          img.classList.toggle('on', i === k);
          if (i === k) { img.removeAttribute('aria-hidden'); img.classList.remove('rola'); void img.offsetWidth; img.classList.add('rola'); } else img.setAttribute('aria-hidden', 'true');
        });
        if (antes < 0 || semMovimento) { if (antes >= 0) t.children[antes].classList.remove('rola'); return; }
        t.children[antes].classList.add('sai'); t.children[k].classList.add('entra');
      });
    }
    function mostra(k) {
      if (k === atual) return;
      var este = ++pedido; traz(k); marca(k);
      var prontas = telas.map(function (t) { return t.children[k].decode ? t.children[k].decode().catch(function () {}) : null; });
      var limite = new Promise(function (ok) { setTimeout(ok, 1200); });
      Promise.race([Promise.all(prontas), limite]).then(function () { if (este === pedido) troca(k); });
      setTimeout(function () { traz((k + 1) % botoes.length); }, 2500);
    }
    function todas() { botoes.forEach(function (b, i) { traz(i); }); }
    faixa.addEventListener('pointerenter', todas, { once: true }); faixa.addEventListener('focusin', todas, { once: true });
    botoes.forEach(function (b, i) { b.addEventListener('click', function () { manual = true; mostra(i); }); });
    telas.forEach(function (t, n) {
      t.addEventListener('animationend', function (e) {
        if (e.animationName === 'vit-sai') e.target.classList.remove('sai', 'rola');
        if (e.animationName === 'vit-entra') e.target.classList.remove('entra');
        if (n || e.animationName !== 'vit-rola' || !e.target.classList.contains('on') || manual || ++voltas > botoes.length) return;
        mostra((atual + 1) % botoes.length);
      });
    });
    // No celular, dá para passar o dedo de lado
    var palco = v.querySelector('.vit-palco'), x0 = 0, y0 = 0;
    palco.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    palco.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      manual = true; mostra((atual + (dx < 0 ? 1 : -1) + botoes.length) % botoes.length);
    }, { passive: true });
    window.addEventListener('resize', function () { if (atual >= 0) marca(atual); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (atual >= 0) marca(atual); });
    atual = -1; troca(0); marca(0); setTimeout(function () { traz(1); }, 2500);
  });

  // Automações: cada tarefa traz o seu objeto. Sem JavaScript, a lista leva direto para a página de cada uma.
  document.querySelectorAll('.escolha').forEach(function (v) {
    var links = [].slice.call(v.querySelectorAll('.esc-lista a')), fichas = [].slice.call(v.querySelectorAll('.esc-ficha'));
    var lista = v.querySelector('.esc-lista'), cena = v.querySelector('.tri'), palco = v.querySelector('.esc-palco');
    var atual = 0, manual = false, visivel = true, relogio = null, voltas = 0;
    function endereco(k) { return cena.querySelector('.tri-foto').getAttribute('src').replace(/3d\/[\w-]+\.webp/, '3d/' + links[k].dataset.id + '.webp'); }
    function foto(k, lado) {
      var velha = cena.querySelector('.tri-foto:not(.sai)'), nova = velha.cloneNode();
      nova.src = endereco(k); nova.classList.remove('entra');
      cena.querySelectorAll('.tri-foto.sai').forEach(function (i) { i.remove(); });
      if (semMovimento || cena.cena) { velha.replaceWith(nova); return; }
      cena.style.setProperty('--lado', lado); velha.classList.remove('entra'); velha.classList.add('sai'); nova.classList.add('entra');
      cena.insertBefore(nova, velha); velha.addEventListener('animationend', function () { velha.remove(); });
    }
    function mostra(k) {
      if (k === atual) return;
      var lado = k > atual ? 1 : -1; if (Math.abs(k - atual) === links.length - 1) lado = -lado;
      links[atual].removeAttribute('aria-current'); links[k].setAttribute('aria-current', 'true');
      fichas[atual].hidden = true; fichas[atual].classList.remove('chega');
      fichas[k].hidden = false; fichas[k].style.setProperty('--lado', lado); fichas[k].classList.add('chega');
      atual = k; cena.dataset.objeto = links[k].dataset.id; foto(k, lado);
      if (cena.cena) cena.cena.troca(links[k].dataset.id, lado);
      if (lista.scrollWidth > lista.clientWidth) lista.scrollTo({ left: links[k].offsetLeft - 24, behavior: semMovimento ? 'auto' : 'smooth' });
      agenda();
    }
    function agenda() {
      clearTimeout(relogio); if (manual || semMovimento || !visivel) return;
      relogio = setTimeout(function () { if (document.hidden) return agenda(); if (++voltas > links.length) return; mostra((atual + 1) % links.length); }, 5200);
    }
    function escolhe(k) { manual = true; clearTimeout(relogio); mostra((k + links.length) % links.length); }
    links.forEach(function (a, k) {
      a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); escolhe(k); });
      a.addEventListener('keydown', function (e) { var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0; if (d) { e.preventDefault(); escolhe(k + d); links[atual].focus({ preventScroll: true }); } });
    });
    v.addEventListener('pointerover', function (e) { if (e.target.closest('.esc-palco') && e.pointerType !== 'touch') clearTimeout(relogio); });
    palco.addEventListener('pointerleave', agenda);
    var x0 = 0, y0 = 0;
    palco.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    palco.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) escolhe(atual + (dx < 0 ? 1 : -1));
    }, { passive: true });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (i) { visivel = i[0].isIntersecting; agenda(); }, { threshold: .3 }).observe(palco);
    fichas[0].classList.add('chega'); agenda();
  });

  // Cenário do fundo: escurece ao descer a página
  var mundo = document.querySelector('.mundo');
  if (mundo) {
    var desce = function () { mundo.style.setProperty('--desce', Math.min(1, window.scrollY / (window.innerHeight * .8)).toFixed(3)); };
    window.addEventListener('scroll', desce, { passive: true }); desce();
  }

  // 3D ao vivo: só depois que a página carregou, e só quando o aparelho aguenta.
  // Senão, o fundo vira um vídeo do mesmo cenário e os objetos ficam na imagem parada.
  (function () {
    var rede = navigator.connection || {}, eu = document.querySelector('script[src*="assets/site.js"]');
    if (!document.querySelector('[data-cena]') || semMovimento || rede.saveData || /2g/.test(rede.effectiveType || '') || !eu) return;
    var filme = function () {
      if (!mundo || mundo.querySelector('video')) return;
      var v = document.createElement('video'), cel = window.matchMedia('(max-aspect-ratio: 4/5)').matches;
      v.muted = v.loop = v.autoplay = v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.tabIndex = -1;
      v.addEventListener('playing', function () { mundo.classList.add('filme'); });
      [['mp4', 'video/mp4'], ['webm', 'video/webm']].forEach(function (f) {
        var o = document.createElement('source'); o.type = f[1]; o.src = eu.getAttribute('src').replace('site.js', '3d/mundo' + (cel ? '-cel.' : '.') + f[0]); v.appendChild(o);
      });
      mundo.appendChild(v);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    };
    if (mundo) mundo.addEventListener('cena:parou', filme);
    // Computador sem placa de vídeo desenha o 3D no processador e trava a página: nem baixa.
    var temPlaca = function () {
      if (window.cenaForca) return true;
      var g = window.WebGL2RenderingContext && document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return false;
      var i = g.getExtension('WEBGL_debug_renderer_info'), nome = String(g.getParameter(i ? i.UNMASKED_RENDERER_WEBGL : g.RENDERER)), x = g.getExtension('WEBGL_lose_context');
      if (x) x.loseContext();
      return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(nome);
    };
    var carrega = function () {
      if (window.cenaMonta) return window.cenaMonta();
      if (!temPlaca()) return filme();
      var s = document.createElement('script'); s.src = eu.getAttribute('src').replace('site.js', 'cena.js'); s.onerror = filme; document.body.appendChild(s);
    };
    var espera = function () { window.requestIdleCallback ? requestIdleCallback(carrega, { timeout: 1200 }) : setTimeout(carrega, 250); };
    document.readyState === 'complete' ? espera() : window.addEventListener('load', espera);
  })();

  // Página Exemplos: filtro por área
  document.querySelectorAll('.gal-filtro').forEach(function (f) {
    var botoes = f.querySelectorAll('button'), itens = f.nextElementSibling.children;
    botoes.forEach(function (b) {
      b.addEventListener('click', function () {
        botoes.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        [].forEach.call(itens, function (li) { li.hidden = !!b.dataset.mostra && li.dataset.grupo !== b.dataset.mostra; li.classList.add('visto'); });
      });
    });
  });

  // Demonstração de CRM: abre a ficha do contato e passa para a próxima etapa
  document.querySelectorAll('.crm').forEach(function (crm) {
    var etapas = crm.dataset.etapas.split('|'), proximos = crm.dataset.proximos.split('|'), funil = crm.querySelector('.crm-funil'), cols = [].slice.call(crm.querySelectorAll('.crm-col'));
    var nomes = [].slice.call(crm.querySelectorAll('[data-ficha]')), fichas = [].slice.call(crm.querySelectorAll('.crm-ficha'));
    function abre(k) {
      nomes.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.ficha === String(k) ? 'true' : 'false'); });
      fichas.forEach(function (f) { f.hidden = f.id !== 'crm-ficha-' + k; });
    }
    nomes.forEach(function (b) { b.addEventListener('click', function () { abre(b.dataset.ficha); }); });
    fichas.forEach(function (f) {
      var k = f.id.replace('crm-ficha-', ''), passa = f.querySelector('.crm-passa');
      passa.addEventListener('click', function () {
        var nova = (+f.dataset.etapa + 1) % etapas.length, li = crm.querySelector('[data-ficha="' + k + '"]').parentNode;
        f.dataset.etapa = nova; f.querySelector('.crm-prox').textContent = proximos[nova];
        cols[nova].querySelector('ul').prepend(li);
        li.classList.remove('chegou'); void li.offsetWidth; li.classList.add('chegou');
        cols.forEach(function (c) { c.querySelector('.crm-n').textContent = c.querySelectorAll('li').length; });
        var h = document.createElement('li'), q = document.createElement('span');
        q.textContent = 'Agora'; h.append(q, 'Passou para “' + etapas[nova] + '”.'); f.querySelector('ol').prepend(h);
        passa.textContent = 'Passar para “' + etapas[(nova + 1) % etapas.length] + '”';
        funil.scrollTo({ left: cols[nova].offsetLeft - funil.offsetLeft - 16, behavior: semMovimento ? 'auto' : 'smooth' });
      });
    });
  });

  // Sistemas: cada botão mostra uma tela; no primeiro toque, as outras já começam a carregar
  document.querySelectorAll('.sis-telas').forEach(function (t) {
    var botoes = [].slice.call(t.querySelectorAll('.sis-abas button'));
    botoes.forEach(function (b) {
      b.addEventListener('click', function () {
        t.querySelectorAll('img').forEach(function (i) { i.loading = 'eager'; });
        var de = botoes.findIndex(function (o) { return o.getAttribute('aria-pressed') === 'true'; });
        t.style.setProperty('--lado', botoes.indexOf(b) >= de ? 1 : -1);
        botoes.forEach(function (o) {
          o.setAttribute('aria-pressed', o === b ? 'true' : 'false');
          document.getElementById(o.getAttribute('aria-controls')).hidden = o !== b;
        });
        var f = b.parentNode; f.scrollTo({ left: b.offsetLeft - f.offsetLeft - 24, behavior: semMovimento ? 'auto' : 'smooth' });
      });
    });
  });

  // Botão flutuante: aparece depois da primeira tela e some quando já há um botão de contato à vista
  var flutua = document.querySelector('.flutua');
  if (flutua && 'IntersectionObserver' in window) {
    var perto = new Set();
    var ajusta = function () { flutua.classList.toggle('mostra', window.scrollY > window.innerHeight * 0.8 && !perto.size); };
    var vigia = new IntersectionObserver(function (itens) {
      itens.forEach(function (i) { if (i.isIntersecting) perto.add(i.target); else perto.delete(i.target); });
      ajusta();
    });
    document.querySelectorAll('.cta-caixa, .ig-area, .rodape').forEach(function (e) { vigia.observe(e); });
    window.addEventListener('scroll', ajusta, { passive: true });
  }

  // Área do Instagram: as capas entram deslizando quando a faixa aparece
  var ig = document.querySelector('.ig-area');
  if (ig && 'IntersectionObserver' in window && !semMovimento) {
    ig.classList.add('espera');
    new IntersectionObserver(function (i, o) { if (i[0].isIntersecting) { ig.classList.remove('espera'); o.disconnect(); } }, { threshold: .25 }).observe(ig);
  }

  // Sequência de cards (Como funciona)
  var trilho = document.querySelector('.stories');
  if (trilho) {
    var cards = trilho.querySelectorAll('.story');
    var pontos = document.querySelectorAll('.pontos i');
    var setas = document.querySelectorAll('.seta-ctrl');
    var atual = function () {
      var melhor = 0, dist = Infinity, base = trilho.getBoundingClientRect().left;
      cards.forEach(function (c, i) {
        var d = Math.abs(c.getBoundingClientRect().left - base - parseFloat(getComputedStyle(trilho).paddingLeft));
        if (d < dist) { dist = d; melhor = i; }
      });
      if (trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4) melhor = Math.max(melhor, cards.length - 1);
      return melhor;
    };
    var pinta = function () {
      var i = atual();
      pontos.forEach(function (p, k) { p.classList.toggle('ativo', k === i); });
      setas.forEach(function (s) {
        var dir = Number(s.getAttribute('data-dir'));
        s.disabled = dir < 0 ? trilho.scrollLeft < 4 : trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4;
      });
    };
    var passo = function (dir) {
      var largura = cards[0].getBoundingClientRect().width + parseFloat(getComputedStyle(trilho).columnGap || 0);
      trilho.scrollBy({ left: dir * largura, behavior: 'smooth' });
    };
    setas.forEach(function (s) { s.addEventListener('click', function () { passo(Number(s.getAttribute('data-dir'))); }); });
    trilho.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); passo(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); passo(-1); }
    });
    trilho.addEventListener('scroll', function () { window.requestAnimationFrame(pinta); }, { passive: true });
    window.addEventListener('resize', pinta);
    pinta();
  }
})();
