window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kapida-binis-ve-durus"] = {
  "slug": "kapida-binis-ve-durus",
  "predict": "24 yolcunun yarısı bindiğinde kaç saniye geçmiş olacak? Kapılar kapandığında saat kaçı gösterecek?",
  "transfer": {
    "prompt": "İki kapıda da geçiş iki saniye. Toplam 25 yolcuyu en hızlı nasıl geçirirsin?",
    "answer": "Bir kapıya 12, öbürüne 13 kişi veririm. Son sıra 26 saniyede biter. Dört saniyeyi ekleyince duruş 30 saniye sürer."
  },
  "title": "İki Kapıda Biniş Süresi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Otobüste iki kuyruğu eşit uzunlukta tutmak her zaman en hızlı yol mu? Öne 12 kişi koy. Arka kapıyı yavaşlatıp öndeki sayıyı 16’ya çıkar.",
  "hook": "Otobüste iki kuyruğu eşit uzunlukta tutmak her zaman en hızlı yol mu? Ön kapıda kart okutmak iki saniye, arka kapıda bilet göstermek dört saniye sürüyor. On ikişer kişi sıralandığında ön kapı önce boşalacak. Oraya kaç kişiyi daha götürürsen bekleyiş biter?",
  "bigIdea": "Kapılar birlikte çalışıyorsa otobüsün ne zaman kalkabileceğini en geç biten sıra belirler. Kapıların hızları farklıysa kuyrukları bitiş sürelerine göre dengele.",
  "story": [
    "Duraktaki 24 yolcunun 20’si önde, dördü arkada bekliyor. Bir yolcunun geçişi iki saniye sürüyor. Kapılar açıldıktan sekiz saniye sonra arkadaki sıra bitiyor. Önde de dört kişi geçebildiğine göre orada 16 kişi daha var. Arka kapı bundan sonra tam 32 saniye boş kalacak.",
    "Şimdi otobüsü başa sar. Bu kez dört kişiyi önden arkaya gönder. Ön kapıda 16, arkada sekiz kişi var. Arka sıra sekiz saniye daha geç bitiyor. Oysa araç sekiz saniye daha erken kalkıyor. Aynı değişiklik bir kapıyı geciktirip bütün yolculuğu nasıl hızlandırdı?"
  ],
  "core": [
    {
      "heading": "Duruşun üç parçası",
      "body": "Kronometreyi kapılar açılmaya başladığında çalıştır. Açılma iki, kapanma iki saniye sürüyor. İki kapı birlikte hareket ettiğinden bu dört saniyeyi bir kez sayarsın. Arada kalan zaman yolcuların binişine ayrılır.",
      "formula": "Duruş = 2 sn + biniş süresi + 2 sn"
    },
    {
      "heading": "Aynı saniyeyi iki kere sayma",
      "body": "Önde x kişi varsa arkada 24 − x kişi vardır. Kapılar birbirini beklemeden çalışır. Ön sıranın ilk sekiz saniyesinde arka sıradakiler de binebilir. İki sürenin büyüğünü aldığında bu ortak saniyeleri bir kez sayarsın.",
      "formula": "Duruş (sn) = 4 + 2 × en büyük(x, 24 − x)"
    },
    {
      "heading": "Darboğaz yer değiştirdiğinde",
      "body": "Sürgüyü 8’den 12’ye, sonra 16’ya götür. İlk harekette arkadaki yük azalır. İkincisinde yeni bir uzun sıra oluşur. İki kapının yolcu başına aynı süreyi harcadığı bu modelde duruşun en kısa olduğu yer tam ortadır."
    },
    {
      "heading": "Boş bekleyen kapı",
      "body": "Öndeki görevli dört saniyede iki, arkadaki görevli bir kişiyi geçirir. Aynı süre içinde her üç kişiden ikisini öne ve birini arkaya gönderirsen iki ekip de son kişiyi aynı anda içeri alır. Yolcuların sırayı değiştirme süresini burada hesaba katmıyoruz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Kalkış için 36 saniye var</strong>",
        "24 kişi binişe hazır. Araç en geç 36 saniyede kalkacaksa ön sırada en az ve en çok kaç kişi olabilir?",
        "Açılma ve kapanmaya dört saniye ayır. Yolculara 36 − 4 = 32 saniye kaldı.",
        "Bir kapı 32 saniyede 16 kişiyi geçirebilir. Ön sırada en çok 16 kişi olabilir.",
        "Arka sıranın da sınırı 16. Ön sıraya en az 24 − 16 = 8 kişi düşer.",
        "Önde 8 ile 16 arasında herhangi bir tam sayı süreye uyar. İki sınırda da duruş 36 saniyedir. Sürgü bu aralıktan 8, 12 ve 16’yı gösterir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kapi-suresi\">Kuyrukları aynı anda bitir</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Kuyrukları aynı anda bitir",
        "id": "deney-kapi-suresi",
        "predict": "Arka kapıdan bir yolcunun geçişi iki kat uzun sürüyorsa 24 kişiyi nasıl paylaştırırsın?",
        "do": "Öne 12 kişi koy. Arka kapıyı yavaşlatıp öndeki sayıyı 16’ya çıkar.",
        "observe": "İki renkli şeridin uçları aynı çizgiye gelince boşta geçen süre sıfırlanır.",
        "explain": "Her renkli parça bir yolcunun geçişini, gri parçalar açılış ile kapanışı gösterir. Kırmızı çizgi iki sırayı da bekler."
      },
      {
        "title": "Boş duran kapı",
        "predict": "Ön kapı açıksa ama önünde kimse yoksa otobüs süre kazanır mı?",
        "do": "Ön kapıdaki yolcu sayısını sıfıra indir. Arkadaki yolcuları say.",
        "observe": "24 kişinin hepsi arkadan biniyor. İki düzen de 52 saniye sürüyor.",
        "explain": "İkinci kapıdan aynı anda geçen kimse olmayınca bütün geçişleri tek sıra taşıyor.",
        "id": "deney-bos-duran-kapi"
      },
      {
        "title": "İki kuyruğun bitişi",
        "predict": "Öndeki 12 ve arkadaki 12 kişi neden 48 saniyeden kısa sürede binebilir?",
        "do": "Sürgüyü 12’ye getir. İki sıranın sürelerini ve otobüsün toplam duruşunu oku.",
        "observe": "Her iki kapı da 24 saniye çalışıyor. Toplam duruş 28 saniye, tek kapıda 52 saniye.",
        "explain": "Her iki saniyede bir çift yolcu biniyor. Kapıların açılıp kapanması yine dört saniye sürüyor.",
        "id": "deney-iki-kuyrugun-bitisi"
      },
      {
        "title": "Tek tarafa yığılma",
        "predict": "Önde 20 kişi varken arkadaki son dört kişiyi de öne almak kaç saniyeye mal olur?",
        "do": "Önce 20 kişiyi seç. Duruşu aklında tutup sürgüyü 24’e getir.",
        "observe": "Öndeki sıranın süresi 40 saniyeden 48’e, duruş 44 saniyeden 52’ye çıkıyor.",
        "explain": "Arkada aynı anda binebilen dört kişinin her biri artık ön sıraya iki saniye ekliyor.",
        "id": "deney-tek-tarafa-yigilma"
      }
    ]
  },
  "wow": [
    {
      "title": "İkinci kapının kazancı",
      "body": "Tek kapıdan iki dengeli sıraya geçtiğinde duruştan 24 saniye kazanırsın. Sabit dört saniye yüzünden kazanç 52 saniyenin yarısından biraz azdır."
    },
    {
      "title": "Aynadaki durak",
      "body": "Önde sekiz kişi varken de 16 kişi varken de araç 36 saniyede hazırdır. En uzun sıra iki durumda da 16 kişiden oluşur."
    },
    {
      "title": "Bir kişilik fark",
      "body": "Önde 13, arkada 11 kişi varsa tek bir yolcunun önden arkaya geçmesi iki saniye kazandırır. Bir kişi daha aynı yönde geçerse bu kazanç silinir."
    }
  ],
  "worked": {
    "title": "Dört kişinin farkı",
    "prompt": "Öndeki geçiş iki, arkadaki dört saniye. On ikişer kişilik sıralardan dört kişi arkadan öne geçerse ne kazanırsın?",
    "steps": [
      "Önce ön sıra 24, arka sıra 48 saniyede biter. Kapılarla toplam 52 saniye gerekir.",
      "Değişimden sonra önde 16 kişi iki saniyeden 32 saniye harcar.",
      "Arkada 8 kişi kalır. Geçişleri toplam 32 saniyedir."
    ],
    "result": "Kapıların açılıp kapanmasıyla birlikte süre 36 saniyeye düşer. Aynı dört kişi yer değiştirerek 16 saniye kazandırdı."
  },
  "misconceptions": [
    {
      "myth": "İki kapı duruşu her zaman yarıya indirir.",
      "truth": "Kapılardan biri boş kalırsa paralel çalışma gerçekleşmez."
    },
    {
      "myth": "Dört saniyeyi her yolcuya ekleriz.",
      "truth": "Sabit açma ve kapama süresi her duruşta sadece bir kez eklenir."
    }
  ],
  "glossary": [
    {
      "term": "Duruş süresi",
      "definition": "Durakta yolcu alışverişi için harcanan toplam zaman."
    },
    {
      "term": "Paralel işlem",
      "definition": "İki yolcu grubunun ayrı kapılardan eşzamanlı geçmesi."
    },
    {
      "term": "Darboğaz",
      "definition": "Bütün işlemin bitişini belirleyen en yavaş kol."
    },
    {
      "term": "İşlem süresi",
      "definition": "Bir yolcunun kapıdan geçmesi için ayrılan zaman."
    },
    {
      "term": "Ortak süre",
      "definition": "Kapılar kaç yolcuya hizmet verirse versin bir kez eklenen süre."
    }
  ],
  "bridge": {
    "heading": "Bir duraktan ötekine",
    "body": [
      "Arka kapıdan inen yolcular çıkış yolunu altı saniye kapatırsa kuyrukları nasıl paylaştırırsın? Her kapının işe hangi saniyede başlayabildiğini bitiş hesabına ekle."
    ],
    "topics": [
      "Duruş süresi",
      "Darboğaz",
      "Ortak süre"
    ]
  },
  "quiz": [
    {
      "question": "Bir kapı erken boşalırsa araç neyi bekler?",
      "options": [
        "Geçiş sürelerinin toplamını",
        "Öteki sıranın son yolcusunu",
        "Yalnız ön kapıyı"
      ],
      "answer": 1,
      "explanation": "İki kuyruk paralel ilerler. Kapanış ancak iki sıranın da bitişinden sonra başlar."
    },
    {
      "question": "Kuyruklar 8 ve 16 kişilik. Toplam duruş ne kadar?",
      "options": [
        "32 saniye",
        "52 saniye",
        "36 saniye"
      ],
      "answer": 2,
      "explanation": "16 kişilik sıranın 32 saniyesine ortak dört saniyeyi ekle."
    },
    {
      "question": "İki eşit sırada biniş bitti. Kapıların kapanması bir saniye uzarsa duruş ne olur?",
      "options": [
        "29 saniye",
        "30 saniye",
        "32 saniye"
      ],
      "answer": 0,
      "explanation": "İki kapı birlikte kapanır. 28 saniyelik duruşa bir saniye eklenir."
    }
  ],
  "next": [
    {
      "href": "kuyruk-kurami-ve-benzetim.html",
      "title": "Kuyruk Hangi Hızda Büyür?",
      "why": "Kuyruk Hangi Hızda Büyür? dersindeki örneği bu çalışmada kullandığın duruş süresi kavramıyla ilişkilendir."
    },
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Üretim Planlama dersindeki örneği bu çalışmada kullandığın duruş süresi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "NACTO · Biniş düzeni",
      "url": "https://nacto.org/publication/transit-street-design-guide/transit-system-strategies/network-strategies/fares-boarding/",
      "note": "Yolcunun araca biniş biçiminin durakta geçirilen süreye etkisini inceler."
    },
    {
      "title": "Transportation Research Board · İşletme kavramları",
      "url": "https://www.nationalacademies.org/read/24766/chapter/4",
      "note": "Toplu taşıma süresinin duruş, hareket, bekleme ve işletme koşullarına bağlı bileşenlerini açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Bir kapı": {
      "at": 500,
      "question": "İlk 12 yolcu 26. saniyede otobüste. Kapının açılma ve kapanma sürelerini de düşünürsen kalan 12 kişi için kaç saniye daha beklersin?",
      "description": "Saat 26 saniyede. Otobüste 12 yolcu var. Kalanların hepsi aynı kapının önünde bekliyor."
    },
    "İki kapı": {
      "at": 500,
      "question": "Her kapıdan kaç kişi geçti? Aynı 12 yolcuyu tek kapıdan geçirsen saatteki 14 saniye nasıl değişirdi?",
      "description": "14 saniye geçti. İki kapıdan altışar kişi bindi ve her sırada altışar kişi kaldı."
    }
  },
  "reading": {
    "question": "Otobüste iki kuyruğu eşit uzunlukta tutmak her zaman en hızlı yol mu?",
    "intro": "Ön kapıda kart okutmak iki saniye, arka kapıda bilet göstermek dört saniye sürüyor. On ikişer kişi sıralandığında ön kapı önce boşalacak. Oraya kaç kişiyi daha götürürsen bekleyiş biter?",
    "lens": "On ikinci yolcu içeri girdiğinde saati durdur. Tek kapıdan ve iki kapıdan geçen ilk on iki kişi için ne kadar zaman geçti?",
    "practice": "Kuyrukları dengele",
    "takeaway": "Kapılar birlikte çalışıyorsa otobüsün ne zaman kalkabileceğini en geç biten sıra belirler. Kapıların hızları farklıysa kuyrukları bitiş sürelerine göre dengele."
  }
};
