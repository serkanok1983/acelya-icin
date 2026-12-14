window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["basit-makineler"] = {
  "slug": "basit-makineler",
  "title": "Basit Makineler: Kuvvetin Yol Bedeli",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "İpi bir metre çekiyorsun, yük yarım metre yükseliyor. İki makaranın çevresindeki boya izlerini takip edip kalan yarım metrenin hesabını çıkar.",
  "hook": "Sahne perdesini kaldırmak için iki makarayı tek bir iple birbirine bağlıyorsun. Biri tavanda sabit, öteki perdeyle birlikte yükseliyor. Bir metre ip çektiğinde perde yalnızca yarım metre kalkıyor. İpin geri kalan yarım metresi nerede?",
  "predict": "İpin serbest ucunu seçtiğin kadar aşağı çektiğinde yük kaç birim yükselir?",
  "transfer": {
    "prompt": "Perdeyi 2 metre kaldırmak için bu kez 6 metre ip çektin. Perde ve hareketli parçalar birlikte 240 N ağırlığında. Kayıpsız düzende sabit hız için elinle kaç newtonluk kuvvet uyguladın?",
    "answer": "Her metrelik yükseliş için 3 metre ip çektin. Yükü kaldırmak için 240 × 2 = 480 J iş gerekir. Bu işi 6 metrede yaptığına göre çekme kuvveti 480/6 = 80 N. Üç destek koluyla da aynı sonucu bulursun."
  },
  "bigIdea": "Yük yükselirken onu taşıyan ip parçalarının her biri kısalır. İpin ucunda kazanacağın kuvveti de fazladan çekeceğin ipin boyunu da bu parçaları sayarak bulabilirsin.",
  "story": [
    "Perde provasındasın. Yere bir bant yapıştırıp ipin ucunun yerini işaretledin. Arkadaşın da perdenin alt kenarına hizalı bir çizgi çekti. Prova sonunda iki çizgiden itibaren ölçtüğünüz uzaklıklar farklı. Hangi ölçümü tekrarlamalısınız?",
    "İşaretlerden birini ip boyunca yukarı doğru izle. Tavandaki makara çekişinin yönünü değiştirir. Biraz daha ileride, perdeye bağlı makaranın iki yanında ip aşağı ve yukarı uzanır. Perde bir karış yükseldiğinde bu iki kolun her biri bir karış kısalır. Ölçümler arasındaki fark tam da beklediğin şey.",
    "Vitruvius, <em>Mimarlık Üzerine</em> adlı eserinin onuncu kitabında ağır taşların nasıl kaldırıldığını anlatır. İp, üst ve alt makara gruplarının arasından geçerek bir mile sarılır. Milin kolunu çeviren elin izlediği çemberi de hesaba katarsan kuvvetten iki ayrı yerde nasıl kazanıldığını görebilirsin."
  ],
  "core": [
    {
      "heading": "Kuvveti yarıya indirince iş de yarıya iner mi?",
      "body": "200 N ağırlığındaki perdeyi 1 m kaldırmak için doğrudan 200 N uygulayabilirsin. İki kollu ideal palangada 100 N yeter, fakat 2 m ip çekersin. Her iki durumda da yaptığın iş 200 J. Ağırlığı çekme kuvvetine böldüğünde <strong>mekanik kazancı</strong>, perdedeki enerji artışını elinin yaptığı işe böldüğünde <strong>verimi</strong> bulursun.",
      "formula": "W<sub>giriş</sub> = Fs = mgh + W<sub>kayıp</sub><br>η = mgh/(Fs), &nbsp; M = mg/F = η(s/h)",
      "formulaNote": "F çekme kuvvetini, s elinin aldığı yolu, h yükselmeyi gösterir. Kayıplar sürtünme gibi etkilerle iç enerjiye dönüşen paydır. Bu hesapta yük sabit hızla hareket eder."
    },
    {
      "heading": "Makaralardan hangileri yükle hareket ediyor?",
      "body": "Yalnızca perdeyi ve ona bağlı bloğu bir çerçeve içine al. Çerçevenin üstünden geçen n düşey ip kolu varsa her biri bloğu T kuvvetiyle yukarı çeker. Kütlesiz, uzamayan bir ipte ve kayıpsız makaralarda gerilme her yerde aynıdır. Sabit hızda nT = mg olur. Blok h kadar yükseldiğinde n kolun her biri h kadar kısalır. Serbest uçtan çekmen gereken ip uzunluğu böylece nh olur.",
      "formula": "nT = mg, &nbsp; F<sub>ideal</sub> = mg/n<br>s = nh, &nbsp; F = mg/(nη)",
      "formulaNote": "m, hareketli blokla yükün toplam kütlesidir. Son bağıntıda bütün kayıpları tek bir verimle temsil ediyoruz. Bu yaklaşık hesap, her koldaki gerilmeyi ayrı ayrı vermez."
    },
    {
      "heading": "Daha uzun rampada neyi sabit tuttun?",
      "body": "Kutuyu sabit hızla rampa boyunca yukarı çekerken hem ağırlığın rampaya paralel bileşenini hem de sürtünmeyi dengelemen gerekir. Birincisi mg sin θ. İp yüzeye paralelse ikincisi μₖmg cos θ. Rampa boyunca L yol aldığında h = L sin θ kadar yükselirsin. Aynı yüksekliğe daha sığ bir rampayla çıkabilmek için daha uzun yol katetmen gerekir. Sabit h için sürtünmeye karşı yaptığın iş μₖmgh cot θ olur.",
      "formula": "F = mg(sin θ + μₖ cos θ)<br>η = sin θ/(sin θ + μₖ cos θ)",
      "formulaNote": "Atölyede L’yi sabit tutup açıyı değiştirirsen bu kez yükün ulaştığı yükseklik de değişir. μₖ, kayan kutuyla yüzey arasındaki kinetik sürtünme katsayısıdır."
    },
    {
      "heading": "Çark ve vida: dönmeyi yola çevirmek",
      "body": "Çark ile mil aynı φ açısı kadar döner. Büyük yarıçap R’de giriş yolu Rφ, küçük yarıçap r’de yük yolu rφ olur; ideal tork dengesi FR = mgr’dir. Tek ağızlı vidada ise bir tam turda el 2πR yol alırken yük p kadar ilerler. İdeal durumda bir tur için F·2πR = mgp yazmak kuvveti verir. q turda φ = 2πq’dur. Sayfadaki p kontrolü milimetre gösterir; formüle metre olarak girer. p burada tek ağızlı vidanın hem adımı hem bir tur ilerlemesidir; çok ağızlı vidada bu iki uzunluk aynı olmak zorunda değildir.",
      "formula": "Çark–mil: M<sub>ideal</sub> = R/r<br>Vida: M<sub>ideal</sub> = 2πR/p<br>τ<sub>vida,giriş</sub> = mgp/(2πη)",
      "formulaNote": "R’yi artırmak vidanın giriş kuvvetini azaltır, sabit p ve η için gerekli torku azaltmaz. Tork N·m ile, dönme işi ∫τ dφ joule ile ifade edilir; aynı boyut farklı nicelikleri özdeş yapmaz."
    },
    {
      "heading": "Sanal iş: dört düzenek için bir denklem",
      "body": "İdeal, kayıpsız ve tek bağımsız hareketi olan düzeneği çok küçük, geometrik kısıtla uyumlu bir miktar ilerlet. Giriş kuvvetinin işi F ds, yükün enerji artışı mg dh olmalıdır. h = h(s) ise F = mg dh/ds çıkar. Palangada dh/ds = 1/n; rampada sin θ; çark–milde r/R; vidada p/(2πR). Dört ayrı kuvvet formülü tek bir geometrik türevden doğar. Bu, <strong>sanal iş</strong> yaklaşımının bu sistemlerdeki karşılığıdır. Verimle kurulan toplu kayıp modeli ya da kinetik sürtünme ayrıca eklenir; ideal bağıntı tek başına gerçek kayıpları tahmin etmez.",
      "formula": "F ds = mg dh &nbsp; ⇒ &nbsp; F = mg·dh/ds<br>Dönme için: δW = τ δφ",
      "formulaNote": "Burada kuvvet ve tork hareket boyunca işi sağlayan yönleriyle kullanılır. Sabit hız/kayıpsızlık varsayımı esastır; ivmelenen parçaların kinetik enerjisini eklemeden bu dengeyi dinamiğe taşıyamazsın."
    }
  ],
  "lab": {
    "intro": "Önce palangada <strong>iki destek kolu</strong> ve %100 verim seçerek çizimdeki düzeni kur. Yükselmeyi değiştirip giriş yolunu izle. Sonra verimi düşür ve aynı yüksekliğe çıkmak için gereken kuvveti karşılaştır. Öteki üç düzenekte de elin ve yükün aldığı yolları tablodan ayrı ayrı okuyabilirsin.",
    "experiments": [
      {
        "title": "Dört kolun kazancı neden 3,2?",
        "predict": "Dört kol, 40 kg yükü paylaşıyor. Verim %80 ise çekme kuvveti ağırlığın dörtte birinden fazla mı, az mı olur?",
        "do": "Palangayı sıfırla. Dört destek koluyla yükü 1 m yükselt. Önce %80, sonra %100 verimde çekme kuvvetini oku. Verimi %100’de bırakıp altı kol seç ve ip uzunluğuna bak.",
        "observe": "Dört kolda her iki denemede de 4 m ip çektin. Verim %80 iken çekme kuvveti yaklaşık 122,6 N, kayıp 98,1 J. Kayıpları kaldırınca 98,1 N yeterli oldu. Altı kola geçtiğinde bu kuvvet 65,4 N’a indi ve ip yolu 6 metreye çıktı.",
        "explain": "Ağırlık 392,4 N. İlk denemede kuvvet oranı 392,4/122,625 = 3,2. Aynı sonucu kol sayısıyla verimi çarparak da bulursun. Dört ya da altı kolla kayıpsız kaldırdığında yükün kazandığı enerji 392,4 J."
      },
      {
        "title": "Rampa uzarsa sürtünmeye karşı yapılan iş nasıl değişir?",
        "predict": "Açı ve rampa boyunca alınan yol sabitken sürtünmeyi kaldırırsan hangi enerji terimi sıfıra iner?",
        "do": "Eğik düzlemi sıfırla. 40 kg’lık kutuyu 30° eğimli yüzeyde 4 m çek. Sürtünme katsayısını 0,2’den sıfıra indir. Sonra katsayıyı 0,2’ye getirip yolu iki katına çıkar.",
        "observe": "Başta 2 m yükseldin. Yaklaşık 68 N sürtünme kuvvetine karşı 4 m boyunca 271,9 J harcadın. Sürtünme yokken aynı yükselme için yalnızca 784,8 J yeterli. İlk sürtünme katsayısıyla 8 m gidersen kayıp yaklaşık 543,7 J olur.",
        "explain": "Kayıp, sürtünme kuvveti ile rampa boyunca alınan yolun çarpımıdır. Aynı eğimde iki kat yol alınca yararlı iş de iki katına çıktı. Bu yüzden sürtünmeli iki denemede verim aynı kaldı.",
        "id": "deney-rampadaki-271-8627-joule-nereye-gider"
      },
      {
        "title": "Çarkın yarıçapı iki katına çıkarsa ne olur?",
        "predict": "Çarkın yarıçapı iki katına çıkarken mil aynı kalırsa bir turdaki yükselme, giriş torku ve iş nasıl değişir?",
        "do": "Çark ve mil deneyini sıfırla. Bir turda elin ve yükün aldığı yolları oku. Milin yarıçapını 0,1 m’de bırakıp yalnızca çarkın yarıçapını 0,4 m’den 0,8 m’ye çıkar.",
        "observe": "Elin bir turda yaklaşık 2,51 m yerine 5,03 m yol alıyor. Uyguladığın kuvvet 61,31 N’dan 30,66 N’a iniyor. Yük iki durumda da 0,628 m yükseliyor. Giriş torku 24,525 N·m ve giriş işi yaklaşık 154,1 J.",
        "explain": "Mil de çark da birer tam tur döndü. Milin çevresi değişmediğinden aynı uzunlukta ip sarıldı. Geniş çarkta daha uzun kuvvet koluna daha küçük bir kuvvet uyguladın.",
        "id": "deney-carki-buyut-kuvvet-yariya-yol-ikiye"
      },
      {
        "title": "Vidanın adımını yarıya indir, turu ikiye çıkar",
        "predict": "Aynı yükü aynı 10 mm yüksekliğe kaldırırken daha ince adım, toplam giriş işini azaltır mı?",
        "do": "Vida sekmesinde Bu deneyi sıfırla: m = 100 kg, Kol yarıçapı R = 0,2 m, Bir tur ilerleme p = 5 mm, Dönüş sayısı q = 2 tur, η = 0,3. Sonra p’yi 2,5 mm, q’yu 4 tur yap. Diğerlerini koru.",
        "observe": "Adım 5 mm iken iki turda elin yaklaşık 2,51 m ilerliyor ve 13,01 N uyguluyorsun. Adım 2,5 mm iken dört tur gerekiyor. Yol yaklaşık 5,03 m, kuvvet 6,51 N oluyor. İki denemede de 32,7 J giriş işinin 9,81 J kadarı yükün potansiyel enerjisine ekleniyor.",
        "explain": "p yarıya inince kuvvet ve tork yarıya iner; aynı h = pq için tur sayısı iki katına çıkar. İş, tork ile açının çarpımıdır ve aynı kalır. Bu sonuç η’nın sabit tutulduğu modele aittir; gerçek bir vidanın adım değişikliğinin verimi veya kilitlenmesi burada hesaplanmaz."
      }
    ]
  },
  "wow": [
    {
      "title": "Vidanın kolu ile adımı neden farklı etkiler yaratır?",
      "body": "Kol yarıçapını iki katına çıkar. Elinin uyguladığı kuvvet yarıya düşer ama bir turda yükselme değişmez. Şimdi ilk kola geri dön ve vida adımını yarıya indir. Yine yarı kuvvet yeterli, bu kez aynı yükselme için iki kat fazla tur gerekir. Bu karşılaştırmada verimi sabit tut."
    },
    {
      "title": "Kuvvet oranı 5, yükseltme verimi sıfır",
      "body": "Eğik düzlemde m = 40 kg, L = 4 m, θ = 0° ve μₖ = 0,2 seç. 78,48 N kuvvetle yatay kayma vardır; mg/F = 5 olmasına rağmen yükselme h = 0’dır. Girişteki 313,92 J’nin tamamı sürtünme kaybıdır; yükseltme için tanımlanan iş verimi %0. Geometrik yükseltme kazancı bu sınırda tanımlı değildir."
    },
    {
      "title": "Yol sıfırsa %80, ölçülmüş bir oran değildir",
      "body": "Palangada varsayılan m = 40 kg, n = 4 ve seçilen η = 0,8 değerlerini koruyup h = 0 yap. Modelin gerekli kuvveti hâlâ 122,625 N’dur; fakat s = 0 ve iki iş de 0 J olur. Tablodaki hesaplanan iş verimi 0/0 olduğu için “—” görünür. Girilen model parametresi ile bir hareketten hesaplanan oran farklıdır. Gösterilen kuvvet yukarı hareket modelinin değeridir; sürtünmeli gerçek düzeneği hareketsiz tutmak için gereken kuvvet bu η hesabından belirlenmez."
    }
  ],
  "worked": {
    "title": "200 N sınırı için kaç destek kolu?",
    "prompt": "Sahne perdesi ve hareketli parçalardan oluşan 80 kg’lık yük 1,5 m yükselecek. Çekme kuvveti en çok 200 N, verim %80. Bir, iki, dört ve altı kol arasından en az ip çekerek işi yapabileceğin düzeni seç. g = 9,81 m/s² al.",
    "steps": [
      "Yükün ağırlığı 784,8 N. Dört kolu denediğinde 784,8/(4 × 0,8) = 245,25 N gerekiyor. Dört kol bile sınırı aştığına göre bir ve iki kolu da eleyebilirsin.",
      "Altı kolda F = 784,8/(6·0,8) = 163,5 N. İdeal kuvvet 784,8/6 = 130,8 N’dur; modeldeki kayıplar giriş kuvvetini yükseltir. Yol kısıtı s = nh = 6·1,5 m = 9 m verir.",
      "Yükün kazandığı enerji W_yararlı = mgh = (784,8 N)(1,5 m) = 1.177,2 J. Giriş işi W_giriş = Fs = (163,5 N)(9 m) = 1.471,5 J.",
      "Kayıp 1.471,5 − 1.177,2 = 294,3 J. Denetim: 1.177,2/1.471,5 = 0,8. Palanga sekmesini sıfırlayıp m = 80 kg, n = 6, h = 1,5 m ve η = 0,8 seçerek bu bütçeyi tabloda doğrula."
    ],
    "result": "Altı destek koluyla kuvvet 163,5 N’a iner. Perdeyi 1,5 m kaldırmak için 9 m ip çekersin. Girişteki 1.471,5 J enerjinin 294,3 J kadarı kayıplara gider."
  },
  "misconceptions": [
    {
      "myth": "Kuvvet kazancı 4 ise dört kat enerji kazanırım.",
      "truth": "İdeal makinede kuvvet dörtte bire inerken giriş yolu dört katına çıkar. Sabit yük ve yükselmede yararlı iş mgh değişmez; kayıplar varsa giriş işi bundan büyüktür."
    },
    {
      "myth": "Bir makara daha eklersem çekme kuvvetim mutlaka azalır.",
      "truth": "Tavana sabitlenen bir makara çekiş yönünü değiştirebilir. Önce yükle birlikte hareket eden bloğun kaç ip kolundan yukarı doğru kuvvet aldığını kontrol et."
    },
    {
      "myth": "Sığ rampa her koşulda daha az iş gerektirir.",
      "truth": "Aynı h için sığ rampa daha uzundur. Bu Coulomb modelinde kayıp μₖmgh cot θ’dır; μₖ > 0 iken açı küçüldükçe büyür. Açı değişirken L’yi sabit tutarsan aynı yüksekliğe çıkmış olmazsın."
    },
    {
      "myth": "Verimi bilinen vidanın kendiliğinden geri dönüp dönmeyeceği de bellidir.",
      "truth": "Burada η yalnız yukarı kaldırmadaki toplam iş oranıdır. Kendiliğinden kilitlenme için diş geometrisi, statik sürtünme ve temas modeli gerekir. Sabit η hesabı bu bilgileri içermez."
    }
  ],
  "glossary": [
    {
      "term": "Mekanik kazanç",
      "definition": "Çıkış kuvveti büyüklüğünün giriş kuvveti büyüklüğüne oranı; bu sayfada mg/F."
    },
    {
      "term": "İdeal geometrik kazanç",
      "definition": "Kayıpsız ve geometrik kısıtla uyumlu harekette giriş yolunun yükün yükselmesine oranı; yerel biçimi ds/dh."
    },
    {
      "term": "Verim η",
      "definition": "Pozitif giriş işi için yararlı çıkış işinin giriş işine bölümü; burada yararlı çıktı mgh olarak seçilir."
    },
    {
      "term": "Destekleyici ip kolu",
      "definition": "Hareketli yükü veya bloğunu taşıyan ve yukarı yönlü gerilim uygulayan ip parçası."
    },
    {
      "term": "Normal kuvvet",
      "definition": "Temas yüzeyinin cisme yüzeye dik doğrultuda uyguladığı kuvvet; paralel çekilen rampada mg cos θ."
    },
    {
      "term": "Kinetik sürtünme",
      "definition": "Temas yüzeylerinin göreli kaymasına karşı koyan kuvvet; bu yaklaşık modelde büyüklüğü μₖN."
    },
    {
      "term": "Tork",
      "definition": "Bir kuvvetin seçilen eksen çevresindeki döndürme etkisi; teğet kuvvette büyüklüğü kuvvet ile yarıçapın çarpımı."
    },
    {
      "term": "Bir tur ilerleme",
      "definition": "Vida bir tam tur döndüğünde eksen boyunca alınan yol; tek ağızlı vida için diş adımı p'ye eşittir."
    }
  ],
  "bridge": {
    "heading": "Geometriden sanal işe, oradan dinamiğe",
    "body": [
      "Fizik I ve Mühendislik Statiği derslerinde serbest cisim diyagramı ile kuvvet ve tork dengesi kurarsın. Analitik Mekanik’te aynı düzenek bir genelleştirilmiş koordinatla anlatılabilir: palanganın giriş yolu s ya da vidanın dönme açısı φ. Kısıt h = h(s) veya h = h(φ), yükün potansiyel enerjisi U = mgh ile birleşince gerekli ideal kuvvet dU/ds, ideal tork dU/dφ olur. Vida için h = pφ/(2π) yazıp türev al: τ = mgp/(2π). Bu birimce N·m’dir; φ radyan olarak boyutsuz alınır.",
      "Dinamikte giriş ve çıkış hızları da kısıttan bağlanır: dh/dt = (dh/ds)(ds/dt). İdeal sabit hızlı harekette Fv_giriş = mgv_yük, yani kuvvet kazancının karşılığı hız kaybıdır. Parçalar ivmeleniyorsa enerji bütçesine öteleme ve dönmenin kinetik enerjileri eklenir. Gerçek tasarımda elastikiyet, yatak torku ve yük/hıza bağlı sürtünme modelleri gerekir; bu sayfa onları sabit η’ya veya rampanın μₖN modeline indirger."
    ],
    "topics": [
      "Fizik I: iş ve enerji",
      "Mühendislik Statiği: kuvvet ve tork dengesi",
      "Analitik Mekanik: sanal iş ve kısıtlar",
      "Makine Elemanları: verim ve sürtünme"
    ]
  },
  "quiz": [
    {
      "question": "Dört kollu palangayla yükü 1 m yükseltiyorsun. Verim %75’e indiğinde kaç metre ip çekersin ve ağırlığın çekme kuvvetine oranı kaç olur?",
      "options": [
        "4 m ve 3",
        "3 m ve 4",
        "4 m ve 4",
        "3 m ve 3"
      ],
      "answer": 0,
      "explanation": "Dört kol birer metre kısalır. Serbest uç 4 m yol alır. Kuvvet oranını bulmak için bu geometrik kazancı verimle çarp. 4 × 0,75 = 3."
    },
    {
      "question": "Çark–milde yük, mil yarıçapı, tur sayısı ve η sabit. Çark yarıçapı iki katına çıkarsa hangisi doğrudur?",
      "options": [
        "Yükün yükselmesi iki katına çıkar.",
        "Giriş torku yarıya iner.",
        "Giriş kuvveti yarıya iner; yol iki katına çıkar, giriş işi aynı kalır.",
        "Kayıp enerji mutlaka sıfır olur."
      ],
      "answer": 2,
      "explanation": "F = mgr/(Rη), s = Rφ. R iki katına çıkınca F yarıya, s iki katına gider. h = rφ, tork FR ve iş Fs değişmez; burada η’nın da aynı tutulması gerekir."
    },
    {
      "question": "Kutu yatay düzlemde sabit hızla kayıyor: m > 0, L > 0, μₖ > 0. Yararlı çıktı mgh olarak tanımlanınca iş verimi nedir?",
      "options": [
        "%100; hız sabit olduğu için kayıp yoktur.",
        "%0; giriş işi pozitif ama yükselme sıfırdır.",
        "Tanımsız; her yatay harekette giriş işi sıfırdır.",
        "mg/F ile aynı sayıdır."
      ],
      "answer": 1,
      "explanation": "θ = 0 olduğundan h = 0. Buna karşılık F = μₖmg > 0 ve W_giriş = FL > 0: η = 0/W_giriş = 0 tanımlıdır. μₖ da sıfır olsaydı giriş işi 0 olur, 0/0 verimi tanımsız kalırdı."
    }
  ],
  "next": [
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge",
      "why": "Çark ve palanganın öncesine dön: kuvvet kolları, ağırlık merkezi ve dönme dengesini incele."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç Laboratuvarı",
      "why": "Sabit hızlı kaldırmanın ötesinde, net işin kinetik enerjiyi nasıl değiştirdiğini izle."
    },
    {
      "href": "statik.html",
      "title": "Statik: Yük, Mesnet ve Denge",
      "why": "İdeal makineyi taşıyan yapıda denge denklemleri, destek kuvvetleri ve temas sınırlarını araştır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax Physics · 9.3 Simple Machines",
      "url": "https://openstax.org/books/physics/pages/9-3-simple-machines",
      "note": "Palanga, çark–mil ve vida geometrisi; giriş/çıkış yolları, ideal kazanç ve iş verimi. Figür 9.10–9.11."
    },
    {
      "title": "OpenStax University Physics I · 6.2 Friction",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/6-2-friction",
      "note": "Kinetik sürtünmenin yönü, μₖN modeli ve statik sürtünmeden ayrımı. Denklem 6.2."
    },
    {
      "title": "OpenStax College Physics 2e · 9.5 Simple Machines",
      "url": "https://openstax.org/books/college-physics-2e/pages/9-5-simple-machines",
      "note": "Mekanik kazanç tanımı ve tork dengesinden kuvvet oranı; iş ve enerji bağlantısı."
    },
    {
      "title": "Vitruvius · On Architecture, Book X",
      "url": "https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/10%2A.html",
      "note": "Özgün antik eserin İngilizce çevirisi, University of Chicago LacusCurtius arşivi. X.2: makaralı kaldırma düzenekleri; X.3: doğrusal ve dairesel hareket ilişkisi."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "150 çizim birimi": {
      "at": 500,
      "question": "Sarı şerit 75 birimde. İki taşıyıcı kolun kısalmalarını ayrı ayrı okuyunca yükün yükselişini hangi uzunluk veriyor?",
      "description": "Sarı şerit 75 birim. Turkuaz ve mavi şeritlerin her biri 37,5 birim. Yük ilk çizginin 37,5 birim üzerinde."
    },
    "75 çizim birimi": {
      "at": 500,
      "question": "Uç 37,5 birim yol aldığında soldaki boya noktalarına bak. İpin o bölümü yerinde dururken yükün yükseldiğini hangi iki işaretten anlıyorsun?",
      "description": "Serbest uç 37,5 birim indi. Hareketli makara tavana yaklaştı. Her kol 18,75 birim kısalırken yük de 18,75 birim yükseldi."
    }
  }
};
