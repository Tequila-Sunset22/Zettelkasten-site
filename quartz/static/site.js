// Site-wide behaviour that Quartz plugins don't provide (loaded once from
// Head.tsx with data-persist, so it survives SPA navigation).
//   1. Zen mode (reader mode) on by default, remembering the visitor's choice
//   2. Smooth light/dark switch (View Transitions cross-fade)
//   3. Minimal dot cursor (mouse / trackpad only)
;(() => {
  // -------------------------------------------------------------------------
  // 1. Zen mode by default
  // The reader-mode plugin keeps its on/off state in a private variable that
  // starts "off" and re-applies it on every `nav`. So on the first nav we click
  // its button once (if the visitor hasn't opted out), and we remember every
  // later toggle in localStorage.
  // -------------------------------------------------------------------------
  const ZEN_KEY = "zen-mode"
  const store = {
    get: () => {
      try {
        return localStorage.getItem(ZEN_KEY)
      } catch {
        return null
      }
    },
    set: (v) => {
      try {
        localStorage.setItem(ZEN_KEY, v)
      } catch {}
    },
  }
  let zenApplied = false
  let programmatic = false

  document.addEventListener("nav", () => {
    if (zenApplied) return
    // after every `nav` listener ran (the plugin binds its button in one)
    queueMicrotask(() => {
      if (zenApplied) return
      zenApplied = true
      const want = store.get() !== "off"
      const isOn = document.documentElement.getAttribute("reader-mode") === "on"
      const btn = document.querySelector(".readermode")
      if (want !== isOn && btn) {
        programmatic = true
        btn.click()
        programmatic = false
      }
    })
  })
  document.addEventListener("readermodechange", (e) => {
    if (!programmatic) store.set(e.detail.mode)
  })

  // -------------------------------------------------------------------------
  // 2. Smooth light/dark switch: run the darkmode plugin's own click handler
  // inside document.startViewTransition, so the browser cross-fades a snapshot
  // of the old theme into the new one (duration in custom.scss). Browsers
  // without the API just switch instantly.
  // -------------------------------------------------------------------------
  // Each switch fires `themechange`, and the graph plugin rebuilds its WebGL
  // canvas on it, so clicks during a running switch are ignored (spamming the
  // toggle used to freeze the page).
  let inTransition = false
  let busy = false
  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target instanceof Element ? e.target.closest(".darkmode") : null
      if (!btn || inTransition) return
      if (busy) {
        e.stopImmediatePropagation()
        e.preventDefault()
        return
      }
      if (!document.startViewTransition) return
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
      e.stopImmediatePropagation()
      e.preventDefault()
      busy = true
      const vt = document.startViewTransition(() => {
        inTransition = true
        try {
          btn.click()
        } finally {
          inTransition = false
        }
      })
      vt.finished.finally(() => (busy = false))
    },
    true, // capture: before the plugin's listener on the button
  )

  // -------------------------------------------------------------------------
  // 3. Dot cursor (inspired by jzhao.xyz): a small dot in the accent colour
  // that grows over links. It replaces the native cursor everywhere.
  // -------------------------------------------------------------------------
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const dot = document.createElement("div")
  dot.className = "dot-cursor"
  dot.setAttribute("aria-hidden", "true")
  // outside <body>: SPA navigation morphs <body> and would remove it
  document.documentElement.appendChild(dot)
  document.documentElement.classList.add("has-dot-cursor")

  const INTERACTIVE =
    "a, button, summary, label, select, [role=button], .callout-title, .folder-button, .clickable-container, input[type=checkbox], article img[src$='.avif'], .zoom-overlay"

  let x = -100,
    y = -100,
    raf = 0
  const render = () => {
    raf = 0
    dot.style.transform = `translate3d(${x}px, ${y}px, 0)`
  }
  addEventListener(
    "pointermove",
    (e) => {
      x = e.clientX
      y = e.clientY
      const t = e.target instanceof Element ? e.target : null
      dot.classList.toggle("is-link", !!t?.closest(INTERACTIVE))
      dot.classList.add("is-visible")
      if (!raf) raf = requestAnimationFrame(render)
    },
    { passive: true },
  )
  document.addEventListener("pointerleave", () => dot.classList.remove("is-visible"))
  addEventListener("blur", () => dot.classList.remove("is-visible"))
  addEventListener("pointerdown", () => dot.classList.add("is-down"))
  addEventListener("pointerup", () => dot.classList.remove("is-down"))
})()

