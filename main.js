(() => {
  const reels = [
    {t:"Sumir em silêncio quando não está bem", d:"30/05/2026", v:1398001, f:18046, s:21621, sh:21746, r:23581, c:1546, w:20, n:83.5, id:"DY-4qx0tI00"},
    {t:"Diminuir: a pressão para caber", d:"23/05/2026", v:724206, f:8851, s:11188, sh:10294, r:13167, c:789, w:34, n:89.1, id:"DYskvBzpasx"},
    {t:"Bicicletas no parque: fingir que está seguindo em frente", d:"11/06/2026", v:598678, f:2034, s:7537, sh:5103, r:6208, c:155, w:26, n:93.5, id:"DZc3m7FirVS", x:"Reel impulsionado"},
    {t:"Está carregando alguma pedra?", d:"19/07/2026", v:524184, f:2617, s:5173, sh:6263, r:6615, c:335, w:24, n:91.1, id:"Da_ZYO2J0aQ"},
    {t:"Presença por conveniência", d:"24/04/2026", v:497890, f:4083, s:10862, sh:9065, r:5235, c:794, w:16, n:89.3, id:"DXh6ECZCZCZ"},
    {t:"Para os meninos que tiveram que crescer antes do tempo", d:"09/03/2026", v:487302, f:7041, s:10837, sh:10200, r:8778, c:3573, w:19, n:92.5, id:"DVrvszaDRmU"},
    {t:"Leitura do livro: amor ou uso", d:"21/05/2026", v:475079, f:7344, s:8506, sh:7685, r:3954, c:581, w:14, n:86.0, id:"DYnQuhsJ5TK", x:"Com @editoraoquartodoslivros"},
    {t:"Chorar na frente de alguém é prova de confiança", d:"14/08/2026", v:433412, f:4243, s:9568, sh:21639, r:19697, c:276, w:14, n:86.1, id:"DcCnjY-xeMz"}
  ];
  const fmt = n => n.toLocaleString('pt-BR');
  const short = n => n >= 1e6 ? (n/1e6).toLocaleString('pt-BR',{maximumFractionDigits:1}) + ' mi' : Math.round(n/1e3) + ' mil';
  const $ = id => document.getElementById(id);
  const list = $('rlist');
  reels.forEach((r, i) => {
    // monta com textContent: nenhum texto vira HTML
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('aria-pressed', i === 0); b.setAttribute('aria-controls', 'panel');
    [['rd num', r.d.slice(0, 5)], ['rt', r.t], ['rv num', short(r.v)]].forEach(([c, t]) => {
      const sp = document.createElement('span'); sp.className = c; sp.textContent = t; b.appendChild(sp);
    });
    b.addEventListener('click', () => show(i));
    li.appendChild(b); list.appendChild(li);
  });
  function show(i){
    const r = reels[i];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      $('panel').animate([{opacity:.6,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
    }
    list.querySelectorAll('button').forEach((b,j) => b.setAttribute('aria-pressed', j===i));
    $('p-t').textContent = r.t; $('p-d').textContent = 'publicado em ' + r.d;
    $('p-v').textContent = fmt(r.v); $('p-f').textContent = fmt(r.f); $('p-s').textContent = fmt(r.s);
    $('p-sh').textContent = fmt(r.sh); $('p-r').textContent = fmt(r.r); $('p-c').textContent = fmt(r.c);
    $('p-w').textContent = r.w + ' s';
    $('p-n').textContent = r.n.toLocaleString('pt-BR',{minimumFractionDigits:1}) + '%';
    $('p-nb').style.transform = `scaleX(${r.n/100})`;
    $('p-l').href = `https://www.instagram.com/reel/${r.id}/`;
    $('p-x').textContent = r.x || '';
    if (matchMedia('(max-width:1024px)').matches) $('panel').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'nearest'});
  }

  // setas das faixas que deslizam para o lado
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
    const el = $(btn.dataset.scroll);
    el.scrollBy({left: btn.dataset.dir * el.clientWidth * 0.8, behavior: still.matches ? 'auto' : 'smooth'});
  }));

  // menu no celular
  const mb = document.querySelector('.menu-btn'), menu = $('menu');
  mb.addEventListener('click', () => { const o = menu.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Fechar' : 'Menu'; });
  menu.addEventListener('click', e => { if (e.target.tagName === 'A'){ menu.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.textContent = 'Menu'; }});

  // copiar e-mail
  const cp = $('copy');
  cp.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('parcerias.bellepoetisa@gmail.com'); cp.textContent = 'Endereço copiado'; }
    catch { cp.textContent = 'parcerias.bellepoetisa@gmail.com'; }
    setTimeout(() => cp.textContent = 'Copiar o endereço', 2400);
  });

  // entradas
  // revela tudo o que já entrou na tela (ou ficou para trás, como num salto pelo menu)
  let pending = [...document.querySelectorAll('.rv-in, [data-bars]')];
  const reveal = () => {
    const lim = innerHeight * 0.92;
    pending = pending.filter(e => e.getBoundingClientRect().top < lim ? (e.classList.add('on'), false) : true);
    if (!pending.length) removeEventListener('scroll', onScroll);
  };
  const onScroll = () => reveal();
  addEventListener('scroll', onScroll, {passive: true});
  addEventListener('resize', onScroll);
  reveal();
})();

(() => {
  const button = document.querySelector('.menu-btn');
  const nav = button.closest('nav');
  function closeMenu() {
    if (button.getAttribute('aria-expanded') === 'true') button.click();
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      button.focus();
    }
  });
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) closeMenu();
  });
  nav.addEventListener('focusout', e => {
    if (e.relatedTarget && !nav.contains(e.relatedTarget)) closeMenu();
  });
  matchMedia('(max-width:800px)').addEventListener('change', closeMenu);
})();
