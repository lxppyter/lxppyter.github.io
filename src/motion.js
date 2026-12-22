import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText);

// Mirrored in index.css, which decides who gets the preview.
const MOUSE = '(hover: hover) and (pointer: fine)';

const CIPHER = '#!.-_^,${}]()[{+%/'; // No HTML, which would swallow letters
const EDGE = 16; // Between what floats and the edges of the screen
const BEHIND = 36; // Between the pointer and the preview
const FULL = 'inset(0% 0% 0% 0%)';
const FROM_BELOW = 'inset(100% 0% 0% 0%)';
const FROM_ABOVE = 'inset(0% 0% 100% 0%)';
const CENTRE_LINE = 'inset(50% 0% 50% 0%)';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => gsap.utils.toArray(selector);

/** Smooth scrolling needs a steady main thread; weaker machines stay native. */
function createLenis() {
  const capable =
    (navigator.hardwareConcurrency ?? 8) > 4 &&
    (navigator.deviceMemory ?? 8) > 4 &&
    window.matchMedia('(pointer: fine)').matches;
  if (!capable) return null;

  const lenis = new Lenis({ lerp: 0.12 });
  const raf = (time) => lenis.raf(time * 1000);
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  return {
    start: () => lenis.start(),
    stop: () => lenis.stop(),
    scrollTo: (target) => lenis.scrollTo(target),
    destroy() {
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    },
  };
}

/** Scrolls to sections without adding their #id to the address. */
function cleanAnchors(lenis) {
  const onClick = (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = $(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    if (lenis) lenis.scrollTo(target);
    else target.scrollIntoView({ behavior: 'smooth' });
  };
  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}

/**
 * The boot screen. A hairline fills while a small lens uncovers a phrase. Then
 * the line gathers into a red point, which opens onto the hero.
 *
 * The lens works like the one in the hero: a round window moves one way and
 * the text inside it the other. A dark sheet moves along with the window, so
 * the phrase stays visible wherever the lens has been.
 */
function boot(lenis, introLens) {
  const root = document.documentElement;
  const preloader = $('[data-preloader]');
  const count = $('[data-preloader-count]');
  const progress = { value: 0, shown: 0 };
  const COUNT = 2;
  // Wide enough to clear the corners of the screen
  const across = () => Math.hypot(window.innerWidth, window.innerHeight) + 8;
  lenis?.stop();

  const phrase = $('[data-phrase]');
  const lens = $('[data-phrase-lens]');
  const start = lens.offsetWidth * -0.6; // Just clear of the text
  const end = phrase.offsetWidth - start;
  const sweep = { duration: 1.9, ease: 'sine.inOut' };

  gsap
    .timeline()
    .to(progress, {
      value: 100,
      duration: COUNT,
      ease: 'power2.inOut',
      onUpdate: () => {
        const value = Math.floor(progress.value);
        if (value === progress.shown) return;
        progress.shown = value;
        count.textContent = `${String(value).padStart(2, '0')}%`;
      },
    })
    .fromTo(
      '[data-preloader-fill]',
      { scaleX: 0 },
      { scaleX: 1, duration: COUNT, ease: 'power2.inOut' },
      0,
    )
    .fromTo([lens, '[data-phrase-sheet]'], { x: start }, { x: end, ...sweep }, 0.1)
    .fromTo('[data-phrase-secret]', { x: -start }, { x: -end, ...sweep }, 0.1)
    .fromTo(
      lens,
      { scale: 0 },
      { scale: 1, duration: 0.4, ease: 'power3.out' },
      0.1,
    )
    .to(lens, { scale: 0, duration: 0.35, ease: 'power3.in' }, 1.65)
    // A moment to read it
    .to(
      '[data-preloader-part]',
      { opacity: 0, duration: 0.45, ease: 'power2.out' },
      '+=0.4',
    )
    .set('[data-preloader-fill]', { transformOrigin: '50% 50%' }, '<')
    .to(
      '[data-preloader-fill]',
      { scaleX: 0, duration: 0.7, ease: 'expo.inOut' },
      '<',
    )
    .fromTo(
      '[data-preloader-point]',
      { scale: 0 },
      { scale: 1, duration: 0.5, ease: 'expo.out' },
      '-=0.3',
    )
    // The phrase is the last thing to go before the point opens.
    .to(phrase, { opacity: 0, duration: 0.5, ease: 'power2.in' }, '<')
    .call(() => preloader.classList.add('is-opening'))
    .fromTo(
      '[data-preloader-iris]',
      { width: 6, height: 6 },
      {
        width: across,
        height: across,
        duration: 1.3,
        ease: 'expo.inOut',
        onComplete: () => {
          root.classList.add('is-loaded');
          lenis?.start();
          ScrollTrigger.refresh();
        },
      },
    )
    .from(
      '[data-frame-line]',
      { scaleY: 0, duration: 1.6, ease: 'expo.inOut', stagger: 0.12 },
      '-=0.8',
    )
    // The title is already there and still. The lens is what moves.
    .add(introLens, '<0.2')
    .add(() => {
      const notice = $('[data-notice]');
      gsap.to(notice, {
        duration: 1.4,
        ease: 'none',
        scrambleText: { text: notice.textContent, chars: CIPHER, speed: 0.4 },
      });
    }, '<');
}

/** Scroll-linked motion that everyone with motion gets. */
function scrollScenes() {
  gsap.to('[data-drift]', {
    xPercent: (_, line) => Number(line.dataset.drift),
    ease: 'none',
    scrollTrigger: {
      trigger: '[data-hero]',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  });

  gsap.fromTo(
    '[data-progress-line]',
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.4 },
    },
  );

  // The navigation steps out of the way going down, and returns going up.
  const nav = $('[data-nav]');
  let navHidden = false;
  const hideNav = (hidden) => {
    if (hidden === navHidden) return;
    navHidden = hidden;
    gsap.to(nav, {
      yPercent: hidden ? -110 : 0,
      duration: 0.6,
      ease: 'power3.out',
      overwrite: true,
    });
  };
  ScrollTrigger.create({
    start: 120,
    end: 'max',
    onUpdate: ({ direction }) => hideNav(direction > 0),
    onLeaveBack: () => hideNav(false),
  });
  // Dark over the one light section. Blending it with the page would make the
  // browser redo that work on every frame.
  ScrollTrigger.create({
    trigger: '#contact',
    start: 'top 40px',
    end: 'bottom 40px',
    toggleClass: { targets: nav, className: 'is-on-light' },
  });

  // The glow only breathes while it can be seen.
  ScrollTrigger.create({
    trigger: '[data-hero]',
    start: 'top bottom',
    end: 'bottom top',
    toggleClass: 'is-visible',
  });

  // Every project draws its rule, then its title rises over it.
  $$('[data-project]').forEach((row) => {
    gsap.from(row.querySelector('[data-title]'), {
      y: 50,
      opacity: 0,
      duration: 1,
      delay: 0.45,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: row,
        start: 'top 92%',
        once: true,
        onEnter: () => {
          row.classList.add('is-drawn');
          replayIncident(row);
        },
      },
    });
  });

  // Each statement lights up word by word as it is read.
  $$('[data-lead]').forEach((lead) => {
    const { words } = SplitText.create(lead, { type: 'words', aria: 'none' });
    gsap.fromTo(
      words,
      { opacity: 0.2 },
      {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: {
          trigger: lead,
          start: 'top 85%',
          end: 'bottom 50%',
          scrub: 0.5,
        },
      },
    );
  });

  noticePath();
}