// ---------------------------------------------------------------------------
// 4. Index hero: "constelación de tus notas" (chosen in the hero lab).
// The published notes and their real links, read from Quartz's own
// contentIndex.json (already cached: search and the graph load it), laid out
// once with Fruchterman–Reingold and drawn behind the index text (fixed to
// the window). Notes near the mouse light up and the nearest one shows its
// title, only over empty space (not over the text). No mouse, no glow.
// Clicking a node (within a few px of it) opens its note.
// Only the largest connected component is drawn (loose notes scatter).
// ---------------------------------------------------------------------------
;(() => {
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches
  const TAU = Math.PI * 2
  let graphPromise = null
  let hero = null

  function loadGraph() {
    graphPromise ??= fetch("/static/contentIndex.json")
      .then((r) => r.json())
      .then((idx) => {
        const slugs = Object.keys(idx).filter((s) => !s.startsWith("tags/") && s !== "404")
        const id = new Map(slugs.map((s, i) => [s, i]))
        const adj = slugs.map(() => new Set())
        slugs.forEach((s, i) =>
          (idx[s].links || []).forEach((l) => {
            const j = id.get(l.split("#")[0])
            if (j !== undefined && j !== i) adj[i].add(j), adj[j].add(i)
          }),
        )
        // largest connected component
        const comp = new Array(slugs.length).fill(-1)
        let best = [], c = 0
        for (let i = 0; i < slugs.length; i++) {
          if (comp[i] >= 0) continue
          const stack = [i], members = []
          comp[i] = c
          while (stack.length) {
            const v = stack.pop()
            members.push(v)
            for (const w of adj[v]) if (comp[w] < 0) (comp[w] = c), stack.push(w)
          }
          if (members.length > best.length) best = members
          c++
        }
        const keep = new Map(best.map((v, k) => [v, k]))
        const edges = []
        best.forEach((v) => adj[v].forEach((w) => v < w && keep.has(w) && edges.push([keep.get(v), keep.get(w)])))
        const titles = best.map((v) => idx[slugs[v]].title || slugs[v])
        const keySlugs = best.map((v) => slugs[v])
        // pos: for screens wider than tall; tall(): for phones held upright
        // (computed on first use: most visitors never need it)
        let tall = null
        return {
          slugs: keySlugs,
          titles,
          edges,
          pos: cachedLayout(keySlugs, edges),
          tall: () => (tall ??= cachedLayout(keySlugs, edges, TALL)),
        }
      })
    return graphPromise
  }

  // The layout costs ~50 ms (more on slow PCs) of main thread: keep the last
  // one in localStorage, keyed by the graph itself (it changes only when notes
  // or links do).
  // A phone held upright got the square layout stretched ×2 vertically and
  // squeezed sideways: the clusters came out as thin ovals ("collapsed").
  // Screens taller than wide (h > 1.2 w) get their own layout, computed in a
  // box TALL times taller than wide, so it fills the screen without stretching.
  const TALL = 2
  function cachedLayout(slugs, edges, A = 1) {
    const key = A === 1 ? "zk-constellation-v1" : "zk-constellation-tall-v1"
    const sig = slugs.length + ":" + edges.length + ":" + hash(slugs.join("|") + edges.join("|"))
    try {
      const c = JSON.parse(localStorage.getItem(key) || "null")
      if (c && c.sig === sig) return c.pos
    } catch {}
    const pos = layoutFR(slugs.length, edges, A)
    try {
      localStorage.setItem(key, JSON.stringify({ sig, pos: pos.map(([x, y]) => [+x.toFixed(4), +y.toFixed(4)]) }))
    } catch {}
    return pos
  }
  function hash(str) {
    let h = 2166136261
    for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619)
    return (h >>> 0).toString(36)
  }

  // Fruchterman–Reingold with a cooling cap on each step (stable, deterministic:
  // starts from a phyllotaxis spiral, no randomness). Returns positions in [0,1]².
  // A = height / width of the box it is laid out in: gravity pulls harder
  // sideways than vertically, so the graph grows tall (A = 1: the original).
  function layoutFR(n, edges, A = 1) {
    const x = new Float64Array(n), y = new Float64Array(n), dx = new Float64Array(n), dy = new Float64Array(n)
    for (let i = 0; i < n; i++) {
      const r = 0.45 * Math.sqrt((i + 0.5) / n), a = i * 2.399963
      x[i] = 0.5 + r * Math.cos(a)
      y[i] = A * (0.5 + r * Math.sin(a))
    }
    const k = 0.9 * Math.sqrt(A / n), k2 = k * k, ITER = 320
    const gx = 0.6 * k * Math.sqrt(A), gy = (0.6 * k) / Math.sqrt(A)
    for (let it = 0; it < ITER; it++) {
      dx.fill(0), dy.fill(0)
      for (let i = 0; i < n; i++)
        for (let j = i + 1; j < n; j++) {
          const ex = x[i] - x[j], ey = y[i] - y[j], d = Math.max(1e-4, Math.sqrt(ex * ex + ey * ey)), f = k2 / d / d
          dx[i] += ex * f, dy[i] += ey * f, dx[j] -= ex * f, dy[j] -= ey * f
        }
      for (const [a, b] of edges) {
        const ex = x[b] - x[a], ey = y[b] - y[a], d = Math.max(1e-4, Math.sqrt(ex * ex + ey * ey)), f = d / k
        dx[a] += ex * f, dy[a] += ey * f, dx[b] -= ex * f, dy[b] -= ey * f
      }
      const temp = 0.06 * (1 - it / ITER) + 0.0005
      for (let i = 0; i < n; i++) {
        dx[i] += (0.5 - x[i]) * gx, dy[i] += (0.5 * A - y[i]) * gy // weak gravity
        const l = Math.hypot(dx[i], dy[i]) || 1, s = Math.min(l, temp) / l
        x[i] += dx[i] * s, y[i] += dy[i] * s
      }
    }
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity
    for (let i = 0; i < n; i++) (x0 = Math.min(x0, x[i])), (x1 = Math.max(x1, x[i])), (y0 = Math.min(y0, y[i])), (y1 = Math.max(y1, y[i]))
    return Array.from({ length: n }, (_, i) => [(x[i] - x0) / (x1 - x0 || 1), (y[i] - y0) / (y1 - y0 || 1)])
  }

  function mount() {
    const canvas = document.createElement("canvas")
    canvas.className = "constellation-hero"
    canvas.setAttribute("aria-hidden", "true")
    // outside <body>: SPA navigation morphs <body> and would remove it
    document.documentElement.appendChild(canvas)
    const ctx = canvas.getContext("2d")
    // Performance (it made some PCs lag and spin their fans when it redrew
    // the whole graph 60–144 times a second, forever):
    // - the resting graph is drawn ONCE into an offscreen canvas (`base`) on
    //   load, resize and theme change; a frame only copies it and draws the
    //   few lit nodes near the mouse on top;
    // - frames are drawn only while something changes, then the loop stops;
    // - colours are resolved once (no color-mix() string per edge per frame);
    // - the backing store is capped at ~4 Mpx (big 4K screens at dpr 2).
    // The nodes sway (DRIFT) only while someone is there: from each mouse
    // move, scroll, tap or key, for IDLE_MS; then the swaying brakes to a stop
    // and the page costs nothing. While swaying the whole graph is redrawn at
    // FPS frames/s, at 1x resolution: pixels, not nodes, were the real cost
    // (measured, software rendering: 112% of a core before; 1x/30 fps ~19%;
    // at 2x even 30 fps stayed ~117%).
    // DRIFT = false is the still version (static graph, glow only), the
    // fallback if the swaying is still too heavy somewhere.
    const DRIFT = !REDUCED, IDLE_MS = 8000, FPS = 30
    const base = document.createElement("canvas"), bctx = base.getContext("2d")
    // The glow only follows the real mouse over empty space. Over the text,
    // menus or a link, or with no mouse at all (phones), there is none. amp
    // fades it in and out; while it is ~0 the glow point jumps to the cursor
    // instead of sweeping across the screen. A node within HIT px of the
    // mouse is "picked": ringed, its title in the accent colour, and a click
    // opens its note.
    const HIT = 14
    const st = { w: 1, h: 1, dpr: 1, p: { x: -1e4, y: -1e4 }, target: { x: -1e4, y: -1e4 }, on: false, amp: 0, raf: 0, alive: true, g: null, pos: null, cur: null, span: [0, 0], hit: -1, active: performance.now(), motion: 0, last: 0 }
    let col = {}
    const solid = (c) => ((bctx.fillStyle = "#000"), (bctx.fillStyle = c || "#888"), bctx.fillStyle)
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement)
      const v = (n) => solid(cs.getPropertyValue(n).trim())
      col = { main: v("--secondary"), second: v("--tertiary"), text: v("--darkgray"), faint: v("--gray"), font: getComputedStyle(document.body).fontFamily }
      // light backgrounds wash out thin translucent strokes: stronger there
      col.k = document.documentElement.getAttribute("saved-theme") === "light" ? 1.8 : 1.25
      renderBase()
      kick()
    }
    const kick = () => {
      if (st.alive && !st.raf) st.raf = requestAnimationFrame(frame)
    }
    const radius = (i) => 1.2 + Math.sqrt(st.g.deg[i]) * 0.8
    // node positions in CSS px for the current window size
    const place = () => {
      if (!st.g) return
      const { w, h } = st, padX = Math.max(24, w * 0.04), padY = 28, n = st.g.pos.length
      st.pos = new Float32Array(2 * n)
      ;(h > 1.2 * w ? st.g.tall() : st.g.pos).forEach(([x, y], i) => {
        st.pos[2 * i] = padX + x * (w - 2 * padX)
        st.pos[2 * i + 1] = padY + y * (h - 2 * padY)
      })
      st.cur = st.pos.slice()
      st.span = [w - 2 * padX, h - 2 * padY]
    }
    // swaying positions: the resting ones plus a small drift scaled by
    // st.motion (0 = exactly the resting graph, so start and stop are seamless)
    const sway = (t) => {
      const { pos, cur, motion } = st, ax = 0.01 * st.span[0] * motion, ay = 0.01 * st.span[1] * motion
      if (motion <= 0) return cur.set(pos)
      for (let i = 0, n = pos.length / 2; i < n; i++) {
        cur[2 * i] = pos[2 * i] + ax * Math.sin(t * 0.25 + i)
        cur[2 * i + 1] = pos[2 * i + 1] + ay * Math.cos(t * 0.21 + i * 1.7)
      }
    }
    // the resting look: all edges in one path, all nodes in another
    const drawGraph = (c, pts) => {
      c.lineWidth = col.k > 1.5 ? 0.8 : 0.7
      c.strokeStyle = col.faint
      c.globalAlpha = Math.min(1, 0.22 * col.k)
      c.beginPath()
      for (const [a, b] of st.g.edges) c.moveTo(pts[2 * a], pts[2 * a + 1]), c.lineTo(pts[2 * b], pts[2 * b + 1])
      c.stroke()
      c.fillStyle = col.text
      c.globalAlpha = Math.min(1, 0.35 * col.k)
      c.beginPath()
      for (let i = 0; i < st.g.titles.length; i++) {
        const x = pts[2 * i], y = pts[2 * i + 1], r = radius(i)
        c.moveTo(x + r, y), c.arc(x, y, r, 0, TAU)
      }
      c.fill()
      c.globalAlpha = 1
    }
    // the resting graph, drawn once: all edges in one path, all nodes in another
    const renderBase = () => {
      bctx.setTransform(1, 0, 0, 1, 0, 0)
      bctx.clearRect(0, 0, base.width, base.height)
      if (!st.pos) return
      bctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0)
      drawGraph(bctx, st.pos)
    }
    const resize = () => {
      const w = Math.max(1, innerWidth), h = Math.max(1, innerHeight)
      let dpr = DRIFT ? 1 : Math.min(2, devicePixelRatio || 1)
      if (w * h * dpr * dpr > 4e6) dpr = Math.max(1, Math.sqrt(4e6 / (w * h)))
      Object.assign(st, { w, h, dpr })
      canvas.width = base.width = Math.round(w * dpr)
      canvas.height = base.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      place()
      renderBase()
      kick()
    }
    const nearest = (x, y) => {
      let best = -1, bd = Infinity
      const pts = st.cur
      if (!pts) return [best, bd]
      for (let i = 0, n = pts.length / 2; i < n; i++) {
        const dx = pts[2 * i] - x, dy = pts[2 * i + 1] - y, d = dx * dx + dy * dy
        if (d < bd) (bd = d), (best = i)
      }
      return [best, Math.sqrt(bd)]
    }
    const pickAt = (x, y) => {
      const [i, d] = nearest(x, y)
      return i >= 0 && d < HIT + radius(i) ? i : -1
    }
    // over the text, menus or any link the glow goes away completely, so
    // reading and clicking links doesn't light up nodes and labels underneath
    // (`.sidebar > *`, not `.sidebar`: on the index the side columns are empty
    // but still there, and the nodes behind them must react)
    const QUIET = "article, .page-header, .sidebar > *, a, button, input, .search-container"
    const isQuiet = (t) => t instanceof Element && !!t.closest(QUIET)
    const dot = () => document.querySelector(".dot-cursor")
    const setHit = (i) => {
      if (i === st.hit) return
      st.hit = i
      document.documentElement.classList.toggle("on-constellation-node", i >= 0)
    }
    // someone is there: (re)start the swaying for IDLE_MS
    const wake = () => {
      st.active = performance.now()
      if (DRIFT) kick()
    }
    const sleep = () => ((st.active = -Infinity), kick())
    const onMove = (e) => {
      wake()
      if (e.pointerType && e.pointerType !== "mouse") return
      st.target = { x: e.clientX, y: e.clientY }
      st.on = !isQuiet(e.target)
      setHit(st.on ? pickAt(e.clientX, e.clientY) : -1)
      // the dot cursor (§3) sets is-link from the element under the mouse;
      // this listener runs after it, so a picked node can turn it on
      if (st.hit >= 0) dot()?.classList.add("is-link")
      if (st.on || st.amp > 0) kick()
    }
    const onLeave = () => {
      st.on = false
      setHit(-1)
      kick()
    }
    const onClick = (e) => {
      if (e.button !== 0 || !st.g || isQuiet(e.target)) return
      const i = st.hit >= 0 ? st.hit : pickAt(e.clientX, e.clientY)
      if (i < 0 || !st.on) return
      const s = st.g.slugs[i]
      const url = new URL("/" + (s === "index" ? "" : s.replace(/(^|\/)index$/, "$1")), location.origin)
      e.preventDefault()
      if (e.ctrlKey || e.metaKey || e.shiftKey) open(url, "_blank", "noopener")
      else if (window.spaNavigate) window.spaNavigate(url)
      else location.assign(url)
    }
    addEventListener("pointermove", onMove, { passive: true })
    document.addEventListener("pointerleave", onLeave)
    document.addEventListener("click", onClick)
    addEventListener("resize", resize)
    document.addEventListener("themechange", readColors)
    document.addEventListener("zk-readers", kick)
    addEventListener("scroll", wake, { passive: true })
    addEventListener("pointerdown", wake, { passive: true })
    addEventListener("keydown", wake)
    addEventListener("focus", wake)
    addEventListener("blur", sleep)

    const frame = (now) => {
      st.raf = 0
      if (!st.alive || !st.pos) return
      const swaying = DRIFT && now - st.active < IDLE_MS
      // ~1.5 s to start swaying, ~3 s to brake
      st.motion += ((swaying ? 1 : 0) - st.motion) * (swaying ? 0.03 : 0.025)
      if (st.motion < 0.004) st.motion = 0
      if (st.motion > 0.996) st.motion = 1
      const goal = st.on ? 1 : 0
      st.amp += (goal - st.amp) * (REDUCED ? 1 : 0.12)
      if (Math.abs(goal - st.amp) < 0.01) st.amp = goal
      if (st.amp < 0.03) st.p = { ...st.target } // hidden: jump, don't sweep
      const ease = REDUCED ? 1 : 0.18
      st.p.x += (st.target.x - st.p.x) * ease
      st.p.y += (st.target.y - st.p.y) * ease
      if (Math.abs(st.target.x - st.p.x) + Math.abs(st.target.y - st.p.y) < 0.5) st.p = { ...st.target }
      // while swaying, at most FPS frames/s (the drift is slow; 60 adds nothing)
      const live = st.motion > 0
      if (!live || now - st.last >= 1000 / FPS - 2) (st.last = now), paint(now / 1000)
      // keep going only while swaying, or the glow is still fading or catching up
      const settled = !swaying && !live && st.amp === goal && st.p.x === st.target.x && st.p.y === st.target.y
      if (!settled) st.raf = requestAnimationFrame(frame)
    }
    const paint = (t) => {
      const { w, h, p, g, amp } = st
      ctx.clearRect(0, 0, w, h)
      sway(t)
      const pos = st.cur
      // still: copy the resting graph; swaying: draw it at its new positions
      if (st.motion > 0) drawGraph(ctx, pos)
      else ctx.drawImage(base, 0, 0, w, h)
      // notes someone is reading right now (live presence, §11): a ring in
      // that visitor's colour
      const readers = window.__zkReaders
      if (readers?.size && g.index) {
        ctx.lineWidth = 1.4
        for (const [s, hue] of readers) {
          const i = g.index.get(s)
          if (i === undefined) continue
          ctx.strokeStyle = ctx.fillStyle = window.__zkPresenceColor?.(hue) || col.main
          ctx.beginPath(), ctx.arc(pos[2 * i], pos[2 * i + 1], radius(i) + 4.5, 0, TAU), ctx.stroke()
          ctx.beginPath(), ctx.arc(pos[2 * i], pos[2 * i + 1], radius(i) + 0.5, 0, TAU), ctx.fill()
        }
      }
      if (amp <= 0) return
      const R = Math.min(w, h) * 0.22, n = g.titles.length
      const hot = new Float32Array(n)
      for (let i = 0; i < n; i++) {
        const d = Math.hypot(pos[2 * i] - p.x, pos[2 * i + 1] - p.y)
        if (d < R) hot[i] = amp * (1 - d / R)
      }
      // lit edges and nodes on top of the resting copy
      ctx.lineWidth = col.k > 1.5 ? 0.8 : 0.7
      ctx.strokeStyle = col.second
      for (const [a, b] of g.edges) {
        const k = Math.max(hot[a], hot[b])
        if (k <= 0.05) continue
        ctx.globalAlpha = Math.min(1, (0.15 + 0.6 * k) * col.k)
        ctx.beginPath(), ctx.moveTo(pos[2 * a], pos[2 * a + 1]), ctx.lineTo(pos[2 * b], pos[2 * b + 1]), ctx.stroke()
      }
      ctx.fillStyle = col.main
      for (let i = 0; i < n; i++) {
        const k = hot[i]
        if (k <= 0.05) continue
        ctx.globalAlpha = 0.45 + 0.55 * k
        ctx.beginPath(), ctx.arc(pos[2 * i], pos[2 * i + 1], radius(i) + k * 1.5, 0, TAU), ctx.fill()
      }
      ctx.globalAlpha = 1
      // title: the picked node, or else the nearest note to the glow
      let [best, bd] = nearest(p.x, p.y)
      const picked = st.hit >= 0
      if (picked) best = st.hit
      if (best < 0 || amp <= 0.05 || (!picked && bd >= R * 0.6)) return
      const x = pos[2 * best], y = pos[2 * best + 1], title = g.titles[best]
      if (picked) {
        ctx.strokeStyle = col.main
        ctx.lineWidth = 1.2
        ctx.beginPath(), ctx.arc(x, y, radius(best) + 5, 0, TAU), ctx.stroke()
      }
      ctx.font = `15px ${col.font}`
      ctx.fillStyle = picked ? col.main : col.text
      ctx.globalAlpha = amp
      const tw = ctx.measureText(title).width
      ctx.fillText(title, Math.min(Math.max(8, x + 10), w - tw - 8), Math.max(16, y - 10))
      ctx.globalAlpha = 1
    }
    readColors()
    resize()
    loadGraph().then((g) => {
      if (!st.alive) return
      const deg = new Array(g.titles.length).fill(0)
      g.edges.forEach(([a, b]) => (deg[a]++, deg[b]++))
      st.g = { ...g, deg, index: new Map(g.slugs.map((s, i) => [s, i])) }
      place()
      renderBase()
      canvas.classList.add("is-ready")
      kick()
    })
    return {
      destroy() {
        st.alive = false
        cancelAnimationFrame(st.raf)
        removeEventListener("pointermove", onMove)
        document.removeEventListener("pointerleave", onLeave)
        document.removeEventListener("click", onClick)
        removeEventListener("resize", resize)
        document.removeEventListener("themechange", readColors)
        removeEventListener("scroll", wake)
        removeEventListener("pointerdown", wake)
        removeEventListener("keydown", wake)
        removeEventListener("focus", wake)
        removeEventListener("blur", sleep)
        document.removeEventListener("zk-readers", kick)
        document.documentElement.classList.remove("on-constellation-node")
        canvas.remove()
      },
    }
  }

  document.addEventListener("nav", () => {
    const onIndex = document.body?.dataset.slug === "index"
    if (onIndex && !hero) hero = mount()
    else if (!onIndex && hero) hero.destroy(), (hero = null)
  })
})()

