window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hidrolik-sistemler"] = {
  "slug": "hidrolik-sistemler",
  "predict": "Sol piston 8 cm indiğinde sağda kaç dilimlik yağ göreceksin? Bu dilimlerin toplam yüksekliği kaç santimetre olacak?",
  "transfer": {
    "prompt": "Soldaki 10 cm² kesitli piston saniyede 2 cm iniyor. Sağ pistonun bir saniyede yalnızca yarım santimetre yükseldiğini ölçtün. Sağdaki alanı nasıl bulursun?",
    "answer": "Sol taraftan her saniye 10 × 2 = 20 cm³ yağ geliyor. Sağda 0,5 cm yüksekliğindeki dilimin hacmi de 20 cm³ olmalı. Alanı 20 / 0,5 = 40 cm² bulursun. Kaçak ya da sıkışma varsa bu çıkarım tek başına yetmez."
  },
  "title": "Hidrolik Sistemler: Debi, Yük ve Güç",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 28,
  "tagline": "Bir piston 8 cm inerken diğeri neden yalnız 4 cm yükseliyor? Yağı dilim dilim izle. Sonra silindir yavaşlarken motorun gücünün nasıl artabildiğini çöz.",
  "hook": "İki şırınganın uçlarını yağ dolu bir hortumla birleştirdin. Bir pistonu 8 cm itiyorsun. Öteki 4 cm ilerliyor. Aradaki 4 cm nerede?",
  "bigIdea": "Cetvel sana pistonun yolunu söyler. Kaç santimetreküp yağın yer değiştirdiğini bulmak için bu yolu pistonun etkin alanıyla çarp. Hacmi zamana böldüğünde debiyi, debiyi basınç farkıyla çarptığında ise akışın taşıdığı gücü bulursun.",
  "story": [
    "Şırıngaların dışına birer kâğıt şerit yapıştır. İlk pistonun her santimetresi için şeride bir çentik at. İç kesiti 10 cm² ise iki çentik arasında 10 cm³ yağ bulunur. Sağ şırınganın kesiti 20 cm² olunca aynı hacmi işaretlemek için çentikleri hangi aralıkla koymalısın?",
    "Animasyondaki renkli dilimler bu iki şeridin yaptığı işi üstleniyor. Solda boşalan hacimle sağda dolan hacmi gösteriyorlar. Tek tek yağ damlalarını izlemiyorsun. Yağın sıkışmadığını ve dışarı kaçmadığını kabul ettik.",
    "Şimdi sağ şırıngaya bir yük koyduğunu düşün. Yükle birlikte itmek için gereken kuvvet de değişti. İdeal düzende yükseklik farkını ve sürtünmeyi ihmal edersen aynı basınç artışı iki kat büyük alanda iki kat kuvvet sağlar. Buna karşılık o piston yarı yolu gider. İki tarafta kuvvetle yolu çarpıp işin nasıl korunduğunu denetle.",
    "Atölyede bir adım daha var. Bu kez yağı bir pompa gönderiyor. Akışın bir kısmı yükü hareket ettirmeden depoya dönebiliyor. Piston yavaşlayınca motorun da daha az güç harcayacağına karar vermeden önce yağın hangi yoldan gittiğine bak."
  ],
  "core": [
    {
      "heading": "Milin kapladığı yer",
      "body": "Pistonun bir yüzü tam bir dairedir. Öbür yüzüne bağlı mil, yağın itebileceği alanı küçültür. Geriye kalan halkayı bulmak için milin alanını dairenin alanından çıkar. Aynı debi daha küçük alanı daha hızlı doldurur. Piston çekilirken milin kapladığı hacim büyür, karşı taraftan girenden daha çok yağ çıkar.",
      "formula": "Aₚ = πD²/4; Aₕ = π(D² − d²)/4<br>v = Q/Aᵢ<br>Qₒ = Aₒ·v",
      "formulaNote": "Aᵢ beslenen, Aₒ boşalan alandır. Uzamada Aᵢ = Aₚ, çekilmede Aᵢ = Aₕ. Alan m², debi m³/s ise hız m/s çıkar."
    },
    {
      "heading": "Yükü ve dönüş hattını birlikte hesaba kat",
      "body": "Sabit hızda pistonun iki yüzündeki basınç kuvvetlerinin farkı, harekete karşı koyan yükü dengeler. Dönüş hattında basınç varsa pompa onun da üstesinden gelmeli. Denge denklemini hızla çarp. Her basıncın yanında alanla hızın çarpımı, yani o yüzdeki debi belirir. Böylece kuvvetlerden güçlere geçersin.",
      "formula": "pᵢAᵢ − pᵦAₒ = F<br>pᵢ = (F + pᵦAₒ)/Aᵢ<br>pᵢQ = Fv + pᵦQₒ",
      "formulaNote": "Pa·m³/s = W. pᵦQₒ gücü dönüş hattında tanka kadar harcanır. Silindir sürtünmesi, kaçak ve atalet bu modelde yoktur."
    },
    {
      "heading": "Bir turda yapılan iş",
      "body": "Pompanın bir turda süpürdüğü hacme deplasman denir. Bu hacmi basınç farkıyla çarpınca bir turun ideal işini bulursun. Aynı işi dönen milin tarafından hesaplarsan torkla 2π’yi çarparsın. İç kaçak çıkışa ulaşan debiyi azaltır. Sürtünme ise aynı işi yapmak için gereken torku artırır. Model bu etkileri hacim verimi ve mekanik verimle ayrı ayrı hesaba katıyor.",
      "formula": "Qₜ = Vd·n/60; Q = ηᵥQₜ<br>τ = ΔpVd/(2πηₘ); ω = 2πn/60<br>Pşaft = τω; Pakış = ΔpQ<br>Pakış/Pşaft = ηᵥηₘ",
      "formulaNote": "Vd m³/tur, n dev/dak. Son oran n > 0 ve Δp > 0 içindir; Δp = 0'da sayfa ideal yüksüz sınırı (Q = Qₜ) kullanır, n = 0'da tork hesaplanmaz."
    },
    {
      "heading": "Daralan açıklıkta ne değişir?",
      "body": "Dar bir açıklıkta yağ hızlanır. Akış daralıp ardından çevresindeki yağla karıştığında mekanik enerjinin bir bölümü iç enerjiye dönüşür. Bu örnekte debi, açıklık alanı ve basınç düşümünün kareköküyle orantılıdır. Alanı yarıya indirip aynı debiyi korumak istersen basınç düşümünün dört katına çıkması gerekir.",
      "formula": "Qvalf = C<sub>d</sub>·a·√[2(ps − pc)/ρ]<br>Pkısma = (ps − pc)·Qvalf",
      "formulaNote": "ps pompa çıkışındaki, pc silindir girişindeki basınç; ps ≥ pc. C<sub>d</sub> = 0,62 ve ρ = 850 kg/m³ sayfanın örnek sabitleridir. Türbülanslı orifis yaklaşımıdır; çok küçük debideki laminer akışı ve kavitasyonu çözmez."
    },
    {
      "heading": "Akışın ikiye ayrıldığı eşik",
      "body": "Basınç sınırlama valfi, atölyede <strong>relief</strong> adıyla gösteriliyor. Bu valf kapalıyken pompanın bütün debisi silindire gider. Kısma açıklığını daralttığında önce pompa basıncı yükselir. Basınç ayar değerine dayanınca valf açılır. O andan sonra daralttığın açıklıktan geçemeyen yağ depoya döner ve silindir yavaşlar.",
      "formula": "Qpompa = Qvalf + Qrelief<br>ps ≤ pᵣ; Qrelief ≥ 0; (pᵣ − ps)·Qrelief = 0<br>Prelief = ps·Qrelief",
      "formulaNote": "İdeal valf, ayar basıncının altında kapalı kalır. Valften akış geçiyorsa basınç ayar değerindedir. Model açılmanın ne kadar sürdüğünü hesaplamıyor."
    }
  ],
  "lab": {
    "intro": "Önce <strong>Silindir</strong> bölümünde iki yüzdeki alanları karşılaştır. <strong>Pompa</strong> bölümünde kayıpları ayır. <strong>Devre</strong> bölümünde ise akışın hangi kollara dağıldığını izle. Her deneye kendi sıfırlama düğmesiyle başla. Bu örnekleri kararlı çalışma modeliyle hesaplıyoruz. Sonuçlar yalnızca öğretim amaçlıdır.",
    "experiments": [
      {
        "title": "Aynı debi, iki farklı hız",
        "predict": "Hareket yönü değiştiğinde 12 L/dak giriş debisi aynı hızı mı verir?",
        "do": "Silindir bölümünü sıfırla. Hızı ve dönüş debisini yaz. Hareket yönünü uzamadan çekilmeye getir.",
        "observe": "Hız 39,79 mm/s’den 53,05 mm/s’ye çıkıyor. Dönüş debisi 9 L/dak iken 16 L/dak oluyor. Giriş basıncı da 43,54 bardan 59,72 bara yükseliyor.",
        "explain": "40 mm çaplı mil, 80 mm çaplı pistonun alanının dörtte birini kaplar. Aynı giriş debisi dörtte üçlük alanda 4/3 kat hız verir. Dönüşte 12 × 4/3 = 16 L/dak okumanın nedeni budur."
      },
      {
        "title": "Hacim verimi ile mekanik verimi ayır",
        "predict": "İç kaçak ortadan kalkarsa pompanın torku da azalır mı?",
        "do": "Pompa bölümünü sıfırla. Önce yalnız hacim verimini 1 yap. Torku yazdıktan sonra mekanik verimi de 1 yap.",
        "observe": "İlk değişiklikte debi 27’den 30 L/dak değerine çıkıyor. Tork 29,96 N·m kalıyor. İkinci değişiklikte tork 25,46 N·m oluyor.",
        "explain": "Pompa ilk durumda da içeride kaçan yağ için iş yapıyordu. Aynı basınç farkında, aynı devirde ve aynı mekanik verimde kaldığın için çıkışa daha çok yağ ulaşması tek başına torku değiştirmedi."
      },
      {
        "title": "Yavaşlayan silindir, artan motor gücü",
        "predict": "Açıklığın her daralmasında hız azalacak mı?",
        "do": "Devre bölümünü sıfırla. Açıklığı 10 mm²’den önce 8, sonra 7,5 ve en son 4 mm²’ye indir. Her adımda basınç sınırlama valfinin debisini izle.",
        "observe": "İlk iki ayarda hız 89,52 mm/s. Açıklık 7,5 mm² olunca depoya dakikada 1,16 litre gidiyor. Son ayarda bu değer 13,22 litreye çıkıyor. Hız 45,70 mm/s’ye iniyor.",
        "explain": "Ara değerleri de dene. Yaklaşık 7,84 mm² açıklıkta pompanın basıncı 80 bara ulaşıyor. Bu aşamadan sonra iki kolun toplamı 27 L/dak kalırken silindirin payı küçülüyor."
      },
      {
        "title": "Üç ayrı durma",
        "predict": "Hız sıfır olduğunda motorun güç harcayıp harcamadığını hangi göstergeden anlarsın?",
        "do": "Devre bölümünü sıfırla. Yükü 50 kN yap. Sonra açıklığı sıfıra indir. En son pompa devrini sıfırla.",
        "observe": "İlk iki durumda yağ depoya dönüyor ve mil yaklaşık 4,71 kW güç aktarıyor. Son adımda güçler sıfıra iniyor. Bazı basınçların yerinde çizgi görülüyor.",
        "explain": "İlk durumda model geri hareketi bir dayanakla engelliyor. İkinci durumda silindiri devreden ayırdın. Son adımda pompayı durdurdun. Çizgi, basıncı bu verilerle bulamadığını gösterir. Hapsolmuş yağ basınç altında kalabilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir saniyenin hesabı",
      "body": "Çekilmede dönüşle giriş arasında dakikada 4 litre fark var. Saniyede yaklaşık 66,7 cm³ eder. Milin kesiti 12,57 cm² ve saniyede içeri giren uzunluğu 5,305 cm. İkisini çarparsan aynı hacmi bulursun."
    },
    {
      "title": "Daha yavaş, daha fazla güç",
      "body": "Açıklık 10 mm²’den 4 mm²’ye inerken hız yaklaşık %49 düşüyor. Motorun vermesi gereken güç ise yaklaşık %21 artıyor. Bu karşılaştırmada pompanın devri sabit."
    },
    {
      "title": "Duran yükün yanından geçen güç",
      "body": "Silindir dururken dakikada 27 litre yağ 80 bar basınç farkıyla depoya dönüyor. Bir saniyede 3.600 joule enerji ısı olarak açığa çıkıyor."
    }
  ],
  "worked": {
    "title": "Motorun gücünden yüke ne kadar kalıyor?",
    "prompt": "Devreyi sıfırla. Açıklığı 4 mm² yap. Silindir girişinde 43,54 bar gerekiyor. Pompa 27 L/dak debi veriyor ve çıkış basıncı 80 barla sınırlı. Yük 20 kN. Pompa milinin gücünü ve yüke ulaşan payı bul.",
    "steps": [
      "Akışın tamamını açıklıktan geçirmek için yaklaşık 139,93 bar basınç düşümü gerekirdi. Oysa elinde yalnız 80 − 43,54 = 36,46 bar var. Basınç sınırlama valfi açılır.",
      "Orifis denkleminde 0,62 × 4 × 10⁻⁶ × √(2 × 3.646.000 / 850) ≈ 0,0002297 m³/s bulursun. Bu, dakikada 13,78 litre eder. Geri kalan 13,22 litre depoya döner.",
      "Piston alanı π × 0,08² / 4 ≈ 0,005027 m². Hız 0,0002297 / 0,005027 ≈ 0,0457 m/s. Yük gücü 20.000 × 0,0457 ≈ 914 W.",
      "Akışa giden güç 8.000.000 × (0,027 / 60) = 3.600 W. Pompanın toplam verimi 0,90 × 0,85 = 0,765 olduğundan milin 3.600 / 0,765 ≈ 4.706 W sağlaması gerekir.",
      "Tablodan topla. Kısma, basınç sınırlama ve dönüş hattı yaklaşık 838 + 1.762 + 86 = 2.686 W harcıyor. Pompadaki kayıplar da 4.706 − 3.600 = 1.106 W."
    ],
    "result": "Yüke ulaşan pay 914 / 4.706 ≈ %19,4. Kalan 3.792 W’ı pompa ve devre arasında paylaştırınca hesabın iki tarafta da aynı toplamı verdiğini görürsün."
  },
  "misconceptions": [
    {
      "myth": "Pompa her yükte aynı basıncı verir.",
      "truth": "Bu modelde sabit devir ve verimle pompa debisi sabit kalır. Yük ve akış yolları değiştiğinde gereken basınç değişir."
    },
    {
      "myth": "Yavaşlama enerji tasarrufunu gösterir.",
      "truth": "Aynı mesafe daha uzun sürede alınıyor. Harcanan enerjiyi karşılaştırmak için mil gücünün yanında bu süreye de ihtiyacın var."
    },
    {
      "myth": "Dönüş debisi daha büyükse dönüş gücü de büyüktür.",
      "truth": "5 bar basınçta 16 L/dak yaklaşık 133 W, 59,7 bar basınçta 12 L/dak ise yaklaşık 1.194 W taşır."
    }
  ],
  "glossary": [
    {
      "term": "Deplasman",
      "definition": "Pompanın bir turda süpürdüğü teorik hacim (Vd); sayfada cm³/tur olarak girilir."
    },
    {
      "term": "Debi",
      "definition": "Birim zamanda geçen hacim (Q); 1 L/dak = 10⁻³/60 m³/s."
    },
    {
      "term": "Halka alanı",
      "definition": "Pistonun mil tarafındaki etkin alanı: tam piston alanından mil kesitinin çıkarılmasıyla kalan alan."
    },
    {
      "term": "Karşı basınç",
      "definition": "Silindirin boşalan tarafında tank basıncının üzerinde kalan ve net kuvveti azaltan basınç."
    },
    {
      "term": "Relief valfi",
      "definition": "Basınç emniyet valfi; pompa basıncı ayar değerine ulaştığında fazla debiyi tanka yönlendirerek basıncı sınırlar."
    },
    {
      "term": "Orifis",
      "definition": "Akışın geçtiği dar açıklık; debisi açıklık alanıyla ve basınç farkının kareköküyle orantılıdır."
    },
    {
      "term": "Boşaltma katsayısı",
      "definition": "Gerçek orifis debisinin ideal (kayıpsız, tam kesitli) debiye oranı (C<sub>d</sub>); sayfada 0,62 alınır."
    },
    {
      "term": "Çalışma noktası",
      "definition": "Kaynak, akış yolu ve yükün denklemlerini birlikte sağlayan kararlı basınç–debi çifti."
    }
  ],
  "bridge": {
    "heading": "Hesabın sınırını genişlet",
    "body": [
      "Önce yalnız silindirin çevresine bir sınır çiz. Sınırdan geçen güçler girişteki basınç ve debi, çıkıştaki basınç ve debi, bir de yükün kuvvet ve hızıyla belirleniyor. Şimdi sınırı pompayı ve valfleri içine alacak kadar genişlet. İki hesabında da görünen iç akışlar birbirini götürür.",
      "Basınç sınırlama valfini kapalı varsayarak çöz. Çıkan basınç ayarı aşıyorsa valfi açık kabul edip akışları yeniden bul. Birbirini dışlayan bu iki çalışma durumunu matematikte tamamlayıcılık koşuluyla ifade edebilirsin."
    ],
    "topics": [
      "Süreklilik denklemi",
      "Kontrol hacmi ve enerji denklemi",
      "Bernoulli denklemi ve orifis akışı",
      "Pozitif deplasmanlı pompalar",
      "Tamamlayıcılık koşulları ve parçalı modeller",
      "Akışkan sıkışabilirliği ve hidrolik rezonans"
    ]
  },
  "quiz": [
    {
      "question": "Solda 10 cm², sağda 20 cm² alan var. Sağ pistonu 3 cm yükseltmek için solu kaç santimetre indirmelisin?",
      "options": [
        "1,5 cm",
        "6 cm",
        "3 cm"
      ],
      "answer": 1,
      "explanation": "Sağda 20 × 3 = 60 cm³ hacim gerekir. Solda aynı hacim 60 / 10 = 6 cm yer kaplar."
    },
    {
      "question": "Basınç sınırlama valfi açık. Yük ve devir sabitken açıklık 4 mm²’den 2 mm²’ye iniyor. Hız 45,7 mm/s iken ne olur?",
      "options": [
        "45,7 mm/s kalır",
        "32,3 mm/s olur",
        "Yaklaşık 22,85 mm/s olur"
      ],
      "answer": 2,
      "explanation": "Açıklığın iki yanındaki basınçlar sabit kaldı. Debi alanla aynı oranda azaldı."
    },
    {
      "question": "80 bar basınç farkıyla dakikada 27 litre yağ depoya dönüyor. Bu koldaki güç kaç watt?",
      "options": [
        "360",
        "2.160",
        "3.600"
      ],
      "answer": 2,
      "explanation": "80 bar = 8 × 10⁶ Pa. Debi 0,027 / 60 = 0,00045 m³/s. Çarpımları 3.600 W."
    }
  ],
  "next": [
    {
      "href": "basinc.html",
      "title": "Basınç ve Hidrolik Pres",
      "why": "Pascal ilkesini ve kuvvetin alan oranıyla büyümesini, buradaki güç hesabının durağan ön koşulu olarak gör."
    },
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Bu sayfanın yok saydığı boru kayıplarını ve pompa eğrisi ile sistem eğrisinin kesiştiği çalışma noktasını incele."
    },
    {
      "href": "basit-makineler.html",
      "title": "Basit Makineler: Kuvvet, Yol ve İş",
      "why": "Kuvvet kazancının bedelini yolla ödeyen kaldıraç ile alan oranıyla ödeyen hidrolik silindiri karşılaştır."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik",
      "why": "Kısma ve reliefte \"kaybolan\" gücün iç enerjiye dönüşmesini birinci yasa ile izle."
    }
  ],
  "sources": [
    {
      "title": "Enerpac · Basic Hydraulics",
      "url": "https://www.enerpac.com/en-US/resources/education/basic-hydraulics",
      "note": "Üreticinin eğitim sayfası: Pascal yasası, kuvvet = basınç × etkin alan, yağ hacmi = etkin alan × strok."
    },
    {
      "title": "20-sim · Orifice (model belgesi)",
      "url": "https://www.20sim.com/webhelp/library_iconic_diagrams_hydraulics_restrictions_orifice.php",
      "note": "C<sub>d</sub>·A·√(2Δp/ρ) orifis bağıntısı. Belgedeki ek laminer kaçak terimi ve buhar basıncı sınırı bu sayfanın modelinde yoktur."
    },
    {
      "title": "Parker · eREADY Pumps kataloğu (MSG30-8253/UK)",
      "url": "https://www.parker.com/content/dam/Parker-com/Literature/PMDE/Catalogs/eready/MSG30-8253-UK.pdf",
      "note": "Pompa debisi, torku ve verimleri için üreticinin temel bağıntıları. Kataloglar bağıntıları bar, cm³ ve L/dak gibi pratik birimler için dönüşüm katsayılarıyla yazar; sayfa SI birimleriyle ve 2π ile hesaplar."
    },
    {
      "title": "Wikipedia · Hydraulic press",
      "url": "https://en.wikipedia.org/wiki/Hydraulic_press",
      "note": "Joseph Bramah'ın 1795 patenti ve presin Pascal ilkesine dayanan çalışma biçimi."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sol alanın iki katı": {
      "at": 500,
      "question": "İki tarafta da dördüncü dilimi göster. Sağdaki iki santimetrelik yükselmenin soldaki dört santimetrelik inişi karşıladığını hangi ölçülerden anlıyorsun?",
      "description": "Sol piston 4 cm indi. Sağ piston 2 cm yükseldi. İki tarafta da dört dilim, yani 40 cm³ yağ yer değiştirdi."
    },
    "Sol alanla eşit": {
      "at": 500,
      "question": "İki pistondaki dörder dilimin yüksekliğini oku. Sağdaki yükselmeyi iki katına çıkarmak için yağ miktarını değiştirmek gerekti mi?",
      "description": "İki alan da 10 cm². Yer değiştiren 40 cm³ yağ solda 4 cm inişe, sağda 4 cm yükselişe karşılık geliyor."
    }
  }
};
