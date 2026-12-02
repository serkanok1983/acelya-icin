/* Doğa sahnelerinin ortak çizim araçları. Uzunluklar 800 × 400 çizim alanındadır. */
(() => {
  "use strict";
  const tau = 2 * Math.PI;
  const clip = (n) => Math.max(0, Math.min(1, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const phase = (t, a, b) => clip((t - a) / (b - a));
  const smooth = (t) => t * t * (3 - 2 * t);
  const wave = (x) => Math.sin(tau * x);
  const seq = (n) => Array.from({ length: n }, (_, i) => i);
  const fmt = (n, digits = 1) => n.toLocaleString("tr-TR", { maximumFractionDigits: digits });
  const colors = {
    sea: "#6de1d4",
    sun: "#ffd77a",
    red: "#ff9989",
    sky: "#8dbeff",
    pink: "#e4a4e9",
    white: "#f7f2de",
    faint: "#9cb2c5",
    dim: "#345166",
    deep: "#142b38",
    water: "#214c65",
    stone: "#35475a",
  };
  class Pen {
    constructor(context) {
      this.c = context;
    }
    line(x, y, X, Y, color = colors.faint, width = 2) {
      this.path(
        [
          [x, y],
          [X, Y],
        ],
        color,
        width,
      );
    }
    path(points, color = colors.faint, width = 2, fill) {
      if (!points.length) return;
      const c = this.c;
      c.beginPath();
      c.moveTo(...points[0]);
      points.slice(1).forEach((q) => c.lineTo(...q));
      if (fill) {
        c.closePath();
        c.fillStyle = fill;
        c.fill();
      }
      if (color && width) {
        c.strokeStyle = color;
        c.lineWidth = width;
        c.lineJoin = "round";
        c.lineCap = "round";
        c.stroke();
      }
    }
    ellipse(x, y, rx, ry, fill, stroke, w = 2, angle = 0) {
      if (rx <= 0 || ry <= 0) return;
      const c = this.c;
      c.beginPath();
      c.ellipse(x, y, rx, ry, angle, 0, tau);
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = w;
        c.stroke();
      }
    }
    dot(x, y, r, fill = colors.sea, stroke, w = 2) {
      this.ellipse(x, y, r, r, fill, stroke, w);
    }
    box(x, y, w, h, fill = colors.deep, stroke, r = 4) {
      const c = this.c;
      c.beginPath();
      c.roundRect(x, y, w, h, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
      if (fill) {
        c.fillStyle = fill;
        c.fill();
      }
      if (stroke) {
        c.strokeStyle = stroke;
        c.lineWidth = 2;
        c.stroke();
      }
    }
    text(x, y, str, size = 21, color = colors.white, align = "center") {
      const c = this.c;
      c.fillStyle = color;
      c.textAlign = align;
      c.textBaseline = "middle";
      c.font = "550 " + size + "px system-ui, sans-serif";
      c.fillText(String(str), x, y);
    }
    arrow(x, y, X, Y, col = colors.sun, w = 3, head = 10) {
      const a = Math.atan2(Y - y, X - x),
        len = Math.hypot(X - x, Y - y);
      if (len < 2) return;
      head = Math.min(head, len * 0.55);
      this.line(x, y, X, Y, col, w);
      this.path(
        [
          [X - head * Math.cos(a - 0.52), Y - head * Math.sin(a - 0.52)],
          [X, Y],
          [X - head * Math.cos(a + 0.52), Y - head * Math.sin(a + 0.52)],
        ],
        col,
        w,
      );
    }
    arc(x, y, r, a, b, color = colors.sky, w = 2) {
      if (r <= 0 || b <= a) return;
      const c = this.c;
      c.beginPath();
      c.arc(x, y, r, a, b);
      c.strokeStyle = color;
      c.lineWidth = w;
      c.stroke();
    }
    trace(fn, start, end, color = colors.sea, w = 3, n = 80) {
      this.path(
        seq(n + 1).map((i) => fn(mix(start, end, i / n))),
        color,
        w,
      );
    }
    dash(x, y, X, Y, col = colors.dim) {
      this.c.save();
      this.c.setLineDash([6, 7]);
      this.line(x, y, X, Y, col, 2);
      this.c.restore();
    }
    glow(x, y, r, col = colors.sun) {
      if (r <= 0) return;
      const c = this.c,
        g = c.createRadialGradient(x, y, 0, x, y, 2.5 * r);
      g.addColorStop(0, col + "aa");
      g.addColorStop(0.48, col + "43");
      g.addColorStop(1, col + "00");
      this.dot(x, y, 2.5 * r, g);
      this.dot(x, y, r * 0.64, col);
    }
    spring(x, y, X, Y, coils = 12, amplitude = 10, col = colors.sky) {
      const dx = X - x,
        dy = Y - y,
        len = Math.hypot(dx, dy) || 1;
      this.path(
        seq(coils * 2 + 1).map((i) => {
          const t = i / (coils * 2),
            w = i === 0 || i === coils * 2 ? 0 : (i % 2 ? 1 : -1) * amplitude;
          return [x + dx * t - (dy / len) * w, y + dy * t + (dx / len) * w];
        }),
        col,
        3,
      );
    }
    wheel(x, y, r, angle, col = colors.sky, spokes = 6) {
      this.dot(x, y, r, colors.deep, col, 3);
      for (let i = 0; i < spokes; i++) {
        const a = angle + (tau * i) / spokes;
        this.line(x, y, x + (r - 3) * Math.cos(a), y + (r - 3) * Math.sin(a), col, 2);
      }
      this.dot(x, y, 4, colors.white);
    }
    cart(x, y, w = 76, col = colors.sea, angle = 0) {
      this.box(x - w / 2, y - 33, w, 27, col);
      this.wheel(x - w * 0.28, y, 10, angle, colors.faint, 4);
      this.wheel(x + w * 0.28, y, 10, angle, colors.faint, 4);
    }
    molecule(x, y, angle = 0, s = 1) {
      for (const a of [angle - 0.9, angle + 0.9]) {
        const X = x + 23 * s * Math.cos(a),
          Y = y + 23 * s * Math.sin(a);
        this.line(x, y, X, Y, colors.faint, 5 * s);
        this.dot(X, Y, 7 * s, colors.white);
      }
      this.dot(x, y, 12 * s, colors.red);
    }
    tank(x, y, w, h, level = 0.65) {
      this.box(x + 3, y + h * (1 - level), w - 6, h * level, colors.water);
      this.path(
        [
          [x, y],
          [x, y + h],
          [x + w, y + h],
          [x + w, y],
        ],
        colors.faint,
        4,
      );
      this.line(x + 5, y + h * (1 - level), x + w - 5, y + h * (1 - level), colors.sea, 2);
    }
    labelPair(x, y, top, bottom, color = colors.sea) {
      this.text(x, y, top, 24, color);
      this.text(x, y + 31, bottom, 18, colors.faint);
    }
  }
  function book() {
    const scenes = {};
    return {
      add(slug, title, lead, steps, draw, choices) {
        scenes[slug] = {
          title,
          lead,
          choices,
          steps: steps.map(([title, text]) => ({ title, text })),
          draw(g, t) {
            const p = new Pen(g.ctx);
            p.choice = g.choice || 0;
            p.c.save();
            try {
              draw(p, t);
            } finally {
              p.c.restore();
            }
          },
        };
      },
      publish() {
        window.AcelyaScenes.register(scenes);
      },
    };
  }
  window.DogaCizim = Object.freeze({ book, tau, clip, mix, phase, smooth, wave, seq, fmt, ...colors });
})();