// ---------------------------------------------------------------------------
// 5. Subjects and their colours, shared by the graph view and the MOC index.
// The graph plugin is a local fork (plugins/graph, see PATCH.md) that asks
// window.__graphNodeColor for each node's colour. A note's subject is its
// folder (maths/<folder>/); notes outside the subject folders use their first
// tag that maps to a subject (tags alone were unreliable: many notes have
// none, some have typos like "calulus", linear algebra is tagged "algebra").
// MOCs (tag `moc`, or a folder note with content) take their subject's colour,
// a shade lighter in dark mode and darker in light mode. The current note is
// drawn in --dark so it stands out from every subject colour.
// ---------------------------------------------------------------------------
;(() => {
  // [key, label, tags, folder, dark colour, light colour]
  const SUBJECTS = [
    ["calculo", "Cálculo", ["calculus", "calulus", "analysis", "monotonia"], "calculus", "#6cc7bd", "#9b2c42"],
    ["algebra", "Álgebra", ["algebra", "combinatronics"], "algebra", "#efb54a", "#4c6479"],
    ["lineal", "Álgebra Lineal", ["linear-algebra"], "algebra-lineal", "#c4d36b", "#6b7a2f"],
    ["proba", "Probabilidad", ["probability"], "probability", "#a99cf0", "#6a4c9c"],
    ["geo", "Geometría",
      ["geometry", "recta", "plano", "norma", "vector-unitario", "cosenos-directores", "numeros-directores", "ecuacion-simetrica", "ecuacion-parametrica-vectorial"],
      "geometry", "#7fb4e8", "#2b6cb0"],
    ["conj", "Teoría de Conjuntos", ["sets"], "teoria-de-conjuntos", "#e88fb5", "#b4537a"],
    ["graf", "Teoría de Gráficas", ["graphs"], "teoria-de-graficas", "#9cc79a", "#2f6b4a"],
    ["estad", "Estadística", ["statistics", "bayesian"], "statistics", "#f0a07a", "#a0522d"],
  ]
  const byTag = new Map(), byFolder = new Map()
  for (const s of SUBJECTS) {
    s[2].forEach((t) => byTag.set(t, s))
    byFolder.set(s[3], s)
  }
  const isDark = () => document.documentElement.getAttribute("saved-theme") === "dark"

  // folder first: it is the real subject in this vault (e.g. most linear
  // algebra notes are tagged "algebra"); tags only for notes outside the
  // subject folders (maths/Georg Cantor, …)
  function subjectOf(node) {
    const parts = (node.id || "").split("/")
    const f = byFolder.get(parts[0] === "maths" ? parts[1] : parts[0])
    if (f) return f
    for (const t of node.tags || []) if (byTag.has(t)) return byTag.get(t)
    return null
  }
  // folder notes count as MOCs only when they have content (links): the
  // automatic folder pages (e.g. maths/calculus/index) have none
  const isMoc = (node) =>
    (node.tags || []).includes("moc") || ((node.id || "").endsWith("/index") && (node.links?.length ?? 1) > 0)

  // mix a hex colour with white (amount > 0) or black (amount < 0)
  function shade(hex, amount) {
    const n = parseInt(hex.slice(1), 16), t = amount > 0 ? 255 : 0, a = Math.abs(amount)
    const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (t - v) * a))
    return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("")
  }
  function colorFor(node) {
    const s = subjectOf(node)
    if (!s) return null
    const base = isDark() ? s[4] : s[5]
    return isMoc(node) ? shade(base, isDark() ? 0.35 : -0.35) : base
  }
  window.__zk = { SUBJECTS, subjectOf, isMoc, colorFor, shade }

  window.__graphNodeColor = (node, { current }) => {
    if (current) return getComputedStyle(document.documentElement).getPropertyValue("--dark").trim() || null
    return colorFor(node) // null: plugin default (grey)
  }
})()

// ---------------------------------------------------------------------------
// 6. Safari/iPhone fix: close the mobile explorer menu after navigating.
// The explorer plugin closes it on `nav` only if
//   button.classList.remove("hide-until-loaded"); button.checkVisibility()
// is true. Safari answers checkVisibility() with the stale style (the button
// still display:none) and iOS < 17.4 has no checkVisibility at all, so on
// iPhones the full-screen menu stayed open over the newly loaded note, with
// the scroll lock on: "only the loading bar and a black page". One frame
// later the style is current; if the mobile menu button is shown (phone
// layout), do what the plugin meant to do.
// ---------------------------------------------------------------------------
document.addEventListener("nav", () => {
  requestAnimationFrame(() => {
    for (const ex of document.getElementsByClassName("explorer")) {
      const btn = ex.querySelector(".mobile-explorer")
      if (!btn || getComputedStyle(btn).display === "none") continue // desktop layout
      ex.classList.add("collapsed")
      ex.setAttribute("aria-expanded", "false")
      document.documentElement.classList.remove("mobile-no-scroll")
    }
  })
})

