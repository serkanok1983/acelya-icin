// Çözümlü örnekteki veriyi, aynı ölçekte iki durum arasında değiştirerek oku.
(() => {
  "use strict";
  const fmt = (value, digits) => value.toLocaleString("tr-TR", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  function element(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function choice(label, options) {
    const control = document.createElement("select");
    for (const [value, title] of options) control.add(new Option(title, value));
    return [label, control];
  }
  function bar(label, percent, caption) {
    const row = element("div", undefined, "digest-chart-row");
    const track = element("div", undefined, "digest-chart-track");
    track.setAttribute("aria-hidden", "true");
    const fill = element("i");
    fill.style.width = percent + "%";
    track.append(fill);
    row.append(element("strong", label), track, element("span", caption));
    return row;
  }
  function sampling() {
    const input = document.createElement("input");
    Object.assign(input, { type: "range", min: "0", max: "100", step: "5", value: "70" });
    return {
      title: "İki bölgenin ağırlığı kent ortalamasını nasıl değiştirir?",
      control: ["Merkezden gelen yolculukların payı", input],
      draw(plot, value) {
        const share = Number(value);
        input.setAttribute("aria-valuetext", "Yüzde " + share + " merkez");
        plot.append(bar("Merkez · 14 dk", share, "%" + share), bar("Çeper · 32 dk", 100 - share, "%" + (100 - share)));
        return "Ortalama yolculuk " + fmt((share * 14 + (100 - share) * 32) / 100, 1) + " dakika. Her iki bölgenin kendi ortalaması sabit.";
      },
    };
  }
  function pendulum() {
    return {
      title: "Bir tam salınım kaç saniye sürer?",
      control: choice("Karşılaştırılacak ip", [["0.25", "0,25 m"], ["0.5", "0,50 m"], ["1", "1,00 m"]]),
      draw(plot, value) {
        const reference = 2 * Math.PI / Math.sqrt(9.81);
        const time = reference * Math.sqrt(Number(value));
        plot.append(bar("1,00 m ip", 100, fmt(reference, 3) + " s"), bar(fmt(Number(value), 2) + " m ip", 100 * time / reference, fmt(time, 3) + " s"));
        return "Çubukların boyu bir tam salınımın süresini gösterir. Hesap küçük açı yaklaşımını ve 9,81 m/s² yerçekimi ivmesini kullanır.";
      },
    };
  }
  function film() {
    const shots = [["17.40", "Bakıcı anahtarı masadaki kutuya bırakır."], ["18.00", "Görevli anahtarı kutudan alıp cebine koyar."], ["18.20", "Yolcu boş kutuyu görür."]];
    return {
      title: "Seyirci anahtarın yerini hangi planda öğrenir?",
      control: choice("Gösterim sırası", [["olay", "Olay sırası"], ["kutu", "Önce boş kutu"]]),
      draw(plot, value) {
        const strip = element("ol", undefined, "digest-film-strip");
        for (const key of value === "olay" ? [0, 1, 2] : [2, 0, 1]) {
          const item = element("li");
          item.append(element("strong", shots[key][0]), element("span", shots[key][1]));
          strip.append(item);
        }
        plot.append(strip);
        return value === "olay" ? "Yolcu kutuyu açtığında seyirci görevlinin ne yaptığını biliyor." :
          "Boş kutunun nedeni ilk planda açık kalıyor. Seyirci daha erken saatleri gösteren planlarda bir açıklama buluyor.";
      },
    };
  }
  function rhythm() {
    return {
      title: "Aynı saat üzerinde 4/4 ve 6/8",
      control: choice("Ölçü", [["4", "4/4 · dört dörtlük"], ["6", "6/8 · iki üçlü grup"]]),
      draw(plot, value) {
        const beats = value === "4" ? 8 : 6;
        const group = value === "4" ? 2 : 3;
        const strip = element("div", undefined, "digest-rhythm-strip");
        strip.setAttribute("aria-hidden", "true");
        for (let i = 0; i < 8; i++) {
          const cell = element("span", i < beats ? String(i + 1) : "");
          if (i < beats) cell.className = i % group === 0 ? "rhythm-start" : "rhythm-beat";
          strip.append(cell);
        }
        const caption = value === "4" ? "Her dolu kutu 0,25 saniye sürer. Çizgili kenar bir grubun başladığı yeri gösterir." :
          "Altı dolu kutunun her biri 0,25 saniye sürer. Sondaki iki boş kutu yalnızca 4/4 ile aynı zaman ölçeğini korur.";
        plot.append(strip, element("p", caption));
        return value === "4" ? "Dörtlük = 120 BPM. Dört ikili grupta sekiz sekizlik, toplam 2,00 saniye." :
          "Dörtlük = 120 BPM. İki üçlü grupta altı sekizlik, toplam 1,50 saniye. Her noktalı dörtlük 0,75 saniye sürer.";
      },
    };
  }
  const lessons = { "sarkac": pendulum, "veri-ve-ornekleme": sampling, "sinemada-kurgu-ve-zaman": film, "ritim-olcu-ve-poliritmi": rhythm };
  function mount() {
    const worked = document.querySelector(".digest-worked");
    const build = lessons[document.body.dataset.page];
    if (!worked || !build || document.getElementById("ornek-gorseli")) return;
    const view = build();
    const study = element("details", undefined, "digest-visual-study");
    study.id = "ornek-gorseli";
    const summary = element("summary", "Şekil üzerinde dene");
    const figure = element("figure", undefined, "digest-figure");
    const caption = element("figcaption", view.title);
    const [labelText, control] = view.control;
    const label = element("label", labelText);
    control.id = "ornek-gorsel-secimi";
    label.htmlFor = control.id;
    const panel = element("div", undefined, "digest-figure-control");
    panel.append(label, control);
    const plot = element("div", undefined, "digest-figure-plot");
    const output = element("output");
    output.setAttribute("for", control.id);
    function update() { plot.replaceChildren(); output.textContent = view.draw(plot, control.value); }
    control.addEventListener("input", update);
    figure.append(caption, panel, plot, output);
    study.append(summary, figure);
    worked.querySelector(".digest-prompt").after(study);
    update();
    const openLinkedStudy = () => {
      if (location.hash !== "#ornek-gorseli") return;
      study.open = true;
      summary.focus({ preventScroll: true });
      study.scrollIntoView({ block: "start" });
    };
    window.addEventListener("hashchange", openLinkedStudy);
    openLinkedStudy();
  }
  window.addEventListener("acelya-digest-ready", mount);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();
