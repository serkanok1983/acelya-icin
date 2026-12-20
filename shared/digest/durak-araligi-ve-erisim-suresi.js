window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["durak-araligi-ve-erisim-suresi"] = {
  "slug": "durak-araligi-ve-erisim-suresi",
  "title": "Durak Aralığı ve Yürüme Payı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kaldırılan durak komşunun yolunu uzatırken seninkini neden etkilemeyebilir? Evi 300 metreye getir. Aradaki iki durağı kaldırıp evi 600 metreye taşı.",
  "hook": "Kaldırılan durak komşunun yolunu uzatırken seninkini neden etkilemeyebilir? Cadde üzerindeki beş durağın ikisi taşınacak. Bir arkadaşın 300 metre, diğeri 600 metre işaretinde oturuyor. İkisi de evinin önünden biniyor. Yeni düzen ikisine ne getirir?",
  "predict": "Eve en yakın durağa yürümek ortalama kaç dakika sürer?",
  "transfer": {
    "prompt": "600 metrede bir durak bulunan caddede bütün evler iki durağın tam ortasındaysa ortalama kaç metredir?",
    "answer": "Bütün yolcular 300 metre yürür, ortalama da 300 metredir. Dörtte bir kuralının gerektirdiği eşit dağılım burada yok."
  },
  "bigIdea": "Eşit aralıklı durakların arasında yolcular eşit dağılıyorsa ortalama yürüyüş durak aralığının dörtte biridir. Tek bir evin yolu duraklara göre konumuyla belirlenir.",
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
    },
    {
      "heading": "Yarım aralığı ikiye böl",
      "body": "İki durak arasında ortada duran kişi aralığın yarısını yürür. Aralığın sol yarısında evler eşit dağılırsa yürüyüş sıfırla bu en uzun uzaklık arasında eşit dağılır. Sağ yarı aynı dağılımı ters yönde tekrarlar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Araca giden yüz metre</strong>",
        "Duraklar 400 metre arayla dizili. En yakın durağa yürüyüşün ile aracın altı kilometrede duraklarda geçirdiği süreyi karşılaştır.",
        "Aralığa eşit dağılan yolcular en yakın durağa ortalama 100 metre yürür. Dakikada 75 metre yürürsen bu bir dakika yirmi saniye sürer.",
        "Araç 15 kez 24 saniye durursa toplam altı dakika bekler. Hat boyunca yolculuk yapan herkes bu süreyi paylaşır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-komsu\">Bir ev için en yakın durağı bul</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Bir ev için en yakın durağı bul",
        "id": "deney-iki-komsu",
        "predict": "Durak aralığı iki katına çıkınca herkes iki kat mı yürür?",
        "do": "Evi 300 metreye getir. Aradaki iki durağı kaldırıp evi 600 metreye taşı.",
        "observe": "İlk evin yürüyüşü 300 metreye yükselir. İkincide durak kapının önündedir.",
        "explain": "İki durak eşit uzaklıktaysa çizim sağdakini seçiyor. Yolun uzunluğu bu seçime bağlı olarak değişmez."
      },
      {
        "title": "Yakın durağın bedeli",
        "predict": "En sık durak düzeninde yolcunun hangi zaman bileşeni büyük olur?",
        "do": "“Duraklar arası uzaklık” sürgüsünde 200 m değerini seç. Ortalama erişim yürüyüşü ile Altı kilometrede duruş kaybı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Duraklar arası uzaklık 200 m değerinde Ortalama erişim yürüyüşü için 0,667 dk, Altı kilometrede duruş kaybı için 12 dk okunur.",
        "explain": "Duruş sayısı otuz olunca küçük kayıplar altı kilometre boyunca birikir.",
        "id": "deney-yakin-duragin-bedeli"
      },
      {
        "title": "Yürüyüş ile duruşları ayır",
        "predict": "Dört yüz metreye çıkınca iki bileşen nasıl farklılaşır?",
        "do": "“Duraklar arası uzaklık” sürgüsünde 400 m değerini seç. Ortalama erişim yürüyüşü ile Altı kilometrede duruş kaybı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Duraklar arası uzaklık 400 m değerinde Ortalama erişim yürüyüşü için 1,333 dk, Altı kilometrede duruş kaybı için 6 dk okunur.",
        "explain": "Erişim bir yolcu için, duruş kaybı ise aynı sabit araç yolculuğu için hesaplanır. Birimleri ikisinde de dakikadır.",
        "id": "deney-yuruyus-ile-duruslari-ayir"
      },
      {
        "title": "Seyrek durakların erişimi",
        "predict": "Altı yüz metrelik düzende erişim neden artmayı sürdürür?",
        "do": "“Duraklar arası uzaklık” sürgüsünde 600 m değerini seç. Ortalama erişim yürüyüşü ile Altı kilometrede duruş kaybı satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Duraklar arası uzaklık 600 m değerinde Ortalama erişim yürüyüşü için 2 dk, Altı kilometrede duruş kaybı için 4 dk okunur.",
        "explain": "Aralık büyüdükçe evlerin en yakın durağa ortalama uzaklığı doğrusal artar.",
        "id": "deney-seyrek-duraklarin-erisimi"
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
    "title": "İki komşunun sabahı",
    "prompt": "Duraklar 0, 300, 600, 900 ve 1.200 metrede. 300 ile 900’deki duraklar kalkarsa kim ne kadar yürür?",
    "steps": [
      "İlk evden iki yöndeki durağa da 300 metre var.",
      "Dakikada 75 metre hızla yürüyüş dört dakika sürer.",
      "600’deki evin önünde hâlâ bir durak var."
    ],
    "result": "İkinci kişi hiç yürümez. Caddeye eşit dağılan yolcular için ortalama 150 metre, yani iki dakikadır."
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
      "question": "Hangi bilgi tek bir evin yürüyüşünü hesaplamak için gereklidir?",
      "options": [
        "Evin duraklara göre konumu",
        "Sadece toplam cadde uzunluğu",
        "Araçtaki koltuk sayısı"
      ],
      "answer": 0,
      "explanation": "Aynı durak aralığında bir kişi durak önünde, diğeri iki durağın ortasında oturabilir."
    },
    {
      "question": "Altı kilometrede her 200 metrede bir 24 saniye duran bir araç toplam ne kadar bekler?",
      "options": [
        "12 dk",
        "18 dk",
        "30 dk"
      ],
      "answer": 0,
      "explanation": "30 duruşta 720 saniye, yani 12 dakika geçer."
    },
    {
      "question": "Duraklar 600 metre arayla dizilmiş. Araya eşit dağılan yolcular dakikada 75 metre yürürse en yakın durağa ortalama kaç dakikada ulaşır?",
      "options": [
        "2 dk",
        "3 dk",
        "5 dk"
      ],
      "answer": 0,
      "explanation": "Ortalama yürüyüş 600 / 4 = 150 metre. Dakikada 75 metreyle iki dakika sürer."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kaldırılan durak komşunun yolunu uzatırken seninkini neden etkilemeyebilir?",
    "intro": "Cadde üzerindeki beş durağın ikisi taşınacak. Bir arkadaşın 300 metre, diğeri 600 metre işaretinde oturuyor. İkisi de evinin önünden biniyor. Yeni düzen ikisine ne getirir?",
    "lens": "Sarı yolun ucundaki kişiyi ve en yakın duraklarını bul. Çizimdeki en uzun yürüyüş ile altta yazan ortalamayı karşılaştır.",
    "practice": "Bir evle caddeyi karşılaştır",
    "takeaway": "Eşit aralıklı durakların arasında yolcular eşit dağılıyorsa ortalama yürüyüş durak aralığının dörtte biridir. Tek bir evin yolu duraklara göre konumuyla belirlenir."
  },
  "moments": {
    "600 m": {
      "at": 500,
      "question": "Durakların ortasında duran kişi o anda ne kadar yürür?",
      "description": "Aralık 450 metre. En uzak evin yürüyüşü 225 metre, ortalama ise 112,5 metre."
    },
    "450 m": {
      "at": 500,
      "question": "En uzun yürüyüşün yarısı bu karede kaç metre?",
      "description": "Duraklar 375 metre aralıklı. En uzun yürüyüş 187,5 metre, onun yarısı 93,75 metre."
    }
  }
};
