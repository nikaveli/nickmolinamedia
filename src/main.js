import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { Flip } from 'gsap/Flip';

// WebKit can run this module before the page's stylesheet has finished loading on a slow connection. GSAP
// records an element's starting values the first time it touches it, so if that happens against the
// unstyled page the hero statement and dim start "visible" and the hero loads with the end state on top of
// the headline. Everything waits here until the stylesheet has actually applied.
const cssApplied = () => getComputedStyle(document.documentElement).getPropertyValue('--navy').trim() !== '';
function main() {
gsap.registerPlugin(ScrollTrigger, ScrollSmoother, Flip);
// iOS/Android browsers resize the viewport as the address bar hides; don't re-measure pins for that.
ScrollTrigger.config({ ignoreMobileResize: true });
// Local test hook (dev server only): ?y=<px> jumps to that scroll position after load so simulator screenshots can land mid-scene.
if (location.hostname === 'localhost') { const y = Number(new URLSearchParams(location.search).get('y')); if (y) window.addEventListener('load', () => setTimeout(() => window.scrollTo(0, y), 800)); }
window.__motion = { gsap, ScrollTrigger };
gsap.defaults({ ease: 'power3.out', duration: 0.8 });
gsap.config({ nullTargetWarn: false });

/* ---------- Motion tokens (see animation-forge + cinematic-scroll-storytelling) ---------- */
const T = {
  enter: 'power4.out',        // confident arrival
  morph: 'power3.inOut',      // in-place change
  exit: 'power2.in',          // departure
  text: 1.0, card: 1.0, section: 0.6, component: 0.35, micro: 0.16,
  wordStagger: 0.045, lineStagger: 0.1, cardStagger: 0.08,
  scrub: 0.9,
};

const mm = gsap.matchMedia();
const isTouch = ScrollTrigger.isTouch === 1;
// Phones flick fast: reveals start as soon as the element enters, run shorter, and complete on their own
// if the flick has already carried the element past the trigger (fastScrollEnd).
if (isTouch) { T.text = 0.7; T.card = 0.75; T.cardStagger = 0.07; }
const REVEAL_START = isTouch ? 'top 100%' : 'top 85%';
// Pinned scenes: desktop eases the scene behind the smooth scroller (scrub 0.9s). Phones have native momentum
// already, and a catch-up tween can be interrupted by a flick that overshoots the top and leave the scene
// half-rendered, so on touch the scene follows the scroll position directly and is rewound/finished outright
// whenever the scroll leaves it.
const SCENE_SCRUB = isTouch ? true : T.scrub;
const hardRewind = (self) => { if (isTouch) self.animation.progress(0); };
const hardFinish = (self) => { if (isTouch) self.animation.progress(1); };
// A flick on a phone moves thousands of pixels a second. Anything entering during one is shown at once
// instead of animated, so the page never looks empty while the scroll settles.
const flicking = (st) => Math.abs(st.getVelocity()) > 1800;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCE = '(prefers-reduced-motion: reduce)';
const DESK = '(min-width: 901px)';
const MOBILE = '(max-width: 900px)';
// Motion runs unless the person asked for reduced motion. Gating on "reduce" (not on
// "no-preference") keeps motion on in browsers that report neither value.
const reduce = window.matchMedia(REDUCE).matches;
// True when this page was reached through the site's own slide transition (set in the document head).
const ARRIVING = document.documentElement.classList.contains('is-arriving');
const motion = (fn) => { if (!reduce) fn(); };
// Responsive scenes: matchMedia runs the callback when either matches; ctx.conditions.desk tells them apart.
const RESPONSIVE = { desk: DESK, mobile: MOBILE };
const responsive = (fn) => { if (!reduce) mm.add(RESPONSIVE, fn); };

/* ---------- Lazy video: load near the viewport, play only while visible ---------- */
const loadIO = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const v = e.target;
    if (v.dataset.poster && !v.poster) v.poster = v.dataset.poster;
    // On a slow link WebKit can show an empty (black) frame between assigning the source and decoding the
    // first frame. The still sits behind the video as its background so that gap shows the room, not black.
    if (v.poster) v.style.backgroundImage = 'url("' + v.poster + '")';
    if (!v.src) { v.src = v.dataset.src; v.load(); }
    loadIO.unobserve(v);
  }
}, { rootMargin: '120% 0px' });
const playIO = new IntersectionObserver((entries) => {
  for (const e of entries) (e.isIntersecting && !reduce && !e.target.dataset.held) ? e.target.play?.().catch(() => {}) : e.target.pause?.();
}, { threshold: 0.05 });
$$('video[data-src]').forEach((v) => { loadIO.observe(v); playIO.observe(v); });

/* ---------- Looping hero videos: honour Reduce Motion, and give people a pause control ---------- */
if (reduce) $$('video[autoplay]').forEach((v) => { v.removeAttribute('autoplay'); v.dataset.held = '1'; v.pause(); });
$$('.vid-pause').forEach((b) => {
  const v = b.closest('section')?.querySelector('#heroVideo, .film-hero__media video');
  if (!v) { b.remove(); return; }
  const show = (held) => { b.classList.toggle('is-paused', held); b.setAttribute('aria-label', held ? 'Play the background video' : 'Pause the background video'); };
  show(reduce);
  b.addEventListener('click', () => {
    const hold = !v.dataset.held;
    if (hold) { v.dataset.held = '1'; v.pause(); } else { delete v.dataset.held; v.play?.().catch(() => {}); }
    show(hold);
  });
});

