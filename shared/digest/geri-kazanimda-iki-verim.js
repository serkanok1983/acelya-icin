window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["geri-kazanimda-iki-verim"] = {
  "slug": "geri-kazanimda-iki-verim",
  "predict": "Ayırma hattından kaç balya çıkar, başlangıç kütlesinin yüzde kaçı geri kazanılır?",
  "transfer": {
    "prompt": "Bir tesiste ambalajların yüzde 80’i toplanıyor, toplananların yüzde 75’i geri kazanılıyor. İkinci aşama kusursuz olsa bile tüm ambalajların yüzde 90’ına ulaşabilir misin?",
    "answer": "Yüz ambalajın 80’i tesise girer ve bunların 60’ı geri kazanılır. İkinci aşamadaki bütün kayıplar giderilirse en çok 80 ambalaja ulaşılır. Yüzde 90 hedefi için ilk aşamanın da değişmesi gerekir."
  },
  "title": "Geri Kazanımda Toplama ve Ayırma",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir ambalajın doğru kutuya girme oranı, tesisten çıkan malzeme oranına neden eşit değildir? Ardışık aşamaların toplam verimi aşama verimlerinin çarpımıdır.",
  "hook": "Bir ambalajın doğru kutuya girme oranı, tesisten çıkan malzeme oranına neden eşit değildir? Mahallede 1.000 kg tek tür ambalaj atığı oluşuyor.",
  "bigIdea": "Ardışık aşamaların toplam verimi aşama verimlerinin çarpımıdır. Yüksek toplama payı tek başına yüksek çıkış sağlamaz, ayırmanın hangi kütleye uygulandığı önemlidir.",
  "story": [
    "Mahallede 1.000 kg tek tür ambalaj atığı oluşuyor. Toplanan payı seç. Toplanan kütlenin bir ayırma hattında %90'ı, diğerinde %60'ı istenen malzeme çıkışına ulaşıyor. Geri kalan kütle bu çıkışta yer almıyor. Hiç malzeme toplanmıyorsa daha iyi ayırıcı sonucu değiştirebilir mi?",
    "Bir belediyenin geri dönüşüm iddiasını denetlerken oluşan, toplanan ve tesiste hedef çıkışa giden kütleleri ayrı ayrı nerede tartarsın? Örnek tek malzeme ve tek dönem içindir. Çıkıştan sonra yeniden işleme kaybı, ürün kalitesi, kirlenme türleri ve talep ayrıca incelenmelidir. Tam toplamada neden bin kilogramlık hedef çıkış elde edilmez?"
  ],
  "core": [
    {
      "heading": "Toplama oranı",
      "body": "Oluşan hedef malzemenin tesise taşınan kısmı. Ardışık aşamaların toplam verimi aşama verimlerinin çarpımıdır. Yüksek toplama payı tek başına yüksek çıkış sağlamaz, ayırmanın hangi kütleye uygulandığı önemlidir.",
      "formula": "Hedef çıkış (kg) = 1000 × toplama payı × ayırma verimi. Toplama ve ayırma yüzdelerini birer ondalık kesre dönüştür."
    },
    {
      "heading": "İki aşamada kütleyi izlemek",
      "body": "Tesisteki yüzde, ilk bin kilograma yeniden uygulanmaz. Doğru payda beş yüz kilogramlık tesise gelen akıştır. Toplama %50 ise 500 kg tesise gelir. Birinci çıkış 500 × 0,9 = 450 kg, ikinci çıkış 500 × 0,6 = 300 kg olur."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Örnek tek malzeme ve tek dönem içindir. Çıkıştan sonra yeniden işleme kaybı, ürün kalitesi, kirlenme türleri ve talep ayrıca incelenmelidir. İstenen çıkışta bulunmayan girdi malzemesi miktarı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Geri Kazanımda Toplama ve Ayırma grafiğine dön</a>. Yatay eksen toplanan kütlenin oluşan kütleye oranı (%), düşey eksen kg. Kesikli çizgi %60 ayırma verimi durumunu gösterir.",
    "experiments": [
      {
        "title": "Tesise hiç giriş yok",
        "predict": "Hiç malzeme toplanmıyorsa daha iyi ayırıcı sonucu değiştirebilir mi?",
        "do": "“Toplanan kütlenin oluşan kütleye oranı” sürgüsünde 0 % değerini seç. %90 ayırma verimi ile %60 ayırma verimi satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Toplanan kütlenin oluşan kütleye oranı 0 % değerinde %90 ayırma verimi için 0 kg, %60 ayırma verimi için 0 kg okunur.",
        "explain": "Giriş sıfırsa yüksek ayırma verimi de sıfır kilogramı çarpar. Tesis çıkışı oluşmaz."
      },
      {
        "title": "İki aşamada kütleyi izlemek",
        "predict": "Beş yüz kilogram tesis girişinin ne kadarı iki hattan çıkar?",
        "do": "“Toplanan kütlenin oluşan kütleye oranı” sürgüsünde 50 % değerini seç. %90 ayırma verimi ile %60 ayırma verimi satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Toplanan kütlenin oluşan kütleye oranı 50 % değerinde %90 ayırma verimi için 450 kg, %60 ayırma verimi için 300 kg okunur.",
        "explain": "Tesisteki yüzde, ilk bin kilograma yeniden uygulanmaz. Doğru payda beş yüz kilogramlık tesise gelen akıştır."
      },
      {
        "title": "Tam toplamadaki kayıp",
        "predict": "Tam toplamada neden bin kilogramlık hedef çıkış elde edilmez?",
        "do": "“Toplanan kütlenin oluşan kütleye oranı” sürgüsünde 100 % değerini seç. %90 ayırma verimi ile %60 ayırma verimi satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Toplanan kütlenin oluşan kütleye oranı 100 % değerinde %90 ayırma verimi için 900 kg, %60 ayırma verimi için 600 kg okunur.",
        "explain": "Toplama tam olsa bile ayırma verimi birin altındadır. Hedef dışına giden kütle son farkı yaratır."
      }
    ]
  },
  "wow": [
    {
      "title": "Tesise hiç giriş yok",
      "body": "Giriş sıfırsa yüksek ayırma verimi de sıfır kilogramı çarpar. Tesis çıkışı oluşmaz. %90 ayırma verimi için 0 kg, %60 ayırma verimi için 0 kg okunur."
    },
    {
      "title": "İki aşamada kütleyi izlemek",
      "body": "Tesisteki yüzde, ilk bin kilograma yeniden uygulanmaz. Doğru payda beş yüz kilogramlık tesise gelen akıştır. %90 ayırma verimi için 450 kg, %60 ayırma verimi için 300 kg okunur."
    },
    {
      "title": "Tam toplamadaki kayıp",
      "body": "Toplama tam olsa bile ayırma verimi birin altındadır. Hedef dışına giden kütle son farkı yaratır. %90 ayırma verimi için 900 kg, %60 ayırma verimi için 600 kg okunur."
    }
  ],
  "worked": {
    "title": "İki aşamada kütleyi izlemek",
    "prompt": "Mahallede 1.000 kg tek tür ambalaj atığı oluşuyor. Toplanan payı seç. Toplanan kütlenin bir ayırma hattında %90'ı, diğerinde %60'ı istenen malzeme çıkışına ulaşıyor. Geri kalan kütle bu çıkışta yer almıyor. Toplanan kütlenin oluşan kütleye oranı 50 % için %90 ayırma verimi ve %60 ayırma verimi değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Toplanan kütlenin oluşan kütleye oranı 50 % için iki durumu aynı birimle yaz. Hedef çıkış (kg) = 1000 × toplama payı × ayırma verimi. Toplama ve ayırma yüzdelerini birer ondalık kesre dönüştür.",
      "Toplama %50 ise 500 kg tesise gelir. Birinci çıkış 500 × 0,9 = 450 kg, ikinci çıkış 500 × 0,6 = 300 kg olur.",
      "Çizelgenin 50 % satırında hesabı denetle. %90 ayırma verimi için 450 kg, %60 ayırma verimi için 300 kg okunur."
    ],
    "result": "%90 ayırma verimi için 450 kg, %60 ayırma verimi için 300 kg okunur. Tesisteki yüzde, ilk bin kilograma yeniden uygulanmaz. Doğru payda beş yüz kilogramlık tesise gelen akıştır."
  },
  "misconceptions": [
    {
      "myth": "Aşama yüzdeleri toplanır.",
      "truth": "Her yüzde farklı bir önceki kütleye uygulanır, toplam verim çarpımla bulunur."
    },
    {
      "myth": "Tesisten çıkan her kilogram son üründür.",
      "truth": "Sonraki yıkama, arıtma ve yeniden üretim süreçlerinde de kayıplar olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Toplama oranı",
      "definition": "Oluşan hedef malzemenin tesise taşınan kısmı."
    },
    {
      "term": "Ayırma verimi",
      "definition": "Tesise gelen hedef malzemenin istenen çıkışa ulaşan payı."
    },
    {
      "term": "Kütle dengesi",
      "definition": "Giren kütlenin çıkışlar ve birikimle izlenmesi."
    },
    {
      "term": "Hedef çıkış",
      "definition": "Bu derste ayıklanmış ambalaj malzemesini taşıyan akış."
    },
    {
      "term": "İşlem kaybı",
      "definition": "İstenen çıkışta bulunmayan girdi malzemesi miktarı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir belediyenin geri dönüşüm iddiasını denetlerken oluşan, toplanan ve tesiste hedef çıkışa giden kütleleri ayrı ayrı nerede tartarsın? Örnek tek malzeme ve tek dönem içindir. Çıkıştan sonra yeniden işleme kaybı, ürün kalitesi, kirlenme türleri ve talep ayrıca incelenmelidir."
    ],
    "topics": [
      "Toplama oranı",
      "Kütle dengesi",
      "İşlem kaybı"
    ]
  },
  "quiz": [
    {
      "question": "Toplama ve ayırma ayrı ayrı %80 olursa bütün zincirin çıkış payı nedir?",
      "options": [
        "%64",
        "%80",
        "%160"
      ],
      "answer": 0,
      "explanation": "Ardışık aşamaların toplam verimi aşama verimlerinin çarpımıdır. Yüksek toplama payı tek başına yüksek çıkış sağlamaz, ayırmanın hangi kütleye uygulandığı önemlidir. Tesisteki yüzde, ilk bin kilograma yeniden uygulanmaz. Doğru payda beş yüz kilogramlık tesise gelen akıştır."
    },
    {
      "question": "Geri Kazanımda Toplama ve Ayırma örneğinde Toplanan kütlenin oluşan kütleye oranı 0 % iken “%60 ayırma verimi” için hangi değer elde edilir?",
      "options": [
        "0 kg",
        "1 kg",
        "2 kg"
      ],
      "answer": 0,
      "explanation": "Hedef çıkış (kg) = 1000 × toplama payı × ayırma verimi. Toplama ve ayırma yüzdelerini birer ondalık kesre dönüştür. %90 ayırma verimi için 0 kg, %60 ayırma verimi için 0 kg okunur."
    },
    {
      "question": "Geri Kazanımda Toplama ve Ayırma örneğinde Toplanan kütlenin oluşan kütleye oranı 100 % iken “%90 ayırma verimi” için hangi değer elde edilir?",
      "options": [
        "900 kg",
        "1350 kg",
        "2250 kg"
      ],
      "answer": 0,
      "explanation": "Hedef çıkış (kg) = 1000 × toplama payı × ayırma verimi. Toplama ve ayırma yüzdelerini birer ondalık kesre dönüştür. %90 ayırma verimi için 900 kg, %60 ayırma verimi için 600 kg okunur."
    }
  ],
  "next": [
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama",
      "why": "Üretim Planlama dersindeki örneği bu çalışmada kullandığın toplama oranı kavramıyla ilişkilendir."
    },
    {
      "href": "metalurji-ve-malzeme-muhendisligi.html",
      "title": "Metalurji ve Malzeme",
      "why": "Metalurji ve Malzeme dersindeki örneği bu çalışmada kullandığın toplama oranı kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "EPA · Malzeme geri kazanım altyapısı",
      "url": "https://www.epa.gov/system/files/documents/2024-12/financial_assessment_of_us_recycling_system_infrastructure.pdf",
      "note": "Toplama, ayırma ve geri kazanım tesislerinde malzemenin izlediği aşamaları inceler."
    },
    {
      "title": "EPA · Malzeme yönetimi sıralaması",
      "url": "https://www.epa.gov/smm/sustainable-materials-management-non-hazardous-materials-and-waste-management-hierarchy",
      "note": "Kaynağında azaltma, tekrar kullanım ve geri dönüşüm arasındaki işlev farklarını açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
