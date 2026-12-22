{
const $ = s => document.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
let fx = document.documentElement.classList.contains('fx');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t * t * (3 - 2 * t);
const out = t => 1 - Math.pow(1 - t, 4);

/* ---------- the 24 pieces ---------- */
const C = ['The Coffee Bean Co.', 'coffee-bean-co'], S = ['Siya', 'siya'];
const pieces = [
  ['tcb-logo', 560, 420, C], ['siya-1', 560, 560, S], ['heineken', 560, 376, ['Heineken 0.0', 'heineken']], ['tcb-kiosk', 351, 560, C],
  ['siya-3', 560, 560, S], ['tcb-colour', 560, 420, C], ['automotive', 560, 391, ['Automotive Magazine', 'automotive']], ['siya-poster', 397, 560, S],
  ['tcb-billboard', 560, 415, C], ['siya-5', 560, 560, S], ['makemytrip', 316, 560, ['MakeMyTrip story ad', 'makemytrip']], ['tcb-sign', 560, 374, C],
  ['siya-6', 560, 560, S], ['telangana-times', 560, 370, ['The Telangana Times', 'telangana-times']], ['tcb-mono', 560, 416, C], ['siya-2', 560, 560, S],
  ['tcb-can', 560, 451, C], ['siya-8', 560, 560, S], ['tcb-cards', 553, 529, C], ['siya-4', 560, 560, S],
  ['tcb-label', 560, 239, C], ['siya-7', 560, 560, S], ['siya-logo', 374, 289, S], ['siya-9', 560, 560, S]
];
const makePrints = (host, list, links) => {
  const box = document.createElement('div'); box.className = 'prints';
  const els = list.map(([f, w, h, [title, id]]) => {
    const a = document.createElement(links ? 'a' : 'span'); a.className = 'print';
    if (links) { a.href = '#' + id; a.dataset.t = title; a.draggable = false; } else a.setAttribute('aria-hidden', 'true');
    a.innerHTML = `<img src="t/${f}.webp" width="${w}" height="${h}" alt="${links ? title : ''}" draggable="false"><i></i>`;
    box.append(a);
    return { a, fog: a.lastChild, ar: w / h };
  });
  host.append(box);
  return els;
};
const prints = makePrints($('#world'), pieces, true);

/* ---------- letters that stretch toward the cursor ---------- */
const kinetic = (name, host, tall, wide = .965) => {
  const lines = $$('.line', name).map(l => $$('b', l).map(el => ({ el, w: 100 })));
  let base = 100;
  const fit = () => {
    const W = host.clientWidth, H = host.clientHeight;
    base = W / H < .8 ? 58 : 100;
    lines.flat().forEach(l => { l.w = base; l.el.style.setProperty('--w', base); });
    name.style.setProperty('--fs', '100px');
    const widest = Math.max(...$$('.line', name).map(l => $$('b', l).reduce((t, b) => t + b.getBoundingClientRect().width, 0) || 1));
    name.style.setProperty('--fs', Math.min(100 * W * wide / widest, H * tall) + 'px');
  };
  const move = (mx, my, t) => lines.forEach((row, r) => {
    const n = row.length;
    const want = row.map((l, i) => {
      const d = (i + .5) / n - mx, near = Math.exp(-d * d * 22) * (1 - Math.min(.7, Math.abs((r + .5) / lines.length - my)));
      return 1 + near * 1.1 + Math.sin(t * .0011 + i * .9 + r * 2) * .07;
    });
    const k = n / want.reduce((a, b) => a + b, 0);
    row.forEach((l, i) => {
      l.w += (clamp(base * want[i] * k, 50, 150) - l.w) * .12;
      l.el.style.setProperty('--w', l.w.toFixed(1));
    });
  });
  return { lines, fit, move };
};

/* ---------- small things that work with or without motion ---------- */
$$('.ways button').forEach((b, _, all) => {
  const on = () => all.forEach(o => o.setAttribute('aria-pressed', o === b));
  b.addEventListener('click', on);
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') on(); });
});
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText('darshilparikh666@gmail.com'); b.textContent = 'Email copied'; }
  catch { b.textContent = 'Select the address above to copy it'; }
  setTimeout(() => { b.textContent = 'Copy email'; }, 2400);
});
const inks = $$('[data-ink]'), bar = $('#bar');
const setInk = () => {
  const s = inks.find(s => { const r = s.getBoundingClientRect(); return r.top <= 36 && r.bottom > 36; });
  if (s) { bar.style.setProperty('--ink', `var(--${s.dataset.ink})`); bar.style.setProperty('--ground', getComputedStyle(s).backgroundColor); }
};
addEventListener('scroll', setInk, { passive: true }); setInk();

