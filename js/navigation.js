/* Header, mega-menu, mobile drawer, footer, language switcher & brand marquee ticker */
function hdr() {
  const r = route()[0];
  const on = k => (r == k ? 'on' : '');
  $('#hd').innerHTML = `<div class="c hd"><a class="br" href="#home"><img src="${A.logo}" alt="AURA logo"${dimAttr(A.logo)}><span>AURA GLOBAL TRADE<small>HONGKONG LIMITED</small></span></a><nav aria-label="Main"><a class="${on('home')}" href="#home">${t('Home')}</a><a class="${on('about')}" href="#about">${t('About Us')}</a><div class="mm" id="mm"><a href="#products" aria-haspopup="true">${t('Products')} ▾</a><div class="mp" id="mp"></div></div><a class="${on('brands')}" href="#brands">${t('Brands')}</a><a class="${on('contact')}" href="#contact">${t('Contact')}</a></nav><div class="rt"><span class="lg">${[
    ['en', 'EN'],
    ['zh', '简体中文'],
    ['ar', 'العربية'],
  ]
    .map(x => `<button data-l="${x[0]}">${L == x[0] ? `<b>${x[1]}</b>` : x[1]}</button>`)
    .join('|')}</span><a class="btn" href="#quote">${t('Request a Quote')}</a><button class="burger" id="bg" aria-expanded="false">☰</button></div></div><div id="mb" class="c">${[
    'home|Home',
    'about|About Us',
    'brands|Brands',
    'contact|Contact',
    'quote|Request a Quote',
  ]
    .map(x => {
      const [a, b] = x.split('|');
      return `<a href="#${a}">${t(b)}</a>`;
    })
    .join('')}<details><summary>${t('Products')}</summary>${CATS.map(
    (C, i) => `<a href="#cat-${i}">${cn(C)}</a>`
  ).join('')}</details></div>`;

  const mp = $('#mp');
  let ai = 0;
  const draw = () => {
    const C = CATS[ai];
    mp.innerHTML = `<div class="mc">${CATS.map(
      (c, i) => `<a href="#cat-${i}" data-a="${i}" class="${i == ai ? 'on' : ''}">${cn(c)}</a>`
    ).join('')}</div><div class="mc" id="c2">${C[2]
      .map((S, j) => `<a href="#sub-${ai}-${j}" data-s="${j}">${sn(S)}</a>`)
      .join('')}</div><div class="mc" id="c3"></div>`;
  };
  draw();

  mp.onmouseover = e => {
    const a = e.target.closest('[data-a]'),
      s = e.target.closest('[data-s]');
    if (a && +a.dataset.a != ai) {
      ai = +a.dataset.a;
      draw();
    }
    if (s) {
      const j = +s.dataset.s,
        l = CATS[ai][2][j][2].map(k => P[k]);
      const items =
        ai < 2
          ? [...new Set(l.map(p => p.b).filter(Boolean))].map(b => [b, `#sub-${ai}-${j}`])
          : l.map(p => [p.n, '#prod-' + p.i]);
      $('#c3').innerHTML = items
        .slice(0, 14)
        .map(x => `<a href="${x[1]}">${x[0]}</a>`)
        .join('');
    }
  };

  const mm = $('#mm');
  mm.onkeydown = e => {
    if (e.key === 'Escape') mm.classList.remove('open');
    if (e.key === 'ArrowDown' || (e.key === 'Enter' && e.target == mm.firstChild))
      mm.classList.add('open');
  };
  mm.onfocusin = () => mm.classList.add('open');
  mm.onfocusout = e => {
    if (!mm.contains(e.relatedTarget)) mm.classList.remove('open');
  };

  $('#bg').onclick = () => {
    const o = $('#mb').classList.toggle('open');
    $('#bg').setAttribute('aria-expanded', o);
  };

  document.querySelectorAll('[data-l]').forEach(
    b =>
      (b.onclick = () => {
        L = b.dataset.l;
        try {
          localStorage.setItem('l', L);
        } catch (e) {}
        render();
      })
  );
}

function ftr() {
  $('#ft').innerHTML = `<div class="c"><div class="fg"><div><div class="br" style="color:#fff"><img src="${A.logo}" alt="" style="background:#fff;border-radius:8px;padding:3px" loading="lazy" decoding="async"${dimAttr(A.logo)}><span>AURA GLOBAL TRADE<small style="color:#9cc3ff">HONGKONG LIMITED</small></span></div><p>Hong Kong-based industrial sourcing, trading, import-export and logistics.</p></div><div><h4>${t('Quick Links')}</h4><a href="#home">${t('Home')}</a><a href="#about">${t('About Us')}</a><a href="#products">${t('Products')}</a><a href="#brands">${t('Brands')}</a><a href="#contact">${t('Contact Us')}</a><a href="#quote">${t('Request a Quote')}</a></div><div><h4>${t('Our Products')}</h4>${CATS.map(
    (C, i) => `<a href="#cat-${i}">${cn(C)}</a>`
  ).join('')}</div><div><h4>${t('Contact Information')}</h4><p>${CFG.addr}</p><a href="mailto:${CFG.sales}">${CFG.sales}</a><a href="mailto:${CFG.support}">${CFG.support}</a><a href="tel:+971506867855" style="direction:ltr;unicode-bidi:embed">${CFG.phone}</a><a href="https://wa.me/971506867855" target="_blank" rel="noopener">WhatsApp</a></div></div><div class="fb"><span>© 2026 ${CFG.name}. All rights reserved.</span><span>Website Developed by: R. Manjunadhan</span></div></div>`;
}

$('#tk').innerHTML = `<div class="mq s">${[...BR20, ...BR20]
  .map(b => `<span>${b} ✦</span>`)
  .join('')}</div>`;
