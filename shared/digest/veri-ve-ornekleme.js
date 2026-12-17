window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["veri-ve-ornekleme"] = {
  "predict": "Seçtiğin güzergâhta on ölçümün ortalaması göl ortalamasının altında mı kalır, üstüne mi çıkar? Arada yaklaşık kaç derece olmasını beklersin?",
  "transfer": {
    "prompt": "Kütüphanede hafta içi 90, hafta sonu 10 ziyaretçinin kaldığı süreyi ölçtün. Günlükte bu iki grubun ortalaması sırasıyla 20 ve 60 dakika. Bir görevli her grubun süresini eşit ağırlıkla hesaba kattı. Ziyaret başına süreyi arıyorsan hangi değeri rapor edersin?",
    "answer": "Hafta içi 1.800, hafta sonu 600 dakika kaydedildi. Yüz ziyaretin ortalaması 24 dakika. Grupları eşit ağırlıkla birleştirmek 40 dakika verirdi. Uzun süren ziyaretlere kayıtlardaki paylarından daha fazla ağırlık tanımış olurdum."
  },
  "slug": "veri-ve-ornekleme",
  "title": "Veri ve Örnekleme: Betimsel İstatistik",
  "field": "Matematik",
  "level": "Lise",
  "minutes": 30,
  "tagline": "Gölün sıcaklığını ölç, sonra kentte yolculuk sürelerini karşılaştır. Yanıt vermeyenler bir uçta toplanırsa tahminin hangi yöne kayar?",
  "hook": "Kıyıda on kez ölçersen gölün sıcaklığını öğrenir misin? Bir yaz sabahı iki ekip aynı gölü ölçüyor. Biri sığ kıyıdan ayrılmıyor. Diğeri kayıkla açığa da gidiyor. İkisinin de termometresi doğru, ikisinin de on ölçüm hakkı var. Raporlarını okumadan önce sana birer harita verseler neye bakardın?",
  "bigIdea": "Hakkında konuşmak istediğin bütün, <strong>evren</strong>. Ölçtüğün parça, <strong>örneklem</strong>. Gölün her karesi aynı alanı kaplıyor. Bir kentte ise iki bölgede eşit sayıda insan yaşamayabilir. Ortalamayı alırken hangi birime eşit söz hakkı tanıyacaksın?",
  "story": [
    "Gölün kıyısındaki ekip defterini sana uzatıyor. Bütün sayılar 22 ile 22,6 derece arasında. “Bak, ölçümlerimiz birbirini doğruluyor” diyorlar. Termometrelerin hepsi düzgün çalışıyor olabilir. Yine de defterde açık sudan tek satır yok. Kaydın kendi içindeki tutarlılığı, kapsadığı alanı genişletmiyor.",
    "Kente döndüğünde belediyenin işe gidiş sürelerini merak ettiğini öğreniyorsun. Bu kez haritaya termometrelerin yerini yazmak yerine görüşme yapılan durakları işaretle. Merkezde on durak, çeperde bir durak işaretlemiş olabilirsin. İşaret sayısı sana kaç yolcunun nerede oturduğunu söylemez.",
    "Kayıtları açınca başka bir boşluk görüyorsun. Uzakta oturanların bir bölümüne anket ulaşmış ama o kişiler yanıt vermemiş. Belki en uzun yolculukları yapanlar aktarmaya yetişmek için acele etti. Belki kısa yolculuğu olanlar soruyu okumadan otobüsten indi. İki durumda da eksik satır sayısı aynı. Tahminini sınamak için bu olasılıkları ayrı ayrı dene."
  ],
  "core": [
    {
      "heading": "Bir satır neyi temsil ediyor?",
      "body": "Göldeki bir kareyi ya da kentte tek bir yolculuğu seç. Bu, <strong>gözlem birimi</strong>. Bir kişiyi beş gün izlersen beş yolculuk kaydedersin. Kaç farklı yolcu gördüğünü sorarsam yanıtın yine birdir.",
      "more": "Gözlem birimine karar verince hangi işlemlerin anlamlı olduğunu kontrol et. Mahalle numarası bir kod, aktarma sayısı sayılarak bulunan bir nicelik, süre ise ölçülen bir niceliktir.",
      "further": "Dakikayı tam sayıya yuvarlasan bile süre sürekli bir değişkendir. İki aktarma sayısının arasında ise her değeri alamazsın. Bir aktarmayla iki aktarma arasında bir buçuk aktarma yoktur.",
      "advancedFormula": false
    },
    {
      "heading": "Kimler seçilebilir?",
      "body": "Kente ait bir yolcu listesi <strong>örnekleme çerçevesi</strong> olabilir. Listede yalnız merkezde oturanlar varsa çeperdekilerin seçilme olasılığı sıfırdır. Listedeki herkesi arasan bile bu boşluk kalır.",
      "more": "Basit rastgele seçimde, aynı büyüklükteki her alt kümenin seçilme şansı eşittir. Orantılı tabakalı seçimde önce her gruptan kaç kişinin seçileceğine karar verir, sonra grupların içinde ayrı ayrı rastgele seçim yaparsın.",
      "further": "Kura çekilişten çekilişe değişir. Bu, örnekleme değişkenliğidir. Seçtiğin yöntem birçok tekrarın ortalamasında da seni sistemli biçimde hedeften uzak tutuyorsa yanlılık vardır.",
      "advancedFormula": false
    },
    {
      "heading": "Ortalama kime ne kadar ağırlık veriyor?",
      "body": "Bir bölgeden 84, öbüründen 36 yolculuk geliyor. İki bölgenin ortalamasını doğrudan toplar ve ikiye bölersen her bölgeye aynı ağırlığı verirsin. Her yolculuğa eşit ağırlık vermek için önce iki bölgenin toplam sürelerini bul.",
      "more": "Bu ağırlıkları kullanmak için bölgelerin kaç kişi içerdiğini bilmen gerekir. Üstelik örneklediğin yolculukların süreleri her bölgenin kendi içindeki süreleri yansıtmalı.",
      "further": "Bir bölgede yalnızca kısa yolculuklar kayda girdiyse bölgenin gerçek nüfus payını kullansan bile o bölgeye ait ortalaman düşük kalır.",
      "formula": "Kent ortalaması = merkez payı × merkez ortalaması + çeper payı × çeper ortalaması",
      "formulaNote": "Payların toplamı 1. İki bölge kentin tamamını kapsıyor ve her yolculuk yalnız bir bölgeye ait.",
      "advancedFormula": true
    },
    {
      "heading": "Yolculuklar nerede yığılıyor?",
      "body": "Süreleri kısadan uzuna sırala. Ortadaki değer <strong>ortanca</strong>, en uzunla en kısa arasındaki fark <strong>açıklık</strong>. Bir uçtaki süre çok uzayınca ortalama ve açıklık artar. Sıra değişmediyse ortanca yerinde kalabilir.",
      "more": "Gözlem sayısı çiftse ortanca için ortadaki iki sayının ortalamasını al. Çok sayıda süreyi her biri on dakika genişliğindeki komşu aralıklara ayırarak dağılımın şeklini bir histogramda gösterebilirsin.",
      "further": "Farklı büyüklükteki grupları karşılaştırırken her aralıktaki sayıyı o grubun toplamına böl. Bu oran göreli frekanstır. Aralıklar eşit genişlikteyse histogramda yükseklikleri doğrudan karşılaştırabilirsin.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "<a href='#durak-anketi'>Duraktaki ankete dön</a>. Bir tahminde bulunmadan önce hangi yolculara ulaşabildiğini söyle. Aşağıdaki dört denemede her seferinde tek bir koşulu değiştir.",
    "experiments": [
      {
        "title": "Aynı bölge, daha çok kişi",
        "id": "deney-daha-cok-kisiye-sor-ayni-bolgeye-bagli-kal",
        "predict": "Yalnız merkezden 80 kişiye ulaştığında kent ortalamasını yakalayabilir misin?",
        "do": "Örnekleme atölyesinde “Kolayda · sadece merkez” yöntemini seç. Önce 10, sonra 80 kişiyle birkaç kez yeni örneklem çek.",
        "observe": "Çeperin payı her defasında sıfır. 80 kişi seçtiğinde süre ortalaması 13,7 ile 14,3 dakika arasında kalıyor.",
        "explain": "Merkezde toplam 1.176 dakika var. En kısa dört yolculuğu çıkarsan bile 1.144 / 80 = 14,3 dakika bulursun. Çeperi kapsamadığın için 19,4 dakikaya ulaşamazsın."
      },
      {
        "title": "Sayıları sabit tut",
        "id": "deney-bolge-payini-sabitle",
        "predict": "Çeperdeki yolcu payı her çekilişte aynıysa ortalamalar da aynı çıkar mı?",
        "do": "Orantılı tabakalı seçimle 20 yolcu çek. Çeperdeki kişi sayısını ve ortalamayı kaydet. İki yeni çekiliş yap.",
        "observe": "Her çekilişte merkezden 14, çeperden 6 yolcu var. Süre aralıklarındaki sayılar değişebiliyor.",
        "explain": "Her gruptan kaç yolcu alacağın belli. Kısa ve uzun yolculuklardan hangilerinin seçileceğini ise kura belirliyor."
      },
      {
        "title": "Kura hangi sayıyı serbest bırakır?",
        "id": "deney-rastgele-orneklemin-bilesimini-izle",
        "predict": "Yirmi kişiyi bütün listeden çekince çeperden her seferinde altı kişi gelir mi?",
        "do": "Bu kez basit rastgele seçime geç. Yirmi kişilik çekilişlerde çeperin payını izle.",
        "observe": "Çeperdeki yolcuların sayısı altının üstüne çıkabilir ya da altına inebilir. Altı gelmesi de mümkün.",
        "explain": "Her çekilişte beklenen sayı 20 × 0,30 = 6. Çekilişteki yerler bölgelere önceden ayrılmadı."
      },
      {
        "title": "Bir yolculuğu uzat",
        "id": "deney-bir-uc-degerin-etkisini-ayir",
        "predict": "Beşinci yolculuk 70 dakika uzayınca ortalama da 70 dakika mı artar?",
        "do": "Son yolculuğu 20 dakikadan 90 dakikaya çıkar. Üç özetten hangilerinin yer değiştirdiğini yaz.",
        "observe": "Ortalama 16’dan 30’a, açıklık 8’den 78’e çıktı. Ortanca yine 16 dakika.",
        "explain": "Artan toplam süre beş yolculuğa bölündüğü için ortalama 14 dakika arttı. Sıralamada üçüncü yolcu yerini korudu."
      }
    ]
  },
  "wow": [
    {
      "title": "Dört sıra, iki ziyaret",
      "body": "Göl boyunca sekiz ölçümde her sıraya iki kez uğradın. İki ölçüm daha yaptığında üst sıralar daha çok temsil edildi. Ek bilgi bazen o çekilişin hatasını artırabilir."
    },
    {
      "title": "Kentte aynı süreyi kimse yaşamamış olabilir",
      "body": "Yolculukların tümü tam dakika olarak kaydedilmişken ortalama 19,4 dakika çıkabiliyor. Ortalamanın listede bizzat bulunması gerekmez."
    },
    {
      "title": "Kişi sayısından fazlası",
      "body": "Günde beş yolculuk yapan birine yol üstünde rastlama şansın, günde yalnız bir yolculuk yapan birine göre daha yüksek olabilir. Nerede durduğun kadar kimi kaç kez saydığın da önemli."
    }
  ],
  "worked": {
    "title": "İki bölgenin ortalaması",
    "prompt": "Kentte her yolcunun bir işe gidişini kaydettin. Merkezdeki 84 yolculuk ortalama 14 dakika, çeperdeki 36 yolculuk ortalama 32 dakika. Bir arkadaşın “İkisinin ortası 23 dakika” diyor. Kentteki tek bir yolculuğun ortalama süresini nasıl bulursun?",
    "steps": [
      "Önce merkezde geçen zamanı topla. 84 × 14 = 1.176 dakika.",
      "Çeperde daha az yolcu var ama yolda geçirdikleri toplam süre neredeyse aynı. 36 × 32 = 1.152 dakika.",
      "İki toplamı birleştir. 2.328 dakikayı 120 yolculuğa böldüğünde 19,4 dakika bulursun.",
      "Şekilde merkezin payını %70’ten %50’ye indir. İki bölgede eşit sayıda yolculuk olsaydı 23 dakikayı bulurdun."
    ],
    "result": "Gerçek paylar %70 ve %30. Bu yüzden sonuç 14 dakikaya daha yakın. Göl ölçümünde gördüğün 19,4 sayısı da burada karşına çıktı ama biri sıcaklık, öbürü süre."
  },
  "misconceptions": [
    {
      "myth": "On ölçüm, her koşulda sekiz ölçümden daha yakındır.",
      "truth": "Göl boyunca sekiz ölçümden sonra üst sıralara dönüş ortalamayı hedeften biraz uzaklaştırdı."
    },
    {
      "myth": "Bölge payını bilirsem her yanlılığı düzeltirim.",
      "truth": "Bölge içindeki en uzun süreleri kaçırdıysan bölge ortalaman eksiktir. Payı değiştirmek tek başına yetmez."
    },
    {
      "myth": "Mahalle numarasının ortalaması tipik mahalleyi verir.",
      "truth": "Mahallelerin kodlarını değiştirirsen aynı kayıtların ortalaması değişebilir. Bölge başına yolcu sayısını kullan."
    }
  ],
  "glossary": [
    {
      "term": "Gözlem birimi",
      "definition": "Veri tablosundaki bir satırın anlattığı kişi, nesne ya da olay."
    },
    {
      "term": "Evren",
      "definition": "Araştırmanın sonucu hakkında konuşmayı hedeflediği birimlerin tamamı."
    },
    {
      "term": "Örnekleme çerçevesi",
      "definition": "Örnekleme katılabilecek birimlere erişmek için kullanılan liste ya da başka bir kaynak."
    },
    {
      "term": "Tabaka",
      "definition": "Örneklem seçiminde önceden tanımlanan ve diğer gruplarla örtüşmeyen alt grup."
    },
    {
      "term": "Ortanca",
      "definition": "Sıralanmış değerlerde ortadaki sayı veya iki orta sayının ortalaması."
    },
    {
      "term": "Göreli frekans",
      "definition": "Bir aralığa ya da kategoriye giren gözlemlerin bütün içindeki payı."
    },
    {
      "term": "Örnekleme yanlılığı",
      "definition": "Bir seçim yönteminin ortalama tahminini hedeften sistemli olarak uzaklaştırması."
    },
    {
      "term": "Örneklem",
      "definition": "Evren içinden veri toplamak üzere seçilen birimler."
    }
  ],
  "bridge": {
    "heading": "Araştırma tasarımına köprü",
    "body": [
      "Kentte tek bir örneklem seçmek yerine çok sayıda olası seçimin ortalamalarını yan yana koy. Bu ortalamaların nasıl dağıldığını incelemek tek bir çekilişin bize ne kadar bilgi verdiğini anlamaya yardım eder.",
      "Bir yanıt eksikse süre ile eksiklik arasındaki bağı sorgula. Örneğin yanıtlayanlarla yanıtlamayanların yolculuklarını karşılaştırmak için anket dışındaki hangi bağımsız bilgiye başvurabilirsin?"
    ],
    "topics": [
      "Örnekleme dağılımı",
      "Anket tasarımı ve ağırlıklar",
      "Çeyrekler arası açıklık",
      "Standart hata"
    ]
  },
  "quiz": [
    {
      "question": "Yalnız kıyıdan ölçüm yapan ekip, aynı noktalara bir kez daha gidiyor. Ne öğrenebilir?",
      "options": [
        "Kıyı ölçümlerinin ne kadar değiştiğini",
        "Açık suyun gerçek ortalamasını",
        "Gölün bütün karelerinin aynı sıcaklıkta olduğunu"
      ],
      "answer": 0,
      "explanation": "Tekrarlar kıyıdaki değişimi gösterir. Açık sudaki hiçbir kareye uğranmadı."
    },
    {
      "question": "Kentte 120 yolcunun 60’ı, örneklemde 20 yolcunun 8’i aynı süre aralığında. Hangi paylar doğru?",
      "options": [
        "%60 ve %8",
        "%50 ve %40",
        "%40 ve %50"
      ],
      "answer": 1,
      "explanation": "Kenti 60 / 120, örneklemi 8 / 20 ile özetlersin. İki paydanın farklı olduğuna dikkat et."
    },
    {
      "question": "Beş yolculuğun en uzunu 40 dakika daha sürdü. Öbür süreler değişmedi. Ortalama nasıl değişir?",
      "options": [
        "Aynı kalır.",
        "40 dakika artar.",
        "8 dakika artar."
      ],
      "answer": 2,
      "explanation": "Toplam 40 dakika artar. Beş gözleme bölünce ortalamadaki artış 8 dakikadır."
    }
  ],
  "next": [
    {
      "href": "kombinatorik-ve-sayma.html",
      "title": "Kombinatorik ve Sayma",
      "why": "Belirli sayıda kaydı kaç farklı biçimde seçebileceğini say."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Bir dağılımda merkez aynı kalırken yayılım değiştiğinde ne olduğunu gör."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Örneklem ortalamasını hangi belirsizlikle rapor edeceğini araştır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Introductory Statistics 2e",
      "url": "https://openstax.org/details/books/introductory-statistics-2e",
      "note": "Bölüm 1.2–1.3 veri türleri, örnekleme ve frekans. Bölüm 2.2 ve 2.5 histogram ile merkez ölçüleri."
    },
    {
      "title": "NIST/SEMATECH · Histogram",
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda33e.htm",
      "note": "Eşit genişlikli aralıklar, göreli frekans ve dağılım biçiminin yorumlanması."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kıyıda on kez ölçersen gölün sıcaklığını öğrenir misin?",
    "intro": "Bir yaz sabahı iki ekip aynı gölü ölçüyor. Biri sığ kıyıdan ayrılmıyor. Diğeri kayıkla açığa da gidiyor. İkisinin de termometresi doğru, ikisinin de on ölçüm hakkı var. Raporlarını okumadan önce sana birer harita verseler neye bakardın?",
    "lens": "Altın çemberin geçtiği kareleri izle. Sekizinci ölçümde turu durdur. Beyaz çizgi gölün ortalamasını, sarı nokta o ana kadarki ölçümlerin ortalamasını gösteriyor. Son iki ölçümün noktayı nereye taşıyacağını düşün.",
    "practice": "Ankette eksik kalan yolcuları bul",
    "takeaway": "Önce sonucun kimleri kapsayacağını söyle. Sonra örneğe kimlerin girebildiğini, kimlerin yanıt verdiğini ve her yanıta ne kadar ağırlık tanıdığını sor. Aynı sayıda gözlem, farklı seçim yollarında farklı hikâyeler anlatabilir."
  },
  "moments": {
    "Sığ kıyı": {
      "at": 780,
      "question": "Sekiz ölçümün hiçbiri 22 °C’nin altına inmedi. Son iki ölçüm de aynı sıradaysa ortalama beyaz çizgiye ulaşabilir mi?",
      "description": "Sekiz karenin sekizi de ilk sırada. Örneklem ortalaması yaklaşık 22,3 °C. Gölün kırk karesinin ortalaması yaklaşık 19,4 °C."
    },
    "Göl boyunca": {
      "at": 780,
      "question": "Her sıradan iki ölçüm aldın. Son iki ölçüm daha sıcak olan üst sıralardan gelecek. Sarı nokta beyaz çizgiyi geçer mi?",
      "description": "Sekizinci ölçümle ortalama 19,3 °C oldu. Göle ait 19,4 °C çizgisinin biraz solundasın. Şimdi sıra yukarıdaki iki karede."
    }
  }
};
