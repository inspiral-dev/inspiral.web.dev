const root = document.querySelector<HTMLElement>('.app-story')!
const dialog = document.querySelector<HTMLDialogElement>('#app-photo')!
const canvas = dialog.querySelector<HTMLElement>('.canvas')!
const image = canvas.querySelector('img')!

const deferred = [...root.querySelectorAll<HTMLImageElement>('img[data-src]')]
const loadDeferred = (img: HTMLImageElement) => {
  if (!img.dataset.src) return
  img.src = img.dataset.src
  delete img.dataset.src
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { loadDeferred(entry.target as HTMLImageElement); observer.unobserve(entry.target) }
  }), { rootMargin: '120px 0px' })
  deferred.forEach(img => observer.observe(img))
} else deferred.forEach(loadDeferred)

root.querySelectorAll('figure').forEach(figure => {
  const options = figure.querySelectorAll<HTMLButtonElement>('.choices button')
  const panels = figure.querySelectorAll<HTMLElement>('.panel')
  options.forEach((button, index) => {
    button.addEventListener('click', () => {
      options.forEach((item, k) => {
        item.setAttribute('aria-pressed', String(index === k))
        panels[k].hidden = index !== k
      })
      panels[index].querySelectorAll<HTMLImageElement>('img[data-src]').forEach(loadDeferred)
      panels[index].querySelector('.pan')?.scrollTo(0, 0)
    })
  })
})

root.querySelectorAll<HTMLElement>('.pan').forEach(row => {
  const controls = row.closest('.panel')!.querySelector<HTMLElement>('.pan-controls')!
  const [left, right] = controls.querySelectorAll('button')
  function update() {
    const end = row.scrollWidth - row.clientWidth
    controls.hidden = end <= 1
    row.tabIndex = controls.hidden ? -1 : 0
    left.disabled = row.scrollLeft < 1
    right.disabled = row.scrollLeft >= end - 1
  }
  left.onclick = () => row.scrollBy(-row.clientWidth * .8, 0)
  right.onclick = () => row.scrollBy(row.clientWidth * .8, 0)
  row.addEventListener('scroll', update)
  new ResizeObserver(update).observe(row)
  update()
})

type Point = { x: number; y: number }
const pointers = new Map<number, Point>()
let scale = 1, turns = 0, x = 0, y = 0
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value))

// Pan in screen coordinates, including after a quarter turn.
function draw() {
  if (!dialog.open || !image.naturalWidth) return
  const w = canvas.clientWidth, h = canvas.clientHeight
  const a = image.naturalWidth, b = image.naturalHeight
  const [width, height] = turns % 2 ? [b, a] : [a, b]
  const ratio = Math.min(w / width, h / height) * scale
  x = clamp(x, Math.max(0, (width * ratio - w) / 2))
  y = clamp(y, Math.max(0, (height * ratio - h) / 2))
  image.style.width = a * ratio + 'px'
  image.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${turns * 90}deg)`
}

function fit() {
  x = y = turns = 0
  scale = 1
  draw()
}

function zoom(factor: number, anchor?: Point) {
  const next = Math.min(24, Math.max(1, scale * factor))
  const rect = canvas.getBoundingClientRect()
  const ax = anchor ? anchor.x - rect.left - rect.width / 2 : 0
  const ay = anchor ? anchor.y - rect.top - rect.height / 2 : 0
  x = ax + (x - ax) * next / scale
  y = ay + (y - ay) * next / scale
  scale = next
  draw()
}

function rotate() {
  const previousWidth = image.getBoundingClientRect()[turns % 2 ? 'height' : 'width']
  turns = (turns + 1) % 4
  const [oldX, oldY] = [x, y]
  draw()
  const newWidth = image.getBoundingClientRect()[turns % 2 ? 'height' : 'width']
  const ratio = previousWidth ? newWidth / previousWidth : 1
  x = -oldY * ratio
  y = oldX * ratio
  draw()
}

root.querySelectorAll<HTMLAnchorElement>('figure a').forEach(link => {
  link.setAttribute('aria-haspopup', 'dialog')
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    const original = link.closest('.panel')!.querySelector<HTMLAnchorElement>('.original')!
    original.focus({preventScroll:true})
    image.alt = original.getAttribute('aria-label')!
    image.src = link.href
    dialog.showModal()
    fit()
  })
})
image.onload = draw
dialog.onclose = () => pointers.clear()
new ResizeObserver(draw).observe(canvas)

const actions: Record<string, () => void> = {
  minus: () => zoom(1 / 1.5), plus: () => zoom(1.5), fit, rotate, close: () => dialog.close()
}
dialog.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(button => {
  button.onclick = actions[button.dataset.action!]
})
dialog.onkeydown = event => {
  if (event.ctrlKey || event.metaKey || event.altKey) return
  const keys: Record<string, () => void> = {
    '+': actions.plus, '=': actions.plus, '-': actions.minus, '0': fit, r: rotate,
    ArrowRight: () => x -= 48, ArrowLeft: () => x += 48,
    ArrowDown: () => y -= 48, ArrowUp: () => y += 48,
  }
  if (!Object.hasOwn(keys, event.key)) return
  event.preventDefault()
  keys[event.key]()
  draw()
}
canvas.onwheel = event => {
  event.preventDefault()
  zoom(event.deltaY < 0 ? 1.2 : 1 / 1.2, event)
}
canvas.ondblclick = event => scale > 1 ? fit() : zoom(3, event)
canvas.onpointerdown = event => {
  if (event.button !== 0 || pointers.size >= 2) return
  canvas.setPointerCapture(event.pointerId)
  pointers.set(event.pointerId, event)
}
canvas.onpointermove = event => {
  const old = pointers.get(event.pointerId)
  if (!old) return
  pointers.set(event.pointerId, event)
  const other = [...pointers.values()].find(p => p !== event)
  if (other) {
    const before = Math.hypot(old.x - other.x, old.y - other.y)
    const after = Math.hypot(event.x - other.x, event.y - other.y)
    if (before && after) zoom(after / before, other)
  } else {
    x += event.x - old.x
    y += event.y - old.y
    draw()
  }
}
canvas.onlostpointercapture = event => pointers.delete(event.pointerId)
