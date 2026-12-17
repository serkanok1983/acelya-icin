window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kalite-kontrol-ve-istatistiksel-surec-kontrolu"] = {
  "slug": "kalite-kontrol-ve-istatistiksel-surec-kontrolu",
  "predict": "İlk beş pul hedefin iki yanına dağılıyor. Seçtiğin üretim dizisinde son beş pulun kaçı hedefin üstünde, kaçı şartnamenin dışında kalacak?",
  "transfer": {
    "prompt": "Bir içecek dolum makinesinde son dört şişe hedefin üstünde, hepsi de müşterinin kabul aralığında. Yönetici makinenin kesinlikle bozulduğunu söylüyor. Hangi bilgileri istersin?",
    "answer": "Önce geçmiş ölçümlerden gelen merkez çizgisini, kontrol limitlerini ve izleme kuralını isterim. Şişelerin uygun olması sürecin değişmediğini göstermez. Dört ölçüm de tek başına arızanın nedenini açıklamaz. Ölçüm aletini ve ayar kayıtlarını incelerim."
  },
  "title": "Süreç Sinyali ve Ürün Şartnamesi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 24,
  "tagline": "Bir oyun pulunun çapını ölç. Aynı ölçümün müşteri açısından uygunken üretim ekibi için neden uyarı verebildiğini iki ayrı sınırla incele.",
  "hook": "Kutudaki bütün pullar uygunsa tezgâh yolunda mı? Oyun pullarını üreten atölye, her pulun çapını ölçüp üretim sırasıyla yazıyor. Paketleme görevlisi hiçbirini ayırmıyor. Tezgâhın başındaki usta ise son birkaç ölçümü görünce durup ayarı incelemek istiyor. İkisi de aynı sayılara bakıyor.",
  "bigIdea": "<strong>Şartname</strong> siparişten gelir. <strong>Kontrol limitleri</strong> ise geçmiş ölçümlerden hesaplanır. Hedef, kabul sınırı ve kontrol limiti aynı çizgi olmak zorunda değildir. Bu yüzden bir pulun uygunluğu ile tezgâhın durumunu ayrı ayrı inceleriz.",
  "story": [
    "Usta dün üretilen pulları ölçüm sırasıyla bir şeride yapıştırmış. İlk beşinin kimi küçük, kimi büyük. Sonrakilerin hepsi biraz büyük. Kutudaki her pul oyunda kullanılabiliyor. Yine de bu sıranın ne zaman başladığını bulmak istiyor. Ölçüm aleti o sırada mı değişti? Yeni malzemeye mi geçildi?",
    "Şimdi pulları küçükten büyüğe diz. En küçük ve en büyük ölçü aynı kalır. Şartname dışına çıkanların sayısı da aynıdır. Ama son beş pulun art arda büyük çıkması artık şaşırtıcı gelmez. Boy sırasına dizerek tam da incelemek istediğin bilgiyi, üretim sırasını kaybettin.",
    "İnceleme defterine önce gözlemi yaz. Son beş ölçüm hedefin üstünde. Ardından o sırada ne değiştiğini gösteren bağımsız bir kayıt ara. Bir ayar değişikliği saptarsan ondan önceki ve sonraki ölçümleri karşılaştır. Ölçümlerin kendi başına hangi parçanın aşındığını söylediğini varsayma."
  ],
  "core": [
    {
      "heading": "Hedefi aşmak ne demek?",
      "body": "Hedef 10 mm olsun. Bir mikrometre milimetrenin binde biridir. 10,007 mm ölçtüğünde hedeften sapma +7 µm olur. Sipariş ±8 µm sapmaya izin veriyorsa bu pulun çapı istenen aralıktadır.",
      "more": "Sınırdaki pulu da say",
      "further": "Alt sınır 9,992 mm, üst sınır 10,008 mm. Bu derste uç noktalar kabul aralığına dâhil. Tam 10,008 mm çıkan pulu ayırmazsın.",
      "advancedFormula": false
    },
    {
      "heading": "Merkez çizgisini nereden alırız?",
      "body": "Ayarın değişmediğini düşündüğümüz bir dönemin ölçümlerini sırayla yazarız. Ortalamaları merkez çizgisini verir. Ardışık iki ölçüm arasındaki farkın büyüklüğü ise kısa aralıkta ne kadar oynama gördüğümüzü anlatır.",
      "more": "Ardışık iki ölçümle hesapla",
      "further": "Ölçüler 10,02 ve 9,99 mm ise hareketli aralık 0,03 mm’dir. İki ölçümlük hareketli aralıkların ortalamasını normal ve bağımsız ölçümler varsayımıyla standart sapmaya çevirebiliriz. Küçük bir başlangıç serisinden gelen limitler de belirsizlik taşır.",
      "formula": "Tahmini σ = ortalama hareketli aralık / 1,128",
      "formulaNote": "Bireysel ölçüm grafiğinde merkez çizgisinin iki yanına üçer tahmini standart sapma eklenir.",
      "advancedFormula": true
    },
    {
      "heading": "Tek nokta ve bir dizi",
      "body": "İlk çizimde yalnızca müşterinin sınırları var. Hedefin aynı yanında beş nokta görmek bir araştırma sorusu doğurabilir. Kontrol sinyali saymak için hangi kurala uyacağını ve sürecin merkezini önceden belirlemen gerekir.",
      "more": "Beş artı işareti ne kadar şaşırtıcı?",
      "further": "İşaretler bağımsız ve artı ile eksi eşit olasılıklıysa önceden belirlenmiş beş ölçümün hepsinin pozitif olma olasılığı 1/32’dir. Uzun bir kaydın herhangi bir yerinde böyle bir dizi bulmak için daha çok fırsat vardır.",
      "advancedFormula": false
    },
    {
      "heading": "Sürecin payı ne kadar?",
      "body": "Kararlı bir tezgâh sürekli olarak istenenden biraz büyük pul üretebilir. Yayılımın dar olması tek başına yeterli olmaz. Ortalamanın en yakın şartname sınırına uzaklığını da hesaba katmak gerekir.",
      "more": "Cp ile Cpk neyi karşılaştırır?",
      "further": "Cp kabul aralığı genişliğini sürecin altı standart sapmasına böler. Cpk ise ortalamanın yakın sınıra uzaklığını üç standart sapmaya böler. Süreç ortalandığında ikisi eşittir. Kararlılığı ve dağılımı incelemeden bu sayılardan güvenilir bir hata oranı çıkaramazsın.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "<a href='#iki-siparis-atolyesi'>Sekiz pulu iki sipariş için değerlendir.</a> Önce tahminini yaz. Yukarıdaki tek pul örneğinden farklı olarak bu kez ölçüler milimetre cinsinden ve sınırlar ilk on iki ölçümden hesaplanıyor.",
    "experiments": [
      {
        "title": "Ürün uygun, grafik uyarıyor",
        "id": "deney-urun-uygun-grafik-uyariyor",
        "predict": "Son sekiz pulun hepsi kabul edilirken kaçı sinyal verebilir?",
        "do": "Ölçüm dizisinde başlangıç değerlerine dön. Kayma 0,55 mm, izin verilen sapma 0,80 mm iken son sekiz satırı incele.",
        "observe": "Sekiz puldan altısı sinyal veriyor. Şartname dışına çıkan pul sayısı sıfır.",
        "explain": "Üst kontrol limiti yaklaşık 10,465 mm. Müşterinin üst sınırı ise 10,80 mm. Bu ikisinin arasına düşen pulu işaretle."
      },
      {
        "title": "Şartnameyi daralt",
        "id": "deney-sartnameyi-daralt",
        "predict": "Yalnızca siparişi değiştirirsen sinyal sayısı artar mı?",
        "do": "Kaymayı 0,55 mm’de bırakıp şartname yarı genişliğini 0,15 mm’ye indir.",
        "observe": "Sinyal sayısı altıda kaldı. Bu kez sekiz pulun tamamı siparişin dışında.",
        "explain": "Yeni üst sınır 10,15 mm. Son sekiz pulun en küçüğü bile 10,42 mm. Önceki ölçümler değişmediği için kontrol limitleri yerinde."
      },
      {
        "title": "Ters yönde kayma",
        "id": "deney-iki-yonlu-degisim",
        "predict": "Aynı genişlikteki şartnamede aşağı yönlü kayma hangi sınırı zorlar?",
        "do": "Başlangıç değerlerine dön. İkinci serideki kaymayı −0,80 mm yap. Alt sınırları ve son sekiz satırı oku.",
        "observe": "Sekiz ölçümün tümü alt kontrol limitinin altında. Dördü 9,20 mm’den de küçük.",
        "explain": "Alt kontrol limiti yaklaşık 9,56 mm. Siparişte ise 9,20 mm’ye kadar izin var. Bu iki sayının yerini değiştirmek kararı da değiştirir."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı sayılar, başka sıra",
      "body": "Ölçüleri sıralamak ortalamayı değiştirmez. Birbirini izleyen ölçülerin farklarını ve onlara dayanan kontrol limitlerini değiştirebilir."
    },
    {
      "title": "Bir milimetrenin binde biri",
      "body": "Hedeften yalnızca 0,001 mm fazla çıkan bir pulda sapma artı bir mikrometredir. Çizimdeki büyütme bu farkı gözle okunur kılar."
    },
    {
      "title": "Sınırları kim değiştirdi?",
      "body": "Yeni sipariş aynı pulun kabul kararını değiştirebilir. Üretimden tek bir yeni ölçüm almadan da bu değişikliği açıklayabilirsin."
    }
  ],
  "worked": {
    "title": "Bir pul, iki sipariş",
    "prompt": "Önceki ölçümlerden kontrol limitlerini ±6 µm buldun. Bir pulun sapması +5 µm. İlk müşteri ±8, ikincisi ±4 µm kabul ediyor. İki sipariş için ne yazarsın?",
    "steps": [
      "Önce kontrol grafiğini oku. +5, −6 ile +6 arasında. Bu nokta tek başına limit dışı sinyali vermiyor.",
      "İlk müşteri için üst sınır +8. Pulun ölçüsü bu sınırın 3 µm altında.",
      "İkinci müşteri için üst sınır +4. Aynı pul 1 µm büyük geliyor."
    ],
    "result": "Pulu ilk siparişe ayırabilirsin. İkinci siparişe uymaz. Müşteri değiştiğinde tezgâhın geçmiş ölçümleri aynı kaldığından kontrol kararı da aynı kalır."
  },
  "misconceptions": [
    {
      "myth": "Hedefin üstündeki her pul ayrılır.",
      "truth": "Ölçüyü müşterinin izin verdiği alt ve üst sınırlarla karşılaştır."
    },
    {
      "myth": "Kontrol sinyali arızanın nedenini verir.",
      "truth": "Sinyal incelemek için bir gerekçedir. Ölçüm hatası, malzeme ve ayar kayıtları ayrıca araştırılır."
    },
    {
      "myth": "Dar bir yayılım her siparişe yeter.",
      "truth": "Merkez bir sınıra fazla yakınsa dar bir dağılımda da uygun olmayan ölçüler çıkabilir."
    }
  ],
  "glossary": [
    {
      "term": "Şartname",
      "definition": "Üründen beklenen ölçü ve kabul sınırları."
    },
    {
      "term": "Kontrol limiti",
      "definition": "Süreç verisinden hesaplanan grafik karar sınırı."
    },
    {
      "term": "Hareketli aralık",
      "definition": "İki ardışık ölçüm arasındaki mutlak fark."
    },
    {
      "term": "Özel neden",
      "definition": "Süreçteki beklenen değişkenlik dışındaki yerel veya dönemsel etken."
    },
    {
      "term": "Cpk",
      "definition": "Ortalamanın en yakın şartname sınırına uzaklığını yayılımla karşılaştıran indeks."
    }
  ],
  "bridge": {
    "body": [
      "Bireysel ölçüm grafiğinde başlangıç döneminin seçimi önemlidir. Ölçümler birbirine bağımlıysa hareketli aralıktan hesapladığın yayılım gerçek dalgalanmayı olduğundan küçük gösterebilir.",
      "Kontrol grafiği tasarımında değişimi çabuk yakalamak ile gereksiz uyarıları sınırlamak birlikte düşünülür. Üretim planlama dersinde farklı kurallar için ilk sinyale kadar geçen alt grup sayılarını karşılaştır."
    ],
    "topics": [
      "Ölçüm sistemi analizi",
      "Kontrol grafikleri",
      "Süreç yeterliliği"
    ]
  },
  "quiz": [
    {
      "question": "Sapma +7 µm, kontrol limitleri ±6 µm, şartname ±8 µm. Kararın ne?",
      "options": [
        "Uygun ve sinyal yok.",
        "Uygun ve sinyal var.",
        "Uygun değil ve sinyal var."
      ],
      "answer": 1,
      "explanation": "Yedi, kontrol limitini aşıyor ama müşterinin izin verdiği sekiz mikrometreyi aşmıyor."
    },
    {
      "question": "Hangi değişiklik hareketli aralıkların ortalamasını değiştirebilir?",
      "options": [
        "Ölçümleri yeniden sıralamak",
        "Müşterinin adını değiştirmek",
        "Şartnameyi genişletmek"
      ],
      "answer": 0,
      "explanation": "Hareketli aralık komşu ölçümlerden hesaplandığı için sıra belirleyicidir."
    },
    {
      "question": "Şartnameyi daralttın. Hangi veri aynı kalır?",
      "options": [
        "Kabul aralığının genişliği",
        "Şartnamenin üst sınırı",
        "Eski veriden hesaplanmış kontrol limitleri"
      ],
      "answer": 2,
      "explanation": "Aynı başlangıç dizisini ve aynı hesabı kullanıyorsan kontrol limitleri değişmez."
    }
  ],
  "next": [
    {
      "href": "uretim-planlama-ve-endustri-muhendisligi.html",
      "title": "Üretim Planlama: Stok, Kalite ve Akış",
      "why": "Ölçümleri tek tek izlemekle alt grup ortalamalarını izlemeyi karşılaştır."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Bir ölçüm dizisinden verdiğin kararın belirsizliğini incele."
    }
  ],
  "sources": [
    {
      "title": "NIST/SEMATECH · Individuals Control Charts",
      "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc322.htm",
      "note": "Bireysel ölçüm grafiği ve hareketli aralık."
    },
    {
      "title": "NIST/SEMATECH · Assessing Process Capability",
      "url": "https://www.itl.nist.gov/div898/handbook/ppc/section4/ppc46.htm",
      "note": "Şartname ve Cpk karşılaştırması."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kutudaki bütün pullar uygunsa tezgâh yolunda mı?",
    "intro": "Oyun pullarını üreten atölye, her pulun çapını ölçüp üretim sırasıyla yazıyor. Paketleme görevlisi hiçbirini ayırmıyor. Tezgâhın başındaki usta ise son birkaç ölçümü görünce durup ayarı incelemek istiyor. İkisi de aynı sayılara bakıyor.",
    "lens": "Sarı çizgi hedef çapı, kesikli çizgiler müşterinin kabul sınırlarını gösteriyor. Son beş pul ölçülürken iki sayı tut. Kaçı hedefin üstünde? Kaçı üst sınırın dışında?",
    "practice": "Tek bir pul için iki ayrı karar ver",
    "takeaway": "Şartname bir parçanın istenen ölçüye uyup uymadığını söyler. Kontrol grafiği üretimin önceki davranışından sapmaları araştırmana yardım eder. Uyarı aldığında önce hangi ölçümün hangi sınırı geçtiğini göster, sonra nedeni araştır."
  },
  "moments": {
    "Hedefin üzerinde kümelenme": {
      "at": 889,
      "question": "Son beş puldan dördü ölçüldü. Dördünün ortak yönü ne? En büyük sapmayla üst sınır arasında ne kadar pay kaldı?",
      "description": "Sapmalar +4, +6, +7 ve +5 µm. Dördü de hedefin üzerinde. En büyük sapma kabul sınırının 1 µm altında."
    },
    "Hedef çevresinde değişim": {
      "at": 889,
      "question": "Altıncı puldan dokuzuncuya kadar kaç kez hedefin öteki yanına geçildi?",
      "description": "Sapmalar −2, +3, −1 ve +2 µm. Bu dört ölçüm arasında üç yön değişimi var. İki nokta hedefin üzerinde."
    }
  }
};
