window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kapida-binis-ve-durus"] = {
  "slug": "kapida-binis-ve-durus",
  "predict": "24 yolcunun yarısı bindiğinde kaç saniye geçmiş olacak? Kapılar kapandığında saat kaçı gösterecek?",
  "transfer": {
    "prompt": "Bir serginin iki girişinde toplam 18 kişi bekliyor. Bir görevli bileti iki saniyede, diğeri dört saniyede okuyor. İkisi de aynı anda bitirsin diye hızlı görevliye kaç kişi göndermelisin?",
    "answer": "Yavaş görevli bir kişiyi geçirirken hızlı görevli iki kişiyi geçirir. 18 kişiyi altı üçlüye ayır. Her üçlüden ikisini hızlı, birini yavaş görevliye gönder. Süreler 12 × 2 = 6 × 4 = 24 saniyede eşitlenir."
  },
  "title": "İki Kapıda Biniş Süresi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Ön kapıda 20 yolcu, arkada dört. Dört kişi sıra değiştirirse otobüs kaç saniye erken kalkar? İki kuyruğu aynı saatle izle.",
  "hook": "Arka kapıdaki son yolcu bindi. Ön kapıda hâlâ on altı kişi bekliyor. Şoför iki kapıyı da açtığı hâlde otobüs neden bu kadar uzun süre durdu?",
  "bigIdea": "İki sıra aynı anda ilerlerken otobüsün kalkışını en son biten sıra belirler. Bir yolcuyu öteki kapıya yönlendirmenin yararı, bu son bitişi ne kadar öne çektiğine bağlıdır.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Yolcuları dağıt</a>. Sürgü öndeki sayıyı değiştirir. Arka sıraya kalanları ve iki kapının ne kadar süre çalıştığını birlikte oku.",
    "experiments": [
      {
        "title": "Boş duran kapı",
        "predict": "Ön kapı açıksa ama önünde kimse yoksa otobüs süre kazanır mı?",
        "do": "Ön kapıdaki yolcu sayısını sıfıra indir. Arkadaki yolcuları say.",
        "observe": "24 kişinin hepsi arkadan biniyor. İki düzen de 52 saniye sürüyor.",
        "explain": "İkinci kapıdan aynı anda geçen kimse olmayınca bütün geçişleri tek sıra taşıyor."
      },
      {
        "title": "İki kuyruğun bitişi",
        "predict": "Öndeki 12 ve arkadaki 12 kişi neden 48 saniyeden kısa sürede binebilir?",
        "do": "Sürgüyü 12’ye getir. İki sıranın sürelerini ve otobüsün toplam duruşunu oku.",
        "observe": "Her iki kapı da 24 saniye çalışıyor. Toplam duruş 28 saniye, tek kapıda 52 saniye.",
        "explain": "Her iki saniyede bir çift yolcu biniyor. Kapıların açılıp kapanması yine dört saniye sürüyor."
      },
      {
        "title": "Tek tarafa yığılma",
        "predict": "Önde 20 kişi varken arkadaki son dört kişiyi de öne almak kaç saniyeye mal olur?",
        "do": "Önce 20 kişiyi seç. Duruşu aklında tutup sürgüyü 24’e getir.",
        "observe": "Öndeki sıranın süresi 40 saniyeden 48’e, duruş 44 saniyeden 52’ye çıkıyor.",
        "explain": "Arkada aynı anda binebilen dört kişinin her biri artık ön sıraya iki saniye ekliyor."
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
    "title": "Kalkış için 36 saniye var",
    "prompt": "24 kişi binişe hazır. Araç en geç 36 saniyede kalkacaksa ön sırada en az ve en çok kaç kişi olabilir?",
    "steps": [
      "Açılma ve kapanmaya dört saniye ayır. Yolculara 36 − 4 = 32 saniye kaldı.",
      "Bir kapı 32 saniyede 16 kişiyi geçirebilir. Ön sırada en çok 16 kişi olabilir.",
      "Arka sıranın da sınırı 16. Ön sıraya en az 24 − 16 = 8 kişi düşer."
    ],
    "result": "Önde 8 ile 16 arasında herhangi bir tam sayı süreye uyar. İki sınırda da duruş 36 saniyedir. Sürgü bu aralıktan 8, 12 ve 16’yı gösterir."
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
      "question": "Önde dört, arkada 20 kişi var. Kapılar açıldıktan sekiz saniye sonra kaç kişi kalır?",
      "options": [
        "12 kişi",
        "16 kişi",
        "20 kişi"
      ],
      "answer": 1,
      "explanation": "İki kapıdan dörder kişi geçmiştir. Arka sırada 20 − 4 = 16 kişi kalır."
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
  }
};
