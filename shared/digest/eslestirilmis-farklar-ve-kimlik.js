window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["eslestirilmis-farklar-ve-kimlik"] = {
  "slug": "eslestirilmis-farklar-ve-kimlik",
  "predict": "Eşleşmeler tamamlandığında dört kişinin ölçüm farkları birbirine eşit olacak mı?",
  "transfer": {
    "prompt": "İki sporcu ilk yarışta 12 ve 16 saniye, ikinci yarışta 11 ve 15 saniye koşmuş. Sonuçlar her seferinde hızlıdan yavaşa sıralanmış. İkisi de gelişti mi?",
    "answer": "İlk yarışın hızlı sporcusu ikincide 15 saniyede koşmuş olabilir. Bu durumda biri üç saniye yavaşlarken diğeri beş saniye hızlanmıştır. Ortalama sürenin bir saniye kısalması, bireysel gelişimi göstermek için yetmez."
  },
  "title": "Eşleştirilmiş Farklarda Kayıt Kimliği",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Bir tabloyu sıralarken yalnız son ölçüm sütununu kaydırdın. Grup ortalaması aynı kaldıysa her kişinin değişimi de aynı mıdır?",
  "hook": "Bir tabloyu sıralarken yalnız son ölçüm sütununu kaydırdın. Grup ortalaması aynı kaldıysa her kişinin değişimi de aynı mıdır?",
  "bigIdea": "Bir sütunun sırasını bozmak ortalama farkını koruyabilir, ancak kimlik eşleri kaybolduğunda bireysel farkların dağılımı değişir.",
  "story": [
    "Dört kişinin ilk puanları 10, 15, 20 ve 25. İkinci oturumdaki puanlar aynı kişi sırasında 12, 17, 22 ve 27. Sürgü ikinci sütunu çevrimsel olarak kaydırıyor. Bu yapay hatada hiçbir sayının kendisi değişmiyor. Kimlik bağının neyi koruduğunu izleyebilirsin.",
    "Güvenilir bir eşli tasarımda kimlikler ve ölçüm zamanları birlikte doğrulanır. Küçük bir ortalama farkı tek tek herkesin benzer değiştiğini ispatlamaz. Eşli farkların belirsizliği de iki ayrı grubun marjinal standart sapmalarından doğrudan çıkarılamaz."
  ],
  "core": [
    {
      "heading": "Eşli gözlem",
      "body": "Her satırda son puandan ilk puanı çıkar. Farkların toplamı ikinci sütun toplamı eksi birinci sütun toplamıdır. Bu toplam sıra değişiminden etkilenmez. Farkların dağılımı ise kimin kiminle eşlendiğine duyarlıdır. Grafikteki negatif değerler yanlış eşlemeye işaret edebilir."
    },
    {
      "heading": "İç fark",
      "body": "Doğru sırada dört fark da 2 puandır. Bir satır kaydırınca farklar 7, 7, 7 ve −13 olur. Ortalama yine 2 puan, açıklık artık 20 puandır. Her iki sütunun toplamı sabit kalır. Bu nedenle farkların ortalaması da sabittir."
    },
    {
      "heading": "Marjinal ortalama",
      "body": "Doğru sırada her fark iki puandır. En büyük ve küçük fark birbirine eşittir. Marjinal toplamları bilmek tek bir kişinin önceki ve sonraki ölçümünü eşleştirmeye yetmez. Güvenilir bir eşli tasarımda kimlikler ve ölçüm zamanları birlikte doğrulanır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Bir tabloyu sıralarken yalnız son ölçüm sütununu kaydırdın. Grup ortalaması aynı kaldıysa her kişinin değişimi de aynı mıdır?",
    "experiments": [
      {
        "title": "Doğru eşler",
        "predict": "“Son kayıtları kaydırma” için 0 satır seçildiğinde bireysel farkların açıklığı için hangi değeri beklersin?",
        "do": "“Son kayıtları kaydırma” sürgüsünü ilk konuma (0 satır) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Kişi sırası sırasıyla okunduğunda son eksi ilk (puan) için tabloda şu değerler görülür: 1 → 2 puan, 2 → 2 puan, 3 → 2 puan, 4 → 2 puan. Hesabın sonucu 0 puan.",
        "explain": "Her iki sütunun toplamı sabit kalır. Bu nedenle farkların ortalaması da sabittir. Doğru sırada dört fark da 2 puandır. Bir satır kaydırınca farklar 7, 7, 7 ve −13 olur. Ortalama yine 2 puan, açıklık artık 20 puandır."
      },
      {
        "title": "Kaymış sütunun farkları",
        "predict": "Son kayıtları kaydırma 0 satır yerine 2 satır olduğunda bireysel farkların açıklığı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 satır) oku. Ardından 2 satır seçerek aynı göstergeyi karşılaştır.",
        "observe": "Bireysel farkların açıklığı ilk ayarda 0 puan, 2 satır seçildiğinde 20 puan. İki durumda da hesap kuralı aynı.",
        "explain": "Her satırda son puandan ilk puanı çıkar. Farkların toplamı ikinci sütun toplamı eksi birinci sütun toplamıdır. Bu toplam sıra değişiminden etkilenmez. Farkların dağılımı ise kimin kiminle eşlendiğine duyarlıdır. Grafikteki negatif değerler yanlış eşlemeye işaret edebilir."
      },
      {
        "title": "Ortalamada saklı hata",
        "predict": "“Son kayıtları kaydırma” için 3 satır seçildiğinde elde edeceğin bireysel farkların açıklığı hangi varsayıma bağlı kalır?",
        "do": "“Son kayıtları kaydırma” sürgüsünde 3 satır seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "3 satır ayarında bireysel farkların açıklığı 20 puan olarak okunur. Başlangıç ayarındaki gösterge 20 puan idi.",
        "explain": "Güvenilir bir eşli tasarımda kimlikler ve ölçüm zamanları birlikte doğrulanır. Küçük bir ortalama farkı tek tek herkesin benzer değiştiğini ispatlamaz. Eşli farkların belirsizliği de iki ayrı grubun marjinal standart sapmalarından doğrudan çıkarılamaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Eşli gözlem ve başlangıç değeri",
      "body": "“Son kayıtları kaydırma” için 0 satır seçildiğinde bireysel farkların açıklığı 0 puan. Her iki sütunun toplamı sabit kalır. Bu nedenle farkların ortalaması da sabittir."
    },
    {
      "title": "İç fark ve karşılaştırma",
      "body": "Doğru sırada dört fark da 2 puandır. Bir satır kaydırınca farklar 7, 7, 7 ve −13 olur. Ortalama yine 2 puan, açıklık artık 20 puandır."
    },
    {
      "title": "Marjinal ortalama ve yorum sınırı",
      "body": "Güvenilir bir eşli tasarımda kimlikler ve ölçüm zamanları birlikte doğrulanır. Küçük bir ortalama farkı tek tek herkesin benzer değiştiğini ispatlamaz. Eşli farkların belirsizliği de iki ayrı grubun marjinal standart sapmalarından doğrudan çıkarılamaz."
    }
  ],
  "worked": {
    "title": "Eşleştirilmiş Farklarda Kayıt Kimliği · hesabı kur",
    "prompt": "Kaymış sütunun farkları. Bir tabloyu sıralarken yalnız son ölçüm sütununu kaydırdın. Grup ortalaması aynı kaldıysa her kişinin değişimi de aynı mıdır?",
    "steps": [
      "Doğru sırada dört fark da 2 puandır.",
      "Bir satır kaydırınca farklar 7, 7, 7 ve −13 olur.",
      "Ortalama yine 2 puan, açıklık artık 20 puandır."
    ],
    "result": "Bir sütunun sırasını bozmak ortalama farkını koruyabilir, ancak kimlik eşleri kaybolduğunda bireysel farkların dağılımı değişir."
  },
  "misconceptions": [
    {
      "myth": "Eşli ortalama değişmediyse eşleştirme kesin doğrudur.",
      "truth": "Her iki sütunun toplamı sabit kalır. Bu nedenle farkların ortalaması da sabittir. Doğru sırada her fark iki puandır. En büyük ve küçük fark birbirine eşittir."
    },
    {
      "myth": "İki ayrı sütunun özeti bütün kişisel değişimleri belirler.",
      "truth": "Güvenilir bir eşli tasarımda kimlikler ve ölçüm zamanları birlikte doğrulanır. Küçük bir ortalama farkı tek tek herkesin benzer değiştiğini ispatlamaz. Eşli farkların belirsizliği de iki ayrı grubun marjinal standart sapmalarından doğrudan çıkarılamaz."
    }
  ],
  "glossary": [
    {
      "term": "Eşli gözlem",
      "definition": "Aynı birimde iki zamanda ya da iki koşulda yapılan ölçüm çifti."
    },
    {
      "term": "İç fark",
      "definition": "Bir kişinin iki ölçümünün yönlü farkı."
    },
    {
      "term": "Marjinal ortalama",
      "definition": "Eşlerin kimliğinden bağımsız olarak tek sütunun ortalaması."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "İki döneme ait tabloları satır numarası yerine biricik kişi anahtarıyla birleştir. Aynı kimliğin iki kez geçtiği veya bir dönemde bulunmadığı kayıtlar için eşleştirme açıkça denetlenmelidir. Aksi hâlde düzgün görünen ortalamanın altında yanlış bir bireysel değişim tablosu kalır."
    ],
    "topics": [
      "Eşli gözlem",
      "İç fark",
      "Marjinal ortalama"
    ]
  },
  "quiz": [
    {
      "question": "Dairesel kaydırma hangi özeti korur?",
      "options": [
        "Farkların açıklığını",
        "Kişinin kimlik bağını",
        "Farkların ortalamasını"
      ],
      "answer": 2,
      "explanation": "Her iki sütunun toplamı sabit kalır. Bu nedenle farkların ortalaması da sabittir."
    },
    {
      "question": "Sıfır kaydırmada farkların açıklığı kaçtır?",
      "options": [
        "Sıfır puan",
        "İki puan",
        "Sekiz puan"
      ],
      "answer": 0,
      "explanation": "Doğru sırada her fark iki puandır. En büyük ve küçük fark birbirine eşittir."
    },
    {
      "question": "Kimlikler belirsizken hangi sav desteklenmez?",
      "options": [
        "Birinci sütun toplamının 70 olduğu",
        "Her kişinin iki puan ilerlediği",
        "İkinci sütun toplamının 78 olduğu"
      ],
      "answer": 1,
      "explanation": "Marjinal toplamları bilmek tek bir kişinin önceki ve sonraki ölçümünü eşleştirmeye yetmez."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Eşli gözlem ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "İç fark yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm",
      "title": "NIST · Paired observations",
      "note": "Eşleştirilmiş gözlemler arasındaki farkların nasıl incelendiğini açıklar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm",
      "title": "NIST · Measures of Scale",
      "note": "Yayılım ölçülerinin aykırı değerlere duyarlılığını karşılaştırır."
    }
  ],
  "revision": "Aralık 2026"
};