// ---------------------------------------------------------------------------
// 7. Side menus.
//  a) Left: a terminal-style tree (~/, ├─, └─) of subjects → MOC sections →
//     notes, built from each MOC's headings and links (moc-tree.json, written
//     by scripts/sync-vault.py), so it follows the MOCs by itself.
//  b) Right: the table of contents follows the reading: the section in view
//     is highlighted and a thin bar shows how far into the note you are.
//  c) Backlinks are titled "Más Enlaces:".
// ---------------------------------------------------------------------------
;(() => {
  let idxPromise = null
  const getIndex = () => (idxPromise ??= fetch("/static/contentIndex.json").then((r) => r.json()))
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])

  // a) MOC tree ---------------------------------------------------------------
  // moc-tree.json (scripts/sync-vault.py) has, per MOC, its headings as
  // folders and the notes linked under each heading, as vault paths; the
  // contentIndex maps those to slugs and titles. One folder per subject (its
  // main MOC = the one with most links; other MOCs of the subject become
  // folders inside it). Clicking a name opens its page and unfolds it; the
  // arrow only folds/unfolds. Each visit starts collapsed (sessionStorage).
  // Every visit starts collapsed (only the path to the note being read opens,
  // markCurrent); what the visitor opens or closes is kept for the rest of
  // the visit (sessionStorage: per tab, gone when it closes).
  const OPEN_KEY = "zk-tree-open"
  try {
    localStorage.removeItem(OPEN_KEY) // older versions kept it forever
  } catch {}
  const openSet = (() => {
    try {
      return new Set(JSON.parse(sessionStorage.getItem(OPEN_KEY) || "[]"))
    } catch {
      return new Set()
    }
  })()
  const saveOpen = () => {
    try {
      sessionStorage.setItem(OPEN_KEY, JSON.stringify([...openSet]))
    } catch {}
  }
  let treePromise = null
  const getTree = () => (treePromise ??= fetch("/moc-tree.json").then((r) => (r.ok ? r.json() : [])))
  const href = (slug) => "/" + slug.replace(/(^|\/)index$/, "$1")

  function buildTree(idx, mocs) {
    const zk = window.__zk
    const bySrc = new Map(Object.entries(idx).map(([slug, v]) => [v.filePath, { slug, title: v.title || slug }]))
    const note = (path) => bySrc.get(path)
    // flat list items with list depth -> nested
    const nestItems = (items = []) => {
      const out = [], stack = [{ depth: -1, kids: out }]
      for (const it of items) {
        const n = note(it.path)
        if (!n) continue
        const leaf = { ...n, kids: [] }
        while (stack.length > 1 && stack[stack.length - 1].depth >= it.depth) stack.pop()
        stack[stack.length - 1].kids.push(leaf)
        stack.push({ depth: it.depth, kids: leaf.kids })
      }
      return out
    }
    const folder = (n, id, mocSlug) => {
      const target = n.path ? note(n.path) : null
      return {
        dir: true,
        id,
        title: target && !n.title ? target.title : n.title,
        href: target ? href(target.slug) : mocSlug ? href(mocSlug) + (n.anchor ? "#" + n.anchor : "") : null,
        slug: target?.slug,
        kids: [
          ...(n.children || []).map((c, i) => folder(c, id + "/" + i, mocSlug)),
          ...nestItems(n.items),
        ],
      }
    }
    const groups = new Map()
    for (const m of mocs) {
      const n = note(m.path)
      if (!n) continue
      const v = idx[n.slug]
      const s = zk.subjectOf({ id: n.slug, tags: v.tags || [] })
      if (!s) continue
      if (!groups.has(s[0])) groups.set(s[0], { s, mocs: [] })
      groups.get(s[0]).mocs.push({ ...m, slug: n.slug, title: n.title, n: (v.links || []).length })
    }
    const order = zk.SUBJECTS.map((s) => s[0])
    return [...groups.values()]
      .sort((a, b) => order.indexOf(a.s[0]) - order.indexOf(b.s[0]))
      .map(({ s, mocs }) => {
        const [main, ...rest] = mocs.sort((a, b) => b.n - a.n)
        const root = folder({ ...main, title: s[1], path: undefined }, s[0], main.slug)
        root.href = href(main.slug)
        root.slug = main.slug
        root.kids.push(
          ...rest.map((m, i) => {
            const f = folder({ ...m, title: m.title, path: undefined }, s[0] + "/moc" + i, m.slug)
            f.href = href(m.slug)
            f.slug = m.slug
            return f
          }),
        )
        return root
      })
  }
  function renderTree(nodes) {
    const li = (n) => {
      if (!n.dir) {
        const sub = n.kids.length ? `<ul>${n.kids.map(li).join("")}</ul>` : ""
        return `<li class="t-file"><a href="${esc(href(n.slug))}" data-slug="${esc(n.slug)}">${esc(n.title)}</a>${sub}</li>`
      }
      const name = n.href
        ? `<a href="${esc(n.href)}"${n.slug ? ` data-slug="${esc(n.slug)}"` : ""}>${esc(n.title)}/</a>`
        : `<span>${esc(n.title)}/</span>`
      const open = openSet.has(n.id)
      return `<li class="t-dir${open ? " is-open" : ""}" data-id="${esc(n.id)}"><div class="t-row"><button class="t-tog" aria-expanded="${open}" aria-label="Desplegar ${esc(n.title)}"></button>${name}</div><ul>${n.kids.map(li).join("")}</ul></li>`
    }
    return `<a class="t-root" href="/">~/</a><ul class="t-tree">${nodes.map(li).join("")}</ul>`
  }
  const setOpen = (dir, open) => {
    dir.classList.toggle("is-open", open)
    dir.querySelector(":scope > .t-row > .t-tog")?.setAttribute("aria-expanded", String(open))
    open ? openSet.add(dir.dataset.id) : openSet.delete(dir.dataset.id)
  }
  document.addEventListener("click", (e) => {
    const t = e.target instanceof Element ? e.target : null
    const tog = t?.closest(".moc-index .t-tog")
    if (tog) {
      const dir = tog.closest(".t-dir")
      setOpen(dir, !dir.classList.contains("is-open"))
      saveOpen()
      return
    }
    const name = t?.closest(".moc-index .t-row > a")
    if (name) setOpen(name.closest(".t-dir"), true), saveOpen()
  })
  let treeHtml = null
  function placeTree([idx, mocs]) {
    treeHtml ??= renderTree(buildTree(idx, mocs))
    // desktop: left column / drawer; phones: inside the ☰ explorer panel,
    // in place of the file list (hidden in custom.scss)
    for (const host of document.querySelectorAll(".sidebar.left, .explorer .explorer-content")) {
      if (host.querySelector(".moc-index")) continue
      if (host.classList.contains("explorer-content")) {
        const nav = document.createElement("nav")
        nav.className = "moc-index"
        nav.setAttribute("aria-label", "Índice de materias")
        nav.innerHTML = treeHtml
        host.prepend(nav)
        continue
      }
      const nav = document.createElement("nav")
      nav.className = "moc-index"
      nav.setAttribute("aria-label", "Índice de materias")
      nav.innerHTML = treeHtml
      // right after the title + search/toolbar block
      const anchor = [...host.children].find((c) => c.querySelector?.(".search")) || host.firstElementChild
      anchor ? anchor.after(nav) : host.prepend(nav)
    }
    markCurrent()
  }
  // the page being read: highlighted, and its folders unfolded (all places
  // where it appears)
  function markCurrent() {
    const slug = document.body.dataset.slug || ""
    document.querySelectorAll(".moc-index a.is-current").forEach((a) => a.classList.remove("is-current"))
    document.querySelectorAll(".moc-index a[data-slug]").forEach((a) => {
      if (a.dataset.slug !== slug) return
      a.classList.add("is-current")
      for (let d = a.closest(".t-dir"); d; d = d.parentElement?.closest(".t-dir")) setOpen(d, true)
    })
    saveOpen()
  }

  // b) table of contents following the reading ------------------------------
  let tocItems = []
  let ticking = false
  function collectToc() {
    tocItems = [...document.querySelectorAll(".toc a[data-for]")]
      .map((a) => ({ a, h: document.getElementById(a.dataset.for) }))
      .filter((x) => x.h)
    updateToc()
  }
  function updateToc() {
    ticking = false
    const toc = document.querySelector(".toc")
    if (!toc || !tocItems.length) return
    const line = innerHeight * 0.3 // a heading counts as "current" once above 30% of the screen
    let cur = -1 // nothing highlighted before the first heading
    tocItems.forEach((x, i) => {
      if (x.h.getBoundingClientRect().top <= line) cur = i
    })
    tocItems.forEach((x, i) => x.a.classList.toggle("is-current", i === cur))
    const art = document.querySelector("article")
    if (art) {
      const r = art.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.3 - r.top) / Math.max(1, r.height - innerHeight * 0.4)))
      toc.style.setProperty("--toc-progress", p.toFixed(3))
    }
  }
  addEventListener("scroll", () => {
    if (!ticking) (ticking = true), requestAnimationFrame(updateToc)
  }, { passive: true })
  addEventListener("resize", () => requestAnimationFrame(updateToc))

  document.addEventListener("nav", () => {
    // c) backlinks title
    document.querySelectorAll(".backlinks > h3").forEach((h) => (h.textContent = "Más Enlaces:"))
    collectToc()
    Promise.all([getIndex(), getTree()]).then(placeTree).catch((e) => console.error("moc tree:", e))
  })
})()

// ---------------------------------------------------------------------------
// 8. Site pages (site-pages/*.md).
//  a) `.open-search` ("ctrl + k para buscar" on the index) opens the search.
//  b) `.mail-link`: the address is stored reversed in data-m and assembled
//     here, so it isn't in the HTML as plain text for spam crawlers.
//  c) `.moc-list` (content.md): every subject with its MOCs and how many
//     notes it has, built from contentIndex.json like the left index (§7),
//     so new subjects and notes appear by themselves.
// ---------------------------------------------------------------------------
;(() => {
  document.addEventListener("click", (e) => {
    // the coat of arms on the index is the theme switch: it presses the
    // (hidden) darkmode button, so §2's cross-fade applies too
    if (e.target instanceof Element && e.target.closest(".theme-toggle")) {
      document.querySelector(".darkmode")?.click()
      return
    }
    const t = e.target instanceof Element ? e.target.closest(".open-search") : null
    if (!t) return
    e.preventDefault()
    // next tick: opened during this click, the search closes itself again
    // (it treats the same click as a click outside its box)
    setTimeout(() => document.querySelector(".search-button")?.click())
  })

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
  let idxPromise = null
  const getIndex = () => (idxPromise ??= fetch("/static/contentIndex.json").then((r) => r.json()))

  function renderMocList(idx) {
    const zk = window.__zk
    const groups = new Map(zk.SUBJECTS.map((s) => [s[0], { s, mocs: [], n: 0 }]))
    for (const [slug, v] of Object.entries(idx)) {
      if (slug.startsWith("tags/") || !slug.includes("/")) continue // site pages live at the root
      const node = { id: slug, tags: v.tags || [], links: v.links || [] }
      const s = zk.subjectOf(node)
      if (!s) continue
      const g = groups.get(s[0])
      if (zk.isMoc(node)) g.mocs.push({ slug, title: v.title || slug, links: node.links.length })
      else g.n++
    }
    const items = [...groups.values()]
      .filter((g) => g.mocs.length || g.n)
      .map((g) => {
        const [main, ...rest] = g.mocs.sort((a, b) => b.links - a.links)
        const style = `--c-d:${zk.shade(g.s[4], 0.35)};--c-l:${zk.shade(g.s[5], -0.35)}`
        const name = main ? `<a href="/${esc(main.slug)}" class="internal">${esc(g.s[1])}</a>` : esc(g.s[1])
        const sub = rest.length
          ? `<ul>${rest.map((r) => `<li><a href="/${esc(r.slug)}" class="internal">${esc(r.title)}</a></li>`).join("")}</ul>`
          : ""
        return `<li style="${style}"><span class="dot" aria-hidden="true"></span>${name} <span class="count">${g.n}</span>${sub}</li>`
      })
    return `<ul>${items.join("")}</ul>`
  }

  document.addEventListener("nav", () => {
    for (const a of document.querySelectorAll(".mail-link[data-m]")) {
      a.href = "mailto:" + [...a.dataset.m].reverse().join("")
    }
    const list = document.querySelector(".moc-list")
    if (list) getIndex().then((idx) => (list.innerHTML = renderMocList(idx))).catch(() => {})
  })
})()

