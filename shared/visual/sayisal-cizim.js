// Sayısal derslerin ortak çizim araçları. Ölçüler 800 × 400 birimlik sahneye aittir.
(() => {
  "use strict";
  const C = {
    ice: "#75ded0",
    sun: "#ffc46d",
    red: "#ff9b86",
    sky: "#91bdff",
    white: "#f7edda",
    dim: "#c1d0d2",
    grid: "#44616c",
    night: "#112430",
    tile: "#28434e",
  };
  const U = Math.PI * 2;
  const clamp = (x) => Math.max(0, Math.min(1, x));
  const part = (t, a, b) => clamp((t - a) / (b - a));
  const ease = (t) => t * t * (3 - 2 * t);
  const L = (a, b, t) => a + (b - a) * t;
  const formats = new Map();
  function F(value, digits = 2) {
    if (!formats.has(digits))
      formats.set(digits, new Intl.NumberFormat("tr-TR", { maximumFractionDigits: digits }));
    return formats.get(digits).format(Math.abs(value) < 1e-9 ? 0 : value);
  }
  function ink(g, x, y, txt, size = 20, color = C.white, align = "center") {
    g.text(x, y, txt, size, color, align);
  }
  function dash(g, x, y, X, Y, col = C.grid) {
    g.ctx.save();
    g.ctx.setLineDash([6, 7]);
    g.line(x, y, X, Y, col, 1.5);
    g.ctx.restore();
  }
  function arrow(g, x, y, X, Y, col = C.ice, width = 3) {
    const d = Math.hypot(X - x, Y - y);
    if (d < 0.1) return;
    g.line(x, y, X, Y, col, width);
    const dx = (X - x) / d,
      dy = (Y - y) / d,
      s = Math.min(10, d * 0.38);
    g.path(
      [
        [X, Y],
        [X - s * dx - s * 0.48 * dy, Y - s * dy + s * 0.48 * dx],
        [X - s * dx + s * 0.48 * dy, Y - s * dy - s * 0.48 * dx],
      ],
      null,
      0,
      col,
      true,
    );
  }
  function tile(g, x, y, w, h, txt, fill = C.tile, fg = C.white) {
    g.rect(x, y, w, h, fill, C.grid, 1);
    if (txt !== "" && txt != null) ink(g, x + w / 2, y + h / 2 + 6, txt, Math.min(23, h * 0.54), fg);
  }
  function node(g, x, y, r, txt, color = C.ice) {
    g.circle(x, y, r, C.night, color, 3);
    if (txt !== null) ink(g, x, y + 6, txt, Math.min(r, 22), color);
  }
  function token(g, x, y, col, r = 7) {
    g.circle(x, y + 2, r, "#071720");
    g.circle(x, y, r, col);
    g.circle(x - r * 0.22, y - r * 0.26, r * 0.23, "#ffffff88");
  }
  function pathFn(g, fun, start, end, color, width = 3, samples = 120) {
    const p = [];
    for (let i = 0; i <= samples; i++) p.push(fun(L(start, end, i / samples)));
    g.path(p, color, width);
  }
  function note(g, left, right) {
    ink(g, 40, 369, left, 20, C.dim, "left");
    if (right) ink(g, 758, 369, right, 22, C.sun, "right");
  }
  function grid(g, x, y, w, h, nx, ny) {
    for (let i = 0; i <= nx; i++) g.line(x + (i * w) / nx, y, x + (i * w) / nx, y + h, C.grid, 1);
    for (let i = 0; i <= ny; i++) g.line(x, y + (i * h) / ny, x + w, y + (i * h) / ny, C.grid, 1);
  }
  function axis(g, x, y, w, h) {
    arrow(g, x, y, x + w, y, C.dim, 1.7);
    arrow(g, x, y, x, y - h, C.dim, 1.7);
  }
  function define(book, slug, title, lead, steps, draw, choices) {
    book[slug] = { title, lead, steps: steps.map(([title, text]) => ({ title, text })), draw };
    if (choices)
      book[slug].choices = Array.isArray(choices)
        ? { label: choices[0], options: choices.slice(1) }
        : choices;
  }
  window.AcelyaSayisal = {
    C,
    U,
    clamp,
    part,
    ease,
    L,
    F,
    ink,
    dash,
    arrow,
    tile,
    node,
    token,
    pathFn,
    note,
    grid,
    axis,
    define,
  };
})();
