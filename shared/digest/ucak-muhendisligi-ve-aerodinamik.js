window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ucak-muhendisligi-ve-aerodinamik"] = {
  "predict": "Çıkıştaki sarı hız okunu yarıya indirirsen kanattaki kaldırma okunun yönü ve uzunluğu nasıl değişir?",
  "transfer": {
    "prompt": "Bir hava akımı saniyede 8 kg hava taşıyor. Hava girişte 1 m/s, çıkışta 4 m/s hızla aşağı yöneliyor. Dış sınırdaki net basınç kuvvetini ihmal edersen kanada ne kadar kaldırma kuvveti etki eder?",
    "answer": "Hava girişte zaten aşağı gidiyordu. Aşağı yöndeki hız artışı 4 − 1 = 3 m/s. Havanın her saniye kazandığı düşey momentum 8 × 3 = 24 kg·m/s. Kanat havaya 24 N aşağı, hava kanada 24 N yukarı kuvvet uygular."
  },
  "slug": "ucak-muhendisligi-ve-aerodinamik",
  "title": "Aerodinamik: Havayı Aşağı İten Kanat",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir hava izinin kanattan sonra ne kadar aşağı saptığını ölç. Ardından kanadın yukarı doğru aldığı kuvveti hesapla ve basınç dağılımıyla karşılaştır.",
  "hook": "Rüzgâr tünelinde kanadın arkasından geçen havayı izliyorsun. Hava aşağı doğru sapıyor. Kanadı tutan terazinin göstergesini görmeden, yalnız akışı ölçerek kanada etkiyen kuvveti bulabilir misin?",
  "bigIdea": "Havanın düşey momentumundaki değişim ile kanadın yüzeyindeki basınç dağılımı aynı etkileşimi anlatır. Kuvveti akıştan hesaplarken seçtiğin sınırdan geçen havayı ve o sınırdaki basınç kuvvetlerini birlikte hesaba kat.",
  "story": [
    "Akımın içine parlak bir nokta koy. Kanattan uzaktayken bu nokta yatay ilerliyor. Kanadın yakınında yükselip sonra alçalıyor. Akışın çıkış yönünü anlamak için son konumuyla ilk konumunu birleştirmek yeterli mi? Son birkaç karede noktanın hangi doğrultuda ilerlediğine bak.",
    "Çıkışta hız okunu iki parçaya ayır. Sola ya da sağa ne kadar ilerlediğine yatay ok, bir saniyede ne kadar aşağı ineceğine düşey ok karşılık geliyor. Saniyede aynı miktarda hava geçerken düşey hız değişimi iki katına çıkarsa havanın her saniye kazandığı düşey momentum da iki katına çıkar.",
    "Animasyonda havanın ağırlığını ve seçtiğimiz dış sınırdaki basınçların net etkisini ihmal ettik. O yüzden kuvveti yalnızca saniyede geçen kütleyle hız değişimini çarparak bulabiliyoruz. Gerçek bir akımın tek bir izini görmek bu hesabı yapmak için yeterli olmaz. Hızın kesit boyunca nasıl değiştiğini de bilmek gerekir.",
    "Atölyede başka bir model açılıyor. Kanadın çevresine kapalı bir eğri çizip bu sınırı genişletebiliyorsun. Eğrinin içinden geçen hava miktarı ve üzerindeki basınçlar değişiyor. Kanadın kendisine dokunmadığın sürece iki etkiyi birlikte hesaba kattığında aynı kaldırma kuvvetine ulaşmalısın."
  ],
  "core": [
    {
      "heading": "Yoğunluk azaldığında hızı bul",
      "body": "Yoğunluk ρ, hız V iken dinamik basınç ρV²/2 olur. Bu basıncı kanat alanı S ile çarpınca bir kuvvet ölçeği elde edersin. Kaldırma katsayısı, ölçülen kaldırmanın bu kuvvete oranıdır. Katsayıyla alan sabitken hava yoğunluğu yarıya düşerse aynı kaldırmayı sağlamak için hızın karesi iki katına çıkmalı. Eşdeğer hava hızı, aynı dinamik basıncı deniz seviyesindeki standart yoğunlukta veren hızdır.",
      "formula": "L = ½ρV²SC<sub>L</sub>,   q = ½ρV² = ½ρ<sub>0</sub>V<sub>E</sub>²",
      "formulaNote": "Yoğunluk oranı σ = ρ/ρ₀ için gerçek hız V = V<sub>E</sub>/√σ olur. Örneğin standart atmosferde 11 km’de σ yaklaşık 0,297. 60 m/s eşdeğer hız, yaklaşık 110 m/s gerçek hıza karşılık gelir."
    },
    {
      "heading": "Kanadın açısını değiştir",
      "body": "Profilin ön ve arka uçlarını birleştiren doğruya veter denir. Gelen akışla veter arasındaki açı <strong>hücum açısı</strong>dır. Simetrik bir profilde sıfır açıda iki yüzün etkileri dengelenir. Orta çizgisi bombeli bir profilde dengeyi bulmak için açıyı değiştirmek gerekebilir. Atölyedeki ilk profilde kaldırmanın sıfıra yaklaştığı açıyı bul. İnce profil kuramının verdiği −2,05° ile karşılaştır.",
      "formula": "C<sub>l</sub> ≈ 2π(α − α<sub>0</sub>),   α<sub>0</sub> ≈ −2h/c   (α radyan)",
      "formulaNote": "h/c, veter uzunluğuna oranla en büyük kamberdir. Küçük harfli C_l iki boyutlu profilin, büyük harfli C_L bütün kanadın katsayısıdır. Doğru yalnız akış yüzeye tutunduğu sürece geçerlidir."
    },
    {
      "heading": "Bir kuvveti iki yoldan hesapla",
      "body": "İlk modelde kanat yüzeyinden hava geçmiyor. Profilin çevresinde ölçülen basınç kuvvetlerinin düşey bileşenlerini toplarsan kaldırmayı bulursun. Kontrol eğrisini genişlettiğinde artık sınırdan hava geçer. Kararlı akışta girenle çıkan momentumun farkını da hesaba kat. Atölyede k = 1, 3 ve 10 için basıncın payı sırasıyla yaklaşık %100, %55,6 ve %50,5. Geri kalan kısmı momentum akısı karşılar. Bu paylar sınırın biçimine ve büyüklüğüne bağlı. Toplamın değişmemesi hesabını sınamanın bir yoludur.",
      "formula": "L′ = ρ·U·Γ,   C<sub>l</sub> = 2Γ/(U·c)",
      "formulaNote": "Kutta–Jukovski teoremi: birim açıklık başına kaldırma = yoğunluk × hız × sirkülasyon. Varsayılan durumda Γ = 27,10 m²/s; 1,225 × 50 × 27,10 ≈ 1.660 N/m. Γ'nın büyüklüğünü, akışın keskin firar kenarından düzgünce ayrılması koşulu (Kutta koşulu) belirler."
    },
    {
      "heading": "Bir çizginin anlatamadığı ayrılma",
      "body": "İlk atölye sürtünmeyi yok sayıyor. Yüzeye yakın ince hava tabakasında hızın nasıl değiştiğini çözmüyor. Gerçekte yüzeye yakın akış, basıncın arttığı bölgede yavaşlayıp yüzeyden ayrılabilir. Açıyı büyüttüğünde kaldırma artık artmayıp düşebilir. <strong>Tutunma kaybının</strong> hangi açıda başladığını bu ideal eğriye bakarak bulamazsın. Dönüş deneyinde ise sınırlı bir en büyük kaldırma katsayısı tanımlanmış. Aynı ağırlığı daha yatık bir kanatla taşımak için gereken hızın nasıl değiştiğine bak.",
      "formula": "V<sub>s</sub> = √(2·n·W / (ρ·S·C<sub>L,maks</sub>)),   n = 1/cos φ",
      "formulaNote": "Düz uçuşta n = 1. 60° yatışta n = 2 ve tutunma kaybı hızı √2 katına çıkar; 03 sekmesinde 26,9 m/s'den 38,1 m/s'ye. ν havanın kinematik viskozitesidir, deniz seviyesinde yaklaşık 1,46×10⁻⁵ m²/s."
    },
    {
      "heading": "Sürükleme nerede en küçük?",
      "body": "Sabit ağırlıkta, yatay ve düzgün uçuş modelinde iki terim yarışır. Hız yükseldiğinde parazit sürükleme hızın karesiyle artar. Kaldırmaya bağlı sürükleme ise hızın karesiyle ters orantılıdır. İki terimin toplamı en küçük değerini eşit olduklarında alır. Aynı noktada kaldırma/sürükleme oranı en büyük değerindedir. Gereken itki gücünü bulmak için sürüklemeyi ayrıca hızla çarparsın. Bu yüzden en küçük güç başka bir hızda ortaya çıkar.",
      "formula": "C<sub>D</sub> = C<sub>D0</sub> + C<sub>L</sub>²/(π·e·AR),   R = (V/(g·c<sub>t</sub>))·(L/D)·ln(W<sub>0</sub>/W<sub>1</sub>)",
      "formulaNote": "Parabolik modelde açıklık oranı AR = b²/S ve e, Oswald verim katsayısıdır. Menzil bağıntısı sabit hız, sabit L/D ve itkiye özgül sabit yakıt tüketimi cₜ varsayılan jet modeli içindir. Pervaneli uçakta yakıt tüketimini güce göre hesaplarsın."
    }
  ],
  "lab": {
    "intro": "Önce <strong>Kanat profili</strong> bölümünde üstten ve alttan geçen iki işaretin varış anlarını ölç. Ardından kontrol eğrisini genişlet ve kaldırmanın hangi payının basınçtan geldiğini incele. Diğer üç bölümde hız, yatış ve yakıtın etkisini ayrı ayrı araştır. Her bölümü kendi başlangıç ayarlarına döndürebilirsin.",
    "experiments": [
      {
        "title": "Üstteki hava alttakini bekler mi?",
        "predict": "Hücum açısını artırdığında üst ve alt işaretler aynı anda mı varacak?",
        "do": "Kanat profilini sıfırla. Önce 4°, sonra 8° için iki varış süresini oku. Yeniden sıfırla. Kontrol eğrisinin büyüklüğünü 1’den 10’a çıkar.",
        "observe": "Üst işaret yaklaşık 8,1 ms erken varıyor. Açı 8° olunca fark 13,3 ms’ye çıkıyor. Eğriyi genişlettiğinde basıncın payı %100’den yaklaşık %50,5’e inerken toplam katsayı 0,7227 kalıyor.",
        "explain": "İki yolun geçiş sürelerini eşitleyen bir kural yok. Aynı profilde yalnız ölçüm sınırını değiştirince basınç ve momentum terimleri yeniden paylaşılıyor."
      },
      {
        "title": "Sürüklemenin çukuru ve uzun kanat",
        "predict": "En küçük sürüklemeyi gördüğün hızda gereken güç de en küçük mü?",
        "do": "İkinci bölümde varsayılan uçağı seç. En az sürükleme hızına git. Gücü oku. Hızı 32 m/s yapıp yeniden karşılaştır.",
        "observe": "42 m/s hızda sürükleme 862 N, güç 36,2 kW. 32 m/s hızda sürükleme yaklaşık 993 N’a çıkarken güç yaklaşık 31,8 kW’a iniyor.",
        "explain": "Güç için kuvvetle hızı çarp. İkinci durumda hızdaki azalma, sürüklemedeki artışın etkisini aşıyor."
      },
      {
        "id": "deney-60-yatis-iki-kat-agirlik-ucte-bir-yaricap",
        "title": "60° yatışta yük çarpanı ve dönüş yarıçapı",
        "predict": "Yatış açısı 30°’den 60°’ye çıktığında dönüş yarıçapı yarıya mı iner?",
        "do": "Üçüncü bölümü sıfırla. Hız ve irtifaya dokunmadan sırasıyla 30°, 45° ve 60° yatışı seç.",
        "observe": "Yarıçaplar sırasıyla 856,8 m, 494,6 m ve 285,6 m. Son durumda yük çarpanı 2.",
        "explain": "Yarıçap açının tanjantıyla ters orantılı. tan 60° değeri tan 30° değerinin üç katı. Bu yüzden son yarıçap ilkinin üçte biri. İrtifa korunurken ağırlık değişmediği hâlde gereken kaldırma iki katına çıktı."
      },
      {
        "title": "Breguet ne zaman tam tutar?",
        "predict": "Yakıt azaldıkça kaldırma katsayısı değişirse sabit oranlı menzil tahmini yine tutar mı?",
        "do": "Menzil bölümünü sıfırla. Aynı hızla önce sabit kaldırma katsayısı, ardından sabit irtifa seç. Hesaplanan menzilleri karşılaştır.",
        "observe": "İlk seçenek yaklaşık 1.829 km veriyor. Sabit irtifada yaklaşık 1.751 km çıkıyor ve kaldırma/sürükleme oranı 10,67’den 9,74’e iniyor.",
        "explain": "Yakıt azaldıkça taşınacak ağırlık azalır. İrtifa ve hız sabitken daha küçük kaldırma katsayısı gerekir. Böylece yol boyunca aynı L/D oranını kullanma varsayımı bozulur."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir an için eşit",
      "body": "En az sürükleme noktasında parazit sürükleme ve kaldırmaya bağlı sürükleme yaklaşık 431’er newton. Bunlardan birinin küçülmesi toplamın küçüleceği anlamına gelmiyor."
    },
    {
      "title": "Değişmeyen ağırlık",
      "body": "60° yatışta yatay dönüşü sürdürmek için gereken kaldırma iki katına çıkar. Bunun yarısı kadar olan düşey bileşen, aynı ağırlığı dengelemeyi sürdürür."
    },
    {
      "title": "İki varış çizgisi",
      "body": "Hücum açısını sıfır kaldırma açısına yaklaştır. Bu örnekte iki işaret neredeyse birlikte varır. Başka bir açıda da birlikte varacakları sonucunu çıkarabilir misin?"
    }
  ],
  "worked": {
    "title": "Bir metre alçalarak kaç metre ilerlersin?",
    "prompt": "Model uçağının kütlesi 1.100 kg, kanat alanı 16,2 m², açıklığı 11 m. Sürükleme katsayısının sabit terimi 0,030, verim çarpanı 0,80, en büyük kaldırma katsayısı 1,50. Yoğunluğu 1,0065 kg/m³ al. En büyük L/D oranını, o noktadaki hızı ve 2.000 m irtifadan durgun havadaki ideal süzülüş yolunu bul.",
    "steps": [
      "Ağırlık ve kanat: W = m·g = 1100 kg × 9,80665 m/s² = 10.787 N. Açıklık oranı AR = b²/S = (11,0 m)²/16,2 m² = 7,47; indüklenmiş sürükleme çarpanı K = 1/(π·e·AR) = 1/(π × 0,80 × 7,47) = 0,0533.",
      "Tutunma kaybı hızı: V<sub>s</sub> = √(2W/(ρ·S·C<sub>L,maks</sub>)) = √(21.574 N / (1,0065 kg/m³ × 16,2 m² × 1,50)) = √(882 m²/s²) ≈ 29,7 m/s, yani 107 km/h.",
      "En iyi nokta: D/W = C<sub>D0</sub>/C<sub>L</sub> + K·C<sub>L</sub>. Türevi sıfırla: −C<sub>D0</sub>/C<sub>L</sub>² + K = 0 ⇒ C<sub>L</sub> = √(C<sub>D0</sub>/K) = √(0,030/0,0533) = 0,750. Bu değerde iki terim eşittir ve (L/D)<sub>maks</sub> = ½√(π·e·AR/C<sub>D0</sub>) = ½√(18,77/0,030) = ½ × 25,02 = 12,51.",
      "Hız, sürükleme, güç: V<sub>md</sub> = √(2W/(ρ·S·C<sub>L</sub>)) = √(21.574 / (1,0065 × 16,2 × 0,750)) = √(1764 m²/s²) = 42,0 m/s. D<sub>min</sub> = W/(L/D)<sub>maks</sub> = 10.787 N / 12,51 = 862 N; yarısı parazit, yarısı indüklenmiş (431 N + 431 N). Gereken güç P = D·V = 862 N × 42,0 m/s ≈ 36,2 kW.",
      "Kararlı süzülüşte yatay yolun düşey düşüşe oranı L/D olur. 2.000 × 12,51 ≈ 25.020 m. Benzetimde hız da değiştiğinden, kinetik enerjideki azalma yaklaşık 200 m ek yatay yola karşılık gelir."
    ],
    "result": "Her metre düşüş için model yaklaşık 12,5 metre ileri gidiyor. Geometrik hesap yaklaşık 25 km verirken değişken hızlı benzetim 25,21 km veriyor. İkisinin hangi varsayımda ayrıldığını inişin başındaki ve sonundaki hızlardan okuyabilirsin."
  },
  "misconceptions": [
    {
      "myth": "Profilin iki yanına ayrılan hava parçacıkları arkada yeniden buluşmalı.",
      "truth": "Üst ve alt izler farklı sürelerde geçebilir. Akışın sürekliliği bu iki süreyi birbirine eşitlemez."
    },
    {
      "myth": "Basınçla bulduğum kaldırmaya bir de momentumla bulduğum kaldırmayı eklemeliyim.",
      "truth": "Yüzeydeki basınçlardan çıkan toplamla dış sınırdaki tam momentum dengesi aynı kuvveti verir. İki tam sonucu toplarsan kuvveti iki kez sayarsın."
    },
    {
      "myth": "Kanat yatınca uçağın kütlesi artar.",
      "truth": "Aynı ağırlığı kaldırmanın düşey bileşeni taşır. Bu bileşenin sabit kalması için toplam kaldırmanın artması gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Hücum açısı (α)",
      "definition": "Kanat profilinin hücum kenarını firar kenarına bağlayan veter çizgisi ile gelen hava akımı arasındaki açı; burnun ufka göre açısıyla karıştırılmamalı."
    },
    {
      "term": "Kamber",
      "definition": "Profilin orta çizgisinin veterden sapması; kamberli profil sıfır açıda da kaldırır, simetrik profil kaldırmaz."
    },
    {
      "term": "Kaldırma katsayısı (C_L)",
      "definition": "Kaldırmayı dinamik basınç ve alandan arındıran boyutsuz sayı: C_L = L/(½ρV²S); biçime ve açıya bağlıdır."
    },
    {
      "term": "Sirkülasyon (Γ)",
      "definition": "Hızın, profili çevreleyen kapalı bir eğri boyunca çizgi integrali; birimi m²/s'dir ve birim açıklık başına kaldırma ρUΓ'dır."
    },
    {
      "term": "Sınır tabaka",
      "definition": "Yüzeye yapışık, hızın sıfırdan serbest akım hızına çıktığı ince katman; sürtünme ve ayrılma burada olur."
    },
    {
      "term": "Tutunma kaybı (stall)",
      "definition": "Kritik hücum açısı aşıldığında akışın kanat sırtından ayrılması ve kaldırmanın düşüp sürüklemenin büyümesi."
    },
    {
      "term": "Yük çarpanı (n)",
      "definition": "Kaldırmanın ağırlığa oranı, n = L/W; düz uçuşta 1, irtifa koruyan φ yatışlı dönüşte 1/cos φ."
    },
    {
      "term": "Eşdeğer hava hızı (V_E)",
      "definition": "Deniz seviyesi yoğunluğunda aynı dinamik basıncı verecek hız, V_E = V√σ; kanadın ‘hissettiği’ hızdır."
    }
  ],
  "bridge": {
    "heading": "Ölçüm sınırını değiştir",
    "body": [
      "Bir kontrol eğrisinin üzerinden geçen küçük bir hava parçası seç. Hızın eğriye dik bileşeni, o aralıktan bir saniyede ne kadar kütle geçtiğini belirler. Hızın düşey bileşeni bu kütlenin taşıdığı düşey momentumu verir.",
      "Tüm eğri boyunca bu katkıları yönleriyle birlikte topladıktan sonra basınç kuvvetlerini de hesaba kat. Aynı işlemi başka bir sınırda tekrarlayıp aradaki farkı ölçmek, sayısal çözümün tutarlılığını sınar."
    ],
    "topics": [
      "Navier–Stokes denklemleri",
      "Potansiyel akış, konform dönüşüm ve ince kanat kuramı",
      "Taşıyıcı çizgi kuramı ve indüklenmiş sürükleme",
      "Sınır tabaka, Reynolds sayısı ve ayrılma",
      "Sıkıştırılabilir akış ve Mach sayısı",
      "Hesaplamalı akışkanlar dinamiği (CFD)",
      "Uçuş mekaniği ve kararlılık türevleri",
      "Brayton çevrimi ve jet itkisi"
    ]
  },
  "quiz": [
    {
      "question": "03 sekmesinde 60° yatışta V<sub>E</sub> = 60 m/s iken dönüş yarıçapı 285,6 m okunuyor. İrtifa ve yatış aynı kalırken V<sub>E</sub> 120 m/s yapılırsa yarıçap ve derece/saniye cinsinden dönüş hızı ne olur?",
      "options": [
        "Yarıçap iki katına çıkar, dönüş hızı değişmez",
        "Yarıçap değişmez, dönüş hızı iki katına çıkar",
        "Yarıçap dört katına çıkar, dönüş hızı yarıya iner",
        "Yarıçap dört katına çıkar, dönüş hızı dörtte bire iner"
      ],
      "answer": 2,
      "explanation": "r = V²/(g·tan φ) hızın karesiyle büyür: 4 × 285,6 ≈ 1.142 m. Dönüş hızı ω = V/r = g·tan φ/V ise hızla ters orantılıdır: 13,97 °/s'den 6,99 °/s'ye iner. Yük çarpanı değişmez; n yalnız yatış açısına bağlıdır."
    },
    {
      "question": "Sürtünmesiz iki boyutlu profil 16° hücum açısında sıfır sürükleme veriyor. Buradan hangi sonucu çıkarabilirsin?",
      "options": [
        "Gerçek profil bu açıda sıfır sürükleme üretir",
        "Bu model gerçek profilin akış ayrılmasını ve sürtünmesini belirleyemez",
        "Gerçek kanat kesin olarak bu açıda tutunma kaybına uğrar"
      ],
      "answer": 1,
      "explanation": "Akış ayrılmasının ne zaman başladığını bulmak için viskoz etkileri ve yüzeye yakın akışı incelemek gerekir."
    },
    {
      "question": "Parabolik kutup eğrili bir uçak, en az sürükleme hızının tam iki katında düz uçuyor. Toplam sürükleme, en küçük sürüklemenin kaç katıdır?",
      "options": [
        "2 katı",
        "2,125 katı",
        "4 katı",
        "4,25 katı"
      ],
      "answer": 1,
      "explanation": "En az sürükleme hızında iki pay eşittir: her biri D_min/2. Hız iki katına çıkınca parazit pay V² ile dört katına çıkar, indüklenmiş pay 1/V² ile dörtte bire iner: D = (D_min/2)(4 + 1/4) = 2,125·D_min. Sayfada sına: 02 sekmesinde V = 84,0 m/s için sürükleme 1.833 N (parazit 1.726 + indüklenmiş 108), en küçük sürükleme 862 N."
    }
  ],
  "next": [
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği: Akış, Kayıp ve Pompa",
      "why": "Venturi borusu sekmesinde daralan kesitte hız artarken basıncın düştüğünü ölç; viskoz akış sekmesi, bu sayfanın yok saydığı sürtünmeyi geri getirir."
    },
    {
      "href": "karmasik-sayilar.html",
      "title": "Karmaşık Sayılar: Düzlemde Döndürme ve Büyütme",
      "why": "‘Düzlemi eğen fonksiyonlar’ sekmesinde f(z) = z + 1/z (Joukowski) seçeneğini aç: daireyi kanat profiline çeviren Joukowski dönüşümünün düzlemi nasıl büktüğünü gör."
    },
    {
      "href": "doppler-etkisi.html",
      "title": "Doppler Etkisi: Dalga Cepheleri ve Ses Patlaması",
      "why": "Kaynak hızı v<sub>s</sub>'yi ses hızının üstüne çıkar, Mach konisini gör: Yeager'ın 1947'de aştığı sınırın dalga resmi."
    },
    {
      "href": "serbest-dusme.html",
      "title": "Serbest Düşme: Galileo'dan Limit Hıza",
      "why": "Hızın karesiyle büyüyen sürüklemenin en yalın hâli: ‘02 · Hava direnci’ sekmesinde düşen cisim ve limit hız."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 14.6 Bernoulli's Equation",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/14-6-bernoullis-equation",
      "note": "Bernoulli denkleminin enerji korunumundan türetimi ve uygulamaları (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Lift (force)",
      "url": "https://en.wikipedia.org/wiki/Lift_(force)",
      "note": "Kaldırmanın basınç ve momentum açıklamaları, ‘eşit geçiş süresi’ yanılgısı ve sirkülasyon kuramı; kaynaklı ve dengeli."
    },
    {
      "title": "Wikipedia · Wright brothers",
      "url": "https://en.wikipedia.org/wiki/Wright_brothers",
      "note": "1901 rüzgâr tüneli, Smeaton katsayısı, 1902 planörü ve 17 Aralık 1903 uçuşlarının belgeli anlatımı."
    },
    {
      "title": "Wikipedia · Range (aeronautics)",
      "url": "https://en.wikipedia.org/wiki/Range_(aeronautics)",
      "note": "Breguet menzil denkleminin jet ve pervaneli uçaklar için türetimi."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Belirgin aşağı sapma": {
      "at": 850,
      "question": "Çıkışta aşağı bakan kısa okla yatay okun uzunluklarını karşılaştır. Üstteki kuvvet okunun yönünü hangi hareketten çıkardın?",
      "description": "Yatay bileşen 20 m/s, aşağı bileşen 4 m/s. Her saniye 5 kg havanın kazandığı aşağı yönlü momentuma karşılık kanada 20 N yukarı kuvvet etki ediyor."
    },
    "Daha küçük aşağı sapma": {
      "at": 850,
      "question": "Girişteki hava miktarı aynı. Daha kısa düşey hız oku ile kanattaki sarı ok arasında nasıl bir oran gözlüyorsun?",
      "description": "Aşağı hız 2 m/s. Hava debisi 5 kg/s kaldı. Kanattaki yukarı yönlü kuvvet 10 N, yani belirgin sapmadaki değerin yarısı."
    }
  }
};
