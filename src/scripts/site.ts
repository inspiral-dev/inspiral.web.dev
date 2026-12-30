const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle');
const navigation = document.querySelector<HTMLElement>('#site-navigation');
const siteHeader = document.querySelector<HTMLElement>('.site-header');
const menuTriggers = [...document.querySelectorAll<HTMLButtonElement>('[data-menu-trigger]')];
const menuPanels = [...document.querySelectorAll<HTMLElement>('.mega-panel')];
let activeMenu: string | null = null;

// Position relative to the sticky header, allowing centred panels into the outer gutter.
function positionPanel() {
  if (!activeMenu || !siteHeader || menuButton?.offsetWidth) return;
  const trigger = menuTriggers.find(button => button.dataset.menuTrigger === activeMenu);
  const panel = document.getElementById(activeMenu + '-panel');
  if (!trigger || !panel) return;
  const button = trigger.getBoundingClientRect();
  const width = panel.getBoundingClientRect().width;
  const space = button.width - width;
  let offset = activeMenu === 'resources' ? space : space / 2;
  if (activeMenu === 'use-cases') {
    // Align the labels even when the current-section dot precedes Use Cases.
    const firstLink = panel.querySelector('a');
    if (trigger.firstChild && firstLink?.firstChild) {
      const label = document.createRange();
      label.selectNodeContents(trigger.firstChild);
      const labelInset = label.getBoundingClientRect().left - button.left;
      label.selectNodeContents(firstLink.firstChild);
      const linkInset = label.getBoundingClientRect().left - panel.getBoundingClientRect().left;
      offset = labelInset - linkInset;
    }
  }
  const edge = 24;
  const x = Math.max(edge, Math.min(button.left + offset, document.documentElement.clientWidth - width - edge));
  const left = x - siteHeader.getBoundingClientRect().left - siteHeader.clientLeft;
  panel.style.setProperty('--panel-left', left + 'px');
}

function updateHeader() {
  const scrolled = window.scrollY > 80;
  if (!siteHeader || siteHeader.classList.contains('is-scrolled') === scrolled) return;
  siteHeader.classList.toggle('is-scrolled', scrolled);
  positionPanel();
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

if (siteHeader && navigation) {
  const observer = new ResizeObserver(positionPanel);
  observer.observe(siteHeader);
  observer.observe(navigation);
  observer.observe(document.documentElement, { box: 'border-box' });
}

function showPanel(name: string | null) {
  activeMenu = name;
  menuTriggers.forEach((trigger) => trigger.setAttribute('aria-expanded', String(trigger.dataset.menuTrigger === name)));
  menuPanels.forEach((panel) => { panel.hidden = panel.id !== `${name}-panel`; });
  positionPanel();
}

function closeMenu() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.querySelector('.menu-label')!.textContent = 'Open navigation';
  navigation.classList.remove('is-open');
  siteHeader?.classList.remove('mobile-nav-open');
  showPanel(null);
}

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  if (!open) { closeMenu(); return; }
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', 'Close navigation');
  menuButton.querySelector('.menu-label')!.textContent = 'Close navigation';
  navigation?.classList.toggle('is-open', open);
  siteHeader?.classList.toggle('mobile-nav-open', open);
  showPanel(null);
  menuTriggers[0]?.focus();
});
menuTriggers.forEach((trigger) => trigger.addEventListener('click', () => {
  showPanel(activeMenu === trigger.dataset.menuTrigger ? null : trigger.dataset.menuTrigger ?? null);
}));
navigation?.querySelectorAll<HTMLButtonElement>('[data-menu-close]').forEach((button) => button.addEventListener('click', () => {
  const oldMenu = activeMenu;
  showPanel(null);
  menuTriggers.find((trigger) => trigger.dataset.menuTrigger === oldMenu)?.focus();
}));
navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('click', (event) => {
  if (siteHeader?.contains(event.target as Node)) return;
  if (menuButton?.getAttribute('aria-expanded') === 'true') closeMenu();
  else if (activeMenu) showPanel(null);
});
// The compact layout also responds to enlarged text and available header space.
if (menuButton) {
  let compact = menuButton.offsetWidth > 0;
  new ResizeObserver(() => {
    const next = menuButton.offsetWidth > 0;
    if (next !== compact) closeMenu();
    compact = next;
  }).observe(menuButton);
}
document.addEventListener('focusin', (event) => {
  if (!siteHeader?.contains(event.target as Node) && (activeMenu || navigation?.classList.contains('is-open'))) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  } else if (activeMenu) {
    const oldMenu = activeMenu;
    showPanel(null);
    menuTriggers.find((trigger) => trigger.dataset.menuTrigger === oldMenu)?.focus();
  }
});

// Chromium can use the first tap on an unloaded gallery poster only to reveal
// native controls. Preloaded videos already start on the first tap.
document.querySelectorAll<HTMLVideoElement>('video[controls][preload="none"]').forEach((video) => {
  video.addEventListener('click', (event) => {
    if (!video.paused || video.currentTime > 0 || video.ended) return;
    const bounds = video.getBoundingClientRect();
    if (event.clientY >= bounds.top + bounds.height * 0.75) return;
    void video.play().catch(() => {});
  });
});

