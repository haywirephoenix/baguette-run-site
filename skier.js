// Plays the skier's carving loop, rendered from the game's 3D model. The 37 poses on the
// two sheets go from one end of a turn to the other, then play backwards for the way back.
// The still picture shows until they arrive, and stays for reduced motion.
// carve.lean runs from 1 (heading left) to -1 (heading right). snow.js reads it.
const carve = { lean: 1 };

(() => {
  const SECONDS = 2.4, POSES = 37, COLS = 5, PER_SHEET = 20, W = 800, H = 806
  const STEPS = (POSES - 1) * 2 // 72 steps in 2.4 seconds is 30 a second
  const version = new URL(document.currentScript.src).search
  const box = document.getElementById('skier')
  const still = matchMedia('(prefers-reduced-motion: reduce)')
  let sheets, canvas, c, began = 0, shown = -1, frame = 0, loading = false

  // Match the screen's own pixels, so the browser never has to rescale the drawing.
  function resize() {
    const ratio = devicePixelRatio || 1
    const w = Math.min(W, Math.round(canvas.clientWidth * ratio)), h = Math.min(H, Math.round(canvas.clientHeight * ratio))
    if (!w || !h || (canvas.width === w && canvas.height === h)) return
    canvas.width = w
    canvas.height = h
    c.imageSmoothingQuality = 'high'
    shown = -1
  }

  function draw(now) {
    frame = requestAnimationFrame(draw)
    const turn = Math.max(0, now - began) / 1000 / SECONDS % 1, angle = turn * 2 * Math.PI
    const step = Math.floor(turn * STEPS), pose = step < POSES ? step : STEPS - step
    carve.lean = Math.cos(angle)
    box.style.transform = `translate3d(${(-7 * Math.sin(angle)).toFixed(3)}%, 0, 0)`
    canvas.style.transform = `translate3d(0, ${(-3 * Math.sin(angle) ** 2).toFixed(3)}%, 0)`
    if (pose === shown) return
    shown = pose
    const i = pose % PER_SHEET
    c.clearRect(0, 0, canvas.width, canvas.height)
    c.drawImage(sheets[Math.floor(pose / PER_SHEET)], i % COLS * W, Math.floor(i / COLS) * H, W, H, 0, 0, canvas.width, canvas.height)
  }

  function stop() {
    cancelAnimationFrame(frame)
    carve.lean = 1
    box.style.transform = ''
    box.classList.remove('moving')
  }

  async function load(n) {
    const reply = await fetch(`assets/carve-${n}.webp${version}`)
    if (!reply.ok) throw Error(reply.status)
    return createImageBitmap(await reply.blob())
  }

  async function start() {
    if (still.matches) return stop()
    if (loading) return
    if (!sheets) {
      loading = true
      try { sheets = await Promise.all([load(1), load(2)]) } catch { return } finally { loading = false }
      canvas = document.createElement('canvas')
      canvas.setAttribute('aria-hidden', 'true')
      c = canvas.getContext('2d')
      box.append(canvas)
      addEventListener('resize', () => { if (box.classList.contains('moving')) resize() })
      if (still.matches) return
    }
    cancelAnimationFrame(frame)
    box.classList.add('moving')
    resize()
    began = performance.now()
    shown = -1
    draw(began)
  }

  still.addEventListener('change', start)
  if (document.readyState === 'complete') start()
  else addEventListener('load', start)
})()
