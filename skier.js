// Plays the skier's carving loop: 48 frames rendered from the game's 3D model, on two
// sheets. The still picture shows until they arrive, and stays for reduced motion.
// carve.lean runs from 1 (heading left) to -1 (heading right). snow.js reads it.
const carve = { lean: 1 };

(() => {
  const SECONDS = 2.4, FRAMES = 48, COLS = 6, PER_SHEET = 24, W = 600, H = 605
  const box = document.getElementById('skier')
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let sheets, canvas, c, began = 0, shown = -1, frame = 0

  function draw(now) {
    frame = requestAnimationFrame(draw)
    const turn = (now - began) / 1000 / SECONDS % 1, angle = turn * 2 * Math.PI
    const n = Math.floor(turn * FRAMES), hop = Math.sin(angle) ** 2
    carve.lean = Math.cos(angle)
    box.style.transform = `translateX(${(-7 * Math.sin(angle)).toFixed(2)}%)`
    canvas.style.transform = `translateY(${(-3 * hop).toFixed(2)}%)`
    if (n === shown) return
    shown = n
    const i = n % PER_SHEET
    c.clearRect(0, 0, W, H)
    c.drawImage(sheets[Math.floor(n / PER_SHEET)], i % COLS * W, Math.floor(i / COLS) * H, W, H, 0, 0, W, H)
  }

  function stop() {
    cancelAnimationFrame(frame)
    carve.lean = 1
    box.style.transform = ''
    box.classList.remove('moving')
  }

  async function start() {
    if (still.matches) return stop()
    if (!sheets) {
      const loaded = [1, 2].map(n => Object.assign(new Image(), { src: `assets/carve-${n}.webp` }))
      try { await Promise.all(loaded.map(sheet => sheet.decode())) } catch { return }
      if (sheets || still.matches) return
      sheets = loaded
      canvas = document.createElement('canvas')
      canvas.width = W
      canvas.height = H
      canvas.setAttribute('aria-hidden', 'true')
      c = canvas.getContext('2d')
      box.append(canvas)
    }
    cancelAnimationFrame(frame)
    began = performance.now()
    shown = -1
    draw(began)
    box.classList.add('moving')
  }

  still.addEventListener('change', start)
  if (document.readyState === 'complete') start()
  else addEventListener('load', start)
})()
