// Falling snow over the mountains, and powder thrown up behind the baguettes.
(() => {
  const canvas = document.getElementById('snow')
  const skier = document.getElementById('skier')
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  const c = canvas.getContext('2d')
  const flakes = Array.from({ length: 90 }, () => ({
    x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, sway: Math.random() * 6
  }))
  const puffs = Array.from({ length: 34 }, (_, i) => ({ age: i / 34, seed: Math.random(), lean: 1 }))
  let w = 0, h = 0, last = 0, frame = 0

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2)
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = w * ratio
    canvas.height = h * ratio
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
  }

  function dot(x, y, r) {
    c.beginPath()
    c.arc(x, y, r, 0, 7)
    c.fill()
  }

  function draw(now) {
    frame = requestAnimationFrame(draw)
    const dt = Math.min(.05, (now - last) / 1000)
    last = now
    c.clearRect(0, 0, w, h)

    // Powder: starts at the back of the baguettes, flies up and out, then falls.
    // It switches sides with the skier, and there's most of it in the middle of a turn.
    const box = skier.getBoundingClientRect(), size = box.height
    c.lineWidth = Math.max(1, size * .005)
    c.strokeStyle = '#c3e3f8'
    c.fillStyle = '#eef8ff'
    for (const p of puffs) {
      p.age += dt * .85
      if (p.age > 1) { p.age %= 1; p.seed = Math.random(); p.lean = carve.lean }
      const f = p.age, edge = Math.abs(p.lean), side = Math.sign(p.lean)
      const power = (.35 + p.seed * .65) * edge
      const x = box.left + box.width / 2 + side * (box.width * (.16 + .2 * p.seed) * edge + size * .42 * f * power)
      const y = box.bottom - size * (.1 + .16 * p.seed) - size * .55 * power * f * (1 - f)
      c.globalAlpha = Math.min(1, (1 - f) * 2.5) * edge
      dot(x, y, size * (.012 + .04 * f * power))
      c.stroke()
    }

    c.globalAlpha = .8
    c.fillStyle = '#fff'
    for (const s of flakes) {
      s.y += dt * (.03 + s.r * .025)
      s.x += dt * .012 * Math.sin(now / 1400 + s.sway)
      if (s.y > 1.02) { s.y = -.02; s.x = Math.random() }
      dot(s.x * w, s.y * h, s.r)
    }
    c.globalAlpha = 1
  }

  function start() {
    cancelAnimationFrame(frame)
    if (still.matches) return
    resize()
    last = performance.now()
    frame = requestAnimationFrame(draw)
  }

  addEventListener('resize', resize)
  still.addEventListener('change', start)
  start()
})()
