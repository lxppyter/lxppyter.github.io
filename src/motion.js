import gsap from 'gsap';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrambleTextPlugin, ScrollTrigger, SplitText);

const CIPHER = '#!.-_^,${}]()[{+%/'; // No HTML, which would swallow letters
const EDGE = 16; // Between what floats and the edges of the screen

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
 * The notice rests in two places: top centre and bottom right (About).
 * Between them it travels only as far as the page is scrolled.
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
    path = [
      { at: 0, x: 0, xPercent: -50, y: 0, yPercent: 0 },
      { at: about, ...corner },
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

/**
 * The guide cards: they rise into place one after another, and their numbers
 * are deciphered, once as they arrive and again whenever a card is entered.
 * A faint light stays under the pointer. Returns a cleanup function.
 */
function guideCards() {
  const cards = $$('[data-guide]');
  if (!cards.length) return () => {};

  const decipher = (card, delay = 0) =>
    card.querySelectorAll('[data-value]').forEach((value) => {
      gsap.to(value, {
        duration: 0.9,
        delay,
        ease: 'none',
        overwrite: true,
        scrambleText: {
          text: value.dataset.value,
          chars: '0123456789',
          speed: 0.5,
        },
      });
    });

  gsap.from(cards, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'expo.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.guides',
      start: 'top 85%',
      once: true,
      onEnter: () => cards.forEach((card, i) => decipher(card, 0.3 + i * 0.12)),
    },
  });

  const links = cards.map((card) => card.querySelector('a'));
  const onEnter = (event) => decipher(event.currentTarget);
  const onMove = (event) => {
    const link = event.currentTarget;
    const box = link.getBoundingClientRect();
    link.style.setProperty('--x', `${event.clientX - box.left}px`);
    link.style.setProperty('--y', `${event.clientY - box.top}px`);
  };
  links.forEach((link) => {
    link.addEventListener('pointerenter', onEnter);
    link.addEventListener('pointermove', onMove);
  });

  return () =>
    links.forEach((link) => {
      link.removeEventListener('pointerenter', onEnter);
      link.removeEventListener('pointermove', onMove);
    });
}

/** Starts all motion and returns a function that undoes it. */
export function startMotion() {
  const root = document.documentElement;
  root.classList.add('motion');

  const lenis = createLenis();
  const stopAnchors = cleanAnchors(lenis);
  let lens;
  let stopCards;
  const context = gsap.context(() => {
    scrollScenes();
    stopCards = guideCards();
    lens = heroLens();
    boot(lenis, lens.intro);
  });

  return () => {
    stopAnchors();
    stopCards();
    lens.destroy();
    context.revert();
    lenis?.destroy();
    root.classList.remove('motion', 'is-loaded');
  };
}