/* ---------- Hero video: pick the 9:16 or 16:9 cut, re-check on resize ---------- */
const heroVideo = $('#heroVideo');
if (heroVideo) {
  heroVideo.dataset.poster = heroVideo.poster;
  const pick = () => {
    const mobile = window.innerWidth < 700 && window.innerHeight > window.innerWidth;
    const want = mobile ? heroVideo.dataset.mobile : heroVideo.dataset.desktop;
    if (heroVideo.getAttribute('src') === want) return;
    heroVideo.src = want;
    heroVideo.poster = mobile ? heroVideo.dataset.mobilePoster : heroVideo.dataset.poster;
    heroVideo.load();
    if (!reduce && !heroVideo.dataset.held) heroVideo.play?.().catch(() => {});
  };
  pick();
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(pick, 250); });
}

// The three rooms sit right under the hero and must be ready the moment the hero lets go.
window.addEventListener('load', () => setTimeout(() => $$('#shift video').forEach((v) => { if (!v.src && v.dataset.src) { v.src = v.dataset.src; v.load(); } }), 600));

/* ---------- Smooth scroll (pointer devices, motion allowed) ---------- */
if (!reduce) mm.add('(pointer: fine)', () => {
  if (isTouch) return;
  const smoother = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 1.1, effects: false });
  return () => smoother.kill();
});

/* ---------- Nav: translucent after 40px, hides on scroll down, returns on scroll up ---------- */
const nav = $('#nav');
const progress = $('#progress');
let lastY = 0;
let menuOpen = false;
ScrollTrigger.create({
  start: 0, end: 'max',
  onUpdate: (self) => {
    const y = self.scroll();
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > 300 && y > lastY && !menuOpen);
    if (progress) progress.style.transform = `scaleX(${self.progress.toFixed(4)})`;
    lastY = y;
  },
});
// A page can open already scrolled (hash link, restored scroll): set the nav state once without waiting for a scroll.
window.addEventListener('load', () => nav.classList.toggle('is-scrolled', (window.scrollY || 0) > 40));

/* ---------- Mobile menu (clip reveal, staggered links) ---------- */
const menu = $('#menu');
const toggle = $('#navToggle');
const menuTl = gsap.timeline({ paused: true })
  .set(menu, { visibility: 'visible' })
  .to(menu, { clipPath: 'inset(0 0 0% 0)', duration: 0.7, ease: 'power4.inOut' })
  .to('.menu__links a', { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: T.enter }, '-=0.3');
toggle?.addEventListener('click', () => {
  menuOpen = !menuOpen;
  toggle.setAttribute('aria-expanded', String(menuOpen));
  toggle.setAttribute('aria-label', menuOpen ? 'Close menu' : 'Open menu');
  menu.setAttribute('aria-hidden', String(!menuOpen));
  document.body.style.overflow = menuOpen ? 'hidden' : '';
  menuOpen ? menuTl.play() : menuTl.reverse();
  if (menuOpen) setTimeout(() => $('.menu__links a', menu)?.focus({ preventScroll: true }), 80);
});
// Keyboard: Escape closes; Tab cycles between the toggle and the menu's links while it is open.
document.addEventListener('keydown', (e) => {
  if (!menuOpen) return;
  if (e.key === 'Escape') { toggle.click(); toggle.focus(); return; }
  if (e.key !== 'Tab') return;
  const stops = [toggle, ...$$('a', menu)];
  const i = stops.indexOf(document.activeElement);
  const last = stops.length - 1;
  if (i === -1) { e.preventDefault(); stops[0].focus(); }
  else if (e.shiftKey && i === 0) { e.preventDefault(); stops[last].focus(); }
  else if (!e.shiftKey && i === last) { e.preventDefault(); stops[0].focus(); }
});

/* =====================================================================
   SCROLL SCENES — created in page order; pinned scenes carry a higher
   refreshPriority (GSAP refreshes higher numbers first) so their pin
   spacing is in place before anything below them is measured.
   ===================================================================== */

