/* Okuma tanıkları, çizim örnekleri ve bestelenmiş kısa icralar. */
(() => {
  const root = document.querySelector(".insan-lab");
  if (!root) return;
  const cards = [...root.querySelectorAll("[data-belge]")];
  const buttons = [...root.querySelectorAll("[data-listen]")];
  let context;
  let playing;
  let generation = 0;
  let voices = [];
  let timer;

  function stop() {
    generation++;
    clearTimeout(timer);
    for (const oscillator of voices) {
      try { oscillator.stop(); } catch {}
    }
    voices = [];
    if (playing) {
      playing.textContent = "İcrayı dinle";
      playing.setAttribute("aria-pressed", "false");
      playing = null;
    }
  }

  root.querySelectorAll('input[name="gorunum"]').forEach(input => {
    input.addEventListener("change", () => {
      stop();
      cards.forEach((card, i) => {
        card.hidden = input.value !== "ikisi" && Number(input.value) !== i;
      });
    });
  });

  function soundNote(start, [offset, midi, duration, volume]) {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const begin = start + offset;
    const end = begin + duration;
    oscillator.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    gain.gain.setValueAtTime(0, begin);
    gain.gain.linearRampToValueAtTime(volume * .13, begin + .012);
    gain.gain.setValueAtTime(volume * .13, end - .035);
    gain.gain.linearRampToValueAtTime(0, end);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
    voices.push(oscillator);
    oscillator.start(begin);
    oscillator.stop(end);
  }

  buttons.forEach(button => {
    button.addEventListener("click", async () => {
      const toggleOff = playing === button;
      stop();
      if (toggleOff) return;
      const Audio = window.AudioContext || window.webkitAudioContext;
      const status = button.nextElementSibling;
      if (!Audio) {
        status.textContent = "Bu tarayıcı sesi desteklemiyor. Seslerin düzeni aşağıda yazılı.";
        return;
      }
      const current = generation;
      try {
        status.textContent = "";
        playing = button;
        button.textContent = "Durdur";
        button.setAttribute("aria-pressed", "true");
        context ||= new Audio();
        await context.resume();
        if (generation !== current) return;
        const start = context.currentTime + .04;
        const notes = JSON.parse(button.dataset.listen);
        notes.forEach(note => soundNote(start, note));
        // Sondaki yazılı sus da çalma süresine dahildir.
        timer = setTimeout(stop, (Number(button.dataset.length) + .05) * 1000);
      } catch {
        if (generation !== current) return;
        stop();
        status.textContent = "Ses başlatılamadı. İcranın yazılı dökümünü kullanabilirsin.";
      }
    });
  });

  window.addEventListener("pagehide", stop);
})();
