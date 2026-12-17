window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["uretim-planlama-ve-endustri-muhendisligi"] = {
  "predict": "32 birim tüketilene kadar seçtiğin planda kamyon kaç kez gelecek? Rafın bir çevrim boyunca ortalama doluluğu kaç birim olacak?",
  "transfer": {
    "prompt": "Ayda 32 birim kullanan depoda kamyon artık sefer başına 4 lira alıyor. Elde tutma ayda birim başına 2 lira. Sekizer mi, on altışar mı getirtirdin?",
    "answer": "Sekizer getirirsem 16 lira sefer, 8 lira raf gideri öderim. On altışar getirirsem kalemler yer değiştirir. İki plan da 24 liraya gelir. Depo en çok 10 birim alıyorsa eşit maliyetli planlardan yalnızca sekizer birimlik olan uygulanabilir."
  },
  "slug": "uretim-planlama-ve-endustri-muhendisligi",
  "title": "Üretim Planlama: Düz Eğriler, Dik Eğriler",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir depoda teslimat sayısını azaltmanın raf giderini nasıl değiştirdiğini gör. Sonra aynı atölyede üretimi yavaşlatan istasyonu ve değişimi haber veren ölçümleri bul.",
  "hook": "Bir kerede daha çok malzeme almak ne zaman pahalıya gelir? Bir ayda 32 birim malzeme kullanıyorsun. Kamyon ayda iki kez gelirse her seferinde 16 birim bırakıyor. Dört kez gelirse 8 birim. İkinci planda yol masrafı artıyor. Peki depoda ne kadar yer açılıyor ve o yer ay boyunca ne kadar süre boş kalıyor?",
  "bigIdea": "Bir siparişin iki ayrı gideri var. <strong>Sefer gideri</strong> kamyonun kaç kez geldiğine bağlı. <strong>Elde tutma gideri</strong> ise hem rafa koyduğun miktara hem de malzemenin beklediği süreye bağlı. Toplam gideri azaltmak için ikisini aynı zaman aralığında karşılaştır.",
  "story": [
    "Depoya iki fotoğraf geliyor. İkisinde de dört kutu var. İlk fotoğrafta raftaki kutular sabah gelen on altı kutudan geriye kalanlar. Ötekinde sekizer kutu getiren kamyonun ikinci seferinden kalanları görüyorsun. Tek bir fotoğraf o gün hangi planın uygulandığını söylemiyor.",
    "Bu kez her teslimatı ve rafın boşaldığı anı bir kâğıda işaretle. Rafın doluluğunu gösteren çizgi alçaldıkça altında bir üçgen oluşur. Üçgenin yüksekliği gelen miktar, tabanı partinin tüketilme süresidir. Üçgenlerin alanlarını topladığında malzemenin depoda geçirdiği süre de hesaba girer.",
    "Aynı işletmenin montaj bölümünde bir başka birikim görebilirsin. Kesim makinesi hızlandı diye montajcı daha hızlı çalışmaz. Şimdi raflarda bekleyen malzemenin yerini montaj sırasındaki yarı bitmiş işler alır. Sevk edilen ürünle içerideki iş sayısını ayrı kaydetmek bu farkı görünür kılar."
  ],
  "core": [
    {
      "heading": "Kamyon kaç kez gelir?",
      "body": "32 birimi 8’er birimlik partilere bölersen dört teslimat gerekir. Her sefer 2 lira ise ayda 8 lira ödersin. Parti 16 birime çıktığında sefer sayısı ve yol gideri yarıya iner. Bu hesapta malzemenin birim alış fiyatı sabittir.",
      "more": "Sipariş miktarı formülü nereden gelir?",
      "further": "Yıllık talebe D, her siparişin sabit bedeline S, bir birimin yıllık elde tutma giderine H diyelim. Parti Q ise yıl boyunca ortalama D/Q sipariş verilir. Tüketim sabit, yenileme anlık ve güvenlik stoku sıfırsa ortalama stok Q/2 olur. Bu iki giderin toplamını en aza indiren miktar ekonomik sipariş miktarıdır.",
      "formula": "TC(Q) = D·S/Q + H·Q/2<br>Q* = √(2DS/H)<br>TC(Q*) = √(2DSH)",
      "formulaNote": "D adet/yıl, S ₺, H ₺/adet·yıl ise Q* adet, TC ₺/yıl çıkar. Talebin sabit hızla aktığı, partinin tek seferde geldiği, indirim ve stoksuzluk olmadığı varsayılır. Malın kendi bedeli TC'de yoktur: indirim olmadıkça Q'ya bağlı değildir ve türevde düşer.",
      "advancedFormula": true
    },
    {
      "heading": "Rafın yarısı neden ortalamadır?",
      "body": "Bir partiyi sabit hızla tüketiyorsan raf doluyken geçen ilk bir saat ile boşalmadan önceki son bir saati eşleştir. İki saat boyunca ortalama doluluk yarım raftır. Aynı eşleştirmeyi kalan süreler için de yapabilirsin.",
      "more": "Rulman deposunda koli büyüklüğü ve teslim süresi",
      "further": [
        "Çevrim stokunun ortalaması ile yeniden sipariş verme noktası farklı kararları yanıtlar. Teslimat zaman alıyorsa kamyonu stok bitmeden çağırırsın. İstenen hizmet düzeyi için ek stok gerekebilir. Aşağıdaki hesapta tedarik süresindeki talebin yüzdelik değeri normal yaklaşımla tahmin ediliyor.",
        "<strong>Bir rulman deposu: parti, bedel ve sipariş noktası</strong>",
        "Bir depo yılda D = 7200 adet rulman satıyor. Her sipariş miktardan bağımsız S = 100 ₺, bir rulmanı bir yıl tutmak H = 9,0 ₺/adet·yıl tutuyor, tedarik süresi L = 5 gün. (a) Ekonomik sipariş miktarını ve en küçük yıllık maliyeti bul. (b) Tedarikçi 500'lük kolilerle çalışıyorsa Q = 500 seçmenin bedeli nedir? (c) Talep Poisson dağılımlıysa %95 çevrim hizmet düzeyi için sipariş noktası kaç olmalı? Sonuçları sipariş modelinde aynı değerleri girerek denetle.",
        "Maliyet fonksiyonu TC(Q) = (7200 adet/yıl)(100 ₺)/Q + (9 ₺/adet·yıl)·Q/2. Türevi sıfırla: −720 000/Q² + 4,5 = 0, Q*² = 160 000 adet², Q* = 400 adet. İkinci türev pozitif olduğundan bu en küçük değerdir.",
        "En küçük maliyet: sipariş kalemi 720 000/400 = 1800 ₺/yıl, elde tutma kalemi 9 × 400/2 = 1800 ₺/yıl, toplam 3600 ₺/yıl. Denetim: √(2 × 7200 × 100 × 9) = √12 960 000 = 3600 ₺/yıl. Yılda 7200/400 = 18 sipariş, çevrim 365/18 ≈ 20,3 gün.",
        "Q = 500 adet için: 720 000/500 + 9 × 500/2 = 1440 + 2250 = 3690 ₺/yıl. Oranla denetle: Q/Q* = 1,25, ½(1,25 + 0,8) = 1,025. Yüzde 25 büyük parti maliyeti yalnız yüzde 2,5, yani yılda 90 ₺ artırır.",
        "Günlük talep d = 7200/365 ≈ 19,73 adet/gün, tedarik süresindeki ortalama talep d·L ≈ 98,63 adet. Poisson talepte varyans ortalamaya eşittir: standart sapma √98,63 ≈ 9,93 adet. %95 için z = 1,645, emniyet payı 1,645 × 9,93 ≈ 16,34 adet.",
        "Sipariş noktası R = ⌈98,63 + 16,34⌉ = ⌈114,97⌉ = 115 adet, emniyet stoku 115 − 98,63 ≈ 16,4 adet, yıllık tutma bedeli yaklaşık 16,4 × 9 ≈ 147 ₺. Sayfa aynı ayarda R = 115 adet, kesin Poisson olasılığı %4,75 ve (Q = 500, Tohum = 1 için) ölçülen %4,78 ± 0,39 gösterir.",
        "400 adetlik siparişte yıllık sipariş ve çevrim stoku maliyetlerinin toplamı 3,600 TL’dir. 500’er adet almak bu maliyeti yılda 90 TL, yani %2,5 artırır. 115 adetlik sipariş noktası ayrı bir soruya yanıt verir. O değer, teslimat beklenirken elde kaç adet kaldığında yeni sipariş açılacağını belirtir."
      ],
      "formula": "TC(Q)/TC(Q*) = ½(Q/Q* + Q*/Q)<br>Q = (1 + ε)Q* için ≈ 1 + ε²/2",
      "formulaNote": "Oran yalnız Q/Q*'a bağlıdır, hangi ürün, hangi fiyat olduğu fark etmez. Dikkat: bu, sipariş ve elde tutma kalemlerinin toplamındaki artıştır, malın bedeli de eklenirse toplam harcamadaki yüzde çok daha küçük kalır.",
      "advancedFormula": true
    },
    {
      "heading": "Üretim ayarı değişti mi?",
      "body": "Malzeme geldiğinde üretim başlar. Bir grup parçanın çapını ölçüp ortalamasını izlediğinde küçük bir kaymayı tek ölçüme göre daha kolay fark edebilirsin. Uyarı alana kadar kaç grup gördüğün, seçtiğin kurala ve kaymanın büyüklüğüne bağlıdır.",
      "more": "Ortalama koşu uzunluğunu oku",
      "further": "Birbirinden bağımsız alt gruplarda her seferinde aynı p olasılığıyla sinyal alıyorsan ilk sinyale kadar geçen grup sayısı geometrik dağılım gösterir. Ortalaması 1/p olur. Dizi kuralları ardışık grupları birlikte değerlendirdiği için bu kısa hesap her kurala uygulanamaz.",
      "formula": "Sınırlar: μ₀ ± 3σ₀/√n<br>p = Φ(−3 + δ√n) + Φ(−3 − δ√n)<br>ARL = 1/p",
      "formulaNote": "Φ standart normal birikimli dağılımdır. Formül yalnız ‘bir nokta sınırın dışında’ kuralı ve normal dağılımlı, bağımsız ölçümler için geçerlidir.",
      "advancedFormula": true
    },
    {
      "heading": "En yavaş istasyon hangisi?",
      "body": "Bir parçayı kesmek 4, monte etmek 6, paketlemek 5 dakika sürsün. Her iş için ayrı bir makine var. Hat dolduğunda her 6 dakikada bir ürün çıkarabilir. Kesimi 2 dakikaya indirmek montajın kapasitesini artırmaz.",
      "more": "Kapasiteye yaklaşırken bekleme",
      "further": "Geliş ve işlem süreleri rastgeleyse kısa süreli yığılmalar oluşur. Tek istasyonda gerçekleşen ortalama yük 1’e yaklaşırken yığılmaları temizleyecek boş zaman azalır. İşlem süresinin ortalaması aynı kaldığında bile oynaklığı değiştirmek beklemeyi değiştirir.",
      "formula": "M/M/1: L = ρ/(1 − ρ), CT = t/(1 − ρ)<br>M/G/1: L = ρ + ρ²(1 + c²)/(2(1 − ρ))",
      "formulaNote": "L sistemdeki ortalama iş (bekleyen + işlenen), CT ortalama çevrim süresi. ρ &lt, 1 olmalı, ρ ≥ 1 ise kararlı durum yoktur ve kuyruk sınırsız büyür.",
      "advancedFormula": true
    },
    {
      "heading": "İçeride kaç iş var?",
      "body": "Dengeli çalışan bir atölyeden saatte 8 iş çıkıyor ve bir iş ortalama yarım saat içeride kalıyorsa içeride ortalama 4 iş vardır. Bitmiş ürün sayısını artırmadan daha fazla işi aynı anda başlatırsan kuyruk uzayabilir.",
      "more": "Little yasasını kullanırken",
      "further": "Giriş ve çıkışı aynı sistem sınırında say. Atölyede kalış süresine işlemle birlikte beklemeyi katıyorsan içerideki iş sayısına makinede işlem görenler de girer. Kararlı bir akışta aynı dönem ve tutarlı birimlerle çalış.",
      "formula": "L = λ·W<br>WIP = TH × CT",
      "formulaNote": "Birimler tutmalı: TH iş/saat ise CT saat olmalı. Sayfada 8,04 iş/saat × 1,165 saat = 9,37 iş.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#darbogaz-atolyesi'>İki dakikayı hangi istasyondan kazanırsın?</a> Tahminini kaydet ve iki planı karşılaştır. Aşağıdaki deneylerde her modelin başlangıç ayarlarına dön. Aynı rastgele sayı tohumu, sonuçlarını yeniden incelemeni sağlar.",
    "experiments": [
      {
        "title": "En iyi partinin iki yanı",
        "id": "deney-canagin-dibi-ve-rafin-sigortasi",
        "predict": "İdeal parti miktarının yarısını ve iki katını seçersen hangi hata daha pahalı olur?",
        "do": "Sipariş miktarı bölümünü sıfırla. Önce hesaplanan miktarın yarısını, sonra iki katını seç. Gider kalemlerini ayrı oku.",
        "observe": "600 adette yıllık gider 2.400 lira. Hem 300 hem 1.200 adette 3.000 liraya yükseliyor.",
        "explain": "Başlangıçta iki kalem de 1.200 lira. Birini ikiye katlayınca öteki yarıya iner. İki planda kalemler yer değiştirir."
      },
      {
        "title": "Sinyal kaç grupta gelir?",
        "id": "deney-bir-sigmalik-kayma-kac-alt-grupta-yakalanir",
        "predict": "Ortalama bir standart sapma kayarsa ilk uyarıya kadar ortalama kaç grup beklersin?",
        "do": "Kontrol grafiklerini sıfırla. Tek nokta kuralında kayma yokken ve kayma 1 iken kuramsal ortalama koşu uzunluğunu oku.",
        "observe": "Başlangıçtaki yaklaşık 370 grup, kayma sonrası yaklaşık 4,5 gruba düşüyor. Çizimdeki ilk sinyal farklı bir sırada olabilir.",
        "explain": "Ortalama çok sayıda koşudan gelir. Tek bir grafiğin beşinci grubunda uyarı çıkması gerekmez."
      },
      {
        "title": "Aynı hızda farklı bekleme",
        "id": "deney-ayni-ortalama-ayni-doluluk-baska-kuyruk",
        "predict": "Bir makinenin ortalama işlem süresi 6 dakika kalırsa kuyruğu da aynı mı kalır?",
        "do": "Akış bölümünde tek istasyonu seç. Saatte 8 gelişte önce üstel, sonra sabit hizmet süresini dene.",
        "observe": "Kuramsal ortalama iş sayısı üstel sürede 4, sabit sürede 2,4. Doluluk iki durumda da %80.",
        "explain": "Bazı işlerin beklenenden uzun sürmesi sonradan gelenleri de bekletir. Süreleri sabitleyince bu dalgalanma azalır."
      },
      {
        "title": "Hattın sınırı",
        "id": "deney-kapasiteye-yaklasmak-ve-isi-iceri-saymak",
        "predict": "Saatte 10 iş yapabilen en yavaş istasyona gelişleri 8’den 9,5’e çıkarırsan ne olur?",
        "do": "Akış bölümünü sıfırla. Darboğazı bul, sonra geliş hızını saatte 9,5 işe çıkar. İstasyonların önündeki birikimi karşılaştır.",
        "observe": "Üçüncü istasyonun kuramsal doluluğu %80’den %95’e çıkar. Kuyruk uzunluğu geliş hızından çok daha hızlı artar.",
        "explain": "Boş zaman payı %20’den %5’e düştü. Birikimin erimesi uzadığı için kısa bir benzetimin sonucu kuramsal ortalamadan uzak kalabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı raftan iki hikâye",
      "body": "On iki birim kullandığın anda iki planda da rafta dört birim var. Birinde kamyon bir kez, diğerinde iki kez geldi."
    },
    {
      "title": "Bir dakikanın yeri",
      "body": "Altı dakikalık montajı bir dakika kısaltmak, dört dakikalık kesimi iki dakika kısaltmaktan daha fazla bitmiş ürün sağlayabilir."
    },
    {
      "title": "Yarım saati doğru say",
      "body": "Yarım saatlik beklemeyi saatteki üretimle çarpmadan önce 0,5 saate çevir. Zaman birimini değiştirmek iş sayısını değiştirmemeli."
    }
  ],
  "worked": {
    "title": "İki sefer mi, dört sefer mi?",
    "prompt": "Ayda 32 birim kullanan atölyede bir sefer 2 lira. Bir birimi bir ay tutmak 2 lira. 16’lık ve 8’lik partiler için aylık toplam gideri bul.",
    "steps": [
      "16 birimlik iki teslimat 4 lira tutar. Stok 16’dan sıfıra inerken ortalama 8 birimdir. Raf gideri 8 × 2 = 16 lira.",
      "İlk planın toplamı 4 + 16 = 20 lira. Şimdi aynı talebi 8 birimlik dört partiyle karşıla.",
      "Dört teslimat 8 lira tutar. Rafta ortalama 4 birim kaldığından elde tutma gideri de 8 liradır. Toplam 16 liraya iner."
    ],
    "result": "Küçük partiyle seferlere 4 lira fazla ödedin ama raftan 8 lira kazandın. Aylık gider 4 lira azaldı. Sefer başına ücret değişirse kararı yeniden hesapla."
  },
  "misconceptions": [
    {
      "myth": "Büyük sipariş her zaman ucuzdur.",
      "truth": "Sefer sayısı azalırken raftaki ortalama miktar ve elde tutma gideri artabilir."
    },
    {
      "myth": "Yüzde 95 hizmet düzeyi talebin yüzde 95’ini karşılamaktır.",
      "truth": "Bu modelde çevrim hizmet düzeyi bir çevrim içinde stok tükenmemesi olasılığıdır. Karşılanan talep payı ayrı bir ölçüdür."
    },
    {
      "myth": "Her istasyonu hızlandırmak aynı kazancı getirir.",
      "truth": "Hattın çıkışını en yavaş istasyon sınırlıyorsa bir başka istasyon hızlandığında yalnızca bekleyen iş sayısı değişebilir."
    }
  ],
  "glossary": [
    {
      "term": "Ekonomik sipariş miktarı (EOQ)",
      "definition": "Yıllık sipariş ve elde tutma maliyetlerinin toplamını en küçük yapan parti büyüklüğü, Q* = √(2DS/H)."
    },
    {
      "term": "Emniyet stoku",
      "definition": "Tedarik süresindeki talebin ortalamayı aşmasına karşı sipariş noktasına eklenen pay; sayfada R − d·L."
    },
    {
      "term": "Alt grup",
      "definition": "Kısa aralıkta, aynı koşullarda art arda alınan n ölçümlük örnek; grafiğe ortalaması ve açıklığı işlenir."
    },
    {
      "term": "Kontrol sınırı",
      "definition": "Sürecin kendi değişkenliğinden hesaplanan, merkez çizgisinin 3 standart sapma uzağındaki alarm eşiği."
    },
    {
      "term": "Ortalama koşu uzunluğu (ARL)",
      "definition": "Grafiğin sinyal vermesine kadar çizilen alt grup sayısının beklenen değeri."
    },
    {
      "term": "Süreç yeterliliği (C<sub>p</sub>, C<sub>pk</sub>)",
      "definition": "Şartname aralığının sürecin 6σ yayılımına oranı (C<sub>p</sub>) ve ortalamanın yakın şartname sınırına uzaklığının 3σ'ya oranı (C<sub>pk</sub>)."
    },
    {
      "term": "Darboğaz",
      "definition": "Hatta kapasitesi en küçük, dolayısıyla doluluğu en yüksek olan istasyon; uzun dönem çıktı hızının üst sınırını o koyar."
    },
    {
      "term": "CONWIP",
      "definition": "Hattaki toplam iş sayısını sabit tutan çekme kuralı: bir iş çıkmadan yenisi içeri alınmaz."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sipariş giderinin en küçük olduğu noktanın çevresi görece düzdür. Koli büyüklüğüne uymak için miktarı değiştirirken önce yıllık farkı hesaplayabilir, sonra taşıma ve yer kısıtlarını ekleyebilirsin.",
      "Birden çok istasyonun ortak hat oluşturduğu modellerde işlerin bir istasyondan çıkış biçimi ötekine geliş biçimini etkiler. Benzetim yaparken tek tek ortalamaların yanında bu bağımlılıkları da izle."
    ],
    "topics": [
      "Wagner–Whitin ve dinamik parti büyüklüğü",
      "Gazeteci çocuk problemi ve (R, Q) politikaları",
      "CUSUM ve EWMA grafikleri",
      "Doğum–ölüm süreçleri ve Markov zincirleri",
      "Jackson ağları ve ortalama değer çözümlemesi",
      "Pollaczek–Khinchine ve Kingman formülleri",
      "Ayrık olaylı benzetim"
    ]
  },
  "quiz": [
    {
      "question": "32 birimi sekizer getiriyorsun. Sefer 2 lira, bir birimi bir ay tutmak 2 lira. Aylık toplam nedir?",
      "options": [
        "8 lira",
        "16 lira",
        "24 lira"
      ],
      "answer": 1,
      "explanation": "Dört sefer 8, ortalama dört birimin raf gideri de 8 lira. İkisini topla."
    },
    {
      "question": "Ayrı makinelerde 4, 6 ve 5 dakikalık işlemler var. Montajı 6’dan 4’e indirince düzenli işleyen hattın saatlik kapasitesi kaç olur?",
      "options": [
        "10 parça",
        "15 parça",
        "12 parça"
      ],
      "answer": 2,
      "explanation": "Yeni en uzun işlem beş dakikalık paketleme. Bir saatte 60/5 = 12 parça çıkar."
    },
    {
      "question": "Kararlı bir hatta saatte sekiz iş çıkıyor ve içeride ortalama iki iş var. Ortalama kalış nedir?",
      "options": [
        "15 dakika",
        "30 dakika",
        "4 saat"
      ],
      "answer": 0,
      "explanation": "İki işi saatte sekiz işe bölersen 0,25 saat, yani 15 dakika bulursun."
    }
  ],
  "next": [
    {
      "href": "yoneylem-arastirmasi.html",
      "title": "Yöneylem Araştırması",
      "why": "Sefer ve depo sınırlamalarını birlikte içeren bir karar modeli kur."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım ve Merkezi Limit Teoremi",
      "why": "İzleme sınırlarının altında yatan alan hesabını incele."
    },
    {
      "href": "turev.html",
      "title": "Türev",
      "why": "Maliyet eğrisinin en düşük noktasında eğimin neden sıfır olduğunu göster."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Bir uyarı aldığında gerçekten bir değişim olma olasılığını değerlendir."
    }
  ],
  "sources": [
    {
      "title": "MIT OpenCourseWare · Deterministic-demand Inventory Models",
      "url": "https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/b0b41cc09a83ffa4cf1335ac65f5f9ab_MIT15_772JF14_Lec13.pdf",
      "note": "Sabit tüketimde sipariş büyüklüğü, çevrim stoku ve maliyet."
    },
    {
      "title": "Wikipedia · Economic order quantity",
      "url": "https://en.wikipedia.org/wiki/Economic_order_quantity",
      "note": "Harris'in 1913 modeli, toplam maliyet fonksiyonu ve Q* türetimi; Wilson'ın 1934 makalesine gönderme."
    },
    {
      "title": "NIST/SEMATECH e-Handbook of Statistical Methods · 6.3.2 What are Variables Control Charts?",
      "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm",
      "note": "3σ sınırları ve Western Electric (WECO) kuralları; yalnız 3σ kuralıyla ortalama 371 noktada bir, kurallar eklenince yaklaşık 91.75 noktada bir yanlış alarm."
    },
    {
      "title": "NIST/SEMATECH e-Handbook · 6.3.2.1 Shewhart X-bar and R and S Control Charts",
      "url": "https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc321.htm",
      "note": "A₂, D₃, D₄ sabitlerinin tablosu (n = 2–10) ve A₂ = 3/(d₂√n) bağıntısı; sayfadaki tablo bununla aynıdır."
    },
    {
      "title": "Wikipedia · Little's law",
      "url": "https://en.wikipedia.org/wiki/Little%27s_law",
      "note": "Bağıntının tarihi (Morse 1958, Little 1961 ve sonraki kısa kanıtlar) ve dağılımdan bağımsızlığı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir kerede daha çok malzeme almak ne zaman pahalıya gelir?",
    "intro": "Bir ayda 32 birim malzeme kullanıyorsun. Kamyon ayda iki kez gelirse her seferinde 16 birim bırakıyor. Dört kez gelirse 8 birim. İkinci planda yol masrafı artıyor. Peki depoda ne kadar yer açılıyor ve o yer ay boyunca ne kadar süre boş kalıyor?",
    "lens": "İlk teslimattan sonra rafı izle. Çizgi her sıçradığında yeni bir parti geliyor. Satış 12 birime ulaştığında rafta kalanı ve o ana kadarki teslimat sayısını ayrı ayrı oku.",
    "practice": "Sefer gideriyle raf giderini karşılaştır",
    "takeaway": "Parti büyüklüğünü seçerken sefer sayısını ve ortalama stoku birlikte hesapla. Bir üretim kararının işe yarayıp yaramadığını da hattın tamamında sına. Tek bir istasyonu hızlandırmak her zaman daha çok bitmiş ürün vermez."
  },
  "moments": {
    "16 birim": {
      "at": 375,
      "question": "12 birim satıldı. Geriye kaç birim kaldı ve kaç teslimat gördün?",
      "description": "İlk parti 16 birimdi. Rafta 4 birim var. İlk teslimatın ardından henüz yeni bir kamyon gelmedi."
    },
    "8 birim": {
      "at": 375,
      "question": "12 birim satıldı. Rafın aynı seviyeye daha önce de geldiği bir an bulabilir misin?",
      "description": "İkinci teslimattan sonra rafta yine 4 birim var. Birinci partinin yarısı da toplam satış 4 birime ulaştığında kalmıştı."
    }
  }
};
