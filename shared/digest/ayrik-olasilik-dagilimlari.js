window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ayrik-olasilik-dagilimlari"] = {
  "slug": "ayrik-olasilik-dagilimlari",
  "title": "Ayrık Olasılık: Binom, Poisson ve Geometrik",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "Dört atışta tam iki yazı gelmesiyle ilk yazının ikinci atışta gelmesini ayır. Aynı kartları farklı olasılıklarla yeniden tart.",
  "hook": "Bir atış daha yaparsan tam iki yazı görme şansın artar mı? Bir arkadaşın adil bir parayı üç kez, sen dört kez atacaksın. İkiniz de tam iki yazı gelirse kazanıyorsunuz. Arkadaşın ilk üç atışta kazandıysa bir kez daha atmayı göze almalı mıydı? Şimdi oyuna başlamadan önceki şansınızı düşün.",
  "predict": "Seçtiğin atış sayısında tam iki sarı nokta taşıyan kaç şerit var? Bütün şeritlerin ne kadarını oluştururlar?",
  "transfer": {
    "prompt": "Her turda sıfırlanan bir oyunda yıldız çıkma olasılığı 1/4 ve turlar birbirinden bağımsız. Dört turda tam bir yıldız çıkmasıyla ilk yıldızın dördüncü turda çıkması aynı olay mı?",
    "answer": "İlk yıldız dördüncü turda çıkarsa önce üç kez yıldızsız sonuç gelmeli. Bu tek sıranın olasılığı 27/256. Dört turda tam bir yıldız için yıldızın yerini dört farklı biçimde seçebilirim. Olasılık dört katına, 108/256’ya çıkar."
  },
  "bigIdea": "Bir <strong>ayrık dağılım</strong>, bir sayının alabileceği her değerin olasılığını gösterir. Aynı dört atış için “Kaç yazı geldi?” ve “İlk yazı kaçıncı atışta geldi?” diye sorabilirsin. Saymaya başlamadan önce hangi soruya yanıt aradığını seç.",
  "story": [
    "Üçüncü atışın sonunda iki yazın var. Oyunu şimdi bitirirsen kazandın. Bir atış daha yaparsan ancak tura ile kazanabilirsin. O anda dördüncü atış sana riskli görünüyor. Aynı masada yalnız bir yazısı olan arkadaşın açısından düşün. Son atış, onun kazanabilmesi için kalan tek fırsat.",
    "Oyunun başındaki olasılığı hesaplarken iki oyuncunun durumunu da gözetmek gerekir. Fazladan atış, iki yazıya ulaşmış oyuncuların bir kısmını hedeften uzaklaştırır. Bir yazıda kalmış oyuncuların bir kısmını da hedefe getirir. Adil parada üç atıştan dörde geçerken bu iki grup birbirini tam olarak dengeler.",
    "Bu denge her atış sayısında korunmaz. Dördüncü atıştan sonra beşinciyi eklersen iki yazı gelmenin on yolu olur. Toplam otuz iki sıra içinde payları %31,25’e iner. Uygun sıraların sayısı artarken oyunu kazanma olasılığın azaldı."
  ],
  "core": [
    {
      "heading": "Bir sıra mı, bir olay mı?",
      "body": "Dört atışta YYTT belirli bir sıradır. Y yazı, T tura anlamına gelsin. “Tam iki yazı” birden çok sırayı kapsayan bir olaydır. TYTY de YYTT de bu olaya uyar. “İlk yazı ikinci atışta” dersen bu ikisinden yalnız TYTY kalır.",
      "more": "Bir olayın olasılığını bulmak için birbirini dışlayan uygun sıraların olasılıklarını topla. Sıraların hepsi eş olasılıklıysa bu işlem uygun sıra sayısını toplam sıra sayısına bölmeye dönüşür.",
      "further": "Bir atışın sonucu sonraki atışın olasılığını değiştirmiyorsa ve bütün atışlar birbirinden bağımsızsa belirli bir sıranın olasılığını tek tek atışların olasılıklarını çarparak bulursun.",
      "advancedFormula": false
    },
    {
      "heading": "Binom ile başarıları say",
      "body": "Deneme sayısını baştan seç. Her denemede yazı olasılığı aynı olsun ve denemeler birbirinden bağımsız olsun. Yazıya “başarı” adını verirsen başarı sayısının dağılımı <strong>binom</strong> dağılımıdır. Dört atışta sıfırdan dörde kadar beş farklı sayı görebilirsin.",
      "more": "Tam iki yazı için ilk yazının yerini seçmenin dört, diğerinin yerini seçmenin üç yolu var. Seçtiğin iki yeri ters sırayla da seçebilirdin. Aynı ikiliyi iki kez saydığından 4 × 3’ü ikiye böl.",
      "further": "Başarı sayısının beklenen değeri np, varyansı np(1 − p) olur. Olasılık kütle fonksiyonu tam k başarıya ait çubuğu verir. En çok k başarı için sıfırdan k’ya kadar çubukların değerlerini topla.",
      "formula": "P(X = k) = C(n, k) p<sup>k</sup> (1 − p)<sup>n − k</sup>",
      "formulaNote": "C(n, k) başarıların kaç farklı biçimde yerleşebileceğini söyler. Geri kalan çarpanlar bu sıralardan birinin olasılığını verir.",
      "advancedFormula": true
    },
    {
      "heading": "İlk yazıda dur",
      "body": "İlk yazıyı görene kadar atmaya devam edersen deneme sayısını başta bilmiyorsun. İlk yazının ikinci atışta gelmesi için önce tura, sonra yazı gelmeli. Bundan sonra ne olacağı sorunun yanıtını değiştirmez.",
      "more": "Sabit başarı olasılığıyla bağımsız denemelerde ilk başarıya kadarki deneme sayısı geometrik dağılıma uyar. Burada başarılı atışı da sayıyoruz. En küçük değer 1’dir.",
      "further": "Beş tura gördükten sonra ilk yazı için ortalama kaç atış daha beklersin? Bağımsız adil atışlarda yine iki. Belleksizlik, bundan sonraki bekleyişe ilişkindir. Geçen beş atışı toplamdan silmez.",
      "formula": "P(X = k) = (1 − p)<sup>k − 1</sup> p",
      "formulaNote": "İlk k − 1 denemenin tümü başarısız olur, k. denemede ilk başarı gelir. Beklenen deneme sayısı 1/p olur.",
      "advancedFormula": true
    },
    {
      "heading": "Süreyi sabitle, gelişleri say",
      "body": "Bir dakika boyunca gişeye kaç kişi geldiğini kaydet. Dakikadaki ortalama geliş sayısı üçse bir dakikada hiç kimsenin gelmemesi de beş kişinin gelmesi de mümkündür. Poisson modelinde sayının önceden belirlenmiş bir üst sınırı yoktur.",
      "more": "Geliş hızını sabit kabul ediyoruz. Örtüşmeyen aralıklardaki sayılar birbirinden bağımsız. Çok kısa bir anda iki ya da daha fazla gelişin olasılığı tek bir gelişe kıyasla ihmal edilecek kadar küçük. Bir otobüsten birden inen kalabalık bu varsayımları zorlar.",
      "further": "Dakikayı n eşit parçaya bölüp her birine λ/n geliş olasılığı verirsen binom modeli kurarsın. λ sabitken n artarsa aynı aralıkta birden çok geliş olasılığının etkisi azalır. Binom dağılımı Poisson dağılımına yaklaşır.",
      "formula": "P(X = k) = e<sup>−λ</sup> λ<sup>k</sup> / k!",
      "formulaNote": "λ seçilen süredeki ortalama sayıdır. Poisson modelinde varyans da λ’dır. Yüz denemelik binom modelinde ise varyans λ(1 − λ/100) olur.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#binom-yedi-atolyesi'>On atışta yedi yazı için tahminini kaydet</a>. Her deneyde neyi saydığını, hangi sayının sabit kaldığını ve sonucu neyle karşılaştırdığını belirt.",
    "experiments": [
      {
        "title": "On atışta yedi yazı",
        "id": "deney-yedi-yazi-icgudu-ile-kombinatorik",
        "predict": "On adil atışta tam yedi yazının olasılığı %2’ye mi, %12’ye mi daha yakındır?",
        "do": "Tahminini kaydettikten sonra modelin verdiği olasılığı 50.000 tekrarda ölçülen oranla karşılaştır.",
        "observe": "Yedi yazının yerini 120 biçimde seçebilirsin. Toplam 1.024 sırada bu, yaklaşık %11,72 eder. Benzetimde gözlenen oran biraz farklı olabilir.",
        "explain": "120 uygun sıra bütün olası sıralar içinden tek tek sayıldı. Benzetim bu olasılığı sınırlı sayıda tekrar üzerinden tahmin ediyor."
      },
      {
        "title": "Aynı ortalamada yayılım",
        "id": "deney-poisson-ile-binom-siniri",
        "predict": "Poisson ve yüz denemelik binom modellerinin ortalamaları eşitse varyansları da eşit mi?",
        "do": "Poisson bölümünde λ ve k değerlerini önce 3, sonra 20 yap. İki model için altta yazan varyansları oku.",
        "observe": "İlk durumda varyanslar 3 ve 2,91. İkinci durumda 20 ve 16. Aralarındaki fark 0,09’dan 4’e çıktı.",
        "explain": "Deneme sayısı sabitken binom varyansı λ(1 − λ/100) olur. Poisson varyansıyla farkı λ²/100’dür."
      },
      {
        "title": "Üç atış daha beklemek",
        "id": "deney-geometrik-belleksizlik-sinamasi",
        "predict": "Önceki beş atışta hiç yazı gelmediyse gelecek üç atışın da tura gelme olasılığı değişir mi?",
        "do": "Geometrik bölümünde p değerini %50, ileriye dönük ek deneme sayısını 3 yap. Önceki başarısızlık sayısını 0’dan 5’e çıkar.",
        "observe": "İki durumda da üç tura daha gelme olasılığı 1/8. Ekrandaki koşullu ve koşulsuz değerler birbirine eşit.",
        "explain": "Her yeni atışta tura olasılığı 1/2. Üç bağımsız turanın olasılığı 1/2 × 1/2 × 1/2 = 1/8."
      },
      {
        "title": "Yazı ile turayı değiştir",
        "id": "deney-p-degisince-binom-sekli",
        "predict": "On atışta yazı olasılığı %20 iken iki yazı ile %80 iken sekiz yazının olasılıkları aynı mı?",
        "do": "Binom bölümünde n değerini 10’da tut. Önce p = %20 ve k = 2, sonra p = %80 ve k = 8 için çubukları oku.",
        "observe": "İki seçili çubuğun olasılığı yaklaşık %30,20. Dağılımların tepeleri karşılıklı yerlerde.",
        "explain": "İki yazı sekiz tura demektir. Her sırada Y ile T’yi değiştirirsen öteki modelde aynı olasılığa sahip bir sıra elde edersin."
      }
    ]
  },
  "wow": [
    {
      "title": "Yazı daha olası, tam iki yazı daha zor",
      "body": "Yazı olasılığını %50’den %75’e çıkardığında tam iki yazıya ait kartlar değişmez. Bu kez üç ve dört yazılı kartlar toplam olasılıktan daha büyük pay alır."
    },
    {
      "title": "Beşinci atış",
      "body": "Dört atışta kazandıran altı sıra vardı. Beş atışta on sıra kazanır. Kazandıran seçenek sayısı artarken oran 6/16’dan 10/32’ye düşer."
    },
    {
      "title": "Sıfırın olasılığı",
      "body": "Dakikada ortalama üç geliş olan Poisson modelinde bir dakika kimsenin gelmemesi yaklaşık %5 olasılıkla karşılaşacağın bir durumdur."
    }
  ],
  "worked": {
    "title": "Fazladan atış kime yaradı?",
    "prompt": "Üç adil ve bağımsız atışta tam iki yazı gelme olasılığı 3/8. Dördüncü atıştan sonra kazananları iki grupta sayarsan hangi sonucu bulursun?",
    "steps": [
      "Üç atışta YYT, YTY, TYY kazanır. Dördüncü atış tura gelirse bu üç sıra da tam iki yazıda kalır.",
      "Üç atışta tek yazı bulunan YTT, TYT, TTY sıralarına bak. Dördüncü atış yazı gelirse bu üçü de kazanır.",
      "İlk grupta son harf T, ikinci grupta son harf Y. Hiçbir sırayı iki kez saymadın. Toplam 3 + 3 = 6 sıra var.",
      "Her üçlü sıra iki farklı biçimde biter. Olası sıra sayısı 8’den 16’ya çıkar. 6/16 = 3/8 = %37,5."
    ],
    "result": "Üç atıştan dörde geçerken kazandıran sıra sayısı ve toplam sıra sayısı birlikte iki katına çıktı. Animasyonda ilk atışa, burada son atışa göre grupladın. İki yol da aynı altı sırayı sayıyor."
  },
  "misconceptions": [
    {
      "myth": "Dört atışta beş sayım sonucu varsa her birinin olasılığı %20’dir.",
      "truth": "Sıfır yazı için tek sıra, iki yazı için altı sıra var. Adil parayla bu iki olayın olasılıkları altı kat farklı."
    },
    {
      "myth": "Geometrik dağılımda ortalama iki atışta başarı varsa ilk iki atışta başarı kesindir.",
      "truth": "Adil parayla ilk iki atışın da tura gelme olasılığı 1/4. Ortalama bekleme süresi bir üst sınır koymaz."
    },
    {
      "myth": "Dakikadaki sayıyı bilirsem Poisson varsayımları sağlanmıştır.",
      "truth": "Ortalamanın yanında hızın zamanla değişimini ve gelişlerin gruplar hâlinde olup olmadığını da incele."
    }
  ],
  "glossary": [
    {
      "term": "Binom dağılımı",
      "definition": "Sabit sayıda bağımsız, eş başarı olasılıklı denemede başarı sayısının dağılımı."
    },
    {
      "term": "Poisson dağılımı",
      "definition": "Ortalaması ve varyansı λ olan, sıfırdan başlayan tam sayı değerli dağılım."
    },
    {
      "term": "Geometrik dağılım (ilk başarı)",
      "definition": "Bağımsız denemelerde başarı olasılığı sabitken ilk başarıya kadar gereken deneme sayısının dağılımı."
    },
    {
      "term": "Belleksizlik",
      "definition": "Henüz başarı görülmemişken kalan bekleme süresinin ilk baştakiyle aynı dağılıma uyması."
    },
    {
      "term": "Olasılık kütle fonksiyonu (pmf)",
      "definition": "Her ayrık değerin tek başına gerçekleşme olasılığını veren fonksiyon."
    },
    {
      "term": "Birikimli dağılım (cdf)",
      "definition": "Seçilen değere eşit ya da daha küçük bir sonuç elde etme olasılığını veren fonksiyon."
    },
    {
      "term": "Binom–Poisson sınırı",
      "definition": "Beklenen başarı sayısı sabitken deneme sayısı arttıkça binom dağılımının Poisson dağılımına yaklaşması."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Aynı dört atıştan başarı sayısını, ilk başarının zamanını ya da en uzun tura dizisinin uzunluğunu çıkarabilirsin. Her biri atış sırasından bir sayı üreten farklı bir rastgele değişkendir.",
      "Bir sayım modelini karşılaştırırken yalnız ortalamasını değil varyansını da incele. Gerçek sayımlardaki varyans ortalamanın çok üstündeyse günün farklı saatlerindeki geliş hızlarının karışıp karışmadığını sorgula."
    ],
    "topics": [
      "Moment üreten fonksiyonlar",
      "Negatif binom (başarısızlık sayısı)",
      "Poisson süreçleri ve üstel bekleme",
      "Kalite kontrol ve p-chart",
      "Merkezi limit ve normal yaklaşım",
      "Hipotez testleri (oran ve sayım)"
    ]
  },
  "quiz": [
    {
      "question": "Dört atışta ilk yazının ikinci atışta gelmesine hangi sıra uyar?",
      "options": [
        "YTTT",
        "TTYY",
        "TYYY"
      ],
      "answer": 2,
      "explanation": "İlk atış tura, ikincisi yazı olmalı. Son iki atışın ne geldiğine bakman gerekmez."
    },
    {
      "question": "Yazı olasılığı %75. Dört atışta tam iki yazıya uyan altı sıra var. Neden 6/16 diyemezsin?",
      "options": [
        "Sıraların tamamı eş olasılıklı değil.",
        "Sıraların sayısı artık on altı değil.",
        "İki yazıya uyan sıralar arttı."
      ],
      "answer": 0,
      "explanation": "Aynı kartları kullanıyorsun ama iki yazı ve iki turalı her kartın olasılığı 9/256 oldu."
    },
    {
      "question": "Sabit hızla bağımsız gelişler olan bir gişede bir dakikadaki geliş sayısına hangi model uygundur?",
      "options": [
        "Geometrik",
        "Poisson",
        "Dört atışlı binom"
      ],
      "answer": 1,
      "explanation": "Zaman aralığı belli, geliş sayısı önceden sınırlı değil. Ayrı aralıklardaki sayımlar bağımsız."
    }
  ],
  "next": [
    {
      "href": "kombinatorik-ve-sayma.html",
      "title": "Kombinatorik ve Sayma: Seçimler, Güvercin Yuvası, İçerme–Dışlama ve Catalan",
      "why": "Bir seçimin kaç farklı sırayla sayıldığını araştır."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım ve Merkezi Limit Teoremi",
      "why": "Çok sayıda denemede başarı sayılarının neden bir merkezin çevresinde toplandığını gör."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Bir olayın gerçekleştiğini öğrenince hangi sıraların hâlâ mümkün olduğunu bul."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Ölçülen başarı oranındaki sapmayı nasıl yorumlayabileceğini incele."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Introductory Statistics 2e",
      "url": "https://openstax.org/details/books/introductory-statistics-2e",
      "note": "Binom, Poisson ve geometrik dağılım bölümleri; açık ders kitabı (İngilizce)."
    },
    {
      "title": "MIT OCW 18.05 · Discrete Random Variables",
      "url": "https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/resources/mit18_05_s22_class04-prep-a_pdf/",
      "note": "4a ders notunda olasılık kütle fonksiyonu, binom ve geometrik dağılımlar örneklerle kuruluyor (İngilizce)."
    },
    {
      "title": "Wikipedia · Poisson dağılımı",
      "url": "https://en.wikipedia.org/wiki/Poisson_distribution",
      "note": "Tanım, binom limiti ve uygulama alanları (İngilizce)."
    },
    {
      "title": "NIST/SEMATECH · Binomial Distribution",
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda366i.htm",
      "note": "Tam k başarının olasılığını veren formül ile k’ya kadar olan olasılıkların toplamı. Kalite kontrol örneğindeki iki hesabı karşılaştırabilirsin (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Dört atış": {
      "at": 500,
      "question": "İlk atışı tura olanlardan üçü hedefe ulaştı. Üst sırada ilk sarı noktadan sonra yalnız bir sarı daha taşıyan kaç şerit var?",
      "description": "İlk sekiz şerit yerini buldu. Kesikli çizginin altındaki üç şeritte de ilk işaret mavi. Şimdi diğer sekiz şerit gelecek."
    },
    "Üç atış": {
      "at": 500,
      "question": "Kesikli çizginin altında yalnız bir şerit var. İlk atışı yazı olan dört şeritten hangileri onun yanına gelecek?",
      "description": "Tura, yazı, yazı şeridi iki yazı sütununa indi. Bekleyen dört sıranın her birinde ilk yazı zaten var."
    }
  },
  "reading": {
    "question": "Bir atış daha yaparsan tam iki yazı görme şansın artar mı?",
    "intro": "Bir arkadaşın adil bir parayı üç kez, sen dört kez atacaksın. İkiniz de tam iki yazı gelirse kazanıyorsunuz. Arkadaşın ilk üç atışta kazandıysa bir kez daha atmayı göze almalı mıydı? Şimdi oyuna başlamadan önceki şansınızı düşün.",
    "lens": "Her şerit bir atış sırası. Sarı noktalar yazı, mavi kareler tura. İki yazı sütununda kesikli çizginin altına inen şeritlerin ilk atışına bak. Üstlerine kaç şerit daha gelecek?",
    "practice": "Hangi atışlar sonucu belirliyor?",
    "takeaway": "Sabit sayıda bağımsız denemede aynı olasılıkla gerçekleşen başarıları binom modeliyle sayarsın. İlk başarıya kadar beklersen geometrik dağılıma geçersin. Sabit süredeki gelişler için Poisson modelini kullanmadan önce hızın sabitliğini ve ayrı zaman aralıklarındaki sayıların bağımsızlığını sorgula."
  }
};