// ---------------------------------------------------------------------------
// 9. Manim animations (AVIF) open bigger on click: a full-window overlay that
// grows the image out of its place in the note (FLIP: only transform and
// opacity animate, so it stays smooth). Click anywhere, Esc or navigating
// closes it.
// ---------------------------------------------------------------------------
;(() => {
  const SEL = "article img[src$='.avif']"
  let open = null

  function close() {
    if (!open) return
    const { overlay, img, from } = open
    open = null
    overlay.classList.remove("is-open")
    img.style.transform = from
    const done = () => overlay.remove()
    img.addEventListener("transitionend", done, { once: true })
    setTimeout(done, 400) // reduced motion / no transition
  }

  function zoom(src) {
    const r = src.getBoundingClientRect()
    const ar = (src.naturalWidth || r.width) / (src.naturalHeight || r.height || 1)
    // bigger than in the note, but not the whole screen: up to 72% of the
    // width (96% on phones, where the note is already narrow) or 75% of the
    // height, and never smaller than it already was
    const fw = innerWidth < 800 ? 0.96 : 0.72
    const w = Math.max(r.width, Math.min(innerWidth * fw, innerHeight * 0.75 * ar))
    const h = w / ar
    const overlay = document.createElement("div")
    overlay.className = "zoom-overlay"
    overlay.setAttribute("role", "dialog")
    overlay.setAttribute("aria-label", "animación ampliada")
    const img = document.createElement("img")
    img.src = src.currentSrc || src.src
    img.alt = src.alt || ""
    img.style.width = `${w}px`
    img.style.height = `${h}px`
    img.style.left = `${(innerWidth - w) / 2}px`
    img.style.top = `${(innerHeight - h) / 2}px`
    // start exactly over the original, then grow to the centre
    const s = r.width / w
    const from = `translate(${r.left - (innerWidth - w) / 2}px, ${r.top - (innerHeight - h) / 2}px) scale(${s})`
    img.style.transform = from
    overlay.appendChild(img)
    document.body.appendChild(overlay)
    open = { overlay, img, from }
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        overlay.classList.add("is-open")
        img.style.transform = "none"
      }),
    )
  }

  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return
    if (open) {
      e.preventDefault()
      close()
      return
    }
    const img = e.target.closest(SEL)
    if (!img) return
    e.preventDefault()
    e.stopPropagation() // don't also fold/unfold the callout around it
    zoom(img)
  }, true)
  document.addEventListener("keydown", (e) => e.key === "Escape" && close())
  addEventListener("resize", close)
  document.addEventListener("nav", () => {
    if (open) open.overlay.remove(), (open = null)
  })
})()

// ---------------------------------------------------------------------------
// 10. Layout on monitors (html.zk-panels, set in Head.tsx from the screen
// width): no side menus. A bar in the top-left corner, styled like the
// presence board: the site title (home) and ÁRBOL · GRAFO · BUSCAR · TEMA.
// ÁRBOL and GRAFO open the left column's tree and the right column's graph and
// contents as panels (data-zk-panel on <html>); they close with Esc, a click
// outside, the button again, or on navigation. BUSCAR opens the search
// overlay; TEMA switches light/dark (through the hidden darkmode button, so
// §2's cross-fade applies). "Más enlaces" are copied to the end of the note.
// ---------------------------------------------------------------------------
;(() => {
  const d = document.documentElement
  const bar = document.createElement("nav")
  bar.className = "zk-bar"
  bar.setAttribute("aria-label", "Zettelkasten")
  bar.innerHTML =
    '<a class="zb-title" href="/">Zettelkasten</a>' +
    '<button type="button" data-panel="tree" aria-expanded="false">árbol</button>' +
    '<button type="button" data-panel="graph" aria-expanded="false">grafo</button>' +
    '<button type="button" data-act="search">buscar</button>' +
    '<button type="button" data-act="theme">tema</button>'
  // outside <body>: SPA navigation morphs <body> and would remove it
  d.appendChild(bar)
  const setPanel = (p) => {
    if (p) d.dataset.zkPanel = p
    else delete d.dataset.zkPanel
    bar.querySelectorAll("[data-panel]").forEach((b) => b.setAttribute("aria-expanded", String(b.dataset.panel === p)))
  }
  bar.addEventListener("click", (e) => {
    const b = e.target instanceof Element ? e.target.closest("button") : null
    if (!b) return
    if (b.dataset.panel) return setPanel(d.dataset.zkPanel === b.dataset.panel ? null : b.dataset.panel)
    setPanel(null)
    if (b.dataset.act === "search") setTimeout(() => document.querySelector(".search-button")?.click())
    if (b.dataset.act === "theme") document.querySelector(".darkmode")?.click()
  })
  // a click outside the bar and the open panel closes it
  document.addEventListener("click", (e) => {
    if (!d.dataset.zkPanel || !(e.target instanceof Element)) return
    if (e.target.closest(".zk-bar, .sidebar.left > .moc-index, .sidebar.right")) return
    setPanel(null)
  })
  document.addEventListener("keydown", (e) => e.key === "Escape" && setPanel(null))
  document.addEventListener("nav", () => {
    setPanel(null)
    // "Más enlaces" at the end of the note
    const src = document.querySelector(".sidebar.right .backlinks")
    const center = document.querySelector(".center")
    if (!src || !center || center.querySelector(".zk-backlinks") || !src.querySelector("li a")) return
    const copy = src.cloneNode(true)
    copy.className = "zk-backlinks"
    center.appendChild(copy)
  })
  let raf = 0
  addEventListener("resize", () => {
    cancelAnimationFrame(raf)
    raf = requestAnimationFrame(() => window.__zkLayout?.())
  })
})()

