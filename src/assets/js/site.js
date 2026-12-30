// Site script: live sketches on every media tile, work filters, click-to-play demos and looping clips.
{
// ---------- live sketches ----------
// Each sketch is drawn like an event camera's view: a dark tile, white and grey dots, one orange accent.
const C = { bg: "#121212", on: "#f1f1f1", dim: "#6b6b6b", faint: "#262626", acc: "#ff5a1f" };
const rand = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hash = (a, b) => { let n = (a * 374761393 + b * 668265263) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const dot = (x, px, py, r) => { x.beginPath(); x.arc(px, py, r, 0, 6.2832); x.fill(); };
const clear = (x, W, H) => { x.globalAlpha = 1; x.fillStyle = C.bg; x.fillRect(0, 0, W, H); };
const V = {};

// One or more objects shedding change-events at their edges, tracked by boxes; the first box is orange.
// With `it` (an interactive tile), the first object follows the visitor's pointer while it moves over the tile.
const eventScene = (s, x, W, H, t, objs, seed, it) => {
  s.r ??= rand(seed); s.ev ??= []; s.b ??= [];
  const rad = Math.max(10, Math.min(W, H) * (objs.length > 1 ? 0.06 : 0.085));
  objs.forEach((o, j) => {
    const pos = (u) => ({ x: W * (0.5 + o[0] * Math.sin(u * o[1] + o[4])), y: H * (0.5 + o[2] * Math.sin(u * o[3] + o[4] * 1.3)) });
    let p = pos(t), q = pos(t - 0.05);
    if (j === 0 && it) {
      const live = it.ptr && performance.now() - it.ptr.at < 2500;
      const goal = live ? it.ptr : p;
      s.op ??= { x: p.x, y: p.y };
      const before = { x: s.op.x, y: s.op.y }, k = live ? 0.35 : 0.05;
      s.op.x += (goal.x - s.op.x) * k; s.op.y += (goal.y - s.op.y) * k;
      p = { x: s.op.x, y: s.op.y }; q = { x: p.x - (p.x - before.x) * 1.5, y: p.y - (p.y - before.y) * 1.5 };
    }
    const vx = p.x - q.x, vy = p.y - q.y, v = Math.hypot(vx, vy) || 1;
    const n = Math.round(6 + v * 1.4);
    for (let i = 0; i < n; i++) {
      const a = s.r() * 6.2832, ex = Math.cos(a), ey = Math.sin(a), d = (ex * vx + ey * vy) / v;
      if (Math.abs(d) < 0.2 && s.r() < 0.75) continue;
      const rr = rad * (0.82 + s.r() * 0.3);
      s.ev.push([p.x + ex * rr, p.y + ey * rr, d > 0, t, j]);
    }
  });
  const noise = Math.max(2, Math.round((W * H) / 60000));
  for (let i = 0; i < noise; i++) s.ev.push([s.r() * W, s.r() * H, s.r() < 0.5, t, -1]);
  s.ev = s.ev.filter((e) => t - e[3] < 0.55);
  clear(x, W, H);
  const sum = objs.map(() => [0, 0, 0]);
  for (const e of s.ev) {
    x.globalAlpha = 1 - (t - e[3]) / 0.55;
    x.fillStyle = e[2] ? C.on : C.dim;
    x.fillRect(e[0] - 1.3, e[1] - 1.3, 2.6, 2.6);
    if (e[4] >= 0 && t - e[3] < 0.12) { const m = sum[e[4]]; m[0] += e[0]; m[1] += e[1]; m[2]++; }
  }
  x.globalAlpha = 1;
  sum.forEach((m, j) => {
    if (!m[2]) return;
    const c = { x: m[0] / m[2], y: m[1] / m[2] };
    s.b[j] ??= c; s.b[j].x += (c.x - s.b[j].x) * 0.3; s.b[j].y += (c.y - s.b[j].y) * 0.3;
    const z = rad * 2.7;
    x.strokeStyle = j === 0 ? C.acc : C.dim; x.lineWidth = j === 0 ? 2 : 1;
    x.strokeRect(s.b[j].x - z / 2, s.b[j].y - z / 2, z, z);
  });
};
V.tracker = (s, x, W, H, t, it) => eventScene(s, x, W, H, t, [[0.36, 0.41, 0.27, 0.67, 1.1]], 11, it);
V.clusters = (s, x, W, H, t) => eventScene(s, x, W, H, t, [[0.33, 0.5, 0.28, 0.8, 0], [0.38, 0.33, 0.3, 0.45, 2.1], [0.3, 0.62, 0.22, 0.37, 4.2]], 5);

// Imago: a swinging arm leaves a motion trail; the trail becomes one image for the CNN.
V.motion = (s, x, W, H, t) => {
  s.tr ??= [];
  clear(x, W, H);
  const u = Math.min(W, H) / 9.5, cx = W * 0.5, cy = H * 0.5;
  const sw = Math.sin(t * 2.4), ang = -0.35 + sw * 1.25;
  const neck = [cx, cy - 2.3 * u], hip = [cx, cy + 0.5 * u], head = [cx, cy - 3.0 * u];
  const sh = [cx + 0.55 * u, cy - 2.1 * u], el = [sh[0] + Math.cos(ang) * 1.3 * u, sh[1] + Math.sin(ang) * 1.3 * u + 0.5 * u];
  const a2 = ang + 0.35 + sw * 0.25, wr = [el[0] + Math.cos(a2) * 1.2 * u, el[1] + Math.sin(a2) * 1.2 * u];
  const ls = [cx - 0.55 * u, cy - 2.1 * u], le = [ls[0] - 0.55 * u, ls[1] + 1.1 * u], lw = [le[0] - 0.15 * u, le[1] + 1.0 * u];
  const kl = [cx - 0.45 * u, cy + 2.0 * u], fl = [cx - 0.75 * u, cy + 3.4 * u], kr = [cx + 0.45 * u, cy + 2.0 * u], fr = [cx + 0.75 * u, cy + 3.4 * u];
  s.tr.push([wr[0], wr[1], t, 0], [el[0], el[1], t, 1]);
  s.tr = s.tr.filter((p) => t - p[2] < 1.5);
  for (const p of s.tr) { x.globalAlpha = 1 - (t - p[2]) / 1.5; x.fillStyle = p[3] ? C.dim : C.acc; dot(x, p[0], p[1], p[3] ? 1.6 : 2.6); }
  x.globalAlpha = 1; x.strokeStyle = C.on; x.lineWidth = Math.max(1.5, u * 0.11); x.lineCap = "round"; x.lineJoin = "round";
  const line = (...pts) => { x.beginPath(); x.moveTo(...pts[0]); for (const p of pts.slice(1)) x.lineTo(...p); x.stroke(); };
  line(neck, hip); line(ls, sh); line(sh, el, wr); line(ls, le, lw); line(hip, kl, fl); line(hip, kr, fr);
  x.beginPath(); x.arc(head[0], head[1], 0.42 * u, 0, 6.2832); x.stroke();
  x.fillStyle = C.on;
  for (const p of [neck, hip, sh, el, ls, le, lw, kl, kr, fl, fr]) dot(x, p[0], p[1], Math.max(2, u * 0.09));
  x.fillStyle = C.acc; dot(x, wr[0], wr[1], Math.max(3, u * 0.13));
};

// Reactive skin: 198 touch sensors; each touch sends a ripple, and the strongest response fires orange.
V.skin = (s, x, W, H, t) => {
  s.r ??= rand(9); s.touch ??= [];
  if (!s.next || t > s.next) { s.touch.push([0.15 + 0.7 * s.r(), 0.15 + 0.7 * s.r(), t]); s.next = t + 0.7 + s.r() * 0.6; }
  s.touch = s.touch.filter((q) => t - q[2] < 1.6);
  clear(x, W, H);
  const cols = 18, rows = 11, g = Math.min((W - 32) / (cols - 1), (H - 32) / (rows - 1));
  const ox = (W - g * (cols - 1)) / 2, oy = (H - g * (rows - 1)) / 2;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    let v = 0;
    for (const q of s.touch) {
      const d = Math.hypot(i - q[0] * (cols - 1), j - q[1] * (rows - 1)), age = t - q[2];
      v += Math.exp(-((d - age * 7) ** 2) / 1.4) * Math.max(0, 1 - age / 1.6);
    }
    v = Math.min(1, v);
    x.fillStyle = v > 0.6 ? C.acc : v > 0.18 ? C.on : C.faint;
    dot(x, ox + i * g, oy + j * g, g * (0.16 + 0.2 * v));
  }
};

// Nevspace: live flight telemetry scrolling past, altitude in orange and speed in white.
V.telemetry = (s, x, W, H, t) => {
  clear(x, W, H);
  const pad = 18, w = W - pad * 2, h = H - pad * 2 - 18, span = 8;
  x.strokeStyle = C.faint; x.lineWidth = 1;
  for (let i = 1; i < 4; i++) { const y = pad + 18 + (h * i) / 4; x.beginPath(); x.moveTo(pad, y); x.lineTo(pad + w, y); x.stroke(); }
  for (let k = Math.ceil(t - span); k <= t; k++) { const X = pad + ((k - (t - span)) / span) * w; x.beginPath(); x.moveTo(X, pad + 18); x.lineTo(X, pad + 18 + h); x.stroke(); }
  const cyc = (u) => ((u % 11) + 11) % 11;
  const alt = (u) => { const c = cyc(u); return c < 9 ? Math.sin((c / 9) * Math.PI) ** 0.8 : 0; };
  const spd = (u) => { const c = cyc(u); return c < 9 ? Math.abs(Math.cos((c / 9) * Math.PI)) * (c < 1.2 ? c / 1.2 : 1) * 0.9 : 0; };
  const plot = (f, col, lw) => {
    x.strokeStyle = col; x.lineWidth = lw; x.beginPath();
    for (let i = 0; i <= 120; i++) { const u = t - span + (span * i) / 120, X = pad + (w * i) / 120, Y = pad + 18 + h - f(u) * h * 0.92; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }
    x.stroke();
    x.fillStyle = col; dot(x, pad + w, pad + 18 + h - f(t) * h * 0.92, 4);
  };
  plot(spd, C.on, 1.5); plot(alt, C.acc, 2.5);
  x.font = "500 13px Geist, system-ui, sans-serif"; x.textBaseline = "top"; x.textAlign = "right";
  x.fillStyle = C.on; x.fillText("speed", W - pad, pad - 4);
  x.fillStyle = C.acc; x.fillText("altitude", W - pad - 52, pad - 4); x.textAlign = "left";
};

// AirfoilLearner: air flowing over a wing section; faster flow over the top shows in orange.
V.airfoil = (s, x, W, H, t) => {
  s.r ??= rand(3); s.p ??= [];
  const c = Math.min(W * 0.5, H * 1.3), x0 = W * 0.5 - c * 0.45, y0 = H * 0.52, aoa = 0.1;
  const camber = (u) => (u < 0.4 ? (0.02 / 0.16) * (0.8 * u - u * u) : (0.02 / 0.36) * (0.2 + 0.8 * u - u * u));
  const thick = (u) => 0.6 * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1015 * u ** 4);
  const pt = (u, up) => { const yy = camber(u) + (up ? thick(u) : -thick(u)); const X = u * c, Y = -yy * c; return [x0 + X * Math.cos(aoa) - Y * Math.sin(aoa), y0 + X * Math.sin(aoa) + Y * Math.cos(aoa)]; };
  const want = Math.round((W * H) / 2600);
  while (s.p.length < want) s.p.push({ x: s.r() * W, b: s.r() * H, y: 0 });
  x.globalAlpha = 1; x.fillStyle = "rgba(18,18,18,.35)"; x.fillRect(0, 0, W, H);
  for (const q of s.p) {
    const rel = (q.x - x0) / c, dy = q.b - y0, side = dy < 0 ? -1 : 1;
    const near = Math.exp(-(((rel - 0.3) / 0.5) ** 2)) / (1 + Math.abs(dy) / (c * 0.22));
    const speed = 1 + near * (side < 0 ? 0.9 : 0.25);
    const off = side * near * c * (side < 0 ? 0.16 : 0.07) - (rel > 0.9 ? near * c * 0.05 : 0);
    const px = q.x, py = q.y || q.b + off;
    q.x += 2.2 * speed * (W / 900 + 0.6); q.y = q.b + off;
    x.strokeStyle = speed > 1.35 ? C.acc : near > 0.25 ? C.on : C.dim;
    x.lineWidth = 1.4; x.beginPath(); x.moveTo(px, py); x.lineTo(q.x, q.y); x.stroke();
    if (q.x > W + 4) { q.x = -4; q.b = s.r() * H; q.y = 0; }
  }
  x.fillStyle = "#1d1d1d"; x.strokeStyle = C.on; x.lineWidth = 1.5; x.beginPath();
  for (let i = 0; i <= 40; i++) { const u = (1 - Math.cos((i / 40) * Math.PI)) / 2, p = pt(u, true); i ? x.lineTo(...p) : x.moveTo(...p); }
  for (let i = 40; i >= 0; i--) { const u = (1 - Math.cos((i / 40) * Math.PI)) / 2; x.lineTo(...pt(u, false)); }
  x.closePath(); x.fill(); x.stroke();
};

