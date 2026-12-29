// Koryla buttons on hover: a faint trail of halftone tiles under the pointer and a small wave through the letters.
// The stepped corners are CSS, drawn on the layer this file adds (see "buttons" in the brand styles); this file only tags the buttons they apply to.
// A button is any link or button painted solid periwinkle or navy, whatever markup or classes it uses.
function brandButtons({ split, tweenTo }) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  // background → trail ink: navy on periwinkle, periwinkle on navy (hover shades and the amber accent included)
  const INK = { 'rgb(124, 137, 255)': 'c', 'rgb(104, 117, 245)': 'c', 'rgb(15, 34, 53)': 'p', 'rgb(26, 53, 80)': 'p', 'rgb(245, 158, 11)': 'c' }
  const waving = new WeakSet()
  let last = ''

  // the layer behind the label that holds the trail and, on large buttons, the corner dots
  const layer = b => b.querySelector(':scope > .ktrail')
    || b.appendChild(Object.assign(document.createElement('span'), { className: 'ktrail', ariaHidden: 'true' }))

  const tag = b => {
    if (b.dataset.kbtn) return true
    const ink = INK[getComputedStyle(b).backgroundColor]
    if (!ink || b.offsetHeight > 80) return false
    b.dataset.kink = ink
    // the size picks the corner step (none under 32px); --s is pinned for one frame so the first hover animates too
    b.style.setProperty('--s', '0px')
    b.dataset.kbtn = b.offsetHeight >= 48 ? 'lg' : b.offsetHeight >= 32 ? 'sm' : 'xs'
    b.offsetWidth
    b.style.removeProperty('--s')
    return true
  }

  addEventListener('pointerover', e => {
    const b = e.pointerType === 'mouse' && e.target.closest('a, button')
    if (!b || b.disabled || b.contains(e.relatedTarget) || !tag(b)) return
    last = ''
    layer(b)
    // the wave: only when the label is a single piece of text (an icon beside it is fine). The text node
    // itself is kept and put back, because the framework that rendered it may still hold it and write to it
    if (waving.has(b)) return
    const walk = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() ? 1 : 2 })
    const t = walk.nextNode()
    if (!t || walk.nextNode()) return
    waving.add(b)
    const label = document.createElement('span')
    label.textContent = t.nodeValue
    t.replaceWith(label)
    const { chars } = split(label, 'words,chars')
    tweenTo(chars, { y: [0, -4, 0], duration: .3, lag: .018, easing: 'out2', onComplete: () => {
      waving.delete(b)
      if (label.isConnected) label.replaceWith(t)
    } })
  })

  addEventListener('pointermove', e => {
    const b = e.pointerType === 'mouse' && e.target.closest('[data-kbtn]')
    if (!b) return
    const r = b.getBoundingClientRect()
    const x = Math.floor((e.clientX - r.left) / 12) * 12, y = Math.floor((e.clientY - r.top) / 12) * 12
    if (last === (last = x + ',' + y)) return
    const cell = layer(b).appendChild(document.createElement('i'))
    cell.style.left = x + 'px'
    cell.style.top = y + 'px'
    cell.animate({ opacity: [.28, 0] }, { duration: 600, easing: 'steps(4, jump-none)' }).onfinish = () => cell.remove()
  }, { passive: true })
}

// this copy runs without a bundler: it brings mugitu (core + split) from the CDN and starts when it has loaded
{
  const s = document.createElement('script')
  s.src = 'https://unpkg.com/mugitu@0.0.8/dist/mugitu-auto.iife.js'
  s.onload = () => brandButtons(window.mugitu)
  document.head.append(s)
}