/* ---------- Hero: entrance, then shrink-to-card as the statement takes over ---------- */
const hero = $('#hero');
if (hero) {
  // Staged entrance: headline leads, support copy and CTAs follow (staging + follow-through)
  motion(() => {
    gsap.timeline({ delay: 0.1 })
      .to('#heroTitle .line > span', { y: 0, duration: 1.3, ease: T.enter, stagger: T.lineStagger, onComplete: () => document.getElementById('heroTitle')?.classList.add('is-in') })
      .to('.hero__content .fade-up', { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: T.enter, stagger: 0.1 }, '-=0.8');
  });
  if (reduce) gsap.set('#heroTitle .line > span, .hero__content .fade-up', { y: 0, opacity: 1, filter: 'none' });
  $$('.hero__content .fade-up').forEach((el) => el.classList.remove('fade-up'));

  responsive((ctx) => {
    const { desk } = ctx.conditions;
    gsap.set('#heroMedia', { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
    const tl = gsap.timeline({
      scrollTrigger: {
        id: 'hero', trigger: hero, start: 'top top', end: () => (desk ? '+=120%' : '+=100%'),
        pin: true, scrub: SCENE_SCRUB, anticipatePin: 1, refreshPriority: 3, invalidateOnRefresh: true,
        onLeaveBack: hardRewind, onLeave: hardFinish,
      },
    });
    tl.to('#heroContent', { opacity: 0, y: -80, duration: 0.3, ease: 'none' }, 0)
      .to('.hero__scroll, #hero .vid-pause', { autoAlpha: 0, duration: 0.15, ease: 'none' }, 0)
      .to('#heroMedia', { clipPath: desk ? 'inset(16% 20% 16% 20% round 28px)' : 'inset(22% 8% 22% 8% round 22px)', duration: 0.7, ease: 'power2.inOut' }, 0.12)
      .to('#heroVideo', { scale: 1, duration: 0.7, ease: 'power2.inOut' }, 0.12)
      .to('#heroDim', { opacity: 1, duration: 0.3, ease: 'none' }, 0.3)
      .to('#heroStatement .w', { opacity: 1, y: 0, duration: 0.45, stagger: T.wordStagger, ease: 'none' }, 0.42)
      .to('#heroMedia', { yPercent: -6, duration: 0.3, ease: 'none' }, 0.75);
  });
  if (reduce) gsap.set('#heroStatement', { display: 'none' });
  // DEBUG (localhost only): on-screen state log for phone testing
  if (location.search.includes('nmmdebug')) {
    const box = document.createElement('pre');
    box.style.cssText = 'position:fixed;left:0;bottom:0;z-index:99999;background:#000c;color:#0f0;font:11px/1.3 monospace;margin:0;padding:6px;max-width:100vw;max-height:60vh;overflow:auto;white-space:pre-wrap';
    document.body.appendChild(box);
    const log = [];
    const ev = (name) => () => { if (log.length < 24) log.push(`${(performance.now()/1000).toFixed(2)}s ${name} y=${Math.round(window.scrollY)} h=${innerHeight}`); };
    ScrollTrigger.addEventListener('refresh', ev('refresh'));
    ScrollTrigger.addEventListener('refreshInit', ev('refreshInit'));
    window.addEventListener('resize', ev('resize'));
    window.addEventListener('scroll', ev('scroll'), { passive: true });
    window.addEventListener('load', ev('load'));
    window.addEventListener('pageshow', (e) => ev('pageshow persisted=' + e.persisted)());
    const st = ScrollTrigger.getById('hero');
    const origEnter = st.vars.onEnter, origLeave = st.vars.onLeave, origLB = st.vars.onLeaveBack, origEB = st.vars.onEnterBack;
    st.vars.onLeave = (s) => { ev('onLeave p=' + s.progress.toFixed(2))(); origLeave && origLeave(s); };
    st.vars.onLeaveBack = (s) => { ev('onLeaveBack p=' + s.progress.toFixed(2))(); origLB && origLB(s); };
    st.vars.onEnter = (s) => { ev('onEnter')(); origEnter && origEnter(s); };
    st.vars.onEnterBack = (s) => { ev('onEnterBack')(); origEB && origEB(s); };
    const w = document.querySelector('#heroStatement .w');
    setInterval(() => {
      const t = ScrollTrigger.getById('hero');
      box.textContent = `y=${Math.round(window.scrollY)} ih=${innerHeight} touch=${ScrollTrigger.isTouch} hero start=${Math.round(t.start)} end=${Math.round(t.end)} p=${t.progress.toFixed(3)} tl=${t.animation.progress().toFixed(3)} active=${t.isActive}\nword=${getComputedStyle(w).opacity} dim=${getComputedStyle(document.querySelector('#heroDim')).opacity} content=${getComputedStyle(document.querySelector('#heroContent')).opacity} clip=${getComputedStyle(document.querySelector('#heroMedia')).clipPath}\n` + log.join('\n');
    }, 400);
  }
}

/* ---------- Film hero (inner pages): the frame opens like a film gate, then drifts under the scroll ---------- */
$$('[data-film-hero]').forEach((fh) => {
  const media = $('.film-hero__media', fh), vid = $('video', media), copy = $('.film-hero__copy', fh);
  const lines = $$('.film-hero__title .line > span', fh), rest = $$('.fh-in', fh);
  if (!reduce) vid.play?.().catch(() => {});
  motion(() => {
    gsap.set(media, { clipPath: 'inset(36% 0% 36% 0%)' });
    gsap.set(vid, { scale: 1.28 });
    gsap.timeline({ delay: ARRIVING ? 0.5 : 0.15 })
      .to(media, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' }, 0)
      .to(vid, { scale: 1, duration: 2.4, ease: 'power3.out' }, 0)
      .to(lines, { y: 0, duration: 1.25, ease: T.enter, stagger: T.lineStagger, onComplete: () => fh.querySelector('.film-hero__title')?.classList.add('is-in') }, 0.55)
      .to(rest, { opacity: 1, y: 0, duration: 0.9, ease: T.enter, stagger: 0.1 }, 0.95);
    gsap.to(vid, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: fh, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.fromTo(copy, { yPercent: 0, autoAlpha: 1 }, { yPercent: -14, autoAlpha: 0, ease: 'none', immediateRender: false, scrollTrigger: { trigger: fh, start: 'top top', end: '70% top', scrub: true } });
  });
});

/* ---------- Problem: three builders' reels swipe past inside the phone as the section scrolls ---------- */
const pPhone = $('#problemPhone');
if (pPhone) {
  motion(() => {
    const reel = $('[data-reel]', pPhone), dots = $$('.phone__dots i', pPhone), device = $('.phone', pPhone);
    gsap.timeline({
      scrollTrigger: {
        trigger: pPhone, start: 'top 82%', end: 'bottom 22%', scrub: isTouch ? true : 0.6, invalidateOnRefresh: true,
        onUpdate: (self) => {
          const i = Math.min(2, Math.floor(self.progress * 3));
          dots.forEach((d, k) => d.classList.toggle('is-on', k <= i));
        },
      },
    })
      .fromTo(device, { rotate: 8, y: 48 }, { rotate: 1, y: -36, duration: 1, ease: 'none' }, 0)
      .to(reel, { yPercent: -33.3334, duration: 0.2, ease: 'power2.inOut' }, 0.24)
      .to(reel, { yPercent: -66.6667, duration: 0.2, ease: 'power2.inOut' }, 0.58);
  });
}

/* ---------- Swipe rows (phones): progress bar and a counter-drift on each card's footage ---------- */
$$('[data-slider]').forEach((sl) => {
  const bar = sl.nextElementSibling?.matches('.slider-bar') ? $('i', sl.nextElementSibling) : null;
  const bgs = $$('.who__bg', sl);
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = sl.scrollWidth - sl.clientWidth; if (max <= 0) return;
    if (bar) bar.style.transform = `scaleX(${(0.16 + (sl.scrollLeft / max) * 0.84).toFixed(4)})`;
    if (reduce) return;
    const box = sl.getBoundingClientRect(); const mid = box.left + box.width / 2;
    bgs.forEach((bg) => { const r = bg.parentElement.getBoundingClientRect(); gsap.set(bg, { xPercent: ((r.left + r.width / 2 - mid) / box.width) * -7 }); });
  };
  sl.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
});

/* ---------- Shift: three rooms, three lines, one pinned scrub ---------- */
const shift = $('#shift');
if (shift) {
  const panels = $$('[data-panel]', shift);
  const lines = $$('[data-line]', shift);
  const counter = $('.shift__counter b', shift);
  const bar = $('.shift__bar i', shift);
  responsive((ctx) => {
    const { desk } = ctx.conditions;
    gsap.set(lines, { opacity: 0, y: 40 });
    const tl = gsap.timeline({
      scrollTrigger: {
        id: 'shift', trigger: shift, start: 'top top', end: () => (desk ? '+=160%' : '+=130%'),
        pin: true, scrub: SCENE_SCRUB, anticipatePin: 1, refreshPriority: 2, invalidateOnRefresh: true,
        onLeaveBack: hardRewind, onLeave: hardFinish,
        onUpdate: (self) => {
          counter.textContent = String(Math.min(2, Math.floor(self.progress * 3)) + 1).padStart(2, '0');
          gsap.set(bar, { scaleX: self.progress });
        },
      },
    });
    tl.to(lines[0], { opacity: 1, y: 0, duration: 0.5, ease: 'none' }, 0)
      .to(panels[0].querySelector('video,img'), { scale: 1.08, duration: 3, ease: 'none' }, 0)
      .to(lines[0], { opacity: 0, y: -40, duration: 0.4, ease: 'none' }, 0.9)
      .fromTo(panels[1], { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.6, ease: 'none' }, 0.9)
      .to(lines[1], { opacity: 1, y: 0, duration: 0.5, ease: 'none' }, 1.3)
      .to(lines[1], { opacity: 0, y: -40, duration: 0.4, ease: 'none' }, 1.95)
      .fromTo(panels[2], { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 0.6, ease: 'none' }, 1.95)
      .to(lines[2], { opacity: 1, y: 0, duration: 0.5, ease: 'none' }, 2.35)
      .to({}, { duration: 0.5 });
  });
  if (reduce) {
    // Static fallback: show the last room and the last line, no pin.
    gsap.set(panels.slice(1), { clipPath: 'inset(0 0 0 0)' });
    gsap.set(lines.slice(0, 2), { display: 'none' });
    gsap.set(lines[2], { opacity: 1, y: 0 });
  }
}

/* ---------- Steps: rule draws in, numbers count up ---------- */
$$('[data-step]').forEach((el, i) => {
  ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => setTimeout(() => el.classList.add('is-on'), i * 160) });
});
$$('[data-count]').forEach((el) => {
  const to = Number(el.dataset.count);
  ScrollTrigger.create({
    trigger: el, start: 'top 90%', once: true,
    onEnter: () => gsap.fromTo(el, { innerText: 0 }, { innerText: to, duration: 1.2, ease: 'power2.out', snap: { innerText: 1 } }),
  });
});

/* ---------- Work strip: vertical scroll drives horizontal travel (every device) ---------- */
const track = $('#workTrack');
if (track) {
  motion(() => {
    const dist = () => track.scrollWidth - window.innerWidth + parseFloat(getComputedStyle(track).paddingLeft) * 2;
    const travel = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        id: 'work', trigger: '.work-strip', start: 'top top', end: () => '+=' + dist(),
        pin: '.work-strip__pin', scrub: SCENE_SCRUB, invalidateOnRefresh: true, anticipatePin: 1, refreshPriority: 1,
      },
    });
    // Depth: media inside each card drifts against the strip's travel (containerAnimation).
    $$('.card', track).forEach((card) => {
      const media = card.querySelector('video, img'); if (!media) return;
      gsap.fromTo(media, { xPercent: -7 }, { xPercent: 7, ease: 'none', scrollTrigger: { containerAnimation: travel, trigger: card, start: 'left right', end: 'right left', scrub: true } });
    });
  });
}

