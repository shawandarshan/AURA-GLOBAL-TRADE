/* AURA AI virtual assistant, welcome bubble & floating WhatsApp shortcut */
const cm = $('#cm'),
  cb = $('#cb'),
  wb = $('#wb');

function bot(h) {
  cm.insertAdjacentHTML('beforeend', `<div class="b">${h}</div>`);
  cm.scrollTop = 1e9;
}

const X = () => TX[L] || TX.en,
  ctx = { p: null };

const ZK = {
  阀: 'valve', 泵: 'pump', 轴承: 'bearing', 压缩: 'compressor', 电机: 'motor',
  齿轮: 'gearbox', 软管: 'hose', 过滤: 'filter', 法兰: 'flange', 联轴: 'coupling',
  实验: 'laboratory', 纸: 'paper', 输送: 'conveyor', 品牌: 'brand', 报价: 'quote',
  询价: 'quote', 价格: 'quote', 联系: 'contact', 电话: 'contact',
  صمام: 'valve', مضخ: 'pump', محمل: 'bearing', ضاغط: 'compressor', محرك: 'motor',
  علبة: 'gearbox', خرطوم: 'hose', فلتر: 'filter', مرشح: 'filter', فلنج: 'flange',
  مختبر: 'laboratory', ورق: 'paper', ناقل: 'conveyor', علامة: 'brand', علامات: 'brand',
  سعر: 'quote', اتصال: 'contact', هاتف: 'contact', واتساب: 'whatsapp', تواصل: 'contact',
};

const SY = {
  lab: 'laboratory', reducer: 'gearbox', gearmotor: 'gearbox',
  tubing: 'hose', hoses: 'hose', oven: 'heating', cement: 'filter hose',
};

const STOP = new Set(
  'the and for you your have any with some can how what who where about from our get give tell show find need want looking please supply supplier product products buy price quote quotation'.split(
    ' '
  )
);

const lev = (a, b) => {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    let p = d[0];
    d[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const x = d[j];
      d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] == b[j - 1] ? 0 : 1));
      p = x;
    }
  }
  return d[b.length];
};

const nz = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, ' ');
const stem = w => w.replace(/(es|s)$/, '');
const tokEq = (q, w) => {
  q = stem(q);
  w = stem(w);
  return q == w || (q.length >= 4 && w.startsWith(q)) || (q.length >= 5 && lev(q, w) <= (q.length >= 8 ? 2 : 1));
};
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

P.forEach(p => {
  p.v = nz(p.n + ' ' + p.b + ' ' + CATS[p.c][2][p.s][0] + ' ' + CATS[p.c][0])
    .split(/\s+/)
    .filter(w => w.length > 2);
});

const acts = a =>
  `<div class="ac">${a
    .map(
      k =>
        ({
          p: [X().vp, '#products', ''],
          b: [X().eb, '#brands', ''],
          q: [X().rq, '#quote', ctx.p != null ? ` data-q="${ctx.p}"` : ''],
          c: [X().cs, '#contact', ''],
          w: [X().wa, 'https://wa.me/971506867855', ' target="_blank" rel="noopener"'],
        }[k])
    )
    .map(x => `<a class="ca" href="${x[1]}"${x[2]}>${x[0]}</a>`)
    .join('')}</div>`;

const hello = () =>
  bot(
    t('Welcome to AURA GLOBAL TRADE! How can I assist you with our products, brands, or sourcing inquiries?') +
      acts(['p', 'b', 'q', 'c'])
  );

