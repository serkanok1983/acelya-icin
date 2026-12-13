window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kenar-notu-ve-ana-metin"] = {
  "predict": "Güz sözcüğünün konumu, köprünün bitiş tarihini kimin söylediğine dair yorumunu nasıl etkiler?",
  "transfer": {
    "prompt": "Bir seyahatnamede “üç gün kaldık” yazıyor. Kenarda başka bir el “beş gün” demiş ama hiçbir satırı işaretlememiş. Ziyaretin süresini nasıl aktarırsın?",
    "answer": "Ana metindeki üç günlük süreyi aktarırken kenardaki beş gün kaydını ayrıca belirtebilirsin. İki ifade aynı ziyarete ait olmayabilir. Bir bağlantı işareti ya da ikinci bir nüsha bu belirsizliği azaltabilir."
  },
  "slug": "kenar-notu-ve-ana-metin",
  "title": "Kenar Notu Kimin Sesi?",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir seyahat anlatısının satırları düzenli ilerlerken kenarda kısacık bir “hayır” beliriyor. Bir sayfanın kıyısındaki itiraz işareti hangi koşulda ana metinden ayrı aktarılmalıdır?",
  "hook": "Bir sayfanın kıyısındaki itiraz işareti hangi koşulda ana metinden ayrı aktarılmalıdır?",
  "bigIdea": "Ana metindeki ifade ilk anlatımın hangi iddiayı kurduğunu gösterir. İddianın tarihsel doğruluğu ayrıca sınanır. Kenar notu özellikle mevsime karşı çıkar. Ana cümleyi değiştirmeden onunla birlikte sunulabilir.",
  "story": [
    "Bir seyahat anlatısının satırları düzenli ilerlerken kenarda kısacık bir “hayır” beliriyor. Cümle içine taşınırsa yolcunun kendi kendisiyle çeliştiği düşünülebilir. Önce işaretin yerini, bağlandığı satırı ve yazanı hakkında gerçekten bilinenleri ayır.",
    "“Köprü o yaz tamamlandı.” “Kenar, “o yaz”ın yanında / “Hayır, güzde!” / başka renkte mürekkep.” Farklı mürekkep ayrı bir yazma anıyla uyumludur. Yazarın mutlaka başka bir kişi olduğunu yalnız renk üzerinden ileri süremezsin. Not, köprünün gerçekten güzde bittiğinin bağımsız ispatı değildir. Tarihli bir teslim tutanağı iki iddianın değerlendirilmesine yardım eder."
  ],
  "core": [
    {
      "heading": "Kenar notu",
      "body": "Sayfanın ana yazı alanı dışına düşülen açıklama veya itiraz. Anlatıcının cümlesi bitişi yaz aylarına yerleştirir. Okuduğun satırda bir itiraz yoktur. Ana metindeki ifade ilk anlatımın hangi iddiayı kurduğunu gösterir. İddianın tarihsel doğruluğu ayrıca sınanır."
    },
    {
      "heading": "Bağlama işareti",
      "body": "Bir notu ilişkili olduğu metin yerine götüren çizgi veya simge. Kenar notu özellikle mevsime karşı çıkar. Ana cümleyi değiştirmeden onunla birlikte sunulabilir. Farklı mürekkep ayrı bir yazma anıyla uyumludur. Yazarın mutlaka başka bir kişi olduğunu yalnız renk üzerinden ileri süremezsin."
    },
    {
      "heading": "Yazı eli",
      "body": "Bir yazma parçasını kaleme alan elin ayırt edilen yazı özellikleri. Kenar notu niceliği sınırlar, sayfadaki geri kalan ifadeleri değiştirmez. Not, köprünün gerçekten güzde bittiğinin bağımsız ispatı değildir. Tarihli bir teslim tutanağı iki iddianın değerlendirilmesine yardım eder."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Ana satır · ilk okuma",
        "predict": "Bir sayfanın kıyısındaki itiraz işareti hangi koşulda ana metinden ayrı aktarılmalıdır?",
        "do": "“Ana satır” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Anlatıcının cümlesi bitişi yaz aylarına yerleştirir. Okuduğun satırda bir itiraz yoktur.",
        "explain": "Ana metindeki ifade ilk anlatımın hangi iddiayı kurduğunu gösterir. İddianın tarihsel doğruluğu ayrıca sınanır."
      },
      {
        "title": "Kenar kaydı · karşılaştırma",
        "predict": "“Kenar kaydı” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Anlatıcının cümlesi bitişi yaz aylarına yerleştirir. Okuduğun satırda bir itiraz yoktur.",
        "do": "“Kenar kaydı” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Kenar notu özellikle mevsime karşı çıkar. Ana cümleyi değiştirmeden onunla birlikte sunulabilir.",
        "explain": "Farklı mürekkep ayrı bir yazma anıyla uyumludur. Yazarın mutlaka başka bir kişi olduğunu yalnız renk üzerinden ileri süremezsin."
      },
      {
        "title": "Yazı eli · sınır",
        "predict": "Köprünün bitiş mevsimini bildirirken iki sesi tek bir tarih gibi yazabilir misin?",
        "do": "Ana cümledeki zaman sözünü ve kenardaki düzeltmeyi ayrı satırlara aktar. Her satıra konuşanın yerini ekle.",
        "observe": "Ana metin yaz mevsimini, kenar notu güz mevsimini önerir. Renk farkı bu iki iddiadan hangisinin doğru olduğunu göstermez.",
        "explain": "Not, köprünün gerçekten güzde bittiğinin bağımsız ispatı değildir. Tarihli bir teslim tutanağı iki iddianın değerlendirilmesine yardım eder."
      }
    ]
  },
  "wow": [
    {
      "title": "Ana satır",
      "body": "Anlatıcının cümlesi bitişi yaz aylarına yerleştirir. Okuduğun satırda bir itiraz yoktur. Ana metindeki ifade ilk anlatımın hangi iddiayı kurduğunu gösterir. İddianın tarihsel doğruluğu ayrıca sınanır."
    },
    {
      "title": "Kenar kaydı",
      "body": "Kenar notu özellikle mevsime karşı çıkar. Ana cümleyi değiştirmeden onunla birlikte sunulabilir. Farklı mürekkep ayrı bir yazma anıyla uyumludur. Yazarın mutlaka başka bir kişi olduğunu yalnız renk üzerinden ileri süremezsin."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Not, köprünün gerçekten güzde bittiğinin bağımsız ispatı değildir. Tarihli bir teslim tutanağı iki iddianın değerlendirilmesine yardım eder."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte kenar notu",
    "prompt": "Bir marjda “pek azı” yazıyor ve çizgi ana metindeki “hepsi”ne uzanıyor. İki sesi nasıl gösterirsin?",
    "steps": [
      "Bağlantı çizgisi itirazın “hepsi” sözcüğüne yönelik olduğunu gösterir.",
      "Kenar notu niceliği sınırlar, sayfadaki geri kalan ifadeleri değiştirmez."
    ],
    "result": "Ana cümleyi koru ve “pek azı” sözünü bağlı olduğu sözcükle ilişkili not olarak aktar."
  },
  "misconceptions": [
    {
      "myth": "Kenar notunu kaynak belirtmeden ana cümleye katmak.",
      "truth": "Ana metindeki ifade ilk anlatımın hangi iddiayı kurduğunu gösterir. İddianın tarihsel doğruluğu ayrıca sınanır. Ana cümleyi koru ve “pek azı” sözünü bağlı olduğu sözcükle ilişkili not olarak aktar."
    },
    {
      "myth": "Mürekkep renginden yazarın adını belirlemek.",
      "truth": "Farklı mürekkep ayrı bir yazma anıyla uyumludur. Yazarın mutlaka başka bir kişi olduğunu yalnız renk üzerinden ileri süremezsin. Not, köprünün gerçekten güzde bittiğinin bağımsız ispatı değildir. Tarihli bir teslim tutanağı iki iddianın değerlendirilmesine yardım eder."
    }
  ],
  "glossary": [
    {
      "term": "Kenar notu",
      "definition": "Sayfanın ana yazı alanı dışına düşülen açıklama veya itiraz."
    },
    {
      "term": "Bağlama işareti",
      "definition": "Bir notu ilişkili olduğu metin yerine götüren çizgi veya simge."
    },
    {
      "term": "Yazı eli",
      "definition": "Bir yazma parçasını kaleme alan elin ayırt edilen yazı özellikleri."
    },
    {
      "term": "Tanık",
      "definition": "Bir metnin belirli bir yerdeki okumasını koruyan yazılı kaynak."
    },
    {
      "term": "Editör",
      "definition": "Yayıma hazırladığı metin için seçimini ve bu seçimin dayanağını açıklayan kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Kenar notu",
      "Bağlama işareti",
      "Yazı eli"
    ],
    "body": [
      "“Kenar Notu Kimin Sesi?” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: Bir marjda “pek azı” yazıyor ve çizgi ana metindeki “hepsi”ne uzanıyor. İki sesi nasıl gösterirsin? Kenar notu niceliği sınırlar, sayfadaki geri kalan ifadeleri değiştirmez. Not, köprünün gerçekten güzde bittiğinin bağımsız ispatı değildir. Tarihli bir teslim tutanağı iki iddianın değerlendirilmesine yardım eder."
    ]
  },
  "quiz": [
    {
      "question": "“Ana satır” ile “Kenar kaydı” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Kenar notunu kaynak belirtmeden ana cümleye katmak",
        "Kenar notu özellikle mevsime karşı çıkar. Ana cümleyi değiştirmeden onunla birlikte sunulabilir.",
        "Mürekkep renginden yazarın adını belirlemek"
      ],
      "answer": 1,
      "explanation": "Farklı mürekkep ayrı bir yazma anıyla uyumludur. Yazarın mutlaka başka bir kişi olduğunu yalnız renk üzerinden ileri süremezsin."
    },
    {
      "question": "Sayfanın ana yazı alanı dışına düşülen açıklama veya itiraz Bu tanım hangi terime ait?",
      "options": [
        "Bağlama işareti",
        "Yazı eli",
        "Kenar notu"
      ],
      "answer": 2,
      "explanation": "Kenar notu bu örnekte şöyle izlenebilir: Anlatıcının cümlesi bitişi yaz aylarına yerleştirir. Okuduğun satırda bir itiraz yoktur."
    },
    {
      "question": "Bir marjda “pek azı” yazıyor ve çizgi ana metindeki “hepsi”ne uzanıyor. İki sesi nasıl gösterirsin?",
      "options": [
        "Ana cümleyi koru ve “pek azı” sözünü bağlı olduğu sözcükle ilişkili not olarak aktar.",
        "Mürekkep renginden yazarın adını belirlemek.",
        "Kenar notunu kaynak belirtmeden ana cümleye katmak."
      ],
      "answer": 0,
      "explanation": "Bağlantı çizgisi itirazın “hepsi” sözcüğüne yönelik olduğunu gösterir. Kenar notu niceliği sınırlar, sayfadaki geri kalan ifadeleri değiştirmez."
    }
  ],
  "next": [
    {
      "href": "siir-cozumleme.html",
      "title": "Şiir Çözümleme",
      "why": "Metindeki bir tercihin sözcük ve dize sınırına etkisini incele."
    },
    {
      "href": "akademik-yazma-ve-kaynak-kullanimi.html",
      "title": "Akademik Yazma",
      "why": "Bir editör kararını hangi kaynağa dayandırdığını belirt."
    }
  ],
  "sources": [
    {
      "title": "TEI P5 · Notların işaretlenmesi",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-note.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Notların işaretlenmesi."
    },
    {
      "title": "TEI P5 · Yazı eli değişikliği",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-handShift.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Yazı eli değişikliği."
    }
  ],
  "revision": "Aralık 2026"
};