// DZ CIS: a network of water mains; a scoring sweep colours each one by risk, highest risk in orange.
V.pipes = (s, x, W, H, t) => {
  if (!s.seg) {
    const r = rand(21), n = 11, m = 7; s.seg = [];
    const node = (i, j) => [(i + 0.5 + (r() - 0.5) * 0.5) / n, (j + 0.5 + (r() - 0.5) * 0.5) / m];
    const N = []; for (let i = 0; i < n; i++) { N[i] = []; for (let j = 0; j < m; j++) N[i][j] = node(i, j); }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      if (i < n - 1 && r() < 0.8) s.seg.push([N[i][j], N[i + 1][j], r() ** 3]);
      if (j < m - 1 && r() < 0.65) s.seg.push([N[i][j], N[i][j + 1], r() ** 3]);
    }
  }
  clear(x, W, H);
  const sweep = ((t * 0.16) % 1.3) * W; x.lineCap = "round";
  for (const [a, b, risk] of s.seg) {
    const mx = ((a[0] + b[0]) / 2) * W, done = mx < sweep;
    x.strokeStyle = !done ? C.faint : risk > 0.45 ? C.acc : risk > 0.12 ? C.on : C.dim;
    x.lineWidth = done && risk > 0.45 ? 3.5 : 2;
    x.beginPath(); x.moveTo(a[0] * W, a[1] * H); x.lineTo(b[0] * W, b[1] * H); x.stroke();
  }
  x.strokeStyle = C.dim; x.lineWidth = 1; x.beginPath(); x.moveTo(sweep, 0); x.lineTo(sweep, H); x.stroke();
};

