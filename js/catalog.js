/* Page section builders & route views (Home, About, Products, Categories, Brands, Contact, Quote) */
const rotH = (c, imgs) =>
  `<div class="rot ${c}">${imgs
    .map(
      i =>
        `<img src="${ph(i)}" alt="Illustrative industrial scene" loading="lazy" decoding="async"${dimAttr(ph(i))}>`
    )
    .join('')}</div>`;

const trusted = () =>
  CFG.showTrusted
    ? `<section class="sec"><div class="c"><h2 style="text-align:center">${t('Trusted By')}</h2><div style="overflow:hidden;margin-top:30px"><div class="tb">${[...A.tb, ...A.tb]
        .map(
          (s, i) =>
            `<div><img src="${s}" alt="" loading="lazy" decoding="async"${dimAttr(s)}>${TB[i % 12]}</div>`
        )
        .join('')}</div></div></div></section>`
    : '';

const stats = () =>
  `<section class="sec nvb"><div class="c"><h2 style="text-align:center;margin-bottom:40px">${t('Our Company in Numbers')}</h2><div class="st">${CFG.stats
    .map(
      s =>
        `<div><b data-to="${s[0]}" data-p="+">0</b><span>${L === 'zh' ? s[2] : s[1]}</span></div>`
    )
    .join('')}</div></div></section>`;

const divCards = () =>
  CATS.map(
    (C, i) =>
      `<a class="card rv" style="transition-delay:${i * 0.12}s" href="#cat-${i}"><div class="im"><img src="${A.cat[i]}" alt="${C[0]}" loading="lazy" decoding="async"${dimAttr(A.cat[i])}></div><h3>${cn(C)}</h3><p>${C[2].length} ${L === 'zh' ? '个子类' : 'subcategories'}</p></a>`
  ).join('');

const FEAT = BD[0].filter(b => LGM[b]).slice(0, 32);

const brandCar = () =>
  `<div style="overflow:hidden"><div class="tb" style="gap:20px;animation-duration:55s">${[
    ...FEAT,
    ...FEAT,
  ]
    .map(
      b =>
        `<a href="#brands" class="bd" style="min-width:170px">${lg(b)}<span>${b}</span></a>`
    )
    .join('')}</div></div>`;

const cta = () =>
  `<section class="sec cta" style="background-image:url(${ph(11)})"><div class="c"><h2>${t("Let's Build Better Connections.")}</h2><p>From industrial machinery and essential components to specialized sourcing requirements, AURA GLOBAL TRADE is here to help you explore the products and connections your business needs.</p><p><b>Tell us what you're looking for. Let's explore the possibilities together.</b></p><br>${ru('#quote', t('Get a Quote'))}</div></section>`;

const band = (id, lab, h, p, im) =>
  `<section class="sec ${id == 'vis' ? '' : 'alt'}"><div class="c ab" style="${
    id == 'vis' ? '' : 'direction:rtl'
  }"><div style="direction:ltr"><div class="lab">${lab}</div><h2>${h}</h2><p class="rtx" style="font-size:1.1rem" data-i="${id}"></p></div><div style="direction:ltr">${rotH('big', im)}</div></div></section>`;

const pcard = p =>
  `<div class="card rv"><a href="#prod-${p.i}"><div class="im"><img src="${A.prod[p.i]}" alt="${p.n}" loading="lazy" decoding="async"${dimAttr(A.prod[p.i])}></div><h3>${p.n}</h3></a><p>${
    p.b ? p.b + ' · ' : ''
  }${CATS[p.c][2][p.s][0]}</p><div class="pr"><a href="#prod-${p.i}">${t('View Details')}</a><a href="#quote" data-q="${p.i}">${t('Request a Quote')}</a></div></div>`;

const hit = (p, q) =>
  (p.n + ' ' + CATS[p.c][0] + ' ' + CATS[p.c][2][p.s][0] + ' ' + p.b)
    .toLowerCase()
    .includes(q.toLowerCase());

