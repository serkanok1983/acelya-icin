window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["basit-makineler"] = {
  "slug": "basit-makineler",
  "title": "Basit Makineler: Kuvvetin Yol Bedeli",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Bir kutuyu daha az kuvvetle yukarı taşırken aynı işi nasıl yaparsın? Aynı rafa iki yol kur.",
  "hook": "Bir kutuyu daha az kuvvetle yukarı taşırken aynı işi nasıl yaparsın? Sandık bir metre yüksekteki rafa çıkacak. Doğrudan kaldırmak yerine önüne uzun bir rampa koydun. Elin hafifledi. Peki sandığa verdiğin enerji azaldı mı? Önce benzer bir değiş tokuşu makarada izle.",
  "predict": "İpin serbest ucunu seçtiğin kadar aşağı çektiğinde yük kaç birim yükselir?",
  "transfer": {
    "prompt": "Dört metrelik rampada artık sabit 10 N sürtünme var. Yine aynı yükü taşırsan elinin verdiği işin yüzde kaçı yükselmeye gider?",
    "answer": "Sürtünmeye karşı 4 × 10 = 40 J ek iş gerekir. Toplam 160 J işin 120 J kadarı yüksekliğe gider. Verim 120 ÷ 160 = %75."
  },
  "bigIdea": "Ağır bir yükü azar azar yükseltmek ile hafif bir yükü uzunca bir yol boyunca çekmek aynı işi gerektirebilir. Sabit süratle çekerken sürtünme yoksa verdiğin işin tamamı yükün potansiyel enerjisine gider.",
  "story": [
    "Perde provasındasın. Yere bir bant yapıştırıp ipin ucunun yerini işaretledin. Arkadaşın da perdenin alt kenarına hizalı bir çizgi çekti. Prova sonunda iki çizgiden itibaren ölçtüğünüz uzaklıklar farklı. Hangi ölçümü tekrarlamalısınız?",
    "İşaretlerden birini ip boyunca yukarı doğru izle. Tavandaki makara çekişinin yönünü değiştirir. Biraz daha ileride, perdeye bağlı makaranın iki yanında ip aşağı ve yukarı uzanır. Perde bir karış yükseldiğinde bu iki kolun her biri bir karış kısalır. Ölçümler arasındaki fark tam da beklediğin şey.",
    "Vitruvius, <em>Mimarlık Üzerine</em> adlı eserinin onuncu kitabında ağır taşların nasıl kaldırıldığını anlatır. İp, üst ve alt makara gruplarının arasından geçerek bir mile sarılır. Milin kolunu çeviren elin izlediği çemberi de hesaba katarsan kuvvetten iki ayrı yerde nasıl kazanıldığını görebilirsin."
  ],
  "core": [
    {
      "heading": "İşin iki çarpanını yaz",
      "body": "İdeal bir düzenekte çekme kuvveti yarıya indiğinde elinin yolu iki katına çıkar. Elinin verdiği işi hesaplarken yükün yükseldiği mesafeyi kullanırsan sonucu eksik bulursun.",
      "formula": "W<sub>giriş</sub> = Fs = mgh + W<sub>kayıp</sub><br>η = mgh/(Fs), &nbsp; M = mg/F = η(s/h)",
      "formulaNote": "F çekme kuvvetini, s elinin aldığı yolu, h yükselmeyi gösterir. Kayıplar sürtünme gibi etkilerle iç enerjiye dönüşen paydır. Bu hesapta yük sabit hızla hareket eder.",
      "more": "Kuvveti yarıya indirince iş de yarıya iner mi?",
      "further": [
        "200 N ağırlığındaki perdeyi 1 m kaldırmak için doğrudan 200 N uygulayabilirsin. İki kollu ideal palangada 100 N yeter, fakat 2 m ip çekersin. Her iki durumda da yaptığın iş 200 J. Ağırlığı çekme kuvvetine böldüğünde <strong>mekanik kazancı</strong>, perdedeki enerji artışını elinin yaptığı işe böldüğünde <strong>verimi</strong> bulursun."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yükü tutan kolları say",
      "body": "İdeal makarada gerilme ipin her yerinde aynıdır. Yükü taşıyan iki dikey kol ağırlığı paylaşır. Tavana sabit bir makara ise yalnızca ipin çekilme yönünü değiştirebilir.",
      "formula": "nT = mg, &nbsp; F<sub>ideal</sub> = mg/n<br>s = nh, &nbsp; F = mg/(nη)",
      "formulaNote": "m, hareketli blokla yükün toplam kütlesidir. Son bağıntıda bütün kayıpları tek bir verimle temsil ediyoruz. Bu yaklaşık hesap, her koldaki gerilmeyi ayrı ayrı vermez.",
      "more": "Makaralardan hangileri yükle hareket ediyor?",
      "further": [
        "Yalnızca perdeyi ve ona bağlı bloğu bir çerçeve içine al. Çerçevenin üstünden geçen n düşey ip kolu varsa her biri bloğu T kuvvetiyle yukarı çeker. Kütlesiz, uzamayan bir ipte ve kayıpsız makaralarda gerilme her yerde aynıdır. Sabit hızda nT = mg olur. Blok h kadar yükseldiğinde n kolun her biri h kadar kısalır. Serbest uçtan çekmen gereken ip uzunluğu böylece nh olur.",
        "Sahne perdesi ve hareketli parçalardan oluşan 80 kg’lık yük 1,5 m yükselecek. Çekme kuvveti en çok 200 N, verim %80. Bir, iki, dört ve altı kol arasından en az ip çekerek işi yapabileceğin düzeni seç. g = 9,81 m/s² al.",
        "Yükün ağırlığı 784,8 N. Dört kolu denediğinde 784,8/(4 × 0,8) = 245,25 N gerekiyor. Dört kol bile sınırı aştığına göre bir ve iki kolu da eleyebilirsin.",
        "Altı kolda F = 784,8/(6·0,8) = 163,5 N. İdeal kuvvet 784,8/6 = 130,8 N’dur; modeldeki kayıplar giriş kuvvetini yükseltir. Yol kısıtı s = nh = 6·1,5 m = 9 m verir.",
        "Yükün kazandığı enerji W_yararlı = mgh = (784,8 N)(1,5 m) = 1.177,2 J. Giriş işi W_giriş = Fs = (163,5 N)(9 m) = 1.471,5 J.",
        "Kayıp 1.471,5 − 1.177,2 = 294,3 J. Denetim: 1.177,2/1.471,5 = 0,8. Palanga sekmesini sıfırlayıp m = 80 kg, n = 6, h = 1,5 m ve η = 0,8 seçerek bu bütçeyi tabloda doğrula.",
        "Altı destek koluyla kuvvet 163,5 N’a iner. Perdeyi 1,5 m kaldırmak için 9 m ip çekersin. Girişteki 1.471,5 J enerjinin 294,3 J kadarı kayıplara gider."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Rampayı uzat",
      "body": "Aynı yüksekliğe çıkan uzun bir rampada ağırlığın yüzeye paralel bileşeni küçülür. Sürtünme varsa uzun yolun bir bedeli olabilir. Kayba harcanan işi de ayrıca hesaba kat.",
      "formula": "F = mg(sin θ + μₖ cos θ)<br>η = sin θ/(sin θ + μₖ cos θ)",
      "formulaNote": "Atölyede L’yi sabit tutup açıyı değiştirirsen bu kez yükün ulaştığı yükseklik de değişir. μₖ, kayan kutuyla yüzey arasındaki kinetik sürtünme katsayısıdır.",
      "more": "Daha uzun rampada neyi sabit tuttun?",
      "further": [
        "Kutuyu sabit hızla rampa boyunca yukarı çekerken hem ağırlığın rampaya paralel bileşenini hem de sürtünmeyi dengelemen gerekir. Birincisi mg sin θ. İp yüzeye paralelse ikincisi μₖmg cos θ. Rampa boyunca L yol aldığında h = L sin θ kadar yükselirsin. Aynı yüksekliğe daha sığ bir rampayla çıkabilmek için daha uzun yol katetmen gerekir. Sabit h için sürtünmeye karşı yaptığın iş μₖmgh cot θ olur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Çarktan vidaya geç",
      "body": "Çarkı bir tur çevirince elin büyük çemberin çevresini dolaşır. Aynı turda bir vida yalnız bir adım kadar ilerleyebilir. İki yol arasındaki büyük fark kuvvet kazancına dönüşür.",
      "formula": "Çark–mil: M<sub>ideal</sub> = R/r<br>Vida: M<sub>ideal</sub> = 2πR/p<br>τ<sub>vida,giriş</sub> = mgp/(2πη)",
      "formulaNote": "R’yi artırmak vidanın giriş kuvvetini azaltır, sabit p ve η için gerekli torku azaltmaz. Tork N·m ile, dönme işi ∫τ dφ joule ile ifade edilir; aynı boyut farklı nicelikleri özdeş yapmaz.",
      "more": "Çark ve vida: dönmeyi yola çevirmek",
      "further": [
        "Çark ile mil aynı φ açısı kadar döner. Büyük yarıçap R’de giriş yolu Rφ, küçük yarıçap r’de yük yolu rφ olur; ideal tork dengesi FR = mgr’dir. Tek ağızlı vidada ise bir tam turda el 2πR yol alırken yük p kadar ilerler. İdeal durumda bir tur için F·2πR = mgp yazmak kuvveti verir. q turda φ = 2πq’dur. Sayfadaki p kontrolü milimetre gösterir; formüle metre olarak girer. p burada tek ağızlı vidanın hem adımı hem bir tur ilerlemesidir; çok ağızlı vidada bu iki uzunluk aynı olmak zorunda değildir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Küçük hareketle sına",
      "body": "Bir makineyi çok az oynattığını düşün. Kuvvetlerin uygulandığı noktalar ne kadar ilerledi? İdeal dengede giriş ve çıkış işlerinin büyüklüklerini bu küçük yollardan karşılaştırabilirsin.",
      "formula": "F ds = mg dh &nbsp; ⇒ &nbsp; F = mg·dh/ds<br>Dönme için: δW = τ δφ",
      "formulaNote": "Burada kuvvet ve tork hareket boyunca işi sağlayan yönleriyle kullanılır. Sabit hız/kayıpsızlık varsayımı esastır; ivmelenen parçaların kinetik enerjisini eklemeden bu dengeyi dinamiğe taşıyamazsın.",
      "more": "Sanal iş: dört düzenek için bir denklem",
      "further": [
        "İdeal, kayıpsız ve tek bağımsız hareketi olan düzeneği çok küçük, geometrik kısıtla uyumlu bir miktar ilerlet. Giriş kuvvetinin işi F ds, yükün enerji artışı mg dh olmalıdır. h = h(s) ise F = mg dh/ds çıkar. Palangada dh/ds = 1/n; rampada sin θ; çark–milde r/R; vidada p/(2πR). Dört ayrı kuvvet formülü tek bir geometrik türevden doğar. Bu, <strong>sanal iş</strong> yaklaşımının bu sistemlerdeki karşılığıdır. Verimle kurulan toplu kayıp modeli ya da kinetik sürtünme ayrıca eklenir; ideal bağıntı tek başına gerçek kayıpları tahmin etmez."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Palangada önce iki destek kolu ve %100 verim seçerek çizimdeki düzeni kur. Sonra verimi azalt. Rampada, çarkta ve vidada da elinin yolunu yükün ilerleyişinden ayrı ölç.",
    "experiments": [
      {
        "title": "İpi dört koldan taşı",
        "predict": "Verim azalırsa aynı yüksekliğe ulaşmak için daha uzun ip mi yoksa daha büyük kuvvet mi gerekir?",
        "do": "Palangayı sıfırla. Dört destek koluyla yükü 1 m yükselt. Önce %80, sonra %100 verimde çekme kuvvetini oku. Verimi %100’de bırakıp altı kol seç ve ip uzunluğuna bak.",
        "observe": "Önce çekilen ipi, sonra kuvveti karşılaştır. Dört kolda her iki denemede de 4 m ip çektin. Verim %80 iken çekme kuvveti yaklaşık 122,6 N, kayıp 98,1 J. Kayıpları kaldırınca 98,1 N yeterli oldu. Altı kola geçtiğinde bu kuvvet 65,4 N’a indi ve ip yolu 6 metreye çıktı.",
        "explain": "Ağırlık 392,4 N. İlk denemede kuvvet oranı 392,4/122,625 = 3,2. Aynı sonucu kol sayısıyla verimi çarparak da bulursun. Dört ya da altı kolla kayıpsız kaldırdığında yükün kazandığı enerji 392,4 J.",
        "id": "deney-dort-kolun-kazanci-neden-3-2"
      },
      {
        "title": "Rampada kaybı ölç",
        "predict": "Eğim azalınca sürtünmeye yapılan iş de azalır mı?",
        "do": "Eğik düzlemi sıfırla. 40 kg’lık kutuyu 30° eğimli yüzeyde 4 m çek. Sürtünme katsayısını 0,2’den sıfıra indir. Sonra katsayıyı 0,2’ye getirip yolu iki katına çıkar.",
        "observe": "Sürtünme kuvvetiyle kat edilen yolu birlikte oku. Başta 2 m yükseldin. Yaklaşık 68 N sürtünme kuvvetine karşı 4 m boyunca 271,9 J harcadın. Sürtünme yokken aynı yükselme için yalnızca 784,8 J yeterli. İlk sürtünme katsayısıyla 8 m gidersen kayıp yaklaşık 543,7 J olur.",
        "explain": "Kayıp, sürtünme kuvveti ile rampa boyunca alınan yolun çarpımıdır. Aynı eğimde iki kat yol alınca yararlı iş de iki katına çıktı. Bu yüzden sürtünmeli iki denemede verim aynı kaldı.",
        "id": "deney-rampadaki-271-8627-joule-nereye-gider"
      },
      {
        "title": "Çarkı büyüt",
        "predict": "Mil aynı kaldığında çarkı büyütmek elinin yolunu nasıl değiştirir?",
        "do": "Çark ve mil deneyini sıfırla. Bir turda elin ve yükün aldığı yolları oku. Milin yarıçapını 0,1 m’de bırakıp yalnızca çarkın yarıçapını 0,4 m’den 0,8 m’ye çıkar.",
        "observe": "Bir turun sonunda iki çevreyi karşılaştır. Elin bir turda yaklaşık 2,51 m yerine 5,03 m yol alıyor. Uyguladığın kuvvet 61,31 N’dan 30,66 N’a iniyor. Yük iki durumda da 0,628 m yükseliyor. Giriş torku 24,525 N·m ve giriş işi yaklaşık 154,1 J.",
        "explain": "Mil de çark da birer tam tur döndü. Milin çevresi değişmediğinden aynı uzunlukta ip sarıldı. Geniş çarkta daha uzun kuvvet koluna daha küçük bir kuvvet uyguladın.",
        "id": "deney-carki-buyut-kuvvet-yariya-yol-ikiye"
      },
      {
        "title": "İnce adımla ilerle",
        "predict": "Adımı yarıya inen vida aynı mesafeyi kaç turda ilerler?",
        "do": "Vida sekmesinde Bu deneyi sıfırla: m = 100 kg, Kol yarıçapı R = 0,2 m, Bir tur ilerleme p = 5 mm, Dönüş sayısı q = 2 tur, η = 0,3. Sonra p’yi 2,5 mm, q’yu 4 tur yap. Diğerlerini koru.",
        "observe": "Tur sayısıyla toplam el yolunu eşleştir. Adım 5 mm iken iki turda elin yaklaşık 2,51 m ilerliyor ve 13,01 N uyguluyorsun. Adım 2,5 mm iken dört tur gerekiyor. Yol yaklaşık 5,03 m, kuvvet 6,51 N oluyor. İki denemede de 32,7 J giriş işinin 9,81 J kadarı yükün potansiyel enerjisine ekleniyor.",
        "explain": "p yarıya inince kuvvet ve tork yarıya iner; aynı h = pq için tur sayısı iki katına çıkar. İş, tork ile açının çarpımıdır ve aynı kalır. Bu sonuç η’nın sabit tutulduğu modele aittir; gerçek bir vidanın adım değişikliğinin verimi veya kilitlenmesi burada hesaplanmaz.",
        "id": "deney-vidanin-adimini-yariya-indir-turu-ikiye-cikar"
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
    "title": "Bir metrelik raf",
    "prompt": "Ağırlığı 120 N olan kutuyu 4 m uzunluğunda sürtünmesiz rampadan 1 m yükseltiyorsun. Sabit süratte hangi kuvvet gerekir?",
    "steps": [
      "Yükseklik artışı 1 m. Kutuya kazandıracağın potansiyel enerji 120 × 1 = 120 J.",
      "İpin çekildiği yol 4 m. Her metrede 120 ÷ 4 = 30 J aktarmalısın.",
      "Çekme yönü yol boyunca olduğu için gereken kuvvet 30 N."
    ],
    "result": "Rampayı 2 m’ye kısaltırsan 60 N gerekir. İş yine 120 J, ama aynı işi daha kısa yolda yaparsın."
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
      "question": "İdeal iki kollu palangada yük 30 cm yükseldi. Çekilen ip ne kadar?",
      "options": [
        "60 cm",
        "15 cm",
        "30 cm",
        "90 cm"
      ],
      "answer": 0,
      "explanation": "İki kol da otuzar santimetre kısalır."
    },
    {
      "question": "Bir metre yükselmek için 6 m sürtünmesiz rampa kullanılıyor. 120 N ağırlığı sabit süratle çekmek için ne gerekir?",
      "options": [
        "60 N",
        "120 N",
        "20 N",
        "720 N"
      ],
      "answer": 2,
      "explanation": "Gereken 120 J işi altı metreye yayarsın."
    },
    {
      "question": "Giriş işi 200 J, yararlı iş 150 J. Verim kaçtır?",
      "options": [
        "%25",
        "%75",
        "%50",
        "%100"
      ],
      "answer": 1,
      "explanation": "Yararlı işe dönüşen pay 150 ÷ 200 = 0,75."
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
  },
  "reading": {
    "question": "Bir kutuyu daha az kuvvetle yukarı taşırken aynı işi nasıl yaparsın?",
    "intro": "Sandık bir metre yüksekteki rafa çıkacak. Doğrudan kaldırmak yerine önüne uzun bir rampa koydun. Elin hafifledi. Peki sandığa verdiğin enerji azaldı mı? Önce benzer bir değiş tokuşu makarada izle.",
    "lens": "Beyaz işaretleri izle. İpin serbest ucu inerken yükü taşıyan iki kolun her biri ne kadar kısalıyor? İki kısalmayı topla.",
    "practice": "Aynı rafa iki yol kur",
    "takeaway": "Makineden ne kazandığını anlamak için kuvvetle birlikte kuvvetin uygulandığı noktayı da izle. İdeal makinede daha küçük kuvvet uyguladığın noktayı daha uzun bir yol boyunca hareket ettirirsin."
  }
};
