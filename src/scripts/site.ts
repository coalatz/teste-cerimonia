const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const hero = document.getElementById('topo');
  if (!header) return;

  let lastY = window.scrollY;
  let ticking = false;
  let threshold = 80;
  const measure = () => {
    threshold = hero ? hero.offsetHeight - 120 : 80;
  };
  measure();
  window.addEventListener('resize', measure, { passive: true });
  const update = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > threshold);
    header.classList.toggle('is-hidden', y > threshold + 200 && y > lastY && !document.querySelector('dialog[open]'));
    lastY = y;
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    },
    { passive: true },
  );
  update();

  const links = [...header.querySelectorAll<HTMLAnchorElement>('.header__nav a[href^="#"]')];
  const sections = links.map((l) => document.querySelector<HTMLElement>(l.hash)).filter((s): s is HTMLElement => !!s);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => l.setAttribute('aria-current', String(l.hash === `#${entry.target.id}`)));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => spy.observe(s));
}

function initMenu() {
  const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!menu || !openBtn) return;

  const close = () => menu.close();
  openBtn.addEventListener('click', () => {
    menu.showModal();
    openBtn.setAttribute('aria-expanded', 'true');
  });
  menu.addEventListener('close', () => openBtn.setAttribute('aria-expanded', 'false'));
  menu.querySelector('[data-menu-close]')?.addEventListener('click', close);
  window.matchMedia('(min-width: 960px)').addEventListener('change', (e) => e.matches && close());
}

const snapState = { restY: 0, wheelGlide: false, lastInput: 'none' as 'none' | 'wheel' | 'touch' | 'key' | 'pointer' };

const maxScrollY = () => document.documentElement.scrollHeight - window.innerHeight;
const clampScrollY = (y: number) => Math.min(maxScrollY(), Math.max(0, y));

function pickSnap(y: number, fromY: number): number | null {
  const vh = window.innerHeight;
  const candidates: number[] = [];
  for (const el of document.querySelectorAll<HTMLElement>('[data-snap]')) {
    const r = el.getBoundingClientRect();
    const top = r.top + window.scrollY;
    if (r.height > vh * 1.08) {
      if (y > top + 1 && y < top + r.height - vh - 1) return null;
      candidates.push(top, top + r.height - vh);
    } else {
      candidates.push(el.id === 'topo' ? 0 : top + r.height / 2 - vh / 2);
    }
  }
  const points = [...new Set(candidates.map((c) => Math.round(clampScrollY(c))))].sort((m, n) => m - n);
  if (!points.length) return null;
  const moved = y - fromY;
  const nearest = points.reduce((best, c) => (Math.abs(c - y) < Math.abs(best - y) ? c : best), points[0]);
  let target: number | undefined;
  if (Math.abs(moved) < vh * 0.08) target = nearest;
  else {
    const dir = Math.sign(moved);
    const ordered = dir > 0 ? points : [...points].reverse();
    const ahead = ordered.find((c) => (c - y) * dir >= -2 && (c - fromY) * dir > 2);
    const behind = ordered.filter((c) => (c - y) * dir < -2 && (c - fromY) * dir > 2).pop();
    if (ahead !== undefined && Math.abs(ahead - y) <= vh * 0.95) target = ahead;
    else if (behind !== undefined && Math.abs(behind - y) <= vh * 0.12) target = behind;
  }
  if (target === undefined || Math.abs(target - y) > vh * 0.95) return null;
  return target;
}

