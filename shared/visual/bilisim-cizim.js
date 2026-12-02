// İşlem yolları ve soyut oyun tahtaları için küçük çizim araçları.
(() => {
  "use strict";
  const ink = "#102433",
    board = "#203c49",
    edge = "#486470",
    faint = "#9cb5c1",
    paper = "#faf0d8",
    mint = "#67e1c7",
    amber = "#ffd081",
    coral = "#fb947e",
    blue = "#89bcf0",
    violet = "#b9a6e8";
  const cap = (n) => Math.max(0, Math.min(1, n)),
    phase = (t, a, b) => cap((t - a) / (b - a)),
    smooth = (n) => n * n * (3 - 2 * n),
    lerp = (a, b, t) => a + (b - a) * t;
  function caption(g, x, y, v, col = paper, sz = 20) {
    g.text(x, y, String(v), sz, col, "center");
  }
  function rect(g, x, y, w, h, fill = board, stroke = edge) {
    g.rect(x, y, w, h, fill, stroke, 2);
  }
  function dot(g, x, y, r, fill, stroke) {
    g.circle(x, y, r, fill, stroke, 2);
  }
  function polygon(g, pts, fill, stroke = edge, width = 2) {
    g.path(pts, stroke, width, fill, true);
  }
  function arrow(g, x, y, X, Y, col = mint, r = 9) {
    g.line(x, y, X, Y, col, 2.6);
    const a = Math.atan2(Y - y, X - x);
    polygon(
      g,
      [
        [X, Y],
        [X - r * Math.cos(a - 0.47), Y - r * Math.sin(a - 0.47)],
        [X - r * Math.cos(a + 0.47), Y - r * Math.sin(a + 0.47)],
      ],
      col,
      col,
      1,
    );
  }
  function card(g, x, y, w, h, v, col = mint) {
    const pts = [
      [x + 6, y],
      [x + w - 6, y],
      [x + w, y + 6],
      [x + w, y + h - 6],
      [x + w - 6, y + h],
      [x + 6, y + h],
      [x, y + h - 6],
      [x, y + 6],
    ];
    const surface = g.ctx.createLinearGradient(x, y, x + w * 0.55, y + h);
    surface.addColorStop(0, "#31505e");
    surface.addColorStop(0.65, board);
    surface.addColorStop(1, "#152c37");
    polygon(g, pts, surface, col, 2);
    g.line(x + 9, y + 4, x + Math.min(w - 10, w * 0.35), y + 4, col, 1);
    if (v !== null) caption(g, x + w / 2, y + h / 2 + 7, v, col, Math.min(23, h * 0.43));
  }
  function chip(g, x, y, w, h, v, col = mint) {
    for (let i = 0; i < 4; i++) {
      const yy = y + (h * (i + 1)) / 5;
      g.line(x - 8, yy, x, yy, edge, 3);
      g.line(x + w, yy, x + w + 8, yy, edge, 3);
    }
    card(g, x, y, w, h, v, col);
  }
  function point(pts, t) {
    const k = cap(t) * (pts.length - 1),
      i = Math.min(pts.length - 2, Math.floor(k));
    return [lerp(pts[i][0], pts[i + 1][0], k - i), lerp(pts[i][1], pts[i + 1][1], k - i)];
  }
  function signal(g, pts, u, col = mint) {
    const k = cap(u) * (pts.length - 1),
      i = Math.min(pts.length - 2, Math.floor(k)),
      end = point(pts, u);
    g.path(pts, edge, 3);
    const trace = [...pts.slice(0, i + 1), end];
    g.ctx.save();
    g.ctx.globalAlpha = 0.17;
    g.path(trace, col, 9);
    g.ctx.restore();
    g.path(trace, col, 2.6);
    dot(g, ...end, 5, col);
    dot(g, ...end, 2, paper);
  }
  function gem(g, x, y, r = 12, col = amber) {
    polygon(
      g,
      [
        [x, y - r],
        [x + r, y],
        [x, y + r],
        [x - r, y],
      ],
      col,
      paper,
      1,
    );
    g.line(x - r / 2, y, x, y - r * 0.53, paper, 1);
  }
  function halo(g, x, y, r, col) {
    dot(g, x, y, r, null, col);
    dot(g, x, y, Math.max(1, r - 4), null, edge);
  }
  function lattice(g, x, y, rows, cols, s) {
    rect(g, x, y, cols * s, rows * s, ink, edge);
    for (let i = 1; i < rows; i++) g.line(x, y + i * s, x + cols * s, y + i * s, edge, 1);
    for (let i = 1; i < cols; i++) g.line(x + i * s, y, x + i * s, y + rows * s, edge, 1);
  }
  function scene(title, lead, steps, draw, choices) {
    return {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw,
      ...(choices ? { choices } : {}),
    };
  }
  window.AcelyaBilisim = {
    ink,
    board,
    edge,
    faint,
    paper,
    mint,
    amber,
    coral,
    blue,
    violet,
    cap,
    phase,
    smooth,
    lerp,
    caption,
    rect,
    dot,
    polygon,
    arrow,
    card,
    chip,
    point,
    signal,
    gem,
    halo,
    lattice,
    scene,
  };
})();
