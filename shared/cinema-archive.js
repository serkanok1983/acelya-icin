(() => {
  "use strict";

  const films = JSON.parse(document.getElementById("archive-films").textContent);
  const panel = document.getElementById("atolye");
  const filmSelect = document.getElementById("film-sec");
  const sceneSelect = document.getElementById("sahne-sec");
  const play = document.getElementById("sahneyi-oynat");
  const video = document.getElementById("arsiv-video");
  const status = document.getElementById("arsiv-durum");
  const placeholder = document.getElementById("arsiv-bekliyor");
  const range = document.getElementById("sahne-zamani");
  const archiveLink = document.getElementById("arsiv-kaydi");
  const copyLink = document.getElementById("arsiv-kopyasi");
  const rights = document.getElementById("arsiv-hak");
  const shotList = document.getElementById("plan-dizisi");
  const readouts = panel.querySelectorAll("[data-result]");
  const sceneReading = document.getElementById("sahne-okumasi");
  const toggleReading = document.getElementById("sahne-ornegini-ac");
  const returnToNotes = document.getElementById("ayna-notuna-don");
  const exercise = document.getElementById("sahne-sorusu");
  const params = new URLSearchParams(location.search);
  let film;
  let scene;
  let playingScene = null;

  const clock = (seconds) => {
    const whole = Math.floor(seconds);
    return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
  };

  function seekStart() {
    if (video.readyState >= 1) video.currentTime = scene.start;
  }

  function showScene() {
    playingScene = null;
    video.pause();
    status.textContent = "";
    scene = film.scenes.find(({ id }) => id === sceneSelect.value);
    const isMirrorScene = film.id === "frankenstein" && (scene.id === "ayna" || scene.id === "son");
    returnToNotes.hidden = !isMirrorScene;
    toggleReading.hidden = !isMirrorScene;
    toggleReading.setAttribute("aria-expanded", String(!isMirrorScene));
    sceneReading.hidden = isMirrorScene;
    seekStart();
    range.textContent = clock(scene.start) + "–" + clock(scene.end);
    shotList.replaceChildren(...scene.shots.map((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
    readouts.forEach((item, index) => { item.textContent = scene.readouts[index]; });
    exercise.open = false;
    exercise.querySelector("summary").textContent = scene.question;
    exercise.querySelector("p").textContent = scene.answer;
  }

  function showFilm(requestedScene) {
    video.pause();
    playingScene = null;
    if (video.hasAttribute("src")) {
      video.removeAttribute("src");
      video.load();
    }
    video.hidden = true;
    placeholder.hidden = false;
    film = films.find(({ id }) => id === filmSelect.value);
    video.setAttribute("aria-label", film.title);
    archiveLink.href = film.archive;
    copyLink.href = film.copy;
    rights.textContent = film.rights;
    sceneSelect.replaceChildren(...film.scenes.map(({ id, title, start }) =>
      new Option(clock(start) + " · " + title, id)));
    if (film.scenes.some(({ id }) => id === requestedScene)) sceneSelect.value = requestedScene;
    showScene();
  }

  function saveSelection() {
    const url = new URL(location.href);
    url.searchParams.set("film", film.id);
    url.searchParams.set("sahne", scene.id);
    history.replaceState(history.state, "", url.href);
  }

  function playbackError(message) {
    playingScene = null;
    video.hidden = true;
    placeholder.hidden = false;
    status.textContent = message;
  }

  play.addEventListener("click", async () => {
    const requested = scene;
    playingScene = requested;
    if (video.getAttribute("src") !== film.stream || video.error) video.src = film.stream;
    seekStart();
    video.hidden = false;
    placeholder.hidden = true;
    status.textContent = "Arşiv videosu yükleniyor.";
    try {
      await video.play();
      if (playingScene === requested) status.textContent = "";
    } catch (error) {
      if (playingScene !== requested) return;
      const message = error.name === "NotAllowedError"
        ? "Oynatıcıdaki düğmeyle videoyu başlat."
        : "Video açılamadı. Filmi arşiv kopyası bağlantısından izleyebilirsin.";
      if (error.name === "NotAllowedError") status.textContent = message;
      else playbackError(message);
    }
  });

  video.addEventListener("loadedmetadata", seekStart);
  video.addEventListener("timeupdate", () => {
    if (!playingScene || video.currentTime < playingScene.end) return;
    video.pause();
    playingScene = null;
    status.textContent = "Seçili sahne bitti.";
  });
  video.addEventListener("error", () => {
    if (video.hasAttribute("src")) playbackError("Video açılamadı. Filmi arşiv kopyası bağlantısından izleyebilirsin.");
  });
  filmSelect.addEventListener("change", () => {
    showFilm();
    saveSelection();
  });
  sceneSelect.addEventListener("change", () => {
    showScene();
    saveSelection();
  });
  toggleReading.addEventListener("click", () => {
    sceneReading.hidden = !sceneReading.hidden;
    toggleReading.setAttribute("aria-expanded", String(!sceneReading.hidden));
  });
  panel.querySelector("form").addEventListener("submit", (event) => event.preventDefault());
  window.addEventListener("pagehide", () => video.pause());

  if (films.some(({ id }) => id === params.get("film"))) filmSelect.value = params.get("film");
  showFilm(params.get("sahne"));

  const mirrorFilm = films.find(({ id }) => id === "frankenstein");
  const firstMirror = mirrorFilm.scenes.find(({ id }) => id === "ayna");
  const lastMirror = mirrorFilm.scenes.find(({ id }) => id === "son");
  const prompts = [
    { field: "ayna", title: clock(firstMirror.start) + " · İlk sahne", sample: firstMirror.readouts[0] },
    { field: "son", title: clock(lastMirror.start) + " · Son sahne", sample: lastMirror.readouts[0] },
    { field: "yorum", title: "Aynanın iki sahnedeki işlevi", sample: lastMirror.answer },
  ];
  const notes = document.getElementById("ayna-notu");
  const comparison = document.getElementById("ayna-karsilastirma");
  const savedStatus = document.getElementById("ayna-kayit-durumu");
  const storageKey = "acelya-frankenstein-ayna-v1";

  document.querySelectorAll("[data-mirror-scene]").forEach((button) => {
    button.addEventListener("click", () => {
      const sceneId = button.dataset.mirrorScene;
      if (film !== mirrorFilm) {
        filmSelect.value = mirrorFilm.id;
        showFilm(sceneId);
      } else {
        sceneSelect.value = sceneId;
        showScene();
      }
      saveSelection();
      play.focus();
      play.click();
    });
  });

  function showComparison(note, restored = false) {
    window.AcelyaNotebookRecords.remember("film-cozumleme-atolyesi",
      prompts.map(p => ({ label: p.title, text: note[p.field] })),
      prompts.map(p => ({ label: p.title, text: p.sample })), restored);
    const rows = prompts.map(({ field, title, sample }) => {
      const row = document.createElement("section");
      const heading = document.createElement("h4");
      heading.textContent = title;
      const readings = document.createElement("dl");
      const ownLabel = field === "yorum" ? "Senin yorumun" : "Senin gözlemin";
      for (const [label, value] of [[ownLabel, note[field]], ["Örnek okuma", sample]]) {
        const block = document.createElement("div");
        const term = document.createElement("dt");
        term.textContent = label;
        const body = document.createElement("dd");
        body.textContent = value;
        block.append(term, body);
        readings.append(block);
      }
      row.append(heading, readings);
      return row;
    });
    document.getElementById("ayna-okumalari").replaceChildren(...rows);
    notes.hidden = true;
    comparison.hidden = false;
  }

  notes.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = {};
    for (const { field } of prompts) {
      const input = notes.elements.namedItem(field);
      note[field] = input.value.trim();
      if (!note[field]) {
        input.value = "";
        input.reportValidity();
        return;
      }
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(note));
      savedStatus.textContent = "Notun bu tarayıcıya kaydedildi.";
    } catch {
      savedStatus.textContent = "Tarayıcı notunu saklayamadı. Karşılaştırmanı bu sekmede okuyabilirsin.";
    }
    showComparison(note);
    comparison.querySelector("h3").focus();
  });

  document.getElementById("ayna-duzenle").addEventListener("click", () => {
    comparison.hidden = true;
    notes.hidden = false;
    savedStatus.textContent = "";
    notes.elements.namedItem("ayna").focus();
  });

  try {
    const note = JSON.parse(localStorage.getItem(storageKey));
    if (prompts.every(({ field }) => typeof note?.[field] === "string" && note[field].trim() && note[field].length <= notes.elements.namedItem(field).maxLength)) {
      for (const { field } of prompts) notes.elements.namedItem(field).value = note[field];
      showComparison(note, true);
      savedStatus.textContent = "Bu tarayıcıda saklanan notun açık.";
    }
  } catch {
    // The workshop remains usable when persistent storage is unavailable.
  }
})();