/* ---------- Sticky card stack: earlier cards recede as the next arrives ---------- */
const cards = $$('.stack-card');
if (cards.length) {
  motion(() => {
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.92 + i * 0.015, autoAlpha: 0.72, y: -24, ease: 'none',
        scrollTrigger: { trigger: next, start: 'top 78%', end: 'top 24%', scrub: 0.6, invalidateOnRefresh: true },
      });
    });
  });
}

/* ---------- Marquee: linear loop, speeds up with scroll velocity ---------- */
const marquee = $('#marquee');
if (marquee) {
  motion(() => {
    // Four copies of the line; moving one copy's width (25%) loops seamlessly and keeps the row full on wide screens.
    const loop = gsap.to(marquee, { xPercent: -25, duration: 26, ease: 'none', repeat: -1 });
    const st = ScrollTrigger.create({
      onUpdate: (self) => gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(self.getVelocity()) / 500, 4), duration: 0.5, overwrite: true }),
    });
    return () => { loop.kill(); st.kill(); };
  });
}

/* ---------- Parallax: small distances, halved on mobile ---------- */
$$('[data-parallax]').forEach((el) => {
  const p = Number(el.dataset.parallax) * 100;
  responsive((ctx) => {
    const amt = ctx.conditions.desk ? p : p * 0.7;
    gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1, invalidateOnRefresh: true } });
  });
});

