window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kapasite-faktoru-ve-tam-yuk-saati"] = {
  "slug": "kapasite-faktoru-ve-tam-yuk-saati",
  "predict": "Alt sıradaki yarım kutuları birleştirince kaç tam kutu elde edeceksin? Bu, 24 saatlik günün ne kadarı?",
  "transfer": {
    "prompt": "Bir tesiste pazartesi 6 saat tam güçte, salı 18 saat üçte bir güçte üretim yapılıyor. İki günlük raporda hangi sayılar aynı çıkar?",
    "answer": "Anma gücü sabitse salı gününün her üç saati pazartesinin bir saatine denk gelir. Her iki günde de 6 tam yük saatine karşılık gelen enerji üretilir. Her günün kapasite faktörü 6/24 = %25’tir. İşletme süreleri ise 6 ve 18 saattir."
  },
  "title": "Kapasite Faktörü ve Tam Yük Saati",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı saatte açılan iki santralin sayaçlarını izle. Yarım dolu kutuları eşleştirip kaç tam yük saati elde ettiğini bul.",
  "hook": "İki santral sabah sekizde üretime başlıyor. Akşam sekizde ikisi de duruyor. Raporda biri için 12 saat, öteki için 6 saat yazıyor. Bir yanlışlık mı var? Kutuları birleştirirken saatle enerji sayacının farklı sorulara yanıt verdiğine dikkat et.",
  "bigIdea": "<strong>Tam yük saati</strong>, sayaçta gördüğün enerjiyi santral tam güçte çalışsa kaç saatte üreteceğini söyler. Bu süreyi incelediğin dönemin tamamına bölersen <strong>kapasite faktörünü</strong> bulursun.",
  "story": [
    "Bir santralde vardiyayı devraldığını düşün. Kapıdaki defterde çalışma saatleri, kontrol odasında ise bir enerji sayacı var. Defter on iki saat gösteriyor. Sayaç sabaha göre 12 MWh ilerlemiş. Bu iki bilgiden hangisi tek başına santralin ne kadar elektrik ürettiğini söyler?",
    "Santralin etiketini de oku. Üzerinde 2 MW yazıyor. Bu güçte bir saatte 2 MWh üretilebilir. Gün boyunca toplanan 12 MWh’yi ikişer birimlik kutulara dökersen altı kutu dolar. Çalışma defterindeki on iki saatle çelişen bir şey yok. Her saat ortalama birer megavatsaat üretilmiş."
  ],
  "core": [
    {
      "heading": "Güçten enerjiye",
      "body": "2 MW güçte yarım saatle 1 MW güçte bir saat aynı kutunun yarısını doldurur. Güç değiştiğinde her aralığın ortalama gücünü o aralığın süresiyle çarp, sonra bu enerjileri topla.",
      "formula": "Enerji (MWh) = ortalama güç (MW) × süre (saat)"
    },
    {
      "heading": "Sayaçta süreyi aramak",
      "body": "Enerji miktarını santralin anma gücüne böldüğünde birim olarak saat kalır. Örnekte 12 MWh’yi 2 MW’a böldüğün için 6 saat elde ediyorsun. Santral o gün hiç tam güçte çalışmamış da olabilir.",
      "formula": "Tam yük saati = üretim / anma gücü"
    },
    {
      "heading": "Neden paydada 24 var?",
      "body": "Santral hiç durmasa ve hep 2 MW verse bir günde 48 MWh üretirdi. Bu yüzden 12 MWh’yi değerlendirirken onu 48 MWh ile karşılaştırıyoruz. Yalnız açık kaldığı saatleri paydada tutarsan durduğu süreyi hesaptan silersin.",
      "formula": "Kapasite faktörü = 12 / 48 = 6 / 24 = %25"
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">İki santralin çalışma süresini seç</a>. Bir satırdaki oranla başka bir satırdaki oranı karşılaştırmak için değer tablosunu aç.",
    "experiments": [
      {
        "title": "Başlangıçta sıfır üretim",
        "predict": "İki santral de bütün gün durursa kapasite faktörünü yine hesaplayabilir misin?",
        "do": "Çalışılan süreyi sıfıra indir. Paydanın hangi iki sayıdan oluştuğunu yaz.",
        "observe": "Her iki tesiste de kapasite faktörü %0. Günlük üretim kaydı boş.",
        "explain": "Günün uzunluğu ve kurulu güç değişmedi. Sıfırı 48 MWh’ye bölüyorsun."
      },
      {
        "title": "Yarım günlük iki işletme",
        "predict": "Tesisler yarım gün çalışırsa ikisi de olası üretimin yarısına ulaşır mı?",
        "do": "12 saati seç. İki oranı yaz, sonra her birini 24 saatle çarp.",
        "observe": "Üstteki ünite %50 ile 12 tam yük saatine, öteki %25 ile 6 tam yük saatine ulaşıyor.",
        "explain": "Alttaki tesis saat başına yarım kutu dolduruyor. On iki saatlik üretimi altı tam kutuya sığıyor."
      },
      {
        "title": "Tüm gün yarım güç",
        "predict": "Yarım güçte 24 saat çalışan tesis, tam güçte kaç saat çalışan tesise yetişir?",
        "do": "Süreyi 24 saate çıkar. İkinci tesisin oranını tabloda ilk tesisin sütununda ara.",
        "observe": "İkinci tesisin %50 oranı, birincinin 12 saatlik çalışmasına denk geliyor.",
        "explain": "İkisinde de sayaç 24 MWh ilerledi. Şimdi aynı enerjiyi farklı sürelere yaymanın etkisini görüyorsun."
      }
    ]
  },
  "wow": [
    {
      "title": "İki farklı takvim",
      "body": "Aynı 2 MW’lık santral 12 saat boyunca 1 MW verebilir ya da altı saat boyunca 2 MW verebilir. Günlük enerji sayacı iki programı ayırt edemez."
    },
    {
      "title": "Gün değişince",
      "body": "Gece yarısından bir saat önce başlayıp iki saat süren kesintisiz üretim, günlük raporda iki ayrı güne birer saat olarak düşer."
    },
    {
      "title": "Bir sayaç daha gerekir",
      "body": "Kapasite faktörü için üretim kaydı yeterliyken dönüşüm verimini bulmak için tesise giren enerjiyi de ölçmen gerekir."
    }
  ],
  "worked": {
    "title": "Eksik vardiyayı bul",
    "prompt": "Anma gücü 2 MW olan bir tesisin günlük kapasite faktörü %37,5. İlk üç saatte tam güçte çalıştı. Kalan üretim 1 MW ile yapıldıysa toplam kaç saat çalıştı?",
    "steps": [
      "Tam gün üretim sınırını bul. 2 × 24 = 48 MWh.",
      "Günlük üretim 48 × 0,375 = 18 MWh. İlk üç saat bunun 6 MWh’sini karşılıyor.",
      "Kalan 12 MWh, 1 MW güçte 12 saat sürer. İlk üç saati de ekle."
    ],
    "result": "Tesis gerçekte 15 saat çalıştı. Sayaçtaki 18 MWh ise 9 tam yük saatine denk geliyor."
  },
  "misconceptions": [
    {
      "myth": "Kapasite faktörü düşükse cihaz verimsizdir.",
      "truth": "Kaynak kısıtlı olabilir ya da santral yalnız talep arttığında çalıştırılmış olabilir. Verimi saptamak için enerji girdisini ölç."
    },
    {
      "myth": "Altı tam yük saati, altı saat tam güçte çalışıldığını kanıtlar.",
      "truth": "Aynı üretim on iki saat yarım güçle de sağlanır. Gerçek çalışma düzeni için saatlik kaydı incele."
    }
  ],
  "glossary": [
    {
      "term": "Kapasite faktörü",
      "definition": "Dönem üretiminin aynı süre boyunca anma gücünde üretilebilecek enerjiye oranı."
    },
    {
      "term": "Anma gücü",
      "definition": "Karşılaştırmada esas alınan, tesisin etiketinde belirtilen güç."
    },
    {
      "term": "Tam yük saati",
      "definition": "Üretilen enerjinin anma gücüne bölünmesiyle bulunan eşdeğer süre."
    },
    {
      "term": "İşletme saati",
      "definition": "Tesisin gerçekten üretim yaptığı süre."
    },
    {
      "term": "Dönem üretimi",
      "definition": "İncelenen saatler boyunca sayaca eklenen elektrik enerjisi."
    }
  ],
  "bridge": {
    "heading": "Aynı rapor, farklı ihtiyaç",
    "body": [
      "İki santral aynı miktarda elektrik üretmiş. Biri öğlen, öteki akşam çalışmış. Bir okulun tüketimiyle hangisinin daha iyi örtüştüğünü öğrenmek için hangi saatlik kayıtları istersin?"
    ],
    "topics": [
      "Kapasite faktörü",
      "Tam yük saati",
      "Dönem üretimi"
    ]
  },
  "quiz": [
    {
      "question": "2 MW’lık bir tesisin 8 MWh üretimi kaç tam yük saatidir?",
      "options": [
        "2 saat",
        "4 saat",
        "8 saat"
      ],
      "answer": 1,
      "explanation": "8 MWh’yi 2 MW’a bölünce 4 saat kalır."
    },
    {
      "question": "Gün boyu dörtte bir güçle çalışan tesisin günlük kapasite faktörü nedir?",
      "options": [
        "%25",
        "%50",
        "%100"
      ],
      "answer": 0,
      "explanation": "24 saat boyunca saatte çeyrek kutu dolar. Altı tam kutu günün dörtte biridir."
    },
    {
      "question": "Bir günlük kapasite faktörü tek başına hangisini vermez?",
      "options": [
        "Ortalama gücün anma gücüne oranını",
        "Tam yük saatini",
        "Üretime başlama saatini"
      ],
      "answer": 2,
      "explanation": "Günün toplamı aynı kalırken çalışma aralığını gün içinde kaydırabilirsin."
    }
  ],
  "next": [
    {
      "href": "yenilenebilir-enerji.html",
      "title": "Yenilenebilir Enerji",
      "why": "Rüzgâr değiştikçe aynı kurulu gücün kaç saatlik üretime dönüştüğünü düşün."
    },
    {
      "href": "elektrik-muhendisligi.html",
      "title": "Elektrik Mühendisliği",
      "why": "Sayaçtaki enerjiyle devrede o anda ölçülen gücün birimlerini karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "ABD Enerji Bilgi İdaresi · Güç ve elektrik üretimi",
      "url": "https://www.eia.gov/tools/faqs/faq.php?id=101&t=6",
      "note": "Kurulu gücü bir dönem içinde gerçekten üretilen enerjiden ayırır."
    },
    {
      "title": "ABD Enerji Bilgi İdaresi · Kapasite faktörü",
      "url": "https://www.eia.gov/tools/glossary/index.php?id=Capacity_factor",
      "note": "Dönem üretimini sürekli tam güçteki üretimle karşılaştıran tanımı verir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "8 saat": {
      "at": 500,
      "question": "Başlangıç ve bitiş aynıyken alttaki üretimi dört tam yük saatine nasıl çevirdin?",
      "description": "Üstte sekiz dolu kutu 16 MWh, altta sekiz yarım kutu 8 MWh gösteriyor."
    },
    "12 saat": {
      "at": 500,
      "question": "Alt sırada on iki kutu renklenmişken günün yalnız dörtte biri kadar tam yük saati elde etmeni nasıl açıklarsın?",
      "description": "İki sıra da 12. saate ulaştı. Üst sırada 24 MWh, alt sırada 12 MWh var."
    }
  }
};
