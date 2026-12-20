window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hidrolik-sistemler"] = {
  "slug": "hidrolik-sistemler",
  "predict": "Soldaki piston 8 cm inerken sağdaki piston hangi durumda yalnız 4 cm yükselir? İki tarafta yer değiştiren yağ miktarlarını nasıl karşılaştırırsın?",
  "transfer": {
    "prompt": "Bir silindir sabit hızla uzarken saniyede 200 cm³ yağ giriyor ve 150 cm³ yağ çıkıyor. Tam alan 40 cm². Yağ sıkışmıyor ve kaçak yok. Milin kesitini bu ölçümlerden nasıl bulursun?",
    "answer": "Uzamada yağ tam yüze giriyor. Pistonun hızı 200 ÷ 40 = 5 cm/s. Mil dışarı çıkarken her saniye 200 − 150 = 50 cm³ yer açıyor. Milin kesiti 50 ÷ 5 = 10 cm². Geriye kalan 30 cm² halka saniyede 30 × 5 = 150 cm³ yağ boşaltır."
  },
  "title": "Hidrolik Sistemler: Debi, Yük ve Güç",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 28,
  "tagline": "Tek bir pistonda içeri girenden daha fazla yağın nasıl çıkabildiğini izle. Milin alanını değiştir, hızı ölç ve pompanın verdiği gücün nereye gittiğini bul.",
  "hook": "Yağ çıkışta neden girişten daha hızlı birikiyor? Bir silindirin milini geri çekiyorsun. Girişteki debimetre 12 L/dk, çıkıştaki 16 L/dk gösteriyor. Fazladan çıkan yağ nereden geliyor? Önce aynı miktar yağın iki ayrı pistonu nasıl hareket ettirdiğine bakalım.",
  "bigIdea": "Bir pistonu bir santimetre ilerletmek için gereken yağ miktarı, yağın ittiği alan kadar santimetreküptür. Alanı 10 cm² olan bir yüzde 10 cm³ yeter. 20 cm² olan yüzde aynı yağ ancak yarım santimetrelik yer doldurur. Şimdi iki ayrı piston yerine <strong>tek pistonun iki yüzüne</strong> bakalım.",
  "story": [
    "Şırıngaların dışına birer kâğıt şerit yapıştır. İlk pistonun her santimetresi için şeride bir çentik at. İç kesiti 10 cm² ise iki çentik arasında 10 cm³ yağ bulunur. Sağ şırınganın kesiti 20 cm² olunca aynı hacmi işaretlemek için çentikleri hangi aralıkla koymalısın?",
    "Animasyondaki renkli dilimler bu iki şeridin yaptığı işi üstleniyor. Solda boşalan hacimle sağda dolan hacmi gösteriyorlar. Tek tek yağ damlalarını izlemiyorsun. Yağın sıkışmadığını ve dışarı kaçmadığını kabul ettik.",
    "Şimdi sağ şırıngaya bir yük koyduğunu düşün. Yükle birlikte itmek için gereken kuvvet de değişti. İdeal düzende yükseklik farkını ve sürtünmeyi ihmal edersen aynı basınç artışı iki kat büyük alanda iki kat kuvvet sağlar. Buna karşılık o piston yarı yolu gider. İki tarafta kuvvetle yolu çarpıp işin nasıl korunduğunu denetle.",
    "Atölyede bir adım daha var. Bu kez yağı bir pompa gönderiyor. Akışın bir kısmı yükü hareket ettirmeden depoya dönebiliyor. Piston yavaşlayınca motorun da daha az güç harcayacağına karar vermeden önce yağın hangi yoldan gittiğine bak."
  ],
  "core": [
    {
      "heading": "Tam daireden bir halka çıkar",
      "body": "Silindirin bir ucundan dışarı çıkan çubuğa <strong>mil</strong> denir. Milin bağlandığı tarafta yağ yalnızca çubuğun çevresindeki halkaya dokunur. Tam alan 40 cm² ve mil 10 cm² ise halkaya 30 cm² kalır. Piston 1 cm geri çekilirken halka tarafına 30 cm³ yağ girer. Karşı taraftan 40 cm³ yağ çıkar. Aradaki 10 cm³, içeri giren milin kapladığı yerdir.",
      "formula": "Aₚ = πD²/4; Aₕ = π(D² − d²)/4<br>v = Q/Aᵢ<br>Qₒ = Aₒ·v",
      "formulaNote": "Aᵢ beslenen, Aₒ boşalan alandır. Uzamada Aᵢ = Aₚ, çekilmede Aᵢ = Aₕ. Alan m², debi m³/s ise hız m/s çıkar.",
      "more": "Çaplardan alan ve hız hesabına",
      "further": [
        "Pistonun bir yüzü tam bir dairedir. Öbür yüzüne bağlı mil, yağın itebileceği alanı küçültür. Geriye kalan halkayı bulmak için milin alanını dairenin alanından çıkar. Aynı debi daha küçük alanı daha hızlı doldurur. Piston çekilirken milin kapladığı hacim büyür, karşı taraftan girenden daha çok yağ çıkar."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Aynı debiyle daha hızlı git",
      "body": "Bir saniyede geçen sıvı hacmine <strong>debi</strong> diyelim. Hızı bulmak için debiyi yağın dolduğu etkin alana böl. Alan küçülünce piston hızlanır. Ancak aynı basınç daha küçük bir yüzeyde daha az kuvvet oluşturur. Aynı yükü hareket ettirmek için gereken basıncı hesaplarken dönüş tarafındaki yağı da hesaba kat.",
      "formula": "pᵢAᵢ − pᵦAₒ = F<br>pᵢ = (F + pᵦAₒ)/Aᵢ<br>pᵢQ = Fv + pᵦQₒ",
      "formulaNote": "Pa·m³/s = W. pᵦQₒ gücü dönüş hattında tanka kadar harcanır. Silindir sürtünmesi, kaçak ve atalet bu modelde yoktur.",
      "more": "Basınç ve kuvvet nasıl dengelenir?",
      "further": [
        "Sabit hızda pistonun iki yüzündeki basınç kuvvetlerinin farkı, harekete karşı koyan yükü dengeler. Dönüş hattında basınç varsa pompa onun da üstesinden gelmeli. Denge denklemini hızla çarp. Her basıncın yanında alanla hızın çarpımı, yani o yüzdeki debi belirir. Böylece kuvvetlerden güçlere geçersin."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Pompanın iki kaybını ayır",
      "body": "Pompa her turda belirli bir hacmi çıkışa doğru taşır. İçeride geri sızan yağ çıkış debisini azaltır. Dönen parçalardaki sürtünme ise pompayı çevirmek için gereken torku artırır. İlk kaybı çıkıştan aldığın yağı ölçerek, ikinciyi mildeki döndürme etkisini ölçerek araştırabilirsin.",
      "formula": "Qₜ = Vd·n/60; Q = ηᵥQₜ<br>τ = ΔpVd/(2πηₘ); ω = 2πn/60<br>Pşaft = τω; Pakış = ΔpQ<br>Pakış/Pşaft = ηᵥηₘ",
      "formulaNote": "Vd m³/tur, n dev/dak. Son oran n > 0 ve Δp > 0 içindir; Δp = 0'da sayfa ideal yüksüz sınırı (Q = Qₜ) kullanır, n = 0'da tork hesaplanmaz.",
      "more": "Bir turdan güç hesabına",
      "further": [
        "Pompanın bir turda süpürdüğü hacme deplasman denir. Bu hacmi basınç farkıyla çarpınca bir turun ideal işini bulursun. Aynı işi dönen milin tarafından hesaplarsan torkla 2π’yi çarparsın. İç kaçak çıkışa ulaşan debiyi azaltır. Sürtünme ise aynı işi yapmak için gereken torku artırır. Model bu etkileri hacim verimi ve mekanik verimle ayrı ayrı hesaba katıyor."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Geçiş daralınca ilk ne değişir?",
      "body": "Bir açıklıktan aynı sürede aynı miktarda yağ geçirmek istiyorsan açıklığı daralttıkça yağın orada daha hızlı akması gerekir. Bunun için iki uç arasında daha büyük bir basınç farkı gerekir. Tüm yağ silindire ulaştığı sürece pistonun hızı aynı kalabilir.",
      "formula": "Qvalf = C<sub>d</sub>·a·√[2(ps − pc)/ρ]<br>Pkısma = (ps − pc)·Qvalf",
      "formulaNote": "ps pompa çıkışındaki, pc silindir girişindeki basınç; ps ≥ pc. C<sub>d</sub> = 0,62 ve ρ = 850 kg/m³ sayfanın örnek sabitleridir. Türbülanslı orifis yaklaşımıdır; çok küçük debideki laminer akışı ve kavitasyonu çözmez.",
      "more": "Açıklık alanı yarıya inerse",
      "further": [
        "Dar bir açıklıkta yağ hızlanır. Akış daralıp ardından çevresindeki yağla karıştığında mekanik enerjinin bir bölümü iç enerjiye dönüşür. Bu örnekte debi, açıklık alanı ve basınç düşümünün kareköküyle orantılıdır. Alanı yarıya indirip aynı debiyi korumak istersen basınç düşümünün dört katına çıkması gerekir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Yağın tümünü izle",
      "body": "Pompa basıncı sınırına geldiğinde akışın bir bölümü bir valften depoya dönebilir. Artık silindire daha az yağ ulaşır. Yük yavaşlasa da pompa yüksek basınçta yağ göndermeyi sürdürür. Motorun harcadığı güçle yüke ulaşan gücü karşılaştırmak için iki koldan geçen debileri ayrı ayrı bul.",
      "formula": "Qpompa = Qvalf + Qrelief<br>ps ≤ pᵣ; Qrelief ≥ 0; (pᵣ − ps)·Qrelief = 0<br>Prelief = ps·Qrelief",
      "formulaNote": "İdeal valf, ayar basıncının altında kapalı kalır. Valften akış geçiyorsa basınç ayar değerindedir. Model açılmanın ne kadar sürdüğünü hesaplamıyor.",
      "more": "Devrenin güç hesabını adım adım izle",
      "further": [
        "Basınç sınırlama valfi, atölyede <strong>relief</strong> adıyla gösteriliyor. Bu valf kapalıyken pompanın bütün debisi silindire gider. Kısma açıklığını daralttığında önce pompa basıncı yükselir. Basınç ayar değerine dayanınca valf açılır. O andan sonra daralttığın açıklıktan geçemeyen yağ depoya döner ve silindir yavaşlar.",
        "Devreyi sıfırla. Açıklığı 4 mm² yap. Silindir girişinde 43,54 bar gerekiyor. Pompa 27 L/dak debi veriyor ve çıkış basıncı 80 barla sınırlı. Yük 20 kN. Pompa milinin gücünü ve yüke ulaşan payı bul.",
        "Akışın tamamını açıklıktan geçirmek için yaklaşık 139,93 bar basınç düşümü gerekirdi. Oysa elinde yalnız 80 − 43,54 = 36,46 bar var. Basınç sınırlama valfi açılır.",
        "Orifis denkleminde 0,62 × 4 × 10⁻⁶ × √(2 × 3.646.000 / 850) ≈ 0,0002297 m³/s bulursun. Bu, dakikada 13,78 litre eder. Geri kalan 13,22 litre depoya döner.",
        "Piston alanı π × 0,08² / 4 ≈ 0,005027 m². Hız 0,0002297 / 0,005027 ≈ 0,0457 m/s. Yük gücü 20.000 × 0,0457 ≈ 914 W.",
        "Akışa giden güç 8.000.000 × (0,027 / 60) = 3.600 W. Pompanın toplam verimi 0,90 × 0,85 = 0,765 olduğundan milin 3.600 / 0,765 ≈ 4.706 W sağlaması gerekir.",
        "Tablodan topla. Kısma, basınç sınırlama ve dönüş hattı yaklaşık 838 + 1.762 + 86 = 2.686 W harcıyor. Pompadaki kayıplar da 4.706 − 3.600 = 1.106 W.",
        "Yüke ulaşan pay 914 / 4.706 ≈ %19,4. Kalan 3.792 W’ı pompa ve devre arasında paylaştırınca hesabın iki tarafta da aynı toplamı verdiğini görürsün."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk deneyde 12 L/dk giriş debisini sabit tutup yönü değiştir. Sonra pompayı ve devreyi ayrı ayrı incele. Her deneye kendi sıfırlama düğmesiyle başla. Benzetimler kararlı çalışma koşulları için kurulmuş öğretim modelleridir.",
    "experiments": [
      {
        "title": "Aynı akışla ileri ve geri",
        "predict": "Piston çekilirken giriş debisi 12 L/dk kalırsa hangi iki gösterge büyür? Çıkış debisinin artması piston hızına nasıl yansır?",
        "do": "Silindir bölümünü sıfırla. Hızı ve dönüş debisini yaz. Hareket yönünü uzamadan çekilmeye getir.",
        "observe": "Hız 39,79 mm/s’den 53,05 mm/s’ye çıkıyor. Dönüş debisi 9 L/dak iken 16 L/dak oluyor. Giriş basıncı da 43,54 bardan 59,72 bara yükseliyor.",
        "explain": "40 mm çaplı mil, 80 mm çaplı pistonun alanının dörtte birini kaplar. Aynı giriş debisi dörtte üçlük alanda 4/3 kat hız verir. Dönüşte 12 × 4/3 = 16 L/dak okumanın nedeni budur.",
        "id": "deney-ayni-debi-iki-farkli-hiz"
      },
      {
        "title": "Debiyi ve torku ayrı ayrı izle",
        "predict": "Pompanın iç kaçağını modelde sıfırladığında çıkış debisi ve mili döndürmek için gereken tork birlikte değişir mi?",
        "do": "Pompa bölümünü sıfırla. Önce yalnız hacim verimini 1 yap. Torku yazdıktan sonra mekanik verimi de 1 yap.",
        "observe": "İlk değişiklikte debi 27’den 30 L/dak değerine çıkıyor. Tork 29,96 N·m kalıyor. İkinci değişiklikte tork 25,46 N·m oluyor.",
        "explain": "Pompa ilk durumda da içeride kaçan yağ için iş yapıyordu. Aynı basınç farkında, aynı devirde ve aynı mekanik verimde kaldığın için çıkışa daha çok yağ ulaşması tek başına torku değiştirmedi.",
        "id": "deney-hacim-verimi-ile-mekanik-verimi-ayir"
      },
      {
        "title": "Silindiri yavaşlatan eşiği bul",
        "predict": "Geçiş daralırken piston hemen yavaşlar mı? Depoya ayrılan akışı hangi ayarda ilk kez görmeyi beklersin?",
        "do": "Devre bölümünü sıfırla. Açıklığı 10 mm²’den önce 8, sonra 7,5 ve en son 4 mm²’ye indir. Her adımda basınç sınırlama valfinin debisini izle.",
        "observe": "İlk iki ayarda hız 89,52 mm/s. Açıklık 7,5 mm² olunca depoya dakikada 1,16 litre gidiyor. Son ayarda bu değer 13,22 litreye çıkıyor. Hız 45,70 mm/s’ye iniyor.",
        "explain": "Ara değerleri de dene. Yaklaşık 7,84 mm² açıklıkta pompanın basıncı 80 bara ulaşıyor. Bu aşamadan sonra iki kolun toplamı 27 L/dak kalırken silindirin payı küçülüyor.",
        "id": "deney-yavaslayan-silindir-artan-motor-gucu"
      },
      {
        "title": "Üç duruşun izini ayır",
        "predict": "Silindir dururken mil hâlâ güç aktarıyor olabilir mi? Yük, açıklık ve devir denemelerinde hangi iki değeri karşılaştırırsın?",
        "do": "Devre bölümünü sıfırla. Yükü 50 kN yap. Sonra açıklığı sıfıra indir. En son pompa devrini sıfırla.",
        "observe": "İlk iki durumda yağ depoya dönüyor ve mil yaklaşık 4,71 kW güç aktarıyor. Son adımda güçler sıfıra iniyor. Bazı basınçların yerinde çizgi görülüyor.",
        "explain": "İlk durumda model geri hareketi bir dayanakla engelliyor. İkinci durumda silindiri devreden ayırdın. Son adımda pompayı durdurdun. Çizgi, basıncı bu verilerle bulamadığını gösterir. Hapsolmuş yağ basınç altında kalabilir.",
        "id": "deney-uc-ayri-durma"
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
    "title": "Fazladan çıkan yağın hesabı",
    "prompt": "Tam piston alanı 40 cm². Milin kesiti 10 cm². Halkanın olduğu tarafa dakikada 12 litre yağ geliyor. Sabit hızla geri çekilme sırasında öbür uçtan hangi debiyle yağ çıkar?",
    "steps": [
      "Bir litre 1.000 cm³. Dakikada 12.000 cm³ akış, saniyede 12.000 ÷ 60 = 200 cm³ eder. Hesabı bir saniye için yap.",
      "Giriş alanı 40 − 10 = 30 cm². Bu yüzden piston bir saniyede 200 ÷ 30 ≈ 6,67 cm geri çekilir.",
      "Karşı yüz 40 cm². Piston saniyede 40 × (200 ÷ 30) ≈ 266,67 cm³ yağı dışarı iter. Dakikaya dönmek için 60’la çarpıp litreye çevir. Çıkış debisi 16 L/dk."
    ],
    "result": "Her saniye girenden yaklaşık 66,67 cm³ daha çok yağ çıkıyor. İçeri giren mil de 10 × (200 ÷ 30) ≈ 66,67 cm³ yer kaplıyor. 4 L/dk farkı, pistonun hareket ettiği sürede ölçülen bir akış hızıdır. Kısa bir silindirin bir dakika boyunca aynı yönde gitmesi gerekmez."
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
      "question": "Pistonun tam yüzü 40 cm². Milin kesiti 20 cm². Çekilme sırasında 100 cm³ yağ giriyor. Tam yüzden ne kadar yağ çıkar?",
      "options": [
        "50 cm³",
        "200 cm³",
        "100 cm³"
      ],
      "answer": 1,
      "explanation": "Giren yağ 20 cm² halkayı doldurur. Yol 100 ÷ 20 = 5 cm. Tam yüz 40 × 5 = 200 cm³ yağ boşaltır."
    },
    {
      "question": "Bir silindirde uzama ve çekilme sırasındaki giriş debileri eşit. Mil kalınlaştıkça hangi hız artar?",
      "options": [
        "Yalnız uzama hızı",
        "İki hız da aynı oranda",
        "Yalnız çekilme hızı"
      ],
      "answer": 2,
      "explanation": "Milin kesiti yalnızca halkanın alanını azaltır. Debinin bu alana bölümü büyür. Uzamada yağ yine tam yüze girer."
    },
    {
      "question": "Bir piston hareket etmiyor. Pompa ise sabit debi veriyor. Basınç sınırlama valfinde tüm akış depoya dönüyor. Yüke ve yağa ne olur?",
      "options": [
        "Yağ da durur ve pompa güç harcamaz.",
        "Pompa gücünün tamamı yüke ulaşır.",
        "Yük iş yapmaz, basınç düşümü yağı ısıtır."
      ],
      "answer": 2,
      "explanation": "Yükün hızı sıfır olduğu için mekanik gücü sıfırdır. Valften geçen akışın basıncı düşerken mekanik enerji iç enerjiye dönüşür."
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
  },
  "reading": {
    "question": "Yağ çıkışta neden girişten daha hızlı birikiyor?",
    "intro": "Bir silindirin milini geri çekiyorsun. Girişteki debimetre 12 L/dk, çıkıştaki 16 L/dk gösteriyor. Fazladan çıkan yağ nereden geliyor? Önce aynı miktar yağın iki ayrı pistonu nasıl hareket ettirdiğine bakalım.",
    "lens": "Kesikli çizgiler pistonların başlangıç düzeyini gösteriyor. İlk dört dilimin yüksekliğini solda ve sağda ayrı ayrı oku. Sonra sağ pistonun alanını küçült.",
    "practice": "Bir saniyede iki ayrı hacmi ölç",
    "takeaway": "Pistonun iki yüzü aynı yolu alır. Milin kapladığı yer yüzünden bu yol boyunca süpürdükleri hacimler farklıdır. Yağın hesabını kapatmak için giriş ve çıkışla birlikte silindirde kalan miktarın nasıl değiştiğini de yaz."
  }
};