const deferredBackgrounds = [...document.querySelectorAll<HTMLElement>('[data-defer-bg]')];
const deferredImages = [...document.querySelectorAll<HTMLImageElement>('img[data-lazy-src]:not([data-load-on-open])')];
const deferredPictures = [...document.querySelectorAll<HTMLElement>('[data-defer-srcset]')];
if ('IntersectionObserver' in window) {
  const backgroundObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target as HTMLElement;
      const imageUrl = element.dataset.deferBg;
      if (imageUrl) element.style.setProperty('--deferred-background-image', `url("${imageUrl}")`);
      const image = element as HTMLImageElement;
      if (image.dataset.lazySrc) image.src = image.dataset.lazySrc;
      const lazySource = element.querySelector<HTMLSourceElement>('source[data-lazy-srcset]');
      if (lazySource && window.matchMedia(lazySource.media).matches) lazySource.srcset = lazySource.dataset.lazySrcset!;
      if (element.hasAttribute('data-defer-srcset') && !lazySource) observer.unobserve(element);
      if (element.hasAttribute('data-defer-srcset') && lazySource && !window.matchMedia(lazySource.media).matches) continue;
      observer.unobserve(element);
    }
  }, { rootMargin: '250px 0px' });
  [...deferredBackgrounds, ...deferredImages, ...deferredPictures].forEach((element) => backgroundObserver.observe(element));
} else {
  deferredBackgrounds.forEach((element) => {
    const imageUrl = element.dataset.deferBg;
    if (imageUrl) element.style.setProperty('--deferred-background-image', `url("${imageUrl}")`);
  });
  deferredImages.forEach((image) => { image.src = image.dataset.lazySrc!; });
  deferredPictures.forEach((picture) => {
    const source = picture.querySelector<HTMLSourceElement>('source[data-lazy-srcset]');
    if (source && window.matchMedia(source.media).matches) source.srcset = source.dataset.lazySrcset!;
  });
}

document.querySelectorAll<HTMLDetailsElement>('details').forEach((details) => {
  details.addEventListener('toggle', () => {
    if (!details.open) return;
    details.querySelectorAll<HTMLImageElement>('img[data-load-on-open][data-lazy-src]').forEach((image) => {
      image.src = image.dataset.lazySrc!;
    });
  });
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const onceScenes = [...document.querySelectorAll<HTMLElement>('[data-once-art]')];
const loopScenes = [...document.querySelectorAll<HTMLElement>('[data-loop-art]')];

if (reducedMotion) {
  onceScenes.forEach((scene) => scene.classList.add('is-complete'));
} else {
  onceScenes.forEach((scene) => scene.classList.remove('is-complete'));
  let scheduled = false;
  let scrolling = false;
  let scrollSettleTimer: number | undefined;
  const updateScenes = () => {
    scheduled = false;
    for (const scene of [...onceScenes, ...loopScenes]) {
      if (scene.classList.contains('is-complete')) continue;
      const mobileArt = scene.classList.contains('explorer-panel') && window.matchMedia('(max-width: 1099px)').matches
        ? scene.querySelector<HTMLElement>('.mobile-explorer-art')
        : null;
      const art = mobileArt ?? scene.querySelector<HTMLElement>('.svg-frame') ?? scene;
      const bounds = art.getBoundingClientRect();
      const meaningScene = scene.classList.contains('meaning-art');
      const readingContent = meaningScene
        ? [...scene.querySelectorAll<SVGGraphicsElement>('.source-excerpt, .meaning-label')]
        : [];
      const readingVisible = readingContent.length > 0 && readingContent.every((element) => {
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && rect.top >= 0 &&
          rect.bottom <= window.innerHeight && rect.left >= 0 && rect.right <= window.innerWidth;
      });
      const inView = getComputedStyle(scene).visibility === 'visible' && bounds.height > 0 && (meaningScene
        ? readingVisible && (scene.classList.contains('is-playing') || !scrolling)
        : bounds.top + bounds.height / 2 >= 0 && bounds.top + bounds.height / 2 <= window.innerHeight);
      if (inView && !scene.classList.contains('is-playing')) {
        scene.classList.remove('is-playing');
        void scene.offsetWidth;
        scene.classList.add('is-playing');
        if (meaningScene) {
          // Begin a full first-example hold after the illustration is in view.
          scene.getAnimations({ subtree: true }).forEach((animation) => {
            animation.currentTime = 0;
          });
        }
        if (scene.hasAttribute('data-once-art')) {
          window.setTimeout(() => {
            if (!scene.classList.contains('is-playing')) return;
            scene.classList.add('is-complete');
            scene.classList.remove('is-playing');
          }, scene.classList.contains('explorer-finding') ? 1450
            : scene.classList.contains('explorer-panel') ? 2100
            : scene.classList.contains('memory-art') ? 5000
            : scene.classList.contains('agent-art') ? 3000
            : 3400);
        }
      } else if (!inView && scene.classList.contains('is-playing')) {
        scene.classList.remove('is-playing');
        if (scene.hasAttribute('data-once-art')) scene.classList.add('is-complete');
      }
    }
  };
  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(updateScenes);
  };
  document.addEventListener('use-example-change', scheduleUpdate);
  const sceneResizeObserver = new ResizeObserver(scheduleUpdate);
  onceScenes.forEach(scene => sceneResizeObserver.observe(scene));
  const waitForScrollToSettle = () => {
    scrolling = true;
    window.clearTimeout(scrollSettleTimer);
    scheduleUpdate();
    scrollSettleTimer = window.setTimeout(() => {
      scrolling = false;
      scheduleUpdate();
    }, 200);
  };
  window.addEventListener('scroll', waitForScrollToSettle, { passive: true });
  window.addEventListener('resize', waitForScrollToSettle);
  scheduleUpdate();
}

document.querySelectorAll<HTMLButtonElement>('.motion-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    const figure = document.getElementById(button.getAttribute('aria-controls') ?? '');
    if (!figure) return;
    const paused = figure.classList.toggle('is-paused');
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Resume illustration' : 'Pause illustration');
    const label = button.querySelector<HTMLElement>('.motion-toggle-label');
    if (label) label.textContent = paused ? 'Resume' : 'Pause';
  });
});