const gridP = l =>
  l.length
    ? `<div class="g4">${l.map(pcard).join('')}</div>`
    : '<p class="msg">No matching products found. Try another term or <a href="#quote" style="color:var(--rb);font-weight:700">request a quote</a>.</p>';

const waForm = tb =>
  `<form class="fm card" id="wf" style="padding:26px" ${
    tb == 'wa' ? '' : 'hidden'
  } novalidate><h3 style="margin:0">Connect With Us on WhatsApp</h3><p style="margin:0;color:#5a6b86">Share your sourcing inquiry and continue the conversation directly through WhatsApp.</p><label>${t('Full Name')} *<input name="n" required></label><label>WhatsApp Number (with country code) *${PH()}</label><label>Message preview<textarea name="b" rows="3">Hello AURA GLOBAL TRADE, I would like to inquire about your industrial products and sourcing services. Please contact me regarding my requirements.</textarea></label><label>Additional Message (Optional)<textarea name="m" rows="3"></textarea></label><div class="er"></div><button class="btn">${t('Continue to WhatsApp')} →</button><div class="msg">WhatsApp opens with your message prepared. You confirm sending inside WhatsApp.</div></form>`;

const R = {};

R.home = () => `<section class="hero"><div class="c hg"><div><div class="lab">GLOBAL INDUSTRIAL SOURCING & TRADE</div><h1>${
  L != 'en'
    ? t('Connecting Industries. Creating Global Opportunities.')
    : 'Connecting <em>Industries.</em> Creating <em>Global Opportunities.</em>'
}</h1><div class="tw" id="tw" aria-live="off"></div>${ru('#products', t('Explore Products'))} <a class="btn o" href="#contact">${t('Contact Us')} →</a></div>
<div class="sl hs" role="region" aria-roledescription="carousel" aria-label="Product divisions"><div class="tr" id="tr">${[
  ...A.hero,
  A.hero[0],
]
  .map((s, i) => {
    const s800 = s.replace('.webp', '-800.webp');
    const prio = i === 0 ? ' fetchpriority="high"' : '';
    return `<a href="${
      i % 7 < 6 ? '#cat-' + (i % 7) : '#products'
    }" draggable="false"><img src="${s}" srcset="${s800} 800w, ${s} 1280w" sizes="(max-width:1000px) 100vw, 60vw" alt="${
      i % 7 < 6 ? CATS[i % 7][0] : 'Global industrial trade'
    }" draggable="false" decoding="async"${prio}${dimAttr(s)}></a>`;
  })
  .join('')}</div><button class="ar l" id="pv" aria-label="Previous">‹</button><button class="ar r" id="nx" aria-label="Next">›</button><div class="dots" id="dt">${A.hero
  .map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`)
  .join('')}</div></div></div></section>
${trusted()}
<section class="sec alt"><div class="c ab"><div><div class="lab">ABOUT AURA GLOBAL TRADE</div><h2>${t('Beyond Products. Building Global Connections.')}</h2><p>AURA GLOBAL TRADE HONGKONG LIMITED is a Hong Kong-based industrial sourcing and trading company focused on connecting businesses with machinery, components, equipment, and specialized industrial supplies.</p><p>From mechanical and electrical products to hydraulic systems, valves, laboratory instruments, and paper-industry materials, we aim to simplify industrial procurement through communication, sourcing support, and logistics coordination.</p><p><b>Connecting businesses, products, and opportunities across borders.</b></p>${ru('#about', t('Know More'))}</div>
<div class="col" id="ac"><div class="xp"><b data-to="${CFG.years}" data-p="+">0</b><span>${t('Years of Experience')}</span></div>${rotH('big', [1, 2, 3, 5])}<div class="rot sm">${[
  4, 8, 9,
]
  .map(
    i =>
      `<img src="${ph(i)}" alt="Illustrative industrial scene" loading="lazy" decoding="async"${dimAttr(ph(i))}>`
  )
  .join('')}</div></div></div></section>
${stats()}
<section class="sec"><div class="c"><div class="rv" style="text-align:center;max-width:720px;margin:0 auto 40px"><h2>${t('Our Products')}</h2><h3 style="color:var(--rb);font-size:1.15rem">Industrial Solutions Across Every Essential Sector.</h3><p>Explore our range of industrial products, equipment, and specialized components, organized to help you find the right solutions for your business requirements.</p></div><div class="gr">${divCards()}</div></div></section>
<section class="sec alt"><div class="c"><div style="text-align:center;margin-bottom:30px"><div class="lab">GLOBAL INDUSTRIAL BRANDS</div><h2>${t('World-Class Brands. One Global Connection.')}</h2></div>${brandCar()}<div style="text-align:center;margin-top:30px">${ru('#brands', t('Explore All Brands'))}</div></div></section>
${cta()}`;

R.about = () => `<section class="hero"><div class="c hg"><div><h1>${t('Beyond Products. Building Global Connections.')}</h1><p>AURA GLOBAL TRADE HONGKONG LIMITED connects industrial businesses with product sourcing and international trading opportunities. With a focus on diverse industrial requirements, the company brings together equipment, components, and specialized supplies across multiple sectors.</p><p>Our activities encompass sourcing, trading, import-export, and logistics coordination, helping customers explore practical procurement options across global markets.</p><div class="tw" id="tw" style="min-height:3.4em;font-weight:600;color:var(--rb)"></div></div><div class="col" style="padding:0">${rotH('sl', [3, 5, 4])}</div></div></section>${stats()}
<section class="sec"><div class="c"><h2 style="text-align:center">${t('What We Do')}</h2><div class="g4" style="margin-top:30px">${SV.map(
  (s, i) =>
    `<div class="card rv" style="padding:26px;transition-delay:${i * 0.1}s"><div style="font-size:2rem;color:var(--rb)">${s[1]}</div><h3 style="padding:8px 0">${t(s[0])}</h3><p style="padding:0">${s[2]}</p></div>`
).join('')}</div></div></section>${trusted()}
${band('vis', t('Our Vision'), 'Connecting Industries Across Global Markets.', 'To build meaningful connections between businesses and industrial opportunities by making global sourcing and product access more approachable.', [nw(8), nw(6), 3, 5])}${band('mis', t('Our Mission'), 'Making Industrial Sourcing Simpler.', 'To support businesses with a diverse range of industrial products, clear communication, responsive sourcing assistance, and international trade coordination.', [nw(0), nw(1), 4, 7])}
<section class="sec"><div class="c"><div style="text-align:center;margin-bottom:34px"><h2>${t('Why Choose Aura')}</h2><p><b>Your Link Between Industrial Needs and Global Supply Opportunities.</b></p></div><div class="g5">${WH.map(
  (w, i) =>
    `<div class="card rv" style="transition-delay:${i * 0.1}s"><div class="im" style="aspect-ratio:4/3"><img src="${ph(w[1])}" alt="Illustrative scene" loading="lazy" decoding="async"${dimAttr(ph(w[1]))}></div><h3>${w[0]}</h3><p>${w[2]}</p></div>`
).join('')}</div></div></section>
${cta()}`;

R.products = () =>
  `<section class="sec alt"><div class="c"><h1>${t('Explore Our Industrial Products')}</h1><p>Find machinery, components, equipment, and specialized industrial supplies across our product divisions.</p><input class="sr" id="ps" placeholder="Search products, categories, brands, or models..." aria-label="Search"><div id="pr"><div class="gr">${divCards()}</div></div></div></section>`;

R.cat = i => {
  const C = CATS[i];
  return `<section class="sec alt"><div class="c">${bcr([['Products', '#products'], [C[0]]])}<h1>${cn(C)}</h1><div class="gr">${C[2]
    .map((S, j) => {
      const imgSrc = S[2].length ? A.prod[S[2][0]] : A.cat[i];
      return `<a class="card rv" href="#sub-${i}-${j}"><div class="im" style="aspect-ratio:16/10"><img src="${imgSrc}" alt="${S[0]}" loading="lazy" decoding="async"${dimAttr(imgSrc)}></div><h3>${sn(S)}</h3><p>${S[2].length} ${L === 'zh' ? '个产品' : 'listings'}</p></a>`;
    })
    .join('')}</div></div></section>`;
};

R.sub = (i, j) => {
  const C = CATS[i],
    S = C[2][j],
    l = S[2].map(k => P[k]),
    bs = [...new Set(l.map(p => p.b).filter(Boolean))];
  return `<section class="sec alt"><div class="c">${bcr([
    ['Products', '#products'],
    [C[0], '#cat-' + i],
    [S[0]],
  ])}<h1>${sn(S)}</h1>${
    i < 2 && bs.length
      ? `<div id="chips"><button class="chip on" data-b="">All manufacturers</button>${bs
          .map(b => `<button class="chip" data-b="${b}">${b}</button>`)
          .join('')}</div>`
      : ''
  }<div id="pl">${
    l.length
      ? gridP(l)
      : '<p class="msg">Listings for this subcategory are being prepared. <a href="#quote" style="color:var(--rb);font-weight:700">Request a quote</a> for your requirement.</p>'
  }</div></div></section>`;
};

R.prod = i => {
  const p = P[i],
    C = CATS[p.c],
    S = C[2][p.s],
    rel = P.filter(x => x.c == p.c && x.s == p.s && x.i != i).slice(0, 4);
  return `<section class="sec"><div class="c">${bcr([
    ['Products', '#products'],
    [C[0], '#cat-' + p.c],
    [S[0], `#sub-${p.c}-${p.s}`],
    [p.n],
  ])}<div class="two"><div class="card"><img src="${A.prod[i]}" alt="${p.n}" style="width:100%" decoding="async"${dimAttr(A.prod[i])}></div><div><h1>${p.n}</h1>${
    p.b ? `<p><b>Manufacturer:</b> ${p.b}</p>` : ''
  }<p><b>Category:</b> ${C[0]}<br><b>Subcategory:</b> ${S[0]}</p><p>Overview, specifications and models are available on request. Send us your requirement and our team will respond.</p><a class="btn" href="#quote" data-q="${i}">${t('Request a Quote')} →</a></div></div>${
    rel.length
      ? `<h2 style="margin-top:50px">Related products</h2><div class="g4">${rel
          .map(pcard)
          .join('')}</div>`
      : ''
  }</div></section>`;
};

R.brands = () =>
  `<section class="sec alt"><div class="c"><h1>${t('Global Brands. Industrial Possibilities.')}</h1><p>Explore industrial manufacturers across mechanical, electrical, automation, hydraulic, laboratory, and specialized equipment sectors.</p><input class="sr" id="bs" placeholder="Search brands" aria-label="Search brands" style="margin-bottom:14px"><div><button class="chip on" data-k="-1">${t('All Brands')}</button>${BC.map(
    (c, i) => `<button class="chip" data-k="${i}">${c[0]} — ${c[1]}</button>`
  ).join('')} <button class="chip" id="vw">List view</button></div><div id="bl"></div></div></section>`;

R.contact = () => `<section class="sec alt"><div class="c"><h1>${t("Let's Start a Conversation.")}</h1><p>Have questions about our business, products, or sourcing services? Get in touch with AURA GLOBAL TRADE.</p><div class="two" style="margin-top:26px"><div><div class="card" style="padding:24px"><h3 style="padding:0">${CFG.name}</h3><p style="padding:0 0 8px"><b>Address</b><br>${CFG.addr}</p><p style="padding:0 0 8px"><b>Sales</b><br><a href="mailto:${CFG.sales}">${CFG.sales}</a></p><p style="padding:0 0 8px"><b>Support</b><br><a href="mailto:${CFG.support}">${CFG.support}</a></p><p style="padding:0"><b>Phone / WhatsApp</b><br><a href="tel:+971506867855" style="direction:ltr;unicode-bidi:embed;display:inline-block">${CFG.phone}</a></p></div><div class="rot big" style="margin-top:20px">${[
  nw(4),
  nw(3),
]
  .map(
    i =>
      `<img src="${i}" alt="Illustrative industrial scene" loading="lazy" decoding="async"${dimAttr(i)}>`
  )
  .join('')}</div></div>