// ---------------------------------------------------------------------------
// 11. Live presence (server: the Durable Object in scripts/worker.js).
// Every visitor gets a random mathematician's name. The index shows a
// terminal-style board: who is here and which note they are reading
// (arrivals) and who left recently (departures). On every page, the mouse
// cursors of the other visitors on that same page are drawn live.
// Smoothness (like jzhao.xyz, unlike aarnphm.xyz's jumps): positions are sent
// ~20 times a second, and each remote cursor glides towards its last known
// position with an exponential ease measured in real time (frame-rate
// independent), so it moves continuously between messages instead of
// teleporting. Positions are relative to the note column (left edge, and its
// width as the unit), so a cursor lands on the same paragraph on any screen.
// Cursors are squares like the visitor's own, in the site's subject colours;
// a name only shows when your mouse comes near that cursor.
// "Modo invisible" (remembered) doesn't connect at all.
// Nothing runs without a connection; alone on a page nothing is sent.
// ---------------------------------------------------------------------------
;(() => {
  if (!("WebSocket" in window)) return
  const KEY = "zk-invisible"
  const ls = {
    get: () => {
      try {
        return localStorage.getItem(KEY) === "1"
      } catch {
        return false
      }
    },
    set: (v) => {
      try {
        v ? localStorage.setItem(KEY, "1") : localStorage.removeItem(KEY)
      } catch {}
    },
  }
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches
  // visitors' colours: the site's own subject colours (§5), [dark, light];
  // the amber one is left out (it is the visitor's own cursor colour)
  const PALETTE = [
    ["#6cc7bd", "#9b2c42"],
    ["#a99cf0", "#6a4c9c"],
    ["#e88fb5", "#b4537a"],
    ["#7fb4e8", "#2b6cb0"],
    ["#c4d36b", "#6b7a2f"],
    ["#9cc79a", "#2f6b4a"],
  ]
  const pal = (hue) => PALETTE[Math.abs(hue | 0) % PALETTE.length]
  const colorVars = (hue) => `--c-d:${pal(hue)[0]};--c-l:${pal(hue)[1]}`
  window.__zkPresenceColor = (hue) => pal(hue)[document.documentElement.getAttribute("saved-theme") === "light" ? 1 : 0]
  const NEAR = 90 // px: a visitor's name shows when your mouse is this close to their cursor
  const SEND_MS = 50 // ~20 cursor updates per second
  const EASE_S = 0.085 // time constant of the glide (seconds)
  const IDLE_MS = 12000 // a still cursor fades after this
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
  // the note being read: the page, or with stacked columns (§13) the last one
  const slug = () => window.__zkFocus?.() || document.body?.dataset.slug || ""
  const hhmm = (t) => new Date(t).toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit", hour12: false })

  let ws = null
  let me = null
  let state = ls.get() ? "invisible" : "connecting" // connecting | live | lost | invisible
  const here = new Map() // id -> user
  let gone = []
  let retry = 1000
  let retryTimer = 0

  // ---- titles of the notes (for the board) ----
  let titles = null
  fetch("/static/contentIndex.json")
    .then((r) => r.json())
    .then((idx) => {
      titles = new Map(Object.entries(idx).map(([s, v]) => [s, v.title || s]))
      renderBoard()
    })
    .catch(() => {})
  const pageTitle = (s) => (s === "index" ? "~/" : titles?.get(s) || s.split("/").pop())
  const pageHref = (s) => "/" + (s === "index" ? "" : s.replace(/(^|\/)index$/, "$1"))

  // ---- connection ----
  function connect() {
    if (state === "invisible") return
    clearTimeout(retryTimer)
    let sock
    try {
      sock = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/__presence")
    } catch {
      return lost()
    }
    ws = sock
    sock.onopen = () => {
      retry = 1000
      sock.send(JSON.stringify({ t: "hi", page: slug(), away: document.hidden }))
    }
    sock.onmessage = (e) => {
      let m
      try {
        m = JSON.parse(e.data)
      } catch {
        return
      }
      onMessage(m)
    }
    sock.onclose = () => ws === sock && lost()
    sock.onerror = () => {}
  }
  function lost() {
    ws = null
    me = null
    here.clear()
    clearCursors()
    if (state === "invisible") return renderBoard()
    state = "lost"
    renderBoard()
    retryTimer = setTimeout(connect, retry)
    retry = Math.min(retry * 2, 60000)
  }
  const send = (m) => ws?.readyState === 1 && me && ws.send(JSON.stringify(m))

  function onMessage(m) {
    if (m.t === "state") {
      me = m.me
      here.clear()
      for (const u of m.here) here.set(u.id, u)
      gone = m.gone || []
      state = "live"
    } else if (m.t === "join" || m.t === "upd") {
      here.set(m.u.id, m.u)
      if (m.u.page !== slug()) dropCursor(m.u.id)
    } else if (m.t === "leave") {
      here.delete(m.id)
      dropCursor(m.id)
      gone = [m.g, ...gone].slice(0, 8)
    } else if (m.t === "c") {
      const u = here.get(m.id)
      if (u && u.page === slug()) moveCursor(u, m.x, m.y)
      return
    } else if (m.t === "cx") {
      dropCursor(m.id)
      return
    }
    renderBoard()
    publishReaders()
  }

  // readers per page, for the index constellation (§4 lights those notes)
  function publishReaders() {
    const r = new Map()
    for (const u of here.values()) if (!u.away && u.page !== "index") r.set(u.page, u.hue)
    window.__zkReaders = r
    document.dispatchEvent(new CustomEvent("zk-readers"))
  }

  // ---- my cursor ----
  // positions are relative to the focused note's column (same width as the page)
  const col = () => window.__zkFocusEl?.() || document.querySelector(".center") || document.body
  let last = null
  let sendTimer = 0
  let lastSent = 0
  function queueSend() {
    if (sendTimer || !last) return
    const wait = Math.max(0, SEND_MS - (performance.now() - lastSent))
    sendTimer = setTimeout(() => {
      sendTimer = 0
      lastSent = performance.now()
      if (!last || ![...here.values()].some((u) => u.id !== me?.id && u.page === slug())) return // alone here
      const r = col().getBoundingClientRect()
      if (!r.width) return
      // with columns, only while the mouse is over the focused one
      if (document.documentElement.classList.contains("zk-stacked") && (last.x < r.left - 40 || last.x > r.right + 40)) return send({ t: "cx" })
      send({ t: "c", x: (last.x - r.left) / r.width, y: (last.y - r.top) / r.width })
    }, wait)
  }
  if (FINE) {
    addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return
        last = { x: e.clientX, y: e.clientY }
        queueSend()
        if (cursors.size) kick() // names show as you get near
      },
      { passive: true },
    )
    // scrolling moves the page under a still mouse
    // capture: also the columns' own scroll (scroll events don't bubble)
    addEventListener("scroll", queueSend, { passive: true, capture: true })
    document.addEventListener("pointerleave", () => ((last = null), send({ t: "cx" })))
    addEventListener("blur", () => ((last = null), send({ t: "cx" })))
  }

  // ---- others' cursors ----
  const layer = document.createElement("div")
  layer.className = "zk-cursors"
  layer.setAttribute("aria-hidden", "true")
  // outside <body>: SPA navigation morphs <body> and would remove it
  document.documentElement.appendChild(layer)
  const cursors = new Map() // id -> {el, x, y, tx, ty, seen}
  function moveCursor(u, x, y) {
    let c = cursors.get(u.id)
    if (!c) {
      const el = document.createElement("div")
      el.className = "zk-cursor"
      el.setAttribute("style", colorVars(u.hue))
      el.innerHTML = `<i></i><span>${esc(u.name)}</span>`
      layer.appendChild(el)
      c = { el, x, y, tx: x, ty: y }
      cursors.set(u.id, c)
    }
    c.tx = x
    c.ty = y
    c.seen = performance.now()
    c.el.classList.remove("is-idle")
    if (REDUCED) (c.x = x), (c.y = y)
    kick()
  }
  function dropCursor(id) {
    const c = cursors.get(id)
    if (!c) return
    c.el.remove()
    cursors.delete(id)
  }
  function clearCursors() {
    for (const id of [...cursors.keys()]) dropCursor(id)
  }
  let raf = 0
  let prev = 0
  const kick = () => {
    if (!raf) (prev = performance.now()), (raf = requestAnimationFrame(frame))
  }
  function frame(now) {
    raf = 0
    const dt = Math.min(0.1, (now - prev) / 1000)
    prev = now
    const k = 1 - Math.exp(-dt / EASE_S)
    const r = col().getBoundingClientRect()
    const ox = r.left + scrollX, oy = r.top + scrollY, w = r.width || 1
    let moving = false
    for (const c of cursors.values()) {
      c.x += (c.tx - c.x) * k
      c.y += (c.ty - c.y) * k
      if (Math.abs(c.tx - c.x) * w > 0.3 || Math.abs(c.ty - c.y) * w > 0.3) moving = true
      else (c.x = c.tx), (c.y = c.ty)
      const px = ox + c.x * w, py = oy + c.y * w
      c.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`
      c.el.classList.toggle("show-name", !!last && Math.hypot(px - scrollX - last.x, py - scrollY - last.y) < NEAR)
      if (now - c.seen > IDLE_MS) c.el.classList.add("is-idle")
    }
    if (moving) raf = requestAnimationFrame(frame)
  }
  // keep cursors glued to the note when the layout moves
  addEventListener("resize", kick)
  addEventListener("scroll", kick, { passive: true, capture: true })
  setInterval(() => cursors.size && kick(), 4000) // idle fading

  // ---- the board (index only) ----
  // Airport departure board (like jzhao.xyz's): uppercase, dotted leaders,
  // square bullets, square corners. Fixed in the top-right corner; when the
  // window is too narrow for it beside the text (< 1500px) it starts
  // minimised to its header bar (like aarnphm.xyz), and a click unfolds it
  // over the page. The visitor's own choice (open/minimised) is remembered.
  const MIN_KEY = "zk-board-min"
  const SHOW_GONE = 3
  const roomy = () => innerWidth >= 1500
  const minPref = () => {
    try {
      return localStorage.getItem(MIN_KEY) // "1" | "0" | null
    } catch {
      return null
    }
  }
  const isMin = () => (minPref() === null ? !roomy() : minPref() === "1")
  let clock = 0
  const now = () => new Date().toLocaleTimeString("es-MX", { hour12: false })
  function renderBoard() {
    const host = document.querySelector('body[data-slug="index"] article')
    clearInterval(clock)
    if (!host) return
    let b = host.querySelector(".zk-board")
    if (!b) {
      b = document.createElement("section")
      b.className = "zk-board"
      b.setAttribute("aria-label", "Quién está en el sitio")
      host.appendChild(b)
    }
    const min = isMin()
    b.classList.toggle("is-min", min)
    const others = me ? [...here.values()].filter((u) => u.id !== me.id).sort((a, b) => b.at - a.at) : []
    const count = state === "live" ? others.length + 1 : 0
    const row = (u, isMe) => {
      const page = u.away ? "ausente" : pageTitle(u.page)
      const where = u.away ? `<span class="zb-val">${esc(page)}</span>` : `<a class="zb-val" href="${pageHref(u.page)}" title="${esc(page)} · llegó ${hhmm(u.at)}">${esc(page)}</a>`
      return `<li class="${isMe ? "is-me" : ""}" style="${colorVars(u.hue)}"><span class="zb-name">${isMe ? "tú" : esc(u.name)}</span><span class="zb-dots"></span>${where}</li>`
    }
    let body = ""
    if (state === "invisible") body = `<p class="zb-msg">modo invisible</p>`
    else if (state !== "live") body = `<p class="zb-msg">${state === "lost" ? "sin conexión…" : "conectando…"}</p>`
    else {
      const mine = here.get(me.id) || me
      const shown = gone.slice(0, SHOW_GONE)
      body =
        `<div class="zb-sec">llegadas<span class="zb-dots"></span></div><ul>${row(mine, true)}${others.map((u) => row(u)).join("")}</ul>` +
        `<div class="zb-sec">salidas<span class="zb-dots"></span></div>` +
        (shown.length
          ? `<ul class="zb-gone">${shown.map((g) => `<li style="${colorVars(g.hue)}"><span class="zb-name">${esc(g.name)}</span><span class="zb-dots"></span><span class="zb-val">sal ${hhmm(g.at)}</span></li>`).join("")}</ul>` +
            (gone.length > SHOW_GONE ? `<p class="zb-more">+${gone.length - SHOW_GONE} más</p>` : "")
          : `<p class="zb-msg">sin salidas</p>`)
    }
    const status = state === "live" ? `${count} en el sitio` : state === "invisible" ? "invisible" : state === "lost" ? "sin conexión" : "conectando"
    b.innerHTML =
      `<button class="zb-head" type="button" aria-expanded="${!min}" title="${min ? "desplegar" : "minimizar"}">` +
      `<span class="zb-site">zettelkasten</span>` +
      (min ? `<span class="zb-count" title="${esc(status)}">■ ${state === "live" ? count : "–"}</span>` : `<span class="zb-clock">${now()}</span>`) +
      `</button>` +
      `<div class="zb-body">${body}<div class="zb-foot"><span>■ ${esc(status)}</span><button class="zb-ghost" type="button">${state === "invisible" ? "aparecer" : "invisible"}</button></div></div>`
    if (!min) {
      const c = b.querySelector(".zb-clock")
      clock = setInterval(() => (c.textContent = now()), 1000)
    }
  }
  addEventListener("resize", () => minPref() === null && document.querySelector(".zk-board") && renderBoard())
  document.addEventListener("click", (e) => {
    if (!(e.target instanceof Element)) return
    if (e.target.closest(".zk-board .zb-head")) {
      try {
        localStorage.setItem(MIN_KEY, isMin() ? "0" : "1")
      } catch {}
      return renderBoard()
    }
    if (!e.target.closest(".zb-ghost")) return
    if (state === "invisible") {
      ls.set(false)
      state = "connecting"
      renderBoard()
      connect()
    } else {
      ls.set(true)
      state = "invisible"
      const s = ws
      ws = null
      try {
        s?.close()
      } catch {}
      lost()
    }
  })

  // ---- columns: the focused note changed (§13) ----
  document.addEventListener("zk-focus", () => {
    clearCursors()
    if (!me) return
    here.set(me.id, { ...(here.get(me.id) || me), page: slug() })
    send({ t: "page", page: slug() })
    publishReaders()
    renderBoard()
  })

  // ---- navigation / visibility ----
  let firstNav = true
  document.addEventListener("nav", () => {
    if (firstNav) {
      firstNav = false
      connect()
    } else {
      clearCursors()
      if (me) {
        here.set(me.id, { ...(here.get(me.id) || me), page: slug() })
        send({ t: "page", page: slug() })
        publishReaders()
      }
    }
    renderBoard()
  })
  document.addEventListener("visibilitychange", () => {
    if (!me) return
    here.set(me.id, { ...(here.get(me.id) || me), away: document.hidden })
    send({ t: "away", away: document.hidden })
    if (document.hidden) send({ t: "cx" })
  })
})()

// ---------------------------------------------------------------------------
// 12. Growth stages, MOC trails and the margin meta.
// notes-meta.json (scripts/sync-vault.py) gives each note its stage (seed,
// budding, evergreen: the frontmatter `status`), dates and length.
//  a) MOCs read as trails ("senderos", chosen in the notes lab): each section
//     heading is a numbered leg ("01 · Reales") with its stop count, the lists
//     become a path of stops with the note's stage as a text label
//     ("[semilla]"), sub-items branch off it, and each leg ends pointing to the
//     next one. It restyles the MOC's own rendered HTML, so the prose, maths
//     and credits stay.
//  b) The note's meta (stage, dates, reading time, tags) sits in the left
//     margin, like a book's marginalia; where the margin is too narrow (or in
//     a stacked column, §13) it becomes one line under the title.
// Exposed as window.__zkDecorate(root, slug) so stacked columns use it too.
// ---------------------------------------------------------------------------
;(() => {
  const STAGE = { seed: "semilla", budding: "brote", evergreen: "evergreen" }
  const MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
  const fdate = (d) => {
    if (!d) return ""
    const [y, m, dd] = d.split("-")
    return `${+dd} ${MES[+m - 1]} ${y}`
  }
  const ago = (d) => {
    if (!d) return ""
    const days = Math.floor((Date.now() - new Date(d + "T12:00:00")) / 864e5)
    if (days <= 0) return "hoy"
    if (days === 1) return "ayer"
    if (days < 30) return `hace ${days} días`
    if (days < 365) return `hace ${Math.round(days / 30)} ${Math.round(days / 30) === 1 ? "mes" : "meses"}`
    return `hace ${Math.round(days / 365)} ${Math.round(days / 365) === 1 ? "año" : "años"}`
  }
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])

  let dataP = null
  const data = () =>
    (dataP ??= Promise.all([
      fetch("/static/contentIndex.json").then((r) => r.json()),
      fetch("/notes-meta.json").then((r) => (r.ok ? r.json() : {})),
      fetch("/moc-tree.json").then((r) => (r.ok ? r.json() : [])),
    ]).then(([idx, meta, tree]) => {
      const bySlug = new Map()
      for (const [slug, v] of Object.entries(idx)) if (v.filePath && meta[v.filePath]) bySlug.set(slug, meta[v.filePath])
      const mocs = new Set(tree.map((m) => Object.entries(idx).find(([, v]) => v.filePath === m.path)?.[0]).filter(Boolean))
      return { idx, meta: bySlug, mocs }
    }))
  const label = (stage) => `<span class="zk-stage is-${stage}">[${STAGE[stage] || STAGE.seed}]</span>`

  // a) trails ---------------------------------------------------------------
  function trails(article, d) {
    const flow = article.querySelector(".markdown-preview-view") || article
    if (flow.classList.contains("zk-trails")) return
    flow.classList.add("zk-trails")
    // stage label before every note link that starts a list item
    for (const a of flow.querySelectorAll("li > a.internal[data-slug]:first-child")) {
      const m = d.meta.get(a.dataset.slug)
      if (m) a.insertAdjacentHTML("beforebegin", label(m.stage) + " ")
    }
    // legs: one per top-level heading (h2; h1 if the MOC uses those)
    const level = flow.querySelector(":scope > h2") ? "H2" : flow.querySelector(":scope > h1") ? "H1" : null
    if (!level) return
    const heads = [...flow.children].filter((e) => e.tagName === level)
    heads.forEach((h, i) => {
      h.classList.add("zk-leg")
      h.dataset.leg = String(i + 1).padStart(2, "0")
      // the elements of this leg, up to the next heading
      const part = []
      for (let e = h.nextElementSibling; e && e.tagName !== level; e = e.nextElementSibling) part.push(e)
      const stops = part.flatMap((e) => [...e.querySelectorAll("li > a.internal[data-slug]")])
      const ever = stops.filter((a) => d.meta.get(a.dataset.slug)?.stage === "evergreen").length
      h.insertAdjacentHTML("beforeend", `<span class="zk-leg-count">${stops.length} paradas · ${ever} evergreen</span>`)
      const next = heads[i + 1]
      const last = part.filter((e) => e.tagName !== "HR").pop() || h
      last.insertAdjacentHTML(
        "afterend",
        `<p class="zk-leg-next">${next ? `↓ siguiente tramo: ${esc(next.textContent.replace(/\d+ paradas.*$/, "").trim())}` : "fin del sendero"}</p>`,
      )
    })
  }

  // b) margin meta ------------------------------------------------------------
  function meta(root, slug, d, inline) {
    const header = root.querySelector(".page-header") || root
    const title = header.querySelector(".article-title")
    if (!title || header.querySelector(".zk-meta")) return
    const m = d.meta.get(slug)
    const tags = (d.idx[slug]?.tags || []).filter((t) => t !== "moc")
    const mins = m ? Math.max(1, Math.round(m.words / 180)) : 0
    const parts = [
      m ? label(m.stage) : "",
      m?.created ? `<span>creada ${fdate(m.created)}</span>` : "",
      m?.modified ? `<span>editada ${ago(m.modified)}</span>` : "",
      mins ? `<span>${mins} min de lectura</span>` : "",
      tags.length ? `<span class="zk-meta-tags">${tags.map((t) => `<a class="internal tag-link" href="/tags/${encodeURIComponent(t)}">${esc(t)}</a>`).join(" ")}</span>` : "",
    ].filter(Boolean)
    if (!parts.length) return
    const el = document.createElement("div")
    el.className = "zk-meta" + (inline ? " is-inline" : "")
    el.innerHTML = parts.join(inline ? '<span class="zk-sep"> · </span>' : "")
    if (inline) title.after(el)
    else title.before(el)
    header.classList.add("has-zk-meta")
  }
  // the margin version needs room left of the note
  const marginFits = (root) => {
    const c = (root.querySelector(".page-header") || root).getBoundingClientRect()
    return c.left > 12 * parseFloat(getComputedStyle(document.documentElement).fontSize) + 40
  }

  // c) a note whose `# H1` has math keeps it in the body (sync-vault can't
  // turn it into a plain `title:`), so the page showed the file name and then
  // the H1. The H1 takes the place of the file-name title; the meta (§12b)
  // still hangs from .article-title. data-plain keeps the plain name (spines).
  function h1AsTitle(root) {
    const title = (root.querySelector(".page-header") || root).querySelector(".article-title")
    const art = root.querySelector("article")
    const h1 = art?.querySelector(":scope > .markdown-preview-view > h1:first-child, :scope > h1:first-child")
    // only a lone H1 (MOCs may use several as legs, §12a)
    if (!title || !h1 || title.dataset.plain || h1.parentElement.querySelector(":scope > h1 ~ h1")) return
    title.dataset.plain = title.textContent
    h1.querySelectorAll("a[role=anchor]").forEach((a) => a.remove())
    title.replaceChildren(...h1.childNodes)
    if (h1.id) title.id = h1.id
    h1.remove()
  }

  async function decorate(root, slug, opts = {}) {
    if (slug !== "index") h1AsTitle(root)
    const d = await data()
    if (d.mocs.has(slug)) {
      const art = root.querySelector("article")
      if (art) trails(art, d)
    }
    const stacked = document.documentElement.classList.contains("zk-stacked")
    if (slug !== "index") meta(root, slug, d, opts.inline || stacked || !marginFits(root))
  }
  window.__zkDecorate = decorate
  window.__zkData = data

  document.addEventListener("nav", () => {
    const slug = document.body?.dataset.slug
    if (!slug) return
    const root = document.querySelector(".center")
    if (root) decorate(root, slug)
  })
  // margin ↔ inline when the window changes size
  let t = 0
  addEventListener("resize", () => {
    clearTimeout(t)
    t = setTimeout(() => {
      const root = document.querySelector(".center")
      const el = root?.querySelector(".page-header .zk-meta")
      if (!el || document.documentElement.classList.contains("zk-stacked")) return
      const want = !marginFits(root)
      if (want !== el.classList.contains("is-inline")) {
        el.remove()
        decorate(root, document.body.dataset.slug)
      }
    }, 150)
  })
})()

