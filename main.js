{
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- content ---------- */
const img = (f, w, h, alt, tall = false, small = false) => ({ src: `img/${f}.webp`, w, h, alt, tall, small });

const projects = [
  {
    id: 'coffee-bean-co', title: 'The Coffee Bean Co.', kind: 'Brand identity and packaging',
    text: [
      'A coffee brand built around one mark: the letters TCB set inside a mug, with brushed steam rising off the top. The heavy, wide lettering underneath keeps it loud enough to read from across a street.',
      'I took the mark from black and white into colourways, then onto a wall sign, a billboard, a street display, business cards and a canned cold coffee with its full wraparound label.'
    ],
    facts: [['Work', 'Logo, colour versions, signage, outdoor ads, stationery, can and label']],
    rows: [
      [img('tcb-logo', 845, 633, 'The Coffee Bean Co. logo: a mug containing a TCB monogram with brushed steam above'), img('tcb-mono', 843, 626, 'The logo in black on white and white on black')],
      [img('tcb-colour', 694, 520, 'The logo in black on ochre and on green'), img('tcb-sign', 977, 652, 'The logo as a glossy black sign on an office wall')],
      [img('tcb-billboard', 739, 547, 'Billboard with the white logo on a dark brown background with coffee line illustrations'), img('tcb-kiosk', 464, 740, 'Street display with the logo on a rainbow gradient and a follow us badge', true)],
      [img('tcb-cards', 553, 529, 'Business card with the logo and a branded paper cup'), img('tcb-can', 601, 484, 'Gold cold-coffee can with the logo and a coffee splash')],
      [img('tcb-label', 885, 378, 'Flat wraparound can label with nutrition facts table and coffee bean illustrations')]
    ]
  },
  {
    id: 'siya', title: 'Siya, a place to return', kind: 'Wordmark, event poster and Instagram carousel',
    text: [
      'Siya is an event curation brand by K. Sarita Varma. Its events are made to help people rejuvenate, reconnect and relax. I designed its script wordmark and the campaign for New Year Reset, a sound bath event held on 26 and 27 December at T Works, Hitech City.',
      'The poster and carousel share warm, soft-lit photography, a classic serif and olive buttons. The nine carousel slides join into one continuous panorama as you move through them.'
    ],
    facts: [['Client', 'Siya, founded by K. Sarita Varma'], ['Work', 'Wordmark, poster, 9-slide carousel']],
    rows: [
      [img('siya-logo', 374, 289, 'Siya script wordmark with the line A place to return', false, true), img('siya-poster', 461, 650, 'New Year Reset with sound bath poster showing a hand playing a brass singing bowl', true)]
    ],
    carousel: Array.from({ length: 9 }, (_, i) => img(`siya-${i + 1}`, 900, 900, `Siya New Year Reset carousel, slide ${i + 1} of 9`))
  },
  {
    id: 'heineken', title: 'Heineken 0.0', kind: 'Photo manipulation',
    text: ['A bottle of Heineken 0.0 stands on a rock in open grassland. A road loops around it and an eagle lands on its neck: the open road, without the alcohol.'],
    note: 'Concept piece, not made for Heineken',
    rows: [[img('heineken', 996, 669, 'Heineken 0.0 bottle on a rock in green grassland, wrapped by a looping road, with an eagle on its neck')]]
  },
  {
    id: 'automotive', title: 'Automotive Magazine', kind: 'Editorial design',
    text: ['A cover and a two-page spread for a car magazine featuring the Toyota Supra and the Porsche 911 GT3 RS. The photos are cut into slanted strips and fragments so the pages feel fast before you read a word.'],
    facts: [['Work', 'Cover, spread, layout and type']],
    rows: [[img('automotive', 1197, 835, 'Magazine spread on the Toyota Supra and Porsche 911 GT3 RS next to a yellow and black cover')]]
  },
  {
    id: 'telangana-times', title: 'The Telangana Times', kind: 'Newspaper layout',
    text: ['A front page for the 2024 Lok Sabha election, set as a dense multi-column paper with campaign graphics and a large election banner at the foot. The body copy is placeholder text.'],
    facts: [['Work', 'Masthead, page layout, mock-up']],
    rows: [[img('telangana-times', 1096, 725, 'Newspaper front page titled The Telangana Times with Lok Sabha Election 2024 graphics')]]
  },
  {
    id: 'makemytrip', title: 'MakeMyTrip festive ad', kind: 'Ad recreation',
    text: ['A recreation of a festive-season flight sale story ad over a sunset photo of the Varanasi ghats. I rebuilt it to practise placing type and offers over a busy photograph.'],
    note: 'Practice recreation, not original or official MakeMyTrip work',
    cap: '420px',
    rows: [[img('makemytrip', 480, 850, 'Vertical ad reading Celebrate amazing deals on flights, with 500 and 1000 rupee offers over the Varanasi ghats at sunset')]]
  }
];

/* ---------- render ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// small = low-resolution source: shown at its own size on a white panel, never stretched
const fig = (m, cls = '') => `<figure class="${m.tall ? 'tall ' : ''}${m.small ? 'small ' : ''}${cls}" style="--ar:${m.w}/${m.h};--g:${(m.w / m.h).toFixed(4)};--nw:${m.w}px">
  <button class="zoom" data-src="${m.src}" data-cap="${esc(m.alt)}" aria-label="View larger: ${esc(m.alt)}">
    <img src="${m.src}" width="${m.w}" height="${m.h}" loading="lazy" alt="${esc(m.alt)}"></button></figure>`;

const count = p => p.rows.flat().length + (p.carousel ? p.carousel.length : 0);

$('#rows').innerHTML = projects.map(p => `<li><a href="#${p.id}" data-peek="${p.rows[0][0].src}">
  <span class="t">${esc(p.title)}</span><span class="k">${esc(p.kind)}</span><span class="n">${count(p)} ${count(p) === 1 ? 'piece' : 'pieces'}</span></a></li>`).join('');

$('#cases').innerHTML = projects.map(p => `<section class="case wrap" id="${p.id}" aria-labelledby="${p.id}-h">
  <div class="case-head">
    <div><h2 id="${p.id}-h"><span class="mask"><span class="in">${esc(p.title)}</span></span></h2><p class="kind">${esc(p.kind)}</p></div>
    <div class="txt">${p.text.map(t => `<p>${esc(t)}</p>`).join('')}
      ${p.note ? `<span class="note">${esc(p.note)}</span>` : ''}
      ${p.facts ? `<dl>${p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}</div>
  </div>
  <div class="gal${p.cap ? ' solo' : ''}"${p.cap ? ` style="--cap:${p.cap}"` : ''}>${p.rows.map(r => `<div class="row">${r.map(m => fig(m)).join('')}</div>`).join('')}</div>
  ${p.carousel ? `<div class="swipe-wrap">
    <div class="swipe-bar"><p class="swipe-tip">Instagram carousel, 9 slides. Swipe or use the buttons.</p>
      <div class="swipe-btns"><button type="button" data-dir="-1" aria-label="Previous slides">Prev</button><button type="button" data-dir="1" aria-label="Next slides">Next</button></div></div>
    <div class="swipe" tabindex="0" aria-label="Siya carousel slides">${p.carousel.map(m => `<figure class="slide"><button class="zoom" data-src="${m.src}" data-cap="${esc(m.alt)}" aria-label="View larger: ${esc(m.alt)}"><img src="${m.src}" width="900" height="900" loading="lazy" alt="${esc(m.alt)}"></button></figure>`).join('')}</div>
  </div>` : ''}
</section>`).join('');

/* ---------- hero prints ---------- */
// x, y, width (desktop) then mobile x, y, width; desk = hidden on phones
const prints = [
  ['heineken', 996, 669, 5, 15, 21, -6, 3, 16, 54],
  ['tcb-billboard', 739, 547, 30, 11, 16, 4, 48, 13, 48],
  ['siya-poster', 461, 650, 51, 9, 12, -3, 60, 40, 34],
  ['makemytrip', 480, 850, 81, 13, 9.5, 6, 0, 0, 0, true],
  ['automotive', 1197, 835, 15, 42, 19, 3, 5, 42, 52],
  ['tcb-can', 601, 484, 64, 39, 14, -7, 0, 0, 0, true],
  ['telangana-times', 1096, 725, 39, 33, 17, -2, 0, 0, 0, true],
  ['tcb-logo', 845, 633, 79, 46, 13, 5, 0, 0, 0, true]
];
$('#prints').innerHTML = prints.map(([f, w, h, x, y, pw, r, mx, my, mw, desk]) =>
  `<figure class="print${desk ? ' desk' : ''}" style="--x:${x}%;--y:${y}%;--w:${pw}vw;--r:${r}deg${mw ? `;--mx:${mx}%;--my:${my}%;--mw:${mw}vw` : ''}">
    <img src="img/${f}.webp" width="${w}" height="${h}" alt="" draggable="false"></figure>`).join('');

/* ---------- smooth scroll + motion ---------- */
const hasGsap = typeof gsap !== 'undefined';
let lenis = null;
if (hasGsap) gsap.registerPlugin(ScrollTrigger, Draggable);

if (!reduce && typeof Lenis !== 'undefined') {
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
  if (hasGsap) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const loop = t => { lenis.raf(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
}

const go = hash => {
  const el = hash === '#top' ? document.body : $(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(hash === '#top' ? 0 : el, { offset: -64 });
  else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  e.preventDefault();
  go(a.getAttribute('href'));
});

if (hasGsap && !reduce) {
  // one load moment: the prints drop onto the blue
  const els = $$('.print');
  gsap.from('.name span', { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.08 });
  els.forEach((el, i) => {
    const r = parseFloat(el.style.getPropertyValue('--r'));
    gsap.fromTo(el, { y: -window.innerHeight * 1.1, rotation: r * 4 - 20, opacity: 1 },
      { y: 0, rotation: r, duration: 1.1, delay: 0.35 + i * 0.09, ease: 'back.out(1.1)' });
  });
  gsap.from('.hint', { opacity: 0, delay: 1.6, duration: .6 });

  // name sinks slightly as you scroll away
  gsap.to('.name', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

if (hasGsap) {
  // drag prints on mouse devices (user-driven, so it stays on with reduced motion)
  const els = $$('.print');
  els.forEach(el => gsap.set(el, { rotation: parseFloat(el.style.getPropertyValue('--r')) }));
  const mm = gsap.matchMedia();
  mm.add('(pointer: fine)', () => {
    let z = 10;
    const d = Draggable.create(els, {
      bounds: '.hero', type: 'x,y', inertia: false,
      onPress() { this.target.style.zIndex = ++z; gsap.to(this.target, { scale: 1.04, duration: .2 }); },
      onRelease() { gsap.to(this.target, { scale: 1, duration: .3 }); }
    });
    return () => d.forEach(x => x.kill());
  });
}

/* ---------- scroll animations ---------- */
if (hasGsap) {
  const sm = gsap.matchMedia();
  sm.add({ motion: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 801px)' }, ctx => {
    const { motion, wide } = ctx.conditions;
    if (!motion) return;

    // 1. headings slide up out of a mask
    $$('.case h2 .in, #contact-h .in').forEach(el => {
      gsap.from(el, { yPercent: 105, duration: 1, ease: 'expo.out',
        scrollTrigger: { trigger: el.closest('h2'), start: 'top 88%' } });
    });

    // 2. images are wiped into view, like a print pulled out
    ScrollTrigger.batch('.gal figure', {
      start: 'top 90%', once: true,
      onEnter: figs => figs.forEach((f, i) => {
        gsap.fromTo(f, { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.out', delay: i * 0.12, clearProps: 'clipPath' });
        gsap.fromTo(f.querySelector('img'), { scale: 1.18 },
          { scale: 1, duration: 1.4, ease: 'power3.out', delay: i * 0.12, clearProps: 'transform' });
      })
    });
    gsap.set('.gal figure', { clipPath: 'inset(100% 0% 0% 0%)' });

    // 3. Siya panorama: pinned, scrolls sideways (wide screens only; phones keep the swipe)
    if (wide) {
      const wrap = $('.swipe-wrap'), track = wrap.querySelector('.swipe'), tip = wrap.querySelector('.swipe-tip');
      const oldTip = tip.textContent;
      wrap.classList.add('pinned');
      tip.textContent = 'Instagram carousel, 9 slides. Keep scrolling to move through them.';
      const dist = () => track.scrollWidth - track.clientWidth;
      gsap.to(track, {
        x: () => -dist(), ease: 'none',
        scrollTrigger: { trigger: wrap, start: 'center center', end: () => '+=' + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1 }
      });
      ctx.add(() => () => { wrap.classList.remove('pinned'); tip.textContent = oldTip; });
    }

    // 4. contact band grows from an inset card to the full screen
    gsap.fromTo('#contact', { clipPath: wide ? 'inset(0% 7% 0% 7% round 28px)' : 'inset(0% 3% 0% 3% round 20px)' },
      { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
        scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'top 20%', scrub: true } });
  });
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- header colour over the blue bands ---------- */
const bar = $('#top-bar');
const blues = [$('.hero'), $('#contact')];
const seen = new Map();
const headObs = new IntersectionObserver(entries => {
  entries.forEach(en => seen.set(en.target, en.isIntersecting));
  bar.classList.toggle('on-blue', [...seen.values()].some(Boolean));
}, { rootMargin: '0px 0px -100% 0px' });
blues.forEach(b => headObs.observe(b));

/* ---------- index hover preview ---------- */
const peek = $('#peek');
if (matchMedia('(hover: hover)').matches) {
  $$('.rows a').forEach(a => {
    a.addEventListener('mouseenter', () => { peek.src = a.dataset.peek; peek.classList.add('on'); });
    a.addEventListener('mouseleave', () => peek.classList.remove('on'));
  });
  window.addEventListener('mousemove', e => {
    peek.style.left = (e.clientX + 170) + 'px';
    peek.style.top = e.clientY + 'px';
  }, { passive: true });
}

/* ---------- carousel buttons ---------- */
$$('.swipe-wrap').forEach(w => {
  const track = w.querySelector('.swipe');
  const step = () => track.querySelector('.slide').getBoundingClientRect().width;
  w.querySelectorAll('[data-dir]').forEach(b => b.addEventListener('click', () =>
    track.scrollBy({ left: step() * +b.dataset.dir, behavior: reduce ? 'auto' : 'smooth' })));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      track.scrollBy({ left: step() * (e.key === 'ArrowRight' ? 1 : -1), behavior: reduce ? 'auto' : 'smooth' });
    }
  });
});

/* ---------- lightbox ---------- */
const lb = $('#lb'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
let group = [], at = 0;
const show = i => {
  at = (i + group.length) % group.length;
  const b = group[at];
  lbImg.src = b.dataset.src; lbImg.alt = b.dataset.cap; lbCap.textContent = b.dataset.cap;
  const multi = group.length > 1;
  $('#lb-prev').hidden = !multi; $('#lb-next').hidden = !multi;
};
document.addEventListener('click', e => {
  const b = e.target.closest('.zoom');
  if (!b) return;
  const scope = b.closest('.case, .cert');
  group = scope ? [...scope.querySelectorAll('.zoom')] : [b];
  show(group.indexOf(b));
  if (lenis) lenis.stop();
  lb.showModal();
});
$('#lb-close').addEventListener('click', () => lb.close());
$('#lb-prev').addEventListener('click', () => show(at - 1));
$('#lb-next').addEventListener('click', () => show(at + 1));
lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
lb.addEventListener('keydown', e => {
  if (group.length < 2) return;
  if (e.key === 'ArrowRight') show(at + 1);
  if (e.key === 'ArrowLeft') show(at - 1);
});
lb.addEventListener('close', () => { if (lenis) lenis.start(); });

/* ---------- copy email ---------- */
$('#copy').addEventListener('click', async e => {
  const btn = e.currentTarget;
  try { await navigator.clipboard.writeText('darshilparikh666@gmail.com'); btn.textContent = 'Email copied'; }
  catch { btn.textContent = 'Select the address to copy it'; }
  setTimeout(() => { btn.textContent = 'Copy email'; }, 2400);
});
}
