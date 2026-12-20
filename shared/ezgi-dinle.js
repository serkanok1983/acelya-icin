/* Sadece düzenlenen kısa ezgiyi, okurun isteğiyle çal.
   Zamanlar saniye, perdeler MIDI nota numarası, düzeyler göreli genliktir. */
(() => {
  const button = document.querySelector("[data-ezgi]");
  if (!button) return;
  const section = button.closest("[data-after-concepts]");
  const status = button.nextElementSibling;
  const idle = button.textContent;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let context, session, frame, timer;
  const voices = new Set();

  function stop() {
    session = null;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    for (const voice of voices) voice.stop();
    voices.clear();
    for (const note of section.querySelectorAll("[data-nota]")) note.removeAttribute("opacity");
    button.textContent = idle;
    button.setAttribute("aria-pressed", "false");
  }

  function sound(start, [offset, midi, duration, level]) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const begin = start + offset, end = begin + duration;
    oscillator.frequency.value = 440 * 2 ** ((midi - 69) / 12);
    gain.gain.setValueAtTime(0, begin);
    gain.gain.linearRampToValueAtTime(.105 * level, begin + .012);
    gain.gain.setValueAtTime(.105 * level, end - .035);
    gain.gain.linearRampToValueAtTime(0, end);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.onended = () => {
      voices.delete(oscillator);
      oscillator.disconnect();
      gain.disconnect();
    };
    voices.add(oscillator);
    oscillator.start(begin);
    oscillator.stop(end);
  }

  button.addEventListener("click", async () => {
    if (session) { stop(); return; }
    const token = session = {};
    button.textContent = "Durdur";
    button.setAttribute("aria-pressed", "true");
    status.textContent = "";
    try {
      // Daha önce okuyucu tarafından başlatılmış tanık icrayı kapat.
      document.querySelector('.insan-lab button[aria-pressed="true"][data-listen], .insan-lab button[aria-pressed="true"][data-middle]')?.click();
      const Audio = window.AudioContext || window.webkitAudioContext;
      context ||= new Audio();
      await context.resume();
      if (session !== token) return;
      const notes = JSON.parse(button.dataset.ezgi);
      const marks = [...section.querySelectorAll("[data-nota]")];
      const start = context.currentTime + .04;
      for (const note of notes) sound(start, note);
      const duration = Math.max(+button.dataset.sure, ...notes.map(([t, , d]) => t + d));
      function follow() {
        const time = context.currentTime - start;
        for (const mark of marks) {
          const [at, , length] = notes[+mark.dataset.nota];
          mark.setAttribute("opacity", time >= at && time < at + length ? "1" : ".46");
        }
        frame = requestAnimationFrame(follow);
      }
      if (!motion.matches && marks.length) follow();
      timer = setTimeout(stop, (duration + .08) * 1000);
    } catch {
      if (session !== token) return;
      stop();
      status.textContent = "Ses başlatılamadı. Şekli ve altındaki açıklamayı izleyebilirsin.";
    }
  });
  section.addEventListener("change", stop);
  document.addEventListener("click", e => {
    if (session && e.isTrusted && e.target.closest("button, a, acelya-sahne") !== button) stop();
  }, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape") stop(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  window.addEventListener("pagehide", stop);
})();
