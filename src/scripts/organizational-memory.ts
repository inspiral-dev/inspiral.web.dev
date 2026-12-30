const root = document.querySelector<HTMLElement>(".om-v2")!;
const deferred = [...root.querySelectorAll<HTMLImageElement>("img[data-src]")];
const loadDeferred = (img: HTMLImageElement) => {
  if (!img.dataset.src) return;
  img.src = img.dataset.src;
  delete img.dataset.src;
};
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const target = entry.target;
      if (target instanceof HTMLImageElement) loadDeferred(target);
      else target.querySelectorAll<HTMLImageElement>("img[data-src]").forEach(loadDeferred);
      observer.unobserve(target);
    }
  }), { rootMargin: "120px 0px" });
  deferred.forEach((img) => observer.observe(img.closest(".frame") ?? img));
} else deferred.forEach(loadDeferred);
for (const group of root.querySelectorAll<HTMLElement>(".tabs")) {
  const buttons = group.querySelectorAll<HTMLButtonElement>("button");
  for (const button of buttons) {
    button.setAttribute("aria-controls", button.dataset.panel!);
    const select = (initial = false) => {
      for (const option of buttons) {
        const selected = option === button;
        option.setAttribute("aria-pressed", String(selected));
        document.getElementById(option.dataset.panel!)!.hidden = !selected;
      }
      if (initial) return;
      document.getElementById(button.dataset.panel!)?.querySelectorAll<HTMLImageElement>("img[data-src]").forEach(loadDeferred);
    };
    button.addEventListener("click", () => select());
    if (button === buttons[0]) select(true);
  }
  group.dataset.ready = "";
}

// Existing links from the homepage and the governance pages target specific evidence.
async function showLinkedEvidence() {
  const hash = location.hash;
  if (hash === "#retained-work") {
    root.querySelector<HTMLDetailsElement>("#retained-work")!.open = true;
  } else if (hash === "#contentstudio") {
    root.querySelector<HTMLButtonElement>('[data-panel="apps"]')!.click();
  } else {
    return;
  }
  // The initial fragment jump can precede font loading and panel selection.
  await document.fonts.ready;
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  if (location.hash === hash) {
    root.querySelector(hash)?.scrollIntoView({ behavior: "instant" });
  }
}
showLinkedEvidence();
window.addEventListener("hashchange", showLinkedEvidence);

const modal = root.querySelector("dialog")!;
const canvas = modal.querySelector<HTMLElement>("#canvas")!;
const stage = modal.querySelector<HTMLElement>("#stage")!;
const image = stage.querySelector("img")!;
let turns = 0;
let zoom = 1;
let size = "";

function render() {
  if (!modal.open) return;
  size = canvas.clientWidth + "x" + canvas.clientHeight;
  const { naturalWidth: w, naturalHeight: h } = image;
  const [width, height] = turns % 2 ? [h, w] : [w, h];
  const scale =
    zoom * Math.min(canvas.clientWidth / width, canvas.clientHeight / height);
  stage.style.width = width * scale + "px";
  stage.style.height = height * scale + "px";
  image.style.width = w * scale + "px";
  image.style.transform = "translate(-50%, -50%) rotate(" + turns * 90 + "deg)";
  canvas.scrollTo(
    (stage.clientWidth - canvas.clientWidth) / 2,
    (stage.clientHeight - canvas.clientHeight) / 2,
  );
}

for (const link of root.querySelectorAll<HTMLAnchorElement>(
  'a[href$=".webp"]',
)) {
  link.addEventListener("click", async (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    link.focus({ preventScroll: true });
    image.src = link.href;
    const preview = link.closest("figure")?.querySelector<HTMLImageElement>(`img[src="${link.pathname}"], img[data-src="${link.pathname}"]`);
    if (preview) loadDeferred(preview);
    image.alt =
      preview?.alt ||
      link.textContent?.trim() ||
      "Full screenshot";
    try {
      await image.decode();
    } catch {
      if (image.src === link.href) location.assign(link.href);
      return;
    }
    if (modal.open || image.src !== link.href) return;
    turns = 0;
    zoom = 1;
    modal.showModal();
    canvas.focus();
    render();
  });
}

const actions = {
  out: () => {
    zoom = Math.max(1, zoom / 1.5);
  },
  fit: () => {
    zoom = 1;
  },
  in: () => {
    zoom = Math.min(16, zoom * 1.5);
  },
  rotate: () => {
    turns = (turns + 1) % 4;
  },
  close: () => modal.close(),
};
function act(action: keyof typeof actions) {
  actions[action]();
  render();
}
for (const button of modal.querySelectorAll("button")) {
  button.addEventListener("click", () =>
    act(button.dataset.action as keyof typeof actions),
  );
}
const shortcuts: Record<string, keyof typeof actions> = {
  "-": "out",
  "0": "fit",
  "+": "in",
  "=": "in",
  r: "rotate",
};
const moves: Record<string, [number, number]> = {
  ArrowLeft: [-55, 0],
  ArrowRight: [55, 0],
  ArrowUp: [0, -55],
  ArrowDown: [0, 55],
};
modal.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  if (Object.hasOwn(shortcuts, event.key)) act(shortcuts[event.key]);
  else if (Object.hasOwn(moves, event.key))
    canvas.scrollBy(...moves[event.key]);
  else return;
  event.preventDefault();
});

// Touch uses native scrolling. Mouse dragging and arrow keys move the same canvas.
let drag: { x: number; y: number } | undefined;
canvas.addEventListener("pointerdown", (event) => {
  if (event.pointerType !== "mouse" || event.button !== 0) return;
  drag = {
    x: event.clientX + canvas.scrollLeft,
    y: event.clientY + canvas.scrollTop,
  };
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", (event) => {
  if (drag) canvas.scrollTo(drag.x - event.clientX, drag.y - event.clientY);
});
canvas.addEventListener("lostpointercapture", () => {
  drag = undefined;
});
new ResizeObserver(() => {
  if (size !== canvas.clientWidth + "x" + canvas.clientHeight) render();
}).observe(canvas);