function initAnchorScroll() {
  const easeInOutQuart = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);
  const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
  let frame = 0;
  let animating = false;
  let touching = false;
  let pointerHeld = false;
  let settleTimer = 0;

  const root = document.documentElement;
  const nativeSnap = !reduceMotion && window.matchMedia('(pointer: coarse)').matches;
  if (nativeSnap) {
    const markSections = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>('[data-snap]').forEach((el) => {
        el.dataset.snapAlign = el.id !== 'topo' && el.offsetHeight <= vh * 1.08 ? 'center' : 'start';
      });
    };
    markSections();
    window.addEventListener('resize', markSections, { passive: true });
    window.addEventListener('load', markSections);
    root.classList.add('touch-snap');
  }

  const cancel = () => {
    cancelAnimationFrame(frame);
    animating = false;
    root.classList.remove('is-animating');
  };
  window.addEventListener('wheel', () => { cancel(); snapState.lastInput = 'wheel'; }, { passive: true });
  window.addEventListener('keydown', () => { cancel(); snapState.lastInput = 'key'; }, { passive: true });
  window.addEventListener('touchstart', () => { cancel(); touching = true; snapState.lastInput = 'touch'; }, { passive: true });
  window.addEventListener('touchend', () => { touching = false; }, { passive: true });
  window.addEventListener('touchcancel', () => { touching = false; }, { passive: true });
  window.addEventListener('pointerdown', (e) => {
    pointerHeld = e.pointerType === 'mouse';
    if (pointerHeld) snapState.lastInput = 'pointer';
  }, { passive: true });
  ['pointerup', 'pointercancel'].forEach((type) => window.addEventListener(type, () => { pointerHeld = false; }, { passive: true }));

  const clampY = clampScrollY;

  const scrollToY = (targetY: number, kind: 'jump' | 'snap' = 'jump') => {
    cancel();
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (reduceMotion || Math.abs(distance) < 2) {
      window.scrollTo(0, targetY);
      return;
    }
    const duration =
      kind === 'snap'
        ? Math.min(850, Math.max(450, 350 + Math.abs(distance) * 0.9))
        : Math.min(1900, Math.max(900, 650 + Math.abs(distance) * 0.18));
    const ease = kind === 'snap' ? easeOutCubic : easeInOutQuart;
    const start = performance.now();
    animating = true;
    root.classList.add('is-animating');
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      window.scrollTo(0, startY + distance * ease(t));
      if (t < 1) frame = requestAnimationFrame(step);
      else {
        animating = false;
        root.classList.remove('is-animating');
      }
    };
    frame = requestAnimationFrame(step);
  };

  const rectOf = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return { top: r.top + window.scrollY, height: r.height };
  };

  const restingY = (el: HTMLElement) => {
    if (el.id === 'topo') return 0;
    const { top, height } = rectOf(el);
    const vh = window.innerHeight;
    return clampY(height <= vh ? top + height / 2 - vh / 2 : top);
  };

  snapState.restY = window.scrollY;

  const snap = () => {
    if (animating || touching || pointerHeld || reduceMotion || document.querySelector('dialog[open]')) return;
    if (snapState.wheelGlide && snapState.lastInput === 'wheel') return;
    if (nativeSnap && snapState.lastInput !== 'key' && snapState.lastInput !== 'pointer') return;
    const y = window.scrollY;
    const target = pickSnap(y, snapState.restY);
    if (target === null) {
      snapState.restY = y;
      return;
    }
    snapState.restY = target;
    if (Math.abs(target - y) > 2) scrollToY(target, 'snap');
  };

  window.addEventListener(
    'scroll',
    () => {
      clearTimeout(settleTimer);
      if (!animating) settleTimer = window.setTimeout(snap, 220);
    },
    { passive: true },
  );

  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.hash.length < 2) return;
    const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
    if (!target) return;
    event.preventDefault();

    const openDialog = link.closest<HTMLDialogElement>('dialog[open]');
    if (openDialog) {
      openDialog.close();
      document.documentElement.style.overflow = '';
    }
    history.replaceState(null, '', link.hash);
    requestAnimationFrame(() => {
      snapState.restY = restingY(target);
      scrollToY(snapState.restY);
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  items.forEach((el) => io.observe(el));
}

function initFloat() {
  const float = document.querySelector<HTMLElement>('[data-float]');
  const hero = document.getElementById('topo');
  const closing = document.getElementById('contato');
  if (!float || !hero) return;
  const state = { pastHero: false, atClosing: false };
  const render = () => float.classList.toggle('is-visible', state.pastHero && !state.atClosing);
  new IntersectionObserver(([e]) => {
    state.pastHero = !e.isIntersecting;
    render();
  }).observe(hero);
  if (closing) {
    new IntersectionObserver(([e]) => {
      state.atClosing = e.isIntersecting;
      render();
    }).observe(closing);
  }
}

function initPortfolio() {
  const mosaic = document.querySelector<HTMLElement>('[data-mosaic]');
  if (!mosaic) return;
  const items = [...mosaic.querySelectorAll<HTMLLIElement>('.mosaic__item')];
  const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-filter-btn]')];
  const status = document.querySelector<HTMLElement>('[data-filter-status]');
  const moreBtn = document.querySelector<HTMLButtonElement>('[data-more]');
  let expanded = false;
  let currentFilter = 'todos';

  const applyFilter = (id: string) => {
    currentFilter = id;
    mosaic.classList.toggle('is-open', expanded || id !== 'todos');
    if (moreBtn) moreBtn.parentElement!.hidden = expanded || id !== 'todos';
    let count = 0;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filterBtn === id)));
    items.forEach((item) => {
      const match = id === 'todos' || (item.dataset.categories ?? '').split(' ').includes(id);
      if (match) count++;
      if (match && item.hidden) {
        item.hidden = false;
        item.classList.add('is-entering');
        requestAnimationFrame(() => requestAnimationFrame(() => item.classList.remove('is-entering')));
      } else if (!match) {
        item.hidden = true;
      }
    });
    if (status) status.textContent = `${items.filter((i) => i.offsetParent !== null).length} fotos exibidas`;
  };

  buttons.forEach((b) => b.addEventListener('click', () => applyFilter(b.dataset.filterBtn ?? 'todos')));
  moreBtn?.addEventListener('click', () => {
    expanded = true;
    moreBtn.setAttribute('aria-expanded', 'true');
    const firstExtra = items.find((item) => item.hasAttribute('data-extra'));
    applyFilter(currentFilter);
    firstExtra?.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
  });
  document.querySelectorAll<HTMLAnchorElement>('[data-filter]').forEach((link) =>
    link.addEventListener('click', () => applyFilter(link.dataset.filter ?? 'todos')),
  );

  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!dialog) return;
  const img = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]')!;
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]')!;
  const counter = dialog.querySelector<HTMLElement>('[data-lightbox-count]')!;
  let visible: HTMLAnchorElement[] = [];
  let current = 0;
  let opener: HTMLElement | null = null;

  const show = (index: number) => {
    current = (index + visible.length) % visible.length;
    const link = visible[current];
    img.classList.add('is-loading');
    img.onload = () => img.classList.remove('is-loading');
    img.srcset = link.dataset.srcset ?? '';
    img.sizes = '100vw';
    img.src = link.dataset.full ?? link.href;
    img.alt = link.dataset.alt ?? '';
    if (img.complete) img.classList.remove('is-loading');
    caption.textContent = link.dataset.caption ?? '';
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(visible.length).padStart(2, '0')}`;
    const next = visible[(current + 1) % visible.length];
    if (next?.dataset.full) new Image().src = next.dataset.full;
  };

  mosaic.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[data-lightbox-index]');
    if (!link) return;
    event.preventDefault();
    visible = items.filter((i) => i.offsetParent !== null).map((i) => i.querySelector<HTMLAnchorElement>('a[data-lightbox-index]')!);
    opener = link;
    show(visible.indexOf(link));
    dialog.showModal();
  });

  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(current + 1));
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || (event.target as HTMLElement).classList.contains('lightbox__figure')) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });

  let startX = 0;
  let startY = 0;
  dialog.addEventListener(
    'touchstart',
    (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true },
  );
  dialog.addEventListener(
    'touchend',
    (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
}

function initWheelSmoothing() {
  if (reduceMotion || window.matchMedia('(pointer: coarse)').matches) return;
  snapState.wheelGlide = true;

  const ease = 0.1;
  let target = window.scrollY;
  let current = target;
  let running = false;
  let gestureFrom = window.scrollY;
  let gestureTimer = 0;
  let inGesture = false;

  const step = () => {
    const remaining = target - current;
    current += Math.sign(remaining) * Math.max(Math.abs(remaining) * ease, Math.min(Math.abs(remaining), 1.6));
    if (Math.abs(target - current) < 1) {
      current = target;
      running = false;
    }
    window.scrollTo({ top: current, behavior: 'instant' });
    if (running) requestAnimationFrame(step);
  };
  const run = () => {
    if (!running) {
      running = true;
      requestAnimationFrame(step);
    }
  };

  const endGesture = () => {
    inGesture = false;
    const snapped = pickSnap(target, gestureFrom);
    if (snapped !== null) target = snapped;
    snapState.restY = target;
    run();
  };

  window.addEventListener(
    'wheel',
    (event) => {
      if (event.ctrlKey || document.querySelector('dialog[open]')) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (!running) target = current = window.scrollY;
      if (!inGesture) {
        inGesture = true;
        gestureFrom = running ? snapState.restY : window.scrollY;
      }
      const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
      target = clampScrollY(target + event.deltaY * unit);
      run();
      clearTimeout(gestureTimer);
      gestureTimer = window.setTimeout(endGesture, 140);
    },
    { passive: false },
  );

  window.addEventListener(
    'scroll',
    () => {
      if (!running) target = current = window.scrollY;
    },
    { passive: true },
  );
}

function initScrollLock() {
  const observer = new MutationObserver(() => {
    document.documentElement.style.overflow = document.querySelector('dialog[open]') ? 'hidden' : '';
  });
  document.querySelectorAll('dialog').forEach((d) => observer.observe(d, { attributes: true, attributeFilter: ['open'] }));
}

initHeader();
initMenu();
initAnchorScroll();
initReveal();
initFloat();
initPortfolio();
initScrollLock();
initWheelSmoothing();
