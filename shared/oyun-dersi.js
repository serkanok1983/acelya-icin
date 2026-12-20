// Dersin animasyonu çalışırken oyun kendi sırasını bekler.
(() => {
  "use strict";
  const game = document.querySelector(".lesson-game");
  const board = game.querySelector("canvas");
  board.tabIndex = 0;
  const pending = new Set();
  let visible = false;
  const active = () => game.open && visible;

  function frame(render) {
    if (!active()) {
      pending.add(render);
      return;
    }
    requestAnimationFrame(time => {
      if (active()) render(time);
      else pending.add(render);
    });
  }

  function refresh(inView) {
    visible = inView && game.open;
    document.body.classList.toggle("game-in-view", visible);
    if (!visible) {
      for (const code of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space"]) {
        document.dispatchEvent(new KeyboardEvent("keyup", { code, key: code === "Space" ? " " : code }));
      }
      return;
    }
    for (const render of pending) frame(render);
    pending.clear();
  }

  function focusBoard() {
    game.scrollIntoView({ block: "start", behavior: "instant" });
    board.focus({ preventScroll: true });
  }

  function open() {
    if (game.open) focusBoard();
    else game.open = true;
  }

  game.addEventListener("toggle", () => {
    if (game.open) {
      window.dispatchEvent(new Event("resize"));
      focusBoard();
    } else if (location.hash === "#oyun") {
      // Okumaya dönen kişi sayfayı yenileyince oyun yeniden başlamasın.
      window.history.replaceState(window.history.state, "", location.pathname + location.search);
    }
    refresh(game.open);
  });
  new IntersectionObserver(([entry]) => refresh(entry.isIntersecting)).observe(game);
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target.closest('a[href="#oyun"]')) open();
  });
  const follow = () => { if (location.hash === "#oyun") open(); };
  window.addEventListener("hashchange", follow);
  window.addEventListener("acelya-digest-ready", follow);
  // WebKit, yeniden yüklerken önceki kaydırma konumunu ders kurulduktan sonra uygular.
  window.addEventListener("pageshow", event => {
    if (event.persisted || location.hash !== "#oyun") return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (game.open && location.hash === "#oyun" && document.activeElement === board) {
        game.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }));
  });
  window.AcelyaPlay = {
    open, active, frame,
    accepts(event) {
      return active() && (event.target === document || event.target === document.body ||
        (game.contains(event.target) && !event.target.closest("button, input, select, summary, a")));
    }
  };
})();