const glide = hash => {
  const el = hash === '#top' ? document.body : $(hash); if (!el) return;
  const into = fx && hash === '#coffee-bean-co' ? ($('#can-run').offsetHeight - innerHeight) * .2 : 0; // arrive once the can has landed
  scrollTo({ top: hash === '#top' ? 0 : el.getBoundingClientRect().top + scrollY + into, behavior: 'instant' });
};

const startFx = () => {
  fx = true; document.documentElement.classList.add('fx');
  /* wrap the can scene so it can pin on its own */
  const run = document.createElement('div'); run.className = 'can-run'; run.id = 'can-run';
  const canPin = $('#can-pin'); canPin.before(run); run.append(canPin);

  const view = $('#view'), world = $('#world'), stage = $('#top'), intro = $('#intro'), cta = $('#cta'), tag = $('#tag');
  const name = kinetic($('#name'), view, .52), name2 = kinetic($('#h-contact'), $('#view2'), .48, .84);
  const ring = makePrints($('#world2'), pieces.filter((_, i) => i % 2 === 0), false);
  const say = $('.say'); say.innerHTML = say.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
  const words = $$('span', say);
  const book = $('#book'), flap = $('#flap'), down = $('#down'), paper = $('#paper'), cyl = $('#cyl'), slides = $$('img', cyl);
  const canLines = $$('#h-can span'), beats = $$('.beats p'), figs = $$('#places figure');

  let W, H, tall, R, wall = [], cylR = 1000;
  const STEP = 26;
  const layout = () => {
    W = view.clientWidth; H = view.clientHeight; tall = W / H < .8;
    R = tall ? W * .62 : Math.min(W * .44, H * .86);
    const size = Math.min(W * (tall ? .24 : .115), H * .2);
    const cols = tall ? 4 : 8, rows = 24 / cols, top = 64, cw = (W - 24) / cols, ch = (H - top - 16) / rows;
    prints.forEach((p, i) => {
      p.w = size * Math.sqrt(p.ar); p.h = size / Math.sqrt(p.ar);
      p.a.style.width = p.w + 'px'; p.a.style.height = p.h + 'px';
      wall[i] = { x: -W / 2 + 12 + cw * (i % cols + .5), y: -H / 2 + top + ch * (Math.floor(i / cols) + .5), s: Math.min(cw * .92 / p.w, ch * .92 / p.h) };
    });
    ring.forEach(p => { p.w = size * .95 * Math.sqrt(p.ar); p.h = size * .95 / Math.sqrt(p.ar); p.a.style.width = p.w + 'px'; p.a.style.height = p.h + 'px'; });
    const s = Math.min(H * .74, W * (tall ? .92 : .56), 880);
    cylR = s / 2 / Math.tan(STEP / 2 * Math.PI / 180);
    cyl.style.setProperty('--s', s + 'px'); cyl.parentNode.style.setProperty('--r', cylR + 'px');
    slides.forEach((im, i) => { im.style.transform = `rotateY(${-i * STEP}deg) translateZ(${-cylR}px)`; });
    book.style.setProperty('--bh', Math.min(H * .7, tall ? W * .68 : W * .5, 640) + 'px');
    name.fit(); name2.fit();
  };

  /* pointer: tilt, letters, and grab to spin */
  const m = { x: .5, y: .5, sx: .5, sy: .5 };
  let spin = 0, spinV = 0, drag = null, moved = false;
  addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') { m.x = e.clientX / innerWidth; m.y = e.clientY / innerHeight; }
    const a = e.target.closest && e.target.closest('.print');
    tag.classList.toggle('on', !!(a && a.dataset.t && !drag));
    if (a && a.dataset.t) { tag.textContent = a.dataset.t; const tw = tag.offsetWidth; tag.style.transform = `translate(${Math.min(e.clientX + 16, innerWidth - tw - 8)}px,${Math.min(e.clientY + 18, innerHeight - 50)}px)`; }
    if (drag !== null) { const d = e.clientX - drag; if (Math.abs(d) > 1) { spinV = d * .0035; spin += spinV; drag = e.clientX; } if (Math.abs(e.clientX - from) > 6) moved = true; }
  }, { passive: true });
  let from = 0;
  view.addEventListener('pointerdown', e => { drag = from = e.clientX; moved = false; });
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { drag = null; }));
  view.addEventListener('dragstart', e => e.preventDefault());
  view.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  // a focused piece must be reachable by eye: go to the wall, where every piece is flat
  view.addEventListener('focusin', e => { if (e.target.matches('.print') && e.target.matches(':focus-visible')) scrollTo({ top: stage.offsetTop + (stage.offsetHeight - innerHeight) * .93, behavior: 'instant' }); });

  /* scroll progress, eased so scenes glide instead of ticking */
  const tracks = {};
  const prog = (key, el, pinned = true) => {
    const r = el.getBoundingClientRect(), vh = innerHeight;
    const raw = pinned ? clamp(-r.top / (r.height - vh)) : clamp((vh - r.top) / (vh + r.height));
    const t = tracks[key] || (tracks[key] = { v: raw });
    t.on = r.bottom > -100 && r.top < vh + 100;
    t.v = t.on && Math.abs(raw - t.v) < .9 ? t.v + (raw - t.v) * .13 : raw;
    return t;
  };
  const t0 = performance.now();
  let lastY = scrollY, vel = 0;

  const wrapPi = a => { a = a % (2 * Math.PI); return a > Math.PI ? a - 2 * Math.PI : a < -Math.PI ? a + 2 * Math.PI : a; };
  const helix = (p, i, n, rot, turns, hgt) => {
    const a = i / n * Math.PI * 2 * turns + rot;
    return { x: Math.sin(a) * R, y: ((i + .5) / n - .5) * hgt, z: Math.cos(a) * R, a: wrapPi(a) };
  };

  const drawStage = (now, p) => {
    const born = (now - t0) / 1000, T = ease(seg(p, .34, .74));
    const rot = now * .00016 + p * 5 + spin;
    const tx = (m.sy - .5) * -10 - 7, ty = (m.sx - .5) * 14, tz = tall ? -14 : -9;
    world.style.transform = `rotateX(${tx * (1 - T)}deg) rotateY(${ty * (1 - T)}deg) rotateZ(${tz * (1 - T)}deg)`;
    prints.forEach((o, i) => {
      const k = out(seg(born, .25 + i * .035, 1.9 + i * .035)), h = helix(o, i, 24, rot, 2, H * (tall ? .98 : 1.02));
      h.y += (i < 12 ? -1 : 1) * ease(clamp(h.z / R + .15)) * H * (tall ? .13 : .27); // pieces passing in front go over or under the name
      let x = h.x * k, y = h.y * k, z = h.z * k + (1 - k) * i * 3, a = h.a * k, s = mix(.55, 1, k), rz = (1 - k) * ((i * 47) % 30 - 15);
      const t = ease(seg(p, .36 + (i * 7 % 24) * .009, .68 + (i * 7 % 24) * .009)), w = wall[i], arc = Math.sin(t * Math.PI);
      x = mix(x, w.x, t) + arc * x * .5; y = mix(y, w.y, t); z = mix(z, 0, t) + arc * 420; a = mix(a, 0, t); s = mix(s, w.s, t);
      rz += (1 - t) * -tz; // prints stay level while the orbit leans
      o.a.style.transform = `translate3d(${x - o.w / 2}px,${y - o.h / 2}px,${z}px) rotateY(${a}rad) rotateZ(${rz}deg) scale(${s})`;
      o.fog.style.opacity = clamp((R * .55 - z) / (R * 1.9)) * .82 * (1 - t) * k;
      o.a.style.pointerEvents = z < -R * .3 && t < .5 ? 'none' : 'auto';
    });
    // the camera goes through the name
    const thru = seg(p, .2, .56);
    name.lines.forEach((row, r) => row.forEach((l, i) => {
      const c = (i + .5) / row.length - .5, e = thru * thru, up = out(seg(born, .05 + i * .05 + r * .1, 1.2 + i * .05 + r * .1));
      l.el.style.transform = `translate3d(${c * W * .9 * e}px,${(r ? 1 : -1) * H * .34 * e + (1 - up) * H * .3}px,${e * 1250}px) rotateY(${c * 70 * e}deg)`;
      l.el.style.opacity = up * (1 - seg(thru, .72, .96));
    }));
    if (thru < .8) name.move(m.sx, m.sy, now);
    const f = 1 - seg(p, .04, .16);
    intro.style.opacity = f * seg(born, 1, 1.8); cta.style.opacity = f * seg(born, 1, 1.8); cta.style.visibility = f ? 'visible' : 'hidden';
  };

  const frame = now => {
    requestAnimationFrame(frame);
    m.sx += (m.x - m.sx) * .07; m.sy += (m.y - m.sy) * .07;
    vel += (clamp((scrollY - lastY) / 60, -1.5, 1.5) - vel) * .1; lastY = scrollY;
    if (drag === null) { spin += spinV; spinV *= .95; } else spinV *= .8;

    let t = prog('stage', stage); if (t.on) drawStage(now, t.v);

    t = prog('can', run); window.canScene = { p: t.v, on: t.on, mx: m.sx - .5, my: m.sy - .5 };
    if (t.on) {
      const w0 = canLines[0].offsetWidth, w1 = canLines[1].offsetWidth;
      canLines[0].style.transform = `translateX(${mix(W * .96 - w0, W * .04, t.v)}px)`;
      canLines[1].style.transform = `translateX(${mix(W * .04, W * .96 - w1, t.v)}px)`;
      beats.forEach((b, i) => { const a = .1 + i * .3, v = seg(t.v, a, a + .07) * (i < 2 ? 1 - seg(t.v, a + .22, a + .29) : 1); b.style.opacity = v; b.style.transform = `translateY(${(1 - seg(t.v, a, a + .09)) * 40}px)`; });
    }
    const vh = innerHeight;
    if (!tall) figs.forEach(f => { const r = f.parentNode.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) f.style.transform = `translate3d(0,${((r.top + r.height / 2 - vh / 2) / vh) * -f.dataset.v}px,0) skewY(${vel * 1.6}deg)`; });

    t = prog('round', $('#round')); if (t.on) cyl.style.transform = `translateZ(${cylR}px) rotateX(${(m.sy - .5) * 3}deg) rotateY(${mix(tall ? 0 : STEP * .45, STEP * (tall ? 8 : 7.55), t.v)}deg) translateZ(0)`;

    t = prog('scene', $('#scene'), false); if (t.on) { const s = $('#scene').style; s.setProperty('--z', mix(1.04, 1.2, t.v)); s.setProperty('--mx', (m.sx - .5) * 2); }

    t = prog('mag', $('#automotive'));
    if (t.on) {
      const o = ease(seg(t.v, .16, .74)), bw = book.offsetWidth;
      book.style.transform = `translateX(${mix(-bw / 2, 0, o)}px) rotateX(${mix(24, 5, o) + (m.sy - .5) * -8}deg) rotateY(${mix(-24, 0, o) + (m.sx - .5) * 10}deg) rotateZ(${mix(9, -2, o)}deg) scale(${mix(.86, 1, seg(t.v, 0, .3))})`;
      flap.style.transform = `translateZ(1px) rotateY(${-179.5 * o}deg)`;
    }
    t = prog('news', $('#telangana-times'));
    if (t.on) {
      const o = ease(seg(t.v, .12, .75));
      paper.style.transform = `translateY(${(1 - o) * 25}%) rotateX(${mix(22, 0, o)}deg) rotateY(${mix(-22, -5, o) + (m.sx - .5) * 8}deg) rotateZ(${mix(-12, 2, o)}deg)`;
      down.style.transform = `rotateX(${mix(-176, 0, o)}deg)`;
      down.style.filter = `brightness(${mix(.35, 1, o)})`;
    }
    t = prog('trip', $('#makemytrip'), false); if (t.on) { const s = $('#makemytrip').style; s.setProperty('--ty', mix(34, -6, t.v) + (m.sx - .5) * 10 + 'deg'); s.setProperty('--tx', (m.sy - .5) * -8 + 'deg'); }

    t = prog('say', say, false); if (t.on) { const n = words.length, v = seg(t.v, .22, .62) * n; words.forEach((w, i) => w.style.setProperty('--o', mix(.18, 1, clamp(v - i)))); }

    t = prog('hello', $('#view2'), false);
    if (t.on) {
      const g = ease(seg(t.v, .05, .5));
      $('#world2').style.transform = `rotateX(${(m.sy - .5) * -8 - 8}deg) rotateY(${(m.sx - .5) * 12}deg) rotateZ(7deg)`;
      ring.forEach((o, i) => {
        const a = i / 12 * Math.PI * 2 - now * .0002 - t.v * 2, rr = R * mix(2, .98, g), z = Math.cos(a) * rr;
        o.a.style.transform = `translate3d(${Math.sin(a) * rr - o.w / 2}px,${-o.h / 2 + (tall ? (i % 2 ? .17 : -.17) : (i % 2 ? -.36 : -.27)) * ease(clamp(z / rr + .2)) * H}px,${z}px) rotateY(${wrapPi(a)}rad) rotateZ(-7deg)`;
        o.fog.style.opacity = clamp((R * .5 - z) / (R * 1.9)) * .85;
      });
      name2.move(m.sx, m.sy, now);
    }
  };

  layout();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (view.clientWidth !== W || Math.abs(view.clientHeight - H) > 90) layout(); }, 120); });
  document.fonts.ready.then(layout); addEventListener('load', layout);
  requestAnimationFrame(frame);
};
if (fx) startFx();
// the site always opens in 3D; this footer switch gives a still version for the rest of the visit
const motion = $('#motion');
motion.textContent = fx ? 'Turn off motion' : 'Turn on motion';
motion.addEventListener('click', () => {
  try { if (fx) sessionStorage.still = '1'; else sessionStorage.removeItem('still'); } catch {}
  scrollTo({ top: 0, behavior: 'instant' }); location.reload();
});
document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented) return;
  e.preventDefault(); try { history.pushState(null, '', a.getAttribute('href')); } catch {} $('#tag').classList.remove('on'); glide(a.getAttribute('href'));
});
}
