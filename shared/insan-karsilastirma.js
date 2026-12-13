/* Okuma tanıkları, çizim örnekleri ve bestelenmiş kısa icralar. */
(() => {
  const root = document.querySelector(".insan-lab");
  if (!root) return;
  const cards = [...root.querySelectorAll("[data-belge]")];
  const buttons = [...root.querySelectorAll("[data-listen], [data-middle]")];
  let context;
  let playing;
  let generation = 0;
  let voices = [];
  let timer;
  let cursorFrame;
  const cues = root.querySelectorAll("[data-beat]");

  function stop() {
    generation++;
    clearTimeout(timer);
    cancelAnimationFrame(cursorFrame);
    cues.forEach(cue => cue.removeAttribute("aria-current"));
    for (const oscillator of voices) {
      try { oscillator.stop(); } catch {}
    }
    voices = [];
    if (playing) {
      playing.textContent = playing.dataset.middle !== undefined ? "Orta iki sesi dinle" : "İcrayı dinle";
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

  // Yazılı nota ve ses aynı zaman çizelgesini kullanır. Hızı ses bağlamının saati belirler.
  function follow(notes, start, beats) {
    let last = -1;
    function mark() {
      const elapsed = context.currentTime - start;
      const index = notes.findIndex(([at, , length]) => elapsed >= at && elapsed < at + length);
      if (last !== index) {
        if (last >= 0) beats[last].removeAttribute("aria-current");
        if (index >= 0) beats[index].setAttribute("aria-current", "true");
        last = index;
      }
      cursorFrame = requestAnimationFrame(mark);
    }
    mark();
  }
  buttons.forEach(button => {
    const card = button.closest("[data-belge]");
    const middle = button.hasAttribute("data-middle");
    const beats = [...card.querySelectorAll("[data-beat]")];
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
        let notes = JSON.parse(middle ? card.querySelector("[data-listen]").dataset.listen : button.dataset.listen);
        if (middle) {
          const shift = notes[1][0];
          notes = notes.slice(1, 3).map(([at, ...rest]) => [at - shift, ...rest]);
        }
        notes.forEach(note => soundNote(start, note));
        if (beats.length) follow(notes, start, middle ? beats.slice(1, 3) : beats);
        // Sondaki yazılı sus da çalma süresine dahildir.
        const duration = middle ? notes[1][0] + notes[1][2] : Number(button.dataset.length);
        timer = setTimeout(stop, (duration + .05) * 1000);
      } catch {
        if (generation !== current) return;
        stop();
        status.textContent = "Ses başlatılamadı. İcranın yazılı dökümünü kullanabilirsin.";
      }
    });
  });

  window.addEventListener("pagehide", stop);
})();
