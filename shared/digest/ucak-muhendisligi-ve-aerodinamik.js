window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ucak-muhendisligi-ve-aerodinamik"] = {
  "predict": "Havanın aşağı yönlü hızını yarıya indirirken saniyede geçen kütleyi sabit tutarsan kanada etkiyen düşey kuvvetin yönü ve büyüklüğü nasıl değişir?",
  "transfer": {
    "prompt": "Aynı iki bölgeli kanatta kaldırma yine 20 N. Fakat etki noktası artık ön kenardan 62,5 cm uzakta. Bir arkadaşın iki bölgede de 20 Pa fark olabileceğini söylüyor. Önerisini momentle sına, sonra ölçümlere uyan bir basınç çifti bul.",
    "answer": "Eşit basınçta iki yarı da 10 N taşır. Toplam moment 10 × 0,25 + 10 × 0,75 = 10 N·m olurdu. Ölçülen etki noktası 20 × 0,625 = 12,5 N·m gerektiriyor. Ön yarıda 10 Pa, arkada 30 Pa seçersem 5 ve 15 N elde ederim. 5 × 0,25 + 15 × 0,75 = 12,5 N·m. İki ölçüm de sağlandı."
  },
  "slug": "ucak-muhendisligi-ve-aerodinamik",
  "title": "Aerodinamik: Havayı Aşağı İten Kanat",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Hava aşağı saparken kanadın kazandığı kaldırmayı hesapla. İki bölgede basıncı değiştirip aynı kuvveti kanadın farklı yerlerine taşı.",
  "hook": "Kanadı yukarı iten kuvvetin izini havada görebilir misin? Bir rüzgâr tünelinde kanadın arkasına ince bir duman çizgisi uzanıyor. Hava içeri yatay giriyor ama çıkarken aşağı yöneliyor. Bir arkadaşın da kanat yüzeyindeki basınçları ölçüyor. İkiniz aynı kuvveti nasıl bulursunuz?",
  "bigIdea": "Havayı aşağı yönlendiren kanada hava da yukarı doğru kuvvet uygular. Giriş akımının yatay olduğu bu deneyde kuvvetin yukarı yönlü bileşeni <strong>kaldırma</strong>. Havanın ne kadarının ne kadar saptığını ölçebilir, aynı etkiyi kanadın üstündeki ve altındaki basınçlardan da hesaplayabilirsin.",
  "story": [
    "Akımın içine parlak bir nokta koy. Kanattan uzaktayken bu nokta yatay ilerliyor. Kanadın yakınında yükselip sonra alçalıyor. Akışın çıkış yönünü anlamak için son konumuyla ilk konumunu birleştirmek yeterli mi? Son birkaç karede noktanın hangi doğrultuda ilerlediğine bak.",
    "Çıkışta hız okunu iki parçaya ayır. Sola ya da sağa ne kadar ilerlediğine yatay ok, bir saniyede ne kadar aşağı ineceğine düşey ok karşılık geliyor. Saniyede aynı miktarda hava geçerken düşey hız değişimi iki katına çıkarsa havanın her saniye kazandığı düşey momentum da iki katına çıkar.",
    "Animasyonda havanın ağırlığını ve seçtiğimiz dış sınırdaki basınçların net etkisini ihmal ettik. O yüzden kuvveti yalnızca saniyede geçen kütleyle hız değişimini çarparak bulabiliyoruz. Gerçek bir akımın tek bir izini görmek bu hesabı yapmak için yeterli olmaz. Hızın kesit boyunca nasıl değiştiğini de bilmek gerekir.",
    "Atölyede başka bir model açılıyor. Kanadın çevresine kapalı bir eğri çizip bu sınırı genişletebiliyorsun. Eğrinin içinden geçen hava miktarı ve üzerindeki basınçlar değişiyor. Kanadın kendisine dokunmadığın sürece iki etkiyi birlikte hesaba kattığında aynı kaldırma kuvvetine ulaşmalısın."
  ],
  "core": [
    {
      "heading": "İzin yanına bir kütle ölçüsü koy",
      "body": "Bir saniyede 5 kg hava geçsin. Havanın aşağı doğru hızındaki artış 4 m/s ise her saniyede 5 × 4 = 20 kg·m/s kadar aşağı yönlü momentum kazanır. Bu, havaya aşağı doğru 20 N net kuvvet gerektiğini söyler. Havanın ağırlığını ve dış sınırdaki net basınç kuvvetini ihmal edebildiğimiz bu örnekte kanada 20 N yukarı kuvvet düşer.",
      "formula": "L′ = ρ·U·Γ,   C<sub>l</sub> = 2Γ/(U·c)",
      "formulaNote": "Kutta–Jukovski teoremi: birim açıklık başına kaldırma = yoğunluk × hız × sirkülasyon. Varsayılan durumda Γ = 27,10 m²/s; 1,225 × 50 × 27,10 ≈ 1.660 N/m. Γ'nın büyüklüğünü, akışın keskin firar kenarından düzgünce ayrılması koşulu (Kutta koşulu) belirler.",
      "more": "Ölçüm sınırını değiştirince ne olur?",
      "further": [
        "İlk modelde kanat yüzeyinden hava geçmiyor. Profilin çevresinde ölçülen basınç kuvvetlerinin düşey bileşenlerini toplarsan kaldırmayı bulursun. Kontrol eğrisini genişlettiğinde artık sınırdan hava geçer. Kararlı akışta girenle çıkan momentumun farkını da hesaba kat. Atölyede k = 1, 3 ve 10 için basıncın payı sırasıyla yaklaşık %100, %55,6 ve %50,5. Geri kalan kısmı momentum akısı karşılar. Bu paylar sınırın biçimine ve büyüklüğüne bağlı. Toplamın değişmemesi hesabını sınamanın bir yoludur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Basınçtan kuvveti bul",
      "body": "Bir paskal, bir metrekareye bir newton demektir. İnce bir kanat parçasının altında üstüne göre 30 Pa fazla basınç varsa bu fark 0,5 m² yatay alanda 15 N yukarı kuvvet üretir. Her parça için aynı hesabı yapıp kuvvetleri topla. Bu toplam ile hava hareketinden bulduğun kuvveti karşılaştır. İki hesabı toplarsan aynı etkiyi iki kez sayarsın.",
      "formula": "Düşey kuvvet = basınç farkı × yatay alan",
      "formulaNote": "Her bölgede basınç farkı sabit. Yüzeyin sürtünmesinden gelen kuvvetleri ihmal ediyoruz."
    },
    {
      "heading": "Aynı kuvvet başka yerde etkiyebilir",
      "body": "Bir kapıyı menteşenin yakınından ve kolundan aynı kuvvetle ittiğini düşün. Koldan ittiğinde döndürme etkisi daha büyük. Kanatta da her bölgenin kuvvetini ön kenara uzaklığıyla çarp. Bu çarpıma <strong>moment</strong> denir. Momentlerin toplamını toplam kaldırmaya böldüğünde bütün yükü tek başına temsil eden kuvvetin yerini, yani <strong>basınç merkezini</strong> bulursun.",
      "formula": "Etki noktasının uzaklığı = toplam moment ÷ toplam kaldırma",
      "formulaNote": "Bu hesap paralel düşey kuvvetler ve sıfırdan farklı toplam kaldırma için geçerli."
    },
    {
      "heading": "Açıyı artırmak nereye kadar işe yarar?",
      "body": "Kanadın ön kenarıyla arka kenarını birleştiren doğrultunun gelen hava akımıyla yaptığı açıya <strong>hücum açısı</strong> denir. Küçük açılarda açıyı artırmak genellikle kaldırmayı artırır. Açıyı fazla büyütürsen akış yüzeyden ayrılabilir. İlk laboratuvardaki ideal model bu sınırı göstermez.",
      "formula": "C<sub>l</sub> ≈ 2π(α − α<sub>0</sub>),   α<sub>0</sub> ≈ −2h/c   (α radyan)",
      "formulaNote": "h/c, veter uzunluğuna oranla en büyük kamberdir. Küçük harfli C_l iki boyutlu profilin, büyük harfli C_L bütün kanadın katsayısıdır. Doğru yalnız akış yüzeye tutunduğu sürece geçerlidir.",
      "more": "İdeal profil ve akışın ayrılması",
      "further": [
        "Profilin ön ve arka uçlarını birleştiren doğruya veter denir. Gelen akışla veter arasındaki açı <strong>hücum açısı</strong>dır. Simetrik bir profilde sıfır açıda iki yüzün etkileri dengelenir. Orta çizgisi bombeli bir profilde dengeyi bulmak için açıyı değiştirmek gerekebilir. Atölyedeki ilk profilde kaldırmanın sıfıra yaklaştığı açıyı bul. İnce profil kuramının verdiği −2,05° ile karşılaştır.",
        "İlk atölye sürtünmeyi yok sayıyor. Yüzeye yakın ince hava tabakasında hızın nasıl değiştiğini çözmüyor. Gerçekte yüzeye yakın akış, basıncın arttığı bölgede yavaşlayıp yüzeyden ayrılabilir. Açıyı büyüttüğünde kaldırma artık artmayıp düşebilir. <strong>Tutunma kaybının</strong> hangi açıda başladığını bu ideal eğriye bakarak bulamazsın. Dönüş deneyinde ise sınırlı bir en büyük kaldırma katsayısı tanımlanmış. Aynı ağırlığı daha yatık bir kanatla taşımak için gereken hızın nasıl değiştiğine bak.",
        "V<sub>s</sub> = √(2·n·W / (ρ·S·C<sub>L,maks</sub>)),   n = 1/cos φ",
        "Düz uçuşta n = 1. 60° yatışta n = 2 ve tutunma kaybı hızı √2 katına çıkar; 03 sekmesinde 26,9 m/s'den 38,1 m/s'ye. ν havanın kinematik viskozitesidir, deniz seviyesinde yaklaşık 1,46×10⁻⁵ m²/s."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Kanat yattığında ne değişir?",
      "body": "Yatay ve düz uçuşta kaldırma ağırlığı dengeler. Kanat yatınca kaldırmanın bir bölümü uçağı döndürür. Yüksekliği korumak için düşey bileşen yine ağırlık kadar olmalı. 60° yatışta toplamın yarısı düşeydir. Aynı ağırlığı taşımak için toplam kaldırma iki katına çıkar. Bu kuvveti üretmek için gereken hız da havanın yoğunluğuna ve kanadın ayarına bağlıdır.",
      "formula": "L = ½ρV²SC<sub>L</sub>,   q = ½ρV² = ½ρ<sub>0</sub>V<sub>E</sub>²",
      "formulaNote": "Yoğunluk oranı σ = ρ/ρ₀ için gerçek hız V = V<sub>E</sub>/√σ olur. Örneğin standart atmosferde 11 km’de σ yaklaşık 0,297. 60 m/s eşdeğer hız, yaklaşık 110 m/s gerçek hıza karşılık gelir.",
      "more": "Hız, sürükleme ve bir süzülüş hesabı",
      "further": [
        "Yoğunluk ρ, hız V iken dinamik basınç ρV²/2 olur. Bu basıncı kanat alanı S ile çarpınca bir kuvvet ölçeği elde edersin. Kaldırma katsayısı, ölçülen kaldırmanın bu kuvvete oranıdır. Katsayıyla alan sabitken hava yoğunluğu yarıya düşerse aynı kaldırmayı sağlamak için hızın karesi iki katına çıkmalı. Eşdeğer hava hızı, aynı dinamik basıncı deniz seviyesindeki standart yoğunlukta veren hızdır.",
        "Sabit ağırlıkta, yatay ve düzgün uçuş modelinde iki terim yarışır. Hız yükseldiğinde parazit sürükleme hızın karesiyle artar. Kaldırmaya bağlı sürükleme ise hızın karesiyle ters orantılıdır. İki terimin toplamı en küçük değerini eşit olduklarında alır. Aynı noktada kaldırma/sürükleme oranı en büyük değerindedir. Gereken itki gücünü bulmak için sürüklemeyi ayrıca hızla çarparsın. Bu yüzden en küçük güç başka bir hızda ortaya çıkar.",
        "C<sub>D</sub> = C<sub>D0</sub> + C<sub>L</sub>²/(π·e·AR),   R = (V/(g·c<sub>t</sub>))·(L/D)·ln(W<sub>0</sub>/W<sub>1</sub>)",
        "Parabolik modelde açıklık oranı AR = b²/S ve e, Oswald verim katsayısıdır. Menzil bağıntısı sabit hız, sabit L/D ve itkiye özgül sabit yakıt tüketimi cₜ varsayılan jet modeli içindir. Pervaneli uçakta yakıt tüketimini güce göre hesaplarsın.",
        "<strong>Bir metre alçalarak kaç metre ilerlersin?</strong>",
        "Model uçağının kütlesi 1.100 kg, kanat alanı 16,2 m², açıklığı 11 m. Sürükleme katsayısının sabit terimi 0,030, verim çarpanı 0,80, en büyük kaldırma katsayısı 1,50. Yoğunluğu 1,0065 kg/m³ al. En büyük L/D oranını, o noktadaki hızı ve 2.000 m irtifadan durgun havadaki ideal süzülüş yolunu bul.",
        "Ağırlık ve kanat: W = m·g = 1100 kg × 9,80665 m/s² = 10.787 N. Açıklık oranı AR = b²/S = (11,0 m)²/16,2 m² = 7,47; indüklenmiş sürükleme çarpanı K = 1/(π·e·AR) = 1/(π × 0,80 × 7,47) = 0,0533.",
        "Tutunma kaybı hızı: V<sub>s</sub> = √(2W/(ρ·S·C<sub>L,maks</sub>)) = √(21.574 N / (1,0065 kg/m³ × 16,2 m² × 1,50)) = √(882 m²/s²) ≈ 29,7 m/s, yani 107 km/h.",
        "En iyi nokta: D/W = C<sub>D0</sub>/C<sub>L</sub> + K·C<sub>L</sub>. Türevi sıfırla: −C<sub>D0</sub>/C<sub>L</sub>² + K = 0 ⇒ C<sub>L</sub> = √(C<sub>D0</sub>/K) = √(0,030/0,0533) = 0,750. Bu değerde iki terim eşittir ve (L/D)<sub>maks</sub> = ½√(π·e·AR/C<sub>D0</sub>) = ½√(18,77/0,030) = ½ × 25,02 = 12,51.",
        "Hız, sürükleme, güç: V<sub>md</sub> = √(2W/(ρ·S·C<sub>L</sub>)) = √(21.574 / (1,0065 × 16,2 × 0,750)) = √(1764 m²/s²) = 42,0 m/s. D<sub>min</sub> = W/(L/D)<sub>maks</sub> = 10.787 N / 12,51 = 862 N; yarısı parazit, yarısı indüklenmiş (431 N + 431 N). Gereken güç P = D·V = 862 N × 42,0 m/s ≈ 36,2 kW.",
        "Kararlı süzülüşte yatay yolun düşey düşüşe oranı L/D olur. 2.000 × 12,51 ≈ 25.020 m. Benzetimde hız da değiştiğinden, kinetik enerjideki azalma yaklaşık 200 m ek yatay yola karşılık gelir.",
        "Her metre düşüş için model yaklaşık 12,5 metre ileri gidiyor. Geometrik hesap yaklaşık 25 km verirken değişken hızlı benzetim 25,21 km veriyor. İkisinin hangi varsayımda ayrıldığını inişin başındaki ve sonundaki hızlardan okuyabilirsin."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Basınç farkını bu kez model hesaplasın. Profilden geçen işaretlerin varış anlarını ölç. Sonra ölçüm sınırını genişleterek basınç ve momentum paylarının nasıl değiştiğine bak. Sürükleme, dönüş ve menzil hesaplarında birer koşulu değiştir.",
    "experiments": [
      {
        "title": "İki hava izi aynı anda mı varır?",
        "predict": "Kanat profilinin üstünden geçen işaret alttakinden önce varabilir mi? Ölçüm sınırını genişlettiğinde toplam kaldırma nasıl değişir?",
        "do": "Kanat profilini sıfırla. Önce 4°, sonra 8° için iki varış süresini oku. Yeniden sıfırla. Kontrol eğrisinin büyüklüğünü 1’den 10’a çıkar.",
        "observe": "Üst işaret yaklaşık 8,1 ms erken varıyor. Açı 8° olunca fark 13,3 ms’ye çıkıyor. Eğriyi genişlettiğinde basıncın payı %100’den yaklaşık %50,5’e inerken toplam katsayı 0,7227 kalıyor.",
        "explain": "İki yolun geçiş sürelerini eşitleyen bir kural yok. Aynı profilde yalnız ölçüm sınırını değiştirince basınç ve momentum terimleri yeniden paylaşılıyor.",
        "id": "deney-ustteki-hava-alttakini-bekler-mi"
      },
      {
        "title": "En küçük kuvvet mi, en küçük güç mü?",
        "predict": "Sürüklemenin en küçük olduğu hızdan biraz yavaş gidersen sürükleme artarken gereken güç azalabilir mi?",
        "do": "İkinci bölümde varsayılan uçağı seç. En az sürükleme hızına git. Gücü oku. Hızı 32 m/s yapıp yeniden karşılaştır.",
        "observe": "42 m/s hızda sürükleme 862 N, güç 36,2 kW. 32 m/s hızda sürükleme yaklaşık 993 N’a çıkarken güç yaklaşık 31,8 kW’a iniyor.",
        "explain": "Güç için kuvvetle hızı çarp. İkinci durumda hızdaki azalma, sürüklemedeki artışın etkisini aşıyor.",
        "id": "deney-suruklemenin-cukuru-ve-uzun-kanat"
      },
      {
        "id": "deney-60-yatis-iki-kat-agirlik-ucte-bir-yaricap",
        "title": "Kanadı yatır, dönüşü ölç",
        "predict": "Yatış 30°’den 60°’ye çıkarken hız sabitse dönüş yarıçapı nasıl değişir? İrtifayı korumak için son durumda ağırlığın kaç katı kadar kaldırma gerekir?",
        "do": "Üçüncü bölümü sıfırla. Hız ve irtifaya dokunmadan sırasıyla 30°, 45° ve 60° yatışı seç.",
        "observe": "Yarıçaplar sırasıyla 856,8 m, 494,6 m ve 285,6 m. Son durumda yük çarpanı 2.",
        "explain": "Yarıçap açının tanjantıyla ters orantılı. tan 60° değeri tan 30° değerinin üç katı. Bu yüzden son yarıçap ilkinin üçte biri. İrtifa korunurken ağırlık değişmediği hâlde gereken kaldırma iki katına çıktı."
      },
      {
        "title": "Yük hafiflerken menzili hesapla",
        "predict": "Yakıt azaldıkça aynı hız ve irtifada uçan aracın ihtiyaç duyduğu kaldırma azalır. Kaldırma ile sürüklemenin oranını sabit sayarsan bu modelin menzilini fazla mı, eksik mi tahmin edersin?",
        "do": "Menzil bölümünü sıfırla. Aynı hızla önce sabit kaldırma katsayısı, ardından sabit irtifa seç. Hesaplanan menzilleri karşılaştır.",
        "observe": "İlk seçenek yaklaşık 1.829 km veriyor. Sabit irtifada yaklaşık 1.751 km çıkıyor ve kaldırma/sürükleme oranı 10,67’den 9,74’e iniyor.",
        "explain": "Yakıt azaldıkça taşınacak ağırlık azalır. İrtifa ve hız sabitken daha küçük kaldırma katsayısı gerekir. Böylece yol boyunca aynı L/D oranını kullanma varsayımı bozulur.",
        "id": "deney-breguet-ne-zaman-tam-tutar"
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
    "title": "Rüzgâr tünelinde tek kuvvetin yeri",
    "prompt": "Uzunluğu 1 m olan ince, yatay kanadı iki eşit yarıya ayır. Her yarının alanı 0,5 m². Alt ve üst yüzey arasındaki basınç farkı ön yarıda 30 Pa, arka yarıda 10 Pa. İki kuvveti tek bir kuvvetle değiştirmek istiyorsun. Ne büyüklükte ve nereye?",
    "steps": [
      "Ön yarıdaki kuvvet 30 × 0,5 = 15 N. Arka yarıdaki 10 × 0,5 = 5 N. İkisi de yukarı doğru. Toplam 20 N, yani kuvvet ilk animasyondaki belirgin sapma örneğiyle aynı.",
      "Her yarıda basınç farkı sabit. Bu yüzden kuvveti yarının tam ortasına yerleştir. Ön kenara uzaklıklar 0,25 m ve 0,75 m.",
      "Ön kenara göre momentleri topla. 15 × 0,25 + 5 × 0,75 = 7,5 N·m. Aynı momenti 20 N ile oluşturmak için kol uzunluğu 7,5 ÷ 20 = 0,375 m olmalı."
    ],
    "result": "Toplam kuvvet 20 N, etki noktası ön kenardan 37,5 cm uzakta. Daha çok yük taşıyan ön yarı, basınç merkezini ortanın 12,5 cm önüne çekti. İki basınç farkının yerini değiştirirsen ne bekliyorsun?"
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
      "question": "Dış sınırda net basınç kuvveti ve havanın ağırlığı ihmal ediliyor. Yatay giren 8 kg/s hava, çıkışta 3 m/s aşağı hız kazanıyor. Kanat üzerindeki kaldırma ne olur?",
      "options": [
        "24 N aşağı",
        "11 N yukarı",
        "24 N yukarı",
        "8 N aşağı"
      ],
      "answer": 2,
      "explanation": "Havanın kazandığı aşağı yönlü momentum saniyede 8 × 3 = 24 kg·m/s. Kanat ters yönde 24 N kuvvet hisseder."
    },
    {
      "question": "Aynı kanadın ön ve arka yarılarında basınç farkı 20’şer Pa. Her alan 0,5 m². Kaldırma ve etki noktası hangisi?",
      "options": [
        "40 N, ön kenardan 50 cm",
        "20 N, ön kenardan 50 cm",
        "20 N, ön kenardan 25 cm",
        "10 N, ön kenardan 75 cm"
      ],
      "answer": 1,
      "explanation": "İki yarıda da 10 N var. Eşit kuvvetlerin ortak etki noktası tam ortada."
    },
    {
      "question": "İdeal profil modelinde hücum açısı çok artırıldığında bile kaldırma büyüyor. Modelden ne çıkarabilirsin?",
      "options": [
        "Kaldırmanın bir üst sınırı yoktur.",
        "Akışın ayrılma sınırını bu hesapla belirleyemem.",
        "Gerçek akış her zaman yüzeye yapışır.",
        "İki taraftaki hava aynı anda varır."
      ],
      "answer": 1,
      "explanation": "Sürtünmeyi ihmal eden model, yüzeye yakın akışın ayrılmasını göstermiyor."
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
  },
  "reading": {
    "question": "Kanadı yukarı iten kuvvetin izini havada görebilir misin?",
    "intro": "Bir rüzgâr tünelinde kanadın arkasına ince bir duman çizgisi uzanıyor. Hava içeri yatay giriyor ama çıkarken aşağı yöneliyor. Bir arkadaşın da kanat yüzeyindeki basınçları ölçüyor. İkiniz aynı kuvveti nasıl bulursunuz?",
    "lens": "Önce turkuaz izin kesikli çizgiden uzaklaşmasını izle. Sağ alttaki sarı okla kanattan yükselen oku karşılaştır. Sapmayı azaltınca hangi iki büyüklük birlikte değişiyor?",
    "practice": "Kanadın neresinde ne kadar kuvvet var?",
    "takeaway": "İz, havanın düşey hızının değiştiğini gösterir. Bir saniyede geçen hava kütlesini de biliyorsan momentum değişimini hesaplayabilirsin. Yüzeydeki basınçları toplamak aynı kuvvete açılan ikinci yoldur. Üstelik bu kez kuvvetin nerede etkidiğini de bulabilirsin."
  }
};