/* ---------- Media drift: card media slides against the scroll (depth without a pin) ---------- */
motion(() => {
  const media = $$('.who__bg, .stack-card__media > video, .stack-card__media > img, .work-grid .card video, .work-grid .card img, .step--media video, .phones .phone video, .site-banner video');
  media.forEach((m) => {
    const box = m.parentElement; if (!box) return;
    gsap.set(m, { scale: 1.16, transformOrigin: 'center' });
    gsap.fromTo(m, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: 0.8, invalidateOnRefresh: true } });
  });
});

/* ---------- Footer: slow upward handoff ---------- */
const footer = $('.footer');
if (footer) {
  motion(() => {
    gsap.fromTo(footer, { yPercent: -8, autoAlpha: 0.85 }, { yPercent: 0, autoAlpha: 1, ease: 'none', scrollTrigger: { trigger: footer, start: 'top bottom', end: 'top 45%', scrub: 1 } });
  });
}

/* ---------- Footer mark: the name fitted edge to edge, rising word by word ---------- */
const mark = $('#footerMark');
if (mark) {
  const fit = () => {
    mark.style.fontSize = ''; mark.style.width = 'max-content';
    const natural = mark.offsetWidth; mark.style.width = '';
    if (natural) mark.style.fontSize = (parseFloat(getComputedStyle(mark).fontSize) * (mark.clientWidth / natural) * 0.995).toFixed(2) + 'px';
  };
  fit(); document.fonts?.ready.then(fit);
  let mt; window.addEventListener('resize', () => { clearTimeout(mt); mt = setTimeout(fit, 200); });
  motion(() => {
    ScrollTrigger.create({
      trigger: mark, start: 'top 98%', once: true,
      onEnter: () => gsap.to($$('.line > span', mark), { y: 0, duration: 1.3, ease: T.enter, stagger: 0.09 }),
    });
  });
}

/* ---------- Slide-over sections: each section lands on the last with a rounded edge; the one beneath recedes ---------- */
const slideOvers = $$('main > section').filter((sec) => sec.previousElementSibling && !sec.classList.contains('hero') && !sec.classList.contains('shift'));
slideOvers.forEach((sec) => sec.classList.add('slide-over'));
motion(() => {
  slideOvers.forEach((sec) => {
    const prev = sec.previousElementSibling;
    // Never transform a pin-spacer: on touch devices pins are position: fixed, and a transformed parent breaks them.
    if (!prev || prev.matches('.hero, .shift, .work-strip, .stack, .marquee, .pin-spacer')) return;
    gsap.to(prev, {
      scale: 0.96, autoAlpha: 0.55, transformOrigin: 'center bottom', ease: 'none',
      // Starts once the next sheet covers the lower third, so the last paragraph of a section is still read at full strength.
      scrollTrigger: { trigger: sec, start: 'top 68%', end: 'top 8%', scrub: 0.6, invalidateOnRefresh: true },
    });
  });
});

/* ---------- Clip reveals: media wipes open from the top while easing out of a push-in ---------- */
motion(() => {
  $$('[data-reveal-clip]').forEach((el) => {
    const media = el.querySelector('video, img') || el;
    gsap.set(el, { clipPath: 'inset(0 0 100% 0)' });
    gsap.set(media, { scale: 1.18 });
    ScrollTrigger.create({
      trigger: el, start: isTouch ? 'top 96%' : 'top 82%', once: true, fastScrollEnd: true,
      onEnter: (self) => flicking(self)
        ? gsap.set([el, media], { clipPath: 'inset(0 0 0% 0)', scale: 1 })
        : gsap.timeline()
          .to(el, { clipPath: 'inset(0 0 0% 0)', duration: 1.3, ease: 'power4.inOut' })
          .to(media, { scale: 1, duration: 1.8, ease: T.enter }, 0.1),
    });
  });
});
if (reduce) $$('[data-reveal-clip]').forEach((el) => gsap.set(el, { clearProps: 'clipPath' }));

/* ---------- Closing call and next project: the frame opens from a card to full bleed (the hero's move, reversed) ---------- */
motion(() => {
  $$('.cta__bg, .next-film__bg').forEach((bg) => {
    gsap.fromTo(bg, { scale: 1.14, clipPath: 'inset(18% 10% 18% 10% round 28px)' }, {
      scale: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
      scrollTrigger: { trigger: bg.parentElement, start: 'top 92%', end: 'top 12%', scrub: isTouch ? true : 0.8, invalidateOnRefresh: true },
    });
  });
});

