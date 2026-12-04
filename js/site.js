// site.js — CHAMANOEDIT (04/12/2026). JavaScript puro, sem biblioteca.
// O pixel e a CAPI continuam no <head> do index.html, sem mudança.

// ===================================================================
//  CONFIGURAÇÃO RÁPIDA — edite apenas estas linhas
// ===================================================================
const CHECKOUT_URL = "https://pay.hotmart.com/S99563210F?checkoutMode=10&bid=1774837879021"; // Curso CHAMANOEDIT (carrinho principal)
const WHATSAPP     = "5555996343191"; // DDI 55 + DDD 55 + número

// Vídeos de portfólio (seção "Quer editar nesse nível?").
// YouTube: { id: "ABC123", title: "Nome" }. Vimeo: { type:"vimeo", id:"123", title:"Nome", thumb:"assets/xxx.jpg" }.
const PORTFOLIO = [
  { id: "ju0zu83ZnN0", title: "Teo Hayashi" },
  { id: "HIOoLNYaPF4", title: "Valnice Milhomes" },
  { id: "XBpJJpGRH74", title: "Luca Martini" },
  { id: "RkK9FLlMVZU", title: "Bianca Franco" },
  { type: "vimeo", id: "1204831291", title: "@chamadegui", thumb: "assets/port-chamadegui.jpg" },
  { id: "mVvtRRUDADM", title: "Junia Hayashi" },
  { id: "bF_79HvhnZo", title: "Filipe Levak" },
  { id: "G-gy4DTbbCE", title: "David Miranda Neto" },
];

// Edições dos alunos (trilho na seção de provas). Thumb local em assets/aluno-XX.jpg.
const EDITS = [
  { type: "vimeo", id: "1204831886", thumb: "assets/aluno-01.jpg" },
  { type: "vimeo", id: "1204831887", thumb: "assets/aluno-02.jpg" },
  { type: "vimeo", id: "1204831885", thumb: "assets/aluno-03.jpg" },
  { type: "vimeo", id: "1204831884", thumb: "assets/aluno-04.jpg" },
  { type: "vimeo", id: "1204831909", thumb: "assets/aluno-05.jpg" },
  { type: "vimeo", id: "1204831910", thumb: "assets/aluno-06.jpg" },
  { type: "vimeo", id: "1204831912", thumb: "assets/aluno-07.jpg" },
  { type: "yt", id: "O6q6IcagV44", thumb: "assets/aluno-08.jpg" },
  { type: "yt", id: "OaR-FyYHGxA", thumb: "assets/aluno-09.jpg" },
];

// Prints dos alunos — UMA faixa, nesta ordem (04/12/2026).
// Saíram 02, 05 e 06 (largos e cortados). Entraram 10, 11 e 12, com os números
// de telefone cobertos. O alt transcreve a conversa para quem usa leitor de tela.
const PRINTS = [
  { n: 14, alt: "Mensagens de aluno: 'Cara, sinceramente, o curso mudou minha vida. Hoje consegui duplicar minha renda graças ao curso. Eu era leigo no Premiere, totalmente leigo. Aprendi tudo ali.'" },
  { n: 8,  alt: "Mensagem de aluna: 'Professor, esse foi o resultado da aula básica sobre Premiere. Eu não sabia nada do programa e já estou muito feliz com esse resultado.'" },
  { n: 10, alt: "Grupo de alunos no WhatsApp. Winycius: 'Mano, tô assim, assistindo as primeiras aulas do curso.' Biel: 'Já estou maratonando também.'" },
  { n: 1,  alt: "Mensagem de aluna: 'Passando pra te dizer que comprei teu curso, e é surreal de bom! Um dos melhores investimentos que fiz.'" },
  { n: 3,  alt: "Mensagem de aluno: 'Gui, graças a Deus eu te encontrei. Eu vi que precisava de uma segurança a mais no meu trabalho, e o seu curso me deu isso, de verdade!'" },
  { n: 12, alt: "Grupo de alunos. Daniel: 'Alguém já usou o rastreador do plugin Chama Pro? Cara, que negócio divino. Otimizou um trabalho gigantesco. Todo o plugin é bom, mas essa parte…'" },
  { n: 4,  alt: "Mensagem de aluno: 'O curso abriu minha mente pra esse mundo. Tô com 18 anos e nunca me senti tão feliz trabalhando. O curso é impecável.'" },
  { n: 11, alt: "Grupo de alunos. VB: 'Tive que comprar já ansioso pra começar a devorar as aulas. Sou filmmaker mobile, editava pelo CapCut, e sinto a necessidade de evoluir. Vamos pra cima.'" },
  { n: 7,  alt: "Mensagem de aluna: 'O pouco que já vi do curso mudou muito os vídeos que tenho feito. Fiz um vídeo hoje pra pôr em prática as dicas do curso.'" },
  { n: 13, alt: "Grupo de alunos. Daniel Carneiro: 'Hoje estou trabalhando com 2 clientes fixos, fora do meu horário de trabalho que tenho durante o dia (militar). Simples e bem feito. Meu cliente principal ganhou mais de 20k de seguidores trabalhando comigo em 3 meses, mais de 500k de visualizações.'" },
  { n: 9,  alt: "Mensagem de aluno: 'Adquiri o curso! Tá sendo incrível, parece que tô assistindo Netflix. Nível absurdo de curso.'" },
];

