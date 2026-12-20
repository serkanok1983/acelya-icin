window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["motifte-geriye-okuma"] = {
  "predict": "İkinci ve üçüncü tuşlar hangi sırada yanacak? Orta adımda yarım ses yükselecek misin?",
  "transfer": {
    "prompt": "Sondan başa çaldığın ezgide ilk nota eskisinin sonuncusu kadar kısa. Bu, sürelerin de tersine döndüğünü gösterir mi?",
    "answer": "İlk eşleşme yeterli olmaz. Öteki notaların da sürelerini ilk dizinin sonundan geriye doğru kontrol ederim. Eşit süreli notalar iki işlemi ayırt etmeme yetmeyebilir."
  },
  "slug": "motifte-geriye-okuma",
  "title": "Motifi sondan başa duymak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Dört sesin yerlerini ters çeviriyor, süreleri notalara bağlayıp ayrı bir icrayla karşılaştırıyor.",
  "hook": "İlk ve son notayı değiştirmen yeter mi? Re, fa, mi, la dizisini tersinden çalmak isteyen biri la, fa, mi, re ile karşılık veriyor. Uçlar yer değişti. Ortadaki adım hâlâ aynı yöne gidiyor olabilir mi?",
  "bigIdea": "Bir motifin başını ve sonunu değiştirince dış çerçevesi ters görünür. Gerçekten sondan başa gidildiğini göstermek için her konumdaki sesin karşılığını ve varsa süresini izle.",
  "story": [
    "Çellistin dört notayı ayrı kartlara yazdığını düşün. Kartlar masada re, fa, mi, la sırasıyla duruyor. Son kartı alıp önüne koy. Masanın sağından bir kart daha alacaksın. Elin fa’ya mı, mi’ye mi gidiyor?",
    "Sağdan ikinci kart mi. Dolayısıyla doğru yanıt la–mi–fa–re olur. Arkadaşının la–fa–mi–re dizisinde yalnızca uçlar yer değiştirmiş. Tam da bu yüzden ortadaki iki sesi tek başına dinlemek, burada dört sesi yeniden dinlemekten daha açıklayıcı."
  ],
  "core": [
    {
      "heading": "Kendine karşılık gelen ses",
      "body": "Beş notalık bir motifte ilk ile sonu, ikinci ile dördüncüyü eşleştir. Üçüncü notaya geldiğinde yeri değişmez. Merkezde aynı sesi duymak bu yüzden geriye okuma savını tek başına çürütmez."
    },
    {
      "heading": "Aynı tuşlar, başka bir yol",
      "body": "Dört tuşa birer kez basman, hangi sırayla bastığını söylemez. Motifi tarif ederken seslerin yanında sıra numaralarını da tut. İlk vuruşa 1, son vuruşa 4 yaz."
    },
    {
      "heading": "Bir konumun eşi",
      "body": "Dört notalı örnekte karşılıklı konumların toplamı 5 eder. İkinci yerdeki fa’nın eşi 5 − 2 = 3 olur. Beş notada aynı hesabı 6 ile yaparsın. Bu kez üçüncü notanın eşi yine kendisidir."
    },
    {
      "heading": "Kulak hangi farkı yakalar?",
      "body": "Piyanoda mi ile fa arasında siyah tuş yoktur. Fa’dan mi’ye inerken yarım ses alçalırsın. Sırayı tersine çevirdiğinde mi’den fa’ya yarım ses yükselirsin. Ortadaki iki sesi mırıldanarak bu yönü sınayabilirsin."
    }
  ],
  "lab": {
    "intro": "Önce uçları, sonra içteki çifti de değiştir. İki hazır kayıtta yalnız orta sesleri dinleyerek sınamayı tekrarla.",
    "experiments": [
      {
        "id": "deney-ileri-sira-ilk-okuma",
        "title": "İç adım",
        "predict": "İleri çalarken fa’dan mi’ye hangi yönde gidiyorsun?",
        "do": "İleri sırada “Orta iki sesi dinle” düğmesini kullan. İkinci çubuktan üçüncüye bakarken sesleri mırıldan.",
        "observe": "Önce fa, sonra mi duyulur. Üçüncü çubuk ikinciden biraz daha aşağıdadır.",
        "explain": "Mi, fa’nın hemen solundaki beyaz tuştur. Aradaki tek basamak, yarım seslik inişi gösterir."
      },
      {
        "id": "deney-geriye-okuma-karsilastirma",
        "title": "İki komşuyu değiştir",
        "predict": "Sondan başlarsan fa ve mi hangi sırada gelir?",
        "do": "Geriye okumayı aç. Yalnız orta iki sesi dinle, ardından dört sesin tümünde aynı ikiliyi ara.",
        "observe": "Mi ikinci, fa üçüncü vuruşta. Bu kez çizgi yukarı çıkıyor.",
        "explain": "İlk motifin sonundan saydığında önce la’ya, sonra mi’ye ulaşırsın. Ortadaki çift ters sıraya girer."
      },
      {
        "id": "deney-perde-sirasi-sinir",
        "title": "Uzun nota",
        "predict": "Süreler de ters çevrilirse ilk uzun ses nerede duyulur?",
        "do": "Bir kâğıda re’nin altına iki çizgi, diğer notaların altına birer çizgi koy. Kartları sonuncudan başlayarak kopyala.",
        "observe": "Son sırada bu kez uzun bir re var. Sadece perde sırasını değiştirip ritmi yerinde tutsaydın uzun nota ilk sıradaki la olurdu.",
        "explain": "Kayıtta bütün sesler aynı uzunlukta. İki farklı ters çevirme kuralı burada aynı duyulur. Bir tek süreyi değiştirmek kuralları ayırt etmeye yeter."
      }
    ]
  },
  "wow": [
    {
      "title": "Tek sesle sınama",
      "body": "İkinci vuruştaki fa’yı değiştirip kalan üç sesi koru. Geriye okunan icrada yalnız üçüncü vuruş etkilenir. Eşleştirmeyi sınamak için her sesi birden değiştirmen gerekmez."
    },
    {
      "title": "Aynı duyulan iki yön",
      "body": "Re–fa–fa–re dizisi iki yönde de aynıdır. Eş konumlardaki sesler aynıysa sıranın ters çevrildiğini yalnız dinleyerek anlayamazsın."
    },
    {
      "title": "Kayıt bandını ters çevirirsen",
      "body": "Notaları sondan başa yeniden çaldığında her ses normal biçimde başlar ve söner. Bir kaydı tersten dinletmekse her sesin kendi içindeki başlangıç ve sönüşü de tersine çevirir."
    }
  ],
  "worked": {
    "title": "Beş konumu denetle",
    "prompt": "Do, re, sol, mi, la dizisi geriye okunuyor. Yeni üçüncü ve dördüncü sesler nedir?",
    "steps": [
      "Son sıradan başla. Beşinci la, dördüncü mi ilk iki yere gelir.",
      "Üçüncü sol yerinde kalır. Dördüncü sıraya eski ikinci ses re gelir."
    ],
    "result": "Yeni dizi la, mi, sol, re, do. İki yönde de ortadaki sol sabit kaldı."
  },
  "misconceptions": [
    {
      "myth": "Uçları doğruysa bütün motif tersten çalınmıştır.",
      "truth": "La–fa–mi–re ile la–mi–fa–re aynı notalarla başlayıp biter. Ortadaki iki adım iki farklı icrayı ele verir."
    },
    {
      "myth": "Geriye okuma her çıkıcı aralığı aynı yerde inici yapar.",
      "truth": "Geriye okumada son adım önce gelir. Seslerin bulunduğu yerleri sabit tutup her aralığın yönünü çevirmek ise başka bir işlemdir."
    }
  ],
  "glossary": [
    {
      "term": "Geriye okuma",
      "definition": "Bir ezgisel sıranın son elemanından başlayarak geriye doğru yeniden kurulması."
    },
    {
      "term": "Konum eşlemesi",
      "definition": "Bir dizideki sesin başka dizide hangi sıra numarasına denk geldiğini belirleme."
    },
    {
      "term": "Perde sırası",
      "definition": "Bir ezgide işitilen ses yüksekliklerinin zamana göre dizilişi."
    },
    {
      "term": "İcra",
      "definition": "Bir ezginin belirli bir zamanda ses, vurgu ve süre seçimleriyle gerçekleştirilmesi."
    },
    {
      "term": "Karşılaştırmalı dinleme",
      "definition": "Bir değişkeni izlemek için iki ses örneğini aynı ölçüte göre yeniden dinleme."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Geriye okuma",
      "Konum eşlemesi",
      "Perde sırası"
    ],
    "body": [
      "Uzunluğu n olan dizide i konumunun eşi n + 1 − i olur. Aynı işlemi ikinci kez yapınca n + 1 − (n + 1 − i) = i elde edersin. Kendi kendisinin tersi olan bu dönüşümü bir kez de nota ile süreyi birlikte taşıyarak sınayabilirsin."
    ]
  },
  "quiz": [
    {
      "question": "Re–fa–mi–la dizisinde hangi ses geriye okumada üçüncü vuruşa gelir?",
      "options": [
        "Mi",
        "Fa",
        "Re"
      ],
      "answer": 1,
      "explanation": "Dört seste ikinci ve üçüncü konumlar birbirinin eşidir. Üçüncü vuruşa ilk dizinin ikinci sesi fa gelir."
    },
    {
      "question": "Yedi notalı bir motifte hangi konum geriye okumada mutlaka yerinde kalır?",
      "options": [
        "Üçüncü",
        "Beşinci",
        "Dördüncü"
      ],
      "answer": 2,
      "explanation": "Sağdan da soldan da dördüncü nota aynıdır. Başka konumlarda aynı perde duyulabilir ama notalar yer değiştirmiştir."
    },
    {
      "question": "Hangi dizi sondan başa okunduğunda yine aynı duyulur? Bütün notalar eşit uzunlukta.",
      "options": [
        "Sol–re–mi–re–sol",
        "Sol–re–mi–fa–sol",
        "Sol–re–mi–mi–re"
      ],
      "answer": 0,
      "explanation": "İlk dizinin dış çifti sol, iç çifti re. Ortadaki mi kendisiyle eşleşir."
    }
  ],
  "next": [
    {
      "href": "muzik-kurami-ve-akort.html",
      "title": "Müzik Kuramı ve Akort",
      "why": "Sesler arasındaki uzaklığın akort sistemleriyle ilişkisini araştır."
    },
    {
      "href": "ritim-olcu-ve-poliritmi.html",
      "title": "Ritim, Ölçü ve Poliritmi",
      "why": "İcradaki başlangıçları ölçü çizgisi ve vuruşla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Puget Sound Üniversitesi · Ezgisel dönüşümler",
      "url": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
      "note": "Robert Hutchinson’ın açık ders kitabında ezgisel dönüşümler bölümündeki gösterim ve müzikal örnekler."
    },
    {
      "title": "Puget Sound Üniversitesi · Motif",
      "url": "https://musictheory.pugetsound.edu/mt21c/MotiveSection.html",
      "note": "Robert Hutchinson’ın açık ders kitabında motif bölümündeki gösterim ve müzikal örnekler."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İlk ve son notayı değiştirmen yeter mi?",
    "intro": "Re, fa, mi, la dizisini tersinden çalmak isteyen biri la, fa, mi, re ile karşılık veriyor. Uçlar yer değişti. Ortadaki adım hâlâ aynı yöne gidiyor olabilir mi?",
    "lens": "İkinci vuruşla üçüncü arasına bak. İki tuşun adlarını sırayla söyle ve hareketin yönünü belirle.",
    "takeaway": "Geriye okumada ilk ile son, ikinci ile sondan ikinci yer değiştirir. Sürelerin de notalarla birlikte mi taşındığını ayrıca belirt.",
    "practice": "Hangi notaların taşındığını bul"
  },
  "moments": {
    "İleri sıra": {
      "at": 615,
      "question": "İkinci tuşa göre üçüncü tuş ne kadar aşağıda?",
      "description": "Fa’dan mi’ye yarım ses iniliyor."
    },
    "Geriye okuma": {
      "at": 615,
      "question": "İkinci tuştan üçüncüye hangi yönde gittin?",
      "description": "Mi’den fa’ya yarım ses çıkılıyor."
    }
  }
};