/* ---------- Hero drift: the frame follows the pointer a few pixels (desktop) ---------- */
if (!reduce) mm.add('(pointer: fine)', () => {
  const hv = $('#heroVideo'); const h = $('#hero'); if (!hv || !h) return;
  const toX = gsap.quickTo(hv, 'x', { duration: 1.2, ease: 'power3.out' });
  const toY = gsap.quickTo(hv, 'y', { duration: 1.2, ease: 'power3.out' });
  const move = (e) => { const r = h.getBoundingClientRect(); toX(((e.clientX - r.left) / r.width - 0.5) * 24); toY(((e.clientY - r.top) / r.height - 0.5) * 16); };
  h.addEventListener('mousemove', move);
  return () => h.removeEventListener('mousemove', move);
});

/* ---------- Slide page transitions: a camel edge leads, the navy sheet follows ---------- */
const curtain = $('#curtain'), curtainEdge = $('#curtainEdge');
if (curtain) {
  const arriving = ARRIVING;
  try { sessionStorage.removeItem('nmm-t'); } catch {}
  if (arriving && !reduce) {
    gsap.set([curtain, curtainEdge], { yPercent: 0 });
    gsap.timeline({ onComplete: () => document.documentElement.classList.remove('is-arriving') })
      .to('.curtain__name', { opacity: 0, y: -10, duration: 0.3, ease: T.exit }, 0.1)
      .to(curtain, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, 0.15)
      .to(curtainEdge, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, 0.27);
  } else {
    document.documentElement.classList.remove('is-arriving');
    gsap.set([curtain, curtainEdge], { yPercent: 100 });
  }
  if (!reduce) {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]'); if (!a) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.hash) { const target = document.querySelector(url.hash); if (target) { e.preventDefault(); if (menuOpen) toggle.click(); const y = target.getBoundingClientRect().top + (window.scrollY || 0) - 20; (ScrollSmoother.get() ? ScrollSmoother.get().scrollTo(target, true, 'top 20px') : window.scrollTo({ top: y, behavior: 'smooth' })); } return; }
      if (!/\.html$|\/$/.test(url.pathname)) return;
      e.preventDefault();
      try { sessionStorage.setItem('nmm-t', '1'); } catch {}
      gsap.set('.curtain__name', { opacity: 0, y: 10 });
      gsap.timeline({ onComplete: () => { location.href = url.href; } })
        .fromTo(curtainEdge, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power4.inOut' }, 0)
        .fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power4.inOut' }, 0.1)
        .to('.curtain__name', { opacity: 1, y: 0, duration: 0.35, ease: T.enter }, '-=0.25');
    });
  }
}

/* ---------- Portfolio: parallax walls, chapter words, hero mosaic, tile lightbox ---------- */
if ($('.is-portfolio') || document.body.classList.contains('is-portfolio')) {
  // Phones and tablets: re-pack every wall into two level columns (three for the reels wall) so the
  // columns can drift against each other the way they do on desktop, with no holes beside tall reels.
  if (window.matchMedia(MOBILE).matches) $$('[data-wall]').forEach((w) => {
    const tiles = $$('.tile', w);
    const n = w.classList.contains('wall--5') || w.classList.contains('wall--6') ? 3 : 2;
    const speeds = [-40, 26, -34];
    const cols = Array.from({ length: n }, (_, i) => { const c = document.createElement('div'); c.className = 'wall__col'; c.dataset.col = ''; c.dataset.speed = String(speeds[i]); return c; });
    const h = Array(n).fill(0);
    tiles.forEach((t) => { const i = h.indexOf(Math.min(...h)); cols[i].appendChild(t); h[i] += t.classList.contains('tile--v') ? 1.78 : 0.5625; });
    w.replaceChildren(...cols);
  });
  responsive((ctx) => {
    $$('[data-wall]').forEach((w) => {
      $$('[data-col]', w).forEach((col) => {
        const speed = Number(col.dataset.speed);
        gsap.fromTo(col, { y: -speed }, { y: speed, ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom top', scrub: 1.2, invalidateOnRefresh: true } });
      });
    });
    $$('[data-chapter]').forEach((ch) => {
      const word = $('[data-chapter-word]', ch); const bg = $('[data-chapter-bg]', ch);
      gsap.fromTo(word, { xPercent: 12 }, { xPercent: -12, ease: 'none', scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: 1 } });
      gsap.fromTo(bg, { scale: 1.18, yPercent: -8 }, { scale: 1, yPercent: 8, ease: 'none', scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: 1 } });
    });
    $$('.pf-hero__cell').forEach((cell) => {
      const d = Number(cell.dataset.depth);
      gsap.to(cell, { yPercent: -18 * d, ease: 'none', scrollTrigger: { trigger: '#pfHero', start: 'top top', end: 'bottom top', scrub: 0.8 } });
    });
  });
  if (!reduce) mm.add('(pointer: fine)', () => {
    const hero = $('#pfHero'); if (!hero) return;
    const cells = $$('.pf-hero__cell').map((c) => ({ el: c, d: Number(c.dataset.depth), x: gsap.quickTo(c, 'x', { duration: 1.4, ease: 'power3.out' }), y: gsap.quickTo(c, 'y', { duration: 1.4, ease: 'power3.out' }) }));
    const move = (e) => { const r = hero.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5; cells.forEach((c) => { c.x(px * -22 * c.d); c.y(py * -14 * c.d); }); };
    hero.addEventListener('mousemove', move);
    return () => hero.removeEventListener('mousemove', move);
  });
  // Tile lightbox: reuse the film modal with a looping clip
  $$('[data-clip]').forEach((b) => b.addEventListener('click', () => openFilm('./media/clips/' + b.dataset.clip + '.mp4', { loop: true, vertical: b.classList.contains('tile--v') })));
}

