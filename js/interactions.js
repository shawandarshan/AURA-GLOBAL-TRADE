/* Interactive UI behaviors: carousel, rotators, typewriter, counters, filters & forms */
function rot(el, imgs, ms, off = 0) {
  const im = [...el.querySelectorAll('img')];
  if (!im.length) return;
  let k = 0;
  im[0].classList.add('on');
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  tm.push(
    setTimeout(
      () =>
        tm.push(
          setInterval(() => {
            if (document.hidden) return;
            im[k].classList.remove('on');
            k = (k + 1) % im.length;
            im[k].classList.add('on');
          }, ms)
        ),
      off
    )
  );
}

function cnt(el) {
  const to = +el.dataset.to;
  let s = null;
  const f = ts => {
    s = s || ts;
    const p = Math.min((ts - s) / 1400, 1);
    el.textContent =
      Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString() + (el.dataset.p || '');
    if (p < 1) requestAnimationFrame(f);
  };
  requestAnimationFrame(f);
}

function obs() {
  const io = new IntersectionObserver(
    es =>
      es.forEach(e => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        e.target.classList.add('in');
        e.target.querySelectorAll('[data-to]').forEach(cnt);
        if (e.target.dataset.to) cnt(e.target);
      }),
    { threshold: 0.2 }
  );
  document.querySelectorAll('.rv,[data-to]').forEach(x => io.observe(x));
}

const PH = () =>
  `<span class="ph"><select name="cc" aria-label="Country code">${CC.map(
    c => `<option value="${c[0]}">${c[1]} +${c[0]}</option>`
  ).join('')}</select><input name="p" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="9876543210"></span>`;

function phv(f, req) {
  const er = f.querySelector('.er'),
    v = f.elements;
  let d = v.p.value.replace(/[^\d+]/g, ''),
    cc = v.cc.value;
  const bad = () => {
    er.textContent = t('Enter a valid phone number for the selected country.');
    v.p.focus();
    return null;
  };
  if (!d.replace('+', '')) {
    if (req) return bad();
    return '';
  }
  if (d[0] == '+') {
    d = d.slice(1);
    const m = [...CC].sort((a, b) => b[0].length - a[0].length).find(c => d.startsWith(c[0]));
    if (!m) return bad();
    cc = m[0];
    d = d.slice(cc.length);
  } else {
    if (d.startsWith('00')) d = d.slice(2);
    const c0 = CC.find(x => x[0] == cc);
    if (d.startsWith(cc) && d.length > c0[3]) d = d.slice(cc.length);
  }
  d = d.replace(/^0+/, '');
  const c = CC.find(x => x[0] == cc);
  if (!/^\d+$/.test(d) || d.length < c[2] || d.length > c[3]) return bad();
  v.cc.value = cc;
  er.textContent = '';
  return '+' + cc + ' ' + d;
}

