window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["zipf-yasasi-ve-dil-istatistigi"] = {
  "predict": "İlk dört kartı 2, 1, 1 diye grupladın. Seçtiğin metinde beşinci kartı ekleyince hangi sayılar değişecek?",
  "transfer": {
    "prompt": "Bir sayımda “deniz” 20, “kıyı” 10, “yelken” 5, “rüzgâr” 5 kez geçmiş. Son iki sözcüğün sırasını değiştirirsen bütün sıra ve sıklık çarpımlarını 20 yapabilir misin? Hangi sırayı kanıt gösterirsin?",
    "answer": "Üçüncü sırada hangi sözcüğü seçersen seç 3 × 5 = 15 bulursun. Öteki üç çarpım 20’dir. Eşit sıklıktaki iki sözcüğün adını değiştirmek sayıları değiştirmez. Klasik kural üçüncü sıra için 20/3, yani yaklaşık 6,67 verirdi."
  },
  "slug": "zipf-yasasi-ve-dil-istatistigi",
  "title": "Zipf Yasası: Sözcüklerin Sıklığı, Sırası ve Maymunun Metni",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Altı sözcüğü sıklıklarına göre yığ. Eşitlikleri nasıl okuyacağını öğren, ardından binlerce sözcüklük metinlerde Zipf ilişkisinin hangi aralıkta geçerli olduğunu araştır.",
  "hook": "Bir metnin altı sözcükten oluştuğunu ve dört farklı sözcük kullandığını biliyorsun. En sık sözcüğü kaç kez göreceksin? Altı taşı bölüştür. İlk sırayı paylaşan iki yığın da kurabilir misin?",
  "bigIdea": "Bir sözcüğün <strong>sıklığı</strong>, metinde kaç kez geçtiğidir. Sözcükleri sıklıklarına göre dizince en sık kullanılanı ilk sıraya gelir. <strong>Zipf yasası</strong> birçok uzun metinde sıra numarası iki katına çıktığında sıklığın kabaca yarıya indiğini söyler.",
  "story": [
    "Bir şiirden bütün sözcükleri kesip masaya bıraktığını düşün. Hangi sözcüklerle kaç kez karşılaştığını artık kolayca sayabilirsin. Şiirin ilk dizesini bulmak ise zorlaştı. Sözcükleri sıklıklarına göre dizmek tekrarları görünür kılıyor, ama hangi sözcüğün hangisinden sonra geldiği bilgisini ortadan kaldırıyor.",
    "Düzeni ilk fark eden Zipf değildi. Fransız stenograf Jean-Baptiste Estoup 1916'da, E. Condon 1928'de sözcük sıklığıyla sıra arasındaki bu ilişkiyi kaydetmişti; Alman fizikçi Felix Auerbach ise 1913'te şehir nüfuslarında benzer bir ters orantı görmüştü. Ama düzeni bir yasa gibi savunan, adını ona veren Amerikalı dilbilimci George Kingsley Zipf oldu: <em>The Psycho-Biology of Language</em> (1935) ve <em>Human Behavior and the Principle of Least Effort</em> (1949). Zipf'e göre konuşan da dinleyen de anlaşmak için gerekenden fazla çaba harcamak istemez; az sayıda kısa ve çok kullanılan sözcükle geniş, seyrek bir dağarcık arasındaki denge bu eğriyi doğurur. Zipf, sık sözcüklerin kısa olduğunu da ileri sürdü; bugün buna <strong>kısalma yasası</strong> denir.",
    "Zipf'in açıklaması bir öneriydi, ölçülmüş bir mekanizma değil; ardından gelenler başka yollar denedi. Benoit Mandelbrot 1953'te sözcük sıklıklarını bilgi kuramıyla, iletilen bilgi başına maliyeti en aza indiren bir kodlamadan türetmeyi önerdi; eğriye bir kaydırma terimi ekleyen genelleme bugün Zipf–Mandelbrot yasası diye anılır. Herbert Simon 1955'te <em>Biometrika</em>'da \"zengin daha zengin olur\" türünden bir süreç önerdi: metne yeni sözcükler girer, eski sözcükler ise o ana kadarki sıklıklarıyla orantılı olarak yeniden kullanılır. Sonra en sert itiraz geldi: George A. Miller 1957'de boşlukla kesilen rastgele harf dizilerinin de Zipf benzeri bir eğri verdiğini gösterdi, Wentian Li 1992'de bunu matematiksel olarak ayrıntılandırdı. Bir maymun da yapabiliyorsa bu düzen dil hakkında ne söyler?",
    "Tartışma bugün de sürüyor ve ölçüm yöntemleri onun bir parçası oldu. Clauset, Shalizi ve Newman 2009'da log–log grafiğe en küçük kareler doğrusu çekmenin kuvvet yasası üslerini ciddi biçimde yanlış kestirebildiğini gösterip en çok olabilirlik ve uyum testleri önerdi. Ferrer-i-Cancho ve Elvevåg 2010'da üç istatistik testle, rastgele metinlerin sıra dağılımının gerçek metinlerinkiyle tutarsız olduğunu bildirdi; harf olasılıkları gerçek metinden alınsa bile. Piantadosi'nin 2014 incelemesi ise sıklık dağılımında klasik yasanın ötesinde güvenilir bir yapı bulunduğunu, sıra ile sıklığı aynı sayımlardan kestirmenin sahte bir düzen gösterebileceğini ve hiçbir açıklamanın bütün olguları tek başına karşılamadığını vurgular. Dağarcığın metinle büyümesini anlatan yasa da benzer bir kaderi paylaşır: Heaps'e (1978) mal edilir, ama Gustav Herdan 1960'ta öne sürmüştü."
  ],
  "core": [
    {
      "heading": "Neyi aynı sayacaksın?",
      "body": "“Kuş, kuş, kuşlar” üç <strong>kullanım</strong>. Büyük harf farkını ve virgülleri kaldırınca “kuş” ve “kuşlar” diye iki ayrı biçim, yani iki <strong>tür</strong> sayarsın. İkisini de “kuş” altında toplarsan tek tür kalır.",
      "formula": "biçim: 4770 tür · gövde: 2933 · ilk 5 harf: 3133 (Türkçe, N = 9473)",
      "formulaNote": "İlk birkaç harfi almak, sözcüğün sözlükteki biçimini güvenilir biçimde vermez. Sonuçları birkaç sözcüğü elle inceleyerek denetle.",
      "more": "Türkçe metinlerde ekleri çıkarırsan",
      "further": [
        "Ziya Paşa ve Ömer Seyfettin’in yazılarından oluşan metin toplamına <strong>derlem</strong> diyoruz. İlk 9.473 kullanımda Türkçe derlemde 4.770, Oscar Wilde’ın İngilizce öykülerinde 1.573 farklı biçim var.",
        "Yaklaşık gövdeleri sayınca Türkçe derlemde sayı 2.933’e düşer. Ek kesici “gözlerinden” biçimini “göz”e indirir ama “dedi”yi de “ded” yapar. Birkaç sözcüğü elle denetle. Yazar, dönem ve tür farkı iki derlem arasındaki uzaklığı da etkileyebilir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hangi sözcük yeni bir tür ekler?",
      "body": "“Kuş öter” ile iki tür saydın. “Kuş uçar” derken yalnız “uçar” yeni bir tür ekledi. Metnin tamamında bir kez geçen her türe <strong>hapaks</strong> denir. Bunların hepsi grafikte aynı yükseklikte durur.",
      "formula": "V(N) ≈ K · N<sup>β</sup>, 0 &lt; β &lt; 1",
      "formulaNote": "K ve β seçtiğin derlem ve ölçüm aralığına bağlıdır. Sözcükleri karıştırmak bütün metindeki tür sayısını korur. İlk bin sözcükteki tür sayısı ise değişebilir.",
      "more": "Heaps yasası ve dağarcığın büyümesi",
      "further": [
        "Her yeni kullanımda farklı türlerin sayısı ya bir artar ya da aynı kalır. Heaps yasası, uzun metinlerde bu toplamın nasıl büyüdüğünü yaklaşık olarak verir. N kullanım sayısı, V tür sayısıdır.",
        "Bu derlemde ölçülen β = 0,892 değeri geçerli kalırsa iki kat uzunlukta bir metinde yaklaşık 2<sup>0,892</sup> = 1,86 kat tür beklersin. Aynı metni kopyalayıp sonuna eklediğinde ise tek bir yeni tür bile gelmez.",
        "Sözcüklerin bağımsız çekildiği, sonsuz dağarcıklı bir modelde sıra olasılığı sıranın −α kuvvetiyle orantılı ve α birden büyükse büyüme üssü yaklaşık 1/α olur. Kısa bir sıra aralığından ölçülen üssü bu formüle doğrudan koyamazsın."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sıra numarası nereden geliyor?",
      "body": "“Kuş” ilk metinde 1, 3 ve 5 numaralı kartlarda. Sıklık tablosundaysa tek bir satırı var. Üç kez geçtiği için ilk sırada. Eşit sıklıktaki iki sözcüğü art arda yazabilirsin. Hangisini önce yazdığın sayıları değiştirmez.",
      "formula": "f(r) ≈ C · r<sup>−α</sup> &nbsp; ⇒ &nbsp; ln f(r) ≈ ln C − α ln r",
      "formulaNote": "r sıra numarasını, f o sıradaki sıklığı gösterir. α yaklaşık 1 ise sırayla sıklığın çarpımı seçtiğin aralıkta kabaca sabit kalır. Altı sözcük bu düzeni sınamak için çok azdır.",
      "more": "Grafikteki eğim nasıl okunur?",
      "further": [
        "Sıra numarasını r, o sıradaki sıklığı f ile gösterelim. Klasik modelde f yaklaşık olarak ilk sıklığın r’ye bölümüdür. O zaman sıra ile sıklığın çarpımı yaklaşık sabit kalır.",
        "Daha genel modelde azalmanın hızını α üssü belirler. İki ekseni de logaritmik çizince model bir doğru verir. Eğim −α olur. Sayımların çizgiye yakın olması, azalmayı hangi sürecin doğurduğunu açıklamaz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sayılar kurala ne kadar yakın?",
      "body": "Türkçe derlemde “bir” 338 kez geçiyor. İkinci sırada 338’in yarısı olan 169’u beklersin. “Ve” 159 kez geçmiş. Bu farkı not et. Uzun metinlerde de her sıra tam tutmaz.",
      "formula": "ℓ(α) = −α Σ ln r<sub>i</sub> − M ln Z(α)  ⇒  E<sub>α</sub>[ln r] = (1/M) Σ ln r<sub>i</sub>,  SE = 1/√(M · Var<sub>α</sub>[ln r])",
      "formulaNote": "M: aralıktaki belirteç sayısı, Z(α) = Σ s<sup>−α</sup>. CSN'de sıra üssü α ≈ 1/(β − 1) dönüşümüyle bulunur; bu dönüşüm büyük örneklem sınırında geçerlidir.",
      "more": "İki yöntemle üs hesabı",
      "further": [
        "En küçük kareler yöntemi iki ekseni de logaritmik olan grafiğe bir doğru uydurur. Her sıraya eşit ağırlık verir. Birer kez görülen binlerce sözcüğün oluşturduğu yatay basamak eğimi değiştirebilir.",
        "En çok olabilirlik yönteminde her sözcük kullanımı bir gözlem. Model seçili aralıkta r sırasına r<sup>−α</sup>/Z(α) olasılığını verir. Kullanımlarda gözlediğin sıra numaralarını en olası kılan α değerini ararsın. Bunun için ln r’nin modeldeki ortalamasını verideki ortalamasına eşitlersin.",
        "CSN yöntemi ise sıraları bir yana bırakıp yüksek sıklıkların dağılımını inceler. Hangi eşikten itibaren modelin verilere daha yakın olduğunu Kolmogorov–Smirnov uzaklığıyla araştırır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı eğri, başka sözcükler",
      "body": "Şiirdeki her “kuş” yerine “ay”, her “ay” yerine “kuş” yaz. Hangi sözcüğün başı çektiği değişebilir. Yalnız sıra ile sıklığı gösteren grafikte bu takası görebilir misin?",
      "formula": "sapma = ortalama kestirim − gerçek α",
      "formulaNote": "Yapay metinde gerçek α biliniyor. Birden çok denemenin ortalamasını bu sayı ile karşılaştırabilirsin.",
      "more": "Sıralamanın etkisi ve rastgele bir klavye",
      "further": [
        "Aynı metinde sayıp sıralayınca rastlantıyla sık görünenleri de başa alırsın. Görülmeyenler listede hiç yer almaz. İkiye bölme deneyi, bir bölümdeki sırayı sabit tutup diğerindeki sıklığa bakar. Yapay metinde <strong>Kâhin</strong> baştan bildiği sıra ve dağarcığı kullanır.",
        "<strong>Rastgele tuşlardan nasıl bir merdiven çıkar?</strong>",
        "Bir klavyede boşluk olasılığı %20. Kalan olasılık 26 harfe eşit dağılıyor. Art arda gelen boşlukları atla. İlk harfin “a” olma olasılığı 1/26. Hemen ardından boşluk gelirse tek başına “a” bir sözcük olur. 15.000 sözcükte ortalama 15.000 × 0,20 ÷ 26 ≈ 115 kez “a” beklersin.",
        "Her ek harf, seçtiğin dizinin olasılığını 0,80/26 ile çarpar. “ab” dizisini ortalama 3,55 kez beklersin. Uzunlukları aynı olan dizilerin olasılıkları eşit olduğu için kuramsal eğri basamaklıdır.",
        "L harfli 26<sup>L</sup> farklı dizi var. Uzunluk bir arttığında sıranın büyüklüğü yaklaşık 26 katına çıkar. Basamakları çevreleyen eğrinin üssü 1 − ln(0,80)/ln(26) ≈ 1,068 olur. Her rastgele örneklemde tam bu değeri bulmayı bekleme."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Şiir taslağında tek tek saydığın satırları şimdi 9.473 sözcüklük Türkçe derlemde bul. Sıklık ve sıra bölümünde ilk iki satırın çarpımlarını karşılaştır. Diğer deneylerde bir ayarı değiştirip neyin aynı kaldığına bak.",
    "experiments": [
      {
        "title": "Daha çok nokta, daha iyi kestirim mi?",
        "predict": "Sıklığı en az beş olan sözcüklerden bütün listeye geçtiğinde grafiğin sağında nasıl bir iz beklersin?",
        "do": "Sıklık ve sıra bölümünde Türkçe metni ve sözcük biçimini seç. En düşük sıklığı 5’ten 1’e indir. En küçük kareler satırını oku. Sonra aynı karşılaştırmayı İngilizce metinde yap.",
        "observe": "Türkçe örnekte 3.575 tür birer kez geçiyor. 1.196 ile 4.770. sıralar arasında yatay bir basamak oluşuyor. Hesaplanan üs 0,749’dan 0,570’e düşüyor. İngilizce örnekte ise 1,005’ten 1,111’e çıkıyor.",
        "explain": "Bir kez geçen bütün sözcükler aynı yükseklikte durur. En küçük kareler yöntemi bu yatay basamaktaki her noktayı hesaba katar. Basamağın uzunluğu ve konumu eğimi etkiler. Türkçe ve İngilizce örneklerde eğimin ters yönlerde değişmesi bu yüzden önemli. Her metinde aynı yönde bir sapma bekleyemezsin."
      },
      {
        "title": "Cevabı bilinen veri ve Kâhin",
        "predict": "Üssünü 1 seçtiğin yapay bir metinde, sıraları sayımdan çıkaran yöntemle bunları baştan bilen Kâhin aynı sonucu verir mi?",
        "do": "Üssü dürüstçe ölçmek bölümünde 10.000 kullanım ve 20 denemeyle başla. “En çok olabilirlik, bütün sıralar” ile “Kâhin” satırlarının ortalamalarını karşılaştır. Kullanım sayısını 100.000’e çıkar.",
        "observe": "İlk denemede 50.000 türün yalnız 3.879’unu görüyorsun. 20 denemenin ortalaması, gözlenen sıralarla 0,875 ve Kâhin ile 1,000. Kullanım sayısı 100.000 olunca gözlenen sıralarla 0,963 elde ediyorsun.",
        "explain": "Kâhin görülmeyen türleri ve asıl sırayı biliyor. Sayımdan elde ettiğin listede ise rastlantıyla sık çıkanlar başa geçiyor, hiç görmediklerin dışarıda kalıyor. Daha uzun örnekte bu fark küçüldü."
      },
      {
        "title": "Dağarcık ve ekler",
        "predict": "“Göz”, “gözü” ve “gözleri” gibi biçimleri aynı gövdede toplayınca dağarcığın büyüme hızı nasıl değişir?",
        "do": "Heaps ve kısalma bölümünde Türkçe satırındaki β değerini oku. Sayılan birimi “Yaklaşık gövde” yap. Ardından Sıklık ve sıra bölümündeki ek kesicide “gözlerinden” ve “dedi” sözcüklerini dene.",
        "observe": "Türkçe satırında β, 0,892’den 0,801’e düşüyor. Ek kesici “gözlerinden” için “göz”, “dedi” için “ded” veriyor.",
        "explain": "Aynı gövdenin yeni bir çekimi artık tür eklemeyebilir. Ancak “ded” örneği, kestirme kuralın yanlış kesim de yapabildiğini gösteriyor. Gördüğün değişimin tümünü eklere bağlamadan önce başka örnekleri elle denetle."
      },
      {
        "title": "Maymun aynı üssü tutturabilir mi?",
        "predict": "Rastgele tuşlara basarak Türkçe örnekteki üsse yaklaşsan bir kez geçen türlerin payını da yakalayabilir misin?",
        "do": "Maymun metni tartışması bölümünde Türkçe metni seç. “Karşılaştırılan metne eşle” düğmesine bas. Beş ve üzeri sıklıklarla bulunan üsleri ve hapaks oranlarını karşılaştır.",
        "observe": "Türkçe metinde üs 0,781, rastgele metinde 0,774. Birer kez geçen türlerin payı ise sırasıyla %74,9 ve %93,7.",
        "explain": "Eğrilerin bir bölümünde benzer bir azalma gördün. Seyrek sözcüklere dönünce iki metni ayırt edebildin. Yalnızca eğimden sözcüklerin nasıl üretildiğini çıkaramazsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Sözcükleri karıştırınca",
      "body": "Metindeki bütün sözcükleri bir torbada karıştırıp yeniden diz. Cümleler anlamını yitirebilir. Her bir sözcüğü aynı sayıda kullandığın için sıra–sıklık eğrisi olduğu gibi kalır. Bu eğriden ilk cümleyi geri çıkaramazsın."
    },
    {
      "title": "Yaklaşık bin dilde kısalma",
      "body": "Sık sözcüklerin kısa olduğunu ilk Zipf ileri sürmüştü. Christian Bentz ve Ramon Ferrer-i-Cancho'nun 2016 çalışması bu kısalma yasasını 80 dil ailesinden yaklaşık bin dilde, yazılı sözcüklerin harf sayısıyla sınadı. Yasa insan dilinin ötesine de uzanabilir: 2025'te yayımlanan bir çalışma, incelenen beş balina türünün ikisinin seslenmelerinde benzer bir düzen bildirdi."
    },
    {
      "title": "Şehirler, türler ve sözcükler",
      "body": "Felix Auerbach 1913'te şehir nüfuslarında sıra ile büyüklük arasında ters orantı gördü; Udny Yule 1920'lerde biyolojide cinslerin içerdiği tür sayısının dağılımını modelledi. Herbert Simon 1955'te aynı \"zengin daha zengin olur\" sürecini sözcüklere uyguladı: yeni sözcükler arada bir girer, eskiler o ana kadarki sıklıklarıyla orantılı olarak yeniden kullanılır. Ortaya çıkan dağılımın kuyruğu Zipf yasasına uyar; aynı matematik çok farklı dünyalarda iş görür."
    }
  ],
  "worked": {
    "title": "Dört sözcük aynı kurala uyuyor mu?",
    "prompt": "Bir listede “kapı” 8, “yol” 24, “ev” 6, “taş” 12 kez geçiyor. Sözcükleri sıralayıp her sırada aynı çarpımı bulup bulmadığına bak.",
    "steps": [
      "Önce en çok tekrarlananı başa al. Sırayla “yol” 24, “taş” 12, “kapı” 8 ve “ev” 6 kez geçmiş.",
      "İlk iki sırada 1 × 24 = 24 ve 2 × 12 = 24. İkinci sözcük ilkinin yarısı kadar sık.",
      "Üçüncü sırada 3 × 8 = 24, dördüncüde 4 × 6 = 24. Sıra ikiden dörde çıkınca sıklık da 12’den 6’ya indi."
    ],
    "result": "Dört çarpım da 24. Bu listeyi klasik Zipf kuralına tam uyacak biçimde kurduk. Gerçek bir metinde hangi sıraların kurala yaklaştığını tek tek ölçmen gerekir."
  },
  "misconceptions": [
    {
      "myth": "Log–log grafikte noktalar bir doğruya benziyor ve R² yüksekse eğim doğru üstür.",
      "truth": "R² yalnız noktaların bir doğru çevresinde toplandığını söyler; üssün yansız kestirildiğini değil. Sayfanın yapay verisinde en küçük kareler bütün sıralarda gerçek üs 1,00 iken 0,609 verir. Clauset, Shalizi ve Newman bu yüzden en çok olabilirlik ve uyum testleri önerir; log–log doğru bir uyum testi değildir."
    },
    {
      "myth": "Aynı uzunlukta ve aynı sayıda sözcük türü içeren metinlerin sıklık eğrileri aynıdır.",
      "truth": "Altı kartı dört gruba hem 3, 1, 1, 1 hem de 2, 2, 1, 1 biçiminde dağıtabilirsin. İki metinde tür sayısı eşitken en sık sözcüğün payı farklı olabilir."
    },
    {
      "myth": "Rastgele tuşlayan bir maymun da Zipf eğrisi çizdiğine göre yasa dil hakkında hiçbir şey söylemez.",
      "truth": "Bu, tartışmanın yalnız bir yanıdır. Maymunun eğrisi kaba bir benzerlik gösterir; ama basamaklıdır, hapaks oranı çok yüksektir ve en sık \"sözcükleri\" anlamsız tek harflerdir. Ferrer-i-Cancho ve Elvevåg rastgele metinleri istatistik testlerle gerçek metinlerden ayırabildi. Tersi de aşırıdır: eğri tek başına bir mekanizmayı kanıtlamaz; Piantadosi yasanın ötesinde kanıt aranmasını önerir."
    },
    {
      "myth": "Yeterince uzun bir metin okursan dildeki bütün sözcükleri görmüş olursun.",
      "truth": "Bu derlemde Heaps modeli iki kat uzunluk için yaklaşık 1,86 kat tür öngörüyor. Yeterince uzun bir metinde dildeki her sözcüğün yer alması gerekmez. Örneğin aynı metni tekrar tekrar eklemek yeni bir tür getirmez."
    }
  ],
  "glossary": [
    {
      "term": "Belirteç (token)",
      "definition": "Metindeki her bir sözcük geçişi; \"ev ve ev\" üç belirteçtir."
    },
    {
      "term": "Tür (type)",
      "definition": "Metindeki farklı sözcüklerden her biri; \"ev ve ev\" iki türdür. Tür sayısı V, dağarcığın büyüklüğüdür."
    },
    {
      "term": "Hapaks",
      "definition": "Bir metinde yalnız bir kez geçen sözcük (hapax legomenon); Zipf eğrisinin sağındaki uzun yatay basamağı oluşturur."
    },
    {
      "term": "Sıra (r)",
      "definition": "Türler sıklığa göre azalan diziye konduğunda bir türün yeri; en sık türün sırası 1'dir."
    },
    {
      "term": "Kuvvet yasası",
      "definition": "Bir niceliğin ötekinin sabit bir üssüyle orantılı olması, y ∝ x<sup>−α</sup>; log–log grafikte eğimi −α olan bir doğru verir."
    },
    {
      "term": "En çok olabilirlik",
      "definition": "Gözlenen verilere en yüksek olasılığı veren parametre değerini arayan yöntem. Sıra modelinde hangi sıraları hesaba kattığın da önem taşır."
    },
    {
      "term": "Heaps (Herdan) yasası",
      "definition": "Metin uzadıkça farklı sözcük sayısının alt-doğrusal büyümesi: V ≈ K·N<sup>β</sup>, 0 &lt; β &lt; 1."
    },
    {
      "term": "Kısalma yasası",
      "definition": "Sık kullanılan sözcüklerin kısa olma eğilimi; sayfada sıklık ile harf sayısı arasındaki eksi Spearman korelasyonuyla ölçülür."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfa <strong>niceliksel dilbilim</strong> ile <strong>matematiksel istatistiğin</strong> kesiştiği yerde durur. Üniversitede en çok olabilirlik kestirimi, Fisher bilgisi ve standart hata (sayfadaki ± değerinin kaynağı) olasılık ve istatistik derslerinde; kuvvet yasaları ve uzun kuyruklu dağılımlar karmaşık sistemler ve ağ bilimi derslerinde karşına çıkar. <strong>Derlem dilbilimi</strong> ve <strong>doğal dil işleme</strong> dersleri ise bu sayfanın kaba araçlarının gerçeklerini kullanır: sözlüklü biçimbirim çözümleyicileri, sözlük biçimine (lemma) indirgeme ve milyonlarca sözcüklük dengeli derlemler.",
      "Uzun kuyruğun pratik bir sonucu vardır: bir dil modeli eğitim verisinde hiç görmediği sözcüklerle karşılaşmaya devam eder. Görülmemiş sözcüklere olasılık ayırmak (yumuşatma) ve sözcükleri daha sık tekrar eden alt-sözcük parçalarına bölmek, bu yüzden bugünkü dil teknolojisinin temel adımlarıdır; Türkçe gibi bitişken dillerde ise iyice zorunludur. Kuramsal yanda soru açıktır: Zipf benzeri dağılımlar iletişimin verimliliğinden mi, sözcüklerin yeniden kullanım dinamiğinden mi, anlamın yapısından mı doğar? Piantadosi'nin önerisi, yasanın kendisinden öte kanıt aramaktır."
    ],
    "topics": [
      "En çok olabilirlik ve Fisher bilgisi",
      "Kuvvet yasaları ve uzun kuyruklar",
      "Zipf–Mandelbrot yasası",
      "Derlem dilbilimi",
      "Biçimbilimsel çözümleme",
      "Görülmemiş sözcükler ve yumuşatma",
      "Bilgi kuramı ve kodlama"
    ]
  },
  "quiz": [
    {
      "question": "“Çocuk kuş çizer. Çocuk kuş bekler.” cümlelerinde son sözcüğü “çizer” yaparsan kullanım sayısı, tür sayısı ve bir kez geçen tür sayısı ne olur?",
      "options": [
        "6, 4, 2",
        "6, 3, 0",
        "5, 3, 1"
      ],
      "answer": 1,
      "explanation": "“Çocuk”, “kuş” ve “çizer” ikişer kez geçiyor. Altı kullanım ve üç tür var. Yalnız bir kez geçen sözcük kalmadı."
    },
    {
      "question": "“Ağaç” ile “ağaçlar”ı tek bir grupta birleştirdin. İki biçim de metinde geçiyordu. Hangi sayı kesinlikle değişti?",
      "options": [
        "Toplam kullanım sayısı",
        "Metindeki cümle sayısı",
        "Farklı tür sayısı"
      ],
      "answer": 2,
      "explanation": "İki ayrı satırın sıklıklarını toplayıp bir satıra yazdın. Tür sayısı bir azaldı. Bütün sözcükler hâlâ metinde."
    },
    {
      "question": "Bir metinde 5. sıradaki sözcük 36 kez geçiyor. Klasik Zipf ilişkisi bu aralıkta iyi işliyorsa 10. sırada yaklaşık kaç kullanım beklersin?",
      "options": [
        "18",
        "31",
        "36",
        "72"
      ],
      "answer": 0,
      "explanation": "Sıra iki katına çıktı. 5 × 36 = 180 çarpımını 10’a böldüğünde yaklaşık 18 kullanım beklersin. Gerçek sayım farklı çıkabilir."
    }
  ],
  "next": [
    {
      "href": "bilgi-kurami-ve-sikistirma.html",
      "title": "Bilgi Kuramı ve Sıkıştırma: Entropi, Huffman, LZ ve Kanal Kapasitesi",
      "why": "Sık sembole kısa kod veren Huffman ağacı, kısalma yasasının ve Mandelbrot'un kodlama fikrinin mühendislikteki karşılığı; LZ sekmesinde gerçek metinler sıkıştırılır."
    },
    {
      "href": "regresyon-ve-korelasyon.html",
      "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      "why": "Log–log en küçük karelerin neden yanıltabildiğini anlamak için: artıkların varsayımları, aykırı değer ve kaldıraç."
    },
    {
      "href": "turkcenin-ses-yapisi.html",
      "title": "Türkçenin Ses Yapısı: Ünlü Uyumu, Ünsüz Değişimi ve Hece",
      "why": "Buradaki kaba ek kesicinin bilmediği kurallar: ünlü uyumu, ünsüz değişimi ve kurallı bir ek motoru. \"kitabı\"nın \"kitap\"tan yumuşamayla mı, temeldeki /kitab/'dan mı geldiği orada iki çözümleme olarak tartışılır."
    },
    {
      "href": "uslup-istatistigi-ve-yazar-tanima.html",
      "title": "Üslup İstatistiği ve Yazar Tanıma: Sözcük Sayarak Yazarı Bulmak",
      "why": "Sözcük sıklıklarıyla yazar tanımak: Mendenhall eğrileri, Federalist yazıları ve Burrows Delta, aynı kamu malı Türkçe metinlerle."
    }
  ],
  "sources": [
    {
      "title": "Piantadosi · Zipf's word frequency law in natural language (2014)",
      "url": "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4176592/",
      "note": "Psychonomic Bulletin & Review 21(5), 1112–1130. Yasanın eleştirel incelemesi: ikiye bölme yöntemi, rastgele tuşlama ve öteki açıklamaların değerlendirmesi (İngilizce, açık erişim)."
    },
    {
      "title": "Clauset, Shalizi, Newman · Power-law distributions in empirical data",
      "url": "https://arxiv.org/abs/0706.1062",
      "note": "SIAM Review 51, 661–703 (2009). En küçük karelerin yanıltıcılığı, en çok olabilirlik ve Kolmogorov–Smirnov ile kuyruk seçimi (İngilizce)."
    },
    {
      "title": "Wikipedia · Zipf's law",
      "url": "https://en.wikipedia.org/wiki/Zipf%27s_law",
      "note": "Estoup 1916, Condon 1928, Auerbach 1913, Zipf'in kitapları, Miller ve Li'nin rastgele metin argümanı, Brown derleminde \"the\" (İngilizce)."
    },
    {
      "title": "Wikipedia · Heaps' law",
      "url": "https://en.wikipedia.org/wiki/Heaps%27_law",
      "note": "Herdan 1960 ve Heaps 1978, İngilizce derlemlerde tipik K ve β değerleri, Zipf yasasıyla asimptotik ilişki (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Kuş üç kez": {
      "at": 760,
      "question": "1, 3 ve 5 aynı satırda. Yalnız bir kez geçen kaç sözcük kaldı?",
      "description": "Beşinci kart “kuş” satırını üçe çıkardı. “Öter” ve “uçar” birer kez geçti. Altıncı kartı henüz saymadık."
    },
    "Kuş ve çocuk ikişer kez": {
      "at": 760,
      "question": "İki satırda da ikişer kart var. İkinci satırı birinciyle eşitleyen hangi karttı?",
      "description": "“Çocuk” satırında 1 ve 4, “kuş” satırında 2 ve 5 var. Yalnız “çizer” tek kaldı. Altıncı kartı henüz saymadık."
    }
  },
  "reading": {
    "question": "Altı kartta dört farklı sözcük varsa en sık sözcük kaç kez geçer?",
    "intro": "“Kuş öter. Kuş uçar. Kuş konar.” Sözcükleri altı ayrı karta yaz. Üç kartta “kuş” var. Başka bir metinde de altı kartı dört gruba ayırsan yine üçü aynı mı olur?",
    "lens": "İlk dört kartı iki örnekte de say. Sonra beşinci kartın numarasını sağda bul. Hangi satır uzadı?",
    "practice": "Şiirin bir sözcüğünü değiştir",
    "takeaway": "Altı kartı dört gruba ayırdığında en sık sözcük iki ya da üç kez geçebilir. Tekrarları sayıp büyükten küçüğe sıraladın. Zipf yasası bu sayılar arasında yaklaşık bir ilişki kurar. Bir sıradaki sözcüğün hangisi olduğunu eğriden çıkaramazsın."
  }
};
