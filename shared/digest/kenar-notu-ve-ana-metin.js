window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kenar-notu-ve-ana-metin"] = {
  "predict": "Alt kopyada iki ayrı mevsimi ve “Hayır” sözünü bulmayı bekliyor musun?",
  "transfer": {
    "prompt": "Bir fotoğrafın arkasında “1912”, hemen yanında kurşun kalemle “1913?” yazıyor. Müze kaydına nasıl geçirirsin?",
    "answer": "İkisini de konumları, yazı araçları ve soru işaretiyle kaydederim. Fotoğrafın hangi yıl çekildiği için tarihli bir albüm ya da çekim defteri ararım."
  },
  "slug": "kenar-notu-ve-ana-metin",
  "title": "Kenar Notu Kimin Sesi?",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kenar notunu satıra alıp yayın açıklamasının kaybolan ilk okumayı nasıl geri getirdiğini inceliyor.",
  "hook": "Sayfa kenarındaki itiraz metne taşınırsa ne kaybederiz? Yolcu “Köprü o yaz tamamlandı” yazmış. Kenarda kırmızı bir ses yükseliyor. “Hayır, güzde!” Bu itirazı haklı bulup cümlede “yaz” yerine “güz” yazsan bir sonraki okur tartışmayı görebilir mi?",
  "bigIdea": "Ana satır ile kenarındaki not birbiriyle konuşabilir. İkisini ayırarak yayımlamak hem ilk cümleyi hem de ona getirilen itirazı görünür tutar. Yer veya renk farkı tek başına yazan kişiyi belirlemez.",
  "story": [
    "Kütüphanede bir yolculuk defterini temize çekiyorsun. Ana satırda köprünün o yaz bittiği yazılı. Hemen sağında kırmızı mürekkeple iki kelime var. “Hayır, güzde!” Kalemini kaldırıyorsun. Kopya kâğıdında sağa bu kadar geniş bir boşluk bırakmadın.",
    "İlk denemende “Köprü o güzde tamamlandı.” yazdın. Sayfayı yanındaki okura verdin. Köprünün ne zaman bittiğini sorunca “Güzde.” dedi. Peki, sayfada bu konuda tartışan kaç ses duydun? Okur şaşırdı. Yazdığın cümlede bir anlaşmazlığın izi kalmamıştı.",
    "İkinci kez kopyalarken satırı olduğu gibi koru. Bu kez alta bir açıklama ekle. “Sağ kenarda, ‘o yaz’ sözünün hizasında kırmızı mürekkeple ‘Hayır, güzde!’ yazıyor.” Okur artık mevsimlerden hangisini seçeceğine karar vermeden önce iki iddiayı da görebilir."
  ],
  "core": [
    {
      "heading": "Kenar boşluğu da bir ipucu",
      "body": "Bir satırın tam karşısında “Hayır” yazması, hangi ifadeye itiraz edildiğini düşündürebilir. İtirazı bağlayan bir ok veya aynı küçük işaret iki yerde de varsa ilişkinin dayanağı güçlenir. Bu ipucu, notu yazanın adını henüz vermez."
    },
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
    "intro": "Yaz ve güz ifadelerini yerine koy. Bir sözcüğün yerini kaydetmekle onu kimin yazdığını belirlemek arasındaki farkı gözle.",
    "experiments": [
      {
        "title": "Yolcunun cümlesi",
        "predict": "İlk satırda köprünün tamamlanması hangi mevsime bağlanmış?",
        "do": "“Ana satır”ı seç. Cümledeki zaman ifadesini bul ve aynen yaz.",
        "observe": "“O yaz” sözü tamamlanma eylemini bir mevsime yerleştiriyor.",
        "explain": "Yolcunun iddiasını aktardın. Bunu bir takvim yılına çevirecek bilgi henüz yok.",
        "id": "deney-ana-satir-ilk-okuma"
      },
      {
        "title": "İtirazı yerleştir",
        "predict": "“Güzde”yi ana satıra alırsan eylem mi, zaman mı değişir?",
        "do": "“Kenar kaydı”nı aç. Sonra iki parçayı yan yana getir ve “güzde”yi ilk cümlede uygun bir yere koy.",
        "observe": "Mevsimi değiştirince köprü ve tamamlanma eylemi aynı kalıyor.",
        "explain": "Konum ve anlam aynı bağı destekliyor. Yine de notu yazanın adını bu yolla öğrenemeyiz.",
        "id": "deney-kenar-kaydi-karsilastirma"
      },
      {
        "title": "El yazısına dön",
        "predict": "Dizilmiş iki sözcüğün benzer biçimi aynı kişinin yazdığını kanıtlar mı?",
        "do": "İki kayıttaki “a” harfini bul. Ekranda gördüğün biçimle asıl sayfadaki el yazısı arasındaki farkı düşün.",
        "observe": "Ekranda “yaz” ve “Hayır” aynı yazı tipiyle dizilmiş. Eski harflerin kalem hareketlerini göremiyoruz.",
        "explain": "Yazı elini araştırmak için sayfanın görüntüsüne dönüp tekrar eden harf örneklerini karşılaştırmak gerekir.",
        "id": "deney-yazi-eli-sinir"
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
    "title": "Vapurun günü",
    "prompt": "Ana satırda “Cuma ayrıldık”, kenarda “Salı!” yazıyor. Yeni bir kopyada yalnız “Salı ayrıldık” var. Hangi iki bilgiyi yitiriyorsun?",
    "steps": [
      "İlk satırdaki cuma günü artık görünmüyor. Okur başka bir günün de yazılmış olduğunu öğrenemiyor.",
      "“Salı!” ifadesinin kenarda ve ünlemli olduğu bilgisi de ortadan kalkmış."
    ],
    "result": "Yeni kopya tek günü aktarır. İki okuma arasındaki ilişkiyi korumak için ilk satırı ve notun konumunu ayrıca göster."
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
  },
  "reading": {
    "question": "Sayfa kenarındaki itiraz metne taşınırsa ne kaybederiz?",
    "intro": "Yolcu “Köprü o yaz tamamlandı” yazmış. Kenarda kırmızı bir ses yükseliyor. “Hayır, güzde!” Bu itirazı haklı bulup cümlede “yaz” yerine “güz” yazsan bir sonraki okur tartışmayı görebilir mi?",
    "lens": "Üst yaprakta iki mevsimi bul. Alt yaprağa geçerken “Hayır” sözcüğünün ve ilk mevsimin izini sür. Hangileri geride kalıyor?",
    "takeaway": "Kenar notunu yeriyle kaydet. Böylece tartışmanın iki tarafını korur, notun kime ait olduğunu ve hangi mevsimin doğru olduğunu ayrıca araştırabilirsin.",
    "practice": "İtirazın değiştirdiği sözü bul"
  }
};
