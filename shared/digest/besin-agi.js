window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["besin-agi"] = {
  "slug": "besin-agi",
  "title": "Besin Ağı: Bir Lokmanın Yolculuğu",
  "field": "Biyoloji",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki besin yolunu izle. Üç geçişli kolun iki geçişli kolu hangi başlangıç payında yakaladığını bul.",
  "hook": "Baykuşa giden en uzun yol en çok enerjiyi mi taşır? Bir tutam otun depoladığı enerjiyi düşün. Otun bir kısmını fare, bir kısmını çekirge yiyor. İki kolun sonunda aynı baykuş var. Başlangıç paylarını bilmek sonuca ulaşmaya yeter mi?",
  "predict": "Şeridin seçtiğin kadarı her durakta bir sonraki canlıya geçse 1.000 birimden baykuşa kaç birim ulaşır?",
  "transfer": {
    "prompt": "İki geçişli bir yolun ilk verimi %10, ikincisi %30. Sıraları değişse son tüketici ve ortadaki tüketici için ne değişir?",
    "answer": "Son pay iki durumda da 0,1 × 0,3 = %3. İlk geçişi %30 yaparsan ortadaki tüketiciye ulaşan miktar üç katına çıkar."
  },
  "bigIdea": "Her geçişte enerjinin bir bölümü yeni biyokütleye dönüşür. Tek bir yoldaki payları art arda çarparsın. Ayrı başlangıç paylarından gelen yollar aynı tüketicide buluşursa son katkıları toplarsın.",
  "story": [
    "Bir gölü canlı adlarından oluşan bir liste gibi okuyabilirsin: algler, böcekler, balıklar. Raymond Lindeman farklı bir soru sordu: Bu canlı gruplarının üretimini <strong>aynı enerji diliyle</strong> ifade edersek aralarındaki ilişkiyi görebilir miyiz? Minnesota'daki Cedar Bog Lake araştırması, 1942'de <em>Ecology</em> dergisinde yayımlanan <em>The Trophic-Dynamic Aspect of Ecology</em> makalesine temel oldu. Bir balığın büyümesiyle bir bitkinin yeni dokusunu aynı bütçenin farklı yerlerine koymak, ekolojide enerji akışını incelemenin yolunu açtı.",
    "Bu yaklaşım ilk sunulduğunda hemen kabul görmedi. R. E. Cook'un 1977'de yayımladığı incelemeye göre hakemler, model için verileri yetersiz ve kuramsal yazıyı dergi için uygunsuz bulmuştu. G. Evelyn Hutchinson'ın editörle yazışmaları, kuramın değerini savunarak kabul sürecine katkı verdi. Bir modelin değeri, ölçüm gereksinimini ortadan kaldırmaz: ölçümle model birbirini sınar.",
    "Senin laboratuvarındaki çayır, Lindeman'ın gölünün verileri değildir. Sekiz canlı grubu ve on beslenme bağlantısı içeren bir öğretim örneğidir. İkinci sekmedeki dört düzeyli enerji zinciri de bu çizimden hesaplanmaz; ayrı bir modeldir. Önce okun yönünü, sonra aktarım oranını, en son da modelin cevaplayamadığı soruyu ayırdığında, bir besin ağı resmi araştırılabilir bir soruya dönüşür."
  ],
  "core": [
    {
      "heading": "Ok ne taşıyor?",
      "body": "Tarlada bir baykuş fareye doğru uçar. Besin ağında ise ok fareden baykuşa gider. Bu okun yönünü bulmak için besindeki maddenin ve enerjinin hangi canlıdan hangisine geçtiğini sor.",
      "formula": "N(i) = ∑<sub>j → i</sub> N(j)",
      "formulaNote": "Üreticide N = 1: sıfır kenarlı başlangıç yolu. Çıkarılmış düğümden geçen yol sayılmaz. Bu yineleme sayfanın döngüsüz ağı içindir; genel bir döngülü ağda ayrıca yol tanımı gerekir.",
      "advancedFormula": true,
      "more": "Ok, avcının baktığı yön değildir",
      "further": [
        "Bu sayfada <strong>kaynak → tüketici</strong> yazılır: Çekirge → Kurbağa, kurbağanın çekirgeyi yediği anlamına gelir. Bir besin zinciri tek bir yoldur; ağ, ortak düğümler paylaşan yolları birlikte tutar. Çizimdeki yüksek konum, trofik düzeyin ölçüsü değildir. Bir üreticiden hedefe ulaşan farklı düğüm dizilerini sayabilirsin; ortak bir ara düğümü paylaşan yollar bağımsız yedekler değildir. Sayfanın döngüsüz ağında bir tüketicinin kaynak yolu sayısı, doğrudan besinlerinin kaynak yolu sayılarının toplamıdır."
      ]
    },
    {
      "heading": "Bir fotoğrafın söylemediği",
      "body": "Bir çayırı biçip tartarsan o anda ayakta duran otun kütlesini bulursun. Bir yılda ne kadar yeni ot yetiştiğini bulmak için yıl içinde tüketilen ve kuruyan kısımları da hesaba katarsın.",
      "formula": "P₀ = GPP − R<sub>üretici</sub>",
      "formulaNote": "GPP brüt birincil üretim; R üreticilerin solunum enerji hızıdır. Burada üçü de kJ m⁻² yıl⁻¹ cinsindedir. Laboratuvarda GPP ve R ayrı ölçülmez; doğrudan P₀ seçilir.",
      "advancedFormula": true,
      "more": "Stok ile üretim hızını ayır",
      "further": [
        "Bir çayırda bugün duran biyokütle bir <strong>stoktur</strong>; bir yılda yeni dokuya katılan enerji ise üretimdir. Fotosentezle bağlanan toplam enerjiden üreticilerin kendi solunumunu çıkardığında <strong>net birincil üretim</strong> kalır. Laboratuvarın P₀ kaydırıcısı bu net üretim hızını verir; gelen güneş ışığının kendisini veya bitkilerin toplam kütlesini vermez. Aynı alan ve aynı zaman aralığı üzerinden karşılaştırma yapmazsan aktarım oranı da anlamını yitirir."
      ]
    },
    {
      "heading": "Her defasında hangi pay?",
      "body": "İlk geçişte 1.000 birimin beşte biri 200 eder. Sonraki geçişte beşte birini aldığın miktar artık 200. Aynı oran yinelendiğinde bir sonraki katkı 40’a, sonuncusu 8’e iner.",
      "formula": "P₃ = P₀ε₀ε₁ε₂<br>∂P₃/∂ε₁ = P₀ε₀ε₂",
      "formulaNote": "ε değerlerini kesir olarak kullan: %20 = 0,20. Diğerleri sabitken bir verimi iki kat yapmak P₃'ü iki kat; üçünü birden iki kat yapmak sekiz kat yapar. Türev, bu modelde tek bir verime duyarlılığı verir.",
      "advancedFormula": true,
      "more": "Üç aktarım, üç çarpan",
      "further": [
        "<strong>Trofik aktarım verimi</strong>, sonraki düzeyin üretiminin önceki düzeyin üretimine oranıdır. Üç aktarım varsa üretime tek bir yüzde uygulamak yetmez: her aktarımın çarpanı bir sonrakinin girdisini küçültür. Hepsi %10 olduğunda 0,10³ = 0,001 kalır; bu <em>%0,1</em>'dir. %10 bir doğa sabiti değildir. Tüketilen pay, sindirilebilen pay ve metabolik kullanım gibi süreçler farklı gruplarda farklı sonuçlar verir.",
        "<strong>Bir hektarın üretim bütçesi</strong>",
        "Varsayımsal bir alanda net birincil üretim P₀ = 12.000 kJ m⁻² yıl⁻¹, üç aktarım verimi sırasıyla %20, %15 ve %10 olsun. Üçüncül tüketicilerin üretimi, 1 hektarda bir yılda kaç MJ eder? Aynı verimlerle P₃ = 60 kJ m⁻² yıl⁻¹ için gereken P₀ nedir?",
        "Yüzdeleri kesre çevir: ε₀ = 0,20; ε₁ = 0,15; ε₂ = 0,10. Birleşik verim 0,003, yani %0,3'tür.",
        "Ardışık üretimler P₁ = 12.000 × 0,20 = 2.400; P₂ = 2.400 × 0,15 = 360; P₃ = 360 × 0,10 = 36 kJ m⁻² yıl⁻¹. Dışarıda kalan paylar 9.600, 2.040 ve 324'tür; 9.600 + 2.040 + 324 + 36 = 12.000 ile bütçeyi kontrol et.",
        "1 hektar = 10.000 m². Bir yıldaki son düzey üretimi 36 kJ m⁻² yıl⁻¹ × 10.000 m² × 1 yıl = 360.000 kJ = 360 MJ. Alan ve zaman birimleri çarpımda sadeleşir.",
        "Ters soruda P₀ = P₃/(ε₀ε₁ε₂) = 60/0,003 = 20.000 kJ m⁻² yıl⁻¹. Verimler sabit tutulduğu için hedefi büyütmenin burada yalnız kaynak ölçeğini büyüttüğünü gör.",
        "Bu değerleri Enerjiyi hesapla sekmesinde deneyebilirsin: P₀ için 12.000 ve 20.000; verimler %20, %15, %10. Son üretimler 36 ve 60 çıkar. Bu enerji hızlarından doğrudan hayvan sayısı veya mevcut biyokütle hesaplanmaz.",
        "Bir hektardaki üçüncül tüketicilerin bir yıllık üretimi yaklaşık 360 MJ’dür. Bir hektarı 10.000 m²’ye böldüğünde bunun metrekare başına 36 kJ olduğunu görürsün. Bu bir yıl boyunca yeni biyokütleye aktarılan enerjidir. Ağdaki hayvanların belirli bir anda taşıdığı enerji ise ayrı bir ölçümdür."
      ]
    },
    {
      "heading": "Geride kalanların yolu",
      "body": "Tüketilmeyen bir yaprak toprağa düşebilir. Ayrıştırıcılar bu organik maddeyi kullanır. Besin elementleri yeniden dolaşıma katılabilir. Solunumla çevreye yayılan ısı ise bitkiye aynı yoldan geri dönmez.",
      "formula": "Lₖ = Pₖ − Pₖ₊₁<br>P₀ = L₀ + L₁ + L₂ + P₃",
      "formulaNote": "Lₖ, zincirde sonraki düzeyin üretimine katılmayan toplam paydır. Sayfanın bütçesi bunun hangi süreçlere dağıldığını ayırmaz; Lₖ'nın tümüne solunum ya da ısı denemez.",
      "advancedFormula": true,
      "more": "Detritus bir çıkmaz sokak değildir",
      "further": [
        "Ölü yapraklar, dökülen dokular ve organik atıklar <strong>detritus</strong> yoluna katılır. Ayrıştırıcılar bu malzemeyi kullanır; bazı besin elementleri yeniden üreticilerin kullanabileceği biçimlere dönüşür. Madde bu yolla dönebilir, fakat ısı olarak çevreye dağılmış enerji fotosentezin girdisi yerine geçmez. İzlenen zincirde sonraki düzeyin üretimine katılmayan payı topluca hesaplamak, bunun ne kadarının hemen ısıya, ne kadarının detritusa gittiğini ölçmek değildir."
      ]
    },
    {
      "heading": "Aynı tüketiciye iki yol",
      "body": "Bir kuş hem tohum hem böcek yiyebilir. Tohumdan aldığı enerji doğrudan üreticiden gelir. Böceğin besini de bitkiyse öteki yolda bir geçiş daha vardır. İki katkıyı ayrı hesaplamak bu farkı görünür kılar.",
      "formula": "τᵢ = 1 + ∑ⱼ dᵢⱼτⱼ<br>∑ⱼ dᵢⱼ = 1",
      "formulaNote": "τ üreticiden itibaren trofik konum; dᵢⱼ, i tüketicisinin diyetindeki j kaynağının payıdır. Laboratuvar diyet payı ölçmediğinden böyle bir sayısal konum hesaplamaz.",
      "advancedFormula": true,
      "more": "Bir canlıya tek basamak yetmeyebilir",
      "further": [
        "Yılan fareyi yediği zincirde ikincil, kurbağayı yediği zincirde üçüncül tüketicidir. Üniversite ekolojisinde <strong>trofik konum</strong>, besinlerin konumlarını diyet paylarıyla ağırlıklandırarak tanımlanabilir. Üreticiye 1 verirsek fare 2, kurbağa 3 olur; diyeti yarı yarıya bu ikisinden oluşan bir yılanın konumu 1 + 0,5 × 2 + 0,5 × 3 = 3,5'tir. Bu örnekteki yarı yarıya paylar varsayımdır; çizimde iki ok görmek bu payları bilmek demek değildir."
      ]
    }
  ],
  "lab": {
    "intro": "Enerji hesabından bağlantı haritasına geç. Herhangi bir yolun açık kalması o yoldan yeterli besin geleceğini tek başına göstermez.",
    "experiments": [
      {
        "title": "Ortak kenarı bul",
        "predict": "İki ayrı yolun her biri iki ok içeriyorsa dört ayrı ok mu sayarsın?",
        "do": "Ağı sıfırla. Kurbağaya üreticilerden gelen yolları seç ve ortak oku bul.",
        "observe": "Kurbağaya iki yol gelir. Paylaşılan son ok nedeniyle üç ayrı bağlantı görünür.",
        "explain": "Yol sayarken ortak bölümü iki kez geçebilirsin. Bağlantıları sayarken her oku bir kez say.",
        "id": "deney-iki-yol-nasil-uc-baglanti-eder"
      },
      {
        "title": "Üç oran birden değişirse",
        "predict": "Her verim iki katına çıktığında son pay kaç kat olur?",
        "do": "Enerjiyi sıfırla. Son değeri oku ve üç verimi birlikte %20 yap.",
        "observe": "Üretim 10.000 iken son katkı 10’dan 80’e yükselir.",
        "explain": "Üç geçişte ayrı ayrı iki kat artış, son noktada 2 × 2 × 2 = 8 kat eder.",
        "id": "deney-yuzdeyi-ikiye-katla-sonucu-tahmin-et"
      },
      {
        "title": "Kaynak artarsa",
        "predict": "Yalnız ilk üretim iki katına çıkarsa birleşik verim artar mı?",
        "do": "Başlangıç verimlerini %10 tut. Üretimi 10.000’den 20.000’e çıkar.",
        "observe": "Son katkı 20’ye çıkar, toplam aktarım %0,1 kalır.",
        "explain": "Başlangıçla sonuç aynı oranda büyüyünce birbirine oranları korunur.",
        "id": "deney-kaynagi-buyutmek-verimi-buyutmek-mi"
      },
      {
        "title": "Hangi yol koptu?",
        "predict": "Baykuşa iki yol kalması kurbağanın da beslendiğini gösterir mi?",
        "do": "<a href=\"#baykus-yollari\">Baykuşun besin yollarını karşılaştır.</a> İki durumda kurbağadan geriye doğru ilerle.",
        "observe": "Çekirge çıktığında kurbağanın yolu kapanır. Fare çıktığında kurbağanın yolu açık kalır.",
        "explain": "Yolların sayısı aynı olsa bile farklı düğümlerden geçebilirler.",
        "id": "deney-ayni-yol-sayisi-farkli-kirilma"
      }
    ]
  },
  "wow": [
    {
      "title": "Biyokütle piramidi ters durabilir",
      "body": "OpenStax'ın Manş Denizi örneğinde fitoplankton biyokütlesi 4 g/m², onu tüketen zooplanktonunki 21 g/m²'dir. Bu bir enerji yaratma makinesi değildir: küçük üretici stoku hızlı yenilenerek daha büyük tüketici stokunu besleyebilir. Bir anın fotoğrafı ile bir yıl boyunca üretileni birbirine karıştırma."
    },
    {
      "title": "Üç küçük iyileştirme, sekiz kat sonuç",
      "body": "Laboratuvarın üç aktarımında %10 yerine %20 kullanmak, son düzeyin üretimini 10'dan 80 kJ m⁻² yıl⁻¹'e çıkarır. Tek tek her çarpan yalnız iki katına çıkmıştır; birlikte 2³ = 8 ederler. Bu hesap belirli bir ekosistem için iyileştirme önerisi değildir; çarpımsal bir modelde değişimlerin nasıl biriktiğini gösterir."
    },
    {
      "title": "Dört yol, dört bağımsız güvence değil",
      "body": "Bu ağda baykuşa dört üretici yolu vardır. İkisi tarla faresinden, diğer ikisi çekirge–kurbağa–yılan kolundan geçer. Dört yolun her birini ayrı bir güvence sanırsan ortak düğümlerdeki kırılganlığı gözden kaçırırsın. Yol sayısını bir dayanıklılık puanına çevirmek için bağlantıların ortaklığını ve taşıdığı miktarı da incelemek gerekir."
    }
  ],
  "worked": {
    "title": "İki yolun sonunda",
    "prompt": "1.000 birimin 200’ü kısa, 800’ü uzun kola ayrılıyor. İki ve üç geçişli bu kollarda her adım %20 verimli. Son katkılar ne?",
    "steps": [
      "Kısa kolda 200 × 0,2 = 40, ardından 40 × 0,2 = 8 kalır.",
      "Uzun kolda 800’den 160’a, 32’ye ve 6,4’e inersin.",
      "Ayrı paylardan gelen iki katkıyı topla. 8 + 6,4 = 14,4."
    ],
    "result": "Uzun kol dört kat payla başladı. Fazladan bir geçiş sonunda daha az katkı yaptı."
  },
  "misconceptions": [
    {
      "myth": "Besin ağındaki ok, avcıdan avına gider.",
      "truth": "Bu sayfanın okları besin kaynağından onu tüketene gider. Kurbağa → Yılan, yılanın kurbağayı yediğini anlatır. Başka bir diyagramı okurken önce ok geleneğini kontrol et."
    },
    {
      "myth": "Her aktarımda enerjinin tam %10'u geçer; kalanın hepsi hemen ısı olur.",
      "truth": "Aktarım verimi ölçülen koşullara bağlıdır; %10 burada bir başlangıç varsayımıdır. Sonraki düzeyin üretimine girmeyen pay, solunumun yanında yenmeyen biyokütle, atıklar ve detrital yolları da kapsayabilir."
    },
    {
      "myth": "Ayrıştırıcılar enerjiyi bitkilere geri vererek döngüyü kapatır.",
      "truth": "Ayrıştırıcılar bazı elementlerin yeniden kullanılabilir biçimlere dönüşmesine katkı verir. Bu madde döngüsüdür. Çevreye dağılmış ısı, bitkilerin fotosentez için gereksindiği yeni ışık girişinin yerini tutmaz."
    },
    {
      "myth": "Bir gruba üreticiden yol kalıyorsa popülasyonu kesin yaşar; yol kalmadıysa kesin tükenir.",
      "truth": "Erişilebilirlik yalnız çizilmiş bağlantılara ilişkin bir sonuçtur. Enerji miktarı, nüfus, diyet değişimi ve eksik ilişkiler bilinmeden hayatta kalma veya tükenme kararı verilemez."
    }
  ],
  "glossary": [
    {
      "term": "Besin ağı",
      "definition": "Canlı grupları arasındaki birden çok beslenme ilişkisini birlikte gösteren yönlü bağlantı modelidir."
    },
    {
      "term": "Trofik düzey",
      "definition": "Üreticiden başlayarak bir besin zincirindeki beslenme basamağıdır."
    },
    {
      "term": "Net birincil üretim",
      "definition": "Üreticilerin bağladığı enerjiden kendi solunumları çıkarılınca yeni organik madde üretiminde kalan miktarın belirli alan ve zamana göre ifadesidir."
    },
    {
      "term": "Aktarım verimi",
      "definition": "Aynı alan ve zaman ölçeğinde sonraki trofik düzeyin üretiminin önceki düzeyin üretimine oranıdır."
    },
    {
      "term": "Biyokütle",
      "definition": "Belirli bir anda tanımlı bir alandaki canlı madde kütlesidir; üretim hızıyla aynı nicelik değildir."
    },
    {
      "term": "Detritus",
      "definition": "Ölü organizma parçaları ve organik atıklar gibi canlı olmayan organik malzemedir."
    },
    {
      "term": "Erişilebilirlik",
      "definition": "Bir başlangıç düğümünden hedefe okların yönünde ilerleyen en az bir yol bulunmasıdır."
    },
    {
      "term": "Trofik konum",
      "definition": "Bir tüketicinin besin kaynaklarını diyet paylarıyla ağırlıklandırarak üreticilere göre konumunu ifade eden ölçüdür."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "<strong>Genel Ekoloji</strong> ve <strong>Ekosistem Ekolojisi</strong> derslerinde bu bütçeye ölçüm belirsizliği, mevsimsellik, detrital akış ve birden çok alan eklenir. P₃ = P₀ε₀ε₁ε₂ için logaritma almak, ln P₃ = ln P₀ + ln ε₀ + ln ε₁ + ln ε₂ verir. Küçük bağıl değişimlerde ΔP₃/P₃ ≈ ΔP₀/P₀ + Δε₀/ε₀ + Δε₁/ε₁ + Δε₂/ε₂ olur; örneğin tek bir verimdeki küçük %5 bağıl artış, diğerleri sabitken son üretimi de yaklaşık %5 artırır. Buradaki bağıl yüzde ile yüzde puanını ayır: %10'dan %15'e çıkış, 5 yüzde puanı ama %50 bağıl artıştır.",
      "<strong>Çizge Teorisi</strong> kaynak yolunu; <strong>Matematiksel Biyoloji</strong> ise zaman içindeki değişimi incelemeye yardım eder. Nüfus dinamiği için dN/dt = doğum − ölüm + göç gibi bir bütçeye, tüketim ve üremenin hangi değişkenlere bağlı olduğuna ihtiyaç vardır. Bu sayfanın düğüm silme deneyi böyle bir diferansiyel denklem çözmez. Birbirinden ayrı bu soruları aynı modelden cevaplamaya zorlamamak, model kurmanın temel becerilerindendir."
    ],
    "topics": [
      "Ekosistem ekolojisi",
      "Üretim ve stok ölçümleri",
      "Trofik konum",
      "Yönlü çizgeler",
      "Duyarlılık analizi",
      "Popülasyon dinamiği"
    ]
  },
  "quiz": [
    {
      "question": "500 birimin iki kez %20’si alınırsa ne kalır?",
      "answer": 2,
      "options": [
        "100 birim",
        "200 birim",
        "20 birim",
        "10 birim"
      ],
      "explanation": "İlk adımda 100’e, ikinci adımda 20’ye inersin."
    },
    {
      "question": "Fareden baykuşa ok neyi anlatır?",
      "answer": 1,
      "options": [
        "Uçuş yönünü",
        "Besindeki enerji akışını",
        "Birey sayısını",
        "Avlanma süresini"
      ],
      "explanation": "Ok kaynaktan o kaynağı tüketen canlıya gider."
    },
    {
      "question": "İki yol tek oku paylaşıyor. Her biri üç oklu. Kaç farklı ok var?",
      "answer": 3,
      "options": [
        "6 ok",
        "3 ok",
        "4 ok",
        "5 ok"
      ],
      "explanation": "Ortak oku iki kez saymamak için toplam altıdan bir çıkar."
    }
  ],
  "next": [
    {
      "href": "fotosentez-solunum.html",
      "title": "Fotosentez ve Solunum Laboratuvarı: Enerji, Işık, Proton",
      "why": "Ağın girişindeki ışığın nasıl kimyasal enerjiye çevrildiğini ve solunumda ne olduğunu molekül ölçeğinde izle."
    },
    {
      "href": "av-avci-lotka-volterra.html",
      "title": "Av–Avcı Laboratuvarı",
      "why": "Kaynak yolu sorusundan nüfusun zaman içinde değişmesine geç; denklemlerin ve varsayımların neden değiştiğini gör."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Besin ağını bir çizge olarak kur: Derece ve Euler sekmesinde her türün kaç bağlantısı olduğunu say, ağın kaç bağlı parçaya ayrıldığını bileşenlerden oku."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik",
      "why": "Enerji korunurken işe dönüştürülebilirliğin neden azaldığını ısı, iş ve entropiyle ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax Biology 2e · Ecology of Ecosystems",
      "url": "https://openstax.org/books/biology-2e/pages/46-1-ecology-of-ecosystems",
      "note": "Besin zincirleri ve ağlar; farklı ekosistem modellerinin hangi soruları cevapladığı."
    },
    {
      "title": "OpenStax Biology 2e · Energy Flow through Ecosystems",
      "url": "https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems",
      "note": "Üretim, trofik aktarım verimi ve biyokütle piramitleri. Manş Denizi örneğinin kaynağı; laboratuvarın sayıları ise varsayımsal model hesaplarıdır."
    },
    {
      "title": "OpenStax Biology 2e · Biogeochemical Cycles",
      "url": "https://openstax.org/books/biology-2e/pages/46-3-biogeochemical-cycles",
      "note": "Enerjinin yönlü akışı ile elementlerin biyolojik ve jeolojik yollarla döngüsü arasındaki ayrım."
    },
    {
      "title": "R. E. Cook · Raymond Lindeman and the Trophic-Dynamic Concept in Ecology (1977)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/17741875/",
      "note": "Science 198:22–26; Lindeman'ın makalesinin ilk reddi ve Hutchinson'ın katkısı üzerine tarihsel araştırmanın PubMed kaydı. Özgün Lindeman makalesi: Ecology 23:399–417 (1942), DOI 10.2307/1930126."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Baykuşa giden en uzun yol en çok enerjiyi mi taşır?",
    "intro": "Bir tutam otun depoladığı enerjiyi düşün. Otun bir kısmını fare, bir kısmını çekirge yiyor. İki kolun sonunda aynı baykuş var. Başlangıç paylarını bilmek sonuca ulaşmaya yeter mi?",
    "lens": "Sarı dilim her durakta yeniden çiziliyor. Şeridin tamamının o anda kaç enerji birimini temsil ettiğini alttaki işlemden oku.",
    "takeaway": "Bir besin ağı hangi yolların açık olduğunu gösterir. Her yolun katkısını bulmak için ilk payı ve o yol boyunca art arda gelen aktarım oranlarını da bilmelisin.",
    "practice": "İki kolun katkısını eşitle"
  },
  "moments": {
    "Beşte bir": {
      "at": 700,
      "question": "Kurbağaya gelindiğinde şeridin tamamı kaç birimi temsil ediyor?",
      "description": "İlk iki geçişten sonra kurbağada 40 birim var."
    },
    "Onda bir": {
      "at": 700,
      "question": "Son bölmede hangi sayının onda birini alacaksın?",
      "description": "Kurbağa için 10 birim kaldı. Sıradaki pay bu miktardan alınacak."
    }
  }
};