const MODULOS = [
  'Bem-vindo',
  'Começo — torne-se um editor de resultados',
  'Básico de Premiere',
  'Hacks de edição',
  'Inserções criativas',
  'O melhor estilo de legendas',
  'Aquele tchan que faltava',
  'Seu feed mais bonito',
  'Trabalhe como editor',
  'Bônus: como usar I.A. nos edits',
];
// ===================================================================

(function () {
  'use strict';
  const doisDigitos = (i) => String(i).padStart(2, '0');
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  // --- Botões: os do site rolam até a oferta; só o do card vai ao checkout
  document.querySelectorAll('[data-buy="main"]').forEach((a) => a.setAttribute('href', '#oferta'));
  document.querySelectorAll('[data-buy="checkout"]').forEach((a) => {
    a.setAttribute('href', CHECKOUT_URL);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
  });

  // --- Rastreio: repassa UTMs/fbclid da página para o checkout Hotmart
  // (senão toda venda chega como "Não identificada" na Hotmart). Mesmo formato do
  // /pack: chave chama_utms = query string da 1ª visita.
  (function () {
    var KEY = 'chama_utms';
    var search = window.location.search;
    if (search && search.length > 1) {
      try { sessionStorage.setItem(KEY, search); } catch (e) {}
    }
    var stored = search && search.length > 1 ? search : (function () {
      try { return sessionStorage.getItem(KEY) || ''; } catch (e) { return ''; }
    })();
    if (!stored || stored.length < 2) return;
    var incoming = new URLSearchParams(stored);
    document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(function (link) {
      try {
        var url = new URL(link.href);
        incoming.forEach(function (value, key) {
          if (!url.searchParams.has(key)) url.searchParams.set(key, value);
        });
        if (!url.searchParams.has('sck') && incoming.get('utm_source')) {
          var sck = [incoming.get('utm_source'), incoming.get('utm_medium'), incoming.get('utm_campaign')]
            .filter(Boolean).join('|').substring(0, 100);
          url.searchParams.set('sck', sck);
        }
        link.href = url.toString();
      } catch (e) {}
    });
  })();

  // --- WhatsApp (mensagem pronta)
  const waUrl = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent('Olá, vim pelo site do Chamanoedit, tenho interesse.');
  ['waFloat', 'waFooter', 'waInline'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.setAttribute('href', waUrl);
  });

  const ano = document.getElementById('year');
  if (ano) ano.textContent = new Date().getFullYear();

  // --- Tiras: a lista é duplicada para o laço fechar sem emenda
  document.querySelectorAll('.tira__trilho[data-itens]').forEach((t) => {
    const itens = t.dataset.itens.split('|').map((txt) =>
      '<span class="tira__item"><span class="tira__selo"><svg width="11" height="11"><use href="#i-estrela"/></svg></span>' + esc(txt) + '</span>').join('');
    t.innerHTML = itens + itens;
  });

  // --- Portfólio e edições
  const cardVideo = (v, proporcao) => {
    const tipo = v.type || 'yt';
    const thumb = v.thumb || (tipo === 'yt' ? 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg' : '');
    const nome = v.title || 'Edição de aluno';
    return '<button type="button" class="janela-video ' + proporcao + '" data-type="' + tipo + '" data-id="' + esc(v.id) + '" aria-label="Assistir: ' + esc(nome) + '">' +
      (thumb ? '<img src="' + esc(thumb) + '" alt="" loading="lazy" />' : '') +
      '<span class="janela-video__play"><svg aria-hidden="true"><use href="#i-play"/></svg></span>' +
      (v.title ? '<span class="janela-video__legenda">' + esc(v.title) + '</span>' : '') +
      '</button>';
  };
  const grade = document.getElementById('portfolioGrid');
  if (grade) grade.innerHTML = PORTFOLIO.map((v) => cardVideo(v, 'janela-video--9x16')).join('');
  const edits = document.getElementById('editsTrilho');
  if (edits) edits.innerHTML = EDITS.map((v) => cardVideo(v, 'janela-video--9x16')).join('');

  // --- Prints dos alunos
  const prints = document.getElementById('printsTrilho');
  if (prints) {
    prints.innerHTML = PRINTS.map((p) =>
      '<figure class="print"><img src="assets/' + (p.n >= 10 && p.n <= 12 ? 'prova-' : 'print-') + doisDigitos(p.n) + '.jpg" alt="' + esc(p.alt) + '" loading="lazy" /></figure>').join('');
  }

  // --- Módulos: esteira de 2 linhas, a de cima para a direita e a de baixo para a esquerda
  const esteira = document.getElementById('modulosEsteira');
  if (esteira) {
    const capa = (t, i) => {
      const n = doisDigitos(i + 1);
      return '<figure class="esteira__capa"><img src="assets/modulo-' + n + '.jpg" alt="Módulo ' + n + ': ' + esc(t) + '" width="640" height="360" loading="lazy" /></figure>';
    };
    const cima = MODULOS.map(capa);
    const baixo = MODULOS.map(capa).reverse();
    const linha = (itens, inverso) =>
      '<div class="esteira__linha' + (inverso ? ' esteira__linha--inversa' : '') + '">' +
        '<div class="esteira__trilho">' + itens.join('') +
        '<span class="esteira__copia" aria-hidden="true">' + itens.join('').replace(/alt="[^"]*"/g, 'alt=""') + '</span></div></div>';
    esteira.innerHTML = linha(cima, true) + linha(baixo, false);
  }

  // --- Podcast na biografia: fachada do YouTube (mesma do Chama na IA).
  // Até o clique nada vem do Google; a capa é local. No clique entra o iframe nocookie.
  document.querySelectorAll('.video-yt').forEach((caixa) => {
    const botao = caixa.querySelector('.video-yt__botao');
    const id = caixa.dataset.ytId;
    if (!botao || !id) return;
    botao.addEventListener('click', () => {
      const quadro = document.createElement('iframe');
      quadro.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
      quadro.title = caixa.dataset.ytTitulo || 'Vídeo no YouTube';
      quadro.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture';
      quadro.allowFullscreen = true;
      caixa.replaceChildren(quadro);
      caixa.classList.add('video-yt--tocando');
      quadro.focus();
    });
  });

  // --- Setas dos trilhos (prints, edições, fases)
  document.querySelectorAll('.trilho-controles').forEach((ctl) => {
    const trilho = document.getElementById(ctl.dataset.trilho);
    if (!trilho) return;
    const [ant, prox] = ctl.querySelectorAll('.trilho-seta');
    const contador = ctl.querySelector('.trilho-contador');
    const itens = () => Array.from(trilho.children);
    const atual = () => {
      const base = trilho.getBoundingClientRect().left + parseFloat(getComputedStyle(trilho).paddingLeft);
      let melhor = 0, dist = Infinity;
      itens().forEach((el, i) => {
        const d = Math.abs(el.getBoundingClientRect().left - base);
        if (d < dist) { dist = d; melhor = i; }
      });
      return melhor;
    };
    const noFim = () => trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4;
    const indice = () => (noFim() ? itens().length - 1 : atual());
    const atualizar = () => {
      const total = itens().length;
      const fim = noFim();
      const i = indice();
      if (contador) contador.textContent = (i + 1) + ' / ' + total;
      ant.disabled = trilho.scrollLeft <= 4;
      prox.disabled = fim;
    };
    const ir = (dir) => {
      const lista = itens();
      const alvo = lista[Math.max(0, Math.min(lista.length - 1, indice() + dir))];
      if (!alvo) return;
      const pad = parseFloat(getComputedStyle(trilho).paddingLeft);
      const delta = alvo.getBoundingClientRect().left - trilho.getBoundingClientRect().left - pad;
      const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      trilho.scrollTo({ left: trilho.scrollLeft + delta, behavior: suave ? 'smooth' : 'auto' });
    };
    ant.addEventListener('click', () => ir(-1));
    prox.addEventListener('click', () => ir(1));
    trilho.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(-1); }
    });
    let espera;
    trilho.addEventListener('scroll', () => {
      clearTimeout(espera);
      espera = setTimeout(atualizar, 60);
    }, { passive: true });
    window.addEventListener('resize', atualizar);
    atualizar();
  });

  // --- Topbar sólida depois do topo
  const topbar = document.querySelector('.topbar');
  const aoRolar = () => topbar && topbar.classList.toggle('topbar--solida', window.scrollY > 20);
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  // --- Revelar na entrada (uma vez)
  const alvos = document.querySelectorAll('.revelar');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    alvos.forEach((el) => el.classList.add('visivel'));
  } else {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('visivel'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    alvos.forEach((el) => io.observe(el));
  }

  // --- Lightbox (YouTube + Vimeo)
  const lb = document.getElementById('videoLightbox');
  const lbFrame = document.getElementById('lbFrame');
  const embed = (tipo, id) => tipo === 'vimeo'
    ? 'https://player.vimeo.com/video/' + id + '?autoplay=1&title=0&byline=0&portrait=0&dnt=1'
    : 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
  const abrir = (tipo, id) => {
    lbFrame.src = embed(tipo, id);
    lb.classList.add('lightbox--aberto');
    document.body.style.overflow = 'hidden';
  };
  const fechar = () => {
    lbFrame.src = '';
    lb.classList.remove('lightbox--aberto');
    document.body.style.overflow = '';
  };
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('[data-close]')) fechar(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fechar(); });
  document.querySelectorAll('[data-id][data-type]').forEach((el) =>
    el.addEventListener('click', () => abrir(el.dataset.type, el.dataset.id)));

  // --- Aula (VSL): toca no lugar e, ao rolar para fora, vira mini-player no canto
  const vsl = document.getElementById('vslPlay');
  const holder = document.getElementById('vslHolder');
  let vio = null;
  function pararVsl() {
    const w = document.getElementById('vslPlayer');
    if (w) w.replaceWith(vsl);
    holder.style.height = '';
    if (vio) { vio.disconnect(); vio = null; }
  }
  if (vsl && holder) vsl.addEventListener('click', () => {
    const w = document.createElement('div');
    w.id = 'vslPlayer';
    w.className = 'vsl-player';
    const inicio = +vsl.dataset.start;
    w.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + vsl.dataset.yt +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1' + (inicio > 0 ? '&start=' + inicio : '') +
      '" title="Aula CHAMANOEDIT" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>' +
      '<button type="button" class="vsl-fechar" aria-label="Fechar vídeo">×</button>';
    w.querySelector('.vsl-fechar').addEventListener('click', pararVsl);
    vsl.replaceWith(w);
    vio = new IntersectionObserver(([en]) => {
      const p = document.getElementById('vslPlayer');
      if (!p) return;
      if (en.isIntersecting) {
        p.classList.remove('vsl-flutuante');
        holder.style.height = '';
      } else {
        holder.style.height = holder.offsetHeight + 'px';
        p.classList.add('vsl-flutuante');
      }
    }, { threshold: 0, rootMargin: '-80px 0px 0px 0px' });
    vio.observe(holder);
  });
})();
