/* Application bootstrap, multilingual DOM translator, routing & scroll bindings */
function trAll() {
  const w = document.createTreeWalker(document.body, 4),
    a = [];
  let n;
  while ((n = w.nextNode())) a.push(n);
  a.forEach(n => {
    if (!n.parentElement || n.parentElement.closest('script,style')) return;
    if (n._o === undefined) n._o = n.nodeValue;
    const v = n._o.trim();
    if (!v) return;
    const x = L == 'en' ? v : t(v);
    const r = n._o.replace(v, x);
    if (n.nodeValue !== r) n.nodeValue = r;
  });
  document.querySelectorAll('[placeholder]').forEach(e => {
    e._p = e._p || e.placeholder;
    e.placeholder = L == 'en' ? e._p : t(e._p);
  });
}

function render() {
  clr();
  const [a, b, c] = route();
  let h;
  try {
    h =
      a == 'about'
        ? R.about()
        : a == 'products'
        ? R.products()
        : a == 'cat'
        ? R.cat(+b)
        : a == 'sub'
        ? R.sub(+b, +c)
        : a == 'prod'
        ? R.prod(+b)
        : a == 'brands'
        ? R.brands()
        : a == 'contact'
        ? R.contact()
        : a == 'quote'
        ? R.quote()
        : a == 'whatsapp'
        ? R.whatsapp()
        : R.home();
  } catch (e) {
    h = R.home();
  }
  document.documentElement.lang = L == 'zh' ? 'zh-CN' : L;
  document.documentElement.dir = L == 'ar' ? 'rtl' : 'ltr';
  $('#app').innerHTML = h;
  hdr();
  ftr();
  bind();
  trAll();
  $('#mb') && $('#mb').classList.remove('open');
  wbCheck();
}

addEventListener('hashchange', () => {
  if (route()[0] == 'quote' && !Q.force) Q.tab = 'email';
  Q.force = 0;
  render();
  scrollTo(0, 0);
});

addEventListener(
  'scroll',
  () => {
    $('#hd').classList.toggle('sc', scrollY > 10);
    $('#bt').classList.toggle('v', scrollY > 500);
  },
  { passive: true }
);

$('#bt').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

render();
