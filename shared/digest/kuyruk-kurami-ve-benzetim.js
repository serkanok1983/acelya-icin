window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kuyruk-kurami-ve-benzetim"] = {
  "predict": "Beşinci yolcu gişe açıldıktan 5,5 dakika sonra geliyor. Seçtiğin işlem süreleriyle gişeye kaçıncı dakikada geçebilir ve sırada ne kadar bekler?",
  "transfer": {
    "prompt": "Bir servis altı kişiyi tam 12. dakikada götürüyor. Hepsi 0. dakikada gelirse ve ikişer kişi 0, 4 ve 8. dakikalarda gelirse ortalama bekleme nasıl değişir?",
    "answer": "Birlikte geldiklerinde herkes 12 dakika bekler. İkinci düzende iki kişi 12, iki kişi 8, iki kişi 4 dakika bekler. Toplam 48 kişi-dakika, ortalama 8 dakikadır. Aracın kalkış saati değişmedi."
  },
  "slug": "kuyruk-kurami-ve-benzetim",
  "title": "Kuyruk Hangi Hızda Büyür?",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 24,
  "tagline": "Aynı altı yolcuyu gişeye tek tek ve gruplar hâlinde getir. Son yolcu aynı dakikada ayrılırken bekleme sürelerinin nasıl değiştiğini izle.",
  "hook": "Son yolcu aynı saatte çıkarsa toplam bekleme süresi de aynı mı olur? Altı arkadaşın konsere gidecek. Gişede her bilet iki dakikada kesiliyor. İster hep birlikte gelsinler ister ikişer dakika arayla, son yolcu biletini on ikinci dakikada alıyor. Gişe iki durumda da on iki dakika çalışıyor. Peki arkadaşların sırada toplam kaç dakika geçiriyor?",
  "bigIdea": "Tek gişede sıranın sana ne zaman geleceğini bulmak için iki anı karşılaştır. Sen ne zaman geldin? Önceki yolcunun işi ne zaman bitti? <strong>İşlemin bu iki andan daha geç olanında başlar.</strong> Gişe boşsa beklemezsin. Doluysa önünde kaç kişi olduğunu bilmek yetmez. İşlerinin ne kadar süreceğini de bilmen gerekir.",
  "story": [
    "Konser salonunda iki görevli akşamın kaydını tutuyor. Biri son biletin kesildiği saati yazıyor. Öbürü kapıya her gelenin ne kadar beklediğini soruyor. Ertesi gün iki raporu yan yana koyduğunda ilk görevliye göre iki akşam birbirinin aynısı. İkincisine göre birinde on kat fazla beklenmiş. İkisinin de saati doğru çalışıyor olabilir.",
    "Çözüm, geçen zamanı kimin açısından topladığında saklı. Üç yolcu aynı anda iki dakika beklerse duvardaki saat iki dakika ilerler. Üçünün ayrı ayrı kaybettiği süre ise altı kişi-dakikadır. İstersen her yolcunun bekleme şeridini topla, istersen her dakika sırada kaç kişi olduğunu say. Aynı toplamı iki yönden okursun.",
    "Bu iki okuma biçimi bir benzetimi denetlemek için de işe yarar. Kapı kapanırken hâlâ bekleyen biri varsa onun o ana kadarki beklemesi sıranın alanına girmiştir. Sadece ayrılanları yazan bir defterde ise bu kişinin satırı eksiktir. İki hesabı karşılaştırmadan önce başlangıç ve bitiş anlarını eşleştir."
  ],
  "core": [
    {
      "heading": "Önünde kaç dakikalık iş var?",
      "body": "İlk yolcu 0. dakikada gelip 3. dakikada ayrılıyorsa 1. dakikada gelen ikinci yolcu 2 dakika bekler. Kendi işlemi de 2 dakika sürdüğünde 5. dakikada çıkar. Böylece üçüncü yolcu için gişenin en erken ne zaman boşalacağını bilirsin.",
      "more": "Üçüncü yolcu kimi bekler?",
      "further": [
        "Üçüncü yolcu 2. dakikada gelmişse 3 dakika bekler. Önünde iki kişi vardır ama ilk yolcunun bitirdiği iki dakikayı tekrar saymazsın.",
        "Bu hesapta tek gişe var. Yolcular geliş sırasıyla hizmet alıyor, kimse ayrılmıyor ve işlem yarıda kesilmiyor. Öncelik kuralları değişirse sıradaki kişiyi ayrıca seçmek gerekir."
      ],
      "advancedFormula": false
    },
    {
      "heading": "Bekleme ile içeride kalış",
      "body": "Yolcu açısından iki süre var. Gelip sıraya girdiği andan gişeye geçene kadar bekler. Ardından kendi işlemi başlar. Sistemde kalış bu iki sürenin toplamıdır. Altı yolcunun ortalama beklemesini bulurken beklemeyenleri de say.",
      "more": "Kuyruktaki kişi sayısını hesapla",
      "further": [
        "Örneğin sırada 0, 2 ve 4 dakika bekleyen üç kişi için ortalama 2 dakikadır. Yalnız bekleyenleri sayıp 3 dakika bulursan farklı bir soruyu yanıtlamış olursun.",
        "Uzun süre kararlı çalışan bir sistemde ortalama kuyruk uzunluğu, gerçekleşen giriş hızı ile ortalama beklemenin çarpımıdır. Little yasasında aynı sınırları kullan. Gişedekini de sayıyorsan bekleme yerine toplam kalış süresini al."
      ],
      "formula": "L<sub>q</sub> = λ W<sub>q</sub>",
      "formulaNote": "Saatteki giriş sayısını kullanıyorsan beklemeyi de saat cinsinden yaz.",
      "advancedFormula": true
    },
    {
      "heading": "Gelişler rastgele olduğunda",
      "body": "Aşağıdaki benzetimde saatte ortalama 12 kişi geliyor. Gişe sürekli dolu kalsa saatte ortalama 18 kişiye hizmet verebilir. Bu fark boş zaman bırakır. Yine de arka arkaya birkaç kişi geldiğinde kuyruk oluşabilir.",
      "more": "Modelin koşulları ve bekleme hesabı",
      "further": [
        "Geliş hızına λ, hizmet hızına μ denir. Bu örnekte yük 12/18, yani üçte iki. Yük 1’e yaklaşınca biriken işi eritmek için kalan zaman azalır.",
        "M/M/1 modelinde geliş aralıkları ve hizmet süreleri bağımsız, kendi içlerinde aynı üstel dağılımdan gelir. Tek gişe için uzun dönem ortalaması λ < μ iken vardır. Tam kapasitede işleyen düzenli altı yolcu örneğiyle bu rastgele modeli ayır."
      ],
      "formula": "W = 1 / (μ − λ) &nbsp; &nbsp; W<sub>q</sub> = W − 1 / μ",
      "formulaNote": "W toplam kalış, Wq kuyrukta bekleme süresinin ortalamasıdır. İki eşitlik de durağan M/M/1 modeli içindir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#yazici-kuyrugu-atolyesi'>Kütüphanedeki iki yazıcıyı karşılaştır.</a> Önce hangi şubede baskının daha erken başlayacağını kaydet. Gişe örneğinde yolcu yerine baskı işi geçtiğinde hangi sürenin değişmediğini düşün.",
    "experiments": [
      {
        "title": "Bekleme nerede biter?",
        "id": "deney-baslangictaki-kuram",
        "predict": "Saatte 12 geliş ve 18 hizmet varken toplam kalışın ne kadarı sırada geçer?",
        "do": "Tek sunucunun bekleme hattında başlangıç değerlerine dön. Kuramsal kalıştan kuramsal beklemeyi çıkar.",
        "observe": "Kalış 10, bekleme yaklaşık 6,67 dakika. Geriye 3,33 dakika kalıyor.",
        "explain": "Gişe doluyken saatte ortalama 18 işlem yapar. Bir işlem ortalama 60/18 dakika sürer."
      },
      {
        "title": "Aynı hız, başka bir gün",
        "id": "deney-tohumu-degistir",
        "predict": "Yalnızca rastgele sayı tohumunu değiştirirsen hangi çizgi hareket eder?",
        "do": "Geliş ve hizmet hızlarına dokunmadan tohumu önce 7, sonra 8 yap. Son satırdaki ölçümleri karşılaştır.",
        "observe": "Noktalar başka bir iz çiziyor. Kuramsal bekleme çizgisi yerinde kalıyor.",
        "explain": "Tohum gerçekleşen geliş ve hizmet sürelerini değiştirir. Modelin ortalamalarını belirleyen iki hız ise sabit."
      },
      {
        "title": "Boş zamanı tüket",
        "id": "deney-kapasite-siniri",
        "predict": "Geliş hızı hizmet hızına eşit olduğunda grafikte sonlu bir ortalama görebilir misin?",
        "do": "Hizmet hızını 18’de tut. Gelişi önce 17’ye, sonra 18’e getir. Ölçülen ve kuramsal beklemeyi ayrı oku.",
        "observe": "17’de toplam kalışın kuramsal ortalaması bir saattir. 18’de benzetim yine bir sayı verir ama kuram çizgisi kaybolur.",
        "explain": "Benzetimin son gelişten sonra durması uzun dönemde de aynı ortalamanın korunacağını göstermez. Bu rastgele modelde yük 1 olduğunda durağan dağılım yoktur."
      }
    ]
  },
  "wow": [
    {
      "title": "Altı kez sıfır",
      "body": "Gişe on iki dakika boyunca hiç boş kalmadan çalışabilir ve altı yolcudan hiçbiri sırada beklemeyebilir. Düzenli gelişler bunu mümkün kılar."
    },
    {
      "title": "Sıranın alanı",
      "body": "Yatay eksene zamanı, düşey eksene bekleyen sayısını koy. Basamakların altındaki alan, yolcuların bekleme süreleri toplamını verir."
    },
    {
      "title": "Son bir kişilik fark",
      "body": "Saatte 18 işlem yapan rastgele gişede geliş hızını 16’dan 17’ye çıkar. Toplam kalışın kuramsal ortalaması yarım saatten bir saate yükselir."
    }
  ],
  "worked": {
    "title": "Bir kişi bekliyor, gişede de biri var",
    "prompt": "Gişe 7. dakikada dördüncü yolcunun işlemine başlıyor. Bu işlem 3 dakika sürecek. Beşinci yolcu gişe açıldıktan 5,5 dakika sonra gelmişti. Kendi işlemi 2 dakika sürerse toplam kaç dakika içeride kalır?",
    "steps": [
      "Önce gişenin ne zaman boşalacağını bul. Dördüncü yolcu 7 + 3 = 10. dakikada çıkar.",
      "Beşinci yolcu o sırada zaten orada. Beklemesi 10 − 5,5 = 4,5 dakika.",
      "Kendi işlemini ekle. Çıkış saati 10 + 2 = 12. dakika. Gelişten çıkışa 12 − 5,5 = 6,5 dakika geçer."
    ],
    "result": "Beşinci yolcu 4,5 dakika bekler, içeride 6,5 dakika kalır. Bir sonraki yolcu 13. dakikada geldiği için onun beklemesi sıfırdır."
  },
  "misconceptions": [
    {
      "myth": "Gişe sürekli çalışıyorsa mutlaka kuyruk vardır.",
      "truth": "Önceki yolcu çıkar çıkmaz yenisi gelirse gişe çalışır, kimse sıra beklemez."
    },
    {
      "myth": "Bir yolcunun işi kısalınca kendi beklemesi azalır.",
      "truth": "Kendi beklemesi işlem başlamadan önce biter. Kısalan işlem arkasındakilerin işine yarayabilir."
    },
    {
      "myth": "Ölçülen ortalama varsa durağan ortalama da vardır.",
      "truth": "Sonlu bir koşuda her bekleme süresini ölçebilirsin. Uzun dönem dengesi ayrıca sınanır."
    }
  ],
  "glossary": [
    {
      "term": "Geliş hızı",
      "definition": "Birim zamanda sisteme giren işlerin ortalama sayısı."
    },
    {
      "term": "Hizmet hızı",
      "definition": "Sunucu sürekli meşgulse birim zamanda işleyebildiği ortalama iş sayısı."
    },
    {
      "term": "Sunucu yükü",
      "definition": "Geliş hızının hizmet hızına oranı."
    },
    {
      "term": "Durağan dağılım",
      "definition": "Model zamanla ilerlerken değişmeyen durum olasılıkları."
    },
    {
      "term": "Ayrık olay benzetimi",
      "definition": "Sistemi sürekli zaman adımlarıyla değil, olay anlarında güncelleme yöntemi."
    }
  ],
  "bridge": {
    "body": [
      "Ayrık olay benzetiminde saat yalnızca bir olay olduğunda ilerler. Geliş, işlem başlangıcı ve çıkış kayıtlarını tutarak hem her yolcunun beklemesini hem de zaman boyunca ortalama kuyruk uzunluğunu hesaplayabilirsin.",
      "Kuyruk ağlarında bir istasyonun çıkışları ötekinin gelişlerini oluşturur. Birinci gişede birikenleri hızla göndermek, ikinci gişenin önünde yeni bir yığılma yaratabilir."
    ],
    "topics": [
      "Doğum–ölüm süreçleri",
      "Kuyruk ağları",
      "Benzetim çıktısı analizi"
    ]
  },
  "quiz": [
    {
      "question": "Önceki işlem 8. dakikada bitiyor. 6. dakikada gelen ve 3 dakikalık işi olan yolcu kaç dakika bekler?",
      "options": [
        "2 dakika",
        "3 dakika",
        "5 dakika"
      ],
      "answer": 0,
      "explanation": "Önceki iş bitene dek iki dakika bekler. Üç dakikalık işlem kendi hizmet süresidir."
    },
    {
      "question": "Ortalama bekleme 10 dakika, saatte 12 geliş var. Kararlı durumda ortalama kaç kişi sıradadır?",
      "options": [
        "120 kişi",
        "2 kişi",
        "12 kişi"
      ],
      "answer": 1,
      "explanation": "On dakika saatin altıda biri. Little yasasına göre 12 × 1/6 = 2 kişi bekler."
    },
    {
      "question": "Rastgele gişede hem geliş hem hizmet hızı saatte 18. Hangisini söyleyebilirsin?",
      "options": [
        "Herkes hemen girer.",
        "Her yolcu bir saat bekler.",
        "Durağan ortalama bekleme yoktur."
      ],
      "answer": 2,
      "explanation": "Bu M/M/1 örneğinde yük 1’dir. Birikimleri eritecek ortalama kapasite fazlası kalmaz."
    }
  ],
  "next": [
    {
      "href": "yoneylem-arastirmasi.html",
      "title": "Yöneylem Araştırması: Doğrusal Programlama, Simpleks ve Kritik Yol",
      "why": "Bekleme süresini azaltırken hangi kaynak kısıtının devreye girdiğini incele."
    },
    {
      "href": "kalite-kontrol-ve-istatistiksel-surec-kontrolu.html",
      "title": "Kalite Kontrol ve İstatistiksel Süreç Kontrolü",
      "why": "Rastgele dalgalanmayı kalıcı bir değişimden ayırmak için ölçüm sırasını koru."
    }
  ],
  "sources": [
    {
      "title": "Bertsekas ve Gallager · Data Networks §3.3",
      "url": "https://web.mit.edu/dimitrib/www/Queueing_Data_Nets.pdf",
      "note": "Durağan M/M/1 çözümü."
    },
    {
      "title": "MIT OpenCourseWare · Queueing lecture",
      "url": "https://ocw.mit.edu/courses/1-203j-logistical-and-transportation-planning-methods-fall-2006/resources/lec5/",
      "note": "Olay türleri, Little yasası ve model varsayımları."
    },
    {
      "title": "MIT OpenCourseWare · M/M/1 Queue",
      "url": "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/927056a1af54772a587fd84ad4951e71_MIT2_854F16_Mm1Queue.pdf",
      "note": "Ortalama bekleme ile sistemde kalış arasındaki farkın türetilişi."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Son yolcu aynı saatte çıkarsa toplam bekleme süresi de aynı mı olur?",
    "intro": "Altı arkadaşın konsere gidecek. Gişede her bilet iki dakikada kesiliyor. İster hep birlikte gelsinler ister ikişer dakika arayla, son yolcu biletini on ikinci dakikada alıyor. Gişe iki durumda da on iki dakika çalışıyor. Peki arkadaşların sırada toplam kaç dakika geçiriyor?",
    "lens": "Şimdi geliş saatleri belli olan başka bir gruba bak. Sarı halkalı beşinci yolcu geldiğinde önünde hangi işler kalmış? Sarı çizginin bittiği anı bul.",
    "practice": "Aynı sayıda yolcuyu farklı saatlerde getir",
    "takeaway": "Bekleme, geldiğin anda önünde kalan iş kadar sürer. Gişenin kapanış saati bu süreyi tek başına vermez. Bir kuyruğu anlatırken geliş düzenini, işlem süresini ve saati hangi iki olay arasında tuttuğunu belirt."
  },
  "moments": {
    "Kayıtlı işlem süreleri": {
      "at": 500,
      "question": "Saat 7,5 dakikayı gösteriyor. Sırada yalnız beşinci yolcu varken neden hemen başlayamıyor?",
      "description": "İlk üç yolcu ayrıldı. Dördüncünün gişede 2,5 dakikalık işi var. Beşinci yolcu şimdiye kadar 2 dakika bekledi."
    },
    "Her işlem bir zaman birimi": {
      "at": 400,
      "question": "Altıncı dakika dolduğunda beşinci yolcu hangi süreyi tamamladı, hangi süreye yeni başladı?",
      "description": "Gelişi 5,5, işlem başlangıcı 6. Yarım dakikalık bekleme bitti. Kendi işlemi bir dakika sürecek."
    }
  }
};