/**
 * An incident plays out again as it comes into view: the state is deciphered
 * through each stage until it settles on Resolved, and the number that proves
 * the fix counts up to its value. The page already holds the final text.
 */
function replayIncident(row) {
  const state = row.querySelector('[data-state]');
  const count = row.querySelector('[data-count]');

  if (state) {
    const final = state.textContent;
    const stage = (text, duration) => ({
      duration,
      ease: 'none',
      scrambleText: { text, chars: CIPHER, speed: 0.6 },
    });
    gsap
      .timeline({ delay: 0.5 })
      .set(state, { textContent: 'Detected' })
      .to(state, stage('Investigating', 0.6), '+=0.35')
      .to(state, stage(final, 0.6), '+=0.45');
  }

  if (count) {
    const target = Number(count.dataset.count);
    const value = { now: 0 };
    count.textContent = '0';
    gsap.to(value, {
      now: target,
      duration: 1.6,
      delay: 0.6,
      ease: 'expo.out',
      onUpdate: () => {
        count.textContent = String(Math.round(value.now));
      },
    });
  }
}

/**
 * The notice rests in three places: top centre, bottom right (About) and top
 * left (Work). Between them it travels only as far as the page is scrolled.
 * The percentages line it up with the edges whatever its size, which changes
 * while its text is being deciphered.
 */
