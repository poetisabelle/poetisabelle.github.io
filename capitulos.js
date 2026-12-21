(() => {
  const q = select => document.querySelector(select);
  const chapters = [
    ['topo','Isabelle Alves'],['numeros','Alcance'],['crescimento','Crescimento'],
    ['reels','Reels'],['trabalhos','Seleção da Isabelle'],['publico','Público'],
    ['sobre','Biografia'],['palco','Palco'],['livro','Livro'],
    ['parcerias','Parcerias'],['contato','Contato']
  ];
  const index = q('#index'), trigger = q('.chapters'), photos = q('#photos');
  chapters.forEach(([id,label]) => {
    const link = document.createElement('a');
    link.href = '#' + id;
    link.textContent = label;
    link.addEventListener('click', () => {
      index.close();
      const target = document.getElementById(id);
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    });
    index.querySelector('nav').append(link);
  });
  trigger.onclick = () => index.showModal();
  for (const el of [index,photos]) {
    el.querySelector('[data-close]').onclick = () => el.close();
    el.onclick = e => {const r=el.getBoundingClientRect(); if(e.target===el && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) el.close()};
  }
  const observer = new IntersectionObserver(([e]) => {trigger.hidden = e.intersectionRatio > .3}, {threshold:.3});
  observer.observe(q('.hero'));

  const cells = [...document.querySelectorAll('.wall .ph')];
  let current = 0;
  function preview(n) {
    current = (n + cells.length) % cells.length;
    const cell = cells[current], original = cell.querySelector('img');
    const picture = photos.querySelector('img');
    picture.alt = original.alt;
    picture.src = original.src;
    q('#counter').textContent = 'Palco   /   ' + (current+1) + ' de ' + cells.length;
    photos.querySelector('p').textContent = cell.querySelector('figcaption').textContent;
  }
  cells.forEach((cell,i) => {
    const open = document.createElement('button');
    open.className = 'zoom';
    open.setAttribute('aria-label','Ampliar foto ' + (i+1) + ' · ' + cell.querySelector('img').alt);
    open.setAttribute('aria-haspopup','dialog');
    open.onclick = () => { preview(i); photos.showModal() };
    cell.querySelector('figcaption').before(open);
  });
  q('#previous').onclick = () => preview(current-1);
  q('#next').onclick = () => preview(current+1);
  photos.addEventListener('keydown', e => {
    if(e.key === 'ArrowRight') preview(current+1);
    if(e.key === 'ArrowLeft') preview(current-1);
  });
  let startX;
  photos.querySelector('img').ontouchstart = e => {startX=e.touches[0].clientX};
  photos.querySelector('img').ontouchend = e => {
    const dx=e.changedTouches[0].clientX-startX;
    if(Math.abs(dx)>55) preview(current-Math.sign(dx));
  };

  const row=q('#rrow');
  row.dataset.reels.split(' ').filter(id => /^[A-Za-z0-9_-]{5,20}$/.test(id)).forEach((id,i) => {
    const card = document.createElement('div'), play = document.createElement('button');
    const number = String(i+1).padStart(2,'0');
    card.className = 'reel-card';
    const title = 'Reel ' + number + ' da seleção de Isabelle';
    play.setAttribute('aria-label','Carregar ' + title + ' no Instagram');
    play.innerHTML = '<span>REEL &nbsp; / &nbsp; '+number+'</span><b aria-hidden="true">▶</b><span>Assistir aqui</span>';
    const url='https://www.instagram.com/reel/'+id+'/';
    const link = document.createElement('a');
    link.href=url; link.target='_blank';link.rel='noopener';
    link.textContent='Abrir no Instagram ↗';
    link.setAttribute('aria-label',title + ' · abrir no Instagram em nova aba');
    play.onclick=()=>{
      const frame=document.createElement('iframe');
      frame.title=title;frame.src=url+'embed/';frame.allow='encrypted-media; picture-in-picture; fullscreen';
      frame.referrerPolicy='strict-origin-when-cross-origin';
      frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
      play.replaceWith(frame);
      frame.focus({preventScroll:true});
    };
    card.append(play,link);
    row.append(card);
  });
})();