// GraphRAG: a question lands on one concept, and retrieval spreads through linked concepts.
V.graph = (s, x, W, H, t) => {
  if (!s.n) {
    const r = rand(17); s.n = Array.from({ length: 26 }, () => [0.08 + 0.84 * r(), 0.12 + 0.76 * r()]);
    s.adj = s.n.map(() => []); s.e = [];
    s.n.forEach((a, i) => {
      const near = s.n.map((b, j) => [Math.hypot(a[0] - b[0], (a[1] - b[1]) * 0.62), j]).sort((p, q) => p[0] - q[0]).slice(1, 3);
      for (const [, j] of near) if (!s.adj[i].includes(j)) { s.adj[i].push(j); s.adj[j].push(i); s.e.push([i, j]); }
    });
  }
  const cyc = Math.floor(t / 3.4), ph = t / 3.4 - cyc;
  if (s.cyc !== cyc) {
    s.cyc = cyc; const src = (cyc * 7) % s.n.length; s.hop = s.n.map(() => 99); s.hop[src] = 0;
    const qu = [src]; while (qu.length) { const i = qu.shift(); for (const j of s.adj[i]) if (s.hop[j] > s.hop[i] + 1) { s.hop[j] = s.hop[i] + 1; qu.push(j); } }
  }
  const reach = Math.min(2, ph * 6), fade = ph > 0.8 ? (1 - ph) / 0.2 : 1;
  clear(x, W, H);
  for (const [i, j] of s.e) {
    const lit = s.hop[i] <= reach && s.hop[j] <= reach;
    x.strokeStyle = lit ? C.acc : C.faint; x.globalAlpha = lit ? fade : 1; x.lineWidth = lit ? 2 : 1.2;
    x.beginPath(); x.moveTo(s.n[i][0] * W, s.n[i][1] * H); x.lineTo(s.n[j][0] * W, s.n[j][1] * H); x.stroke();
  }
  s.n.forEach((p, i) => {
    const lit = s.hop[i] <= reach;
    x.globalAlpha = lit ? Math.max(0.35, fade) : 1; x.fillStyle = lit ? (s.hop[i] === 0 ? C.on : C.acc) : C.dim;
    dot(x, p[0] * W, p[1] * H, s.hop[i] === 0 && lit ? 7 : lit ? 5 : 3.5);
  });
  x.globalAlpha = 1;
};