function noticePath() {
  const notice = $('[data-notice]');
  const glide = { duration: 0.8, ease: 'power3.out' };
  const setters = ['x', 'xPercent', 'y', 'yPercent'].map((property) => [
    property,
    gsap.quickTo(notice, property, glide),
  ]);
  const ease = gsap.parseEase('sine.inOut');
  let path = [];

  const measure = () => {
    const screen = window.innerHeight;
    const topOf = (id) => $(id).getBoundingClientRect().top + window.scrollY;
    const aside = window.innerWidth / 2 - EDGE;
    const top = notice.offsetTop;
    const corner = {
      x: aside,
      xPercent: -100,
      y: screen - top - EDGE * 2,
      yPercent: -100,
    };
    const about = topOf('#about');
    const work = topOf('#work');
    path = [
      { at: 0, x: 0, xPercent: -50, y: 0, yPercent: 0 },
      { at: about, ...corner },
      { at: Math.max(about, work - screen), ...corner },
      {
        at: work,
        x: -aside,
        xPercent: 0,
        y: Math.max(0, 84 - top),
        yPercent: 0,
      },
    ];
  };

  const move = (scroll) => {
    const next = path.findIndex(({ at }) => at > scroll);
    const to = path.at(next); // The last place once every other is behind
    const from = next > 0 ? path[next - 1] : to;
    const part = to === from ? 1 : ease((scroll - from.at) / (to.at - from.at));
    setters.forEach(([property, set]) =>
      set(gsap.utils.interpolate(from[property], to[property], part)),
    );
  };

  measure();
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => move(self.scroll()),
    onRefresh: (self) => {
      measure();
      move(self.scroll());
    },
  });

  const fade = (autoAlpha) => () =>
    gsap.to(notice, { autoAlpha, duration: 0.5, overwrite: 'auto' });
  ScrollTrigger.create({
    trigger: '#contact',
    start: 'top 80%',
    onEnter: fade(0),
    onLeaveBack: fade(1),
  });
}

/**
 * A lens onto the layer hidden under the hero. It crosses the title by itself
 * once the boot screen lifts, then stays with the pointer. Holding the mouse
 * button down opens the whole layer.
 *
 * The lens is a round window that moves and scales, and the layer inside it
 * does the exact opposite, so it stays put. Nothing is ever painted again.
 */
function heroLens() {
  const hero = $('[data-hero]');
  const glass = $('[data-lens]');
  const secret = $('[data-secret]');
  const lens = { x: 0, y: 0, r: 0 };
  const drawn = { x: 0, y: 0, r: 0 };
  const LENS = 500; // Half of .hero-lens
  const render = () => {
    const { x, y, r } = lens;
    if (x === drawn.x && y === drawn.y && r === drawn.r) return;
    const visible = r > 0.5;
    if (visible !== drawn.r > 0.5)
      glass.style.visibility = visible ? 'visible' : '';
    Object.assign(drawn, lens);
    if (!visible) return;
    const scale = r / LENS;
    glass.style.transform = `translate3d(${x - r}px, ${y - r}px, 0) scale(${scale})`;
    secret.style.transform = `scale(${1 / scale}) translate3d(${r - x}px, ${r - y}px, 0)`;
  };
  const size = () => gsap.utils.clamp(90, 210, window.innerWidth * 0.14);
  const everything = () => Math.hypot(hero.offsetWidth, hero.offsetHeight);

  let ready = false; // Nothing reacts behind the boot screen
  let sweep;
  let holding = false;
  let open = false;

  const grow = (r, duration = 0.7, ease = 'expo.out') =>
    gsap.to(lens, { r, duration, ease, overwrite: 'auto' });

  const trail = { duration: 0.6, ease: 'power3.out' };
  const moveX = gsap.quickTo(lens, 'x', trail);
  const moveY = gsap.quickTo(lens, 'y', trail);
  const follow = ({ pageX: x, pageY: y }) => {
    // The hero starts at the top of the page, so page coordinates are its own.
    // Open right where the pointer is, then trail it softly.
    if (!open && lens.r < 1) {
      moveX(x, x);
      moveY(y, y);
    } else {
      moveX(x);
      moveY(y);
    }
  };

  const takeOver = () => {
    if (!sweep) return;
    sweep.kill();
    sweep = undefined;
  };

  const onMove = (event) => {
    if (!ready || event.pointerType !== 'mouse') return;
    takeOver();
    follow(event);
    if (!open) {
      open = true;
      grow(size());
    }
  };
  const onDown = (event) => {
    if (!ready || event.button !== 0 || event.target.closest('a')) return;
    takeOver();
    follow(event);
    open = true;
    if (event.pointerType === 'mouse') {
      holding = true;
      grow(everything(), 1.1, 'expo.inOut');
    } else {
      grow(size());
    }
  };
  const onUp = (event) => {
    if (event.pointerType !== 'mouse') {
      if (open) onLeave();
      return;
    }
    if (!holding) return;
    holding = false;
    if (open) grow(size(), 0.9);
  };
  function onLeave() {
    if (!open) return;
    open = false;
    holding = false;
    grow(0, 0.6, 'expo.inOut');
  }

  render();
  gsap.ticker.add(render);
  hero.addEventListener('pointermove', onMove, { passive: true });
  hero.addEventListener('pointerdown', onDown);
  hero.addEventListener('pointerleave', onLeave);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);

  return {
    intro() {
      ready = true;
      const { offsetWidth: w, offsetHeight: h } = hero;
      Object.assign(lens, { x: w * 0.12, y: h * 0.36, r: 0 });
      sweep = gsap
        .timeline({
          onComplete: () => {
            sweep = undefined;
          },
        })
        .to(lens, { r: size() * 1.15, duration: 0.8, ease: 'expo.out' }, 0)
        .to(lens, { x: w * 0.88, duration: 2.4, ease: 'power2.inOut' }, 0.1)
        .to(
          lens,
          { y: h * 0.58, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 1 },
          0.1,
        )
        .to(lens, { r: 0, duration: 0.7, ease: 'expo.in' }, 1.9);
    },
    destroy() {
      takeOver();
      gsap.ticker.remove(render);
      gsap.killTweensOf(lens);
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerdown', onDown);
      hero.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      glass.style.cssText = secret.style.cssText = '';
    },
  };
}

