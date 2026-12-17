window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["farmakokinetik"] = {
  "moments": {
    "32 birim": {
      "at": 500,
      "question": "16 ile 8 arasındaki sürenin tam ortasında 12 birim kalmış mı?",
      "description": "Kesikli doğru, iki ölçüm arasındaki azalmayı zamana eşit paylaştırıyor. Nokta bu doğrunun biraz altında, yaklaşık 11,3 birimde. İlk yarıda daha çok madde kayboldu."
    },
    "16 birim": {
      "at": 500,
      "question": "Sekizden dörde inerken yolun yarısını mı, sürenin yarısını mı geçtin?",
      "description": "Bir buçuk yarı ömür geçti. Kesikli doğru 6 birim gösterirken eğrideki nokta yaklaşık 5,7 birimde. Dört birime inene kadar daha küçük bir miktar kaybolacak."
    }
  },
  "slug": "farmakokinetik",
  "predict": "Seçtiğin başlangıçtan dört birime kaç yarı ömürde inersin? Bir yarı ömür daha geçince kaç birim kalır?",
  "transfer": {
    "prompt": "Bir göldeki boyanın miktarı ilk hafta 80 birimden 60’a indi. İkinci haftanın sonunda 40 ya da 45 birim kalacağına ilişkin iki tahmin var. Hangi varsayım hangi sayıyı verir?",
    "answer": "Her hafta 20 birim azalıyorsa ikinci haftanın sonunda 40 birim kalır. Her hafta o haftanın başındaki miktarın dörtte biri gidiyorsa ikinci hafta 60’ın dörtte biri, yani 15 birim gider. 45 kalır. İlk iki ölçüm iki modele de uyar. Üçüncü ölçüm onları ayırt eder."
  },
  "title": "Farmakokinetik: Bir İlacın Vücuttaki Yolculuğu",
  "field": "İnsan Bedeni",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Birinde 32, ötekinde 16 birim var. İkisi de aynı sürede yarıya iniyor. Sarı çizgiye varışlarını karşılaştır, ardından kandaki derişimin bize neler söyleyebildiğini araştır.",
  "hook": "Elinde yalnızca ortadaki ölçüm var. Dokuz birim gördüğünde bir önceki değerin 18 olduğunu söylemek için hangi varsayımlara ihtiyacın var?",
  "bigIdea": "Birinci derece azalmada aynı sürede aynı <strong>oran</strong> kaybolur. Miktar küçüldükçe kaybedilen birim sayısı da küçülür. Yarı ömür, kalan miktarın yarıya inmesi için geçen süredir.",
  "story": [
    "Bir araştırmacı kan örneğindeki madde miktarını ölçüp örneğin hacmine bölüyor. Bu işlem ona bir litre plazmaya ne kadar madde düştüğünü, yani <strong>derişimi</strong> veriyor. Oysa merak ettiği şey vücudun tamamında ne kadar madde kaldığı. Dokulara ne kadar dağıldığını bilmeden birinden ötekine nasıl geçebilir?",
    "Önce basit bir dünya kuruyor. Maddenin bir anda her yere eşit dağıldığını, yeni madde girmediğini ve her saatte o anki miktarın aynı oranının uzaklaştığını varsayıyor. Böyle bir dünyada plazmadaki derişim yarıya indiğinde toplam miktar da yarıya iner. Bu, <strong>tek bölmeli modelin</strong> en yalın hâli.",
    "Sonra gerçek kayıtlara dönüyor. Derişim önce hızla, sonra yavaşça iniyor. Eğrinin ilk kısmında maddenin bir bölümü kandan dokuya geçmiş olabilir. Vücudu terk etmeden de ölçümün düştüğünü fark edince sorusu değişiyor. Bu iki açıklamayı ayırmak için başka hangi anlarda ölçüm yapmalı?"
  ],
  "core": [
    {
      "heading": "Miktar yarıya inerken saat nasıl işler?",
      "body": "32’den 16’ya inerken 16 birim, 16’dan 8’e inerken 8 birim kaybettin. İki aralık eşit sürdü. Birinci derece azalma modelinde <strong>yarı ömür</strong> başlangıç miktarından bağımsızdır.",
      "more": "Yarım aralıkta hangi oran kalır?",
      "further": [
        "Bir yarı ömrü iki eşit parçaya böl. Her parçada kalan paya q dersen q × q = 1/2 olur. Demek ki q yaklaşık 0,707. 16 birimle başlayan aralığın ortasında yaklaşık 11,31 birim kalır. Kesikli doğru üzerindeki 12 ise her dakikada eşit miktar kaybeden başka bir modele ait."
      ],
      "advancedFormula": true,
      "formula": "M(t) = M₀ · 2<sup>−n</sup>, n = t/t½, t½ = ln(2)/k",
      "formulaNote": "n geçen yarı ömür sayısı, M₀ başlangıç miktarı. k sabitinin birimi zamanın tersidir."
    },
    {
      "heading": "Kandaki ölçüm ile vücuttaki miktar",
      "body": "<strong>Farmakokinetik</strong> bir maddenin vücuda girişini, dokulara dağılımını, dönüşümünü ve atılımını inceler. Bir litre plazmadaki miktarı ölçebilirsin. Vücuttaki toplam miktarı buradan bulmak için bir dağılım modeli gerekir.",
      "more": "Görünür hacim neden vücuttan büyük olabilir?",
      "further": [
        "Toplam miktar 100 birim, plazma derişimi litre başına 1 birim olsun. Bu iki sayının oranı 100 litredir. Maddenin büyük bölümü dokulardaysa plazma derişimi küçük, bu oran büyük çıkabilir. O yüzden orana <strong>görünür dağılım hacmi</strong> denir. Dolaşımdaki gerçek sıvı hacmini vermez."
      ],
      "advancedFormula": true,
      "formula": "C(t) = (D/V)·e<sup>−kt</sup>, C₀ = D/V",
      "formulaNote": "D başlangıçta dolaşıma geçen miktar, V sabit görünür hacim. Anlık giriş, hızlı dağılım ve birinci derece uzaklaştırma varsayılıyor."
    },
    {
      "heading": "Giriş ile çıkış aynı anda sürerse",
      "body": "Bir madde bağırsaktan kana geçerken vücut onu uzaklaştırmaya başlamış olabilir. Giriş daha hızlıyken derişim yükselir. İki hız eşitlendiğinde eğri tepeye ulaşabilir. Düşüş sırasında da kana giriş sürebilir.",
      "more": "Son eğim neden yanıltabilir?",
      "further": [
        "Emilim çok yavaşsa geç saatlerdeki eğimi kana giriş süreci belirleyebilir. Aynı madde için farklı giriş yollarından elde edilmiş eğriler bu olasılığı sınamaya yardım eder. Bu davranışa farmakokinetikte <em>flip-flop</em> denir."
      ],
      "advancedFormula": true,
      "formula": "C(t) = F·D·k<sub>a</sub> / [V(k<sub>a</sub> − k)] · (e<sup>−kt</sup> − e<sup>−k<sub>a</sub>t</sup>)",
      "formulaNote": "D başlangıç miktarı, F dolaşıma değişmeden ulaşan pay, kₐ emilim ve k uzaklaştırma hız sabitleridir. Buradaki ifade kₐ ile k farklı olduğunda geçerlidir."
    },
    {
      "heading": "Her aralıkta biraz kalırsa",
      "body": "Bir kaptaki miktar 8 birimden 4’e düşsün. Şimdi aynı kaba 8 birim daha girerse toplam 12 olur. Her yarı ömürde aynı olay tekrarlanırsa tepeler 8, 12, 14, 15 diye ilerler. Neden giderek daha az yükseliyorlar?",
      "more": "Kararlı durumda ne sabit kalır?",
      "further": [
        "Kaba bir defada 8 birim giriyor. Tepedeki miktar 16 birime yaklaşınca her aralıkta uzaklaşan miktar da 8’e yaklaşıyor. Düzenli aralıklarla girişte tepeler ve dipler ayrı ayrı sabit birer değere yaklaşır. Kesintisiz sabit girişte tek bir düzey görülebilir."
      ],
      "advancedFormula": true,
      "formula": "M<sub>sonraki</sub> = q · M + D, M<sub>sınır</sub> = D / (1 − q)",
      "formulaNote": "M her eklemeden hemen sonraki miktar. Her aralıkta kalan pay q, eklenen miktar D. Bu örnekte q = 1/2 ve D = 8."
    },
    {
      "heading": "Yarı ömür ne zaman değişir?",
      "body": "Uzaklaştırma kapasitesi sınırlıysa yüksek derişimlerde aynı sürede yaklaşık aynı <strong>miktar</strong> azalabilir. Bu durumda 32’den 16’ya inmek 16’dan 8’e inmekten uzun sürebilir. Ardışık yarılanmaları ölçerek bunu sınayabilirsin.",
      "more": "Doyma ile dağılımı ayırmak",
      "further": [
        "Yüksek derişimde uzaklaştırma hızı bir üst sınıra yaklaşabilir. Düşük derişimdeyse yaklaşık olarak derişimle orantılıdır. Öte yandan iki bölmeli bir modelde de eğim zamanla değişir. Tek bir eğriye bakarak mekanizmayı kesinleştirmek güçtür."
      ],
      "advancedFormula": true,
      "formula": "dC/dt = −V<sub>max</sub>·C/(K<sub>m</sub> + C), t<sub>yarı</sub> = (C/2 + K<sub>m</sub>·ln 2)/V<sub>max</sub>",
      "formulaNote": "C başlangıç derişimi, Vₘₐₓ birim zamandaki en büyük derişim azalması, Kₘ ise hızın bu üst sınırın yarısına ulaştığı derişim. İkinci eşitlikteki C, yarılanmanın başladığı değerdir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#iz-atolyesi\">İki başlangıcın cetvelini değiştir.</a> Aşağıdaki modellerde İlaç A ve bütün sayılar kurmacadır. Grafikler kişisel ilaç kullanımına yön vermez.",
    "experiments": [
      {
        "title": "Başlangıcı değiştirince hangi oran korunur?",
        "predict": "Aynı anda iki miktarın oranı iki ise bir yarı ömür sonra oran kaç olur?",
        "do": "İki başlangıcın çiziminde süreyi iki yarı ömre getir. Her başlangıcı %100 say. Sonra ilk grafikte kalan yüzdeyi bul.",
        "observe": "Çizgiler birimleri gösterirken iki farklı yükseklik var. Yüzdelere geçince iki sütunda da %25 görünüyor mu?",
        "explain": "Yüzde hesabında her sütunu kendi başlangıcına böldün. Paylar eşitken bile birim cinsinden miktarlar iki kat farklı olabilir.",
        "id": "deney-doz-iki-katina-cikinca-ne-degisir"
      },
      {
        "title": "Tepeyi hangi süreç geciktirdi?",
        "predict": "Emilim yavaşlarsa grafikteki tepe daha erken mi görünür?",
        "do": "Ağızdan alım çizimindeki yavaş ve hızlı emilim örneklerini karşılaştır. Son kısımların eğimine de bak.",
        "observe": "Tepe zamanını ve geç saatlerdeki eğimi karşılaştır. Hangi eğride tepe sağa kaydı?",
        "explain": "Yavaş emilim girişin daha uzun sürmesine yol açıyor. Son kısımdaki yatık eğim tek başına vücudun daha yavaş uzaklaştırma yaptığını göstermez.",
        "id": "deney-flip-flop-inis-egimi-kimi-gosteriyor"
      },
      {
        "title": "Dengeye yaklaşan tepeler",
        "predict": "Düzenli aralıklarla yeni madde girerken tepe değerleri sonsuza kadar artar mı?",
        "do": "Tekrarlı giriş grafiğindeki ardışık tepeleri ve aralarındaki çukurları ayrı ayrı izle. İlk iki tepe arasındaki farkı son ikiyle karşılaştır.",
        "observe": "Artış küçülürken tepe ile hemen ardından gelen çukur arasındaki fark da kayboluyor mu?",
        "explain": "Her aralıkta kalan pay birden küçük. Önceki girişlerden kalan katkılar geometrik bir dizi oluşturur. Bu yüzden üst ve alt sınırlar ayrı ayrı belirginleşir.",
        "id": "deney-kararli-duruma-kacinci-dozda-varilir"
      },
      {
        "title": "Yarılanma aralıklarını sırala",
        "predict": "Her ardışık yarılanma aynı süreyi gerektirir mi?",
        "do": "İki bölme ve doyma bölümünde ardışık yarılanma tablosunun ilk ve son satırlarını karşılaştır. Doğrusal modelin sürelerini yanına yaz.",
        "observe": "Hangi sütunda süreler birbirine yakın, hangisinde ilk yarılanma daha uzun?",
        "explain": "Doygunluğa yakınken hız pek değişmez. Başta uzaklaşması gereken miktar daha büyük olduğu için ilk yarılanma daha uzun sürebilir.",
        "id": "deney-doyan-enzimde-yarilanma-suresi"
      }
    ]
  },
  "wow": [
    {
      "title": "Tam ortada neden on iki kalmadı?",
      "body": "16 ile 8’in aritmetik ortalaması 12. Oysa yarı ömrün yarısı geçtiğinde kalan miktar yaklaşık 11,31. Her iki yarım aralıkta da o aralığın başındaki miktarın aynı oranı kalır. Bu oran kendisiyle çarpıldığında 1/2 veren 1/√2 sayısıdır. Kesikli doğruyla eğri arasındaki küçük aralık bu iki hesabın farkı."
    },
    {
      "title": "Düz çizgiye dönüşen eğri",
      "body": "32, 16, 8 ve 4 sayılarının ikinin kaçıncı kuvveti olduğuna bak. 5, 4, 3, 2 elde edersin. Düşey eksene bu sayıları yerleştirince eşit zaman adımlarında birer basamak inersin. Yarı logaritmik grafiğin düzleşmesinin sırrı bu."
    },
    {
      "title": "Ölçülemeyen bir iz",
      "body": "Bir cihaz 1 birimin altındaki miktarları ayırt edemiyorsa 0,8 ile 0,1 aynı uyarıyı verebilir. Cihazın algılama sınırını bilmeden o uyarıdan sıfır sonucunu çıkaramazsın."
    }
  ],
  "worked": {
    "title": "Tek bir ölçümden geriye gitmek",
    "prompt": "İki kayıt da aynı anda başladı. Birinde 32, ötekinde 16 birim vardı. Cihaz tam iki yarı ömür sonra 4 birim gösteriyor. Hangi kaydı okuyorsun?",
    "steps": [
      "Son ölçümden bir yarı ömür geriye git. Dörde inmek için bir önceki değerin 8 olması gerekir.",
      "Bir kez daha geriye git. 8’in iki katı 16. Bu, küçük başlangıçlı kayıt.",
      "Öteki kaydı ileriye doğru kontrol et. 32 önce 16’ya, sonra 8’e düşer. Dörde inmesi için bir yarı ömür daha gerekir."
    ],
    "result": "Dört birim, küçük başlangıcın dörtte biri, büyüğün sekizde biri. Aynı değeri hangi kayıtla eşleştireceğini geçen süre belirledi."
  },
  "misconceptions": [
    {
      "myth": "İki yarı ömür sonra ilk miktarın tamamı kaybolur.",
      "truth": "İkinci aralıkta başlayan miktar daha küçüktür. Önce yarısı, ardından bu yarının yarısı kalır. Başlangıcın dörtte birini hâlâ ölçebilirsin."
    },
    {
      "myth": "Plazma derişimi düştüyse madde vücuttan çıkmıştır.",
      "truth": "Madde kandan dokuya geçmiş de olabilir. Toplam miktarı plazmadaki ölçümle ilişkilendirmek için dağılım hakkında bilgiye ihtiyacın var."
    },
    {
      "myth": "Kararlı durumda grafikte dalga kalmaz.",
      "truth": "Aralıklı girişte her çevrimin tepe ve dip değerleri tekrarlanabilir. Aynı çevrim içinde derişim değişmeye devam eder."
    }
  ],
  "glossary": [
    {
      "term": "Farmakokinetik",
      "definition": "Vücudun bir maddeyi nasıl emdiğini, dağıttığını, dönüştürdüğünü ve uzaklaştırdığını zaman içinde inceleyen alan."
    },
    {
      "term": "Görünür dağılım hacmi (V)",
      "definition": "Vücuttaki toplam miktarın plazmadaki derişime oranı. Modelde hacim birimiyle ifade edilir."
    },
    {
      "term": "Klerens (CL)",
      "definition": "Uzaklaştırma hızının plazma derişimine oranı. Birimi hacim bölü zamandır."
    },
    {
      "term": "Yarılanma süresi (t½)",
      "definition": "İzlenen miktarın ya da derişimin başlangıçtaki değerinin yarısına inmesi için geçen süre."
    },
    {
      "term": "AUC",
      "definition": "Derişim ile zaman eğrisinin altındaki alan. İncelenen zaman boyunca toplam maruziyeti özetler."
    },
    {
      "term": "Biyoyararlanım (F)",
      "definition": "Verilen maddenin dolaşıma değişmeden ulaşan payı."
    },
    {
      "term": "Kararlı durum",
      "definition": "Bir çevrim boyunca giren ve uzaklaşan miktarların eşitlendiği, derişim örüntüsünün tekrarlandığı durum."
    },
    {
      "term": "Michaelis–Menten atılımı",
      "definition": "Derişim arttıkça uzaklaştırma hızının bir üst sınıra yaklaştığı model."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Tek bölmeli doğrusal modelde klerens (CL), görünür hacim (V) ile hız sabitinin (k) çarpımıdır. Yarı ömür de ln(2) × V / CL olur. V ile CL birlikte iki katına çıkarsa yarı ömür korunur. Yalnız yarı ömrünü bildiğin bir eğriden bu iki özelliği ayrı ayrı bulamazsın.",
      "Anlık girişte dolaşıma geçen miktar D ise eğrinin altındaki toplam alan D / CL olur. Böylece başlangıç derişimiyle toplam alan birbirinden farklı iki ipucu verir. Ölçümlerde gürültü varken iki ipucunun ne kadar değiştiğini veriden k ve V bölümünde görebilirsin."
    ],
    "topics": [
      "Birinci mertebeden doğrusal diferansiyel denklemler",
      "Doğrusal sistemler ve özdeğerler",
      "Runge–Kutta (RK4) sayısal çözümü",
      "Michaelis–Menten kinetiği",
      "Log-doğrusal en küçük kareler",
      "Bölmesiz analiz ve popülasyon farmakokinetiği",
      "Fizyoloji temelli farmakokinetik modeller"
    ]
  },
  "quiz": [
    {
      "question": "16 birimle başlayan iz iki buçuk yarı ömür sonra hangi aralıktadır?",
      "options": [
        "4 ile 8 arasında",
        "2 ile 4 arasında",
        "0 ile 2 arasında"
      ],
      "answer": 1,
      "explanation": "İki yarı ömürde 4, üç yarı ömürde 2 kalır. İki buçukta bu iki sınırın arasında olmalısın. Sürgüyü 2,5’e getirip kontrol et."
    },
    {
      "question": "Kalan pay iki kayıtta da %25. Hangi cümle kesinlikle doğru?",
      "options": [
        "İki kayıtta da 4 birim kaldı.",
        "Başlangıç miktarları eşitti.",
        "İki kayıtta da başlangıç miktarının dörtte biri kaldı."
      ],
      "answer": 2,
      "explanation": "Yüzde sana başlangıca göre kalan payı verir. Miktarı bulmak için her kaydın başlangıç değerini de bilmen gerekir."
    },
    {
      "question": "Bir madde kana girmeye devam ederken plazma derişimi düşüyor. Sabit hacimli tek bölmeli modelde bu nasıl mümkün?",
      "options": [
        "Çıkış hızı giriş hızını geçti.",
        "Giriş hızı daha büyük.",
        "İki hız eşit."
      ],
      "answer": 0,
      "explanation": "Sabit hacimde derişim toplam miktarla birlikte değişir. Uzaklaştırılan miktar girenden fazlaysa derişim azalır."
    }
  ],
  "next": [
    {
      "href": "enzim-kinetigi.html",
      "title": "Enzim Kinetiği Laboratuvarı",
      "why": "Bir hızın üst sınıra yaklaşması enzim eğrisinde nasıl görünür?"
    },
    {
      "href": "diferansiyel-denklemler.html",
      "title": "Diferansiyel Denklemler ve Dinamik Sistemler: Yön Alanından Rezonansa",
      "why": "Bir anda ölçtüğün değişim hızından eğrinin tamamına nasıl ulaşırsın?"
    },
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma: Rastlantıdan Doğan Yasa",
      "why": "Aynı yarılanma yasası rastlantısal bozunmada nasıl ortaya çıkar?"
    },
    {
      "href": "regresyon-ve-korelasyon.html",
      "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      "why": "Gürültülü ölçümlere bir doğru uydurunca eğime ne kadar güvenebilirsin?"
    }
  ],
  "sources": [
    {
      "title": "StatPearls · Pharmacokinetics",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK557744/",
      "note": "Emilim, dağılım, klerens ve yarılanma süresi arasındaki bağı açıklayan başvuru metni."
    },
    {
      "title": "NCBI Bookshelf · Birinci ve sıfırıncı derece kinetik",
      "url": "https://www.ncbi.nlm.nih.gov/sites/books/NBK499866/",
      "note": "Sabit oranda ve sabit miktarda azalmanın farkı ile birinci derece modelde sabit yarı ömür."
    },
    {
      "title": "Application of Pharmacokinetic-Pharmacodynamic Modeling in Drug Delivery",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7348046/",
      "note": "Emilimin yavaş kaldığı durumda son eğimin yorumlanmasını ele alan derleme."
    },
    {
      "title": "FDA · Fizyolojiye Dayalı Farmakokinetik Analizler",
      "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/physiologically-based-pharmacokinetic-analyses-format-and-content-guidance-industry",
      "note": "Kurumun yayımladığı kılavuz. Bir modelin varsayımlarının, parametrelerinin ve doğrulama sonuçlarının nasıl belgelenmesini istediğini gösterir (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki katıyla başlarsan dört birime inmek iki kat mı sürer?",
    "intro": "Bir izleyici maddenin miktarını eşit aralıklarla ölçüyorsun. İlk kayıtta 16, sonra 8, sonra 4 birim var. Başka bir kayıt 32 ile başlıyor. Onun ilk yarılanmasından sonra hangi sayılar sana tanıdık gelecek?",
    "lens": "Sarı çizgi dört birimi gösteriyor. İlk kez ona değdiğin anı bul. Başlangıcı değiştirip aynı ana dön. Sağdaki çubuklarda hangi pay kaldı?",
    "practice": "Aynı saatte iki kaydı oku",
    "takeaway": "Her yarı ömürde o anda kalanın yarısı gider. Başlangıcı iki katına çıkarınca eski başlangıca dönmek bir yarı ömür sürer. Kandaki bir ölçümü yorumlarken de önce neyi ölçtüğünü ve kana hâlâ madde girip girmediğini sor."
  }
};
