/**
 * Açelya — ders akışı
 * Sayfanın kendi uygulamasını, animasyonu ve shared/digest/<slug>.js
 * içeriğini bir araya getirir. Eski bölüm ve etkinlik adresleri korunur.
 *
 * Veri dosyası biçimi:
 *   window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
 *   window.ACELYA_DIGEST["slug"] = { ...docs/icerik-rehberi.md'deki şema... };
 */
(function () {
  "use strict";

  const QUIZ_KEY = "acelya-digest-quiz-v1";
  const ALLOWED_TAGS = new Set([
    "p", "strong", "em", "b", "i", "sup", "sub", "code", "kbd", "var", "br",
    "span", "small", "ul", "ol", "li", "a", "mark",
  ]);

  let pageId = "";
  let speech = null;

  /* ── Yardımcılar ── */
  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Yazar HTML'ini güvenli alt kümeye indirger (yalnız biçimleme etiketleri).
  function sanitize(html) {
    const doc = new DOMParser().parseFromString(`<div>${String(html ?? "")}</div>`, "text/html");
    const root = doc.body.firstElementChild;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) return;
        if (child.nodeType !== Node.ELEMENT_NODE) {
          child.remove();
          return;
        }
        const tag = child.tagName.toLowerCase();
        if (!ALLOWED_TAGS.has(tag)) {
          const text = doc.createTextNode(child.textContent || "");
          child.replaceWith(text);
          return;
        }
        Array.from(child.attributes).forEach((attr) => {
          const name = attr.name.toLowerCase();
          const keep =
            (tag === "a" && name === "href" && /^(https?:\/\/|[a-z0-9+-]+\.html(#.*)?$|#)/i.test(attr.value)) ||
            (name === "class" && /^[a-z0-9 _-]+$/i.test(attr.value));
          if (!keep) child.removeAttribute(attr.name);
        });
        if (tag === "a" && /^https?:/i.test(child.getAttribute("href") || "")) {
          child.setAttribute("target", "_blank");
          child.setAttribute("rel", "noopener noreferrer");
        }
        walk(child);
      });
    };
    walk(root);
    return root.innerHTML;
  }

  function paragraphs(value) {
    const list = Array.isArray(value) ? value : [value];
    return list
      .filter(Boolean)
      .map((item) => (/^\s*<(p|ul|ol)\b/i.test(item) ? sanitize(item) : `<p>${sanitize(item)}</p>`))
      .join("");
  }

  function textOf(html) {
    const div = document.createElement("div");
    div.innerHTML = sanitize(html);
    return div.textContent || "";
  }

  function readJSON(key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || "null");
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Depolama kapalıysa ilerleme yalnızca bu oturumda kalır.
    }
  }

  /* ── Bölüm üreticileri ── */
  function sectionHead(id, title, note) {
    return `
      <div class="digest-section-head">
        <h3 id="${esc(id)}-baslik">${esc(title)}</h3>
        ${note ? `<small>${sanitize(note)}</small>` : ""}
      </div>`;
  }

  function renderStory(d) {
    if (!d.story?.length) return "";
    return `
      <section class="digest-section" id="defter-hikaye" aria-labelledby="defter-hikaye-baslik" tabindex="-1">
        ${sectionHead("defter-hikaye", "İşin arka planı")}
        <div class="digest-story">${paragraphs(d.story)}</div>
      </section>`;
  }

  function renderDetail(item) {
    const formula = item.formula ? `<div class="digest-formula">${sanitize(item.formula)}${
      item.formulaNote ? `<small>${sanitize(item.formulaNote)}</small>` : ""
    }</div>` : "";
    if (!item.further) return formula;
    return `${item.advancedFormula ? "" : formula}
      <details class="reading-further">
        <summary>${esc(item.more || "Ayrıntıyı incele")}</summary>
        ${paragraphs(item.further)}
        ${item.advancedFormula ? formula : ""}
      </details>`;
  }

  function renderCore(d) {
    if (!d.core?.length) return "";
    const cards = d.core
      .map(
        (item, i) => `
        <article class="digest-card">
          <span class="digest-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
          <h4>${sanitize(item.heading)}</h4>
          <div class="digest-body">${paragraphs(item.body)}</div>
          ${renderDetail(item)}
        </article>`,
      )
      .join("");
    return `
      <section class="digest-section" id="defter-kavramlar" aria-labelledby="defter-kavramlar-baslik" tabindex="-1">
        ${sectionHead("defter-kavramlar", "Temel kavramlar")}
        <div class="digest-core">${cards}</div>
      </section>`;
  }

  function renderLab(d) {
    const exps = d.lab?.experiments || [];
    if (!exps.length) return "";
    const cards = exps.map(e => {
      const id = e.id || window.AcelyaExperimentNotes.anchor(e.title);
      return `
        <article class="digest-card digest-exp" id="${esc(id)}" tabindex="-1">
          <h4>${sanitize(e.title)}</h4>
          <div class="digest-exp-layout">
            <div class="digest-exp-question">
              <p class="digest-phase">Tahmin et</p>
              <p>${sanitize(e.predict)}</p>
              <details class="digest-prediction">
                <summary>Tahminimi yaz</summary>
                <form>
                  <label for="${esc(id)}-yanit">Tahminin veya yorumun</label>
                  <textarea id="${esc(id)}-yanit" required maxlength="1600" rows="3"></textarea>
                  <button type="submit" class="digest-btn">Kaydet ve karşılaştır</button>
                  <p class="digest-note-status" role="status"></p>
                </form>
              </details>
            </div>
            <div class="digest-exp-activity">
              <p class="digest-phase">Dene</p>
              <p>${sanitize(e.do)}</p>
              <details class="digest-evidence">
                <summary>Gözlemi ve açıklamayı aç</summary>
                <blockquote class="digest-own-answer" hidden></blockquote>
                <dl>
                  <dt data-step="observe">Gözlem</dt><dd>${sanitize(e.observe)}</dd>
                  <dt data-step="explain">Açıklama</dt><dd>${sanitize(e.explain)}</dd>
                </dl>
                <a class="digest-note-link" hidden>Defterimde aç</a>
              </details>
            </div>
          </div>
        </article>`;
    }).join("");
    return `
      <section class="digest-section" id="defter-laboratuvar" aria-labelledby="defter-laboratuvar-baslik" tabindex="-1">
        ${sectionHead("defter-laboratuvar", "Tahmin et ve dene")}
        ${d.lab.intro ? `<p class="digest-lab-intro">${sanitize(d.lab.intro)}</p>` : ""}
        <div class="digest-lab">${cards}</div>
      </section>`;
  }

  function renderWow(d) {
    if (!d.wow?.length) return "";
    const cards = d.wow
      .map((w) => `<article class="digest-card"><h4>${sanitize(w.title)}</h4><p>${sanitize(w.body)}</p></article>`)
      .join("");
    return `
      <section class="digest-section" id="defter-vay" aria-labelledby="defter-vay-baslik" tabindex="-1">
        ${sectionHead("defter-vay", "Gözden kaçan ayrıntılar")}
        <div class="digest-wow">${cards}</div>
      </section>`;
  }

  function renderWorked(d) {
    const w = d.worked;
    if (!w?.steps?.length) return "";
    return `
      <section class="digest-section digest-worked" id="defter-ornek" aria-labelledby="defter-ornek-baslik" tabindex="-1">
        ${sectionHead("defter-ornek", "Çözümlü örnek", w.title || "")}
        <p class="digest-prompt">${sanitize(w.prompt)}</p>
        <div class="digest-solution-progress">
          <progress max="${w.steps.length}" value="0" aria-label="Açılan çözüm adımları"></progress>
          <span role="status">0 / ${w.steps.length} adım</span>
        </div>
        <ol class="digest-steps" id="ornek-cozum-adimlari">${w.steps.map(s => `<li hidden tabindex="-1">${sanitize(s)}</li>`).join("")}</ol>
        ${w.result ? `<p class="digest-result" hidden><strong>Sonuç.</strong> ${sanitize(w.result)}</p>` : ""}
        <div class="digest-solution-actions">
          <button type="button" class="digest-btn" data-next-step aria-controls="ornek-cozum-adimlari">İlk adımı aç</button>
          <button type="button" class="digest-btn" data-all-steps aria-controls="ornek-cozum-adimlari">Tüm çözümü aç</button>
        </div>
      </section>`;
  }

  function renderMyths(d) {
    if (!d.misconceptions?.length) return "";
    const cards = d.misconceptions
      .map(
        (m) => `
        <article class="digest-card digest-myth">
          <p class="digest-myth-claim">${sanitize(m.myth)}</p>
          <p class="digest-myth-truth">${sanitize(m.truth)}</p>
        </article>`,
      )
      .join("");
    return `
      <section class="digest-section" id="defter-yanilgilar" aria-labelledby="defter-yanilgilar-baslik" tabindex="-1">
        ${sectionHead("defter-yanilgilar", "Yaygın yanılgılar")}
        <div class="digest-myths">${cards}</div>
      </section>`;
  }

  function renderGlossary(d) {
    if (!d.glossary?.length) return "";
    const items = d.glossary
      .map((g) => {
        const key = String(g.term).replace(/<[^>]+>/g, "").trim().replace(/\s+/g, "-");
        return `<div><dt id="kavram-${esc(key)}" tabindex="-1">${sanitize(g.term)}</dt><dd>${sanitize(g.definition)}</dd></div>`;
      })
      .join("");
    return `
      <section class="digest-section" id="defter-sozluk" aria-labelledby="defter-sozluk-baslik" tabindex="-1">
        ${sectionHead("defter-sozluk", "Sözlük")}
        <dl class="digest-glossary">${items}</dl>
      </section>`;
  }

  function renderBridge(d) {
    const b = d.bridge;
    if (!b?.body) return "";
    const topics = (b.topics || []).map((t) => `<li>${sanitize(t)}</li>`).join("");
    return `
      <section class="digest-section" id="defter-kopru" aria-labelledby="defter-kopru-baslik" tabindex="-1">
        ${sectionHead("defter-kopru", b.heading || "Üniversiteye köprü", "Bu fikir nereye gidiyor")}
        <div class="digest-bridge">
          ${paragraphs(b.body)}
          ${topics ? `<ul class="digest-bridge-topics">${topics}</ul>` : ""}
        </div>
      </section>`;
  }

  function quizOptionOrder(slug, questionIndex, count) {
    // Aynı soru tekrar açıldığında seçenekler yer değiştirmez.
    let seed = 2166136261;
    for (const char of `${slug}:${questionIndex}`) {
      seed = Math.imul(seed ^ char.charCodeAt(0), 16777619);
    }
    const order = Array.from({ length: count }, (_, index) => index);
    for (let i = count - 1; i > 0; i--) {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      const j = (seed >>> 0) % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  }

  function renderReasoning(d) {
    if (!d.reasoning?.length) return "";
    const cases = d.reasoning.map((item) => `
      <article class="digest-reasoning-case">
        <h5>${esc(item.title)}</h5>
        <p>${sanitize(item.example)}</p>
        <p class="digest-reasoning-prompt"><strong>${sanitize(item.prompt)}</strong></p>
        <details>
          <summary>Örnek gerekçeyi göster</summary>
          <p>${sanitize(item.model)}</p>
        </details>
      </article>`).join("");
    return `
      <div class="digest-reasoning" id="defter-gerekce">
        <h4>${d.reasoning.length === 1 ? "Gerekçeli soru" : "Gerekçeli sorular"}</h4>
        ${cases}
      </div>`;
  }

  function renderQuiz(d) {
    if (!d.quiz?.length) return "";
    const items = d.quiz
      .map(
        (q, qi) => `
        <fieldset class="digest-q" data-q="${qi}" data-answer="${Number(q.answer)}">
          <legend><span aria-hidden="true">${qi + 1}.</span>${sanitize(q.question)}</legend>
          <div class="digest-options">
            ${quizOptionOrder(d.slug || pageId, qi, q.options.length)
              .map(
                (oi) => `
              <label class="digest-option" data-opt="${oi}">
                <input type="radio" name="digest-${esc(pageId)}-q${qi}" value="${oi}">
                <span>${sanitize(q.options[oi])}</span>
              </label>`,
              )
              .join("")}
          </div>
          <p class="digest-feedback" aria-live="polite" data-explanation="${esc(q.explanation || "")}"></p>
        </fieldset>`,
      )
      .join("");
    return `
      <section class="digest-section" id="defter-sinav" aria-labelledby="defter-sinav-baslik" tabindex="-1">
        ${sectionHead("defter-sinav", "Kendini sına")}
        <div class="digest-quiz">${items}</div>
        ${renderReasoning(d)}
      </section>`;
  }

  function renderNext(d) {
    if (!d.next?.length) return "";
    const cards = d.next
      .map(
        (n) => `
        <a href="${esc(n.href)}">
          <strong>${esc(n.title)}</strong>
          <span>${sanitize(n.why)}</span>
        </a>`,
      )
      .join("");
    return `
      <section class="digest-section" id="defter-sonraki" aria-labelledby="defter-sonraki-baslik" tabindex="-1">
        ${sectionHead("defter-sonraki", "İlgili dersler")}
        <div class="digest-next">${cards}</div>
      </section>`;
  }

  function renderSources(d) {
    if (!d.sources?.length) return "";
    const items = d.sources
      .map(
        (s) => `
        <li>
          <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>
          ${s.note ? `<small>${sanitize(s.note)}</small>` : ""}
        </li>`,
      )
      .join("");
    return `
      <section class="digest-section" id="defter-kaynaklar" aria-labelledby="defter-kaynaklar-baslik" tabindex="-1">
        ${sectionHead("defter-kaynaklar", "Kaynaklar")}
        <ul class="digest-sources">${items}</ul>
      </section>`;
  }

  function render(d) {
    return `
      <div class="digest-inner">
        <div class="digest-head">
          <h2 id="kesif-defteri-baslik" tabindex="-1">Konu anlatımı<span class="visually-hidden"> · ${esc(d.title)}</span></h2>
          <div class="digest-tools">
            <button type="button" class="digest-btn digest-btn--done" id="digestDoneBtn" aria-pressed="false">Bu konuyu tamamladım</button>
            ${
              "speechSynthesis" in window
                ? '<button type="button" class="digest-btn" id="digestListenBtn" aria-pressed="false">Sesli dinle</button>'
                : ""
            }
          </div>
        </div>
        ${
          d.bigIdea
            ? `<div class="digest-idea"><span class="digest-idea-label">Ana fikir</span><p>${sanitize(d.bigIdea)}</p></div>`
            : ""
        }
        ${renderStory(d)}
        ${renderCore(d)}
        ${renderLab(d)}
        ${renderWow(d)}
        ${renderWorked(d)}
        ${renderMyths(d)}
        ${renderGlossary(d)}
        ${renderBridge(d)}
        ${renderQuiz(d)}
        ${renderNext(d)}
        ${renderSources(d)}
        <footer class="digest-foot">
          ${d.revision ? `<p>Son gözden geçirme: ${esc(d.revision)}</p>` : ""}
          <p>İlerleme yalnızca bu cihazda saklanır.</p>
        </footer>
      </div>`;
  }

  /* ── Etkileşimler ── */
  function bindExperiments(root, d) {
    const notes = window.AcelyaExperimentNotes;
    const slug = d.slug || pageId;
    const cards = [...root.querySelectorAll(".digest-exp")];
    const example = root.querySelector(".lesson-transfer");
    if (example) cards.push(example);
    cards.forEach((card, index) => {
      const transfer = card === example;
      const exp = transfer ? null : d.lab.experiments[index];
      const form = card.querySelector("form");
      const input = form.querySelector("textarea");
      const status = form.querySelector('[role="status"]');
      const editor = card.querySelector(".digest-prediction");
      const evidence = card.querySelector(transfer ? "details" : ".digest-evidence");
      const own = evidence.querySelector("blockquote");
      const link = evidence.querySelector("a.digest-note-link");
      link.href = "defterim.html#" + slug + "-" + card.id;
      const prompt = transfer ? d.transfer.prompt : textOf(exp.predict);
      let previousLink;
      let last = "";
      function display(text, persisted) {
        own.textContent = text;
        own.hidden = !text;
        link.hidden = !persisted;
        if (editor) editor.querySelector("summary").textContent = text ? "Tahminimi düzenle" : "Tahminimi yaz";
        if (transfer) evidence.querySelector("summary").textContent = text ? "Yanıtın ve gerekçe" : "Gerekçeyi gör";
      }
      function refresh() {
        const saved = notes.read(slug, card.id);
        const changed = saved?.prompt && saved.prompt !== prompt;
        const note = changed ? null : saved;
        if (changed && !previousLink) {
          previousLink = document.createElement("a");
          previousLink.href = link.href;
          previousLink.textContent = "Önceki soruyu ve yanıtımı defterde aç";
          form.after(previousLink);
        }
        if (previousLink) previousLink.hidden = !changed;
        if (input.value === last) input.value = note?.answer || "";
        last = note?.answer || "";
        display(last, Boolean(note));
      }
      refresh();
      window.addEventListener("storage", event => {
        if (!event.key || event.key.startsWith("acelya-deney-tahmini-v1:")) refresh();
      });
      window.addEventListener("pageshow", event => { if (event.persisted) refresh(); });
      input.addEventListener("input", () => { input.setCustomValidity(""); status.textContent = ""; });
      form.addEventListener("submit", event => {
        event.preventDefault();
        const answer = input.value.trim();
        if (!answer) {
          input.setCustomValidity("Tahminini veya yorumunu yaz.");
          input.reportValidity();
          return;
        }
        const note = transfer ? {
          title: "Yeni örnek", prompt, answer,
          observation: "", explanation: d.transfer.answer
        } : { title: textOf(exp.title), prompt, answer,
          observation: textOf(exp.observe), explanation: textOf(exp.explain) };
        let persisted = false;
        try {
          notes.save(slug, card.id, note);
          persisted = true;
          if (previousLink) previousLink.hidden = true;
          status.textContent = transfer ? "Yanıtın bu tarayıcıdaki defterine kaydedildi." : "Tahminin bu tarayıcıdaki defterine kaydedildi.";
        } catch { status.textContent = "Tarayıcı kayda izin vermedi. Yanıtını bu sayfada karşılaştırabilirsin."; }
        last = input.value = answer;
        display(answer, persisted);
        evidence.open = true;
        evidence.querySelector("summary").focus();
      });
    });
  }

  function bindWorked(root) {
    const worked = root.querySelector(".digest-worked");
    if (!worked) return;
    const steps = [...worked.querySelectorAll(".digest-steps li")];
    const next = worked.querySelector("[data-next-step]");
    const all = worked.querySelector("[data-all-steps]");
    const meter = worked.querySelector("progress");
    function reveal(count) {
      const previous = meter.value;
      steps.forEach((step, i) => { step.hidden = i >= count; });
      meter.value = count;
      worked.querySelector('[role="status"]').textContent = count + " / " + steps.length + " adım";
      const complete = count === steps.length;
      const result = worked.querySelector(".digest-result");
      if (result) result.hidden = !complete;
      next.hidden = complete;
      next.textContent = count ? "Sonraki adımı aç" : "İlk adımı aç";
      all.textContent = complete ? "Çözümü başa al" : "Tüm çözümü aç";
      if (count > previous) steps[previous].focus();
      else next.focus();
    }
    next.addEventListener("click", () => reveal(meter.value + 1));
    all.addEventListener("click", () => reveal(meter.value === steps.length ? 0 : steps.length));
  }

  function bindDone(root, slug) {
    const btn = root.querySelector("#digestDoneBtn");
    const progress = window.AcelyaLessonProgress;
    if (!btn || !progress) return;
    const sync = (state) => {
      const done = Boolean(state[slug]);
      btn.setAttribute("aria-pressed", String(done));
      btn.textContent = done ? "Tamamlandı" : "Bu konuyu tamamladım";
    };
    btn.addEventListener("click", () => {
      progress.set(slug, !progress.read()[slug]);
    });
    progress.subscribe(sync);
    sync(progress.read());
  }

  // Okur yalnızca ekranda açtığı çözüm adımlarını duyar. Konuşma
  // kesildiğinde geç gelen bir onend yeni bölümü başlatmamalı.
  function listenBySection(root, firstButton) {
    const engine = window.speechSynthesis;
    const status = document.createElement("span");
    status.className = "visually-hidden";
    status.setAttribute("role", "status");
    firstButton.after(status);
    let active;
    function stop() {
      if (!active) return;
      const { button, label, line } = active;
      active = null;
      line?.removeAttribute("data-speaking");
      button.textContent = label;
      button.setAttribute("aria-pressed", "false");
      engine.cancel();
    }
    function bind(parent, label, nodes, button = firstButton) {
      const block = root.querySelector(parent);
      if (!block) return;
      if (button !== firstButton) {
        button.removeAttribute("id");
        block.querySelector(".digest-section-head").append(button);
      }
      button.textContent = label;
      button.addEventListener("click", () => {
        const same = active?.button === button;
        stop();
        if (same) return;
        const lines = [...block.querySelectorAll(nodes)].filter(node => !node.hidden);
        if (!lines.length) return;
        const session = active = { button, label: button.textContent };
        button.setAttribute("aria-pressed", "true");
        button.textContent = "Durdur";
        status.textContent = "";
        const voice = engine.getVoices().find(v => /^tr/i.test(v.lang));
        function next() {
          if (session !== active) return;
          session.line?.removeAttribute("data-speaking");
          const line = session.line = lines.shift();
          if (!line || line.hidden) return stop();
          line.setAttribute("data-speaking", "");
          const utterance = new SpeechSynthesisUtterance(line.textContent.trim());
          utterance.lang = "tr-TR";
          if (voice) utterance.voice = voice;
          utterance.rate = 0.98;
          utterance.onend = next;
          utterance.onerror = () => {
            if (session !== active) return;
            stop();
            status.textContent = "Bu cihazda sesli okuma başlatılamadı.";
          };
          engine.speak(utterance);
        }
        next();
      });
    }
    bind(".reading-theory", "Ana fikri dinle", ".digest-idea p");
    bind("#defter-kavramlar", "Kavramları dinle", "h4, .digest-body p", firstButton.cloneNode());
    // Örnekteki etkileşimli şeklin kendi listesi, çözüm adımlarına dahil değil.
    const openSteps = ".digest-steps li:not([hidden])";
    bind("#defter-ornek", "Soruyu dinle", ".digest-prompt, " + openSteps + ", .digest-result:not([hidden])", firstButton.cloneNode());
    const worked = root.querySelector("#defter-ornek");
    worked?.addEventListener("click", event => {
      if (!event.target.closest("[data-next-step], [data-all-steps]")) return;
      const audio = worked.querySelector(".digest-section-head button");
      if (active?.button === audio) stop();
      audio.textContent = worked.querySelector(openSteps) ? "Soruyu ve açık adımları dinle" : "Soruyu dinle";
    });
    bind("#defter-hikaye.digest-section", "Öyküyü dinle", ".digest-story p", firstButton.cloneNode());
    root.querySelector(".reading-more")?.addEventListener("toggle", event => {
      if (!event.currentTarget.open && event.currentTarget.contains(active?.button)) stop();
    });
    document.addEventListener("click", event => {
      if (event.target.closest("[data-listen], [data-phrasing], #bell-play, #gorsel-anlatim, #vurus-dinle, #sinema-ses, #ritim-cal, #cam-dinle")) stop();
    }, true);
    window.addEventListener("pagehide", stop);
  }

  function bindListen(root, d) {
    const btn = root.querySelector("#digestListenBtn");
    if (!btn) return;
    if (d.reading) return listenBySection(root, btn);
    const text = [d.hook, d.bigIdea, ...(d.story || [])].filter(Boolean).map(textOf).join(" ");
    const stop = () => {
      window.speechSynthesis.cancel();
      speech = null;
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Sesli dinle";
    };
    btn.addEventListener("click", () => {
      if (speech) {
        stop();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "tr-TR";
      const voice = window.speechSynthesis.getVoices().find((v) => /^tr/i.test(v.lang));
      if (voice) utter.voice = voice;
      utter.rate = 0.98;
      utter.onend = stop;
      utter.onerror = stop;
      speech = utter;
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "⏹ Durdur";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    });
    window.addEventListener("pagehide", stop);
  }

  function bindQuiz(root, slug) {
    const stored = readJSON(QUIZ_KEY, {});
    root.querySelectorAll(".digest-q").forEach((fs) => {
      const answer = Number(fs.dataset.answer);
      const feedback = fs.querySelector(".digest-feedback");
      const explanation = feedback?.dataset.explanation || "";
      const options = Array.from(fs.querySelectorAll(".digest-option"));
      fs.addEventListener("change", (event) => {
        const chosen = Number(event.target.value);
        const correct = chosen === answer;
        options.forEach((o) => {
          o.classList.toggle("is-chosen", Number(o.dataset.opt) === chosen);
          o.classList.toggle("is-answer", Number(o.dataset.opt) === answer);
        });
        fs.classList.toggle("is-correct", correct);
        fs.classList.toggle("is-wrong", !correct);
        feedback.innerHTML = `<strong>${correct ? "Doğru." : "Henüz değil."}</strong>${sanitize(explanation)}`;
        const key = `${slug}:${fs.dataset.q}`;
        stored[key] = { correct, at: new Date().toISOString() };
        writeJSON(QUIZ_KEY, stored);
      });
    });
  }

  // Sayfanın kendi deney kodunu ve klavye modelini koru. Oklar da özgün
  // düğmeleri çalıştırır, böylece grafik ve form durumu tek yerde yönetilir.
  function guideSteps(tabs) {
    const items = [...tabs.querySelectorAll(':scope > [role="tab"]')];
    const current = () => items.findIndex(tab => tab.getAttribute("aria-selected") === "true");
    if (items.length < 2 || current() < 0) return;
    const guide = document.createElement("div");
    guide.className = "lesson-steps";
    guide.innerHTML = `
      <button type="button" class="app-btn-ghost" aria-label="Önceki adım">←</button>
      <button type="button" class="app-btn-ghost step-count" aria-expanded="false"></button>
      <button type="button" class="app-btn-ghost" aria-label="Sonraki adım">→</button>`;
    const [back, count, forward] = guide.children;
    if (tabs.id) count.setAttribute("aria-controls", tabs.id);
    tabs.before(guide);
    count.before(tabs);
    const sync = () => {
      const i = current();
      if (i < 0) return;
      back.disabled = i === 0;
      forward.disabled = i === items.length - 1;
      count.textContent = (i + 1) + " / " + items.length;
      const action = guide.classList.contains("expanded") ? "Adımları daralt" : "Tüm adımları göster";
      count.setAttribute("aria-label", count.textContent + " · " + action);
      count.title = action;
      if (!guide.classList.contains("expanded")) {
        tabs.scrollLeft += items[i].getBoundingClientRect().left - tabs.getBoundingClientRect().left;
      }
    };
    function expand(open) {
      guide.classList.toggle("expanded", open);
      count.setAttribute("aria-expanded", String(open));
      sync();
    }
    count.addEventListener("click", () => {
      const open = !guide.classList.contains("expanded");
      expand(open);
      if (open) items[current()]?.focus({ preventScroll: true });
    });
    guide.addEventListener("keydown", event => {
      if (event.key === "Escape" && guide.classList.contains("expanded")) {
        expand(false);
        count.focus();
      }
    });
    function move(by) {
      const tab = items[current() + by];
      if (!tab) return;
      tab.click();
      tab.focus({ preventScroll: true });
    }
    back.addEventListener("click", () => move(-1));
    forward.addEventListener("click", () => move(1));
    tabs.addEventListener("click", e => {
      if (e.target.closest('[role="tab"]')) expand(false);
    });
    new MutationObserver(sync).observe(tabs, { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
    new ResizeObserver(sync).observe(tabs);
    sync();
  }

  // Pilot derslerde konu başlıklarını yatay bir şeride gizleme. Her deneyin
  // sonunda da sıradaki deneyin adını ve özgün sekme düğmesini kullan.
  function showExperiments(tabs) {
    const guide = document.createElement("div");
    guide.className = "lesson-steps reading-steps";
    tabs.before(guide);
    guide.append(tabs);
    const items = [...tabs.querySelectorAll('[role="tab"]')];
    const panels = new Map();
    items.forEach((tab, i) => {
      const panel = document.getElementById(tab.getAttribute("aria-controls"));
      const next = items[i + 1];
      const button = document.createElement(next ? "button" : "a");
      button.className = "reading-continue";
      if (next) {
        button.type = "button";
        button.textContent = "Sıradaki deney · " + next.textContent.trim() + " →";
        button.addEventListener("click", () => {
          next.click();
          next.focus({ preventScroll: true });
          guide.scrollIntoView({ block: "start" });
        });
      } else {
        button.href = "#defter-laboratuvar";
        button.textContent = "Gözlemlerini yorumla →";
      }
      if (!panels.has(panel)) panels.set(panel, new Map());
      panels.get(panel).set(tab, button);
    });
    // Aynı çizim alanını kullanan deneylerde yalnız etkin adımın devamını göster.
    for (const [panel, actions] of panels) {
      if (actions.size === 1) {
        panel.append(actions.values().next().value);
        continue;
      }
      let current;
      const sync = () => {
        const action = actions.get(tabs.querySelector('[role="tab"][aria-selected="true"]'));
        if (!action || current === action) return;
        if (current) current.replaceWith(action);
        else panel.append(action);
        current = action;
      };
      // Tıklama tamamlandığında sıradaki düğme hazır olsun. Klavye ve bağlantıyla
      // yapılan seçimleri de aria-selected üzerinden izle.
      tabs.addEventListener("click", sync);
      new MutationObserver(sync).observe(tabs, { subtree: true, attributes: true, attributeFilter: ["aria-selected"] });
      sync();
    }
  }

  function organizeReading(d, section, native, opening) {
    document.body.classList.add("reading-mode");
    const inner = section.querySelector(".digest-inner");
    const pick = id => section.querySelector("#" + id);
    const head = section.querySelector(".digest-head");
    const idea = section.querySelector(".digest-idea");
    const done = pick("digestDoneBtn");
    const quiz = pick("defter-sinav");
    const practice = pick("deney-yeni-ornek");
    const worked = pick("defter-ornek");
    const title = document.createElement("h2");
    title.id = "uygulama-baslik";
    title.tabIndex = -1;
    title.textContent = d.reading.practice || "Şimdi sen dene";
    native.prepend(title);
    opening.addEventListener("keydown", event => {
      if (event.target.closest("button, input, a")) event.stopPropagation();
    });
    const first = native.querySelector("[data-after-concepts]");
    if (first) title.after(first);
    const local = native.querySelector(".lesson-nav");
    if (local) {
      local.querySelector('a[href="#sinama"]')?.remove();
      local.setAttribute("aria-label", "Uygulamadaki bölümler");
    }
    const map = document.createElement("nav");
    map.className = "reading-map";
    map.setAttribute("aria-label", "Dersin bölümleri");
    for (const [target, label] of [
      [head.querySelector("h2"), "Kavramlar"], [worked, "Örnek"],
      [title, "Dene"], [native.querySelector(".lesson-game"), "Oyna"],
      [practice, "Yorumla"], [quiz, "Sınama"]
    ]) {
      if (!target) continue;
      const link = document.createElement("a");
      link.href = "#" + target.id;
      link.textContent = label;
      map.append(link);
    }
    opening.querySelector(".reading-intro").after(map);
    // Aynı öğeleri taşı. Formlar, ilerleme kayıtları ve eski # bağlantıları
    // tek bir kök altında, sayfanın kendi deneyleri kendi stillerinde kalır.
    const theory = document.createElement("div");
    theory.className = "digest reading-theory";
    const firstHalf = document.createElement("div");
    firstHalf.className = "digest-inner";
    theory.append(firstHalf);
    firstHalf.append(...[head, idea, pick("defter-kavramlar"), worked].filter(Boolean));
    const follow = document.createElement("div");
    follow.className = "digest";
    follow.append(inner);
    section.className = "reading-lesson";
    native.before(section);
    section.append(theory, native, follow);

    // Eski sayfadaki sorular ve kaynaklar bir kez, kapanışta yer alır.
    for (const [selector, target] of [
      ["[data-reading-check]", quiz], ["[data-reading-next]", pick("defter-sonraki")],
      ["[data-reading-sources]", pick("defter-kaynaklar")]
    ]) {
      const extra = native.querySelector(selector);
      if (!extra || !target) continue;
      const heading = extra.querySelector("h2");
      if (heading) heading.hidden = true;
      const existing = new Set([...target.querySelectorAll("a")].map(link => link.href));
      for (const link of extra.querySelectorAll("li > a:only-child")) {
        if (existing.has(link.href)) link.closest("li").remove();
      }
      if (target === quiz) target.querySelector(".digest-section-head").after(extra);
      else target.append(extra);
    }
    const wrap = document.createElement("div");
    wrap.className = "reading-finish";
    wrap.innerHTML = '<p>' + esc(d.reading.takeaway) + '</p>';
    if (done) wrap.append(done);
    // Sözlük ve kaynaklar adreslenebilir kalır. Yalnızca ek okumaları katla.
    const extra = document.createElement("details");
    extra.className = "reading-more";
    extra.innerHTML = "<summary>Derinleş · Öykü, ayrıntılar ve ileri okuma</summary>";
    for (const id of ["defter-hikaye", "defter-vay", "defter-kopru"]) {
      const block = pick(id);
      if (block && block.classList.contains("digest-section")) extra.append(block);
    }
    const order = [pick("defter-laboratuvar"), pick("defter-yanilgilar"), practice, quiz, wrap,
      extra, pick("defter-sozluk"), pick("defter-sonraki"), pick("defter-kaynaklar"), inner.querySelector("footer")];
    inner.append(...order.filter(Boolean));
    function reveal() {
      if (!location.hash) return;
      const target = document.getElementById(location.hash.slice(1));
      if (target && extra.contains(target) && !extra.open) {
        extra.open = true;
        target.scrollIntoView({ block: "start" });
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
  }

  function introduce(d, section) {
    const scene = document.getElementById("gorsel-anlatim");
    const bar = document.querySelector(".app-topbar");
    const game = Boolean(document.getElementById("appPauseBtn"));
    const native = document.querySelector("main, .app-content") || document.body;
    const heading = native.querySelector("h1");
    const opening = document.createElement("div");
    opening.className = "lesson-opening";
    const meta = [d.field, d.level, d.minutes && d.minutes + " dk"].filter(Boolean);
    const hook = textOf(d.hook).trim();
    const question = hook.match(/^[^?]{12,215}\?(?=\s|$)/u)?.[0];
    const reading = native !== document.body && d.reading;
    const lead = reading?.question || question || textOf(d.tagline);
    const remaining = reading ? "" : question ? hook.slice(question.length).trim() : hook;
    opening.innerHTML = `
      <div class="opening-meta">${meta.map(esc).join(" &nbsp; · &nbsp; ")}</div>
      <h1>${esc(d.title)}</h1>
      <p class="opening-lead">${esc(lead)}</p>`;
    const inner = section.querySelector(".digest-inner");
    if (game && !reading) {
      // Oyunun kontrol yüzeyi ilk ekranda kalsın.
      if (heading) opening.querySelector("h1").remove();
      section.before(opening);
    } else {
      if (heading && !game) opening.querySelector("h1").replaceWith(heading);
      bar.after(opening);
      const intro = native.querySelector(".lesson-intro");
      if (reading && intro) intro.hidden = true;
      else if (intro) {
        for (const p of intro.querySelectorAll("p")) {
          if ([lead, hook, textOf(d.tagline)].includes(p.textContent.trim())) p.hidden = true;
        }
        if (!intro.querySelector(":scope > :not([hidden])")) intro.hidden = true;
      }
      const local = native.querySelector("nav.lesson-nav");
      if (local && !reading) {
        const choices = document.createElement("details");
        choices.className = "lesson-contents";
        choices.innerHTML = "<summary>Uygulamadaki bölümler</summary>";
        local.before(choices);
        choices.append(local);
      }
      native.querySelectorAll('[role="tablist"]').forEach(reading ? showExperiments : guideSteps);
    }
    if (reading) {
      const intro = document.createElement("p");
      intro.className = "reading-intro";
      intro.textContent = reading.intro;
      opening.append(intro);
      const first = native.querySelector("[data-first-look]");
      if (first) opening.append(first);
      const guide = scene?.shadowRoot?.querySelector(".heading");
      if (guide) {
        const line = guide.querySelector("p") || document.createElement("p");
        line.textContent = reading.lens;
        guide.append(line);
      }
    }
    if (scene) opening.append(scene);
    bar.querySelector(".app-topbar-title").textContent = d.title;
    if (remaining && remaining !== lead) {
      const context = document.createElement("p");
      context.className = "lesson-context";
      context.innerHTML = question ? esc(remaining) : sanitize(d.hook);
      opening.append(context);
    }
    const measure = game && !reading && native.querySelector(".lesson-measure");
    if (measure) {
      opening.append(measure);
      // Ok tuşlarıyla ölçüyü değiştirirken oyun arka planda hamle yapmasın.
      measure.addEventListener("keydown", event => event.stopPropagation());
    }
    if (!game && !reading) {
      const start = document.createElement("h2");
      start.className = "lesson-action";
      start.textContent = "Şimdi sen dene";
      opening.append(start);
    }
    if (d.transfer) {
      const transfer = document.createElement("section");
      transfer.className = "lesson-transfer";
      transfer.id = "deney-yeni-ornek";
      transfer.tabIndex = -1;
      transfer.setAttribute("aria-labelledby", "yeni-ornek-baslik");
      transfer.innerHTML = `
        <h2 id="yeni-ornek-baslik">Bir de bunu düşün</h2>
        <form>
          <p><label for="yeni-ornek-yanit">${esc(d.transfer.prompt)}</label></p>
          <textarea id="yeni-ornek-yanit" required maxlength="1600" rows="2" placeholder="Nasıl düşündüğünü yaz…"></textarea>
          <button class="digest-btn" type="submit">Kaydet ve karşılaştır</button>
          <p class="digest-note-status" role="status"></p>
        </form>
        <details>
          <summary>Gerekçeyi gör</summary>
          <blockquote class="digest-own-answer" hidden></blockquote>
          <p>${esc(d.transfer.answer)}</p>
          <a class="digest-note-link" hidden>Defterimde aç</a>
        </details>`;
      inner.prepend(transfer);
    }
    // Bazı derslerde deneyin yönergesi ve yorumu metinde aynen yer alır.
    // Yalnızca düz metin paragraflarının ikinci kopyasını atla.
    const known = new Set([...native.querySelectorAll(".lesson-lab > p, .lesson-explanation > p")]
      .map(p => p.textContent.trim()));
    for (const p of section.querySelectorAll(".digest-story > p, .digest-body > p")) {
      if (known.has(p.textContent.trim()) && !p.querySelector("a, [id]")) p.remove();
    }
    const story = section.querySelector(".digest-story");
    if (story && !story.textContent.trim()) {
      // Eski #defter-hikaye bağlantısı deneydeki özgün metne gitsin.
      const first = native.querySelector(".lesson-lab > p, .lesson-explanation > p");
      if (first && !first.id) {
        story.closest("section").remove();
        first.id = "defter-hikaye";
        first.tabIndex = -1;
      }
    }
    let number = 0;
    for (const card of section.querySelectorAll(".digest-core > article")) {
      if (!card.querySelector(".digest-body").textContent.trim() && !card.querySelector(".digest-formula")) {
        card.remove();
      } else {
        card.querySelector(".digest-num").textContent = String(++number).padStart(2, "0");
      }
    }
    if (reading) organizeReading(d, section, native, opening);
    if (location.hash === "#gorsel-anlatim") scene?.scrollIntoView({ block: "start" });
    if (location.hash === "#kesif-defteri") focusDigest(section);
  }

  function focusDigest(section = document.getElementById("kesif-defteri")) {
    if (!section) return;
    section.querySelector("#kesif-defteri-baslik").focus({ preventScroll: true });
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    section.querySelector(".digest-head").scrollIntoView({ behavior, block: "start" });
  }

  function ensureMeta(d) {
    if (!d.tagline || document.querySelector('meta[name="description"]')) return;
    const meta = document.createElement("meta");
    meta.name = "description";
    meta.content = textOf(d.tagline);
    document.head.appendChild(meta);
  }

  function focusLinkedTarget() {
    // Defter sonradan eklenir. Dış bağlantıdaki hedef ilk HTML'de henüz görünmez.
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
    const term = document.getElementById(id);
    if (!term) return;
    const activity = term.matches(".reading-mode [data-first-look], .reading-mode #uygulama-baslik, .reading-mode .app-content > section[id]:not([hidden], [data-lesson-workshop], [role=tabpanel])");
    if (!activity && !term.matches(".digest-glossary dt, .digest-exp, .digest-section, #defter-hikaye, .lesson-transfer")) return;
    if (activity && !term.hasAttribute("tabindex")) term.tabIndex = -1;
    const isTerm = term.matches(".digest-glossary dt");
    const workshop = document.querySelector(".app-workshop-target");
    const workshopLink = workshop && document.querySelector(`.app-lesson-nav a[href="#${CSS.escape(workshop.id)}"]`);
    if (isTerm && workshopLink) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "digest-btn digest-glossary-jump";
      button.textContent = "Uygulamaya git";
      button.addEventListener("click", () => workshopLink.click());
      term.nextElementSibling.append(button);
    }
    term.focus({ preventScroll: true });
    const align = () => term.scrollIntoView({ block: isTerm ? "center" : "start", behavior: "instant" });
    align();
    // Yazı tipi yüklenemediğinde de defterin satırları yeniden kırılabilir.
    const observer = new ResizeObserver(() => {
      const { top, bottom } = term.getBoundingClientRect();
      if (document.activeElement !== term) return;
      if (activity) {
        // İlk düzen değişirken tarayıcı bölümü sabit başlığın altına taşıyabilir.
        const margin = parseFloat(getComputedStyle(term).scrollMarginTop);
        if (Math.abs(top - margin) > 2) align();
      } else if (top < 0 || (isTerm ? bottom > innerHeight : top >= innerHeight)) align();
    });
    observer.observe(document.body);
    const listening = new AbortController();
    const stop = () => {
      observer.disconnect();
      listening.abort();
    };
    term.addEventListener("blur", stop, { signal: listening.signal });
    for (const event of ["pointerdown", "wheel", "keydown"]) {
      window.addEventListener(event, stop, { capture: true, passive: true, signal: listening.signal });
    }
  }

  function mount(d) {
    if (document.getElementById("kesif-defteri")) return;
    const section = document.createElement("section");
    section.className = "digest";
    section.id = "kesif-defteri";
    section.setAttribute("aria-labelledby", "kesif-defteri-baslik");
    section.innerHTML = render(d);
    document.body.appendChild(section);
    document.body.classList.add("digest-ready");
    document.documentElement.classList.add("digest-ready");
    introduce(d, section);
    // Okur yanıtını düzenlerken oklar, boşluk ve Enter oyuna iletilmesin.
    for (const type of ["keydown", "keypress", "keyup"]) {
      section.addEventListener(type, event => {
        if (d.reading && event.target.closest(".app-content") && !window.AcelyaPlay) return;
        if (event.target.closest("textarea, input, select, button, summary, a")) event.stopPropagation();
      });
    }
    bindExperiments(section, d);
    bindWorked(section);
    bindDone(section, d.slug || pageId);
    bindListen(section, d);
    bindQuiz(section, d.slug || pageId);
    ensureMeta(d);
    window.dispatchEvent(new CustomEvent("acelya-digest-ready", { detail: { slug: d.slug || pageId, next: d.next?.[0] } }));
    focusLinkedTarget();
  }

  function loadCss() {
    if (document.querySelector('link[href="shared/digest.css"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "shared/digest.css";
    document.head.appendChild(link);
  }

  function init(id) {
    pageId = id;
    const body = document.body;
    if (!body || !pageId) return;
    if (
      pageId === "index" ||
      pageId === "bilgi" ||
      pageId === "404" ||
      pageId === "ogrenme-yollari" ||
      pageId === "onsart" ||
      body.classList.contains("atlas-experience") ||
      body.dataset.stemPage
    ) {
      return;
    }
    const existing = window.ACELYA_DIGEST?.[pageId];
    if (existing) {
      loadCss();
      mount(existing);
      return;
    }
    const script = document.createElement("script");
    script.src = `shared/digest/${encodeURIComponent(pageId)}.js`;
    script.async = true;
    script.onload = () => {
      const data = window.ACELYA_DIGEST?.[pageId];
      if (!data) return;
      loadCss();
      mount(data);
    };
    script.onerror = () => {
      // Bu sayfa için defter henüz yazılmamış; sayfa normal çalışmaya devam eder.
    };
    document.head.appendChild(script);
  }

  window.AcelyaDigest = { init, mount, sanitize, focus: focusDigest };
})();