// Natural language inference: the hypothesis attends to the premise, then the verdict appears.
V.nli = (s, x, W, H, t) => {
  const P = ["The", "cat", "sat", "on", "the", "mat"], Hy = ["A", "cat", "is", "resting"];
  const links = [[0, 0, 0.6], [1, 1, 1], [3, 2, 0.9], [3, 5, 0.55], [2, 2, 0.3], [0, 4, 0.25]];
  clear(x, W, H);
  const fs = Math.max(13, Math.min(18, W / 26));
  x.font = `500 ${fs}px Geist, system-ui, sans-serif`; x.textBaseline = "middle"; x.textAlign = "center";
  const row = (words, y) => {
    const ws = words.map((w) => x.measureText(w).width + fs * 1.1), gap = fs * 0.45, tot = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
    let X = (W - tot) / 2; return words.map((w, i) => { const c = [X + ws[i] / 2, y, ws[i]]; X += ws[i] + gap; return c; });
  };
  const pr = row(P, H * 0.28), hr = row(Hy, H * 0.62);
  const ph = (t % 4.5) / 4.5;
  for (const [hi, pi, wgt] of links) {
    const a = Math.max(0, Math.min(1, ph * 3 - hi * 0.25)) * wgt;
    x.strokeStyle = wgt > 0.8 ? C.acc : C.on; x.globalAlpha = a * (wgt > 0.8 ? 1 : 0.55); x.lineWidth = 1 + wgt * 2.5;
    x.beginPath(); x.moveTo(hr[hi][0], hr[hi][1] - fs * 0.85); x.bezierCurveTo(hr[hi][0], H * 0.45, pr[pi][0], H * 0.45, pr[pi][0], pr[pi][1] + fs * 0.85); x.stroke();
  }
  x.globalAlpha = 1;
  const pill = (c, txt, fill, ink) => { x.fillStyle = fill; x.beginPath(); if (x.roundRect) x.roundRect(c[0] - c[2] / 2, c[1] - fs * 0.8, c[2], fs * 1.6, fs * 0.5); else x.rect(c[0] - c[2] / 2, c[1] - fs * 0.8, c[2], fs * 1.6); x.fill(); x.fillStyle = ink; x.fillText(txt, c[0], c[1] + 1); };
  pr.forEach((c, i) => pill(c, P[i], "#232323", C.on));
  hr.forEach((c, i) => pill(c, Hy[i], "#232323", C.on));
  if (ph > 0.55) {
    x.globalAlpha = Math.min(1, (ph - 0.55) * 6);
    const label = "entailment", lw = x.measureText(label).width + fs * 1.4;
    pill([W / 2, H * 0.84, lw], label, C.acc, "#0b0b0c");
    x.globalAlpha = 1;
  }
};

