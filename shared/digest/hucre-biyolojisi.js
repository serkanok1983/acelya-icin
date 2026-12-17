window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hucre-biyolojisi"] = {
  "moments": {
    "Sekiz küp": {
      "at": 530,
      "question": "Neden daha sekiz parça olmadan 40 birimkareye ulaştın?",
      "description": "İki yönde birer aralık açıldı. Dört prizma var. İki kez sekiz birimkare ekledin. Üçüncü yöndeki yüzler hâlâ içeride."
    },
    "İki dikdörtgen prizma": {
      "at": 530,
      "question": "İki parçayı biraz daha uzaklaştırırsan sayacın artması gerekir mi?",
      "description": "Bir aralık açıldı. Bir yanda dört, karşısında dört kare var. Dış yüzey 32 birimkare oldu. Bundan sonra değişen yalnızca iki parçanın arasındaki uzaklık."
    }
  },
  "slug": "hucre-biyolojisi",
  "predict": "Küpü seçtiğin biçimde ayırdığında dışarıya açık alan 24 birimkareden kaça çıkar? Toplam hacmin ne olmasını bekliyorsun?",
  "transfer": {
    "prompt": "Aynı miktarda malzemeyle biri 2 × 2 × 2 boyutlarında bir küp, öteki 1 × 2 × 4 boyutlarında bir levha yapıyorsun. Tüm yüzleri açıkken hangisinin birim hacmine daha fazla alan düşer? Sonuç, hücrelerin şekli konusunda sana ne düşündürüyor?",
    "answer": "İkisinin de hacmi 8 birimküp. Küpün alanı 24, levhanınki 2 × (2 + 4 + 8) = 28 birimkare. Birim hacim başına küpte 3, levhada 3,5 birimkare var. Yassılaşma, aynı hacme daha çok dış alan kazandırabilir. Zarın geçirgenliğini bilmeden hangi hücrenin daha çok madde alacağını kesinleştiremeyiz."
  },
  "title": "Hücre Biyolojisi",
  "field": "Biyoloji",
  "level": "Lise",
  "minutes": 40,
  "tagline": "Bir küpü ayırıp yeni yüzlerini say. İçeride ne kadar yer kaldığını ölç. Bir hücre büyüdüğünde zardan madde alışverişinin neden zorlaşabildiğini keşfet.",
  "hook": "Sıcak suyla temas eden yüzeyi görmek için patatese kabuğundan başlayabilirsin. Bıçağın ilk geçtiği yerde suyun erişebileceği iki yeni yüz belirir. Hücrede bu sınırın görevini zar üstlenir.",
  "bigIdea": "Hücre maddeyi zarı üzerinden alır ve verir. Şeklini koruyarak büyüdüğünde her birim hacme düşen zar alanı azalır. Bunu anlamanın ilk adımı, yüzey alanı ile hacmi ayrı ayrı saymak.",
  "story": [
    "Bir buz kalıbının sekiz gözünü doldurdun. Buzları birbirine yapıştırıp daha büyük bir küp yaptığında komşu yüzler arada kalır. Dışarıdan bakınca hangi yüzleri artık saymıyorsun? Şimdi işlemi tersine çevir. Küpleri ayırırken geri gelen yüzleri say. Birbirine değen iki parçanın her birine ait birer yüz bulacaksın.",
    "Peki bir hücre aynı sorunu nasıl çözer? İnce bağırsağın iç yüzünü döşeyen bazı hücrelerin dışa bakan zarında parmak gibi uzanan küçücük çıkıntılar var. Bu <strong>mikrovilluslar</strong> hücrenin hacmini pek artırmadan daha çok zarı bağırsak içeriğiyle buluşturur. Düz sandığın bir duvar daha yakından bakınca ince bir fırça gibi görünür.",
    "İki örnek arasındaki fark biyoloji için önemli. Biri katı bir parçanın dış alanıyla ilgili. Ötekinde zarın içine yerleşmiş taşıyıcı proteinler de işe karışır. Taşınacak moleküle uygun taşıyıcının sayısını sabit tutarsan, zarın genişlemesi tek başına geçişin aynı oranda hızlanacağını göstermez."
  ],
  "core": [
    {
      "heading": "Bir yüzü büyüt, sonra küpü doldur",
      "body": "Bir kenarı 1 birim olan küpün yüzey alanı 6 birimkare, hacmi 1 birimküp. Kenarı iki katına çıkar. Her yüze artık dört kare sığıyor. Küp iki katlı ve her katta dört küçük küp var. Böylece yüzey alanı 6’dan 24’e, hacim 1’den 8’e çıkıyor. Birim hacme düşen alan ise 6’dan 3’e iniyor.",
      "more": "Küpü üç yönde eşit bölersek",
      "further": [
        "Kenar uzunluğu L olan bir küpün bir yüzünde L², altı yüzünde 6L² alan bulunur. Hacmi L³ olur. Oranın birimi uzunluğun tersidir. Örneğin alanı µm², hacmi µm³ ile yazarsan oranı µm⁻¹ ile belirtirsin.",
        "Her kenarı n eşit parçaya bölersen n³ küçük küp elde edersin. Küpler birbirinden ayrıldığında her birinin yüzeyi 6(L/n)² olur. Toplam alan n katına çıkar. Aynı küpleri boşluksuz dizdiğinde ise iç yüzler yeniden dış dünyaya kapanır."
      ],
      "formula": "Alan / hacim = 6L² / L³ = 6 / L",
      "formulaNote": "Bu hesap şekli koruyarak büyüttüğün bir küp için geçerli.",
      "advancedFormula": true
    },
    {
      "heading": "Yüzeyden merkeze ikinci bir yol var",
      "body": "Bir maddenin hücreye girmesi ilk adım. Moleküller içeride rastgele hareket eder. Bir bölgede daha çok molekül varsa oradan seyrek bölgeye geçenlerin sayısı genellikle daha fazladır. Bu net yayılmaya <strong>difüzyon</strong> denir. Yol iki katına çıkınca aynı yayılma için beklenecek süre yaklaşık dört katına çıkar.",
      "more": "Kürenin merkezinde yarıya ulaşmak",
      "further": [
        "Başlangıçta izlediğin madde kürenin içinde hiç yok. Yüzeydeki derişimi sabit tut. Merkezdeki derişimin bu değerin yarısına erişmesi için geçen süreye t½ diyelim. D difüzyon katsayısı, a kürenin yarıçapıdır.",
        "a’yı 20 katına çıkardığında t½ değeri 20 × 20 = 400 katına çıkar. Katsayıyı değiştirmedik. Hücre içindeki akışlar, bağlanma ve başka taşıma mekanizmaları bu basit hesabın dışında kalır."
      ],
      "formula": "t½ ≈ 0,1388 × a² / D",
      "formulaNote": "0,1388 katsayısı bu başlangıç ve sınır koşullarında kürenin merkezi için hesaplanmıştır.",
      "advancedFormula": true
    },
    {
      "heading": "Zarın hangi kapısı açık?",
      "body": "Hücre zarı çift katlı bir lipit tabakasıdır. Oksijen gibi küçük ve yüksüz bazı moleküller bu tabakadan doğrudan geçer. İyonlar içinse kanal ya da taşıyıcı proteinler gerekir. <strong>Seçici geçirgenlik</strong> yüzünden bir zarın aynı alanından geçen iki farklı maddeyi aynı hızda görmeyebilirsin.",
      "more": "Taşıyıcılar dolduğunda eğri neden yataylaşır?",
      "further": [
        "Dışarıdaki derişim C, içerideki ihmal edilecek kadar küçük olsun. Basit difüzyonda geçirgenlik P sabitse C’yi iki katına çıkarmak akıyı da iki katına çıkarır. Kolaylaştırılmış difüzyonda ise taşıyıcıların aynı anda bağlayabileceği molekül sayısı sınırlıdır. Hepsi çalışırken yeni moleküller sıra bekler.",
        "Her iki durumda da net hareket kendiliğinden gerçekleşebilen yöndedir. Bir iyonu elektrokimyasal eğiliminin tersine taşımak enerji gerektirir. Örneğin sodyum-potasyum pompası bir ATP harcadığı çevrimde üç Na⁺ iyonunu dışarı, iki K⁺ iyonunu içeri taşır."
      ],
      "formula": "J<sub>basit</sub> = P × C<br>J<sub>taşıyıcı</sub> = J<sub>maks</sub> × C / (K<sub>M</sub> + C)",
      "formulaNote": "Taşıyıcılı modelde C = K<sub>M</sub> iken akı en yüksek değerinin yarısıdır.",
      "advancedFormula": true
    },
    {
      "heading": "Su yer değiştirince hacim de değişir",
      "body": "İki yanda basınç aynı olsun. Zar suyu geçiriyor, çözünen maddeyi geçirmiyor. Net su geçişi, çözünenin daha seyreltik olduğu taraftan daha derişik olduğu tarafa doğrudur. Buna <strong>osmoz</strong> denir. Örneğin alyuvarın dışında bu tür tanecikler daha azsa su içeri girer ve alyuvar şişer.",
      "more": "İçerideki taneciklerin sayısı sabitken",
      "further": [
        "İçeride çözünen madde miktarı sabit kalırsa içeri giren su onu seyreltir. Modelde hücrenin suya yer açmayan kısmı Vᵦ, başlangıç hacmi V₀, etkin tanecik derişimleri başlangıçta c₀ ve dışarıda c<sub>dış</sub> olsun. Basınç farkını ihmal edersek dengede iki derişim eşit olur.",
        "Modeldeki hacim 150 fL’ye ulaştığında zarın bütünlüğü bozuluyor. Bu sınırdan ötede denklemin verdiği denge hacmine ulaşılmaz. Bu eşik, her alyuvar için değişmez bir değer olarak alınamaz."
      ],
      "formula": "V = Vᵦ + (V₀ − Vᵦ) × c₀ / c<sub>dış</sub>",
      "formulaNote": "Burada dış derişimin sabit ve sıfırdan büyük olduğunu varsayıyoruz.",
      "advancedFormula": true
    },
    {
      "heading": "Daha yakından bakınca ne seçilir?",
      "body": "Bütün canlılar bir ya da daha çok hücreden oluşur. Hücreler var olan hücrelerin bölünmesiyle ortaya çıkar. Ökaryot hücrelerin tipik özelliği, DNA’nın büyük bölümünü çevreleyen çekirdek zarıdır. Prokaryotlarda bu zar yoktur. Peki mikroskopta bir yapıyı seçemediğinde, onun hücrede bulunmadığından ne kadar eminsin?",
      "more": "İki noktayı ayrı görmek",
      "further": [
        "Büyütme, görüntünün boyutunu değiştirir. Ayırma gücü ise birbirine yakın ayrıntıları seçebilmenle ilgilidir. Abbe bağıntısı, dalga boyu λ ve objektifin sayısal açıklığı NA üzerinden ayırt edilebilen ayrıntı boyutu için yaklaşık bir sınır verir.",
        "550 nm ışık ve NA = 1,40 ile sınır yaklaşık 196 nm olur. Bu ölçek, çapı binlerce nanometre olan bir çekirdeği seçmeye yetebilir. Birkaç on nanometrelik bir ribozomun biçimini görmek içinse çok daha ince ayrıntıları ayırman gerekir."
      ],
      "formula": "d ≈ λ / (2 × NA)",
      "formulaNote": "Küçük d daha yakın ayrıntıları ayırt edebilmen demektir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#iz-atolyesi\">Katları yeniden incele.</a> Sonra üçüncü bölümde küpün boyunu değiştir. Bir katın yüzeyle temasını gösteren çizim ile kürenin merkezine ulaşma süresini veren modeli ayrı ayrı yorumla.",
    "experiments": [
      {
        "title": "Aynı nesne, iki ayırma sınırı",
        "id": "deney-mikroskobun-duvari",
        "predict": "Aynı dalga boyunda daha geniş açıklıklı bir objektifle bakınca iki küçük ayrıntıyı seçmek kolaylaşır mı?",
        "do": "İkinci bölümde önce <strong>Kuru objektif</strong>, sonra <strong>Yağ immersiyonu</strong> ayarını seç. İki ayırma sınırını yaz. Mor ışıkta ne değiştiğine bak.",
        "observe": "550 nm ışıkta sınır yaklaşık 423 nm’den 196 nm’ye iner. 400 nm ışıkta yaklaşık 143 nm olur. Ribozom bu sınırların hangisinden büyük?",
        "explain": "Ribozom üç sınırdan da küçük kalır. Bir yapıyı seçmek için sadece görüntüyü büyütmek yetmez. Yapının ölçeğini ayırma sınırıyla karşılaştır."
      },
      {
        "title": "Merkeze ulaşmak kaç kat uzun sürer?",
        "id": "deney-boy-20-kat-sure-400-kat",
        "predict": "Çapı yirmi katına çıkardığında merkeze ulaşma süresi yirmi katına mı çıkar?",
        "do": "Üçüncü bölümde 1 µm ile 20 µm seçeneklerinde <strong>Kuram t½</strong> değerlerini karşılaştır. Ardından 20 µm kenarlı küpte bölme sayısını 5 yap.",
        "observe": "Kürede 16,5 µs ile 6,61 ms değerlerini aynı birime çevir. Küpte alan 2.400’den 12.000 µm²’ye çıkarken hacim kaç µm³ kaldı?",
        "explain": "Kürenin merkezinde süre yaklaşık 400 katına çıkar. Küpü her yönde beşe bölmek dış alanı beş katına çıkarır. Hacim 8.000 µm³ kalır. İki hesap farklı soruları yanıtlıyor."
      },
      {
        "title": "Bir alyuvarın içindeki su",
        "id": "deney-alyuvar-tuzlu-su-ve-saf-su",
        "predict": "Dışarıda çözünmüş taneciklerin derişimi artarsa içerideki tanecik sayısı mı, su miktarı mı değişir?",
        "do": "Dördüncü bölümdeki osmoz modelinde <strong>%0,45 NaCl</strong> seçeneğini işaretle. <strong>Sonuca atla</strong> düğmesine bas. Hipertonik ortam için tekrarla.",
        "observe": "İlk durumda hacim 137,7 fL, ikinci durumda 62,1 fL olur. İki durumda da içerideki çözünen miktarını gösteren kartta ne yazıyor?",
        "explain": "Modelde zardan geçen sudur. İçeride kalan çözünen miktarı değişmez. Hücre küçülürken aynı sayıda tanecik daha az suyla bir arada kalır."
      },
      {
        "title": "İşaret hangi bölmeye geçti?",
        "id": "deney-darbe-takip-isaret-bir-dalga-gibi-ilerler",
        "predict": "Başlangıçta aynı yerde görünen salgı proteinleri yirmi dakika sonra yine bir arada mı olur?",
        "do": "Beşinci bölümdeki takip süresini sırasıyla 0, 20 ve 60 dakikaya getir. Her seferinde işaretin en yoğun olduğu yeri bul.",
        "observe": "Başlangıçta işaretin tamamı endoplazmik retikulumda. Varsayılan örnekte yirminci dakikada yaklaşık %40’ı Golgi aygıtında. Altmışıncı dakikada ne kadarı hücrenin dışına çıktı?",
        "explain": "Salgı yolundaki geçiş süreleri moleküller arasında değişir. Bu yüzden aynı anda birkaç bölmede işaret görürsün. Modelde bir saatin sonunda beklenen salgılanmış pay yaklaşık %70’tir."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir köşenin üç yüzü",
      "body": "Köşedeki bir küçük küpün üç yüzü dışarıya açılır. Yüzey alanını hesaplarken üçünü de sayarsın. Dışarıya değen küçük küpleri sayarken aynı köşeye bir kez uğrarsın."
    },
    {
      "title": "İçeride kaç küçük küp kaldı?",
      "body": "İlk durumda her eksende sekiz sıranın ikisi dıştadır. İçeride 6 × 6 × 6 = 216 küçük küp kalır. Üç aralığı açtığında her eksende iki sıra daha dışarıyla buluşur. İçeride artık yalnız 4 × 4 × 4 = 64 küçük küp vardır."
    },
    {
      "title": "Hücrenin içinde de yüzey var",
      "body": "Mitokondrinin iç zarındaki kıvrımlara krista denir. Kıvrımlar, enerji dönüşümünde çalışan proteinlerin yerleşebileceği alanı genişletir. Hücre zarıyla mitokondri iç zarının temas ettiği ortamlar farklıdır."
    }
  ],
  "worked": {
    "prompt": "Kenar uzunluğu iki birim olan bir küpü ortadan ikiye ayır. Sonra ilk kesime dik bir kesimle her iki parçayı da birer kez daha ikiye böl. Hacim başına düşen alanı iki yoldan bulabilir misin?",
    "steps": [
      "Birinci kesim iki prizma verir. İkinci yönde her prizma ikiye ayrılır. Dört parçanın her biri 1 × 1 × 2 boyutlarında bir prizmadır.",
      "Bir prizmanın iki uç yüzü birer, dört yan yüzü ikişer birimkare. Toplam 2 + 8 = 10 eder. Dört prizmanın dış alanı 4 × 10 = 40 birimkare.",
      "Başlangıç alanı 24 birimkareydi. Her kesim dört birimkarelik iki yüz açtı. İki yönde 24 + 8 + 8 = 40 bulursun.",
      "Toplam hacim 4 × 2 = 8 birimküp. Alanı hacme böl. 40 / 8 = 5."
    ],
    "result": "Dört prizmanın toplam alanı 40 birimkare. Her birim hacme beş birimkare düşüyor. Aralıkları ters sırada açarak sonucu sınayabilirsin.",
    "title": "Dört prizmanın yüzeyini iki yoldan say"
  },
  "misconceptions": [
    {
      "myth": "Parçaları uzaklaştırdıkça yüzeyleri büyür.",
      "truth": "İki yüz dışarıya açıldığı anda alan hesabına girer. Aralığı daha da genişletmek bu yüzlerin boyutunu değiştirmez."
    },
    {
      "myth": "Büyük hücrenin mutlaka daha az zarı vardır.",
      "truth": "Aynı şekli koruyarak büyütürsen toplam yüzey artar. Hacim daha hızlı arttığı için birim hacim başına düşen yüzey azalır."
    },
    {
      "myth": "Difüzyon dengede durur.",
      "truth": "Dengede moleküller her iki yönde hareket etmeyi sürdürür. Uzun bir aralıkta iki yöndeki geçişlerin ortalamaları birbirini dengeler."
    }
  ],
  "glossary": [
    {
      "term": "Organel",
      "definition": "Hücre içinde belirli bir işi gören, çoğu zarla çevrili yapı; çekirdek, mitokondri, Golgi aygıtı gibi."
    },
    {
      "term": "Prokaryot",
      "definition": "DNA'sı zarla çevrili bir çekirdekte değil nükleoit bölgesinde bulunan, zarlı organeli olmayan hücre; bakteri ve arkeler."
    },
    {
      "term": "Ayırma gücü",
      "definition": "Bir mikroskobun iki yakın noktayı hâlâ ayrı gösterebildiği en küçük uzaklık; ışık mikroskobunda yaklaşık 200 nm."
    },
    {
      "term": "Seçici geçirgenlik",
      "definition": "Zarın bazı maddeleri geçirip bazılarını geçirmemesi ya da yalnız taşıyıcı proteinlerle geçirmesi."
    },
    {
      "term": "Kolaylaştırılmış difüzyon",
      "definition": "Bir maddenin taşıyıcı ya da kanal proteiniyle, enerji harcamadan, derişim farkı yönünde zardan geçmesi; taşıyıcılı olanı doyum gösterir."
    },
    {
      "term": "Aktif taşıma",
      "definition": "Bir maddenin ATP gibi bir enerji kaynağı harcanarak derişim farkına karşı taşınması; Na⁺/K⁺ pompası bunun örneğidir."
    },
    {
      "term": "Osmoz",
      "definition": "Suyun seçici geçirgen bir zardan, çözünen derişiminin düşük olduğu taraftan yüksek olduğu tarafa net geçişi."
    },
    {
      "term": "Endosimbiyoz",
      "definition": "Mitokondri ve kloroplastın, bir konak hücrenin içine alınıp onunla bütünleşmiş eski bakterilerden geldiğini söyleyen açıklama."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Hücrenin farklı noktalarındaki derişimleri bilirsen difüzyonun hangi yönde ilerleyeceğini tahmin edebilirsin. Fick yasalarıyla bu farkı akıya bağlarsın. Küre büyüdüğünde neden daha çok beklediğini anlamak için aynı fikri merkezden yüzeye kadar her ince tabakaya uygularsın.",
      "Mikroskop görüntüsünden yüzey hesabına geçerken iki belirsizliği ayır. Ayrıntıların hangileri optik sınırın altında kalmış olabilir? Seçebildiğin düz bir kesitten tüm hücrenin yüzeyini tahmin etmek için biçimi hakkında hangi varsayımı yapman gerekir?"
    ],
    "topics": [
      "Hücre biyolojisi: endomembran sistemi ve protein hedeflemesi",
      "Biyokimya: Michaelis–Menten kinetiği",
      "Fizyoloji: zar potansiyeli ve iyon pompaları",
      "Difüzyon denklemi ve Fick yasaları",
      "Koligatif özellikler ve osmotik basınç",
      "Mikroskopi: kırınım sınırı, elektron ve floresan mikroskobu"
    ]
  },
  "quiz": [
    {
      "question": "Küpün her kenarı üç katına çıkarılırsa alanın hacme oranı nasıl değişir?",
      "options": [
        "Üç katına çıkar.",
        "Üçte birine iner.",
        "Aynı kalır."
      ],
      "answer": 1,
      "explanation": "Alan 9, hacim 27 katına çıkar. Orandaki değişim 9 / 27 = 1 / 3 olur."
    },
    {
      "question": "Sekiz katın yalnız dördüncü ve beşinci katları arasını açtın. Dördüncü kattaki 64 küçük küpten kaçı dışarıya değiyor?",
      "options": [
        "Dördü",
        "Yirmi sekizi",
        "Altmış dördü"
      ],
      "answer": 2,
      "explanation": "Kenarın içindeki küçük küplerin de üst yüzü açıldı. Bu katta dışarıya değmeyen küçük küp kalmadı."
    },
    {
      "question": "Zar suyu geçiriyor, çözünmüş tanecikleri geçirmiyor. Basınçlar eşit ve dışarısı daha seyreltik. İlk net hareket ne yönde olur?",
      "options": [
        "Su içeri girer.",
        "Tanecikler dışarı çıkar.",
        "Su dışarı çıkar."
      ],
      "answer": 0,
      "explanation": "Bu koşullarda net su geçişi daha yüksek tanecik derişiminin bulunduğu iç ortama doğrudur. İçerideki tanecik sayısı sabit kalırken hacim artar."
    }
  ],
  "next": [
    {
      "href": "enzim-kinetigi.html",
      "title": "Enzim Kinetiği Laboratuvarı",
      "why": "Taşıyıcıların doyum eğrisine bir de enzimlerin gözünden bak. Sıcaklığı değiştirince eğri nasıl değişiyor?"
    },
    {
      "href": "fotosentez-solunum.html",
      "title": "Fotosentez ve Solunum Laboratuvarı: Enerji, Işık, Proton",
      "why": "Kloroplast ve mitokondri zarlarının iki yanında biriken protonları takip et. Bu farkın ATP üretimine nasıl katkıda bulunduğunu gör."
    },
    {
      "href": "mitoz-mayoz.html",
      "title": "Mitoz ve Mayoz Laboratuvarı",
      "why": "Bir hücre bölünürken DNA miktarının ve kromozom sayısının her evrede nasıl değiştiğini izle."
    },
    {
      "href": "sinir-hucresi-ve-aksiyon-potansiyeli.html",
      "title": "Sinir Hücresi ve Aksiyon Potansiyeli: Nernst, Hodgkin–Huxley, Eşik ve İletim",
      "why": "Na⁺/K⁺ pompasının kurduğu derişim farklarının nasıl bir elektrik sinyaline dönüştüğünü Nernst denklemi ve Hodgkin–Huxley modeliyle gösterir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Biology 2e, 4.2, Hücre boyutunun sınırları",
      "url": "https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells",
      "note": "Küplerle yüzey alanı ve hacim hesabı, hücrenin boyutu ve dış ortamla alışverişi."
    },
    {
      "title": "OpenStax · Biology 2e, 4.1 Studying Cells",
      "url": "https://openstax.org/books/biology-2e/pages/4-1-studying-cells",
      "note": "Hücre kuramı, mikroskopta büyütme ve ayırma gücü arasındaki fark."
    },
    {
      "title": "OpenStax · Biology 2e, 4.3 Eukaryotic Cells",
      "url": "https://openstax.org/books/biology-2e/pages/4-3-eukaryotic-cells",
      "note": "Mikrovilluslarla genişleyen hücre yüzeyi, mitokondri iç zarındaki kıvrımlar ve zarla çevrili bölmeler."
    },
    {
      "title": "OpenStax · Biology 2e, 5.2 Passive Transport",
      "url": "https://openstax.org/books/biology-2e/pages/5-2-passive-transport",
      "note": "Zardan difüzyon, taşıyıcılarla geçiş ve farklı derişimlerde hücrenin su alışverişi."
    },
    {
      "title": "OpenStax · Biology 2e, 5.3 Active Transport",
      "url": "https://openstax.org/books/biology-2e/pages/5-3-active-transport",
      "note": "Elektrokimyasal eğilim ve sodyum-potasyum pompasının çevrimi."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir hücre iki kat genişleyince zarı da ona yetişir mi?",
    "intro": "Bir patatesi haşlamadan önce küçük küplere ayırıyorsun. Tencereye giren patates miktarı aynı. Suya değen yüzeyi düşün. Hangi yüzler az önce patatesin içindeydi?",
    "lens": "Önce tek bir aralığın iki yanına bak. Yeni yüzler ne zaman ortaya çıkıyor? Parçalar uzaklaşırken alan sayacını izle.",
    "practice": "Dışarıya açılan yüzleri bul",
    "takeaway": "Önce hacmin değişip değişmediğini kontrol et. Sonra dışarıya açılan yüzleri sayıp alanı hacme böl. Bir hücrenin ne kadar madde alabileceğini tartışırken zarın hangi maddeleri geçirdiğini ve maddenin içeride ne kadar yol alacağını da hesaba kat."
  }
};
