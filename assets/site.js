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
  // Grupos do menu: no computador abrem ao passar o mouse, com clique ou teclado; no celular já aparecem abertos
  var grupos = menu ? [].slice.call(menu.querySelectorAll('.mg')) : [];
  function abre(g, sim) { grupos.forEach(function (o) { var v = o === g && sim; o.classList.toggle('abre', v); o.firstElementChild.setAttribute('aria-expanded', v ? 'true' : 'false'); }); }
  grupos.forEach(function (g) {
    var sai = 0; g.firstElementChild.addEventListener('click', function (e) { var mouse = e.detail && g.porMouse; abre(g, mouse || !g.classList.contains('abre')); });
    g.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'mouse') return; clearTimeout(sai); g.porMouse = true; abre(g, true); });
    g.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse') return; g.porMouse = false; sai = setTimeout(function () { if (g.classList.contains('abre')) abre(g, false); }, 160); });
    g.addEventListener('focusout', function (e) { if (e.relatedTarget && !g.contains(e.relatedTarget)) abre(g, false); });
    g.addEventListener('keydown', function (e) { if (e.key === 'Escape') { abre(g, false); g.firstElementChild.focus(); } });
  });
  if (grupos.length) document.addEventListener('pointerdown', function (e) { if (!e.target.closest('.mg')) abre(null, false); });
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
    // Animação que se repete só roda enquanto o bloco está na tela
    var vista = new IntersectionObserver(function (itens) {
      itens.forEach(function (it) { it.target.classList.toggle('fora', !it.isIntersecting); });
    }, { rootMargin: '80px 0px' });
    document.querySelectorAll('.fluxo, .vitrine, .linha-fluxo, .insta, .acoes, .cta-caixa').forEach(function (el) { vista.observe(el); });
  } else {
    alvos.forEach(function (el) { el.classList.add('visto'); });
  }

  var semMovimento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Como funciona: troca entre automação e site, e o resumo marca o passo que está na tela
  var trilhas = [].slice.call(document.querySelectorAll('.trilha'));
  if (trilhas.length) {
    var escolhas = [].slice.call(document.querySelectorAll('.tr-troca button'));
    var abreTrilha = function (qual) {
      trilhas.forEach(function (t) { t.hidden = t.id !== qual; });
      escolhas.forEach(function (x) { x.setAttribute('aria-pressed', String(x.dataset.trilha === qual)); });
      marcaPasso();
    };
    var marcaPasso = function () {
      var t = trilhas.filter(function (x) { return !x.hidden; })[0], passos = t.querySelectorAll('.pp'), aqui = 0;
      passos.forEach(function (p, n) { if (p.getBoundingClientRect().top < window.innerHeight * .45) aqui = n; });
      t.querySelectorAll('.tr-barra a').forEach(function (a, n) { if (n === aqui) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
    };
    escolhas.forEach(function (x) { x.addEventListener('click', function () { abreTrilha(x.dataset.trilha); }); });
    var peloEndereco = function () { var site = /^#site(-\d)?$/.test(location.hash); abreTrilha(site ? 'site' : 'automacao'); if (/^#site-\d$/.test(location.hash)) document.querySelector(location.hash).scrollIntoView(); };
    peloEndereco();
    window.addEventListener('hashchange', function () { if (/^#(site|automacao|passo)/.test(location.hash)) peloEndereco(); });
    var esperaPasso = false;
    window.addEventListener('scroll', function () { if (esperaPasso) return; esperaPasso = true; requestAnimationFrame(function () { esperaPasso = false; marcaPasso(); }); }, { passive: true });
  }
  document.querySelectorAll('[data-ligado]').forEach(function (l) {
    var bt = l.querySelector('button');
    bt.addEventListener('click', function () { bt.textContent = l.classList.toggle('pausado') ? l.dataset.b2 : l.dataset.b; });
  });

  // Fluxo em movimento: as etapas acendem e a conversa aparece junto. A ordem vem de data-seq (n = etapa, m = mensagem).
  document.querySelectorAll('.demo').forEach(function (demo) {
    var abas = [].slice.call(demo.querySelectorAll('[role="tab"]'));
    var paineis = [].slice.call(demo.querySelectorAll('.demo-painel'));
    var relogio = null, ativo = 0;

    function para() {
      clearTimeout(relogio);
      paineis.forEach(function (p) {
        p.classList.remove('rodando', 'acabou');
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
        if (k >= seq.length) { p.classList.add('acabou'); return; }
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
    function traz(k) { telas.forEach(function (t) { var img = t.children[k]; if (img.dataset.src) { img.srcset = img.dataset.srcset; img.src = img.dataset.src; img.removeAttribute('data-src'); } }); }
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

  // A planilha que vira CRM e planner: anda sozinha enquanto está na tela, duas voltas. Com o ponteiro num atalho, mostra aquele.
  document.querySelectorAll('.vira').forEach(function (v) {
    var portas = [].slice.call(v.querySelectorAll('.vira-portas a')), ordem = ['planilha', 'crm', 'planner'], tempo = [2800, 3600, 3600];
    var atual = 0, trocas = 0, naTela = false, preso = false, relogio = null;
    function mostra(c) { v.dataset.cena = c; atual = ordem.indexOf(c); portas.forEach(function (p) { p.classList.toggle('on', p.dataset.cena === c); }); }
    function anda() {
      clearTimeout(relogio);
      if (semMovimento || preso || !naTela || document.hidden || trocas >= 5) return;
      relogio = setTimeout(function () { trocas++; mostra(ordem[(atual + 1) % 3]); anda(); }, tempo[atual]);
    }
    if (semMovimento) mostra('crm');
    portas.forEach(function (p) {
      function prende() { preso = true; clearTimeout(relogio); mostra(p.dataset.cena); }
      function solta() { var f = portas.indexOf(document.activeElement); preso = f >= 0; if (preso) mostra(portas[f].dataset.cena); else anda(); }
      p.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') prende(); }); p.addEventListener('pointerleave', solta);
      p.addEventListener('focus', prende); p.addEventListener('blur', solta);
    });
    document.addEventListener('visibilitychange', anda);
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (itens) { naTela = itens[itens.length - 1].isIntersecting; anda(); }, { threshold: .5 }).observe(v.querySelector('.vira-palco'));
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
      if (semMovimento || cena.classList.contains('viva')) { velha.replaceWith(nova); return; }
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

  // Página inicial: a automação que se conecta nó por nó. A rolagem vira andamento (0 na abertura, 1 a 7 nos passos); a câmera vai de um nó ao outro, o fio se desenha e o conteúdo do nó aparece.
  var auto = document.querySelector('.auto');
  if (auto) (function () {
    var palco = auto.querySelector('.auto-palco'), mesa = auto.querySelector('.auto-mesa'), svg = auto.querySelector('.auto-fios'), nos = [].slice.call(auto.querySelectorAll('.an')), itens = nos.map(function (n) { return [].slice.call(n.querySelectorAll('[data-p]')); });
    var passos = [].slice.call(auto.querySelectorAll('.auto-passo')), textos = passos.map(function (e) { return e.firstElementChild; }), emPe = window.matchMedia('(max-aspect-ratio: 19/20)');
    // onde cada nó fica na mesa: deitado (computador) e em pé (celular). Os fios: de, para, lado de saída, lado de chegada
    var LUGAR = { pc: [[0, 250], [372, 250], [744, 250], [744, 540], [372, 540], [0, 540], [744, 0]], cel: [[0, 0], [340, 0], [340, 275], [340, 540], [0, 540], [0, 845], [0, 275]] };
    var FIOS = { pc: [[0, 1, 'd', 'e'], [1, 2, 'd', 'e'], [2, 3, 'b', 'c'], [3, 4, 'e', 'd'], [4, 5, 'e', 'd'], [2, 6, 'c', 'b']], cel: [[0, 1, 'd', 'e'], [1, 2, 'b', 'c'], [2, 3, 'b', 'c'], [3, 4, 'e', 'd'], [4, 5, 'b', 'c'], [2, 6, 'e', 'd']] };
    var L = 272, topoTxt = 0, caixas = [], fios = [], meio = [], larg = 1, alto = 1, tudo = [0, 0, 1, 1], alvo = 0, p = -1, rodando = false, NS = 'http://www.w3.org/2000/svg', FIM = passos.length - 1, chega = semMovimento ? 1 : 0;
    auto.classList.add('anda');
    function poe(e, n, v) { var g = e.guarda || (e.guarda = {}); if (g[n] === v) return; g[n] = v; if (n.charAt(0) === '-') e.style.setProperty(n, v); else e.style[n] = v; } // só escreve o que mudou
    function lim(x) { return x < 0 ? 0 : x > 1 ? 1 : x; } function suave(x) { x = lim(x); return x * x * (3 - 2 * x); }
    function novo(tipo, classe) { var e = document.createElementNS(NS, tipo); e.setAttribute('class', classe); svg.appendChild(e); return e; }
    function mede() {
      var modo = emPe.matches ? 'cel' : 'pc', y = window.scrollY; larg = palco.clientWidth; alto = palco.clientHeight; svg.textContent = '';
      caixas = nos.map(function (n, k) { var q = LUGAR[modo][k]; n.style.left = q[0] + 'px'; n.style.top = q[1] + 'px'; return [q[0], q[1], L, n.offsetHeight]; });
      tudo = [0, 0, Math.max.apply(0, caixas.map(function (c) { return c[0] + c[2]; })), Math.max.apply(0, caixas.map(function (c) { return c[1] + c[3]; }))];
      function ponto(c, lado) { return lado === 'd' ? [c[0] + c[2], c[1] + 38] : lado === 'e' ? [c[0], c[1] + 38] : lado === 'b' ? [c[0] + c[2] / 2, c[1] + c[3]] : [c[0] + c[2] / 2, c[1]]; }
      fios = FIOS[modo].map(function (f) {
        var a = ponto(caixas[f[0]], f[2]), b = ponto(caixas[f[1]], f[3]), d = 'M' + a + 'C' + (f[2] === 'b' || f[2] === 'c' ? [a[0], (a[1] + b[1]) / 2] + ' ' + [b[0], (a[1] + b[1]) / 2] : [(a[0] + b[0]) / 2, a[1]] + ' ' + [(a[0] + b[0]) / 2, b[1]]) + ' ' + b;
        var fundo = novo('path', 'f0'), linha = novo('path', 'f1'), brilho = novo('circle', 'brilho'), luz = novo('circle', 'luz'); [fundo, linha].forEach(function (e) { e.setAttribute('d', d); }); brilho.setAttribute('r', 13); luz.setAttribute('r', 6);
        var t = linha.getTotalLength(); linha.style.strokeDasharray = t + ' ' + (t + 20); return { linha: linha, luz: luz, brilho: brilho, t: t, para: f[1], anda: anda(linha, t) };
      });
      meio = passos.map(function (e, k) { var r = e.getBoundingClientRect(); return k ? r.top + y + (r.height - alto) / 2 : 0; }); topoTxt = textos[0].firstElementChild.getBoundingClientRect().top + (getComputedStyle(textos[0]).position === 'fixed' ? 0 : y); p = -1; vai();
    }
    function camera(k) { // [centro x, centro y, escala] de cada parada
      var pe = emPe.matches, areaL = pe ? larg - 40 : larg * .53, areaA = pe ? alto * .47 : alto * .8, c = caixas[k - 1];
      if (pe && !k) { var teto = 76, chao = Math.max(teto + 120, topoTxt - 18), e = Math.min(areaL / tudo[2], (chao - teto) / tudo[3]); return [tudo[2] / 2, tudo[3] / 2, e, (teto + chao) / 2]; } // no celular, a abertura cabe acima do título
      if (k === 0 || k === FIM) return [tudo[2] / 2, tudo[3] / 2, Math.min(areaL / tudo[2], areaA / tudo[3])];
      if (k === 3) { var o = caixas[6], x0 = Math.min(c[0], o[0]), x1 = Math.max(c[0], o[0]) + L, y0 = Math.min(c[1], o[1]), h = Math.max(c[1] + c[3], o[1] + o[3]) - y0; return [(x0 + x1) / 2, y0 + h / 2, Math.min(areaL / (x1 - x0), areaA / h, 1.5)]; }
      return [c[0] + L / 2, c[1] + c[3] / 2, Math.min(areaL * (pe ? .86 : .62) / L, areaA / c[3], pe ? 1.35 : 1.75)];
    }
    function pinta() {
      var abre = 1 - suave(p / .45), nasce = function (i) { return abre * suave((chega - i * .115) / .2); }, k = Math.min(FIM - 1, Math.floor(p)), a = camera(k), b = camera(k + 1), m = suave(p - k), pe = emPe.matches, s = Math.exp(Math.log(a[2]) + (Math.log(b[2]) - Math.log(a[2])) * m) * (1 - (k && k < FIM - 1 ? .16 * Math.sin(Math.PI * m) : 0)), x = a[0] + (b[0] - a[0]) * m, y = a[1] + (b[1] - a[1]) * m;
      var t0 = a[3] || alto * (pe ? .355 : .54), t1 = b[3] || alto * (pe ? .355 : .54), ty = t0 + (t1 - t0) * m; mesa.style.transform = 'translate(' + ((pe ? larg / 2 : larg * .7) - x * s).toFixed(1) + 'px,' + (ty - y * s).toFixed(1) + 'px) scale(' + s.toFixed(4) + ')';
      nos.forEach(function (n, i) {
        var q = i === 6 ? 2.35 : i, v = Math.max(nasce(i), suave((p - q - .4) / .4)); poe(n, '--v', v.toFixed(2));
        itens[i].forEach(function (e, j) { var o = Math.max(nasce(i + .4 + j * .3), suave((p - q - .55 - j * .13) / .14)); poe(e, 'opacity', o.toFixed(2)); poe(e, 'transform', o < 1 ? 'translateY(' + ((1 - o) * 10).toFixed(1) + 'px)' : ''); });
      });
      fios.forEach(function (f, i) {
        var q = i === 5 ? 3.02 : i + 1.22, o = Math.max(nasce(i === 5 ? 5.3 : i + .6), lim((p - q) / .4)); if (o === f.o) return; f.o = o; var z = f.linha.getPointAtLength(f.t * o); f.linha.style.strokeDashoffset = (f.t * (1 - o)).toFixed(1); f.linha.style.opacity = o ? 1 : 0;
        [f.luz, f.brilho].forEach(function (e) { e.setAttribute('cx', z.x); e.setAttribute('cy', z.y); e.style.opacity = o > 0 && o < 1 ? 1 : 0; });
      });
      textos.forEach(function (e, i) { var d = Math.abs(p - i), o = lim(pe ? (.46 - d) / .14 : (.56 - d) / .22); if (i === FIM && p >= i) o = 1; poe(e, 'opacity', o.toFixed(3)); poe(e, 'visibility', o ? '' : 'hidden'); });
    }
    // A mesa vive sozinha, sem depender da rolagem (dono, 01/01/2027: "parecem travadas na area inicial"): ao abrir, a automação se monta; depois, uma luz leva a mensagem de nó em nó, sem parar.
    // Só transform e opacity, para não redesenhar a mesa. Com movimento reduzido, a mesa já nasce pronta e os nós só se acendem, um por vez.
    function anda(linha, t) { var q = []; for (var i = 0; i <= 14; i++) { var z = linha.getPointAtLength(t * i / 14); q.push({ transform: 'translate(' + z.x.toFixed(1) + 'px,' + z.y.toFixed(1) + 'px)', opacity: i && i < 14 ? 1 : 0 }); } return q; }
    function acende(i) { if (nos[i].halo && nos[i].halo.animate) nos[i].halo.animate([{ opacity: 0 }, { opacity: 1, offset: .25 }, { opacity: 0 }], { duration: 1100, easing: 'ease-out' }); }
    function vive() {
      var bola = document.createElement('i'), vista = true, volta = 0, n = 0; bola.className = 'auto-bola'; mesa.appendChild(bola);
      nos.forEach(function (e) { e.halo = document.createElement('i'); e.halo.className = 'an-halo'; e.appendChild(e.halo); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (i) { vista = i[0].isIntersecting; }).observe(auto);
      if (chega < 1) { var ini = 0; requestAnimationFrame(function monta(a) { ini = ini || a; chega = Math.min(1, (a - ini) / 2600); if (p < .5) pinta(); if (chega < 1) requestAnimationFrame(monta); }); }
      function segue(ms) { setTimeout(passa, ms); }
      function passa() {
        if (!vista || document.hidden || chega < 1 || rodando && p > .1) return segue(300);
        var k = Math.round(p), todos = k === 0 || k === FIM, rota = !todos ? [k - 2] : volta % 3 === 2 ? [0, 1, 5] : [0, 1, 2, 3, 4], f;
        if (n >= rota.length) { n = 0; volta++; return segue(todos ? 900 : 1300); }
        if (!n) acende(todos ? 0 : k - 1); f = fios[rota[n++]]; if (!f || f.o < 1 || !bola.animate) return segue(700);
        if (semMovimento) { acende(f.para); return segue(900); }
        bola.animate(f.anda, { duration: 620, easing: 'cubic-bezier(.45,.05,.4,1)' }).onfinish = function () { acende(f.para); segue(240); };
      }
      segue(400);
    }
    function passo() { p += (alvo - p) * (semMovimento ? 1 : .16); if (Math.abs(alvo - p) < .002) p = alvo; pinta(); if (p !== alvo) requestAnimationFrame(passo); else rodando = false; }
    function vai() {
      var y = window.scrollY, k = 0; while (k < FIM && y >= meio[k + 1]) k++;
      alvo = k === FIM ? FIM : k + Math.max(0, (y - meio[k]) / (meio[k + 1] - meio[k])); if (p < 0) { p = alvo; return pinta(); }
      if (p !== alvo && !rodando) { rodando = true; requestAnimationFrame(passo); }
    }
    vive();
    window.addEventListener('scroll', vai, { passive: true }); window.addEventListener('resize', mede); window.addEventListener('load', mede); if (document.fonts && document.fonts.ready) document.fonts.ready.then(mede); mede();
  })();

  // Aba Sites: o site se monta conforme a página desce. Aqui a rolagem vira andamento (0 na abertura, 1 a 8 nos passos), os textos aparecem e somem
  // e, sem 3D, a foto de cada passo troca. A cena lê o mesmo andamento em `montagem.andamento()`.
  var mundo = document.querySelector('.mundo'), montagem = document.querySelector('.obra');
  if (montagem) (function () {
    var passos = [].slice.call(montagem.querySelectorAll('.obra-passo')), textos = passos.map(function (e) { return e.firstElementChild; }), caixa = montagem.querySelector('.obra-fotos'), fotos = [].slice.call(caixa.children), meio = [], fim = 0, alto = 1, ultimo = '', filme = null, emPe = window.matchMedia('(max-aspect-ratio: 19/20)');
    montagem.classList.add('anda');
    // Qual site se monta: sorteado a cada visita entre os de exemplo, sem repetir na mesma aba até passar por todos. A pessoa pode escolher outro na abertura. Para ver um deles: sites.html?site=academia
    var sites = {}; try { sites = JSON.parse(montagem.querySelector('.obra-sites').textContent); } catch (e) {}
    var nomes = Object.keys(sites), pedido = (window.location.search.match(/[?&]site=([a-z]+)/) || [])[1], escolhe = montagem.querySelector('.obra-escolhe'), lista = escolhe && escolhe.querySelector('select');
    var fimTxt = textos[passos.length - 1].querySelector('p'), fimLink = textos[passos.length - 1].querySelector('a[href*="exemplos/"]'), botao = [textos[6].querySelector('h2'), textos[6].querySelector('p')], padrao = [fimTxt.textContent, fimLink.getAttribute('href'), botao[0].textContent, botao[1].textContent];
    var novo = nomes.length && window.createImageBitmap && window.fetch && Blob.prototype.arrayBuffer; // navegador antigo fica na estética, a única com uma foto por passo
    function sorteia() {
      var vistos = [], outro = function (n) { return n !== montagem.site; }; try { vistos = JSON.parse(sessionStorage.getItem('obra-vistos')) || []; } catch (e) {}
      var faltam = nomes.filter(function (n) { return vistos.indexOf(n) < 0; }).filter(outro); if (!faltam.length) { vistos = vistos.slice(-1); faltam = nomes.filter(function (n) { return n !== vistos[0]; }).filter(outro); }
      var n = faltam[Math.floor(Math.random() * faltam.length)]; try { sessionStorage.setItem('obra-vistos', JSON.stringify(vistos.concat(n))); } catch (e) {} return n;
    }
    function veste() { // os textos que mudam de um site para o outro
      var este = sites[montagem.site]; if (!este) return; var b = este.botao || padrao.slice(2);
      fimTxt.textContent = padrao[0].replace(sites.estetica.quem, este.quem); fimLink.setAttribute('href', padrao[1].replace('estetica', montagem.site)); botao[0].textContent = b[0]; botao[1].textContent = b[1];
      if (montagem.site !== 'estetica') fotos.splice(1).forEach(function (f) { f.remove(); }); // as fotos dos passos são da estética: aqui fica a da abertura até o 3D ou os quadros chegarem
    }
    montagem.site = !novo ? 'estetica' : sites[pedido] ? pedido : sorteia(); veste();
    montagem.troca = function (n) {
      montagem.site = sites[n] ? n : sorteia(); montagem.outros = 0; veste(); ultimo = '';
      if (filme) { filme.fim(); montagem.filme(pacotesDe); } pinta();
      if (window.cenaMonta) { window.cenaMonta(); setTimeout(function () { if (mundo && !mundo.classList.contains('viva')) montagem.filme(5); }, 1200); } // o 3D se refaz com o outro site; se demorar, os quadros prontos entram antes
    };
    if (novo && lista) { lista.value = sites[pedido] ? pedido : ''; escolhe.hidden = false; lista.addEventListener('change', function () { montagem.troca(lista.value); }); }
    function mede() {
      alto = window.innerHeight; var y = window.scrollY;
      meio = passos.map(function (e, k) { var r = e.getBoundingClientRect(); fim = r.bottom + y - alto; return k ? r.top + y + (r.height - alto) / 2 : r.top + y; }); if (!montagem.classList.contains('obra-ini')) meio[0] = 0;
      ultimo = ''; pinta();
    }
    montagem.andamento = function () {
      var y = window.scrollY, k = 0; while (k < meio.length - 1 && y >= meio[k + 1]) k++;
      return [k === meio.length - 1 ? k : k + Math.max(0, (y - meio[k]) / (meio[k + 1] - meio[k])), Math.max(0, (y - fim) / alto)];
    };
    function traz(k) { var f = fotos[k]; if (!f) return; var i = f.lastElementChild, s = f.firstElementChild; if (i.dataset.src) { s.srcset = s.dataset.srcset; i.src = i.dataset.src; i.removeAttribute('data-src'); } }
    function pinta() {
      var a = montagem.andamento(), p = a[0], s = a[1], agora = p.toFixed(3) + ' ' + s.toFixed(3) + (p ? '' : ' ' + window.scrollY); if (agora === ultimo) return; ultimo = agora;
      textos.forEach(function (e, k) { var d = Math.abs(p - k), o = Math.max(0, Math.min(1, emPe.matches ? (.46 - d) / .14 : (.56 - d) / .22)); if (k === passos.length - 1 && p >= k) o = 1; if (!k && meio[0]) o *= Math.max(0, Math.min(1, (window.scrollY - meio[0] + alto * .3) / (alto * .25))); e.style.opacity = o.toFixed(3); e.style.visibility = o ? '' : 'hidden'; });
      [mundo, caixa].forEach(function (e) { if (e) e.style.setProperty('--lado', Math.max(0, Math.min(1, (passos.length - 1 - p) * 1.4)).toFixed(3)); });
      if (mundo && mundo.classList.contains('viva')) return;
      if (filme) filme.vai(p); var k = Math.min(Math.round(p), fotos.length - 1); traz(k); if (!filme) traz(k + 1); fotos.forEach(function (f, n) { f.classList.toggle('on', n === k); }); caixa.style.transform = s ? 'translateY(' + (-s * 100).toFixed(2) + '%)' : ''; caixa.style.visibility = s > 1 ? 'hidden' : '';
    }
    window.addEventListener('scroll', pinta, { passive: true }); window.addEventListener('resize', mede); window.addEventListener('load', mede);
    if (mundo) mundo.addEventListener('cena:parou', function () { ultimo = ''; pinta(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(mede); montagem.mede = mede; mede();

    // Sem o 3D ao vivo (aparelho sem placa de vídeo, lento, ou navegador que derrubou a cena), a mesma animação passa em quadros prontos, no ritmo da rolagem.
    // Os quadros chegam em pacotes, do geral para o detalhe: com os primeiros já dá para ver a montagem inteira, e os outros vão deixando o movimento liso.
    var POR_PASSO = 16, pacotesDe;
    montagem.filme = function (quantos) {
      pacotesDe = quantos; if (filme || !window.createImageBitmap || !window.fetch || !Blob.prototype.arrayBuffer) return;
      var nome = emPe.matches ? 'cel' : 'pc', base = fotos[0].lastElementChild.getAttribute('src'), total = (passos.length - 1) * POR_PASSO, blobs = [], prontos = {}, usados = [], pacote = 0, pacotes = quantos || 5, abertos = {}, tela = document.createElement('canvas'), x = tela.getContext('2d', { alpha: false }), p = montagem.andamento()[0], alvo = p, rodando = false, naTela = -1, vivo = true;
      tela.className = 'obra-filme';
      function perto(n) { for (var d = 0; d <= total; d++) { if (blobs[n - d]) return n - d; if (blobs[n + d]) return n + d; } return -1; }
      function mostra(n, img) {
        if (!vivo) return; if (tela.width !== img.width) { tela.width = img.width; tela.height = img.height; } x.drawImage(img, 0, 0); naTela = n;
        if (!tela.parentNode) { caixa.appendChild(tela); tela.offsetWidth; tela.classList.add('on'); }
      }
      function desenha() {
        var n = perto(Math.round(p * POR_PASSO)); if (n < 0 || n === naTela) return; if (prontos[n]) return mostra(n, prontos[n]); if (abertos[n]) return;
        abertos[n] = 1; createImageBitmap(blobs[n]).then(function (img) {
          delete abertos[n]; prontos[n] = img; usados.push(n); if (usados.length > 14) { var v = usados.shift(); if (prontos[v].close) prontos[v].close(); delete prontos[v]; }
          var q = perto(Math.round(p * POR_PASSO)); if (q === n || Math.abs(n - q) < Math.abs(naTela - q)) mostra(n, img); if (q !== n) desenha();
        }, function () { delete abertos[n]; delete blobs[n]; });
      }
      function passo() { p += (alvo - p) * (semMovimento ? 1 : .22); if (Math.abs(alvo - p) < .004) p = alvo; desenha(); if (p !== alvo && vivo) requestAnimationFrame(passo); else rodando = false; }
      function busca() { // cinco pacotes (cena3d/junta-filme.py): o primeiro traz um quadro a cada 16, e os seguintes os do meio. Cada pacote é uma imagem WebP atrás da outra, e cada uma diz o próprio tamanho
        if (!vivo || pacote >= pacotes) return;
        var salto = POR_PASSO >> pacote, n = pacote ? salto : 0, anda = pacote ? salto * 2 : salto;
        fetch(base.replace('monta-0.webp', 'monta-filme-' + montagem.site + '-' + nome + '-' + pacote++ + '.webp')).then(function (r) { if (!r.ok) throw r.status; return r.blob(); }).then(function (b) {
          return b.arrayBuffer().then(function (c) {
            for (var v = new DataView(c), de = 0; de + 8 < c.byteLength; n += anda) { var t = 8 + v.getUint32(de + 4, true); t += t & 1; blobs[n] = b.slice(de, de + t, 'image/webp'); de += t; }
            if (!rodando) desenha();
          });
        }).catch(function () {}).then(busca);
      }
      filme = { vai: function (q) { alvo = q; if (!rodando) { rodando = true; requestAnimationFrame(passo); } }, fim: function () { vivo = false; tela.remove(); filme = null; } };
      busca();
    };
    montagem.semFilme = function () { if (filme) { filme.fim(); ultimo = ''; } };
    var virou = function () { if (filme) { filme.fim(); montagem.filme(pacotesDe); } }; emPe.addEventListener ? emPe.addEventListener('change', virou) : emPe.addListener(virou);
  })();

  // Cenário do fundo: escurece ao descer a página
  if (mundo) {
    var antes = '', desce = function () { var o = document.querySelector('.obra'), v = (o && o.andamento ? Math.min(1, o.andamento()[1]) : Math.min(1, window.scrollY / (window.innerHeight * .8))).toFixed(3); if (v !== antes) mundo.style.setProperty('--desce', antes = v); };
    window.addEventListener('scroll', desce, { passive: true }); desce();
  }

  // 3D ao vivo: só depois que a página abriu, e só quando o aparelho aguenta. Ele se monta e se mexe em fios separados (assets/cena.js), um para o fundo e um para os objetos;
  // aqui ficam só os recados: tamanho, rolagem, ponteiro. Sem placa de vídeo, o fundo vira um vídeo do mesmo cenário, a montagem do site passa em quadros prontos e os objetos ficam na imagem parada.
  (function () {
    var rede = navigator.connection || {}, eu = document.querySelector('script[src*="assets/site.js"]');
    // A montagem da aba Sites é o conteúdo da página e só anda com a rolagem da pessoa: ela aparece sempre. Onde o 3D não entra, vão os quadros prontos (menos quadros se a internet pede economia)
    // Na inicial é sempre assim (dono, 29/12/2026): preparar o 3D no meio da rolagem congelava a página na passagem da automação para o site.
    var poupa = rede.saveData || /2g/.test(rede.effectiveType || ''), aObra = document.querySelector('.obra'), soQuadros = !!aObra && aObra.classList.contains('obra-ini');
    var perto = function (faz) { // na inicial, a montagem do site vem depois da automação: só carrega quando a pessoa se aproxima
      if (!aObra || !aObra.classList.contains('obra-ini') || !window.IntersectionObserver) return faz();
      var olho = new IntersectionObserver(function (v) { if (v[0].isIntersecting) { olho.disconnect(); faz(); } }, { rootMargin: '450% 0px' }); olho.observe(aObra);
    };
    if (aObra && aObra.filme && (semMovimento || poupa || soQuadros)) { var comeca = function () { aObra.filme(poupa ? 3 : 5); }; var quando = function () { perto(comeca); }; document.readyState === 'complete' ? quando() : window.addEventListener('load', quando); }
    if (!document.querySelector('[data-cena]') || semMovimento || poupa || soQuadros || !eu) return;
    var filme = function () {
      var obra = document.querySelector('.obra'); if (obra) return obra.filme && obra.filme(5);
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

    var fios = {}, cenas = {}, numero = 0, pedidos = {}, acabou = false;
    // As imagens da montagem saem daqui, já como arquivo, e vão prontas para o fio da cena
    var pasta = function (arq) { var u = eu.getAttribute('src'); return u.slice(0, u.indexOf('site.js')) + arq + (u.match(/\?v=.*/) || [''])[0]; };
    var busca = function (nomes, onde) { var o = {}; return Promise.all(nomes.map(function (n) { return fetch(pasta(onde.replace('*', n))).then(function (r) { if (!r.ok) throw r.status; return r.blob(); }).then(function (b) { o[n] = b; }); })).then(function () { return o; }); };
    function fundoDaMontagem(el, mt) {
      el.cena = { espera: 1 };
      var site = mt.site, onde = '3d/monta-' + site;
      Promise.all([busca(['pecas', 'foto', 'cel'], onde + '-*.webp'), fetch(pasta(onde + '.json')).then(function (r) { if (!r.ok) throw r.status; return r.json(); })]).then(function (o) { el.cena = null; if (!acabou && mt.isConnected && mt.site !== site) return fundoDaMontagem(el, mt); o[0].dados = mt.dados = o[1]; if (!acabou && mt.isConnected) monta(el, mt, o[0]); }, function () { el.cena = null; el.dataset.parou = '1'; el.dispatchEvent(new CustomEvent('cena:parou')); });
    }
    function monta(el, mt, pecas) {
      if (!mt && el.dataset.cena === 'mundo' && (mt = document.querySelector('.obra')) && mt.andamento) return fundoDaMontagem(el, mt);
      var id = ++numero, tipo = el.dataset.cena, fundo = tipo === 'mundo', fio = fios[fundo] || (fios[fundo] = novoFio()), tela = document.createElement('canvas'), limpa = [], naTela = true;
      var manda = function (faz, v) { fio.postMessage({ id: id, faz: faz, v: v }); };
      var pede = function (faz, v) { return new Promise(function (ok) { var n = ++numero; pedidos[n] = ok; manda(faz, faz === 'quadro' ? [v, n] : n); }); };
      var ouve = function (alvo, nome, f) { alvo.addEventListener(nome, f, { passive: true }); limpa.push(function () { alvo.removeEventListener(nome, f); }); };
      var ver = function () { manda('ver', naTela && !document.hidden); };
      tela.className = fundo ? 'mundo-tela' : 'tri-tela'; tela.setAttribute('aria-hidden', 'true');
      var fora = tela.transferControlToOffscreen(); el.appendChild(tela);
      var tomada = function () { var m = document.querySelector('[data-tomada]'); return m ? m.dataset.tomada : 'geral'; };
      fio.postMessage({ id: id, faz: 'monta', tela: fora, o: {
        tipo: tipo, forca: window.cenaForca, w: el.clientWidth, h: el.clientHeight, dpr: window.devicePixelRatio || 1, ver: !document.hidden, y: window.scrollY, alt: document.documentElement.scrollHeight,
        tomada: tomada(), tom: (function (e) { return ['--noite', '--fundo-2'].map(function (n) { return e.getPropertyValue(n).trim(); }); })(getComputedStyle(document.documentElement)), monta: mt ? mt.andamento() : null, pecas: pecas, objeto: el.dataset.objeto, zoom: +el.dataset.zoom || 1, todos: tipo === 'objeto' && !!el.closest('.escolha')
      } }, [fora]);
      var c = cenas[id] = {
        el: el, fundo: fundo, monta: mt || null, site: mt && mt.site,
        fim: function (avisa) { limpa.forEach(function (f) { f(); }); delete cenas[id]; el.classList.remove('viva'); el.cena = null; tela.remove(); if (avisa) { el.dataset.parou = '1'; el.dispatchEvent(new CustomEvent('cena:parou')); } },
        tomada: function () { if (fundo) manda('tomada', tomada()); }
      };
      el.cena = {
        troca: function (nome, lado) { manda('troca', [nome, lado]); }, para: function () { manda('para'); }, liga: function () { manda('liga'); },
        quadro: function (t) { return pede('quadro', t); }, estado: function () { return pede('estado'); }
      };
      c.solta = function () { manda('solta'); c.fim(); };
      ouve(document, 'visibilitychange', ver);
      var ro = new ResizeObserver(function (i) { var r = i[0].contentRect; if (r.width && r.height) manda('mede', [Math.round(r.width), Math.round(r.height)]); }); ro.observe(el); limpa.push(function () { ro.disconnect(); });
      var ponto = function (e) { var dedo = e.pointerType === 'touch'; if (fundo || !dedo) manda('ponto', [e.clientX / window.innerWidth * 2 - 1, 1 - e.clientY / window.innerHeight * 2, dedo]); };
      ouve(window, 'pointermove', ponto);
      if (fundo) {
        var alt = document.documentElement.scrollHeight, rola = function () {
          manda('rola', [window.scrollY, alt]); if (!mt || !mt.isConnected) return;
          var a = mt.andamento(); manda('andamento', a);
          if (!mt.outros && a[0] > 3) { mt.outros = 1; busca(mt.dados.outros, 'projetos/site-*-960.webp').then(function (o) { manda('outros', o); }, function () {}); }
        };
        var rp = new ResizeObserver(function () { alt = document.documentElement.scrollHeight; rola(); }); rp.observe(document.body); limpa.push(function () { rp.disconnect(); });
        ouve(window, 'pointerdown', ponto); ouve(window, 'scroll', rola);
      } else {
        var io = new IntersectionObserver(function (i) { naTela = i[i.length - 1].isIntersecting; ver(); }, { rootMargin: '60px' }); io.observe(el); limpa.push(function () { io.disconnect(); });
      }
    }
    function semCena() { acabou = true; Object.keys(fios).forEach(function (k) { fios[k].terminate(); }); Object.keys(cenas).forEach(function (k) { cenas[k].fim(true); }); filme(); }
    function novoFio() {
      var f = new Worker(eu.getAttribute('src').replace('site.js', 'cena.js')); f.onerror = semCena;
      f.onmessage = function (e) {
        var d = e.data, c = cenas[d.id]; if (d.sem) return semCena(); if (!c) return;
        if (d.pronto) requestAnimationFrame(function () { requestAnimationFrame(function () { if (!cenas[d.id]) return; c.el.classList.add('viva'); if (c.monta) setTimeout(function () { if (c.el.classList.contains('viva')) c.monta.semFilme(); }, 1400); }); });
        if (d.parou) c.fim(true);
        if ((d.pronto || d.parou) && c.fundo) objetos();
        if (d.n && pedidos[d.n]) { pedidos[d.n](d.estado); delete pedidos[d.n]; }
      };
      return f;
    }
    function novos(quais) { document.querySelectorAll(quais).forEach(function (el) { if (!acabou && el.clientWidth && !el.cena && !el.dataset.parou) monta(el); }); }
    function objetos() { novos('[data-cena]:not([data-cena="mundo"])'); }
    // Um de cada vez: os objetos só começam quando o fundo já está na tela. Chamar de novo (a prévia troca de página sem recarregar) solta as cenas que saíram e monta as novas.
    var abre = function () {
      if (acabou || !window.Worker || !window.ResizeObserver || !HTMLCanvasElement.prototype.transferControlToOffscreen) return semCena();
      Object.keys(cenas).forEach(function (k) { var c = cenas[k]; c.el.isConnected && (!c.fundo || c.monta === document.querySelector('.obra') && (!c.monta || c.monta.site === c.site)) ? c.tomada() : c.solta(); });
      try { novos('[data-cena="mundo"]'); if (!mundo || mundo.classList.contains('viva') || mundo.dataset.parou) objetos(); } catch (e) { semCena(); }
    };
    // Espera a entrada da página terminar: o fundo já está na tela como imagem, e ninguém percebe a troca.
    // Na aba Sites, se o 3D não aparecer logo, a montagem já começa nos quadros prontos, e o 3D assume quando chegar.
    var carrega = function () { if (aObra && aObra.filme) setTimeout(function () { if (!mundo.classList.contains('viva')) aObra.filme(5); }, 1200); if (window.cenaMonta) return window.cenaMonta(); window.cenaMonta = abre; abre(); };
    var espera = function () { setTimeout(function () { window.requestIdleCallback ? requestIdleCallback(carrega, { timeout: 800 }) : carrega(); }, 700); }, comecaCena = function () { perto(espera); };
    document.readyState === 'complete' ? comecaCena() : window.addEventListener('load', comecaCena);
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
    var ajusta = function () { flutua.classList.toggle('mostra', window.scrollY > window.innerHeight * 0.8 && !perto.size && !(montagem && montagem.andamento()[1] < .5)); };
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