// Spiking network: a raster of neurons firing over time; the output neurons fire in orange.
V.spikes = (s, x, W, H, t) => {
  clear(x, W, H);
  const rows = Math.max(12, Math.floor((H - 24) / 11)), rh = (H - 24) / rows, span = 5, slot = 0.025;
  const first = Math.floor((t - span) / slot);
  for (let r = 0; r < rows; r++) {
    const out = r >= rows - 2, rate = out ? 0.05 : 0.02 + 0.1 * hash(r, 7);
    for (let k = first; k <= t / slot; k++) {
      const burst = 0.5 + 0.5 * Math.sin(k * slot * 1.7 + r * 0.4);
      if (hash(r, k) < rate * (out ? burst * 1.6 : 0.6 + burst)) {
        const X = 12 + ((k * slot - (t - span)) / span) * (W - 24);
        x.fillStyle = out ? C.acc : r % 3 ? C.on : C.dim;
        x.fillRect(X, 12 + r * rh + rh * 0.15, out ? 2.5 : 1.8, rh * 0.7);
      }
    }
  }
};

// Great UniHack: 200 hackers, and submissions landing as the deadline nears.
V.hack = (s, x, W, H, t) => {
  clear(x, W, H);
  const cols = 20, rows = 10, g = Math.min((W - 40) / (cols - 1), (H - 40) / (rows - 1));
  const ox = (W - g * (cols - 1)) / 2, oy = (H - g * (rows - 1)) / 2, ph = (t % 7) / 7;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const thr = hash(i, j) * 0.85, lit = ph > thr, just = lit && ph - thr < 0.04;
    x.fillStyle = lit ? C.acc : C.dim;
    dot(x, ox + i * g, oy + j * g, g * (just ? 0.32 : lit ? 0.22 : 0.15));
  }
};

