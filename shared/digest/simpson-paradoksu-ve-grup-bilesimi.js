window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["simpson-paradoksu-ve-grup-bilesimi"] = {
  "slug": "simpson-paradoksu-ve-grup-bilesimi",
  "predict": "A ekibinin kolay iş sayısını değiştirdiğinde toplam başarı oranı B’ninkinin üstünde mi, altında mı, yoksa onunla aynı düzeyde mi olacak?",
  "transfer": {
    "prompt": "İki basketbolcu da hem yakından hem uzaktan atış yapıyor. Deniz her iki mesafede de daha isabetli ama toplamda geride. İkisine de her mesafeden eşit sayıda atış yaptırsan önceki başarı oranlarıyla kim öne geçer?",
    "answer": "Deniz öne geçer. Yeni düzende iki mesafenin ağırlığı da yarımdır. Deniz’in her iki mesafedeki üstünlüğü aynı ağırlıklarla alınan ortalamada korunur."
  },
  "title": "Simpson Paradoksu ve Grup Bileşimi",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Her zorluk düzeyinde A ekibinin başarı oranı daha yüksek. Bütün işler aynı sepete konunca B nasıl öne geçebilir?",
  "hook": "Bir tamir ekibi kolay işlerin de zor işlerin de daha büyük bir yüzdesini başarıyla bitiriyor. İş türlerini ayırmadan tuttuğun aylık tabloda aynı ekip geriye düşebilir mi? A’nın işlerini değiştir, iki ekibin başarı oranlarına dokunma.",
  "bigIdea": "Bir ekibin toplam başarı oranı, kolay ve zor işlerdeki oranların ağırlıklı ortalamasıdır. Ağırlıkları her türden kaç iş geldiği belirler. İşlerin dağılımı değiştiğinde her iki türde de önde olan ekip toplamda geriye düşebilir.",
  "story": [
    "Kurgusal bir tamir kaydında A kolay işlerin %90’ını, zorların %40’ını bitiriyor. B için aynı oranlar %80 ve %30. B’ye gelen işlerin %80’i kolay. A’nın kolay iş payını değiştirirken dört başarı oranını sabit tut. Çizelgedeki sayıları gerçek bir çalışma sonucu olarak yorumlama.",
    "Zorluk sınıfı gözlenmeyen başka özellikleri gizleyebilir. Grup oranlarından ekiplere görev dağıtmanın nedensel etkisi tek başına hesaplanamaz. Karşılaştırmayı hangi karar için yaptığını belirt ve ortak ağırlıklar altında sonuçların nasıl değiştiğini denetle."
  ],
  "core": [
    {
      "heading": "Koşullu oran",
      "body": "Her ekibin ortalama başarısını kendi kolay ve zor iş paylarıyla ağırlıklandır. B için 0,8 × 80 + 0,2 × 30 = 70 elde edilir. A’nın içinde kolay işlerin payı azalınca zor grubun daha düşük oranı birleşik sayıda daha fazla ağırlık kazanır."
    },
    {
      "heading": "Bileşim etkisi",
      "body": "Kolay iş payı A’da %20 ise birleşik oran 0,2 × 90 + 0,8 × 40 = %50 olur. B’nin %70’i ile fark −20 yüzde puanıdır. Her iki düzeyde A on puan öndedir. A için 40 + 0,5 × 60 = 70 bulunur. B’nin sabit bileşimi de yüzde 70 verir."
    },
    {
      "heading": "Yüzde puanı",
      "body": "A hem kolay hem zor işlerde on yüzde puanı öndedir. İki ekip için eşit ağırlıklar bu farkı korur. Grup içi oranları sabit tuttuğunda da grubun bütündeki payını değiştirerek birleşik oranı değiştirebilirsin. Zorluk sınıfı gözlenmeyen başka özellikleri gizleyebilir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Her zorluk düzeyinde A ekibinin başarı oranı daha yüksek. Bütün işler aynı sepete konunca B nasıl öne geçebilir?",
    "experiments": [
      {
        "title": "Kolay işi olmayan ekip",
        "predict": "“A ekibinde kolay işlerin payı” için 0 % seçildiğinde birleşik oran farkı a eksi b için hangi değeri beklersin?",
        "do": "“A ekibinde kolay işlerin payı” sürgüsünü ilk konuma (0 %) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Ekip ve iş düzeyi sırasıyla okunduğunda başarı oranı (%) için tabloda şu değerler görülür: A · birleşik → 40 %, B · birleşik → 70 %, A · kolay → 90 %, B · kolay → 80 %, A · zor → 40 %, B · zor → 30 %. Hesabın sonucu -30 yüzde puanı.",
        "explain": "A için 40 + 0,5 × 60 = 70 bulunur. B’nin sabit bileşimi de yüzde 70 verir. Kolay iş payı A’da %20 ise birleşik oran 0,2 × 90 + 0,8 × 40 = %50 olur. B’nin %70’i ile fark −20 yüzde puanıdır. Her iki düzeyde A on puan öndedir."
      },
      {
        "title": "Sıralamanın buluştuğu yer",
        "predict": "A ekibinde kolay işlerin payı 0 % yerine 60 % olduğunda birleşik oran farkı a eksi b nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 %) oku. Ardından 60 % seçerek aynı göstergeyi karşılaştır.",
        "observe": "Birleşik oran farkı A eksi B ilk ayarda -30 yüzde puanı, 60 % seçildiğinde 0 yüzde puanı. İki durumda da hesap kuralı aynı.",
        "explain": "Her ekibin ortalama başarısını kendi kolay ve zor iş paylarıyla ağırlıklandır. B için 0,8 × 80 + 0,2 × 30 = 70 elde edilir. A’nın içinde kolay işlerin payı azalınca zor grubun daha düşük oranı birleşik sayıda daha fazla ağırlık kazanır."
      },
      {
        "title": "Aynı ekip için yeni bileşim",
        "predict": "“A ekibinde kolay işlerin payı” için 100 % seçildiğinde elde edeceğin birleşik oran farkı a eksi b hangi varsayıma bağlı kalır?",
        "do": "“A ekibinde kolay işlerin payı” sürgüsünde 100 % seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "100 % ayarında birleşik oran farkı a eksi b 20 yüzde puanı olarak okunur. Başlangıç ayarındaki gösterge 0 yüzde puanı idi.",
        "explain": "Zorluk sınıfı gözlenmeyen başka özellikleri gizleyebilir. Grup oranlarından ekiplere görev dağıtmanın nedensel etkisi tek başına hesaplanamaz. Karşılaştırmayı hangi karar için yaptığını belirt ve ortak ağırlıklar altında sonuçların nasıl değiştiğini denetle."
      }
    ]
  },
  "wow": [
    {
      "title": "Koşullu oran ve başlangıç değeri",
      "body": "“A ekibinde kolay işlerin payı” için 0 % seçildiğinde birleşik oran farkı a eksi b -30 yüzde puanı. A için 40 + 0,5 × 60 = 70 bulunur. B’nin sabit bileşimi de yüzde 70 verir."
    },
    {
      "title": "Bileşim etkisi ve karşılaştırma",
      "body": "Kolay iş payı A’da %20 ise birleşik oran 0,2 × 90 + 0,8 × 40 = %50 olur. B’nin %70’i ile fark −20 yüzde puanıdır. Her iki düzeyde A on puan öndedir."
    },
    {
      "title": "Yüzde puanı ve yorum sınırı",
      "body": "Zorluk sınıfı gözlenmeyen başka özellikleri gizleyebilir. Grup oranlarından ekiplere görev dağıtmanın nedensel etkisi tek başına hesaplanamaz. Karşılaştırmayı hangi karar için yaptığını belirt ve ortak ağırlıklar altında sonuçların nasıl değiştiğini denetle."
    }
  ],
  "worked": {
    "title": "Simpson Paradoksu ve Grup Bileşimi · hesabı kur",
    "prompt": "Sıralamanın buluştuğu yer. Her zorluk düzeyinde A ekibinin başarı oranı daha yüksek. Bütün işler aynı sepete konunca B nasıl öne geçebilir?",
    "steps": [
      "Kolay iş payı A’da %20 ise birleşik oran 0,2 × 90 + 0,8 × 40 = %50 olur.",
      "B’nin %70’i ile fark −20 yüzde puanıdır.",
      "Her iki düzeyde A on puan öndedir."
    ],
    "result": "Birleşik oran her ekibin kendi iş karışımıyla tartılır. Alt gruplardaki sıralama, iş karışımları ayrıştığında tersine dönebilir."
  },
  "misconceptions": [
    {
      "myth": "Her alt grupta daha iyi olan ekibin birleşik başarı oranı da her durumda daha yüksektir.",
      "truth": "A için 40 + 0,5 × 60 = 70 bulunur. B’nin sabit bileşimi de yüzde 70 verir. A hem kolay hem zor işlerde on yüzde puanı öndedir. İki ekip için eşit ağırlıklar bu farkı korur."
    },
    {
      "myth": "Birleşik oran tek başına ekip seçiminin nedensel etkisini gösterir.",
      "truth": "Zorluk sınıfı gözlenmeyen başka özellikleri gizleyebilir. Grup oranlarından ekiplere görev dağıtmanın nedensel etkisi tek başına hesaplanamaz. Karşılaştırmayı hangi karar için yaptığını belirt ve ortak ağırlıklar altında sonuçların nasıl değiştiğini denetle."
    }
  ],
  "glossary": [
    {
      "term": "Koşullu oran",
      "definition": "Belirli bir zorluk sınıfındaki başarıların oranı."
    },
    {
      "term": "Bileşim etkisi",
      "definition": "Grup içi oranlar sabitken grup paylarının toplam sonucu değiştirmesi."
    },
    {
      "term": "Yüzde puanı",
      "definition": "İki yüzde değerinin doğrudan aritmetik farkı."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Her iki takım için de kolay ve zor işlere yarı yarıya ortak ağırlık vererek standartlaştırılmış oranları hesapla. Böylece soru fiilen yapılan işlerin toplamından, aynı iş karışımı verilseydi beklenen karşılaştırmaya dönüşür. Nedensel yorum ayrıca atama koşullarını gerektirir."
    ],
    "topics": [
      "Koşullu oran",
      "Bileşim etkisi",
      "Yüzde puanı"
    ]
  },
  "quiz": [
    {
      "question": "A’nın kolay iş payı yüzde kaçken birleşik oranlar eşit olur?",
      "options": [
        "Yüzde 100",
        "Yüzde 60",
        "Yüzde 20"
      ],
      "answer": 1,
      "explanation": "A için 40 + 0,5 × 60 = 70 bulunur. B’nin sabit bileşimi de yüzde 70 verir."
    },
    {
      "question": "İki ekibin aynı grup ağırlıklarıyla karşılaştırılmasında hangisi öndedir?",
      "options": [
        "B ekibi",
        "Her zaman eşittirler",
        "A ekibi"
      ],
      "answer": 2,
      "explanation": "A hem kolay hem zor işlerde on yüzde puanı öndedir. İki ekip için eşit ağırlıklar bu farkı korur."
    },
    {
      "question": "Birleşik oranın tersine dönmesine ne yeter?",
      "options": [
        "Zorluk bileşiminin farklı olması",
        "Başarı sayılarının negatif olması",
        "Grup adlarının değişmesi"
      ],
      "answer": 0,
      "explanation": "Grup içi oranları sabit tuttuğunda da grubun bütündeki payını değiştirerek birleşik oranı değiştirebilirsin."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Koşullu oran ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Bileşim etkisi yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/UCBAdmissions.html",
      "title": "R · UC Berkeley Admissions",
      "note": "Toplu ve gruplandırılmış sayımların ayrıştığı yayımlanmış bir veri kümesi."
    },
    {
      "url": "https://pubmed.ncbi.nlm.nih.gov/17835295/",
      "title": "Bickel, Hammel ve O’Connell · Berkeley verileri",
      "note": "Alt gruplar birleştirildiğinde karşılaştırmanın nasıl değiştiğini inceleyen özgün çalışma."
    }
  ],
  "revision": "Aralık 2026"
};
