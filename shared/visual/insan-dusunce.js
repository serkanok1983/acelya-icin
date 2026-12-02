// Bir iddiayı sınayan düşünce deneyleri. Nesneler kurgusal örneklerdir.
(() => {
  "use strict";
  const scenes = {},
    ivory = "#edd9b9",
    clay = "#c08066",
    brass = "#dfad68",
    stone = "#79999b",
    black = "#20323b";
  function add(slug, title, lead, steps, paint, options) {
    scenes[slug] = {
      title,
      lead,
      steps: steps.map(([title, text]) => ({ title, text })),
      draw(g, t) {
        g.rect(40, 63, 720, 258, "#1c3039");
        g.line(52, 304, 748, 304, "#577273", 2);
        paint(g, t);
      },
    };
    if (options) scenes[slug].choices = { label: "Sınama", options };
  }
  function cap(g, s) {
    g.text(400, 365, s, 20, g.colors.paper, "center");
  }
  function label(g, x, y, s) {
    g.text(x, y, s, 18, ivory, "center");
  }
  function person(g, x, y, c, s = 1) {
    g.circle(x, y - 39 * s, 11 * s, ivory);
    g.path(
      [
        [x - 20 * s, y],
        [x - 15 * s, y - 21 * s],
        [x, y - 26 * s],
        [x + 15 * s, y - 21 * s],
        [x + 20 * s, y],
      ],
      null,
      0,
      c,
      true,
    );
  }
  function drawKey(g, x, y, k = 1, c = brass) {
    g.circle(x, y, 14 * k, null, c, 5 * k);
    g.line(x + 15 * k, y, x + 72 * k, y, c, 6 * k);
    g.line(x + 53 * k, y, x + 53 * k, y + 14 * k, c, 6 * k);
    g.line(x + 66 * k, y, x + 66 * k, y + 9 * k, c, 5 * k);
  }
  function leaf(g, x, y) {
    g.path(
      [
        [x - 32, y - 17],
        [x - 16, y - 35],
        [x + 2, y - 22],
        [x + 16, y - 7],
        [x + 34, y + 2],
        [x + 31, y + 10],
        [x - 34, y + 10],
      ],
      null,
      0,
      ivory,
      true,
    );
  }
  function bird(g, x, y) {
    g.path(
      [
        [x - 30, y],
        [x - 10, y - 18],
        [x + 5, y - 16],
        [x + 14, y - 30],
        [x + 22, y - 25],
        [x + 33, y - 23],
        [x + 20, y - 18],
        [x + 11, y + 1],
        [x - 9, y + 8],
      ],
      "#738088",
      1,
      "#10171d",
      true,
    );
    g.line(x - 1, y + 6, x - 3, y + 14, brass, 2);
  }
  function tags(g, x, y, n, color) {
    for (let k = 0; k < n; k++) g.circle(x + (k % 10) * 17, y - Math.floor(k / 10) * 17, 6, color);
  }
  function ring(g, x, y, r, frac, color) {
    const c = g.ctx;
    c.beginPath();
    c.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * Math.max(0.00001, Math.min(1, frac)));
    c.strokeStyle = color;
    c.lineWidth = 9;
    c.stroke();
  }
  function beam(g, x, y) {
    g.line(x - 59, y, x + 59, y, brass, 5);
    g.path(
      [
        [x, y],
        [x - 23, y + 52],
        [x + 23, y + 52],
      ],
      null,
      0,
      stone,
      true,
    );
  }
  function book(g, x, y) {
    g.path(
      [
        [x - 45, y - 13],
        [x - 6, y - 9],
        [x, y - 4],
        [x + 8, y - 9],
        [x + 44, y - 15],
        [x + 44, y + 4],
        [x + 6, y + 11],
        [x, y + 15],
        [x - 7, y + 10],
        [x - 45, y + 6],
      ],
      brass,
      2,
      ivory,
      true,
    );
  }
  function chair(g, x, y) {
    g.line(x - 14, y - 37, x - 14, y - 3, stone, 4);
    g.line(x - 14, y - 3, x + 15, y - 3, stone, 5);
    g.line(x - 10, y - 2, x - 12, y + 16, stone, 3);
    g.line(x + 12, y - 2, x + 14, y + 16, stone, 3);
  }
  function door(g, x, y, w = 80) {
    g.rect(x - w / 2, y - 103, w, 103, "#5e5850", ivory, 2);
    g.circle(x + w * 0.28, y - 44, 3, brass);
  }
  function wave(g, t) {
    let pts = [];
    for (let k = 0; k <= 58; k++) pts.push([64 + k * 11.5, 253 + 4 * Math.sin(k * 0.65 - t * 5)]);
    g.path(pts, stone, 3);
  }
  function ship(g, x, y) {
    g.path(
      [
        [x - 51, y],
        [x + 51, y],
        [x + 35, y + 19],
        [x - 31, y + 19],
      ],
      null,
      0,
      clay,
      true,
    );
    g.line(x, y, x, y - 79, brass, 3);
    g.path(
      [
        [x - 4, y - 73],
        [x - 38, y - 8],
        [x - 4, y - 8],
      ],
      null,
      0,
      ivory,
      true,
    );
  }
  function hour(g, x, y, angle) {
    g.circle(x, y, 38, ivory, brass, 3);
    g.line(x, y, x + 25 * Math.sin(angle), y - 25 * Math.cos(angle), black, 4);
  }
  add(
    "analitik-felsefe",
    "Tek anahtar koşulu",
    "“Odanın tek anahtarı paslıdır” cümlesini iki anahtarlı bir odada sına.",
    [
      ["Varlık", "Kapıyı açan en az bir anahtar var. Birinci koşul sağlanıyor."],
      ["Biriciklik", "İkinci anahtar da aynı kilidi açıyorsa “tek” koşulu bozulur."],
      [
        "Nitelik",
        "Bir anahtarın paslı olması, tek anahtar bulunduğunu göstermez. Russell’ın çözümlemesinde koşullar birlikte gerekir.",
      ],
    ],
    (g, t) => {
      door(g, 572, 269, 113);
      let p = g.phase(t, 0.1, 0.85);
      drawKey(g, 169 + 182 * p, 142, 1.15, clay);
      drawKey(g, 182 + 180 * p, 222, 1.05, brass);
      cap(g, "İki anahtar  •  tek kapı");
    },
  );
  add(
    "aristoteles-felsefesi",
    "Bir kemer için dört niçin",
    "Taşlar dizilirken maddeyi, biçimi, yapanı ve amacı ayrı ayrı ara.",
    [
      ["Taş", "Köprü hangi malzemeden yapılmıştır? Taşlar maddi neden sorusuna karşılık gelir."],
      [
        "Kemer",
        "Aynı taşlar kemer düzeninde bir açıklığı aşar. Düzen ile bunları yerleştiren ustanın işi farklı soruları yanıtlar.",
      ],
      ["Geçiş", "Bir yolcunun karşı kıyıya ulaşması köprünün ne için kurulduğunu görünür kılar."],
    ],
    (g, t) => {
      wave(g, t);
      for (let i = 0; i < 13; i++) {
        let a = Math.PI + (i * Math.PI) / 13,
          b = a + Math.PI / 13,
          p = g.phase(t, i * 0.031, 0.27 + i * 0.031);
        const xy = (z, r) => [400 + r * Math.cos(z), 253 + r * Math.sin(z) - 58 * (1 - p)];
        g.path([xy(a, 105), xy(a, 145), xy(b, 145), xy(b, 105)], black, 2, i === 6 ? brass : stone, true);
      }
      g.line(180, 109, 620, 109, ivory, 4);
      person(g, 170 + 462 * g.phase(t, 0.45, 0.98), 106, clay, 0.6);
      cap(g, "Taş  •  kemer  •  usta  •  geçiş");
    },
  );
  add(
    "alman-idealizmi",
    "Karşılıklı söz hakkı",
    "Bir kulüp yeni üyeyi tanıyor. Yeni üye karara karşı söz alabiliyor mu?",
    [
      ["Kabul", "Üye topluluğa alınır. Bir adın kayda geçirilmesi ilk gözlenebilir adımdır."],
      ["İtiraz", "Söz nesnesi yalnız yöneticiye giderse yeni üyenin karşılık verme imkânı sınırlı kalır."],
      [
        "Karşılıklılık",
        "Söz nesnesinin iki yönde el değiştirmesi, tanınmanın nasıl bir ilişki gerektirdiğini tartışmaya açar.",
      ],
    ],
    (g, t) => {
      person(g, 220, 250, clay, 1.75);
      person(g, 582, 250, stone, 1.75);
      let x = 220 + (g.choice ? 362 * Math.sin(t * Math.PI) : 60 * Math.sin(t * Math.PI));
      g.circle(x, 185, 13, brass);
      label(g, 220, 284, "Kurul");
      label(g, 582, 284, "Yeni üye");
      cap(g, "Söz nesnesini hangi üye tutabiliyor?");
    },
    ["Yalnız kurul", "İki yönlü söz"],
  );
  add(
    "bilim-felsefesi",
    "Başarılı çıkan iki aday",
    "Bir gözlem iki kuramın da öngördüğü sonuçla uyuşursa hangi ayrım hâlâ açıktır?",
    [
      ["Tahmin", "İki kurgusal düzenek ilk üç geçitte aynı izi öngörür."],
      [
        "Yeni sınama",
        "Dördüncü geçide kadar öngörüler çakışır. Bu noktadan sonra biri yükseliş, öteki yatay gidiş öngörür.",
      ],
      ["Karar", "Ayırıcı bir ölçüm, iki kuramın ortak başarılarından daha fazla bilgi taşıyabilir."],
    ],
    (g, t) => {
      for (let i = 0; i < 5; i++) g.line(120 + i * 139, 123, 120 + i * 139, 268, "#46616c", 1);
      let d = g.phase(t, 0, 1),
        xa = 120 + 556 * d,
        y = 220 - 65 * Math.min(d, 0.66);
      let e = Math.max(0, d - 0.66);
      g.path(
        [
          [120, 220],
          [Math.min(xa, 487), y],
          [xa, y - 163 * e],
        ],
        brass,
        5,
      );
      g.path(
        [
          [120, 225],
          [Math.min(xa, 487), y + 5],
          [xa, y + 5],
        ],
        g.colors.teal,
        3,
      );
      g.circle(xa, y - 163 * e, 7, brass);
      g.circle(xa, y + 5, 6, g.colors.teal);
      cap(g, "Aynı gözlem dizisi  →  ayrılan öngörüler");
    },
  );
  add(
    "dusunurler-dizini",
    "Nedensellik sorusuna iki iz",
    "Bir çekmecedeki konu fişi düşünürün metnine nasıl götürür?",
    [
      ["Konu", "Nedensellik başlığını seç. Konu fişi hangi soruyu aradığını sınırlar."],
      ["Düşünür", "Hume fişi, gözlenen düzenlilik ile zorunlu bağ arasındaki ayrımı araştırmaya yöneltir."],
      [
        "Örnek",
        "İki topun çarpışmasını izlerken gördüğün ardışıklığı ve ona eklediğin zorunluluk yorumunu ayır.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 3; i++) {
        let x = 92 + i * 187;
        g.rect(x, 85 + i * 8, 168, 81, i === 1 ? "#bb9e75" : "#8c806c", brass, 1);
        g.text(x + 84, 135 + i * 8, ["Nedensellik", "Hume", "Çarpışma"][i], 20, black, "center");
      }
      let p = g.phase(t, 0, 0.52),
        q = g.phase(t, 0.52, 1);
      g.circle(154 + 200 * p, 242, 20, ivory);
      g.circle(394 + 193 * q, 242, 20, clay);
      cap(g, "Konu → düşünür → örnek");
    },
  );
  add(
    "empirist-felsefe",
    "Çekmece yarın da açılır mı?",
    "Her çekişin geçmişteki bir deneme olduğunu düşün. Gelecek denemeyi ayrıca izle.",
    [
      ["Kayıt", "Önceki denemelerin tümünde çekmece açıldı."],
      [
        "Beklenti",
        "Aynı davranışın yine görülmesini bekleyebilirsin. Bu beklenti geçmişten geleceğe bir geçiş içerir.",
      ],
      [
        "Olası durum",
        "Raya yeni giren bir engel gelecek denemeyi değiştirir. Geçmiş kayıtlar bu durumla mantıksal olarak çelişmez.",
      ],
    ],
    (g, t) => {
      let a = Math.sin(t * Math.PI * 3) ** 2 * (g.choice && t > 0.66 ? 0.23 : 1);
      g.rect(205, 115, 300, 140, "#675647", brass, 3);
      g.rect(225 + 95 * a, 137, 256, 86, "#ab845c", ivory, 2);
      g.line(397 + 70 * a, 171, 432 + 70 * a, 171, black, 5);
      if (g.choice && t > 0.66)
        g.path(
          [
            [485, 239],
            [520, 239],
            [504, 215],
          ],
          null,
          0,
          clay,
          true,
        );
      cap(g, g.choice ? "Son denemede raya giren takoz" : "Serbest rayda aynı çekiş");
    },
    ["Serbest ray", "Yeni engel"],
  );
  add(
    "epistemoloji",
    "Kuzgun ile beyaz ayakkabı",
    "“Bütün kuzgunlar siyahtır” iddiası için iki gözlemin seçilme biçimini karşılaştır.",
    [
      ["Kuzgun", "Önce bir kuzgun seçip rengine baktığında, iddianın doğrudan bir örneğini sınarsın."],
      ["Ayakkabı", "Beyaz bir ayakkabı, siyah olmayan bir şeyin kuzgun olmadığını gösterir."],
      [
        "Seçim kuralı",
        "İki gözlem mantıksal ifade ile bağdaşır. Sağladıkları bilginin büyüklüğü hangi nesnelerin hangi olasılıkla seçildiğine de bağlıdır.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 4; i++) {
        bird(g, 164 + i * 64, 165);
        leaf(g, 182 + i * 121, 248);
      }
      let x = g.choice ? 182 : 164,
        y = g.choice ? 232 : 159;
      g.circle(x, y, 40 + 10 * t, null, brass, 3);
      cap(g, g.choice ? "Önce beyaz bir nesne seçildi." : "Önce bir kuzgun seçildi.");
    },
    ["Kuzgunu izle", "Ayakkabıyı izle"],
  );
  add(
    "etik-ve-ahlak-felsefesi",
    "Toplamdaki kazancı kim taşıyor?",
    "İki grubun hesabını bir terazide yan yana oku.",
    [
      ["Birinci grup", "50 kişinin her biri 5 birim kazanıyor. Toplam artış 250 birimdir."],
      ["İkinci grup", "30 kişinin her biri 4 birim kaybediyor. Toplam azalış 120 birimdir."],
      ["Ölçüt", "Net değişim +130’dur. Toplama işlemi kaybın kimde toplandığını tek başına göstermez."],
    ],
    (g, t) => {
      beam(g, 400, 141);
      const left = 141 + 17 * t,
        right = 141 - 17 * t;
      g.line(225, left, 575, right, brass, 5);
      for (const [x, y] of [
        [225, left],
        [575, right],
      ]) {
        g.path(
          [
            [x - 90, y + 77],
            [x, y],
            [x + 90, y + 77],
          ],
          stone,
          1.6,
        );
        g.path(
          [
            [x - 93, y + 77],
            [x - 74, y + 85],
            [x + 74, y + 85],
            [x + 93, y + 77],
          ],
          null,
          0,
          brass,
          true,
        );
      }
      tags(g, 150, left + 69, Math.round(25 * t), g.colors.teal);
      tags(g, 500, right + 69, Math.round(12 * t), clay);
      label(g, 221, 281, "+250");
      label(g, 571, 281, "−120");
      cap(g, "Her pul 10 birim  •  net +130");
    },
  );
  add(
    "felsefenin-dogasi",
    "Islak sokağın iki nedeni",
    "Aynı ıslak taşı iki farklı olayın ardından gör.",
    [
      ["Koşul", "Örnekte yağmur yağarsa sokak ıslanır."],
      ["Gözlem", "Her iki resimde de taşlar ıslaktır."],
      [
        "Karşı örnek",
        "Yağmur yağmadan sulama borusundan gelen su da taşı ıslatabilir. Islaklık tek başına yağmuru zorunlu kılmaz.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 7; i++) g.rect(105 + i * 85, 243, 80, 28, "#66888b", stone);
      if (g.choice) {
        g.path(
          [
            [121, 111],
            [192, 111],
            [192, 141],
          ],
          stone,
          11,
        );
        for (let i = 0; i < 22; i++) {
          let q = (t * 1.5 + i / 22) % 1;
          g.circle(193 + 231 * q, 143 + 100 * q * q, 3, g.colors.blue);
        }
      } else
        for (let i = 0; i < 44; i++) {
          let y = 92 + ((i * 33 + t * 135) % 146);
          g.line(122 + ((i * 79) % 549), y, 116 + ((i * 79) % 549), y + 11, g.colors.blue, 2);
        }
      cap(g, g.choice ? "Sulama açık  •  taşlar ıslak" : "Yağmur var  •  taşlar ıslak");
    },
    ["Yağmur", "Sulama borusu"],
  );
  add(
    "felsefi-dusunce-deneyleri",
    "Perdenin ardından pay seçmek",
    "Bir toplum seçerken hangi kesimde yer alacağını henüz bilmiyorsun.",
    [
      ["Eşit düzen", "A düzeninde her kesimin payı 40’tır."],
      [
        "Başka düzen",
        "B’de paylar sırasıyla 45, 50, 60, 75 ve 100’dür. En düşük pay ile payların birbirine uzaklığı farklı ölçülerdir.",
      ],
      [
        "Yerini öğren",
        "Perde kalkınca hangi kesimin hangi payı aldığı açılır. Kararının gerekçesini sonradan öğrendiğin yerden ayır.",
      ],
    ],
    (g, t) => {
      let a = g.choice ? [45, 50, 60, 75, 100] : [40, 40, 40, 40, 40];
      a.forEach((n, i) => {
        let x = 150 + i * 125;
        person(g, x, 175, i % 2 ? clay : stone);
        for (let j = 0; j < Math.round(n / 5); j++)
          g.rect(x - 21 + (j % 4) * 12, 265 - Math.floor(j / 4) * 10, 10, 8, brass);
        label(g, x, 292, String(n));
      });
      let p = g.phase(t, 0.1, 0.8);
      g.rect(75, 98, (1 - p) * 650, 177, "#3a505c");
      cap(g, "Beş kesimin payı");
    },
    ["A düzeni", "B düzeni"],
  );
  add(
    "fenomenoloji-ve-varolusculuk",
    "Açık kapıya varabilmek",
    "Yazılı izin iki üyede de var. Açılış saatlerinin onların günüyle nasıl kesiştiğini incele.",
    [
      ["İzin", "Atölyenin kapısı ikisine de aynı saatlerde açıktır."],
      [
        "Gün",
        "Bir üye çalışma saatleri içinde başka yerde bulunur. Diğerinin serbest zamanı açık saatlere denk gelir.",
      ],
      ["Olanak", "Aynı kâğıdı taşımak iki kişinin fiilen aynı olanağa eriştiğini göstermeyebilir."],
    ],
    (g, t) => {
      door(g, 399, 263, 85);
      person(g, 171 + 33 * t, 255, clay, 1.3);
      person(g, 626 - 145 * t, 255, stone, 1.3);
      hour(g, 171, 137, Math.PI * 0.7);
      hour(g, 625, 137, Math.PI * 1.2);
      cap(g, "Çalışma saati  •  açık atölye  •  serbest saat");
    },
  );
  add(
    "helenistik-felsefe",
    "Ufukta bir yelken",
    "Geminin ne zaman varacağına ilişkin iki haber var. Limandan gerçekten ne görebiliyorsun?",
    [
      ["Görünüş", "Ufukta bir yelken belirir. Bu, gözlemcinin o anda görebildiği izdir."],
      ["Yargı", "Yelkenin beklenen gemiye ait olduğu ve bugün varacağı daha ileri iddialardır."],
      [
        "Askıya al",
        "Birbiriyle çatışan haberleri tartarken yeterli ayırt edici iz gelene kadar varış konusunda hükmü erteleyebilirsin.",
      ],
    ],
    (g, t) => {
      wave(g, t);
      ship(g, 254 + 164 * t, 231);
      g.line(620, 110, 620, 267, ivory, 3);
      g.path(
        [
          [621, 110],
          [679, 125],
          [621, 141],
        ],
        null,
        0,
        clay,
        true,
      );
      cap(g, "Görünen yelken  •  beklenen geminin kimliği?");
    },
  );
  add(
    "hukuk-felsefesi",
    "Eşit pul, farklı dönüşüm",
    "İki kişinin eşit miktarda kaynakla kaç kullanma fırsatı elde ettiğini kurgusal bir örnekte karşılaştır.",
    [
      ["Dağıt", "İki kişi de dört kaynak pulu alıyor."],
      [
        "Dönüştür",
        "Birinci kişi her pul için bir geçiş, ikinci kişi iki pul için bir geçiş elde edebiliyor.",
      ],
      [
        "Değerlendir",
        "Kaynağı eşitlemek ile erişilebilir geçişleri eşitlemek iki farklı adalet ölçütüne karşılık gelir.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 2; i++) {
        let x = 230 + i * 340;
        person(g, x, 159, i ? clay : stone, 1.3);
        for (let j = 0; j < 4; j++) g.circle(x - 39 + j * 25, 192, 9, brass);
        let n = i ? 2 : 4;
        for (let j = 0; j < n; j++)
          g.rect(
            x - 52 + j * 29,
            247 - 15 * g.phase(t, 0.2 + j * 0.08, 0.7 + j * 0.08),
            23,
            30,
            "#7faea7",
            ivory,
            1,
          );
      }
      cap(g, "Dört pul → dört geçiş      Dört pul → iki geçiş");
    },
  );
  add(
    "kant-felsefesi",
    "Sözün dayandığı güven",
    "Ödünç isteyen kişinin iade sözüne bakan iki komşuyu izle.",
    [
      ["Maksim", "Kişi geri vermeyeceğini bildiği hâlde ödünç almak için iade sözü veriyor."],
      ["Genelleştir", "Bu maksimin herkesçe bilinen bir uygulama olduğunu düşün."],
      [
        "Sına",
        "Bu koşulda iade sözü güven yaratma işlevini kaybederse, kişinin kullandığı aracın kendi dayanağı zayıflar.",
      ],
    ],
    (g, t) => {
      person(g, 206, 263, stone, 1.55);
      person(g, 590, 263, clay, 1.55);
      let p = g.phase(t, 0.12, 0.9);
      book(g, 516 - (g.choice ? 38 : 237) * p, 193);
      g.line(270, 140, 536 - (g.choice ? 223 : 0) * p, 140, brass, 3);
      cap(g, g.choice ? "Kural herkesçe biliniyor." : "İade sözüne güveniliyor.");
    },
    ["Tek söz", "Genelleştirilmiş kural"],
  );
  add(
    "mantik-ve-argumantasyon",
    "Sönük lambadan alarma dön",
    "Alarmdan ışığa giden iki koşullu önermeyi geriye doğru oku.",
    [
      ["Koşullar", "Alarm çalarsa bekçi uyanır. Bekçi uyanırsa ışık yanar."],
      ["Gözlem", "Işığın yanmadığı verilidir. İkinci öncül doğruysa bekçinin uyanmadığı sonucu çıkar."],
      ["Sonuç", "İlk öncülle aynı çıkarımı bir kez daha kur. Alarmın çalmadığı sonucuna ulaşırsın."],
    ],
    (g, t) => {
      g.path(
        [
          [121, 204],
          [132, 154],
          [168, 151],
          [184, 205],
        ],
        brass,
        4,
        null,
        true,
      );
      person(g, 399, 221, stone, 1.5);
      g.circle(642, 175, 30, null, ivory, 3);
      g.rect(629, 205, 26, 13, stone);
      [227, 474].forEach((x) =>
        g.path(
          [
            [x, 189],
            [x + 85, 189],
            [x + 71, 181],
            [x + 85, 189],
            [x + 71, 197],
          ],
          "#708a90",
          2,
        ),
      );
      let x = 642 - 483 * t;
      g.circle(x, 251, 8, clay);
      cap(g, "Alarm  →  bekçi  →  ışık");
    },
  );
  add(
    "on-dokuzuncu-yuzyil-felsefesi",
    "Sergi kapısında itiraz",
    "Kulüp üyelerinin hoşnutsuzluğu ile bir başkasına verilen zarar hakkında hangi izler var?",
    [
      ["Sergi", "Bir üye eserini açık sergi salonunda gösterir."],
      ["Tepki", "Birkaç üye eseri sevmediğini bildirir. Bu kayıt beğeni hakkında bilgi verir."],
      [
        "Ölçüt",
        "Mill’in zarar ilkesiyle tartışırken engelleme talebini gerekçelendiren somut zararın ayrıca gösterilmesi gerekir.",
      ],
    ],
    (g, t) => {
      g.rect(310, 98, 180, 126, "#9e765b", brass, 5);
      g.path(
        [
          [320, 207],
          [361, 139],
          [393, 177],
          [430, 127],
          [481, 208],
        ],
        null,
        0,
        stone,
        true,
      );
      g.circle(450, 126, 13, ivory);
      for (let i = 0; i < 5; i++) person(g, 190 + i * 101, 291 - (i % 2) * 4, i % 2 ? clay : stone, 1);
      g.line(137, 245, 137 + 520 * t, 245, brass, 2);
      cap(g, "Seyircinin beğenisi  •  başkasına zarar iddiası");
    },
  );
  add(
    "orta-cag-ve-islam-felsefesi",
    "Pamuk ve ateş örneği",
    "Bir gözlem dizisi ile o dizinin zorunlu olduğuna dair savı ayır.",
    [
      ["Önce", "Pamuk ateşe yaklaştırılır. Çizim geleneksel bir düşünce örneğini canlandırır."],
      ["Sonra", "Gözlenen vakada pamuk kararır. Aynı sıra birden çok kez kaydedilebilir."],
      [
        "Modal iddia",
        "Her gözlenen vakada birlikte oluş ile başka türlü olmasının imkânsızlığı farklı savlardır. İkinci sav ek gerekçe ister.",
      ],
    ],
    (g, t) => {
      let p = g.phase(t, 0.1, 0.75);
      for (let i = 0; i < 8; i++) {
        let a = i * 2.4;
        g.circle(244 + 164 * p + 17 * Math.cos(a), 165 + 12 * Math.sin(a), 17, t > 0.72 ? "#6e645b" : ivory);
      }
      for (let j = 0; j < 3; j++)
        g.path(
          [
            [364 + 32 * j, 238],
            [388 + 32 * j, 171 - 12 * Math.sin(t * 9 + j)],
            [410 + 32 * j, 238],
          ],
          null,
          0,
          j % 2 ? brass : clay,
          true,
        );
      cap(g, "Kaydedilen olay  →  yorumlanan bağ");
    },
  );
  function streets(g) {
    for (let y of [133, 206, 267]) g.line(110, y, 686, y, "#536e76", 9);
    for (let x of [180, 350, 535, 652]) g.line(x, 102, x, 282, "#536e76", 9);
  }
  add(
    "platon-felsefesi",
    "İki rehber, bir kapalı yol",
    "Her iki rehber de ilk gün doğru adrese ulaşıyor. Yol kapanınca ikinci bir deneme yap.",
    [
      ["İlk varış", "Aynı doğru sonuca ulaşmak, yolun neden doğru olduğunu bilen kişiyi ayırmaya yetmez."],
      ["Değişiklik", "Kestirme geçit kapandığında ezberlenen yol kesilir."],
      [
        "Gerekçe",
        "Yeni bir güzergâh kurup neden aynı adrese ulaştığını açıklayabilmek, bilginin gerekçesi için yeni bir sınamadır.",
      ],
    ],
    (g, t) => {
      streets(g);
      let pts = g.choice
        ? [
            [180, 267],
            [180, 133],
            [652, 133],
            [652, 206],
          ]
        : [
            [180, 267],
            [350, 267],
            [350, 206],
            [652, 206],
          ];
      if (g.choice) g.line(338, 232, 362, 246, clay, 8);
      let k = Math.min(2, Math.floor(t * 3)),
        p = t === 1 ? 1 : (t * 3) % 1,
        [a, b] = [pts[k], pts[k + 1]];
      g.path(pts, g.colors.teal, 3);
      g.circle(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, 10, brass);
      cap(g, "Başlangıçtan aynı adrese iki güzergâh");
    },
    ["İlk güzergâh", "Kestirme kapalı"],
  );
  add(
    "pragmatizm",
    "İki sulama ölçütü",
    "“En iyi sulama” iddiasını iki farklı gözlenebilir sonuca çevir.",
    [
      ["İki deneme", "Dört kap, iki farklı dağıtım düzeninde sulanır."],
      ["Eşitlik", "İlk düzende her kap üç birim su alır. Dağılım eşittir."],
      [
        "Tasarruf",
        "İkinci düzende toplam sekiz birim kullanılır, kaplar farklı pay alır. Hangi sonucun başarı sayıldığı iddianın anlamını değiştirir.",
      ],
    ],
    (g, t) => {
      let a = g.choice ? [1, 2, 2, 3] : [3, 3, 3, 3];
      a.forEach((n, i) => {
        let x = 161 + 155 * i;
        g.path(
          [
            [x - 40, 143],
            [x - 34, 264],
            [x + 34, 264],
            [x + 40, 143],
          ],
          ivory,
          3,
        );
        g.rect(x - 31, 260 - n * 28 * t, 62, n * 28 * t, g.colors.blue);
        label(g, x, 289, String(n));
      });
      cap(g, g.choice ? "Toplam 8 birim" : "Toplam 12 birim");
    },
    ["Eşit dağıtım", "Az su"],
  );
  add(
    "rasyonalist-felsefe",
    "Kitap başka yerde olabilir mi?",
    "Masanın üzerindeki bir olgu ile zorunlu bir doğruyu karşılaştır.",
    [
      ["Olgu", "Kitap masanın üzerindedir. Bu, gösterilen ilk durumda doğrudur."],
      ["Olası durum", "Kitabı rafa taşımak çelişki doğurmadan tasarlanabilir."],
      [
        "Gerekçe",
        "Bir olayın niçin böyle olduğunu açıklamak ile başka türlü olamayacağını kanıtlamak farklı işlerdir.",
      ],
    ],
    (g, t) => {
      g.rect(139, 231, 243, 13, stone);
      g.rect(163, 244, 12, 49, stone);
      g.rect(338, 244, 12, 49, stone);
      g.rect(495, 154, 165, 11, clay);
      let landing = g.phase(t, 0.03, 0.38),
        p = g.choice ? g.phase(t, 0.46, 0.94) : 0;
      book(g, 177 + 85 * landing + 315 * p, 125 + 92 * landing - 77 * p - 35 * Math.sin(p * Math.PI));
      if (t > 0.4) {
        const r = g.phase(t, 0.4, 0.95);
        g.line(222, 260, 222 + 90 * r, 260, brass, 3);
        g.line(541, 181, 541 + 78 * r, 181, stone, 2);
      }
      cap(g, g.choice ? "İlk durumdan raf örneğine geçiş" : "Kitap masada  •  raf olası başka bir yer");
    },
    ["Masa", "Raf"],
  );
  add(
    "sokrates-oncesi-felsefe",
    "Kalan iz değişimi nasıl gösterir?",
    "Odun parçasının kül ve dumanla yer değiştirmesini düşünce örneği olarak izle.",
    [
      ["Odun", "Başlangıçta gövde tek parça olarak ayırt edilir."],
      ["İzler", "Görünüş, renk ve dağılım değişir. Gözlemci aynı odun parçasını seçmekte güçlük çeker."],
      [
        "Soru",
        "Görünür değişimden varlığın yoktan doğduğu ya da yokluğa gittiği sonucu doğrudan çıkmaz. Parmenides’in itirazı bu geçişi sorgular.",
      ],
    ],
    (g, t) => {
      g.rect(246, 224, 263 * (1 - 0.8 * t), 29, "#926249", ivory);
      for (let i = 0; i < 21; i++) {
        let p = g.phase(t, i * 0.018, 0.5 + i * 0.018);
        g.circle(279 + i * 9, 260 - p * (i % 4) * 2, 1 + 4 * p, stone);
        if (p) g.circle(288 + i * 8 + 14 * Math.sin(i), 219 - p * (48 + i * 3), 2 + 5 * p, "#879193");
      }
      cap(g, "Tek parça  →  dağılmış izler");
    },
  );
  add(
    "yapisalcilik-ve-sonrasi",
    "Katılımcı adı kime mikrofon verir?",
    "Aynı adla kaydedilmiş kişilerin söz alma koşullarını incele.",
    [
      ["Ad", "Üç kişi de yönetmelikte “katılımcı” olarak geçer."],
      ["Düzen", "Söz sırası ve mikrofona erişim ayrıca kurala bağlanır."],
      [
        "Ayrım",
        "Sözcüğün anlam ilişkisi ile kurumun fiilî konuşma koşulları farklı araştırma soruları doğurur.",
      ],
    ],
    (g, t) => {
      for (let i = 0; i < 3; i++) {
        let x = 204 + i * 194;
        person(g, x, 249, i === 1 ? clay : stone, 1.4);
        label(g, x, 285, "Katılımcı");
        chair(g, x + 47, 222);
      }
      let x = 204 + 194 * g.phase(t, 0.25, 0.8);
      g.line(x, 146, x, 182, brass, 4);
      g.circle(x, 143, 9, brass);
      cap(g, "Aynı ad  •  sınırlı söz sırası");
    },
  );
  add(
    "din-felsefesi-ve-kelam",
    "Tek kanıt iki varsayımı nasıl etkiler?",
    "Renkli taşlar, iki varsayıma ait kurgusal olasılıkları görünür kılıyor.",
    [
      ["Başlangıç", "Öğretim örneğinde iki varsayıma eşit başlangıç ağırlığı ver."],
      [
        "Olabilirlik",
        "Gözlenen E türü birinci kutudaki on taşın ikisinde, ikinci kutudaki on taşın altısında renkle işaretlidir.",
      ],
      [
        "Güncelle",
        "E gözlenince eşit başlangıç ağırlıkları 2’ye 6 oranına dönüşür. Sonuç seçilen sayılara bağlıdır, dünya görüşleri için ölçülmüş oranlar değildir.",
      ],
    ],
    (g, t) => {
      const choose = g.phase(t, 0.15, 0.57),
        merge = g.phase(t, 0.54, 0.96);
      [2, 6].forEach((n, i) => {
        let x = 218 + i * 359;
        g.rect(x - 103, 117, 206, 119, null, stone, 3);
        for (let k = 0; k < 10; k++) {
          const marked = k < n;
          const xx = x - 74 + (k % 5) * 36,
            yy = 154 + Math.floor(k / 5) * 47;
          const pos = i ? k + 2 : k,
            tx = 281 + pos * 34;
          g.circle(
            marked ? xx + (tx - xx) * merge : xx,
            marked ? yy + (277 - yy) * merge : yy,
            12,
            marked ? (i ? clay : brass) : "#52626a",
          );
          if (!marked && choose > 0)
            g.line(xx - 8 * choose, yy - 7 * choose, xx + 8 * choose, yy + 7 * choose, black, 3);
        }
        label(g, x, 96, i ? "İkinci varsayım" : "Birinci varsayım");
      });
      cap(g, merge > 0.5 ? "E koşulunda kalan sekiz taş: 2 ve 6" : "E ile uyumlu taşları kutularında bul.");
    },
  );
  add(
    "karsilastirmali-dinler-tarihi",
    "Ay ayı mevsim çizgisinde kayar",
    "On iki ortalama ay ayını bir güneş yılı ile aynı halkada karşılaştır.",
    [
      ["Aylar", "Bir sinodik ay yaklaşık 29,53 gündür. On iki ay yaklaşık 354,37 gün eder."],
      ["Güneş yılı", "Güneş yılı yaklaşık 365,24 gün sürer. İki uzunluk arasında yaklaşık 10,88 gün vardır."],
      [
        "Kayma",
        "Ay takvimindeki aynı tarih her güneş yılında mevsimler içinde yaklaşık on bir gün daha erkene gelir. Takvim uygulamalarında ay başlangıcı ayrıca belirlenir.",
      ],
    ],
    (g, t) => {
      for (let j = 0; j < 12; j++) {
        let a = (j * Math.PI) / 6 - Math.PI / 2;
        g.circle(402 + 103 * Math.cos(a), 180 + 103 * Math.sin(a), 4, stone);
      }
      ring(g, 402, 180, 85, t, brass);
      ring(g, 402, 180, 64, (t * 354.367) / 365.242, g.colors.teal);
      g.circle(402, 180, 23, ivory);
      cap(g, "Güneş yılı 365,24 gün  •  on iki ay ayı 354,37 gün");
    },
  );
  window.AcelyaScenes.register(scenes);
})();
