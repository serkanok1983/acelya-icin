window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["terazi-kollarini-degistirme"] = {
  "predict": "Nesnenin yerini değiştirince iki denge kütlesi eşit mi çıkacak?",
  "transfer": {
    "prompt": "Bir müze parçasını terazinin bir kefesine koyduğunda 80 gramla, diğerine koyduğunda 125 gramla denge sağlanıyor. Boşken dengedeki terazinin kolları sabitse parçanın kütlesi kaç gramdır?",
    "answer": "Kefeleri değiştirdiğinde bir tartımda kütleyi büyüten kol oranı, ötekinde aynı oranda küçültür. Bu yüzden iki ölçümün çarpımı gerçek kütlenin karesidir. 80 ile 125’in çarpımının karekökünü alırsan 100 gram bulursun."
  },
  "slug": "terazi-kollarini-degistirme",
  "title": "Terazide Kefeleri Değiştirmek",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kolları tam eşit olmayan terazide kefeleri değiştirmek tek bir tartımdaki yanlılığı nasıl açığa çıkarır?",
  "hook": "Kolları tam eşit olmayan terazide kefeleri değiştirmek tek bir tartımdaki yanlılığı nasıl açığa çıkarır?",
  "bigIdea": "Terazinin kolları sabit kalıyorsa nesneyi öteki kefeye almak kol oranını ters çevirir ve iki dengenin çarpımından kütle bulunur.",
  "story": [
    "Eğitim düzeneğindeki nesnenin kütlesi 100 g. Terazinin iki kolu arasındaki oranı değiştirebiliyorsun. Nesneyi bir kefeye koyup diğer kefeyi bilinen kütlelerle dengele. Sonra nesneyi öbür tarafa al ve dengeyi yeniden kur.",
    "Kol oranının iki tartım boyunca değişmediği, boş terazinin dengelendiği ve sürtünmenin ihmal edildiği varsayılır. Kefede yer değiştiren ek ağırlık veya sıfır kayması aynı çarpımsal simetriye uymayabilir."
  ],
  "core": [
    {
      "heading": "Denge momenti",
      "body": "Denge torklarının eşitliğinden ilk dengeleyen kütle mk, ters yöndeki ise m/k çıkar. İkisini çarptığında kol oranı sadeleşir. Pozitif karekök, nesnenin kütlesini verir. Tek tartımı bu iki yönlü sonuçla karşılaştır."
    },
    {
      "heading": "Kol oranı",
      "body": "Kol oranı 1,25 için ilk denge 100 × 1,25 = 125 g, ters denge 100/1,25 = 80 g çıkar. 125 × 80 = 10 000 g² olduğundan karekök 100 g'dır. Aritmetik ortalama ise 102,5 g olurdu. Çarpımda k ve 1/k birbirini götürür; karekök kütleyi gram olarak geri verir."
    },
    {
      "heading": "Geometrik ortalama",
      "body": "Eşit kollarda her iki moment dengesinde de karşı kefede aynı kütle gerekir. İki farklı kol oranı kullanılırsa çarpımda oranların bölümü kalır. Kol oranının iki tartım boyunca değişmediği, boş terazinin dengelendiği ve sürtünmenin ihmal edildiği varsayılır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Kolları tam eşit olmayan terazide kefeleri değiştirmek tek bir tartımdaki yanlılığı nasıl açığa çıkarır?",
    "experiments": [
      {
        "title": "Kısa kol",
        "predict": "“Kol uzunluğu oranı” için 0,8 seçildiğinde yer değiştirerek bulunan kütle için hangi değeri beklersin?",
        "do": "“Kol uzunluğu oranı” sürgüsünü ilk konuma (0,8) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Nesnenin konumu sırasıyla okunduğunda dengeleyen kütle (g) için tabloda şu değerler görülür: Sol kolda → 80 g, Sağ kolda → 125 g. Hesabın sonucu 100 g.",
        "explain": "Çarpımda k ve 1/k birbirini götürür; karekök kütleyi gram olarak geri verir. Kol oranı 1,25 için ilk denge 100 × 1,25 = 125 g, ters denge 100/1,25 = 80 g çıkar. 125 × 80 = 10 000 g² olduğundan karekök 100 g'dır. Aritmetik ortalama ise 102,5 g olurdu."
      },
      {
        "title": "Eşit kollar",
        "predict": "Kol uzunluğu oranı 0,8 yerine 1 olduğunda yer değiştirerek bulunan kütle nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0,8) oku. Ardından 1 seçerek aynı göstergeyi karşılaştır.",
        "observe": "Yer değiştirerek bulunan kütle ilk ayarda 100 g, 1 seçildiğinde 100 g. İki durumda da hesap kuralı aynı.",
        "explain": "Denge torklarının eşitliğinden ilk dengeleyen kütle mk, ters yöndeki ise m/k çıkar. İkisini çarptığında kol oranı sadeleşir. Pozitif karekök, nesnenin kütlesini verir. Tek tartımı bu iki yönlü sonuçla karşılaştır."
      },
      {
        "title": "Uzun kol",
        "predict": "“Kol uzunluğu oranı” için 1,25 seçildiğinde elde edeceğin yer değiştirerek bulunan kütle hangi varsayıma bağlı kalır?",
        "do": "“Kol uzunluğu oranı” sürgüsünde 1,25 seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "1,25 ayarında yer değiştirerek bulunan kütle 100 g olarak okunur. Başlangıç ayarındaki gösterge 100 g idi.",
        "explain": "Kol oranının iki tartım boyunca değişmediği, boş terazinin dengelendiği ve sürtünmenin ihmal edildiği varsayılır. Kefede yer değiştiren ek ağırlık veya sıfır kayması aynı çarpımsal simetriye uymayabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Denge momenti ve başlangıç değeri",
      "body": "“Kol uzunluğu oranı” için 0,8 seçildiğinde yer değiştirerek bulunan kütle 100 g. Çarpımda k ve 1/k birbirini götürür; karekök kütleyi gram olarak geri verir."
    },
    {
      "title": "Kol oranı ve karşılaştırma",
      "body": "Kol oranı 1,25 için ilk denge 100 × 1,25 = 125 g, ters denge 100/1,25 = 80 g çıkar. 125 × 80 = 10 000 g² olduğundan karekök 100 g'dır. Aritmetik ortalama ise 102,5 g olurdu."
    },
    {
      "title": "Geometrik ortalama ve yorum sınırı",
      "body": "Kol oranının iki tartım boyunca değişmediği, boş terazinin dengelendiği ve sürtünmenin ihmal edildiği varsayılır. Kefede yer değiştiren ek ağırlık veya sıfır kayması aynı çarpımsal simetriye uymayabilir."
    }
  ],
  "worked": {
    "title": "Terazide Kefeleri Değiştirmek · hesabı kur",
    "prompt": "Eşit kollar. Kolları tam eşit olmayan terazide kefeleri değiştirmek tek bir tartımdaki yanlılığı nasıl açığa çıkarır?",
    "steps": [
      "Kol oranı 1,25 için ilk denge 100 × 1,25 = 125 g, ters denge 100/1,25 = 80 g çıkar.",
      "125 × 80 = 10 000 g² olduğundan karekök 100 g'dır.",
      "Aritmetik ortalama ise 102,5 g olurdu."
    ],
    "result": "Terazinin kolları sabit kalıyorsa nesneyi öteki kefeye almak kol oranını ters çevirir ve iki dengenin çarpımından kütle bulunur."
  },
  "misconceptions": [
    {
      "myth": "Tartımları aritmetik olarak ortalamak kol oranını her zaman giderir.",
      "truth": "Çarpımda k ve 1/k birbirini götürür; karekök kütleyi gram olarak geri verir. Eşit kollarda her iki moment dengesinde de karşı kefede aynı kütle gerekir."
    },
    {
      "myth": "Kefeler arası yer değiştirme bütün terazilerde her hatayı kaldırır.",
      "truth": "Kol oranının iki tartım boyunca değişmediği, boş terazinin dengelendiği ve sürtünmenin ihmal edildiği varsayılır. Kefede yer değiştiren ek ağırlık veya sıfır kayması aynı çarpımsal simetriye uymayabilir."
    }
  ],
  "glossary": [
    {
      "term": "Denge momenti",
      "definition": "Kuvvetin dönme eksenine göre dik uzaklığıyla çarpımının karşılıklı dengelendiği durum."
    },
    {
      "term": "Kol oranı",
      "definition": "Terazinin iki etkin moment kolu uzunluğunun birbirine bölümü."
    },
    {
      "term": "Geometrik ortalama",
      "definition": "İki pozitif değerin çarpımının pozitif karekökü."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sürtünmeyi sınamak için aynı dengeye, karşı kefeye yük ekleyerek ve kefeden yük çıkararak iki yönden yaklaş. Bu iki yaklaşım farklı sonuç verirse yalnız kol oranını düzelten geometrik ortalama bütün düzeneği açıklamaya yetmez."
    ],
    "topics": [
      "Denge momenti",
      "Kol oranı",
      "Geometrik ortalama"
    ]
  },
  "quiz": [
    {
      "question": "İki dengeleyen kütle 125 ve 80 g çıkarsa hangi işlem kol oranını giderir?",
      "options": [
        "Farkı ikiye bölmek",
        "Sayıların toplamını kullanmak",
        "Çarpımın karekökünü almak"
      ],
      "answer": 2,
      "explanation": "Çarpımda k ve 1/k birbirini götürür; karekök kütleyi gram olarak geri verir."
    },
    {
      "question": "Kol oranı tam 1 olduğunda iki yönün okumaları nasıldır?",
      "options": [
        "İkisi de nesnenin kütlesine eşittir",
        "Biri nesnenin iki katıdır",
        "Çarpımları sıfırdır"
      ],
      "answer": 0,
      "explanation": "Eşit kollarda her iki moment dengesinde de karşı kefede aynı kütle gerekir."
    },
    {
      "question": "Kefeler değişirken kol uzunluğu da değişirse hangi varsayım bozulur?",
      "options": [
        "Karekökün pozitif alınması",
        "İki tartımda aynı k oranının kullanılması",
        "Kütle biriminin gram olması"
      ],
      "answer": 1,
      "explanation": "İki farklı kol oranı kullanılırsa çarpımda oranların bölümü kalır."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Denge momenti ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Kol oranı yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3.htm",
      "title": "NIST · Calibration",
      "note": "Karşılaştırma ölçümleriyle bir ölçüm sisteminin kalibrasyonunu ele alır."
    },
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.gmean.html",
      "title": "SciPy · Geometric mean",
      "note": "Pozitif çarpanların geometrik ortalamasını tanımlar."
    }
  ],
  "revision": "Aralık 2026"
};