/* ---------- Generic reveals: masked lines, blur-in blocks. Play once. ---------- */
motion(() => {
  $$('.reveal-lines').forEach((el) => {
    const spans = $$('.line > span', el);
    ScrollTrigger.create({
      trigger: el, start: REVEAL_START, once: true, fastScrollEnd: true,
      onEnter: (self) => flicking(self) ? gsap.set(spans, { y: 0 }) : gsap.to(spans, { y: 0, duration: T.text, ease: T.enter, stagger: T.lineStagger }),
    });
  });
  const shown = (els) => { els.forEach((el) => el.classList.remove('fade-up')); gsap.set(els, { clearProps: 'opacity,transform,filter' }); };
  ScrollTrigger.batch('.fade-up', {
    start: isTouch ? 'top 100%' : 'top 90%', once: true, interval: 0.1, batchMax: 6, fastScrollEnd: true,
    onEnter: (els, triggers) => (triggers[0] && flicking(triggers[0])) ? shown(els) : gsap.to(els, {
      opacity: 1, y: 0, filter: 'blur(0px)', duration: T.text, ease: T.enter, stagger: T.cardStagger, overwrite: true,
      onComplete: () => shown(els),
    }),
  });
  // Slide reveals: once in, the attribute comes off so hover transitions and layout own the element again.
  const slid = (els) => els.forEach((el) => { el.removeAttribute('data-slide'); gsap.set(el, { clearProps: 'opacity,transform' }); });
  ScrollTrigger.batch('[data-slide]', {
    start: isTouch ? 'top 100%' : 'top 88%', once: true, interval: 0.1, batchMax: 6, fastScrollEnd: true,
    onEnter: (els, triggers) => (triggers[0] && flicking(triggers[0])) ? slid(els) : gsap.to(els, {
      opacity: 1, x: 0, y: 0, duration: T.card, ease: T.enter, stagger: 0.09, overwrite: true, onComplete: () => slid(els),
    }),
  });
  // Work grid: one staged entrance, then Flip owns the cards' opacity and position.
  const grid = $('#workGrid');
  if (grid) {
    ScrollTrigger.create({
      trigger: grid, start: REVEAL_START, once: true, fastScrollEnd: true,
      onEnter: (self) => { if (!flicking(self)) gsap.from($$('.card', grid), { y: 40, autoAlpha: 0, duration: T.card, ease: T.enter, stagger: { each: T.cardStagger, grid: 'auto', from: 'start' }, clearProps: 'all' }); },
    });
  }
});
if (reduce) gsap.set('.fade-up, .reveal-lines .line > span', { opacity: 1, y: 0, filter: 'none', clearProps: 'filter' });

/* =====================================================================
   INTERACTION
   ===================================================================== */

/* ---------- FAQ accordion ---------- */
$$('.faq__item').forEach((item) => {
  const q = $('.faq__q', item), a = $('.faq__a', item);
  q.addEventListener('click', () => {
    const open = item.classList.toggle('is-open');
    q.setAttribute('aria-expanded', String(open));
    gsap.to(a, { height: open ? 'auto' : 0, duration: open ? 0.55 : 0.4, ease: open ? T.morph : T.exit, onComplete: () => ScrollTrigger.refresh() });
  });
});

/* ---------- Work filters: Flip keeps every card's journey continuous ---------- */
const filters = $('#filters');
if (filters) {
  const grid = $('#workGrid');
  filters.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.classList.contains('is-active')) return;
    $$('button', filters).forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    const f = b.dataset.filter;
    const items = $$('.card', grid);
    const state = Flip.getState(items);
    items.forEach((c) => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.filter !== f));
    Flip.from(state, {
      duration: 0.8, ease: T.morph, stagger: 0.03, absolute: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.96, filter: 'blur(6px)' }, { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.7, ease: T.enter, clearProps: 'filter' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.35, ease: T.exit }),
      onComplete: () => ScrollTrigger.refresh(),
    });
  });
}

