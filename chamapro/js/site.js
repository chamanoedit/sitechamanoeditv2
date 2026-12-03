/* CHAMAPRO · landing — esteiras diagonais, vídeo de fundo, carrossel das ferramentas. Sem bibliotecas. */
{
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  document.documentElement.classList.add('js');

  // ---------- esteiras: palavra + ícone ----------
  const ICON = {
    'CHAMAPRO': 'mark', 'AGILIDADE': 'bolt', 'PRECISÃO': 'target', 'UM CLIQUE': 'click', 'MAC E WINDOWS': 'laptop',
    'SEM SAIR DO PREMIERE': 'play', 'BAIXAR': 'download', 'TRILHAS': 'music', 'EFEITOS SONOROS': 'sfx', 'SEPARAR VOZ': 'mic',
    'RESPIROS': 'breath', 'TRANSIÇÕES': 'trans', 'GUIAS': 'guide', 'EFEITOS': 'bolt', 'RASTREIO': 'track',
    'VELOCIDADE': 'bolt', 'PRATICIDADE': 'click', 'R$ 197': 'check', '1 ANO DE ACESSO': 'check', '7 DIAS DE GARANTIA': 'shield'
  };
  const TIRAS = {
    a: [{ cls: 'band-a', ang: -3, dir: 1, speed: 95, words: ['CHAMAPRO', 'AGILIDADE', 'PRECISÃO', 'UM CLIQUE', 'SEM SAIR DO PREMIERE', 'MAC E WINDOWS', 'BAIXAR', 'SEPARAR VOZ', 'RESPIROS'] }],
    b: [
      { cls: 'band-c', ang: -4, dir: 1, speed: 105, words: ['BAIXAR', 'TRILHAS', 'EFEITOS SONOROS', 'SEPARAR VOZ', 'RESPIROS', 'TRANSIÇÕES', 'GUIAS', 'EFEITOS', 'RASTREIO'] },
      { cls: 'band-a', ang: 3.5, dir: -1, speed: 90, words: ['CHAMAPRO', 'AGILIDADE', 'PRECISÃO', 'VELOCIDADE', 'PRATICIDADE', 'UM CLIQUE', 'SEM SAIR DO PREMIERE'] }
    ]
  };
  const pill = (w) => {
    const ic = ICON[w] || 'check';
    return `<span class="item"><span class="selo${ic === 'mark' ? ' mark' : ''}"><svg><use href="#i-${ic}"/></svg></span>${w}</span>`;
  };
  $$('[data-tira]').forEach((el) => {
    const bands = TIRAS[el.dataset.tira] || [];
    el.innerHTML = bands.map((b) => {
      const set = [...b.words, ...b.words, ...b.words].map(pill).join('');
      return `<div class="band ${b.cls}" data-dir="${b.dir}" data-ang="${b.ang}" style="--speed:${b.speed}s"><div class="track">${set}${set}</div></div>`;
    }).join('');
  });
  // em tela estreita a diagonal precisa de mais ângulo, senão as faixas cruzadas se escondem uma atrás da outra
  const angle = () => {
    const k = Math.min(2.4, Math.max(1, 1440 / window.innerWidth));
    $$('.band').forEach((b) => b.style.setProperty('--ang', (Number(b.dataset.ang) * k).toFixed(2) + 'deg'));
  };
  angle();
  window.addEventListener('resize', angle);

  // ---------- barra ----------
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('solid', (window.scrollY || 0) > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- entradas ----------
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
  $$('.reveal').forEach((el) => io.observe(el));

  // ---------- vídeo de fundo (assets/hero.mp4) ----------
  const hero = $('.hero'), video = $('.hero-video');
  if (video) {
    video.addEventListener('loadeddata', () => { hero.classList.add('has-video'); const pr = video.play(); if (pr && pr.catch) pr.catch(() => {}); });
  }

  // ---------- carrossel das ferramentas ----------
  const deck = $('.deck');
  if (deck) {
    const cards = $$('.card', deck), pills = $$('.pills button'), pillRow = $('.pills'), dots = $('.dots');
    dots.innerHTML = cards.map(() => '<span></span>').join('');
    const dotEls = $$('span', dots);
    let cur = -1;
    const setActive = (i) => {
      if (i === cur) return; cur = i;
      cards.forEach((c, k) => c.classList.toggle('on', k === i));
      dotEls.forEach((d, k) => d.classList.toggle('on', k === i));
      pills.forEach((p, k) => p.setAttribute('aria-selected', String(k === i)));
      const p = pills[i];
      if (p && pillRow.scrollWidth > pillRow.clientWidth) pillRow.scrollTo({ left: p.offsetLeft - (pillRow.clientWidth - p.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
    };
    const go = (i) => {
      i = (i + cards.length) % cards.length;
      const c = cards[i];
      deck.scrollTo({ left: c.offsetLeft - (deck.clientWidth - c.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
      setActive(i);
    };
    const measure = () => {
      const mid = deck.scrollLeft + deck.clientWidth / 2;
      let best = 0, dist = Infinity;
      cards.forEach((c, k) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < dist) { dist = d; best = k; } });
      setActive(best);
    };
    let pend = false;
    deck.addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; measure(); }); } }, { passive: true });
    pills.forEach((p) => p.addEventListener('click', () => go(Number(p.dataset.go))));
    $$('[data-step]').forEach((b) => b.addEventListener('click', () => go(cur + Number(b.dataset.step))));
    deck.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
    cards.forEach((c, k) => c.addEventListener('click', () => { if (k !== cur) go(k); }));
    setActive(0);

    // puxada falsa: quando a pessoa PARA de rolar com o carrossel na tela, ele dá uma puxadinha
    // pro lado e trava. No máximo 2 vezes, e nunca depois que ela já mexeu no carrossel.
    if (!reduced) {
      let tugs = 0, touched = false, timer = 0, armed = true;
      const stop = () => { touched = true; };
      deck.addEventListener('pointerdown', stop, { passive: true });
      deck.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true });
      pills.forEach((p) => p.addEventListener('click', stop));
      $$('[data-step]').forEach((b) => b.addEventListener('click', stop));
      const inView = () => {
        const r = deck.getBoundingClientRect(), vh = window.innerHeight;
        const vis = Math.min(r.bottom, vh) - Math.max(r.top, 0);
        return vis > Math.min(r.height, vh) * 0.7;
      };
      const tug = () => {
        if (touched || tugs >= 2 || !armed || !inView()) return;
        tugs++; armed = false;
        deck.classList.remove('tug'); void deck.offsetWidth; deck.classList.add('tug');
        setTimeout(() => deck.classList.remove('tug'), 1400);
      };
      // rearma quando a pessoa sai do carrossel, pra uma segunda chance na volta
      new IntersectionObserver((en) => { if (!en[0].isIntersecting) armed = true; }).observe(deck);
      const onStop = () => { clearTimeout(timer); timer = setTimeout(tug, 450); };
      window.addEventListener('scroll', onStop, { passive: true });
      onStop();
    }
  }
}