function reply(v) {
  const x = X(),
    q = v.toLowerCase();
  let add = '';
  for (const k in ZK) if (v.includes(k)) add += ' ' + ZK[k];
  const Qs = q + ' ' + add;

  if (/^\s*(hi|hello|hey|salam|你好|您好|مرحبا|السلام|أهلا)/.test(q) && q.length < 25)
    return x.hi + acts(['p', 'b', 'q']);

  const toks = nz(Qs)
    .split(/\s+/)
    .flatMap(w => (w.length > 2 && !STOP.has(w) ? [w, ...(SY[w] || '').split(' ').filter(Boolean)] : []));
  const wantQ = /quot|rfq|pric|cost|order|buy/.test(Qs),
    wantC = /contact|phone|call|whatsapp|email|mail|address|office|reach/.test(Qs),
    wantB = /brand|manufactur|maker/.test(Qs);

  let res = [];
  if (toks.length) {
    res = P.map(p => {
      let s = 0,
        m = 0;
      toks.forEach(k => {
        if (p.v.some(w => tokEq(k, w))) {
          m++;
          s += nz(p.n).includes(k) ? 2 : 1;
        }
      });
      return { p, s, m };
    }).filter(r => r.m > 0);
    const mx = Math.max(0, ...res.map(r => r.m));
    res = res.filter(r => r.m == mx).sort((a, b) => b.s - a.s);
  }

  const bs = BD[0]
    .filter(b => {
      const n = nz(b).replace(/ /g, '');
      return (
        n.length >= 3 &&
        toks.some(
          k => k.length >= 3 && (n == k || (k.length >= 4 && n.startsWith(k)) || (k.length >= 5 && lev(n, k) <= 1))
        )
      );
    })
    .slice(0, 5);

  const ds = CATS.map((C, i) => [C, i])
    .filter(
      ([C]) =>
        v.includes(C[1]) ||
        v.includes(AR[C[0]] || '\0') ||
        toks.some(k => nz(C[0]).split(/\s+/).some(w => w.length > 3 && tokEq(k, w)))
    )
    .slice(0, 3);

  if (wantC && !res.length && !bs.length)
    return (
      `<h4>${x.ct}</h4><p><b>${x.ph}</b><br><a href="tel:+971506867855">+971 50 686 7855</a></p><p><b>${x.sa}</b><br><a href="mailto:${CFG.sales}">${CFG.sales}</a></p><p>${CFG.addr}</p>` +
      acts(['w', 'c', 'q'])
    );

  if (wantQ && !res.length && !bs.length && !ds.length)
    return `<p>${x.qt}</p>` + acts(['q', 'w', 'c']);

  if (res.length || bs.length || ds.length) {
    if (res.length) ctx.p = res[0].p.i;
    let h = `<h4>${x.fo}</h4>`;
    if (res.length)
      h +=
        `<div>${x.pr}</div>` +
        res
          .slice(0, 5)
          .map(
            r =>
              `<a class="pi" href="#prod-${r.p.i}"><b>${esc(r.p.n)}</b><small>${
                r.p.b ? esc(r.p.b) + ' · ' : ''
              }${sn(CATS[r.p.c][2][r.p.s])}</small></a>`
          )
          .join('');
    if (bs.length)
      h +=
        `<div style="margin-top:6px">${x.br}</div>` +
        bs
          .map(
            b =>
              `<a class="pi" href="#brands"><b>${b}</b><small>${BRD.map((l, i) =>
                l.includes(b) ? BC[i][0] : ''
              )
                .filter(Boolean)
                .join(' · ')}</small></a>`
          )
          .join('');
    if (ds.length)
      h +=
        `<div style="margin-top:6px">${x.dv}</div>` +
        ds.map(([C, i]) => `<a class="pi" href="#cat-${i}"><b>${cn(C)}</b></a>`).join('');
    return (
      h +
      `<p style="margin:8px 0 0">${wantQ ? x.qt : x.more}</p>` +
      acts(wantQ ? ['q', 'w', 'c'] : ['q', 'p', 'w'])
    );
  }

  if (wantB)
    return (
      `<h4>${x.br}</h4>` +
      BC.map(([n, c]) => `<a class="pi" href="#brands"><b>${n}</b><small>${c}</small></a>`).join('') +
      acts(['b', 'q'])
    );

  if (/categor|division|catalog|range|sell/.test(Qs))
    return (
      `<h4>${x.dv}</h4>` +
      CATS.map((C, i) => `<a class="pi" href="#cat-${i}"><b>${cn(C)}</b></a>`).join('') +
      acts(['p', 'q'])
    );

  if (/service|about|who|logistic|sourcing|import|export|company/.test(Qs))
    return `<p>${x.sv}</p>` + acts(['p', 'q', 'c']);

  return x.nf + acts(['p', 'b', 'c', 'w']);
}

let busy = 0;
$('#cf').onsubmit = e => {
  e.preventDefault();
  const v = $('#ci').value.trim();
  if (!v || busy) return;
  busy = 1;
  $('#ci').value = '';
  cm.insertAdjacentHTML(
    'beforeend',
    `<div class="u">${esc(v)}</div><div class="b ty"><i></i><i></i><i></i></div>`
  );
  cm.scrollTop = 1e9;
  setTimeout(() => {
    const y = cm.querySelector('.ty');
    y && y.remove();
    let h;
    try {
      h = reply(v);
    } catch (x) {
      h = X().nf;
    }
    bot(h);
    busy = 0;
  }, 300 + Math.min(v.length * 8, 300));
};

let LR = '';
function wbCheck() {
  const r = route()[0];
  if (r == 'home' && LR != 'home' && !cb.classList.contains('open')) wb.classList.add('show');
  if (r != 'home') wb.classList.remove('show');
  LR = r;
}

$('#wx').onclick = () => wb.classList.remove('show');
$('#wc').onclick = () => {
  wb.classList.remove('show');
  cb.classList.add('open');
  if (!cm.children.length) hello();
};
$('#wx2').onclick = () => wb.classList.remove('show');
$('#cb-close').onclick = () => cb.classList.remove('open');
cm.onclick = e => {
  const a = e.target.closest('[data-q]');
  if (a) Q.p = +a.dataset.q;
};

$('#cbt').onclick = () => {
  wb.classList.remove('show');
  cb.classList.toggle('open');
  if (!cm.children.length) hello();
};

$('#fwa').onclick = e => {
  e.preventDefault();
  Q.tab = 'wa';
  if (location.hash == '#quote') {
    render();
  } else {
    Q.force = 1;
    location.hash = 'quote';
  }
  scrollTo(0, 0);
};