/* ---------- Film modal ---------- */
const modal = $('#filmModal'), filmVideo = $('#filmVideo'), filmClose = $('#filmClose'), filmEnd = $('#filmEnd');
let filmOpener = null;
function openFilm(src, { loop = false, vertical = false } = {}) {
  filmOpener = document.activeElement;
  filmVideo.loop = loop; filmVideo.src = src; if (filmEnd) filmEnd.hidden = true;
  modal.classList.toggle('modal--v', vertical);
  modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false');
  gsap.fromTo('.modal__body', { scale: 0.96, y: 16 }, { scale: 1, y: 0, duration: 0.5, ease: T.enter });
  filmVideo.play().catch(() => {});
  filmClose.focus({ preventScroll: true });
}
$$('[data-film]').forEach((b) => b.addEventListener('click', () => openFilm(b.dataset.film)));
// When a film (not a looping clip) finishes, ask for the booking instead of leaving a black frame.
filmVideo?.addEventListener('ended', () => {
  if (filmVideo.loop || !filmEnd) return;
  filmEnd.hidden = false;
  gsap.fromTo(filmEnd, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: T.enter });
  $('a', filmEnd).focus({ preventScroll: true });
});
$('#filmReplay')?.addEventListener('click', () => { filmEnd.hidden = true; filmVideo.currentTime = 0; filmVideo.play().catch(() => {}); filmVideo.focus({ preventScroll: true }); });
const closeModal = () => {
  gsap.to('.modal__body', { scale: 0.97, y: 10, duration: 0.25, ease: T.exit });
  modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true');
  filmVideo.pause(); filmVideo.removeAttribute('src'); filmVideo.load();
  filmOpener?.focus?.({ preventScroll: true }); filmOpener = null;
};
// Tab stays between the close button and the player's controls while the film is open.
modal?.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return;
  const stops = filmEnd && !filmEnd.hidden ? [filmClose, ...$$('a, button', filmEnd)] : [filmClose, filmVideo];
  const i = stops.indexOf(document.activeElement);
  e.preventDefault();
  stops[(i + (e.shiftKey ? -1 : 1) + stops.length) % stops.length].focus();
});
$('#filmClose')?.addEventListener('click', closeModal);
modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal(); });

/* ---------- Buttons: magnetic pull on hover, squash on press ---------- */
if (!reduce) mm.add('(pointer: fine)', () => {
  $$('[data-magnetic]').forEach((el) => {
    const move = (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.22, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.5, ease: T.enter });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: 'power3.out' });
    const down = () => gsap.to(el, { scaleY: 0.95, scaleX: 1.02, duration: T.micro, ease: T.exit });
    const up = () => gsap.to(el, { scaleY: 1, scaleX: 1, duration: 0.3, ease: 'back.out(2)' });
    el.addEventListener('mousemove', move); el.addEventListener('mouseleave', leave);
    el.addEventListener('mousedown', down); el.addEventListener('mouseup', up);
    return () => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); el.removeEventListener('mousedown', down); el.removeEventListener('mouseup', up); };
  });
});

/* ---------- Contact form ---------- */
const form = $('#shootForm');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = $('button[type=submit]', form), err = $('#formErr'); btn.disabled = true; btn.textContent = 'Sending…'; err.hidden = true;
  try {
    const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error('send failed');
    err.hidden = true;
    const ok = $('#formOk'); ok.textContent = isVideoPackage() ? "Got it. I'll take a look at your project and get back to you within one business day." : "Got it. I'll call or text you within one business day to lock in a date.";
    gsap.from(ok, { y: 12, opacity: 0, duration: 0.5, ease: T.enter });
    form.reset(); btn.textContent = 'Sent';
  } catch { btn.disabled = false; btn.textContent = 'Try again'; err.hidden = false; }
});
// A package button elsewhere on the site arrives as ?package=…; preselect it so the choice carries through.
const pkgSelect = $('#formPackage');
// Project Videos are made from photos the builder already has, so that choice asks for a link instead of a
// shoot date and the button says what it sends.
const isVideoPackage = () => ['Project Videos', 'Monthly Video Plan'].includes(pkgSelect?.value);
if (pkgSelect) {
  const want = { 'project-film': 'Project Film', 'build-story': 'Build Story', 'film-plan': 'Builder Film Plan', website: 'Signature Website', 'project-videos': 'Project Videos', 'video-plan': 'Monthly Video Plan' }[new URLSearchParams(location.search).get('package')];
  if (want) pkgSelect.value = want;
  const submit = $('button[type=submit]', form), finish = $('#formFinish'), link = $('#formLink');
  const sync = () => {
    const v = isVideoPackage();
    submit.textContent = v ? 'Send my project' : 'Request a shoot';
    finish.hidden = v; link.hidden = !v;
  };
  sync();
  pkgSelect.addEventListener('change', sync);
  // Arriving from the services page: the hero asks for a project, not a shoot.
  if (isVideoPackage()) {
    document.title = 'Send Me a Project | Nick Molina Media';
    const lines = $$('.film-hero__title .line > span'), lead = $('.film-hero__lead');
    if (lines.length === 2) { lines[0].textContent = 'Send me'; lines[1].textContent = 'one project.'; }
    if (lead) lead.textContent = "Paste a link to one finished project. I'll get back to you within one business day.";
  }
}

/* ---------- Arriving on an in-page link from another page (the menu's Pricing link) ----------
   The browser jumps to the anchor before the pinned scenes have added their scroll length, so it lands
   short. Once everything is measured, go to the real position. */
window.addEventListener('load', () => {
  if (!location.hash) return;
  let target = null;
  try { target = document.querySelector(location.hash); } catch { return; }
  if (!target) return;
  setTimeout(() => {
    ScrollTrigger.refresh();
    const sm = ScrollSmoother.get();
    if (sm) sm.scrollTo(target, false, 'top 20px');
    else window.scrollTo(0, target.getBoundingClientRect().top + (window.scrollY || 0) - 20);
  }, 400);
});

/* ---------- Refresh once fonts and media have settled ---------- */
window.addEventListener('load', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

if (cssApplied()) main();
else {
  let started = false;
  const go = () => { if (!started) { started = true; main(); } };
  document.querySelectorAll('link[rel="stylesheet"]').forEach((l) => l.addEventListener('load', () => cssApplied() && go(), { once: true }));
  const poll = setInterval(() => { if (cssApplied()) { clearInterval(poll); go(); } }, 50);
  setTimeout(() => { clearInterval(poll); go(); }, 8000);
}
