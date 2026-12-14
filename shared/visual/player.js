// Dersin kendi laboratuvarından bağımsız, ileri ve geri okunabilen bir çizim.
(() => {
  "use strict";
  const root = new URL(".", document.currentScript.src);
  const colors = Object.freeze({
    paper: "#f7edda",
    ink: "#101e29",
    muted: "#a6bac2",
    teal: "#65dfce",
    gold: "#ffc46d",
    coral: "#f28c79",
    blue: "#82b6ed",
  });
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const rates = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const rateKey = "acelya-gorsel-oynatma-hizi";
  function preferredRate() {
    try {
      const saved = Number(localStorage.getItem(rateKey));
      return rates.includes(saved) ? saved : 1;
    } catch {
      return 1;
    }
  }
  function graphics(ctx) {
    function finish(fill, stroke, width) {
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = width;
        ctx.stroke();
      }
    }
    return {
      ctx,
      colors,
      choice: 0,
      phase: (t, a, b) => clamp((t - a) / (b - a)),
      line(x1, y1, x2, y2, stroke = colors.paper, width = 2) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        finish(null, stroke, width);
      },
      circle(x, y, r, fill, stroke, width = 2) {
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0, r), 0, 2 * Math.PI);
        finish(fill, stroke, width);
      },
      rect(x, y, w, h, fill, stroke, width = 2) {
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        finish(fill, stroke, width);
      },
      text(x, y, value, size = 20, color = colors.paper, align = "left") {
        ctx.font = "550 " + size + "px system-ui, sans-serif";
        ctx.textAlign = align;
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = color;
        ctx.fillText(String(value), x, y);
      },
      path(points, stroke, width = 2, fill, closed = false) {
        if (!points.length) return;
        ctx.beginPath();
        ctx.moveTo(...points[0]);
        for (let i = 1; i < points.length; i++) ctx.lineTo(...points[i]);
        if (closed) ctx.closePath();
        finish(fill, stroke, width);
      },
    };
  }
  function trialComparison(section, options) {
    const heading = section.querySelector("h3");
    const headRow = section.querySelector("thead tr");
    const rows = [...section.querySelectorAll("tbody tr")];
    const columns = options.map((name, index) => {
      const header = document.createElement("th");
      header.scope = "col";
      header.id = "trial-condition-" + index;
      header.textContent = name;
      headRow.append(header);
      const cells = rows.map((row) => {
        const cell = row.insertCell();
        cell.headers = header.id + " " + row.cells[0].id;
        return cell;
      });
      return { header, cells };
    });

    return function update(states) {
      const count = states.filter(({ note }) => note?.observation).length;
      section.hidden = count < 2;
      heading.textContent = count > 2 ? "Denemelerim yan yana" : "İki denemem yan yana";
      section.style.setProperty("--trial-count", Math.max(count, 2));
      columns.forEach(({ header, cells }, index) => {
        const note = states[index].note;
        const visible = !section.hidden && Boolean(note?.observation);
        header.hidden = !visible;
        cells.forEach((cell, rowIndex) => {
          const field = rows[rowIndex].dataset.field;
          const value = visible ? note[field] || "Henüz gözlem yazmadın." : "";
          cell.hidden = !visible;
          if (cell.textContent !== value) cell.textContent = value;
          cell.classList.toggle("unwritten", visible && field === "reflection" && !note.reflection);
        });
      });
    };
  }

  function comparisonComment(form, slug, title, states, refreshTrials) {
    const store = window.AcelyaComparisonNotes;
    if (!store) return () => {}; // Önceki çevrimdışı kabuk karşılaştırma kaydını tanımayabilir.
    const { conclusion, evidence } = form.elements;
    const button = form.querySelector("button");
    const link = form.querySelector("a");
    const message = form.querySelector('[role="status"]');
    const temporary = new Map();
    let pair = "", editing = false;
    const history = form.parentElement.querySelector(".history-slot");
    const historyLink = form.parentElement.querySelector(".history-notebook");
    const repeatHint = form.parentElement.querySelector(".repeat-hint");
    let displayedHistory = "";
    history.addEventListener("acelya-change-saved", () => {
      historyLink.hidden = false;
    });

    function updateHistory(note) {
      if (!store.previous || !window.AcelyaHistoryView) return;
      const current = { slug, id: pair, note };
      const change = note && store.readChange?.(slug, pair);
      let prior = null;
      if (change) prior = { slug, id: change.previous.id, note: change.previous };
      else if (note) {
        const entries = store.list(slug).filter(entry => !temporary.has(entry.id));
        for (const [id, cached] of temporary) entries.push({ slug, id, note: cached });
        prior = store.previous(current, entries);
      }
      history.hidden = !prior;
      repeatHint.hidden = !note || Boolean(prior);
      historyLink.hidden = !change;
      if (prior) historyLink.href = "defterim.html#" + slug + "-" + pair;
      else historyLink.removeAttribute("href");
      if (!prior) {
        displayedHistory = "";
        history.replaceChildren();
        return;
      }
      const before = change?.previous || prior.note;
      const after = change?.current || note;
      const content = JSON.stringify([prior.id, pair, before.conclusion, before.evidence, after.conclusion, after.evidence, change?.text]);
      if (content === displayedHistory) return;
      displayedHistory = content;
      const focus = form.getRootNode().activeElement;
      const focused = history.contains(focus) && focus.id;
      const selection = focused && focus instanceof HTMLTextAreaElement && [focus.selectionStart, focus.selectionEnd];
      history.replaceChildren(window.AcelyaHistoryView.create(slug, prior, current, change));
      if (focused) {
        const restored = form.getRootNode().getElementById(focused);
        restored?.focus({ preventScroll: true });
        if (restored && selection) restored.setSelectionRange(...selection);
      }
    }

    function trials() {
      return states.filter(({ note }) => note?.observation).map(({ note }) => ({
        trial: note.trial, condition: note.condition, answer: note.answer,
        observation: note.observation, reflection: note.reflection || "",
      }));
    }

    function update(reload = false) {
      const id = store.id(trials());
      if (id === pair && !reload) return;
      if (id !== pair) {
        pair = id;
        editing = false;
        message.textContent = "";
        conclusion.setCustomValidity("");
        evidence.setCustomValidity("");
      }
      form.hidden = !id;
      const note = id && (temporary.get(id) || store.read(slug, id));
      if (!editing) {
        conclusion.value = note?.conclusion || "";
        evidence.value = note?.evidence || "";
      }
      button.textContent = note ? "Yorumumu güncelle" : "Yorumumu kaydet";
      link.hidden = !note || temporary.has(id);
      if (!link.hidden) link.href = "defterim.html#" + slug + "-" + id;
      else link.removeAttribute("href");
      updateHistory(note);
    }

    form.addEventListener("input", ({ target }) => {
      target.setCustomValidity("");
      editing = true;
      message.textContent = "";
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!pair) return;
      for (const field of [conclusion, evidence]) {
        if (!field.value.trim()) {
          field.setCustomValidity(field === conclusion ? "Vardığın sonucu yaz." : "Sonucunu destekleyen gözlemi yaz.");
          field.reportValidity();
          return;
        }
      }
      // Sekmeler arası bildirim henüz gelmediyse yazılan yorumu başka kanıta bağlama.
      const compared = trials();
      refreshTrials();
      if (JSON.stringify(compared) !== JSON.stringify(trials())) {
        message.textContent = "Denemeler değişti. Yorumu kaydetmeden önce karşılaştırmayı yeniden incele.";
        return;
      }
      const note = { title, trials: compared, conclusion: conclusion.value.trim(),
        evidence: evidence.value.trim(), savedAt: Date.now() };
      try {
        store.save(slug, note);
        temporary.delete(pair);
        message.textContent = "Yorumun ve dayandığı iki deneme defterine kaydedildi.";
      } catch {
        temporary.set(pair, note);
        message.textContent = "Tarayıcı kalıcı kayda izin vermedi. Yorumun bu sayfada açık.";
      }
      editing = false;
      update(true);
    });
    window.addEventListener("storage", (event) => {
      if (pair && (!event.key || event.key.startsWith(store.key(slug, "")) || event.key === store.changeKey?.(slug, pair))) {
        update(true);
        if (!event.key || event.key === store.key(slug, pair))
          message.textContent = editing ? "Defterdeki kayıt değişti. Yazdığın taslak burada açık." : "";
      }
    });
    return update;
  }

  // Gözlem yazarken tek bir ara kareye bakmak ana oynatıcıyı ve deneme kaydını değiştirmez.
  function momentViewer(form, drawFrame) {
    const label = form.querySelector("label");
    const original = label.textContent;
    let moment, details, canvas, tools, observer;
    function close() {
      observer?.disconnect();
      if (canvas) {
        canvas.width = canvas.height = 0;
        canvas.remove();
        canvas = tools = null;
      }
    }
    return function select(item, choice, name) {
      if (moment === item) return;
      moment = item;
      close();
      label.textContent = item?.question || original;
      if (details) details.remove();
      if (!item) return;
      const panel = document.createElement("details");
      details = panel;
      panel.className = "moment";
      const summary = document.createElement("summary");
      summary.textContent = "Ara kareye bak · %" + (item.at / 10).toLocaleString("tr-TR");
      panel.append(summary);
      label.before(panel);
      panel.addEventListener("toggle", () => {
        if (details !== panel || !panel.isConnected) return;
        if (!panel.open) return close();
        if (canvas) return;
        canvas = document.createElement("canvas");
        canvas.setAttribute("role", "img");
        canvas.setAttribute("aria-label", name + " · " + item.description);
        panel.append(canvas);
        tools = graphics(canvas.getContext("2d"));
        tools.choice = choice;
        const paint = () => {
          if (details === panel && panel.open && canvas) drawFrame(canvas, tools, item.at / 1000);
        };
        paint();
        observer = new ResizeObserver(paint);
        observer.observe(panel);
      });
    };
  }
  function predictionPanel(article, scene, rewind, drawFrame) {
    const notes = window.AcelyaExperimentNotes;
    const slug = document.body.dataset.page;
    const { options, results, label } = scene.choices;
    const form = article.querySelector(".forecast");
    const input = form.querySelector("textarea");
    const prompt = form.querySelector("label");
    const status = form.querySelector('[role="status"]');
    const save = form.querySelector("button");
    const notebook = form.querySelector("a");
    const review = article.querySelector(".forecast-review");
    const reflectionForm = review.querySelector(".reflection-form");
    const showMoment = momentViewer(reflectionForm, drawFrame);
    const reflectionInput = reflectionForm.querySelector("textarea");
    const reflectionStatus = reflectionForm.querySelector('[role="status"]');
    const reflectionSave = reflectionForm.querySelector("button");
    const reflectionLink = reflectionForm.querySelector("a");
    const comparison = article.querySelector(".comparison");
    const updateTrials = trialComparison(article.querySelector(".trial-comparison"), options);
    const nextCondition = review.querySelector(".next-condition");
    const radios = article.querySelectorAll(".scenarios input");
    const states = options.map((condition) => {
      // Kayıt adı şıkların sırasına bağlı değildir ve belge bağlantılarında güvenle kullanılır.
      const id = "gorsel-" + Array.from(condition, (char) => char.codePointAt(0).toString(36)).join("-");
      const note = notes.read(slug, id);
      return { id, note, persisted: Boolean(note), draft: null, reflectionDraft: null };
    });
    const requested = options.indexOf(new URL(location.href).searchParams.get("kosul"));
    const lastSaved = states.reduce(
      (best, entry, index) => ((entry.note?.savedAt || 0) > (states[best].note?.savedAt || 0) ? index : best),
      0,
    );
    let selected = requested < 0 ? lastSaved : requested;
    const updateComment = comparisonComment(article.querySelector(".comparison-comment"), slug, scene.title, states, () => {
      states.forEach((entry, index) => { if (entry.persisted) refresh(entry, index); });
    });

    function showTrials() {
      updateTrials(states);
      updateComment();
      const next = states.findIndex((entry, index) => index !== selected && !entry.note?.observation);
      nextCondition.hidden = !states[selected].note?.observation || next < 0;
      if (!nextCondition.hidden) {
        nextCondition.textContent = "“" + options[next] + "” koşulunu da dene";
        nextCondition.value = String(next);
      }
    }
    nextCondition.addEventListener("click", () => {
      const radio = radios[Number(nextCondition.value)];
      radio.click();
      radio.focus();
    });

    function updatePrompt() {
      const digest = window.ACELYA_DIGEST?.[slug];
      const question = digest?.predict;
      showMoment(states[selected].note?.observation ? digest?.moments?.[options[selected]] : undefined,
        selected, options[selected]);
      prompt.textContent = "“" + options[selected] + "” " +
        (question ? "· " + question : "koşulunda ne görmeyi bekliyorsun?");
    }
    // Çizim paketi ve ders metni birbirinden bağımsız yüklenir. Taslağa dokunma.
    if (!window.ACELYA_DIGEST?.[slug]) {
      window.addEventListener("acelya-digest-ready", updatePrompt, { once: true });
    }

    function show(message) {
      const { id, note, persisted, draft } = states[selected];
      updatePrompt();
      const answer = draft ?? note?.answer ?? "";
      if (input.value !== answer) input.value = answer;
      input.setCustomValidity("");
      save.textContent = note ? "Tahminimi güncelle" : "Tahminimi kaydet";
      notebook.hidden = !persisted;
      notebook.href = "defterim.html#" + slug + "-" + id;
      status.textContent =
        message ??
        (note
          ? note.observation
            ? "Sonucu tahmininle karşılaştırabilirsin."
            : "Tahminin hazır. Animasyonu oynat veya adımlarla son kareye ilerle."
          : "");
      review.hidden = !note?.observation;
      review.querySelector(".own").textContent = note?.observation ? note.answer : "";
      review.querySelector(".observed").textContent = note?.observation || "";
      review.querySelector("h3").textContent = "Tahminim ve sonuç · " + options[selected];
      const reflection = states[selected].reflectionDraft ?? note?.reflection ?? "";
      if (reflectionInput.value !== reflection) reflectionInput.value = reflection;
      reflectionInput.setCustomValidity("");
      reflectionSave.textContent = note?.reflection ? "Gözlemimi güncelle" : "Gözlemimi kaydet";
      reflectionLink.href = notebook.href;
      reflectionLink.hidden = !persisted || !note?.reflection;
      reflectionStatus.textContent = "";

      if (comparison) {
        comparison.hidden = Boolean(note && !note.observation);
        if (comparison.hidden) comparison.open = false;
      }
      showTrials();
    }

    function nextSavedAt() {
      return Math.max(Date.now(), ...states.map(({ note }) => (note?.savedAt ?? 0) + 1));
    }

    function persist(entry, note) {
      try {
        entry.note = notes.save(slug, entry.id, note);
        entry.persisted = true;
      } catch {
        entry.note = note;
        entry.persisted = false;
      }
    }

    input.addEventListener("input", () => {
      states[selected].draft = input.value;
      input.setCustomValidity("");
      status.textContent = "";
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const answer = input.value.trim();
      if (!answer) {
        input.setCustomValidity("Tahminini yaz.");
        input.reportValidity();
        return;
      }
      const entry = states[selected];
      if (entry.persisted) refresh(entry, selected);
      const prior = entry.note;
      const previousReflection =
        prior?.observation && prior.reflection
          ? { answer: prior.answer, observation: prior.observation, reflection: prior.reflection }
          : prior?.previousReflection;
      const savedAt = nextSavedAt();
      persist(entry, {
        title: scene.title,
        prompt: label,
        condition: options[selected],
        first: prior?.first || answer,
        ...(previousReflection ? { previousReflection } : {}),
        answer,
        observation: "",
        explanation: "",
        savedAt,
        trial: savedAt.toString(36) + "-" + Math.random().toString(36).slice(2),
      });
      entry.draft = null;
      entry.reflectionDraft = null;
      rewind();
      show(
        entry.persisted
          ? "Tahminin defterine kaydedildi. Animasyonu oynat veya son adıma geç."
          : "Tarayıcı kayda izin vermedi. Tahminini bu sayfada animasyonla karşılaştırabilirsin.",
      );
    });

    reflectionInput.addEventListener("input", () => {
      states[selected].reflectionDraft = reflectionInput.value;
      reflectionInput.setCustomValidity("");
      reflectionStatus.textContent = "";
    });
    reflectionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const entry = states[selected];
      const trial = entry.note?.trial;
      if (!entry.note?.observation) return;
      const reflection = reflectionInput.value.trim();
      if (!reflection) {
        reflectionInput.setCustomValidity("Animasyonda fark ettiğin ayrıntıyı yaz.");
        reflectionInput.reportValidity();
        return;
      }
      if (entry.persisted) refresh(entry, selected);
      if (entry.note?.trial !== trial) {
        status.textContent = "Bu koşulda başka bir deneme açıldı. Gözlem yazmadan önce yeni sonucu izle.";
        return;
      }
      persist(entry, { ...entry.note, reflection, savedAt: nextSavedAt() });
      entry.reflectionDraft = null;
      show();
      reflectionStatus.textContent = entry.persisted
        ? "Gözlemin bu koşuldaki tahmininle birlikte defterine kaydedildi."
        : "Gözlemin bu sayfada. Tarayıcı kalıcı kayda izin vermedi.";
    });

    function refresh(entry, index) {
      let current;
      try {
        current = notes.read(slug, entry.id, true);
      } catch {
        return;
      }
      if (!current && !entry.persisted) return;
      if (
        current?.trial === entry.note?.trial &&
        current?.observation === entry.note?.observation &&
        current?.reflection === entry.note?.reflection
      )
        return;
      const differentTrial = current?.trial !== entry.note?.trial;
      if (differentTrial) entry.reflectionDraft = null;
      entry.note = current;
      entry.persisted = Boolean(current);
      if (index === selected) {
        if (differentTrial) rewind();
        show();
      } else showTrials();
    }
    window.addEventListener("storage", (event) => {
      if (!event.key || event.key.startsWith("acelya-deney-tahmini-v1:" + slug + ":gorsel-"))
        states.forEach(refresh);
    });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) {
        states.forEach(refresh);
        updateComment(true);
      }
    });

    show();
    return {
      initial: selected,
      initialPosition: states[selected].note?.observation ? 1 : 0,
      select(index) {
        const fromCompletedTrial = Boolean(states[selected].note?.observation);
        selected = index;
        const note = states[index].note;
        if (!note?.observation && (note || fromCompletedTrial)) rewind();
        show();
      },
      finish() {
        const entry = states[selected];
        if (!entry.note || entry.note.observation || !results?.[selected]) return;
        // Eski oynatım diğer sekmenin yeni denemesini veya gözlemini değiştirmesin.
        const trial = entry.note.trial;
        if (entry.persisted) refresh(entry, selected);
        if (entry.note?.trial !== trial || entry.note.observation) return;
        const observed = { ...entry.note, observation: results[selected] };
        persist(entry, observed);
        show(
          entry.persisted
            ? "Animasyon tamamlandı. Tahminin ve sonuç aşağıda, ayrıca defterinde."
            : "Tahminin ve sonuç aşağıda. Tarayıcı bu karşılaştırmayı kalıcı olarak saklayamadı.",
        );
      },
    };
  }

  function mount(scene) {
    if (document.getElementById("gorsel-anlatim")) return;
    const host = document.createElement("acelya-sahne");
    host.id = "gorsel-anlatim";
    host.setAttribute("role", "region");
    host.setAttribute("aria-label", scene.title);
    host.style.cssText =
      "display:block;box-sizing:border-box;clear:both;width:100%;max-width:1140px;min-width:0;margin:1.25rem auto;scroll-margin-top:calc(var(--topbar-h) + 12px);";
    const shadow = host.attachShadow({ mode: "open" });
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = new URL("player.css", root);
    const main = document.querySelector("main") || document.querySelector(".app-content");
    const simple = document.querySelector(
      ".olcum-bench,.cevre-lab,.insan-lab,#karsilastirma.compare-lab,main.compare-lab #karsilastirma",
    );
    if (simple) simple.before(host);
    else if (main?.querySelector(":scope > .lesson-intro"))
      main.querySelector(":scope > .lesson-intro").after(host);
    else if (main) main.append(host);
    else document.body.append(host);
    shadow.append(style);
    const article = document.createElement("div");
    article.className = "exhibit";
    article.innerHTML = `<div class="stage"><div class="heading"><h2></h2><p></p></div>
      <div class="scenarios"></div>
      <div class="film"><div class="jacket"><div class="window"><div class="frame"><canvas role="img"></canvas></div></div>
      <div class="transport"><button type="button" class="play"><span class="symbol" aria-hidden="true"></span><span class="verb"></span></button>
      <input type="range" class="time" min="0" max="1000" step="1" value="0" aria-label="Anlatımın ilerleyişi">
      <label class="rate">Hız <select aria-label="Oynatma hızı"></select></label>
      <button class="zoom" type="button" aria-pressed="false">Büyüt</button></div></div>
      <div class="chapters" role="group" aria-label="Anlatım adımları"></div>
      <div class="caption"><span class="marker" aria-hidden="true"></span><p></p></div></div>
      <form class="forecast"><label for="forecast-answer"></label>
      <textarea id="forecast-answer" rows="2" required></textarea>
      <div class="forecast-actions"><button type="submit">Tahminimi kaydet</button><a hidden>Defterimde aç</a></div>
      <p role="status"></p></form></div>
      <section class="forecast-review" aria-labelledby="forecast-heading" hidden><h3 id="forecast-heading"></h3>
      <dl><div><dt>Tahminim</dt><dd class="own"></dd></div><div><dt>Animasyondaki sonuç</dt><dd class="observed"></dd></div></dl>
      <form class="reflection-form"><label for="reflection-answer">Hangi ayrıntı tahminini destekledi veya fikrini değiştirdi?</label>
      <textarea id="reflection-answer" rows="2" required></textarea>
      <div class="forecast-actions"><button type="submit">Gözlemimi kaydet</button><a hidden>Gözlemimi defterde aç</a></div>
      <p role="status"></p></form><button type="button" class="next-condition" hidden></button></section>
      <section class="trial-comparison" aria-labelledby="trial-compare-heading" hidden>
      <h3 id="trial-compare-heading">İki denemem yan yana</h3>
      <table aria-labelledby="trial-compare-heading" role="table"><thead role="rowgroup"><tr role="row"><td class="corner" aria-hidden="true"></td></tr></thead>
      <tbody role="rowgroup">
      <tr role="row" data-field="answer"><th scope="row" id="trial-prediction">Tahminim</th></tr>
      <tr role="row" data-field="observation"><th scope="row" id="trial-outcome">Animasyondaki sonuç</th></tr>
      <tr role="row" data-field="reflection"><th scope="row" id="trial-reflection">Kendi gözlemim</th></tr></tbody></table>
      <form class="comparison-comment" hidden>
      <div class="comment-fields">
      <div><label for="comparison-conclusion">İki koşulu karşılaştırınca hangi sonuca vardın?</label>
      <textarea name="conclusion" id="comparison-conclusion" rows="3" required></textarea></div>
      <div><label for="comparison-evidence">Bu sonucu hangi gözleme dayandırıyorsun?</label>
      <textarea name="evidence" id="comparison-evidence" rows="3" required></textarea></div></div>
      <div class="forecast-actions"><button type="submit">Yorumumu kaydet</button><a hidden>Yorumumu defterde aç</a></div>
      <p role="status"></p></form>
      <p class="repeat-hint" hidden>Yorumunun nasıl değiştiğini görmek için iki koşulda da tahminini yeniden kaydet, animasyonları izle ve yeni yorumunu yaz.</p>
      <div class="history-slot" hidden></div><a class="history-notebook" hidden>Değişim notumu defterde aç</a></section>`;
    shadow.append(article);
    const find = (s) => article.querySelector(s);
    find("h2").textContent = scene.title;
    const introduction = find(".heading p");
    if (scene.steps.some((s) => s.text === scene.lead)) introduction.remove();
    else introduction.textContent = scene.lead;
    const surface = find("canvas"),
      ctx = surface.getContext("2d"),
      g = graphics(ctx);
    const rail = find(".time"),
      play = find(".play"),
      zoom = find(".zoom"),
      view = find(".window");
    let position = 0,
      playing = false,
      frame = 0,
      last = 0,
      chapter = -1;
    let prediction;
    const speed = find(".rate select");
    let rate = preferredRate();
    const length = scene.duration || 18000;
    // Karşılaştırma çizimleri sessiz kalır. Yalnızca ana oynatıcı ses üretir.
    const sound = scene.sound?.(rail, () => ({ playing, position, rate, choice: g.choice, length }));
    for (const value of rates) {
      speed.add(new Option(value.toLocaleString("tr-TR") + "×", String(value)));
    }
    speed.value = String(rate);
    speed.addEventListener("change", () => {
      rate = Number(speed.value);
      sound?.sync();
      try {
        localStorage.setItem(rateKey, speed.value);
      } catch {
        /* Bu derste tercih kullanılmaya devam eder. */
      }
    });
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const stepButtons = scene.steps.map((s, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = s.title;
      btn.addEventListener("click", () => {
        stop();
        seek(i === scene.steps.length - 1 ? 1 : (i + 0.45) / scene.steps.length);
        state();
      });
      find(".chapters").append(btn);
      return btn;
    });
    if (scene.choices) {
      const field = document.createElement("fieldset"),
        legend = document.createElement("legend");
      legend.textContent = scene.choices.label;
      field.append(legend);
      let resultList;
      scene.choices.options.forEach((name, i) => {
        const label = document.createElement("label"),
          radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "kosul";
        radio.checked = i === 0;
        radio.addEventListener("change", () => {
          g.choice = i;
          sound?.sync();
          prediction?.select(i);
          updateCaption();
          if (resultList)
            [...resultList.children].forEach((row, j) => {
              row.classList.toggle("selected", j === i);
              row.setAttribute("aria-current", String(j === i));
            });
          paint();
        });
        label.append(radio, document.createTextNode(name));
        field.append(label);
      });
      find(".scenarios").append(field);
      if (scene.choices.results) {
        const details = document.createElement("details");
        details.className = "comparison";
        const summary = document.createElement("summary");
        summary.textContent = "Sonuçları karşılaştır";
        resultList = document.createElement("dl");
        scene.choices.options.forEach((name, i) => {
          const row = document.createElement("div");
          const term = document.createElement("dt");
          const result = document.createElement("dd");
          term.textContent = name;
          result.textContent = scene.choices.results[i];
          row.classList.toggle("selected", i === 0);
          row.setAttribute("aria-current", String(i === 0));
          row.append(term, result);
          resultList.append(row);
        });
        const scrub = document.createElement("label");
        scrub.className = "compare-time";
        const caption = document.createElement("span");
        const slider = document.createElement("input");
        slider.type = "range";
        slider.min = "0";
        slider.max = "100";
        slider.value = "100";
        slider.setAttribute("aria-label", "İki koşulu birlikte ilerlet");
        scrub.append(caption, slider);
        details.append(summary, scrub, resultList);
        article.append(details);
        // Karşılaştırmada zaman ana sahneden bağımsızdır. Deftere bir sonuç yazmaz.
        // Kapalı panellerde iOS için iki ek çizim yüzeyi ayırma.
        let previews;
        function compare() {
          if (!details.open || details.hidden) return;
          if (!previews) {
            previews = Array.from(resultList.children, (row, i) => {
              const canvas = document.createElement("canvas");
              canvas.setAttribute("role", "img");
              row.querySelector("dd").prepend(canvas);
              const tools = graphics(canvas.getContext("2d"));
              tools.choice = i;
              return { canvas, tools };
            });
          }
          const at = slider.valueAsNumber / 100;
          const index = Math.min(scene.steps.length - 1, Math.floor(scene.steps.length * at));
          const step = scene.steps[index];
          caption.textContent = "İki koşulu birlikte ilerlet · %" + slider.value;
          slider.setAttribute("aria-valuetext", step.title + " · %" + slider.value);
          previews.forEach(({ canvas, tools }, i) => {
            const text = scene.choices.captions?.[i]?.[index] || step.text;
            canvas.setAttribute("aria-label", scene.choices.options[i] + " · " + text);
            drawFrame(canvas, tools, at);
          });
        }
        const resized = new ResizeObserver(compare);
        slider.addEventListener("input", compare);
        details.addEventListener("toggle", () => {
          if (details.open) {
            compare();
            resized.observe(resultList);
          } else {
            resized.disconnect();
            previews?.forEach(({ canvas }) => {
              canvas.width = canvas.height = 0;
              canvas.remove();
            });
            previews = null;
          }
        });
      }
    }
    // Çevrimdışı bir derste önceki sürümün çizim paketi hâlâ saklı olabilir.
    if (scene.choices?.results) {
      prediction = predictionPanel(article, scene, () => {
        stop();
        seek(0);
        state();
      }, drawFrame);
      g.choice = prediction.initial;
      const radios = find(".scenarios").querySelectorAll("input");
      radios[g.choice].checked = true;
      if (g.choice !== 0) {
        const rows = article.querySelectorAll(".comparison dl > div");
        rows.forEach((row, index) => {
          row.classList.toggle("selected", index === g.choice);
          row.setAttribute("aria-current", String(index === g.choice));
        });
      }
    } else find(".forecast").hidden = true;
    function paint() {
      drawFrame(surface, g, position);
    }
    function drawFrame(surface, g, position) {
      const ctx = g.ctx;
      const width = surface.getBoundingClientRect().width;
      if (!width) return;
      const pixels = Math.min(devicePixelRatio || 1, 2) * width;
      const w = Math.max(2, Math.round(pixels / 2) * 2);
      if (surface.width !== w || surface.height !== w / 2) {
        surface.width = w;
        surface.height = w / 2;
      }
      ctx.setTransform(w / 800, 0, 0, w / 800, 0, 0);
      ctx.clearRect(0, 0, 800, 400);
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      try {
        scene.draw(g, position);
      } finally {
        ctx.restore();
      }
    }
    function updateCaption() {
      const step = scene.steps[chapter];
      const text = scene.choices?.captions?.[g.choice]?.[chapter] || step.text;
      find(".caption p").textContent = text;
      const condition = scene.choices?.options[g.choice];
      const outcome = position === 1 && scene.choices?.results?.[g.choice];
      surface.setAttribute(
        "aria-label",
        [scene.title, condition, step.title, text, outcome].filter(Boolean).join(". "),
      );
    }
    function seek(value) {
      const wasAtEnd = position === 1;
      position = clamp(value);
      rail.value = Math.round(position * 1000);
      const index = Math.min(scene.steps.length - 1, Math.floor(position * scene.steps.length));
      if (chapter !== index) {
        chapter = index;
        stepButtons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
        updateCaption();
      } else if (wasAtEnd !== (position === 1)) updateCaption();
      rail.setAttribute("aria-valuetext", scene.steps[index].title + " · %" + Math.round(position * 100));
      rail.style.setProperty("--progress", position * 100 + "%");
      paint();
      if (position === 1) prediction?.finish();
    }
    function state() {
      const label = playing ? "Duraklat" : position >= 1 ? "Yeniden oynat" : "Oynat";
      find(".verb").textContent = label;
      play.setAttribute("aria-label", label);
      play.dataset.playing = String(playing);
    }
    function stop() {
      playing = false;
      sound?.stop();
      cancelAnimationFrame(frame);
      last = 0;
      state();
    }
    function tick(now) {
      if (!playing) return;
      if (last && now - last < 32) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const elapsed = last ? Math.min(100, now - last) : 0;
      last = now;
      seek(sound?.position() ?? position + (elapsed * rate) / length);
      if (position >= 1) {
        stop();
        return;
      }
      frame = requestAnimationFrame(tick);
    }
    function start() {
      if (playing) return;
      if (position >= 1) seek(0);
      playing = true;
      sound?.sync();
      last = 0;
      state();
      frame = requestAnimationFrame(tick);
    }
    play.addEventListener("click", () => (playing ? stop() : start()));
    rail.addEventListener("input", () => {
      stop();
      seek(Number(rail.value) / 1000);
      state();
    });
    zoom.addEventListener("click", () => {
      const expanded = zoom.getAttribute("aria-pressed") !== "true";
      zoom.setAttribute("aria-pressed", String(expanded));
      zoom.textContent = expanded ? "Sığdır" : "Büyüt";
      view.classList.toggle("zoomed", expanded);
      view.tabIndex = expanded ? 0 : -1;
      if (expanded) {
        view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2;
      }
      paint();
    });
    // Oyunların belge düzeyindeki kısayolları, oynatıcı odaktayken çalışmamalı.
    // Yazarken dersin oyun kısayolları harfleri ve boşlukları tüketmesin.
    for (const kind of ["keydown", "keypress", "keyup"]) {
      shadow.addEventListener(kind, (event) => {
        if (event.target instanceof HTMLTextAreaElement) event.stopPropagation();
      });
    }
    shadow.addEventListener("keydown", (e) => {
      if ([" ", "Enter", "Home", "End", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
        e.stopPropagation();
    });
    shadow.addEventListener("keyup", (e) => {
      if ([" ", "Enter", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
        e.stopPropagation();
    });
    // Giriş yüklenirken tuval yeni yerine taşınır. WebKit'in geçici ölçüleri
    // tekrar işlemesini önlemek için yerleşimden sonra izlemeye başla.
    function watchSize() {
      requestAnimationFrame(() => {
        new ResizeObserver(() => requestAnimationFrame(paint)).observe(surface);
      });
    }
    if (document.readyState === "complete") watchSize();
    else window.addEventListener("load", watchSize, { once: true });
    new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) stop();
      },
      { threshold: 0.18 },
    ).observe(surface);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stop();
    });
    reduce.addEventListener("change", () => {
      if (reduce.matches) stop();
    });
    style.addEventListener("load", paint);
    seek(prediction?.initialPosition || 0);
    state();
    host.dataset.ready = "true";
    if (location.hash === "#gorsel-anlatim")
      requestAnimationFrame(() => host.scrollIntoView({ block: "start" }));
  }
  window.AcelyaScenes = Object.freeze({
    register(scenes) {
      const scene = scenes[document.body.dataset.page];
      if (scene) mount(scene);
    },
  });
})();