// AutoTrader datathon: about 30 teams ranked, with the winner on top in orange.
V.rank = (s, x, W, H, t) => {
  clear(x, W, H);
  const n = 30, pad = 18, bh = (H - pad * 2) / n, ph = (t % 6) / 6;
  for (let i = 0; i < n; i++) {
    const len = (0.95 - i * 0.022 - hash(i, 3) * 0.05) * (W - pad * 2);
    const grow = Math.min(1, Math.max(0, ph * 2.2 - i * 0.025));
    const e = 1 - (1 - grow) ** 3;
    x.fillStyle = i === 0 ? C.acc : i < 3 ? C.on : C.dim;
    x.fillRect(pad, pad + i * bh + bh * 0.18, len * e, bh * 0.64);
  }
};

// ---------- run the sketches: only while on screen, a still frame under reduced motion ----------
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const items = [];
for (const cv of document.querySelectorAll("canvas[data-visual]")) {
  const fn = V[cv.dataset.visual];
  if (fn) items.push({ cv, x: cv.getContext("2d"), fn, st: {}, W: 0, H: 0, on: false });
}
const size = (it) => {
  const d = Math.min(window.devicePixelRatio || 1, 2), r = it.cv.getBoundingClientRect();
  it.W = r.width; it.H = r.height; it.cv.width = Math.round(r.width * d); it.cv.height = Math.round(r.height * d);
  it.x.setTransform(d, 0, 0, d, 0, 0); it.st = {};
};
const still = (it) => { if (!it.W) return; it.st = {}; const t0 = performance.now() / 1000 + 4; for (let k = 0; k < 60; k++) it.fn(it.st, it.x, it.W, it.H, t0 - 2 + k / 30); };
const resizer = new ResizeObserver((es) => { for (const e of es) { const it = items.find((i) => i.cv === e.target); if (it) { size(it); still(it); } } });
const watcher = new IntersectionObserver((es) => { for (const e of es) { const it = items.find((i) => i.cv === e.target); if (it) it.on = e.isIntersecting; } }, { rootMargin: "80px" });
items.forEach((it) => { resizer.observe(it.cv); watcher.observe(it.cv); });

// The hero tile is interactive: the visitor's pointer becomes the moving object.
for (const it of items) {
  if (it.cv.dataset.interactive !== "yes") continue;
  it.live = true;
  const aim = (e) => { const r = it.cv.getBoundingClientRect(); it.ptr = { x: e.clientX - r.left, y: e.clientY - r.top, at: performance.now() }; };
  it.cv.addEventListener("pointermove", aim);
  it.cv.addEventListener("pointerdown", aim);
  it.cv.addEventListener("pointerleave", () => { if (it.ptr) it.ptr.at = 0; });
}
let last = 0;
const loop = (now) => {
  if (!reduce.matches && !document.hidden && now - last > 33) {
    last = now; const t = now / 1000 + 4;
    for (const it of items) if (it.on && it.W) { try { it.fn(it.st, it.x, it.W, it.H, t, it.live ? it : null); } catch (err) { it.on = false; } }
  }
  requestAnimationFrame(loop);
};
requestAnimationFrame(loop);
reduce.addEventListener("change", () => items.forEach(still));

// ---------- looping demo clips on cards: play only while visible ----------
const clips = document.querySelectorAll("video[data-loop]");
const clipWatch = new IntersectionObserver((es) => {
  for (const e of es) { if (e.isIntersecting && !reduce.matches) e.target.play().catch(() => {}); else e.target.pause(); }
});
clips.forEach((v) => clipWatch.observe(v));

// ---------- channel filter chips ----------
const ytGrid = document.getElementById("yt-grid");
const chips = document.querySelectorAll(".chips button");
chips.forEach((c) => c.addEventListener("click", () => {
  const f = c.dataset.filter;
  chips.forEach((o) => o.setAttribute("aria-pressed", String(o === c)));
  for (const card of ytGrid.children) card.hidden = !(f === "all" || (f === "demo" ? card.dataset.demo === "yes" : card.dataset.kind === f));
}));

// ---------- click-to-play Google Drive demos on article pages ----------
for (const stage of document.querySelectorAll(".stage[data-drive]")) {
  const btn = stage.querySelector(".play");
  if (!btn) continue;
  btn.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = `https://drive.google.com/file/d/${encodeURIComponent(stage.dataset.drive)}/preview`;
    f.allow = "autoplay; fullscreen"; f.allowFullscreen = true; f.title = "Demo video";
    stage.replaceChildren(f);
  });
}
}