/** Rows and the preview behind the pointer. Returns a cleanup function. */
function projectHover() {
  const list = $('[data-projects]');
  const preview = $('[data-preview]');
  const mask = $('[data-preview-mask]');
  const inner = $('[data-preview-inner]');
  const curtain = $('[data-preview-curtain]');
  const slides = $$('[data-slide]');
  const strips = slides.map((slide) => [...slide.children]);
  const rows = $$('[data-project]');
  const fills = rows.map((row) => row.querySelector('[data-fill]'));
  const links = rows.map((row) => row.querySelector('[data-links]'));
  const titles = rows.map((row) =>
    SplitText.create(row.querySelector('[data-title]'), {
      type: 'words,chars',
      charsClass: 'char',
    }),
  );

  gsap.set(preview, { xPercent: -50, yPercent: -50 });
  gsap.set(mask, { clipPath: CENTRE_LINE });
  gsap.set(inner, { scale: 1.14 });
  gsap.set(slides, { autoAlpha: 0 });
  gsap.set(fills, { y: 0, yPercent: 101 });

  // The frame trails the pointer a little, and what is inside it a bit more.
  const follow = { duration: 0.55, ease: 'power3' };
  const bend = { duration: 0.7, ease: 'power3' };
  const moveX = gsap.quickTo(preview, 'x', follow);
  const moveY = gsap.quickTo(preview, 'y', follow);
  const skew = gsap.quickTo(preview, 'skewX', bend);
  const rotate = gsap.quickTo(preview, 'rotation', bend);
  const lagX = gsap.quickTo(inner, 'xPercent', bend);
  const lagY = gsap.quickTo(inner, 'yPercent', bend);
  const limit = (value, max) => gsap.utils.clamp(-max, max, value);

  // The arrow points up and to the left, so behind it is down and to the
  // right. The preview never changes sides. It just stops short of the links,
  // so they can always be seen and clicked, and of the bottom of the screen.
  let half = { x: 0, y: 0 };
  let furthest = { x: 0, y: 0 };
  const measure = () => {
    half = { x: preview.offsetWidth / 2, y: preview.offsetHeight / 2 };
    const column = Math.min(
      ...links.map((link) => link.getBoundingClientRect().left),
    );
    furthest = {
      x: column - BEHIND - half.x,
      y: window.innerHeight - EDGE - half.y,
    };
  };
  const behind = (x, y) => [
    Math.min(x + BEHIND + half.x, furthest.x),
    Math.min(y + BEHIND + half.y, furthest.y),
  ];
  const settle = gsap
    .delayedCall(0.08, () => [skew, rotate, lagX, lagY].forEach((to) => to(0)))
    .pause();

  let shown = -1; // The slide in the open preview, or -1 when it is closed
  let last = 0; // The slide shown most recently
  let top = 0; // The highest z-index used by a slide
  let activeRow = -1;

  // A fade-out that is still waiting for its delay isn't caught by `overwrite`
  // and would hide a preview that has since reopened, so cancel it by hand.
  let fade;
  const fadeTo = (autoAlpha, vars) => {
    fade?.kill();
    fade = gsap.to(preview, { autoAlpha, duration: 0.2, ...vars });
  };

  function glitch(index) {
    gsap.killTweensOf(strips[index]);
    gsap
      .timeline()
      .set(strips[index], { xPercent: () => gsap.utils.random(-38, 38) })
      .set(
        strips[index],
        { xPercent: () => gsap.utils.random(-16, 16) },
        0.16,
      )
      .to(
        strips[index],
        {
          xPercent: 0,
          duration: 0.85,
          ease: 'expo.out',
          stagger: { each: 0.025, from: 'random' },
        },
        0.28, // Once the curtain is on its way out
      );
  }

  function openPreview(index, x, y) {
    if (!slides[index]) return closePreview(); // A project without a screenshot
    if (index === shown) return;
    const opening = shown < 0;
    const slide = slides[index];

    if (opening) {
      // Start in place unless it is still closing nearby.
      if (gsap.getProperty(preview, 'opacity') < 0.05) {
        moveX(x, x);
        moveY(y, y);
      }
      gsap.killTweensOf(slides);
      gsap.set(slides, { autoAlpha: 0, yPercent: 0, clipPath: FULL });
      gsap.set(slide, { autoAlpha: 1, zIndex: ++top });
      fadeTo(1);
      gsap.to(mask, {
        clipPath: FULL,
        duration: 0.9,
        ease: 'expo.out',
        overwrite: true,
      });
      // It opens as a red card, which then lifts off the screenshot.
      gsap.fromTo(
        curtain,
        { yPercent: 0 },
        {
          yPercent: -101,
          duration: 0.7,
          delay: 0.1,
          ease: 'power3.inOut',
          overwrite: true,
        },
      );
    } else {
      // The next screenshot wipes over the last, from the side you came from.
      // The curtain covers twice the distance in the same time, so the edge of
      // the wipe is always hidden behind it.
      const down = index > last;
      const wipe = { duration: 0.8, ease: 'power3.out' };
      gsap.fromTo(
        curtain,
        { yPercent: down ? 101 : -101 },
        { yPercent: down ? -101 : 101, ...wipe, overwrite: true },
      );
      gsap.killTweensOf(slide);
      gsap.set(slide, { autoAlpha: 1, yPercent: 0, zIndex: ++top });
      gsap.fromTo(
        slide,
        { clipPath: down ? FROM_BELOW : FROM_ABOVE },
        { clipPath: FULL, ...wipe },
      );
      gsap.to(slides[last], { yPercent: down ? -22 : 22, ...wipe });
    }

    glitch(index);
    shown = index;
    last = index;
  }

  function closePreview() {
    if (shown < 0) return;
    shown = -1;
    gsap.to(mask, {
      clipPath: CENTRE_LINE,
      duration: 0.5,
      ease: 'expo.inOut',
      overwrite: true,
    });
    fadeTo(0, { delay: 0.32 });
  }

  /** `side` is the edge the pointer crossed: -1 for the top, 1 for the bottom. */
  function leaveRow(side = 1) {
    if (activeRow < 0) return;
    rows[activeRow].classList.remove('is-active');
    gsap.to(fills[activeRow], {
      yPercent: side * 101,
      duration: 0.6,
      ease: 'expo.out',
      overwrite: true,
    });
    gsap.to(titles[activeRow].chars, {
      yPercent: 0,
      duration: 0.7,
      ease: 'expo.out',
      stagger: 0.012,
      overwrite: true,
    });
    activeRow = -1;
    list.classList.remove('has-active');
  }

  function enterRow(index, side = 1) {
    if (index === activeRow) return;
    leaveRow(-side);
    activeRow = index;
    list.classList.add('has-active');
    rows[index].classList.add('is-active');
    gsap.fromTo(
      fills[index],
      { yPercent: side * 101 },
      { yPercent: 0, duration: 0.6, ease: 'expo.out', overwrite: true },
    );
    // Each letter rolls up to the red copy waiting below it (index.css).
    gsap.to(titles[index].chars, {
      yPercent: -100,
      duration: 0.7,
      ease: 'expo.out',
      stagger: 0.018,
      overwrite: true,
    });
  }

  const sideOf = (event, row) => {
    const { top: edge, height } = row.getBoundingClientRect();
    return event.clientY < edge + height / 2 ? -1 : 1;
  };
  const rowOf = (event) => event.target.closest('[data-project]');

  const onMove = (event) => {
    const row = rowOf(event);
    if (!row) return;
    const index = rows.indexOf(row);
    const { clientX: x, clientY: y, movementX = 0, movementY = 0 } = event;

    if (index !== activeRow) {
      measure();
      enterRow(index, sideOf(event, row));
    }
    const [left, top] = behind(x, y);
    moveX(left);
    moveY(top);
    openPreview(index, left, top);

    skew(limit(movementX * -0.45, 14));
    rotate(limit(movementX * 0.16, 6));
    lagX(limit(movementX * -0.35, 6));
    lagY(limit(movementY * -0.35, 6));
    settle.restart(true);
  };
  const onLeave = (event) => {
    closePreview();
    leaveRow(activeRow < 0 ? 1 : sideOf(event, rows[activeRow]));
  };

  // With a keyboard it opens below the row, clear of its title and links.
  let frame;
  const onFocus = (event) => {
    if (!event.target.matches(':focus-visible')) return;
    const row = rowOf(event);
    cancelAnimationFrame(frame);
    // Wait for the browser to scroll the focused link into view.
    frame = requestAnimationFrame(() => {
      const index = rows.indexOf(row);
      const x = window.innerWidth / 2;
      const y = row.getBoundingClientRect().bottom + preview.offsetHeight / 2;
      enterRow(index, index < activeRow ? -1 : 1);
      moveX(x);
      moveY(y);
      openPreview(index, x, y);
    });
  };
  const onBlur = (event) => {
    if (list.contains(event.relatedTarget)) return;
    cancelAnimationFrame(frame);
    closePreview();
    leaveRow();
  };

  list.addEventListener('pointerover', onMove);
  list.addEventListener('pointermove', onMove, { passive: true });
  list.addEventListener('pointerleave', onLeave);
  list.addEventListener('focusin', onFocus);
  list.addEventListener('focusout', onBlur);

  // Scrolling can carry the list away without the pointer ever moving.
  const reset = () => {
    closePreview();
    leaveRow();
  };
  ScrollTrigger.create({
    trigger: list,
    start: 'top bottom',
    end: 'bottom top',
    onLeave: reset,
    onLeaveBack: reset,
  });
  // Load and decode the screenshots before they can be needed.
  ScrollTrigger.create({
    trigger: list,
    start: 'top 200%',
    once: true,
    onEnter: () => {
      preview.classList.add('is-ready');
      slides.forEach((slide) => {
        const image = new Image();
        image.src = slide.dataset.image;
        image.decode().catch(() => {});
      });
    },
  });

  return () => {
    cancelAnimationFrame(frame);
    settle.kill();
    list.removeEventListener('pointerover', onMove);
    list.removeEventListener('pointermove', onMove);
    list.removeEventListener('pointerleave', onLeave);
    list.removeEventListener('focusin', onFocus);
    list.removeEventListener('focusout', onBlur);
    gsap.killTweensOf([preview, mask, inner, curtain, ...slides, ...strips.flat()]);
    gsap.killTweensOf([...fills, ...titles.flatMap(({ chars }) => chars)]);
    titles.forEach((title) => title.revert());
    rows.forEach((row) => row.classList.remove('is-active'));
    list.classList.remove('has-active');
    preview.classList.remove('is-ready');
  };
}

/** Without a mouse, each screenshot glitches in once it is on screen. */
function inlineShots() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add('is-live');
        observer.unobserve(target);
      });
    },
    { threshold: 0.4 },
  );
  $$('[data-shot]').forEach((shot) => observer.observe(shot));
  return () => observer.disconnect();
}

/** Starts all motion and returns a function that undoes it. */
export function startMotion() {
  const root = document.documentElement;
  root.classList.add('motion');

  const lenis = createLenis();
  const stopAnchors = cleanAnchors(lenis);
  const media = gsap.matchMedia();
  media.add(MOUSE, () => projectHover());
  media.add(`not all and ${MOUSE}`, () => inlineShots());
  let lens;
  const context = gsap.context(() => {
    scrollScenes();
    lens = heroLens();
    boot(lenis, lens.intro);
  });

  return () => {
    stopAnchors();
    lens.destroy();
    context.revert();
    media.revert();
    lenis?.destroy();
    root.classList.remove('motion', 'is-loaded');
  };
}
