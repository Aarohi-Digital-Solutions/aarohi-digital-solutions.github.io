// Swimming fish, same motion as the app: ribbon from the splash screen,
// reef cod from the header (tail sways most, head stays almost still).
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const thick = u => u < .06 ? u / .06 * 9 : u < .75 ? 9 - (u - .06) * 4 : Math.max(.4, 6.2 * (1 - (u - .75) / .25));

  // Drawn in a 560 x 110 box, then scaled to the canvas.
  function ribbon(c, W, H, t) {
    const s = W / 560, h = 340, len = 520, n = 60, k = h / 210, yc = H / s / 2, x0 = 20, P = [];
    c.scale(s, s);
    for (let i = 0; i <= n; i++) {
      const u = i / n, a = 6 * (.4 + .6 * (1 - u));
      P.push([x0 + len - u * len, yc + Math.sin(u * 9 - t * 6) * a * (h / 90) * (.35 + u * .65), thick(u) * k]);
    }
    const body = new Path2D();
    P.forEach(([x, y, w], i) => i ? body.lineTo(x, y - w) : body.moveTo(x, y - w));
    for (let i = n; i >= 0; i--) body.lineTo(P[i][0], P[i][1] + P[i][2]);
    body.closePath();
    const g = c.createLinearGradient(0, yc - 28 * k, 0, yc + 28 * k);
    g.addColorStop(0, "#fff"); g.addColorStop(.5, "#cfe2ea"); g.addColorStop(1, "#8fb3c2");
    c.fillStyle = g; c.fill(body);
    c.beginPath();
    for (let i = 4; i < 48; i++) c.lineTo(P[i][0], P[i][1] - P[i][2] - 1.5);
    c.strokeStyle = "#ffd166e6"; c.lineWidth = 2; c.stroke();
    const dot = (r, f) => { c.beginPath(); c.arc(P[3][0], P[3][1] - 2, r, 0, 7); c.fillStyle = f; c.fill(); };
    dot(8.4, "#052a38"); dot(3.5, "#ffd166");
    const sh = (t * 90) % (len * 1.6) - len * .3, q = P[Math.max(0, Math.min(n, Math.round((1 - sh / len) * n)))];
    c.save(); c.clip(body); c.beginPath(); c.ellipse(q[0], q[1] - 2, 14, 2.2, 0, 0, 7); c.fillStyle = "#ffffff80"; c.fill(); c.restore();
  }

  // Ribbon fish of the app's fish tabs (_RibbonPainter in fish_art.dart).
  function tab(c, W, H, s) {
    const h = H * .8, n = 70, len = W * .9, x1 = W * .95, mid = H / 2, th = Math.min(h * .17, W * .042), a = Math.min(h * .16, th * 1.5);
    const U = Array.from({ length: n + 1 }, (_, i) => i / n), P = U.map(u => [x1 - u * len, mid + Math.sin(u * 9.5 - s * 4.2) * a * (.18 + u * 1.05)]);
    const half = u => u < .11 ? th * (.1 + .9 * Math.sin(u / .11 * 1.571)) : u < .34 ? th : th * Math.max(.02, Math.max(0, 1 - (u - .34) / .66) ** .9);
    const fin = u => u < .13 || u > .86 ? half(u) : half(u) + th * .42 * Math.sin(Math.min(1, (u - .13) / .12) * 1.571) * (1 - Math.max(0, (u - .5) / .36));
    const band = (top, bot) => { const p = new Path2D(); P.forEach(([x, y], i) => p.lineTo(x, y + top(U[i]))); for (let i = n; i >= 0; i--) p.lineTo(P[i][0], P[i][1] + bot(U[i])); p.closePath(); return p; };
    const line = (x, y, X, Y, col, w) => { c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
    c.fillStyle = "#d6e2bed9"; c.fill(band(u => -fin(u), u => -half(u) * .7));
    for (let i = 9; i < 60; i++) line(P[i][0], P[i][1] - half(U[i]), P[i][0] + h * .02, P[i][1] - fin(U[i]), "#5a78788c", Math.max(.4, h * .006));
    const g = c.createLinearGradient(0, mid - th * 1.5, 0, mid + th * 1.5), body = band(u => -half(u), half), e = Math.max(.5, h * .008);
    [[0, "#6f8f9e"], [.28, "#dfeaf0"], [.5, "#fff"], [.72, "#c3d3dc"], [1, "#7f98a5"]].forEach(q => g.addColorStop(...q));
    c.fillStyle = g; c.fill(body); c.strokeStyle = "#58747f"; c.lineWidth = e; c.stroke(body);
    line(P[0][0], P[0][1], P[4][0] + th * .1, P[4][1] + th * .32, "#2c4650", e);
    [[.3, "#ffd166"], [.17, "#0b1a20"]].forEach(([r, f]) => { c.beginPath(); c.arc(P[4][0] - th * .05, P[4][1] - th * .28, th * r, 0, 7); c.fillStyle = f; c.fill(); });
  }

  function cod(c, W, H, t, im) {
    if (!im) return;
    const iw = im.width, ih = im.height, w = Math.min(W * .9, H * .8 * iw / ih), h = w * ih / iw;
    const x0 = (W - w) / 2, y0 = (H - h) / 2 + Math.sin(t * 1.7) * H * .024, n = 60;
    const X = u => x0 + w * (u + .07 * (1 - u) ** 2 * (1 + Math.sin(t * 5)) / 2);
    for (let i = 0; i < n; i++) {
      const u = i / n, x = X(u), dy = h * (.012 + .05 * (1 - u) ** 2) * Math.sin(u * 5 + t * 5);
      c.drawImage(im, iw * u, 0, iw / n, ih, x, y0 + dy, X(u + 1 / n) - x + .6, h);
    }
  }

  function small(im, w) {
    let s = im;
    while (s.width > w * 2) { const o = document.createElement("canvas"); o.width = s.width >> 1; o.height = s.height >> 1; o.getContext("2d").drawImage(s, 0, 0, o.width, o.height); s = o; }
    return s;
  }

  const all = [...document.querySelectorAll("canvas[data-fish]")].map((el, i) => {
    const f = { el, c: el.getContext("2d"), kind: el.dataset.fish, on: true, phase: i * 1.3 };
    if (f.kind === "red" || f.kind === "spotted") { f.im = new Image(); f.im.onload = () => draw(f, 3); f.im.src = `img/${f.kind}.webp`; }
    return f;
  });
  function draw(f, t) {
    const d = Math.min(3, Math.max(2, devicePixelRatio || 1)), W = Math.round(f.el.clientWidth * d), H = Math.round(f.el.clientHeight * d);
    if (!W || !H) return;
    if (f.el.width !== W || f.el.height !== H) { f.el.width = W; f.el.height = H; f.s = null; }
    if (f.im && f.im.complete && f.im.naturalWidth && !f.s) f.s = small(f.im, W * .8);
    f.c.setTransform(1, 0, 0, 1, 0, 0); f.c.clearRect(0, 0, W, H);
    f.kind === "ribbon" ? ribbon(f.c, W, H, t + f.phase) : f.kind === "tab" ? tab(f.c, W, H, t + f.phase) : cod(f.c, W, H, t + f.phase, f.s);
  }
  if (still) { const go = () => all.forEach(f => draw(f, 3)); go(); addEventListener("resize", go); return; }
  // Only fish near the screen are drawn.
  const io = new IntersectionObserver(es => es.forEach(e => { all.find(f => f.el === e.target).on = e.isIntersecting; }), { rootMargin: "80px" });
  all.forEach(f => io.observe(f.el));
  requestAnimationFrame(function loop(ms) { all.forEach(f => f.on && draw(f, 3 + ms / 1000)); requestAnimationFrame(loop); });
})();
