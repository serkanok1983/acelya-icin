window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kenar-notu-ve-ana-metin"] = {
  "predict": "Yeni kopyada yalnız bir mevsim gören okur, eski sayfadaki anlaşmazlığı fark edebilir mi?",
  "transfer": {
    "prompt": "Bir seyahatnamede “üç gün kaldık” yazıyor. Kenarda başka bir el “beş gün” demiş ama hiçbir satırı işaretlememiş. Ziyaretin süresini nasıl aktarırsın?",
    "answer": "Ana metindeki üç günlük süreyi aktarırken kenardaki beş gün kaydını ayrıca belirtebilirsin. İki ifade aynı ziyarete ait olmayabilir. Bir bağlantı işareti ya da ikinci bir nüsha bu belirsizliği azaltabilir."
  },
  "slug": "kenar-notu-ve-ana-metin",
  "title": "Kenar Notu Kimin Sesi?",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Köprü yazın mı bitti, güzün mü? Bir kenar notunu kopyalarken yerini değiştir ve yeni okurun hangi itirazı artık göremediğini bul.",
  "hook": "Yolcu “Köprü o yaz tamamlandı.” yazmış. Kenarda kırmızı mürekkeple “Hayır, güzde!” diyor. Bu iki sözü tek cümleye indirirsen kimin sözünü aktarmış olursun?",
  "bigIdea": "Notun sayfadaki yeri, kimin neyi ileri sürdüğünü yorumlamamıza yardım eder. Bir kenar notu ana satıra geçtiğinde önceki okuma ve ona yöneltilen itiraz görünmez olabilir.",
  "story": [
    "Kütüphanede bir yolculuk defterini temize çekiyorsun. Ana satırda köprünün o yaz bittiği yazılı. Hemen sağında kırmızı mürekkeple iki kelime var. “Hayır, güzde!” Kalemini kaldırıyorsun. Kopya kâğıdında sağa bu kadar geniş bir boşluk bırakmadın.",
    "İlk denemende “Köprü o güzde tamamlandı.” yazdın. Sayfayı yanındaki okura verdin. Köprünün ne zaman bittiğini sorunca “Güzde.” dedi. Peki, sayfada bu konuda tartışan kaç ses duydun? Okur şaşırdı. Yazdığın cümlede bir anlaşmazlığın izi kalmamıştı.",
    "İkinci kez kopyalarken satırı olduğu gibi koru. Bu kez alta bir açıklama ekle. “Sağ kenarda, ‘o yaz’ sözünün hizasında kırmızı mürekkeple ‘Hayır, güzde!’ yazıyor.” Okur artık mevsimlerden hangisini seçeceğine karar vermeden önce iki iddiayı da görebilir."
  ],
  "core": [
    {
      "heading": "Yer de bilgi taşır",
      "body": "Bir notun hangi satırın yanında durduğunu, metinde bir işarete bağlanıp bağlanmadığını ve sözlerinin hangi ifadeye uyduğunu ayrı ayrı kaydet. “Güzde” zaman bildiriyor. Yanındaki “o yaz” sözüyle anlam bakımından da ilişki kurabiliyoruz."
    },
    {
      "heading": "İtiraz eden kim?",
      "body": "Kırmızı mürekkebi fark etmek kolay. Onu kimin kullandığını bilmek daha güç. Aynı kişi başka bir kalemle metnine dönmüş olabilir. Harflerin birleşme biçimini ve tekrarlanan harfleri karşılaştır. İmza ya da tarih varsa onları da incele."
    },
    {
      "heading": "Metnin tarihi ve köprünün tarihi",
      "body": "İki sayfayı karşılaştırarak “güzde” sözünün kopyaya nasıl girdiğini gösterebilirsin. Köprünün gerçekte hangi gün bittiği için başka kayıtlara başvurursun. Yapımın tamamlanmasıyla açılış töreninin aynı güne denk gelip gelmediğini de sor."
    }
  ],
  "lab": {
    "intro": "Bir sayfayı iki ayrı biçimde kopyala. Ana satırla kenar kaydını ayrı ayrı açıp her birini kendi sözcükleriyle aktar.",
    "experiments": [
      {
        "title": "Ana satır · ilk okuma",
        "predict": "Yalnız ana satırdan hareketle okura hangi mevsimi bildirirsin?",
        "do": "“Ana satır”ı seç. Cümledeki zaman ifadesini bul ve aynen yaz.",
        "observe": "“O yaz” sözü tamamlanma eylemini bir mevsime yerleştiriyor.",
        "explain": "Yolcunun iddiasını aktardın. Bunu bir takvim yılına çevirecek bilgi henüz yok."
      },
      {
        "title": "Kenar kaydı · karşılaştırma",
        "predict": "Kenardaki “Hayır” sözü cümlenin hangi kısmına karşı çıkıyor?",
        "do": "“Kenar kaydı”nı aç. Sonra iki parçayı yan yana getir ve “güzde”yi ilk cümlede uygun bir yere koy.",
        "observe": "Mevsimi değiştirince köprü ve tamamlanma eylemi aynı kalıyor.",
        "explain": "Konum ve anlam aynı bağı destekliyor. Yine de notu yazanın adını bu yolla öğrenemeyiz."
      },
      {
        "title": "Yazı eli · sınır",
        "predict": "İtirazı yazanın başka bir kişi olduğunu hangi karşılaştırmayla sınarsın?",
        "do": "İki kayıttaki “a” harfini bul. Ekranda gördüğün biçimle asıl sayfadaki el yazısı arasındaki farkı düşün.",
        "observe": "Ekranda “yaz” ve “Hayır” aynı yazı tipiyle dizilmiş. Eski harflerin kalem hareketlerini göremiyoruz.",
        "explain": "Yazı elini araştırmak için sayfanın görüntüsüne dönüp tekrar eden harf örneklerini karşılaştırmak gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "“Hayır” kaybolunca",
      "body": "Kopyada “güzde” sözcüğünü korusan da “Hayır”ı atınca onun başka bir iddiaya cevap olduğunu gösteren en açık ipucunu silersin."
    },
    {
      "title": "Sağ kenar daralırsa",
      "body": "İtirazı sayfanın altına taşıman gerekebilir. “Sağ kenarda, ‘o yaz’ın yanında” diye başlayan bir not, yeni düzende eski konumu okura geri verir."
    },
    {
      "title": "Üç kopya birden",
      "body": "Aynı kopyadan çıkarılan üç nüshada “güzde” yazabilir. Üçünün de dayandığı kaynak tek olduğunda köprünün bitişi için üç bağımsız tanık elde etmiş olmazsın."
    }
  ],
  "worked": {
    "title": "Han mı, köy mü?",
    "prompt": "“Sabah hana vardık.” satırında “hana” sözcüğünün üstünde bir yıldız var. Sayfanın altında aynı yıldızla “köye” yazılmış. Bunu nasıl yayımlarsın?",
    "steps": [
      "Satırı yıldızıyla birlikte aktar. Alttaki notu da ayrı bir yerde göster.",
      "İki yıldız, “köye” ile “hana” arasında açık bir bağ kuruyor. Bir yer adıyla zaman ifadesini eşleştirme ihtimali azalıyor.",
      "Ana satır silinmiş mi, üstü çizilmiş mi, incele. Örnekte böyle bir iz bildirilmemiş."
    ],
    "result": "“Sabah hana* vardık.” satırına “* Sayfa altında aynı işaretin yanında ‘köye’ yazılı.” açıklamasını eklerim. İki okuma da görülebilir."
  },
  "misconceptions": [
    {
      "myth": "İki renk gördüğümde iki ayrı yazar sayabilirim.",
      "truth": "Aynı kişi kalem değiştirebilir. Kalınlık, eğim ve harf bağlantıları gibi ayrıntılarla birlikte değerlendirdiğinde renk daha anlamlı bir ipucu olur."
    },
    {
      "myth": "Düzeltme daha sonra geldiğine göre daha güvenilir.",
      "truth": "Notun sahibi de yanılabilir. İki mevsimden birini seçmek için köprünün hangi aşamasından söz edildiğini ve tarihli belgeleri araştır."
    }
  ],
  "glossary": [
    {
      "term": "Kenar notu",
      "definition": "Sayfanın ana yazı alanı dışına düşülen açıklama veya itiraz."
    },
    {
      "term": "Bağlama işareti",
      "definition": "Bir notun hangi sözcük veya satırla ilgili olduğunu belirten çizgi ya da simge."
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
      "Kendi kopyanı bir arkadaşına yalnız metin olarak ver. Sonra aynı sayfanın yerleşimini göster. Arkadaşının notu hangi söze bağladığını iki durumda da kaydet. Bir sayfa görüntüsünü düz yazıya dönüştürürken hangi konum bilgisini açıklama olarak eklemen gerektiğine bu farkla karar ver."
    ]
  },
  "quiz": [
    {
      "question": "“Hayır, güzde!” ile “o yaz” arasındaki bağı en çok ne destekliyor?",
      "options": [
        "Notun kısa olması",
        "Kalemin kırmızı olması",
        "Aynı hizada iki mevsimden söz edilmesi"
      ],
      "answer": 2,
      "explanation": "Konum ve anlam birlikte belirli bir zaman ifadesine işaret ediyor."
    },
    {
      "question": "Kopyada yalnız “Köprü o güzde tamamlandı.” yazıyor. Hangi bilgi kayboldu?",
      "options": [
        "Önceki yaprakta yaz mevsiminin de geçtiği",
        "Yapının köprü olduğu",
        "Bir tamamlanma eylemi anlatıldığı"
      ],
      "answer": 0,
      "explanation": "Yeni cümledeki tek mevsim önceki okumayı ve ona yönelen itirazı gizliyor."
    },
    {
      "question": "Kenar notunu kimin yazdığını araştırmak için hangisi daha yararlı?",
      "options": [
        "Köprünün güncel uzunluğu",
        "İmzalı başka bir sayfadaki harf biçimleri",
        "Kopyadaki satır sayısı"
      ],
      "answer": 1,
      "explanation": "Yeterince çok harf örneği, yazı ellerini karşılaştırmaya yardım eder. Tek bir benzerlik kesin kimlik vermez."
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
      "note": "Bir notun metindeki yerini ve görevini kaydederken hangi ayrımlardan yararlanabileceğini incele."
    },
    {
      "title": "TEI P5 · Yazı eli değişikliği",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-handShift.html",
      "note": "Yazı elindeki olası değişimi bir notun konumundan ayrı olarak nasıl belirteceğine bak."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sayfa kenarı": {
      "at": 575,
      "question": "İki sözcüğün izlediği yollar alt yaprağın hangi bölümlerine yöneliyor?",
      "description": "“Yaz” ana satırın, “güzde” kenar boşluğunun üzerinde ilerliyor. İlk yaprakta iki mevsim de görünüyor."
    },
    "Satır içine alınmış": {
      "at": 822,
      "question": "Üst yapraktaki “Hayır” sözüne alt yaprakta ne oldu?",
      "description": "Yeni satırda “o güzde” okunuyor. Kopyanın kenarında bir itiraz yok. Üst satırdaki “yaz” da kopyaya geçmemiş."
    }
  }
};
