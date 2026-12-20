window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["makine-muhendisligi"] = {
  "predict": "Kızağın en büyük sapması aynı kalıyor. Salınımı hızlandırdığında üstteki izin genliği alttakine göre ne kadar değişir?",
  "transfer": {
    "prompt": "Bir arkadaşın yeni bir sönümleyiciyi 10 Hz’te denedi. Zeminin genliği 2 mm iken kamera 5,9 mm yerine 2,8 mm sarsıldı. Arkadaşın her hızda daha net görüntü alacağını söylüyor. Bu iddiayı hangi ikinci çekimle sınarsın? İlk ölçüm yalıtımı kanıtlıyor mu?",
    "answer": "10 Hz’te sönüm hareketi azalttı. Ancak 2,8 ÷ 2 = 1,4 olduğu için kamera hâlâ zeminden çok sallanıyor. Aynı kütle, yay ve zemin genliğiyle 30 Hz’te iki sönüm ayarını karşılaştırırım. Bu modelde genlik yaklaşık 0,36 mm’den 0,74 mm’ye çıkar. Her iki durumda yalıtım var, ama sönümü artırmak ikinci çekimde yalıtımı zayıflatıyor."
  },
  "slug": "makine-muhendisligi",
  "title": "Makine Mühendisliği: Çevrim, Dişli, Titreşim ve Isı",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Titreşen bir kızağın üstünde kamerayı sabit tutmayı dene. Ardından türbinde, dişlide ve ısı geçişinde giriş ile çıkışın nasıl değiştiğini izle.",
  "hook": "Kameranın altına yay koyduk. Görüntü neden daha çok sallandı? Ray üzerinde kayan kameranın altındaki küçük tekerlekler eşit aralıklı ek yerlerinden geçiyor. Her geçiş kızağı biraz yukarı itiyor. Yavaş çekimde merceğin kızaktan daha fazla yol aldığını fark ettin. Kamerayı aynı rayda daha hızlı götürürsen ne olur?",
  "bigIdea": "Bir salıncağı her dönüşünde tam zamanında itersen küçük itişler bile büyük salınımlar oluşturur. Yaylı kamera da zeminden belli aralıklarla enerji alır. Bu aralıklar kameranın kendi salınım süresine yaklaştığında hareket büyüyebilir. İtişler yeterince sıklaştığında ise kızak altta gidip gelirken kamera çok daha az yer değiştirir.",
  "story": [
    "Makineler mühendislikten eskidir. 1206'da Diyarbakır'daki Artuklu sarayında İsmail el-Cezerî, su kaldıran pompalar, su saatleri ve kendi kendine çalan müzik düzenekleri çizdiği kitabını tamamladı; pompalarından birinde dönme hareketini gidip gelmeye çeviren krank-biyel düzeneği vardır, yani bugün her pistonlu motorda çalışan düzeneğin erken ve iyi belgelenmiş bir örneği. Ama mesleğe adını ve ölçüsünü buhar verdi. 1765'te Glasgow Üniversitesi'nin alet yapımcısı James Watt, Newcomen'in buhar makinesinin her darbede silindiri soğutup yeniden ısıtarak kömürü boşa yaktığını fark etti; buharı ayrı bir kapta yoğuşturan <strong>ayrı kondansör</strong> fikrini 1769'da patentledi. Kayıtlara göre yeni makine aynı iş için kömürün yaklaşık dörtte birini yakıyordu. Watt makinesini satabilmek için bir ölçüye ihtiyaç duydu ve bir değirmen atının dakikada 33 000 foot-pound iş yaptığını kabul etti: <strong>beygir gücü</strong> böyle doğdu. 1847'de Birmingham'da, demiryolu öncüsü George Stephenson'ın başkanlığında Makine Mühendisleri Kurumu (IMechE) kurulduğunda meslek artık kendi adını taşıyordu.",
    "Buhar makinesi çalışıyordu ama verimin nereye kadar yükseltilebileceğini kimse bilmiyordu. 1824'te 28 yaşındaki Fransız subay Sadi Carnot, <em>Ateşin Hareket Ettirici Gücü Üzerine Düşünceler</em> adlı ince kitabında bütün ısı makinelerinin ortak sınırını buldu: en yüksek verim, makinenin malzemesine ya da içindeki akışkana değil, yalnızca sıcak ve soğuk kaynağın sıcaklıklarına bağlıdır. Kitap neredeyse hiç okunmadı; Carnot 1832'de kolera salgınında 36 yaşında öldü. Fikir, Clapeyron, Kelvin ve Clausius onu yeniden ele alınca termodinamiğin ikinci yasasına dönüştü. Mühendisler ise bu tavana yaklaşmanın yolunu aradı. 1876'da Nikolaus Otto, Köln'ün Deutz semtinde, benzinli motorların bugün de kullandığı dört zamanlı çevrimi çalıştırdı. Rudolf Diesel, yakıtı bujiyle değil sıkıştırılmış havanın sıcaklığıyla tutuşturan motoru için 1892'de patent başvurusu yaptı; Augsburg'da 1897'de sınanan motoru yaklaşık yüzde 26 verime ulaştı; bu, o günün buhar makinelerinin epeyce üstündeydi. Gaz türbininin çevrimi ise George Brayton'ın adını taşır: Amerikalı mühendis, pistonlu bir kompresörle pistonlu bir genleştiriciyi birleştiren <em>Ready Motor</em>'u için 1872'de patent başvurusu yaptı; aynı çevrimi kullanan, kompresörlü ve türbinli bir makineyi İngiliz John Barber daha 1791'de patentlemişti. Sayfanın ilk sekmesi bu çevrimi merkeze alır; Otto ile Diesel karşılaştırma için yanında durur.",
    "Bir kirişin ne zaman kırılacağı sorusu da bir fizikçinin elinden çıktı. 1638'de ev hapsindeki Galileo, <em>İki Yeni Bilim</em>'de duvara gömülü bir kirişin ucuna asılan ağırlığı hesaplamaya çalıştı ve doğru şeyi gördü: dayanım kesitin genişliğiyle doğru orantılı, yüksekliğinin ise karesiyle büyür. Yine de bugünkü elastik kurama göre sayıyı üç kat fazla buldu, çünkü kirişin alt kenarı etrafında bir menteşe gibi döndüğünü varsaymıştı; gerçekte kesitin ortasında ne gerilen ne sıkışan bir <strong>tarafsız eksen</strong> vardır. Hatayı 1713'te Antoine Parent, sonra 1773'te Coulomb düzeltti; 1826'da Paris'te Navier'nin ders notları formülü bugünkü biçimine kavuşturdu. Formül köprüleri kurdu ama mühendislik, hatalarından da öğrendi: 1 Temmuz 1940'ta açılan Tacoma Narrows Köprüsü, 7 Kasım'da saatte yaklaşık 65 kilometrelik bir rüzgârda burula burula parçalandı. 853 metrelik ana açıklık durağan yük hesabından geçmişti; onu yıkan, tabliyenin hareketinin rüzgârdan enerji çekerek kendi kendini büyüttüğü burulma salınımıydı (aeroelastik çırpınma). Birçok ders kitabı olayı basit rezonans diye anlatır; gerçeği daha incedir ve o günden beri her uzun köprünün kesiti rüzgâr tünelinde sınanır. Sayfanın üçüncü sekmesi bu hikâyenin çok daha yalın bir kuzenini ölçer: tek kütle, tek yay ve altında titreşen bir zemin.",
    "Akışkanlar en son hizaya girdi. 1883'te Manchester'da Osborne Reynolds, cam bir borudan akan suya ince bir boya şeridi bıraktı: yavaş akışta şerit dümdüz gitti, hız arttıkça bir noktadan sonra dağılıp bütün boruyu boyadı. Düzenliden karmaşığa geçişi tek bir boyutsuz sayı belirliyordu; o sayıya 1908'de Arnold Sommerfeld, Reynolds'ın adını verdi. 1904'te Heidelberg'deki matematik kongresinde Ludwig Prandtl, akışkanın yüzeye yapışan incecik katmanını, <strong>sınır tabakayı</strong> tanıttı; birkaç sayfalık bildiri, sürüklemenin ve akışın yüzeyden ayrılmasının kuramını başlattı. Bugün bir makine mühendisi bu dört yüzyıllık mirası bir bilgisayarda birleştirir: kirişi binlerce küçük parçaya böler, motoru çevrim çevrim benzetir, havayı Navier-Stokes denklemleriyle hücre hücre çözer. Sayfadaki dört sekme bu mirastan dört deney seçer: çevrim, dişli, titreşim ve ısı. Kiriş, denge ve akış için sitenin kendi laboratuvarları var; bağlantıları defterin sonunda."
  ],
  "core": [
    {
      "heading": "İki ayrı ölçü al",
      "body": "Hareketin bir uçtan ötekine gidip geri gelmesi bir salınım. Bir saniyedeki salınım sayısı <strong>frekans</strong>, birimi hertz (Hz). Orta çizgiden en büyük uzaklığa <strong>genlik</strong> denir. Kızak bir uçtan diğerine 4 mm gidiyorsa genliği 2 mm’dir. Aynı frekansta sallanan iki parçanın genlikleri farklı olabilir.",
      "more": "Rayın ek yerleri frekansı nasıl belirler?",
      "further": [
        "Ek yerleri 20 cm aralıkla sıralanmışsa sabit 1 m/s hızla giden bir tekerlek saniyede beş ek yerinden geçer. Hızı iki katına çıkardığında saniyede on ek yeri sayarsın. Gerçek bir ek yerinin kısa darbesi birçok frekans içerir. Buradaki modelde zemini tek frekansta, düzgün bir dalga gibi hareket ettiriyoruz."
      ]
    },
    {
      "heading": "Yay ne zaman korur?",
      "body": "Yaylı kamerayı hafifçe çekip bıraktığında kendi ritminde sallanır. Sönüm yokken bu ritmin frekansına <strong>doğal frekans</strong> diyoruz. Zemin buna yakın bir frekansta sallanırsa rezonans hareketi büyütebilir. Sönümleyici iki parçanın birbirine göre hareketine direnir. Rezonansı hafifletir. Çok hızlı titreşimlerde ise bu bağlantı kameraya daha çok hareket taşıyabilir.",
      "formula": "TR = √[1 + (2ζr)²] / √[(1 − r²)² + (2ζr)²];  f<sub>n</sub> = (1/2π)·√(k/m) = (1/2π)·√(g/δ<sub>st</sub>)",
      "formulaNote": "Tek serbestlik derecesi, doğrusal yay, hıza orantılı (viskoz) sönüm ve rijit zemin için. Dönen dengesizlikte aynı TR, zemine inen kuvvetin dönen kuvvete (F₀ = m₀·e·ω²) oranıdır.",
      "more": "Genlik oranı hangi frekansta 1 olur?",
      "further": [
        "Düzenli titreşimde makine genliğini zemin genliğine böl. Bulduğun iletilebilirlik 1’den küçükse hareketin bir bölümü yalıtılmıştır. Frekans oranını r ile gösterirsek eşitlik r = √2’de sağlanır. Daha büyük r değerlerinde yalıtım vardır.",
        "Bir cihazı yay ve sönümleyici üstüne oturt, zemini y = Y·sin ωt ile titret. Kütlenin denklemi m·x″ = −k·(x − y) − c·(x′ − y′) olur: yay yer değiştirme farkını, sönümleyici hız farkını kütleye taşır. Kalıcı rejimde x de aynı frekansta salınır; genliklerin oranına <strong>iletilebilirlik</strong> (TR = X/Y) denir. Karmaşık genlikle çözünce X/Y = (k + i·c·ω)/(k − m·ω² + i·c·ω) çıkar; frekans oranı r = f/f<sub>n</sub> ve sönüm oranı ζ cinsinden mutlak değeri aşağıdaki formüldür. Üç bölge var. r ≪ 1'de kütle zeminle birlikte gider, TR ≈ 1. r ≈ 1'de rezonans: genliği yalnız sönüm sınırlar, küçük ζ için TR ≈ 1/(2ζ). r = √2'de (1 − r²)² = 1 olur, pay ile payda eşitlenir ve TR sönüm ne olursa olsun 1'dir. Yalıtım ancak r &gt; √2'de başlar; bunun tek yolu doğal frekansı uyarım frekansının epeyce altına çekmek, yani yumuşak yay ya da ağır kütledir. Sönüm iki yüzlüdür: rezonansta tepeyi törpüler, yalıtım bölgesinde ise zeminin hızını kütleye taşıyan ikinci bir yol olduğu için iletimi artırır. Yayın kendi ağırlığı altındaki statik çökmesi δ<sub>st</sub> = m·g/k doğal frekansı doğrudan verir: açılış ayarında 2,452 mm çökme, 10,066 Hz demektir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Isının ne kadarı işe dönüşür?",
      "body": "Şimdi bir gaz türbinine bak. Kompresör havayı sıkıştırmak için iş harcar. Isınan hava genişlerken türbin iş üretir. İkisi arasındaki farkı, dışarıdan verilen ısıya böldüğünde <strong>ısıl verimi</strong> bulursun. Aynı verimde daha çok iş üretmek mümkündür. Bunun için alınan ısının da aynı oranda artması gerekir.",
      "formula": "η = 1 − Q<sub>L</sub>/Q<sub>H</sub> ≤ 1 − T<sub>L</sub>/T<sub>H</sub>;  Brayton: η = 1 − r<sub>p</sub><sup>−(k−1)/k</sup> = 1 − T₁/T₂<br>T₂ = T₁ + T₁·(τ − 1)/η<sub>k</sub>;  T₄ = T₃ − η<sub>t</sub>·T₃·(1 − 1/τ);  w<sub>k</sub>/w<sub>t</sub> = T₁·τ / (η<sub>k</sub>·η<sub>t</sub>·T₃)",
      "formulaNote": "Sıcaklıklar kelvin. Brayton formülü ideal gaz, sabit k = 1,4, tersinir kompresör ve türbin, sıfır basınç kaybı varsayar (soğuk hava standardı; sayfadaki hava değerleri öğretim değeridir). Gerçekte k sıcaklıkla düştüğü için bu verim iyimserdir. τ = r<sub>p</sub><sup>(k−1)/k</sup>. Kayıplı adım P–v'de kesikli çizilir: ara hâller denge hâli olmadığından eğrinin altındaki alan artık işi vermez (Gerçekçi türbin ayarında alan 417,5, gerçek net iş 266,6 kJ/kg). İş, köşe sıcaklıklarının enerji dengesinden okunur.",
      "more": "Brayton çevriminde verimin sınırı",
      "further": [
        "Her ısı makinesi sıcak kaynaktan Q<sub>H</sub> ısısı alır, bir kısmını işe çevirir, kalanını soğuk kaynağa atar; verim, işin alınan ısıya oranıdır. Carnot'nun keşfi bu oranın 1 − T<sub>L</sub>/T<sub>H</sub>'yi asla geçemeyeceğidir. Gaz türbininin ideal çevrimi (<strong>Brayton</strong>) dört adımdır: kompresör havayı ısı alışverişsiz ve tersinir (<strong>izentropik</strong>) biçimde sıkıştırır (1→2), yanma odası sabit basınçta ısı verir (2→3), türbin izentropik genişletir (3→4), egzoz sabit basınçta ısı atar (4→1). İzentropik adımda T·P<sup>−(k−1)/k</sup> sabit kaldığından T₂/T₁ = T₃/T₄ = τ = r<sub>p</sub><sup>(k−1)/k</sup> olur. Alınan ısı c<sub>p</sub>·(T₃ − T₂), atılan c<sub>p</sub>·(T₄ − T₁); oranları 1/τ çıkar ve T<sub>maks</sub> sadeleşir: verim yalnız basınç oranına bakar. Sayfanın açılış ayarında r<sub>p</sub> = 10 için τ = 1,931 ve verim 48,21 %; Carnot tavanı 78,57 %. Fark çevrimin biçimindedir: ısı tek sıcaklıkta değil, 579 K'den 1400 K'e uzanan bir aralıkta alınır; T–s diyagramındaki eğri bu yüzden kesikli Carnot dikdörtgenini dolduramaz. Net iş ise T<sub>maks</sub>'a bağlıdır ve r<sub>p</sub> = (T₃/T₁)<sup>k/(2(k−1))</sup> = 14,8 dolayında tepe yapar; tam o noktada T₂ = T₄ olur.",
        "Türbinin ürettiği işin kompresöre geri dönen payına <strong>geri iş oranı</strong> denir. İdeal çevrimde w<sub>k</sub>/w<sub>t</sub> = T₁·τ/T₃ çıkar; açılış ayarında 41,4 %. Gerçek makinede kompresör ideal işin 1/η<sub>k</sub> katını ister, türbin ideal işin ancak η<sub>t</sub> katını verir; bu iki sayıya <strong>izentropik verim</strong> denir. Net iş iki büyük sayının farkı olduğundan küçük kayıplar büyük iz bırakır: η<sub>k</sub> = 85 %, η<sub>t</sub> = 88 % ile kompresör işi 280,5'ten 330,0 kJ/kg'a çıkar (yaklaşık yüzde 18), türbin işi 677,9'dan 596,6'ya iner (yüzde 12), ama net iş 397,4'ten 266,6 kJ/kg'a, yani üçte bir oranında düşer; verim yüzde 48,21'den yüzde 34,40'a iner. Artık T<sub>maks</sub> sadeleşmez: türbin girişini ısıtmak geri iş oranını küçültür ve verimi de yükseltir. <strong>Rejeneratör</strong> başka bir kapıyı açar: egzoz (T₄) kompresör çıkışından (T₂) sıcaksa, o ısıyla hava yanma odasına girmeden ön ısıtılır, T<sub>x</sub> = T₂ + ε·(T₄ − T₂). İş değişmez, dışarıdan verilecek ısı azalır. Yalnız düşük basınç oranında işe yarar: r<sub>p</sub> büyüdükçe T₂ yükselir, T₄ düşer ve geri kazanılacak ısı kalmaz.",
        "Hava 300 K ve 100 kPa'da kompresöre giriyor, basınç oranı 10, türbin girişi 1400 K. Kompresörün izentropik verimi 85 %, türbininki 88 %. Havayı sabit özgül ısılı ideal gaz say: k = 1,4, c<sub>p</sub> = 1,0045 kJ/(kg·K) (soğuk hava standardı, öğretim değerleri). Köşe sıcaklıklarını, net işi, geri iş oranını ve ısıl verimi bul. Egzoz ısısının yüzde 80'ini geri kazanan bir rejeneratör verimi kaça çıkarır? Sonuçları sayfada <strong>Gerçekçi türbin</strong> düğmesiyle sına.",
        "İzentropik sıcaklık oranı: τ = r_p<sup>(k−1)/k</sup> = 10<sup>0,2857</sup> = 1,9307. Kayıpsız makinede kompresör çıkışı T₂s = 300 K × 1,9307 = 579,2 K, türbin çıkışı T₄s = 1400 K / 1,9307 = 725,1 K olurdu; sayfanın ideal çevrim tablosundaki 2 ve 4 numaralı hâller bunlardır.",
        "Kayıpları ekle. Kompresör ideal sıcaklık artışının 1/η_k katını yaratır: T₂ = 300 + (579,2 − 300)/0,85 = 628,5 K. Türbin ideal sıcaklık düşüşünün η_t katını alır: T₄ = 1400 − 0,88 × (1400 − 725,1) = 806,1 K. İkisi de kayıpsız değerinden sıcaktır: kayıp, havada ısı olarak kalır.",
        "İşler (sürekli akışta iş, c<sub>p</sub> ile sıcaklık farkının çarpımıdır): kompresör w_k = 1,0045 × (628,5 − 300) = 330,0 kJ/kg; türbin w_t = 1,0045 × (1400 − 806,1) = 596,6 kJ/kg. Net iş w_net = 596,6 − 330,0 = 266,6 kJ/kg. Geri iş oranı 330,0/596,6 = 55,3 %.",
        "Isı ve verim: yanma odası havayı T₂'den T₃'e ısıtır, q_giren = 1,0045 × (1400 − 628,5) = 775,0 kJ/kg. η = 266,6/775,0 = 34,40 %. Aynı basınç oranında ideal çevrim 48,21 %, Carnot tavanı 1 − 300/1400 = 78,57 % verir.",
        "Rejeneratör: egzoz (806,1 K) kompresör çıkışından (628,5 K) sıcak, yani geri kazanılacak ısı var. ε = 0,80 ile T_x = 628,5 + 0,80 × (806,1 − 628,5) = 770,6 K. Yanma odasının vereceği ısı 1,0045 × (1400 − 770,6) = 632,2 kJ/kg'a iner; iş değişmez. η = 266,6/632,2 = 42,17 %. Sayfada Gerçekçi türbin'den sonra ε kaydırıcısını 80 %'e getirince verim kartı bu sayıyı yazar.",
        "Kompresörün çıkışı 628,5 K, türbinin çıkışı 806,1 K’dir. Net iş 266,6 kJ/kg, geri iş oranı %55,3 ve ısıl verim %34,40 çıkar. Egzoz kompresörden çıkan havadan daha sıcak olduğu için aralarındaki ısı alışverişi dışarıdan verilmesi gereken ısıyı azaltır. Modelde %80 etkenlikte bu geri kazanım verimi %42,17’ye çıkarır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Turları dişlerden say",
      "body": "12 dişli bir çark bir tur attığında karşısındaki 36 dişli çarkın 12 dişi geçer. Büyük çark yalnız üçte bir tur atar. Güç kaybı yoksa dönme hızındaki bu azalmaya karşılık döndürme etkisi, yani <strong>tork</strong>, üç katına çıkar. Gerçek dişlilerde sürtünme yüzünden çıkış gücü biraz azalır.",
      "formula": "i = n<sub>giriş</sub>/n<sub>çıkış</sub> = Π (z<sub>döndürülen</sub>/z<sub>döndüren</sub>);  T<sub>çıkış</sub> = T<sub>giriş</sub>·i·η<sup>N</sup>;  (n<sub>g</sub> − n<sub>t</sub>)/(n<sub>ç</sub> − n<sub>t</sub>) = −z<sub>ç</sub>/z<sub>g</sub>",
      "formulaNote": "N kavrama sayısı, η kavrama başına verim (sayfada yükten ve hızdan bağımsız tek sayı). g güneş, ç çember, t taşıyıcı. Sayfa dişlileri rijit ve boşluksuz sayar, planet düzeneğinde kayıp almaz; diş dayanımı hesaplanmaz.",
      "more": "Birden çok dişli ve hareketli taşıyıcı",
      "further": [
        "Kavrama noktasında iki dişlinin çevre hızı eşittir; bu yüzden devirler diş sayılarıyla ters orantılıdır: n₁·z₁ = n₂·z₂. Kademeler art arda bağlanınca oranlar çarpılır. Açılıştaki zincirde (60/20)·(72/18) = 12: 1500 dev/dk giren mil 125 dev/dk çıkar. Güç tork ile açısal hızın çarpımıdır; 5 kW ve 1500 dev/dk (157,08 rad/s) için giriş torku 5000/157,08 = 31,83 N·m'dir. Hız 12 kat düşerken tork en fazla 12 kat artar; her kavrama gücün bir kısmını ısıya çevirir. Kavrama başına 98 % verimle çıkış torku 31,831 × 12 × 0,98² = 366,85 N·m, çıkış gücü 4,802 kW olur. Her dış kavrama dönüş yönünü çevirir; çift sayıda kavrama girişle aynı yönü verir. <strong>Planet dişlide</strong> eksenlerden biri de döner: planetleri taşıyan kolla birlikte dönen bir gözlemci sıradan bir dişli zinciri görür ve Willis denklemi bunu yazar. Eş eksenlilik z<sub>ç</sub> = z<sub>g</sub> + 2·z<sub>p</sub> ister. Güneş 30, planet 15, çember 60 dişken çember sabit tutulursa n<sub>g</sub>/n<sub>t</sub> = 1 + z<sub>ç</sub>/z<sub>g</sub> = 3; taşıyıcı sabitse oran −2; güneş sabitse 0,6667, yani düzenek hız artırır. Aynı üç dişli, hangisini tuttuğuna göre üç ayrı makinedir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sıcaklık farkının izini sür",
      "body": "Soğuk bir odanın duvarında tuğlayla yalıtım aynı kalınlıkta olsa bile sıcaklık düşüşü eşit paylaşılamayabilir. Düz bir duvarda akış kararlı ve tek yönlüyse her katmandan aynı hızla ısı geçer. Isıl direnci büyük olan katmanın iki yüzü arasında daha büyük bir sıcaklık farkı ölçersin.",
      "formula": "q = ΔT/ΣR,  R<sub>iletim</sub> = L/k,  R<sub>taşınım</sub> = 1/h;  η<sub>kanat</sub> = tanh(mL)/(mL);  Bi = h·L<sub>c</sub>/k",
      "formulaNote": "Kararlı, tek boyutlu, sabit özellikli model; ışınım ve temas direnci yok, malzeme değerleri öğretim değeridir. Verim formülü yalıtılmış uç içindir. Uç koşulunu <strong>Uç ortam sıcaklığında tutuluyor</strong> seçersen kart 149,084 % yazar: verim, ısının yalnız yan yüzeyden taşınımla atıldığı ideal kanada göre tanımlıdır; bu koşulda uçtan iletimle çıkan ısı da sayıldığından oran % 100'ü aşabilir.",
      "more": "Duvar, soğutma kanadı ve soğuyan küre",
      "further": [
        "Düz bir katmandan iletimle geçen ısı için direnç L/k, yüzeydeki hava filmi için 1/h'dir; seri dirençler toplanır ve ısı akısı q = ΔT/ΣR olur. Sayfanın açılış duvarında (2 cm sıva, 19 cm tuğla, 5 cm EPS, içeride 20 °C, dışarıda −5 °C) dirençler sırasıyla 0,125 (iç film), 0,040, 0,264, 1,429 ve 0,040 (dış film) m²·K/W'tır: toplam 1,897, akı 25/1,897 = 13,176 W/m². Sıcaklık her katmanda direnciyle orantılı düşer; 25 kelvinlik farkın yüzde 75,3'ü beş santimlik köpüğün içindedir. <strong>Yalıtımı kaldır</strong> düğmesi akıyı 53,318 W/m²'ye çıkarır. <strong>Kanat</strong> aynı fikri tersinden kullanır: yüzeyi büyüterek taşınım direncini küçültür, ama ısı uca kadar iletimle taşınmak zorunda olduğundan uç soğur. Enerji dengesi d²θ/dx² = m²·θ verir (θ = T − T<sub>∞</sub>, dairesel çubukta m = √(4h/(k·D))); ucu yalıtılmış kanadın verimi tanh(mL)/(mL)'dir. 5 mm çaplı, 10 cm boyunda alüminyum çubukta m·L = 0,923, verim 78,815 %, atılan ısı 2,3213 W. <strong>Biot sayısı</strong> bir cismin içindeki iletim direncini yüzeyindeki taşınım direncine oranlar. Küçükse (ölçüt Bi &lt; 0,1) cisim neredeyse tek sıcaklıktadır ve soğuması tek bir üstel eğriyle, τ = ρ·c·V/(h·A) zaman sabitiyle yazılabilir; buna <strong>toplu kütle modeli</strong> denir."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Kameradaki bulguyu titreşim yalıtımı bölümünde başka bir kütleyle sına. Ardından her düzenekte girişle çıkış arasındaki oranı ölç. Benzetimden okuduğun değerle formülden gelen değer ayrışırsa hangi varsayımı değiştirdiğini araştır.",
    "experiments": [
      {
        "title": "Verim sabitken iş artar mı?",
        "predict": "Basınç oranını 10’da tut. Türbin girişini 1.400 K’den 1.800 K’ye çıkardığında ideal çevrimdeki iş ve verim nasıl değişir? Kayıpları ekleyince ne beklersin?",
        "do": "Çevrimi sıfırla. Net işi ve verimi kaydet. En yüksek sıcaklığı 1.800 K yap. Aynı karşılaştırmayı Gerçekçi türbin ayarıyla tekrarla. Sonra Rejeneratörlü ayarda yalnız geri kazanımı kapat.",
        "observe": "İdeal çevrimde net iş kilogram başına 397,4 kJ’den 591,1 kJ’ye çıkarken verim %48,21 kaldı. Kayıplı türbinde verim %34,40’tan %37,14’e çıktı. Son ayarda geri kazanım kapatılınca iş aynı kaldı, verim %45,76’dan %27,75’e düştü.",
        "explain": "İdeal modelde aynı basınç oranında ek iş ve ek ısı birbirini aynı oranda izler. Kayıplar bu ilişkiyi değiştirir. Geri kazanım ise egzozdaki enerjiyi kullanarak gereken dış ısıyı azaltır.",
        "id": "deney-sicaklik-mi-basinc-orani-mi"
      },
      {
        "title": "Bir dişli daha ekle",
        "predict": "İki büyük çarkın arasına bir avara dişli koyarsan çıkışın hızını mı, yönünü mü değiştirirsin? Araya giren çarkın diş sayısı neden önemli olabilir?",
        "do": "Dişlileri sıfırla. Çıkış devrini, yönünü ve torku yaz. İlk kademede avarayı etkinleştir. Avara diş sayısını 25’ten 40’a çıkarıp aynı ölçüleri yeniden oku.",
        "observe": "Avara devreye girince çıkışın yönü değişti. Hızı yine 125 dev/dk. Tork 366,85 N·m’den 359,51 N·m’ye düştü. Avarayı büyütünce yalnız ara milin hızı ve eksen aralıkları değişti.",
        "explain": "Avara bir yandan aldığı diş sayısını diğer yana aktarır. İki hız oranını çarptığında avaranın diş sayısı sadeleşir. Bir ek temas yönü değiştirir ve bu modelde sürtünme kaybını artırır.",
        "id": "deney-avara-disli-neyi-degistirir-neyi-degistirmez"
      },
      {
        "title": "İki sönüm ayarını karşılaştır",
        "predict": "Kütle 50 kg, yay sabiti 200 kN/m. Zeminin frekansını artırdığında genlik nerede en hızlı büyür? 30 Hz dolayında daha fazla sönüm ne yapar?",
        "do": "Titreşimi sıfırla. Rezonans, Eşik ve Yalıtım ayarlarında genlik oranını oku. Son ayarda sönüm oranını 0,10’dan 0,50’ye çıkar. Kamera deneyindeki yönle karşılaştır.",
        "observe": "Doğal frekans yaklaşık 10,07 Hz. Genlik oranı 10,1 Hz’te 5,08, 14,2 Hz’te 1,01 ve 30,2 Hz’te 0,145. Son durumda sönümü artırınca oran 0,370’e çıkıyor.",
        "explain": "Yalıtım, uyarım frekansı doğal frekansın √2 katını geçince başlar. Buradaki 14,2 Hz ayarı eşiğin biraz altında. 30,2 Hz’te iki oran da 1’den küçük ama yüksek sönüm daha çok hareket iletiyor.",
        "id": "deney-yay-ne-zaman-yalitir"
      },
      {
        "title": "Merkez yüzeye yetişir mi?",
        "predict": "Sıcak bir kürenin yüzeyi soğumaya başlıyor. Merkezle yüzeyin aynı sıcaklıkta olduğunu varsayarsan hangi ölçümle yanıldığını anlayabilirsin?",
        "do": "Isı geçişinde toplu kütle soğumasını seç. Bakır küre için zaman sabiti anındaki merkez ve yüzey sıcaklıklarını oku. Ardından suya daldırılan cam küre örneğini aç.",
        "observe": "Bakırda yaklaşık 229 saniye sonra merkezle yüzeyin ikisi de 89,4 °C dolayında. Camda 31,25 saniye sonra merkez 199,5 °C iken yüzey 65,3 °C.",
        "explain": "Küredeki ısı iletimi yüzeyden ısı kaybına yetişebiliyorsa tek sıcaklık yaklaşımı iyi sonuç verir. Burada hem malzeme hem ortam hem boyut değişti. Farkı yalnızca malzemeye bağlayamazsın.",
        "id": "deney-bir-kure-ne-zaman-tek-sicakliktadir"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir atın gücü sayıya dönüşünce",
      "body": "James Watt 1780'lerde buhar makinelerini satarken müşterilerine 'kaç atın işini görür' sorusunu yanıtlamak zorundaydı. Değirmen atlarını ölçü alıp bir atın sürekli olarak dakikada 33 000 foot-pound iş yapabildiğini kabul etti; bu yaklaşık 745,7 watt'tır. İşin tatlı yanı şu: Watt'ın uydurduğu birim hâlâ otomobil kataloglarında yaşıyor, kendi adı ise SI'da o birimin yerini alan birim oldu. Avrupa'da kullanılan metrik beygir biraz küçüktür, 735,5 watt; 100 beygirlik bir motor hangi beygirin kastedildiğine göre 74,6 ya da 73,5 kilowatt üretir."
    },
    {
      "title": "Bir milyon dolarlık denklem",
      "body": "Akışkanların hareketini anlatan Navier-Stokes denklemleri 1840'lardan beri biliniyor; hava tahmini, uçak kanadı ve Formula 1 aracı her gün bu denklemlerle bilgisayarda hesaplanıyor. Yine de üç boyutta bu denklemlerin her düzgün başlangıç koşulu için sonsuza dek düzgün kalan bir çözümünün var olup olmadığını kimse kanıtlayamadı. Clay Matematik Enstitüsü 24 Mayıs 2000'de bunu yedi 'milenyum probleminden' biri ilan etti ve kanıta bir milyon dolar ödül koydu. Ödül hâlâ sahibini bekliyor."
    },
    {
      "title": "Bir gemiyi iten 2300 tonluk motor",
      "body": "Dünyanın en büyük pistonlu motorları konteyner gemilerinin kalbindedir. Wärtsilä RT-flex96C'nin 14 silindirli sürümünde her silindirin çapı 960 mm, piston stroku 2,5 metredir; motor dakikada en çok 102 devirle yaklaşık 80 megawatt, yani 107 000 beygirin üstünde güç üretir. Ağırlığı 2300 tonu aşar; 2006'da hizmete giren Emma Mærsk'in ana makinesidir. Asıl şaşırtıcı sayı yakıt tüketimidir: kilowatt-saat başına 171 gram dolayında. Bu, yakıt enerjisinin yaklaşık yarısının mile ulaşması demektir; otomobil motorları bu düzeyin epey altında kalır. Dev silindirlerde ısı kaçıran yüzey, hacme göre küçüktür; uzun strok ve yavaş devir de yanmaya ve genişlemeye bol zaman tanır."
    }
  ],
  "worked": {
    "title": "Aynı zeminde iki ayrı görüntü",
    "prompt": "Zemin iki çekimde de bir uçtan ötekine 4 mm gidiyor. Kamera ilk çekimde bir uçtan ötekine 5 mm, ikincide 0,8 mm gidiyor. Hangi çekimde titreşim yalıtıldı ve genlik ne kadar azaldı?",
    "steps": [
      "Önce orta çizgiye dön. Zemin genliği 4 ÷ 2 = 2 mm. Kameranın genlikleri 5 ÷ 2 = 2,5 mm ve 0,8 ÷ 2 = 0,4 mm.",
      "İlk çekimde kameranın genliğini zeminin genliğine böl. 2,5 ÷ 2 = 1,25. Mercek zeminden %25 fazla sapıyor.",
      "İkinci çekimde oran 0,4 ÷ 2 = 0,20. Zemin genliğinin yalnız %20’si kameraya ulaşıyor."
    ],
    "result": "İkinci çekimde genlik zemine göre %80 azaldı. Ne kadar sallandığını bulduk. Şimdi sönümü artırmanın her iki çekimde de işe yarayıp yaramadığını sına."
  },
  "misconceptions": [
    {
      "myth": "Yay ne kadar sertse ve sönüm ne kadar çoksa titreşim o kadar iyi kesilir.",
      "truth": "Tam tersi. Yalıtım yalnız uyarım frekansı doğal frekansın √2 katını geçince başlar; sert yay doğal frekansı yükseltir ve seni büyütme bölgesine iter. Sayfada yalıtım noktasında (r = 3,000) sönüm oranını 0,10'dan 0,50'ye çıkarmak iletilebilirliği 0,1453'ten 0,3701'e kötüleştirir. Sönüm rezonanstan geçerken gereklidir; yalıtım bölgesinde bedeli vardır."
    },
    {
      "myth": "Redüktör motorun gücünü artırır.",
      "truth": "Redüktör torku artırır, devri aynı oranda düşürür; güç en fazla korunur. Sayfadaki 12 : 1 zincire 5 kW girer, 4,802 kW çıkar: tork 31,83 N·m'den 366,85 N·m'ye büyürken devir 1500'den 125 dev/dk'ya iner, aradaki 198 W kavramalarda ısıya döner. Kaldıraçta kuvvet kazancı yolla ödenir; dişlide tork kazancı devirle ödenir."
    },
    {
      "myth": "Soğutma kanadını üç kat uzatırsam üç kat ısı atar.",
      "truth": "Kanadın ucu dibinden soğuktur ve her santimetre bir öncekinden az ısı atar. Sayfadaki alüminyum çubukta <strong>Boyu üç katına çıkar</strong> düğmesi boyu 10 cm'den 30 cm'ye getirir; atılan ısı 2,3213 W'tan 3,1675 W'a, yalnızca 1,36 katına çıkar, verim yüzde 78,815'ten yüzde 35,849'a düşer. m·L 2,65'i geçince kanat 'sonsuz uzun' gibi davranır: uzatmak malzeme harcar, ısı kazandırmaz."
    },
    {
      "myth": "Carnot verimini santigrat ile hesaplamak da aynı sonucu verir.",
      "truth": "Formül mutlak sıcaklık ister. 600 °C ve 27 °C için santigratla 1 − 27/600 = yüzde 95,5 çıkar; kelvinle 1 − 300/873 = yüzde 65,6. İlki anlamsızdır: aynı mantıkla 0 °C'lik bir soğuk kaynak yüzde 100 verim verirdi. Santigratın sıfırı suyun donma noktasıdır, enerjinin sıfırı değil."
    }
  ],
  "glossary": [
    {
      "term": "Basınç oranı (r_p)",
      "definition": "Kompresör çıkış basıncının giriş basıncına oranı, P₂/P₁; ideal Brayton çevriminin verimini k ile birlikte tek başına belirler."
    },
    {
      "term": "İzentropik verim",
      "definition": "Gerçek kompresör ya da türbinin, aynı basınçlar arasında çalışan kayıpsız (izentropik) makineye göre başarımı; kompresörde ideal iş/gerçek iş, türbinde gerçek iş/ideal iş."
    },
    {
      "term": "Geri iş oranı",
      "definition": "Türbinin ürettiği işin kompresörü döndürmeye harcanan payı, w_k/w_t."
    },
    {
      "term": "Rejeneratör etkenliği (ε)",
      "definition": "Rejeneratörün havaya kazandırdığı sıcaklık artışının, egzoz ile kompresör çıkışı arasındaki farka oranı: (T_x − T₂)/(T₄ − T₂)."
    },
    {
      "term": "Çevrim oranı (i)",
      "definition": "Giriş devrinin çıkış devrine oranı; döndürülen dişlilerin diş sayıları çarpımının döndürenlerinkine bölümüdür."
    },
    {
      "term": "Modül (m)",
      "definition": "Dişin büyüklük ölçüsü: bölüm dairesi çapının diş sayısına oranı, d = m·z; birbirini kavrayan dişlilerin modülü aynı olmalıdır."
    },
    {
      "term": "İletilebilirlik (TR)",
      "definition": "Kalıcı rejimde kütleye geçen titreşim genliğinin zemin genliğine (ya da zemine inen kuvvetin uyaran kuvvete) oranı; 1'in altı yalıtım demektir."
    },
    {
      "term": "Biot sayısı (Bi)",
      "definition": "h·L_c/k; bir cismin içindeki iletim direncinin yüzeyindeki taşınım direncine boyutsuz oranı, toplu kütle modelinin geçerlilik ölçüsü."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Makine mühendisliği lisansında bu dört sekmenin her biri bir dersin ilk haftalarıdır. <strong>Termodinamik</strong> dersinde Carnot'nun tavanı <strong>entropi</strong> kavramıyla kanıta kavuşur; Brayton çevrimi sabit k yerine sıcaklıkla değişen özgül ısılarla (hava tablolarıyla) yeniden çözülür, ara soğutma ve ara ısıtma eklenir, egzoz ısısıyla bir buhar çevrimi beslenir. Serbest P–V süreçleri için <a href='termodinamik.html'>Termodinamik</a> sayfasına bak. <strong>Isı Transferi</strong> dersi buradaki üç problemi genişletir: taşınım katsayısı h artık verilmez, akıştan hesaplanır; Biot sayısı büyüdüğünde toplu model yerine zamana bağlı iletim denklemi ∂T/∂t = α·∇²T çözülür; ışınım devreye girer. Isı değiştirici için <a href='kimya-muhendisligi.html'>Kimya Mühendisliği</a> sayfasında bir örnek var.",
      "<strong>Makine Elemanları</strong> dersi dişlinin bu sayfada sorulmayan sorusunu sorar: diş dayanır mı? Diş dibi bir ankastre kiriş gibi eğilir; hesabın ilk adımı olan σ = M·c/I'yı <a href='mukavemet.html'>Mukavemet</a> sayfasının Kiriş sekmesinde, denge denklemlerini <a href='statik.html'>Statik</a> sayfasında sınayabilirsin. Ardından evolvent profil, yüzey basıncı, yorulma ve rulman ömrü gelir. <strong>Mekanik Titreşimler</strong> dersinde tek kütle çok serbestlik dereceli sisteme, tek doğal frekans bir özdeğer problemine dönüşür: [M]·x″ + [C]·x′ + [K]·x = F(t). Serbest ve zorlanmış salınımın temeli <a href='yay-kutle.html'>Yay-Kütle</a> sayfasındadır. Akışın payına düşenler <a href='akiskanlar-mekanigi.html'>Akışkanlar Mekaniği</a> ve <a href='hidrolik-sistemler.html'>Hidrolik Sistemler</a> sayfalarında, kuvvet kazancının yolla ödendiği en yalın örnekler <a href='basit-makineler.html'>Basit Makineler</a> sayfasında. Mühendislik, hesabı bilmek kadar hesabın hangi varsayımla yapıldığını bilmektir."
    ],
    "topics": [
      "Mühendislik termodinamiği ve entropi",
      "Gaz türbini çevrimleri: ara soğutma, ara ısıtma, rejenerasyon",
      "Isı transferi: iletim, taşınım, ışınım",
      "Zamana bağlı iletim ve Biot–Fourier sayıları",
      "Makine elemanları: dişli, mil, rulman, yorulma",
      "Mekanizma tekniği ve planet dişli sistemleri",
      "Mekanik titreşimler ve modal analiz",
      "Sonlu elemanlar yöntemi"
    ]
  },
  "quiz": [
    {
      "question": "Kızak genliği 2 mm, mercek genliği 0,5 mm. Genlik zemine göre yüzde kaç azaldı?",
      "options": [
        "%25",
        "%75",
        "%50",
        "%400"
      ],
      "answer": 1,
      "explanation": "Merceğe ulaşan pay 0,5 ÷ 2 = 0,25. Azalan pay ise 1 − 0,25 = 0,75."
    },
    {
      "question": "Kamera 10 Hz’te zeminden çok, 30 Hz’te zeminden az sallanıyor. Hangi gözlem ikinci durumda yalıtım olduğunu tek başına gösterir?",
      "options": [
        "Kameranın kızaktan sonra yön değiştirmesi",
        "Yayın yerinde durması",
        "Genlik oranının 1’in altında kalması",
        "Frekansın sıfırdan büyük olması"
      ],
      "answer": 2,
      "explanation": "Yalıtımı kameranın ve zeminin en büyük sapmalarını karşılaştırarak değerlendiriyoruz. Tepelerin farklı anlara düşmesi tek başına genlikleri vermez."
    },
    {
      "question": "20 dişli bir çark dakikada 120 tur atıyor. Kayıpsız bir kavramada sürdüğü 60 dişli çarkın hızı ve torku ne olur?",
      "options": [
        "40 dev/dk ve aynı tork",
        "360 dev/dk ve üç kat tork",
        "40 dev/dk ve üç kat tork",
        "120 dev/dk ve üçte bir tork"
      ],
      "answer": 2,
      "explanation": "Küçük çarkın üç turunda büyük çark bir tur atar. Kayıp yoksa güç korunur. Dönme hızı üçte bire inerken tork üç katına çıkar."
    }
  ],
  "next": [
    {
      "href": "mukavemet.html",
      "title": "Mukavemet: Gerilme, Sehim ve Burkulma",
      "why": "Bu sayfanın eski kiriş hesabı artık orada: Kiriş sekmesinde gerilmeyi ve sehimi sayısal çözümle formül yan yana oku, Kesiti 90° çevir düğmesiyle yan yatan kesitin neden zayıfladığını gör; Kolon sekmesinde Euler burkulmasını dene."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      "why": "İdeal gazı PV diyagramında adım adım yönet; hazır Carnot, Otto ve Stirling çevrimlerinde işi, ısıyı ve verimi tablodan oku."
    },
    {
      "href": "yay-kutle.html",
      "title": "Yay-Kütle Sistemi: Salınım, Sönüm ve Rezonans",
      "why": "Titreşim sekmesinin öncesi: serbest salınımı ve sönümü ölç, Zorlanma ve rezonans sekmesinde kuvvetle sürülen sistemin genliğinin doğal frekans yakınında nasıl büyüdüğünü gör."
    },
    {
      "href": "otomotiv-muhendisligi.html",
      "title": "Otomotiv Mühendisliği: Motor, Aktarma ve Araç Dinamiği",
      "why": "Otto çevriminin piston ve krank-biyel tarafını izle; Aktarma ve çekiş sekmesinde dişli oranının tekerlekteki çekişe nasıl yansıdığını gör."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 2, 4.5 The Carnot Cycle",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/4-5-the-carnot-cycle",
      "note": "Carnot çevriminin dört adımı ve verim tavanı e = 1 − T_c/T_h; açık ders kitabı (İngilizce)."
    },
    {
      "title": "Wikipedia · Brayton cycle",
      "url": "https://en.wikipedia.org/wiki/Brayton_cycle",
      "note": "İdeal verim 1 − (P₁/P₂)^((γ−1)/γ), ısı geri kazanımının yalnız düşük basınç oranında mümkün oluşu; Barber (1791) ve Brayton (1872) tarihçesi."
    },
    {
      "title": "Wikipedia · Fin (extended surface)",
      "url": "https://en.wikipedia.org/wiki/Fin_(extended_surface)",
      "note": "Kanat denklemi, yalıtılmış ve taşınımlı uç için ısı formülleri, kanat verimi ve etkinliği tanımları."
    },
    {
      "title": "Wikipedia · Lumped-element model",
      "url": "https://en.wikipedia.org/wiki/Lumped-element_model",
      "note": "Toplu kütle (ısıl) modeli, Bi < 0,1 ölçütü ve zaman sabiti."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Kameranın altına yay koyduk. Görüntü neden daha çok sallandı?",
    "intro": "Ray üzerinde kayan kameranın altındaki küçük tekerlekler eşit aralıklı ek yerlerinden geçiyor. Her geçiş kızağı biraz yukarı itiyor. Yavaş çekimde merceğin kızaktan daha fazla yol aldığını fark ettin. Kamerayı aynı rayda daha hızlı götürürsen ne olur?",
    "lens": "Her izin kendi kesikli çizgisine uzaklığını izle. Kızağın en büyük sapması iki denemede de aynı. Makinenin sapması ne zaman küçülüyor?",
    "practice": "Aynı rayda iki çekim yap",
    "takeaway": "Yayın etkisini görmek için kameranın ve zeminin genliklerini aynı ölçekte karşılaştır. Sonra zeminin frekansını kameranın doğal frekansına böl. Sönümü artırmanın işe yarayıp yaramayacağı bu ikinci orana bağlı."
  },
  "moments": {
    "Doğal frekansın 0,45 katı": {
      "at": 800,
      "question": "İki izin de bir tepesini ve bir çukurunu gördün. Hangi iz kendi orta çizgisinden daha çok uzaklaşıyor?",
      "description": "Makinenin yeşil izi kesikli çizgisinden mavi izin yaklaşık 1,24 katı kadar uzaklaşıyor. Bu hızda yaylı düzenek hareketi büyüttü."
    },
    "Doğal frekansın 3 katı": {
      "at": 800,
      "question": "İki izi ilk iki tam salınım boyunca izle. Makine daha az sayıda mı sallandı, yoksa her salınımda daha kısa bir yol mu aldı?",
      "description": "Aynı sürede iki iz de iki tam salınım yaptı. Makinenin genliği kızağınkinin yaklaşık %18’i. Üst ve alt izler tepeye farklı anlarda varıyor."
    }
  }
};
