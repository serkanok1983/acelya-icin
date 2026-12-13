window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["durak-araligi-ve-erisim-suresi"] = {
  "slug": "durak-araligi-ve-erisim-suresi",
  "title": "Durak Aralığı ve Yürüme Payı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Durakları seyrekleştirmek, yolcunun hangi zamanını azaltıp hangisini artırır? Eşit aralıklı duraklarda ortalama erişim mesafesi durak aralığının dörtte biridir.",
  "hook": "Otobüs daha az durursa araç içindeki yolculuğun kısalabilir. Peki evden çıkınca ne olur? İki komşu durağın arası 300 metreden 600 metreye çıktığında en uzakta oturan yolcu durağa kaç metre yürür?",
  "predict": "Eve en yakın durağa yürümek ortalama kaç dakika sürer?",
  "transfer": {
    "prompt": "Bir tramvay hattında durak aralığı 400 metreden 800 metreye çıkıyor. Durakların tam ortasındaki bir okulun kapısı yeni düzenlemede durak önüne gelmiş. Öğrencilerin yürüyüşü uzar mı?",
    "answer": "Okuldan çıkanların en yakın durağa uzaklığı 200 metreden sıfıra iner. Durak aralığının dörtte biri kuralı, yol boyunca eşit dağılmış yolcuların ortalamasını verir. Tek bir kapıdan çıkan kalabalık için kapının konumu belirleyicidir."
  },
  "bigIdea": "Yol boyunca eşit dağılan yolcular en yakın durağa yürür. En uzun yürüyüş durak aralığının yarısı, <strong>ortalama yürüyüş</strong> ise bu en uzun yolun yarısıdır. Böylece ortalama erişim uzaklığı iki durak arasındaki mesafenin dörtte biri olur.",
  "story": [
    "Düz bir koridorda iki komşu durak arasındaki evler eşit dağılmış olsun. Yaya en yakın durağa dakikada 75 metre yürür. Altı kilometrelik araç yolculuğunda her duruş, hızlanma ve yavaşlama dahil 24 saniye ekler. En sık durak düzeninde yolcunun hangi zaman bileşeni büyük olur?",
    "Bir durağı kaldırmadan önce hangi yolcuların yürüme mesafesinin olağan dışı artacağını gerçek sokak ağı üzerinde nasıl incelersin? Bu iki süre seyahatin farklı parçalarıdır. Trafik, yolcunun varış yönü, eğim ve yürüme güçlüğü değişirse sonuçlar da değişir. Hat başındaki duruş kaybı sayılmaz. Altı yüz metrelik düzende erişim neden artmayı sürdürür?"
  ],
  "core": [
    {
      "heading": "Erişim süresi",
      "body": "Yolculuğun başlangıcından bineceği durağa kadar geçen süre. Eşit aralıklı duraklarda ortalama erişim mesafesi durak aralığının dörtte biridir. Araçtaki duruş kaybı ise sabit hat uzunluğu için durak aralığına ters orantılıdır.",
      "formula": "Erişim süresi = s / (4 × 75). Altı kilometrede duruş kaybı = (6000 / s) × 0,4 dakika."
    },
    {
      "heading": "Yürüyüş ile duruşları ayır",
      "body": "Erişim bir yolcu için, duruş kaybı ise aynı sabit araç yolculuğu için hesaplanır. Birimleri ikisinde de dakikadır. Dört yüz metrede ortalama yürüme yüz metre, süre 1,333 dakikadır. Araç on beş duruşta toplam 6 dakika kaybeder."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Bu iki süre seyahatin farklı parçalarıdır. Trafik, yolcunun varış yönü, eğim ve yürüme güçlüğü değişirse sonuçlar da değişir. Hat başındaki duruş kaybı sayılmaz. Ardışık iki durağın hat boyunca birbirinden uzaklığı."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Durak Aralığı ve Yürüme Payı grafiğine dön</a>. Yatay eksen duraklar arası uzaklık (m), düşey eksen dk. Kesikli çizgi Altı kilometrede duruş kaybı durumunu gösterir.",
    "experiments": [
      {
        "title": "Yakın durağın bedeli",
        "predict": "En sık durak düzeninde yolcunun hangi zaman bileşeni büyük olur?",
        "do": "“Duraklar arası uzaklık” sürgüsünde 200 m değerini seç. Ortalama erişim yürüyüşü ile Altı kilometrede duruş kaybı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Duraklar arası uzaklık 200 m değerinde Ortalama erişim yürüyüşü için 0,667 dk, Altı kilometrede duruş kaybı için 12 dk okunur.",
        "explain": "Duruş sayısı otuz olunca küçük kayıplar altı kilometre boyunca birikir."
      },
      {
        "title": "Yürüyüş ile duruşları ayır",
        "predict": "Dört yüz metreye çıkınca iki bileşen nasıl farklılaşır?",
        "do": "“Duraklar arası uzaklık” sürgüsünde 400 m değerini seç. Ortalama erişim yürüyüşü ile Altı kilometrede duruş kaybı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Duraklar arası uzaklık 400 m değerinde Ortalama erişim yürüyüşü için 1,333 dk, Altı kilometrede duruş kaybı için 6 dk okunur.",
        "explain": "Erişim bir yolcu için, duruş kaybı ise aynı sabit araç yolculuğu için hesaplanır. Birimleri ikisinde de dakikadır."
      },
      {
        "title": "Seyrek durakların erişimi",
        "predict": "Altı yüz metrelik düzende erişim neden artmayı sürdürür?",
        "do": "“Duraklar arası uzaklık” sürgüsünde 600 m değerini seç. Ortalama erişim yürüyüşü ile Altı kilometrede duruş kaybı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Duraklar arası uzaklık 600 m değerinde Ortalama erişim yürüyüşü için 2 dk, Altı kilometrede duruş kaybı için 4 dk okunur.",
        "explain": "Aralık büyüdükçe evlerin en yakın durağa ortalama uzaklığı doğrusal artar."
      }
    ]
  },
  "wow": [
    {
      "title": "Yakın durağın bedeli",
      "body": "Duruş sayısı otuz olunca küçük kayıplar altı kilometre boyunca birikir. Ortalama erişim yürüyüşü için 0,667 dk, Altı kilometrede duruş kaybı için 12 dk okunur."
    },
    {
      "title": "Yürüyüş ile duruşları ayır",
      "body": "Erişim bir yolcu için, duruş kaybı ise aynı sabit araç yolculuğu için hesaplanır. Birimleri ikisinde de dakikadır. Ortalama erişim yürüyüşü için 1,333 dk, Altı kilometrede duruş kaybı için 6 dk okunur."
    },
    {
      "title": "Seyrek durakların erişimi",
      "body": "Aralık büyüdükçe evlerin en yakın durağa ortalama uzaklığı doğrusal artar. Ortalama erişim yürüyüşü için 2 dk, Altı kilometrede duruş kaybı için 4 dk okunur."
    }
  ],
  "worked": {
    "title": "Yürüyüş ile duruşları ayır",
    "prompt": "Düz bir koridorda iki komşu durak arasındaki evler eşit dağılmış olsun. Yaya en yakın durağa dakikada 75 metre yürür. Altı kilometrelik araç yolculuğunda her duruş, hızlanma ve yavaşlama dahil 24 saniye ekler. Duraklar arası uzaklık 400 m için Ortalama erişim yürüyüşü ve Altı kilometrede duruş kaybı değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Duraklar arası uzaklık 400 m için iki durumu aynı birimle yaz. Erişim süresi = s / (4 × 75). Altı kilometrede duruş kaybı = (6000 / s) × 0,4 dakika.",
      "Dört yüz metrede ortalama yürüme yüz metre, süre 1,333 dakikadır. Araç on beş duruşta toplam 6 dakika kaybeder.",
      "Çizelgenin 400 m satırında hesabı denetle. Ortalama erişim yürüyüşü için 1,333 dk, Altı kilometrede duruş kaybı için 6 dk okunur."
    ],
    "result": "Ortalama erişim yürüyüşü için 1,333 dk, Altı kilometrede duruş kaybı için 6 dk okunur. Erişim bir yolcu için, duruş kaybı ise aynı sabit araç yolculuğu için hesaplanır. Birimleri ikisinde de dakikadır."
  },
  "misconceptions": [
    {
      "myth": "Her ev durağa s/2 uzaktadır.",
      "truth": "Orta noktadaki ev s/2 uzaktadır, durak yanındaki evin mesafesi sıfıra yakındır."
    },
    {
      "myth": "Duruş kaybı yalnız kapının açık kalmasıdır.",
      "truth": "Bu örnekte hız kesme ve yeniden hızlanma da 24 saniyelik kayba dahildir."
    }
  ],
  "glossary": [
    {
      "term": "Erişim süresi",
      "definition": "Yolculuğun başlangıcından bineceği durağa kadar geçen süre."
    },
    {
      "term": "Duruş kaybı",
      "definition": "Araç yolculuğuna durak nedeniyle eklenen süre."
    },
    {
      "term": "Koridor",
      "definition": "Aynı hat üzerinde sıralanmış ulaşım ve erişim noktaları."
    },
    {
      "term": "Ortalama uzaklık",
      "definition": "Bu örnekte evlerin en yakın durağa mesafelerinin ortalaması."
    },
    {
      "term": "Durak aralığı",
      "definition": "Ardışık iki durağın hat boyunca birbirinden uzaklığı."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir durağı kaldırmadan önce hangi yolcuların yürüme mesafesinin olağan dışı artacağını gerçek sokak ağı üzerinde nasıl incelersin? Bu iki süre seyahatin farklı parçalarıdır. Trafik, yolcunun varış yönü, eğim ve yürüme güçlüğü değişirse sonuçlar da değişir. Hat başındaki duruş kaybı sayılmaz."
    ],
    "topics": [
      "Erişim süresi",
      "Koridor",
      "Durak aralığı"
    ]
  },
  "quiz": [
    {
      "question": "En yakın durağa ortalama mesafe hangi varsayım altında s/4 olur?",
      "options": [
        "Evler iki durak arasında düzgün dağılır",
        "Bütün evler ortadadır",
        "Bütün yolcular hattın başından biner"
      ],
      "answer": 0,
      "explanation": "Eşit aralıklı duraklarda ortalama erişim mesafesi durak aralığının dörtte biridir. Araçtaki duruş kaybı ise sabit hat uzunluğu için durak aralığına ters orantılıdır. Erişim bir yolcu için, duruş kaybı ise aynı sabit araç yolculuğu için hesaplanır. Birimleri ikisinde de dakikadır."
    },
    {
      "question": "Durak Aralığı ve Yürüme Payı örneğinde Duraklar arası uzaklık 200 m iken “Altı kilometrede duruş kaybı” için hangi değer elde edilir?",
      "options": [
        "12 dk",
        "18 dk",
        "30 dk"
      ],
      "answer": 0,
      "explanation": "Erişim süresi = s / (4 × 75). Altı kilometrede duruş kaybı = (6000 / s) × 0,4 dakika. Ortalama erişim yürüyüşü için 0,667 dk, Altı kilometrede duruş kaybı için 12 dk okunur."
    },
    {
      "question": "Durak Aralığı ve Yürüme Payı örneğinde Duraklar arası uzaklık 600 m iken “Ortalama erişim yürüyüşü” için hangi değer elde edilir?",
      "options": [
        "2 dk",
        "3 dk",
        "5 dk"
      ],
      "answer": 0,
      "explanation": "Erişim süresi = s / (4 × 75). Altı kilometrede duruş kaybı = (6000 / s) × 0,4 dakika. Ortalama erişim yürüyüşü için 2 dk, Altı kilometrede duruş kaybı için 4 dk okunur."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Bir Şehirde Kim Nereye Ulaşır? dersindeki örneği bu çalışmada kullandığın erişim süresi kavramıyla ilişkilendir."
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Geometrinin Temelleri dersindeki örneği bu çalışmada kullandığın erişim süresi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Transportation Research Board · İşletme kavramları",
      "url": "https://www.nationalacademies.org/read/24766/chapter/4",
      "note": "Toplu taşıma süresinin duruş, hareket, bekleme ve işletme koşullarına bağlı bileşenlerini açıklar."
    },
    {
      "title": "Transportation Research Board · Yolcu açısından hizmet kalitesi",
      "url": "https://www.nationalacademies.org/read/24766/chapter/5",
      "note": "Hizmet sıklığı, erişim, güvenilirlik ve seyahat süresini yolcu açısından inceler."
    }
  ],
  "revision": "Aralık 2026"
};