function bind() {
  document.querySelectorAll('[data-q]').forEach(a =>
    a.addEventListener('click', () => {
      Q.p = +a.dataset.q;
    })
  );
  const r = route()[0],
    mk = (n, f) => {
      const e = $(n);
      e && f(e);
    };

  mk('#tw', el => {
    let k = 0,
      c = 0,
      del = false;
    const rd = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const T =
      r == 'home'
        ? TW
        : [
            'Connecting businesses with industrial products and sourcing opportunities across global markets.',
            'Supporting procurement across mechanical, electrical, hydraulic, laboratory, and specialized industrial sectors.',
            'Bringing industries closer through international trading, responsive communication, and logistics coordination.',
          ];
    if (rd) {
      el.textContent = t(T[0]);
      el.style.setProperty('--x', 0);
      return;
    }
    const st = () => {
      if (!el.isConnected) return;
      const s = t(T[k]);
      if (!del) {
        c++;
        el.firstChild
          ? (el.firstChild.nodeValue = s.slice(0, c))
          : el.prepend(s.slice(0, c));
        if (c >= s.length) {
          del = true;
          return void tm.push(setTimeout(st, r == 'home' ? 2500 : 3000));
        }
        tm.push(setTimeout(st, 22));
      } else {
        c--;
        el.firstChild.nodeValue = s.slice(0, c);
        if (c <= 0) {
          del = false;
          k = (k + 1) % 3;
          tm.push(setTimeout(st, 300));
          return;
        }
        tm.push(setTimeout(st, 10));
      }
    };
    el.textContent = '';
    st();
  });

  mk('#tr', tr => {
    let i = 0,
      busy = false,
      H;
    const n = 7,
      dots = [...$('#dt').children],
      go = (j, anim = true) => {
        tr.style.transition = anim ? 'transform .8s cubic-bezier(.65,0,.35,1)' : 'none';
        tr.style.transform = `translateX(-${j * 100}%)`;
        i = j;
        dots.forEach((d, x) => d.classList.toggle('on', x == j % n));
      },
      sched = () => {
        clearTimeout(H);
        H = setTimeout(() => {
          if (!document.hidden) step(1);
          else sched();
        }, 1500 + 800);
        tm.push(H);
      },
      step = d => {
        if (busy) return;
        busy = true;
        if (d > 0) {
          go(i + 1);
          if (i == n) {
            setTimeout(() => {
              go(0, false);
              busy = false;
              sched();
            }, 820);
            return;
          }
        } else {
          if (i == 0) {
            go(n, false);
            tr.offsetWidth;
          }
          go(i - 1);
        }
        setTimeout(() => {
          busy = false;
          sched();
        }, 820);
      };
    go(0, false);
    sched();
    $('#nx').onclick = () => step(1);
    $('#pv').onclick = () => step(-1);
    dots.forEach(
      (d, x) =>
        (d.onclick = () => {
          if (!busy) {
            go(x);
            clearTimeout(H);
            sched();
          }
        })
    );
    let sx = 0;
    tr.ontouchstart = e => (sx = e.touches[0].clientX);
    tr.ontouchend = e => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    };
  });

  document
    .querySelectorAll('.big,.sl.rot,.rot.sm')
    .forEach((el, x) =>
      rot(
        el,
        0,
        r == 'home' ? (el.classList.contains('sm') ? 5500 : 4500) : x == 0 ? 5000 : 5600,
        x * 900
      )
    );

  mk('#ps', el => {
    const pr = $('#pr'),
      orig = pr.innerHTML;
    el.oninput = () => {
      const v = el.value.trim();
      pr.innerHTML = v ? gridP(P.filter(p => hit(p, v))) : orig;
      obs();
    };
  });

  mk('#chips', el => {
    const [, i, j] = route();
    el.onclick = e => {
      const b = e.target.closest('[data-b]');
      if (!b) return;
      el.querySelectorAll('.chip').forEach(x => x.classList.toggle('on', x == b));
      $('#pl').innerHTML = gridP(
        CATS[i][2][j][2].map(k => P[k]).filter(p => !b.dataset.b || p.b == b.dataset.b)
      );
      obs();
    };
  });

  mk('#bl', el => {
    let k = -1,
      lv = false;
    const dr = () => {
      const q = ($('#bs').value || '').toLowerCase();
      el.className = lv ? 'list' : '';
      el.innerHTML = BC.map((c, i) => {
        if (k >= 0 && k != i) return '';
        const l = BRD[i].filter(b => b.toLowerCase().includes(q));
        return `<h2 style="margin-top:34px">${c[0]} <small style="font-size:.9rem;color:#7a8aa3">${c[1]} entries</small></h2>${
          l.length
            ? `<div class="g4">${l
                .map(b => `<a class="bd" href="#quote" data-br="${b}">${lg(b)}<span>${b}</span></a>`)
                .join('')}</div>`
            : '<p class="msg">No matching brands in this section.</p>'
        }`;
      }).join('');
      el.querySelectorAll('[data-br]').forEach(
        a =>
          (a.onclick = () => {
            Q.br = a.dataset.br;
          })
      );
    };
    dr();
    $('#bs').oninput = dr;
    document.querySelectorAll('[data-k]').forEach(
      b =>
        (b.onclick = () => {
          k = +b.dataset.k;
          document.querySelectorAll('[data-k]').forEach(x => x.classList.toggle('on', x == b));
          dr();
        })
    );
    $('#vw').onclick = () => {
      lv = !lv;
      $('#vw').textContent = lv ? 'Grid view' : 'List view';
      dr();
    };
  });

  const val = (f, req) => {
    const er = f.querySelector('.er');
    for (const n of req) {
      const x = f.elements[n];
      if (!x.value.trim() || (x.type == 'email' && !/^\S+@\S+\.\S+$/.test(x.value))) {
        er.textContent = t('Please complete the required fields with valid details.');
        x.focus();
        return false;
      }
    }
    er.textContent = '';
    return true;
  };

  mk(
    '#cf2',
    f =>
      (f.onsubmit = e => {
        e.preventDefault();
        if (!val(f, ['n', 'e', 'm'])) return;
        const v = f.elements,
          ph = phv(f, false);
        if (ph === null) return;
        location.href = `mailto:${CFG.sales}?subject=${encodeURIComponent(
          v.s.value || 'Website enquiry'
        )}&body=${encodeURIComponent(
          v.m.value + '\n\n' + v.n.value + '\n' + v.e.value + '\n' + ph
        )}`;
      })
  );

  mk('#qf', f => {
    const sub = () => {
      const d = $('#qd').value;
      $('#qs').innerHTML =
        '<option value="">—</option>' +
        (d === '' ? '' : CATS[d][2].map(S => `<option>${S[0]}</option>`).join(''));
      const q = Q.p != null ? P[Q.p] : null;
      if (q && d == q.c) $('#qs').value = CATS[q.c][2][q.s][0];
    };
    $('#qd').onchange = sub;
    sub();
    if (Q.br) f.elements.b.value = Q.br;
    $('#adp').onclick = () => {
      const p = $('#pd');
      p.style.display = p.style.display == 'none' ? 'grid' : 'none';
    };
    f.onsubmit = e => {
      e.preventDefault();
      if (!val(f, ['n', 'e'])) return;
      const v = f.elements,
        ph = phv(f, false);
      if (ph === null) return;
      const l = [
        ['Name', v.n.value],
        ['Email', v.e.value],
        ['Phone', ph],
        ['Division', v.d.value !== '' ? CATS[v.d.value][0] : ''],
        ['Subcategory', v.s.value],
        ['Brand', v.b.value],
        ['Product', v.pn.value],
        ['Quantity', v.q.value + ' ' + v.u.value],
        ['Destination', v.dd.value],
        ['Message', v.m.value],
      ].filter(x => x[1].trim());
      location.href = `mailto:${CFG.sales}?subject=${encodeURIComponent(
        'Quote request'
      )}&body=${encodeURIComponent(l.map(x => x.join(': ')).join('\n'))}`;
    };
  });

  mk(
    '#wf',
    f =>
      (f.onsubmit = e => {
        e.preventDefault();
        if (!val(f, ['n', 'p'])) return;
        const v = f.elements,
          ph = phv(f, true);
        if (ph === null) return;
        const m = `${v.b.value}\n\nName: ${v.n.value}\nWhatsApp: ${ph}${
          v.m.value ? '\n\n' + v.m.value : ''
        }`;
        window.open(
          `https://wa.me/${CFG.wa}?text=${encodeURIComponent(m)}`,
          '_blank',
          'noopener'
        );
      })
  );

  document.querySelectorAll('.rtx').forEach((el, x) => {
    const a = VM[el.dataset.i];
    let k = 0;
    const set = () => {
      el.textContent = t(a[k]);
    };
    set();
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    tm.push(
      setTimeout(
        () =>
          tm.push(
            setInterval(() => {
              if (document.hidden) return;
              el.classList.add('out');
              tm.push(
                setTimeout(() => {
                  k = (k + 1) % 3;
                  set();
                  el.classList.remove('out');
                }, 450)
              );
            }, 3450)
          ),
        x * 1200
      )
    );
  });

  document.querySelectorAll('[data-tab]').forEach(
    b =>
      (b.onclick = () => {
        const w = b.dataset.tab == 'wa';
        Q.tab = b.dataset.tab;
        $('#qf').hidden = w;
        $('#wf').hidden = !w;
        $('#qimg').src = QI[w ? 1 : 0];
        document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x == b));
      })
  );

  obs();
}