// ---------------------------------------------------------------------------
// 13. Stacked columns (Andy Matuschak's notes; chosen in the notes lab).
// On monitors (html.zk-panels, window ≥ 1100px, mouse), a link inside a note
// opens the target as a new column to the right, instead of replacing the
// page; the earlier columns stay as narrow spines with their vertical title
// (click one to go back to it). A link in an earlier column drops the columns
// after it. Every column keeps the note's full width (--zk-note) and scrolls
// on its own. The stack is in the URL (?stack=slug,slug…), so it can be
// shared and Back works (Quartz re-renders the page, and the stack is rebuilt
// from the URL). Ctrl/Cmd/Shift-click and links in the panels navigate as
// usual, and so do the links of the hub pages, index and ./content (they
// open notes as whole pages; the stacking starts from there). A link to a note already open in an earlier
// column goes back to it, closing the columns after it. Links to a hub
// and the path at the top (~/Maths/…) navigate as usual (closing all columns). Each column gets the
// same decoration as a page (§12: trails, meta in one line) and its "Más
// enlaces" at the end.
// ---------------------------------------------------------------------------
;(() => {
  const d = document.documentElement
  const SPINE = 38 // px
  // "hub" pages: their links open notes as whole pages (no columns), and they
  // never open as a column themselves (going to one closes all columns)
  const HUBS = new Set(["index", "content"])
  // phones and tablets never stack (links open the note, as always), also
  // when they claim to be a desktop: iPad's "desktop site" says Macintosh but
  // has touch points; Android tablets may report a fine pointer
  const ua = navigator.userAgent
  const TOUCH_DEVICE =
    /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle/i.test(ua) ||
    (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ||
    !matchMedia("(any-hover: hover)").matches
  const can = () =>
    !TOUCH_DEVICE &&
    d.classList.contains("zk-panels") &&
    innerWidth >= 1100 &&
    matchMedia("(hover: hover) and (pointer: fine)").matches
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c])
  const baseSlug = () => document.body?.dataset.slug || ""
  const slugOf = (url) => {
    let p = decodeURIComponent(url.pathname).replace(/^\//, "").replace(/\.html$/, "")
    if (p === "" || p === "/") return "index"
    if (p.endsWith("/")) p += "index"
    return p
  }
  const pageUrl = (slug) => "/" + (slug === "index" ? "" : slug.replace(/(^|\/)index$/, "$1"))
  const cache = new Map()
  let stack = [] // slugs after the base page
  // the note being read = the last column (live presence, §11, follows it)
  window.__zkFocus = () => (root?.isConnected && stack.length ? stack[stack.length - 1] : null)
  window.__zkFocusEl = () =>
    root?.isConnected && stack.length ? root.querySelector(`.zk-col[data-i="${stack.length}"] .zk-colbody`) : null
  let lastFocus = null
  const announce = () => {
    const f = window.__zkFocus() || baseSlug()
    if (f === lastFocus) return
    lastFocus = f
    document.dispatchEvent(new CustomEvent("zk-focus"))
  }
  let root = null // .zk-stack

  // ---- fetching a note as a column ----
  async function fetchNote(slug) {
    if (cache.has(slug)) return cache.get(slug)
    const url = new URL(pageUrl(slug), location.origin)
    const res = await fetch(url)
    if (!res.ok) throw new Error(res.status)
    const doc = new DOMParser().parseFromString(await res.text(), "text/html")
    // relative links and media -> absolute (they were relative to that page)
    for (const el of doc.querySelectorAll(".center a[href], .sidebar.right .backlinks a[href]")) {
      const h = el.getAttribute("href")
      if (h && !h.startsWith("#") && !/^[a-z]+:/i.test(h)) el.setAttribute("href", new URL(h, url).pathname + new URL(h, url).hash)
    }
    for (const el of doc.querySelectorAll(".center [src]")) {
      const h = el.getAttribute("src")
      if (h && !/^[a-z]+:/i.test(h)) el.setAttribute("src", new URL(h, url).href)
    }
    const out = {
      title: doc.querySelector(".article-title")?.textContent || slug,
      header: doc.querySelector(".center .page-header")?.outerHTML || "",
      article: doc.querySelector(".center article")?.outerHTML || "<article><p>(sin contenido)</p></article>",
      back: doc.querySelector(".sidebar.right .backlinks")?.querySelector("li a") ? doc.querySelector(".sidebar.right .backlinks").outerHTML : "",
    }
    cache.set(slug, out)
    return out
  }

  // ---- columns ----
  const spine = (title, i) =>
    `<button class="zk-spine" type="button" data-col="${i}" title="${esc(title)}"><span>${esc(title)}</span></button>`
  function ensureRoot() {
    if (root?.isConnected) return root
    const center = document.querySelector(".center")
    if (!center) return null
    root = document.createElement("div")
    root.className = "zk-stack"
    const col0 = document.createElement("section")
    col0.className = "zk-col"
    col0.dataset.i = "0"
    col0.style.setProperty("--i", 0)
    const t0 = document.querySelector(".article-title")
    col0.innerHTML = spine(t0?.dataset.plain || t0?.textContent || "", 0)
    const body = document.createElement("div")
    body.className = "zk-colbody"
    col0.appendChild(body)
    center.replaceWith(root)
    body.appendChild(center)
    root.appendChild(col0)
    d.classList.add("zk-stacked")
    // the base page's meta goes to one line (no margin in a column)
    center.querySelector(".page-header .zk-meta")?.remove()
    window.__zkDecorate?.(center, baseSlug(), { inline: true })
    return root
  }
  function unstack() {
    if (!root) return
    const center = root.querySelector('.zk-col[data-i="0"] .center')
    if (center) root.replaceWith(center)
    else root.remove()
    root = null
    stack = []
    d.classList.remove("zk-stacked")
    if (center) {
      center.querySelector(".page-header .zk-meta")?.remove()
      window.__zkDecorate?.(center, baseSlug())
    }
  }
  // opening/closing animations: CSS keyframes on transform + opacity only
  // (composited, no layout, no JS per frame); none with reduced motion
  const ANIMATE = !matchMedia("(prefers-reduced-motion: reduce)").matches
  async function addColumn(slug, i, animate = true) {
    const col = document.createElement("section")
    col.className = "zk-col" + (animate && ANIMATE ? " is-entering" : "")
    if (animate && ANIMATE) col.addEventListener("animationend", () => col.classList.remove("is-entering"), { once: true })
    col.dataset.i = String(i)
    col.style.setProperty("--i", i)
    col.innerHTML = `${spine("…", i)}<div class="zk-colbody"><p class="zk-col-loading">cargando…</p></div><button class="zk-col-close" type="button" data-close="${i}" aria-label="Cerrar columna">×</button>`
    root.appendChild(col)
    try {
      const n = await fetchNote(slug)
      col.querySelector(".zk-spine").outerHTML = spine(n.title, i)
      const body = col.querySelector(".zk-colbody")
      body.innerHTML = n.header + n.article + (n.back ? n.back.replace('class="backlinks"', 'class="zk-backlinks"') : "")
      const bh = body.querySelector(".zk-backlinks > h3")
      if (bh) bh.textContent = "Más Enlaces:"
      await window.__zkDecorate?.(body, slug, { inline: true })
    } catch {
      col.querySelector(".zk-colbody").innerHTML = `<p class="zk-col-loading">no se pudo abrir esta nota.</p>`
    }
    return col
  }
  function scrollToCol(i, smooth = true) {
    const col = root?.querySelector(`.zk-col[data-i="${i}"]`)
    if (!col) return
    root.scrollTo({ left: Math.max(0, col.offsetLeft - i * SPINE), behavior: smooth ? "smooth" : "auto" })
  }
  function writeUrl(push) {
    const u = new URL(location.href)
    u.searchParams.delete("stack")
    // readable: ?stack=maths/calculus/cotas,maths/calculus/supremo-e-infimo
    if (stack.length) u.search = (u.search ? u.search + "&" : "?") + "stack=" + stack.map((s) => encodeURI(s).replace(/[&,#?]/g, encodeURIComponent)).join(",")
    history[push ? "pushState" : "replaceState"](history.state, "", u)
  }

  // open `slug` after column `from` (0 = the base page)
  async function open(slug, from, hash) {
    // a note already open in an earlier column (e.g. back to the MOC): go back
    // to it, closing the columns after it, instead of opening it again
    const back = [baseSlug(), ...stack].slice(0, from).lastIndexOf(slug)
    if (back >= 0) {
      closeFrom(back + 1)
      scrollToCol(back)
      return
    }
    if (!ensureRoot()) return
    if (stack[from] === slug) {
      // already the next column: just show it
      return scrollToCol(from + 1)
    }
    stack = stack.slice(0, from)
    root.querySelectorAll(".zk-col").forEach((c) => +c.dataset.i > from && c.remove())
    stack.push(slug)
    writeUrl(true)
    announce()
    const col = await addColumn(slug, from + 1)
    scrollToCol(from + 1)
    if (hash) col.querySelector(".zk-colbody").querySelector(decodeURIComponent(hash))?.scrollIntoView({ block: "start" })
  }
  function closeFrom(i) {
    const leaving = [...(root?.querySelectorAll(".zk-col") || [])].filter((c) => +c.dataset.i >= i && !c.classList.contains("is-leaving"))
    stack = stack.slice(0, i - 1)
    writeUrl(true)
    announce()
    const finish = () => {
      leaving.forEach((c) => c.remove())
      if (!stack.length) unstack()
    }
    if (stack.length) scrollToCol(stack.length) // slides back while they leave
    if (!ANIMATE || !leaving.length) return finish()
    leaving.forEach((c) => c.classList.add("is-leaving"))
    let done = false
    const once = () => !done && ((done = true), finish())
    leaving[0].addEventListener("animationend", once, { once: true })
    setTimeout(once, 320) // in case animationend never fires
  }

  // ---- clicks ----
  document.addEventListener(
    "click",
    (e) => {
      if (!(e.target instanceof Element)) return
      const sp = e.target.closest(".zk-spine")
      if (sp) return scrollToCol(+sp.dataset.col)
      const x = e.target.closest(".zk-col-close")
      if (x) return closeFrom(+x.dataset.close)
      // fold/unfold callouts in fetched columns (Quartz only wires the page's)
      const ct = e.target.closest('.zk-col:not([data-i="0"]) .callout.is-collapsible > .callout-title')
      if (ct) {
        ct.parentElement.classList.toggle("is-collapsed")
        return
      }
      if (!can() || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      const a = e.target.closest("a[href]")
      // the path at the top (~/Maths/…) is site navigation: it navigates as usual
      if (!a || !a.closest(".center article, .zk-colbody, .zk-backlinks") || a.closest(".zk-bar, .sidebar, .breadcrumb-container")) return
      if (a.classList.contains("tag-link") || a.getAttribute("role") === "anchor" || a.target === "_blank") return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || /\.[a-z0-9]{2,5}$/i.test(url.pathname) || url.pathname.startsWith("/tags/")) return
      const slug = slugOf(url)
      // hub pages are never a column: going there closes everything
      if (HUBS.has(slug)) return
      const col = a.closest(".zk-col")
      const from = col ? +col.dataset.i : 0
      // hubs open notes as whole pages; columns start from there
      if (from === 0 && HUBS.has(baseSlug())) return
      const here = from === 0 ? baseSlug() : stack[from - 1]
      if (slug === here) return // a link to a heading of the same note
      e.preventDefault()
      e.stopPropagation()
      open(slug, from, url.hash)
    },
    true, // capture: before Quartz's SPA router
  )

  // ---- rebuilding from the URL (load, Back/Forward, shared links) ----
  document.addEventListener("nav", async () => {
    root = null
    stack = []
    lastFocus = baseSlug()
    d.classList.remove("zk-stacked")
    const want = (new URL(location.href).searchParams.get("stack") || "").split(",").filter(Boolean)
    if (!want.length) return
    if (!can()) {
      // a shared stack link on a phone: open the note that was being read
      if (TOUCH_DEVICE) location.replace(pageUrl(want[want.length - 1]) + location.hash)
      return
    }
    if (!ensureRoot()) return
    stack = want
    for (let i = 0; i < want.length; i++) await addColumn(want[i], i + 1, false)
    scrollToCol(want.length, false)
    announce()
  })
  // a window too narrow for columns: back to the plain page (keeps the base)
  addEventListener("resize", () => {
    if (root && !can()) {
      unstack()
      writeUrl(false)
      announce()
    }
  })
})()