<form class="fm card" id="cf2" style="padding:26px" novalidate><label>${t('Full Name')} *<input name="n" required></label><label>Email Address *<input name="e" type="email" required></label><label>Phone Number${PH()}</label><label>Subject<input name="s"></label><label>Message *<textarea name="m" rows="5" required></textarea></label><div class="er"></div><button class="btn">${t('Send Message')}</button><div class="msg">This opens your email app with the message prepared; it isn't sent until you send it there.</div></form></div></div></section>`;

R.quote = () => {
  const q = Q.p != null ? P[Q.p] : null,
    tb = Q.tab == 'wa' ? 'wa' : 'email';
  return `<section class="sec alt"><div class="c"><h1>Request a Quote. Let's Source What You Need.</h1><p>Share your requirements with AURA GLOBAL TRADE and connect with our team through your preferred inquiry method.</p><div class="pc" style="margin:22px 0"><button type="button" class="opt ${
    tb == 'wa' ? '' : 'on'
  }" data-tab="email" role="tab">✉ ${t('Email Inquiry')}</button><button type="button" class="opt ${
    tb == 'wa' ? 'on' : ''
  }" data-tab="wa" role="tab">✆ ${t('WhatsApp Inquiry')}</button></div><div class="two qg"><div class="qi"><img id="qimg" src="${
    QI[tb == 'wa' ? 1 : 0]
  }" alt="Customer enquiry" decoding="async"${dimAttr(QI[tb == 'wa' ? 1 : 0])}></div>
<form class="fm card" id="qf" style="padding:26px" ${
    tb == 'wa' ? 'hidden' : ''
  } novalidate><label>${t('Full Name')} *<input name="n" required></label><label>${t('Business Email')} *<input name="e" type="email" required></label><label>Phone / WhatsApp (optional)${PH()}</label><button type="button" class="btn o" id="adp">+ Add Product Detail</button><div id="pd" style="display:${
    q ? 'grid' : 'none'
  };gap:14px"><label>Product Division<select name="d" id="qd"><option value="">—</option>${CATS.map(
    (C, i) =>
      `<option value="${i}" ${q && q.c == i ? 'selected' : ''}>${C[0]}</option>`
  ).join('')}</select></label><label>Product Subcategory<select name="s" id="qs"></select></label><label>Manufacturer / Brand<input name="b" value="${
    q ? q.b : ''
  }"></label><label>Product Name / Model<input name="pn" value="${
    q ? q.n : ''
  }"></label><label>Quantity<input name="q" type="number" min="1"></label><label>Unit<input name="u" placeholder="pcs, kg…"></label><label>Delivery Destination<input name="dd"></label></div><label>Additional Message (Optional)<textarea name="m" rows="3"></textarea></label><label>Attachment (optional)<input type="file" disabled></label><p class="note" style="text-align:left;margin:0">Attachments need an upload backend; for now, attach files in your email app.</p><div class="er"></div><button class="btn">${t('Continue with Email')} →</button><div class="msg">This opens your email app with the inquiry prepared. It isn't sent until you send it there.</div></form>${waForm(tb)}</div></div></section>`;
};

R.whatsapp = () => {
  Q.tab = 'wa';
  return R.quote();
};
