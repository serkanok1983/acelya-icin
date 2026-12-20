window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["molekul-sekli"] = {
  "predict": "Suda iki bağın okları eşit uzunlukta. Uç uca eklendiklerinde yatay ve düşey bileşenlerden hangileri birbirini götürür?",
  "transfer": {
    "prompt": "Üç eşit bağ oku bir düzlemde merkezden dışarı uzanıyor. Her iki komşu ok arasında 120° var. Zıt yönlü bir çift bulamasan da toplam sıfır olabilir mi?",
    "answer": "Evet. İlk oku çiz. Diğer ikisini yönlerini koruyarak sırayla ucuna ekle. Üç ok bir eşkenar üçgeni kapatır. İki ok için gereken karşıtlık koşulunu üç oka aynen uygulayamayız."
  },
  "slug": "molekul-sekli",
  "title": "Molekül Şekli: Elektron Çiftlerinin Yer Kavgası",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Karbondioksitle suyun bağ açılarını karşılaştır. İki okun yönünü ve uzunluğunu ayrı ayrı değiştirip molekülün kutupluluğunda şeklin payını gör.",
  "moments": {
    "Karbondioksit": {
      "at": 600,
      "question": "Yay yarım turu tamamladı. İki çift bağı sayarken neden dört yerine iki doğrultu buluyorsun? Bu yönler okların toplamı hakkında ne söylüyor?",
      "description": "Sarı yay karbonun çevresinde 180° tarıyor. İki çift bağ iki ayrı oksijene uzanıyor. İki eşit ok zıt yönlere bakıyor."
    },
    "Su": {
      "at": 600,
      "question": "İki hidrojenin arasındaki yay nerede durdu? Oksijenin yanındaki nokta çiftleri neyi simgeliyor? Bunları bağ sayısına katarsan nasıl bir hata yaparsın?",
      "description": "H–O–H açısı 104,5°. İki bağ yukarı uzanıyor. Alttaki iki nokta çifti ortaklanmamış elektronları simgeliyor. İki okun da aşağı yönlü bir bileşeni var."
    }
  },
  "hook": "İki kutuplu bağ bir araya gelince molekül de mutlaka kutuplu olur mu? Karbondioksitte karbon iki oksijene, suda oksijen iki hidrojene bağlı. Her iki molekülde de oksijen bağ elektronlarını kendine daha güçlü çekiyor. Öyleyse neden suyun bir tarafı daha negatifken karbondioksitte iki uç birbirini dengeliyor?",
  "bigIdea": "Bir bağın elektronları hangi uca daha çok çektiğini bir okla göster. İki okun katkısını toplarken hem uzunluklarını hem doğrultularını koru. Eşit büyüklükteki iki katkı ancak <strong>zıt yönlere</strong> bakıyorsa birbirini tamamen götürür.",
  "story": [
    "1874 sonbaharında Utrecht'te, doktorasını henüz almamış 22 yaşındaki Jacobus van 't Hoff küçük bir broşür yayımladı. Önerisi cüretkârdı: karbonun dört bağı kâğıttaki gibi bir artı işareti çizmez, düzgün bir <strong>dörtyüzlünün</strong> (tetrahedronun) köşelerine yönelir. Aynı yıl Paris'te Joseph Achille Le Bel, daha soyut bir biçimde de olsa, aynı sonuca bağımsız olarak vardı. İkisinin de elinde güçlü ipuçları vardı. 1848'de Louis Pasteur, üzüm asidinin (rasemik tartarik asit) sodyum amonyum tuzunun kristallerini mikroskop altında cımbızla ayırmış, birbirinin ayna görüntüsü olan iki biçim bulmuştu; çözeltileri polarize ışığı zıt yönlere çeviriyordu. Düz bir karbon bunu açıklayamazdı. Üstelik karbon düz olsaydı CH₂Cl₂ iki ayrı biçimde bulunmalıydı: klorlar yan yana ya da karşı karşıya. Oysa hep tek bir biçim bulunuyordu. Dörtyüzlüde ise hangi iki köşeyi seçersen seç, birbirlerine aynı uzaklıktadırlar.",
    "Fikir herkesi ikna etmedi. Felemenkçe broşür 1875'te Fransızca bir kitaba (<em>La Chimie dans l'Espace</em>) dönüştü; kitap 1877'de Almancaya çevrilince dönemin ünlü kimyacısı Hermann Kolbe sert bir yazıyla karşı çıktı. Genç adamın Utrecht'teki veteriner okulunda ders vermesiyle de alay ederek onu deneyden kopuk hayaller kurmakla iğneledi. Zaman van 't Hoff'u haklı çıkardı: 1901'de verilen ilk Nobel Kimya Ödülü ona gitti (gerçi ödül dörtyüzlü karbon için değil, kimyasal dinamiğin yasaları ve çözeltilerdeki ozmotik basınç üzerine buluşları içindi). 1916'da Amerikalı kimyacı Gilbert N. Lewis, 'Atom ve Molekül' adlı makalesinde bağın ne olduğunu söyledi: iki atomun <strong>ortaklaştığı bir elektron çifti</strong>. Ders kitaplarındaki noktalı <strong>Lewis yapıları</strong> buradan gelir. Ama Lewis yapısı kimin kime bağlı olduğunu ve kaç çiftin ortada kaldığını söyler; açıları söylemez.",
    "Açılara giden adım 1939–1940'ta atıldı. Önce 1939'da Japonya'da Ryutaro Tsuchida, ondan bağımsız olarak da 1940'ta Oxford'dan Nevil Sidgwick ile Herbert Powell, Kraliyet Derneği'nin Bakerian Konferansı'nda aynı fikri ortaya koydu: merkez atomun çevresindeki elektron çiftlerini, bağ yapsın yapmasın, say; şekli bu sayı belirler. 1957'de University College London'dan Ronald Gillespie ve Ronald Nyholm fikri kurallara bağladı: ortaklanmamış çiftler bağ çiftlerinden daha çok yer kaplar, çift ve üçlü bağlar tek bölge sayılır. Böylece model birkaç olası şekil arasında seçim yapabilir hâle geldi. Bugün <strong>VSEPR</strong> (Değerlik Kabuğu Elektron Çifti İtmesi) diye bilinen yöntem budur; Gillespie onu sonraki on yıllarda Kanada'daki McMaster Üniversitesi'nde geliştirip öğretmeyi sürdürdü.",
    "Bir modelin başarısını değerlendirmek için iki ayrı soru sorabilirsin. Birincisi, suyun doğrusal mı yoksa açılı mı olacağını kestirebiliyor muyuz? İkincisi, açının tam kaç derece olduğunu hesaplayabiliyor muyuz? Elektron bölgelerini saymak birinci soruya yanıt veriyor. Animasyondaki 104,5° değeriyse su molekülünün yaklaşık deneysel açısı. Yalnızca dört bölge sayarak bu sayıya ulaşamayız."
  ],
  "core": [
    {
      "heading": "Merkezden kaç yön çıkıyor?",
      "body": "Karbondioksitte karbonla her oksijen arasında bir çift bağ vardır. İki elektron çifti aynı komşuya uzandığı için açıyı ölçerken tek bir doğrultu sayarsın. Karbonun çevresindeki iki bağ bölgesi birbirinin karşısında yer alır. O–C–O açısı 180° olur.",
      "more": "Kaç komşu, kaç elektron bölgesi?",
      "further": [
        "<strong>Kaç komşu, kaç elektron bölgesi?</strong> Bir çift bağda iki elektron çifti aynı komşuya uzanır. Bu yüzden CO₂’de karbon çevresinde yalnızca iki bağ doğrultusu var. Bu iki bölge, birbirine karşıt yönlere yerleştiğinde aralarındaki açı 180° olur. H₂O’da oksijenin iki bağının yanında iki <strong>ortaklanmamış elektron çifti</strong> de var. Dört bölge uzayda yaklaşık bir dörtyüzlünün köşelerine yönelir. Yalnız atomları birleştirirsen görünür şekil açısal olur. Animasyondaki nokta çiftleri birer sayma işareti. Elektronların uzaydaki gerçek konumlarını göstermiyor.",
        "Sterik sayı = X + E",
        "X: merkeze bağlı atom sayısı (çift ve üçlü bağ da tek sayılır). E: merkezdeki ortaklanmamış çift sayısı.",
        "<strong>Küre üzerinde itişen noktalar</strong> Sayfanın ilk sekmesi VSEPR'in özünü bir hesaba çevirir: n nokta birim kürede durur ve her çift 1/dᵖ ile itişir. Noktalar küreye teğet kuvvet yönünde kaydırılır (<strong>izdüşümlü gradyan inişi</strong>) ve enerji en düşüğe iner. Dörtyüzlü açısı buradan kâğıt kalemle de çıkar: eş n birim vektörün toplamı simetriden sıfırdır; toplamı kendisiyle çarpınca n + n(n − 1)cos θ = 0 bulunur. n = 2, 3, 4 için 180°, 120° ve arccos(−1/3) = 109,47°. n = 5'te bu formül cos θ = −1/4 ister; ama üç boyutta eş açılı beş vektör yoktur. Bu yüzden üçgen çift piramit 90°, 120° ve 180°'lik gruplara ayrılır. Sayfanın aralığında p'yi 1'den 12'ye çıkarmak bu beş geometriyi değiştirmez, yalnız enerjiyi değiştirir. Sınırsız da değildir: beş noktada p ≈ 15,05'in üstünde kare piramit üçgen çift piramitten daha düşük enerjili olur (kendi hesabınla sınayabileceğin, kaydırıcının dışında kalan bir eşik).",
        "E = Σ<sub>i&lt;j</sub> 1/|u<sub>i</sub> − u<sub>j</sub>|<sup>p</sup> · cos θ = −1/(n − 1)",
        "p = 1 Thomson problemidir (elektrostatik itme). İkinci eşitlik yalnız bütün açıların eşit olabildiği n = 2, 3, 4 için geçerlidir."
      ]
    },
    {
      "heading": "Suyun büküldüğü yer",
      "body": "Suyun merkezindeki oksijen iki hidrojenle bağ kurar. Ayrıca iki ortaklanmamış elektron çifti taşır. Dört elektron bölgesinin hepsi yerleşimi etkiler. Molekülün şeklini tarif ederken ise yalnızca atomların konumlarına bakarsın. H–O–H açısı yaklaşık 104,5° olur.",
      "more": "Lewis yapısı: biçimsel yükü en aza indir",
      "further": [
        "<strong>Lewis yapısı: biçimsel yükü en aza indir</strong> Şekle geçmeden önce merkezde kaç bağ ve kaç çift olduğunu bilmek gerekir. Üçüncü sekmenin sayımı OpenStax'teki yönteme dayanır: değerlik elektronlarını topla, iskeleti tek bağlarla kur, uçların oktetini tamamla, kalanı merkeze koy. Sonra uçlardaki çiftleri bağa çevirmenin bütün seçeneklerini dene ve <strong>biçimsel yüklerin</strong> mutlak toplamı en küçük olanı seç. Aynı puanı alan yapılar <strong>rezonans yapılarıdır</strong>: CO₃²⁻ için üç tane çıkar, gerçek iyonda üç C–O bağı eştir. Periyot 3 ve sonrasındaki merkez atomda 8'den fazla elektron yazmak bir <em>seçimdir</em>, kutuyla açılıp kapanır. SO₂ kutu işaretliyken iki çift bağlı ve S'de 10 elektronlu çıkar; kutu kaldırılınca O=S–O, S'de +1 ve iki rezonans yapısı. Şekil (AX₂E, açısal) iki yazımda da aynıdır.",
        "BY = değerlik e⁻ − ortaklanmamış e⁻ − bağ sayısı · Σ BY = yük",
        "Bağ sayısında çift bağ 2, üçlü bağ 3 sayılır. Eşit puanda eksi yük daha elektronegatif atoma verilir."
      ]
    },
    {
      "heading": "Oklar neyi gösterir?",
      "body": "Buradaki bağ okları, elektronları daha güçlü çeken atoma yönelir. Suda iki ok da hidrojenden oksijene doğrudur. Birinin sağa olan katkısını ötekinin sola olan katkısı dengeler. İkisinin de oksijene doğru olan düşey katkıları ise toplanır.",
      "more": "İkinci örneği ve ayrıntıları incele",
      "further": [
        "<strong>Ortaklanmamış çift: iç kürede bir ayar düğmesi</strong> OpenStax'in kuralı bir sıralamadır: çift–çift itmesi çift–bağdan, o da bağ–bağdan büyüktür. Sayfa bunu çifti yarıçapı ρ &lt; 1 olan iç bir küreye koyarak modeller: komşularına daha yakın olan çift onları daha sert iter. ρ bir ölçüm değil, bir <strong>öğretim parametresidir</strong>: 0,80 değeri NH₃ açısına bakılarak seçildi; o yüzden NH₃'te 106,69° ile deneyin 106,67°'sine uyması bir kanıt sayılmaz. Aynı ayar H₂O'yu 104,57° verir (deney 104,48°), bu bir öngörüdür. Ama SO₂'de 114,46° (deney 119,5°) ve SF₄'ün ekvatoral açısında 122,73° (deney 101,55°) çıkar: model bu açıyı yanlış yöne, 120°'nin üstüne açar. Çiftin nereye oturduğunu ise doğru seçer: SF₄'te ekvatoral çift eksenelden düşük enerjilidir, XeF₄'te iki çift karşı karşıya geçer. Uç değerlerde bu da bozulur: p = 1, ρ = 0,70'te ClF₃ düzlem üçgene kayar.",
        "İtme gücü: E–E &gt; E–X &gt; X–X",
        "E ortaklanmamış çift, X bağ çifti. Üçgen çift piramitte ekvatoral köşenin 90°'lik iki komşusu, eksenel köşenin üç komşusu vardır.",
        "<strong>Bağ oklarını birleştir</strong> Çekim yönünü göstermek için oku, bağı oluşturan iki atomdan elektronları daha güçlü çekene doğru çizdik. CO₂’de her iki ok da karbondan oksijene bakar. Eşit ve zıt oldukları için toplamları sıfır. H₂O’da oklar hidrojenlerden oksijene yönelir. Yatay katkılar birbirini götürürken düşey katkılar toplanır. Bu çizimle kutupluluğu tartışabilirsin. Gerçek dipol momentini hesaplamak için yükün bütün molekülde nasıl dağıldığını da bilmek gerekir.",
        "<span class=vec>μ</span> ∝ Σ Δχ<sub>i</sub> <span class=vec>u</span><sub>i</sub> · AX₂: |Σ| = 2|Δχ| cos(θ/2)",
        "Pauling birimi debye değildir; model yalnız sıfır/sıfır değil ayrımında güvenilirdir. Fizikteki dipol vektörü eksiden artıya yönelir, kimyadaki oklara zıttır.",
        "<strong>Üç okla bir piramidin yüksekliğini okumak</strong>",
        "Amonyakta üç N–H bağı arasındaki açılar aynı ve yaklaşık 106,7°. Üç eş ok bir eksen çevresinde 120° aralıklarla diziliyor. Her birinin göreli büyüklüğünü 3,04 − 2,20 = 0,84 al. Toplam hangi doğrultuda kalır? Uzunluğu ne olur? Suyun değeriyle karşılaştır.",
        "Her bağın eksenle yaptığı açı β olsun. Birim uzunluktaki yönün eksen boyunca katkısı cos β, eksene dik katkısı sin β. İki yönün iç çarpımı cos θ = cos²β + sin²β cos 120° = (3 cos²β − 1)/2. Buradan cos²β = (1 + 2 cos θ)/3.",
        "Sayılar: cos 106,7° = −0,2874, cos²β = (1 − 0,5747)/3 = 0,1418, cos β = 0,3765, β ≈ 67,9°. θ = 109,47°'de cos β tam 1/3, θ = 120°'de sıfırdır: molekül düzleşir.",
        "Üç yatay bileşeni uç uca koyarsan eşkenar bir üçgen kapanır. Eksen boyunca üç katkı da aynı yöne bakar. Toplamın büyüklüğü 3 × 0,84 × cos β ≈ 0,949 olur. Ara adımda yuvarlamazsan paneldeki 0,9488’e ulaşırsın.",
        "Karşılaştırma: H₂O için 2 × 1,24 × cos(52,25°) = 1,5183. Model oranı 0,9488 / 1,5183 = 0,625; deney oranı 1,476 D / 1,857 D = 0,795. Sıra doğru (su daha kutuplu), oran değil. Ortaklanmamış çiftlerin kendi katkısı ve bağ uzunlukları modelde yoktur; Pauling birimi debyeye çevrilemez.",
        "Bonus ölçek: N–H bağı yaklaşık 1,01 Å alınırsa azot, üç hidrojenin düzleminin 1,01 Å × 0,3765 ≈ 0,38 Å üstündedir. Kaydırıcıyı 120°'ye çekersen bu yükseklik ve net ok birlikte sıfıra iner: sayfa 0,0000 yazar.",
        "Amonyakta üç okun eksene dik bileşenleri birlikte sıfır verir. Eksen boyunca kalan katkı yaklaşık 0,95, suyunki 1,52. Göreli değerler aynı birimde karşılaştırılabilir. Bunları doğrudan debye cinsinden ölçülmüş dipol momentleri gibi okuyamazsın."
      ]
    }
  ],
  "lab": {
    "intro": "İki bağdan daha kalabalık düzenlere geç. Elektron bölgelerinin sayısını değiştir, sonra ortaklanmamış çiftlerin etkisini ve iki oklu modelin sınırını incele.",
    "experiments": [
      {
        "title": "Açıları say",
        "predict": "Dört bölgeden beş bölgeye geçtiğinde bütün yön çiftleri arasında yine tek bir açı bulabilir misin?",
        "do": "1 · Elektron bölgeleri itişir bölümünde önce varsayılanı (4 bölge, p = 1) oku. Sonra Elektron bölgesi sayısı'nı 5 yap. İtme üssü p'yi 12'ye çıkar. En son 6 bölgeyi dene.",
        "observe": "4 bölgede tablo 109,4712° (6) yazar, ideal de aynı; enerji 3,674235 / 3,674235 ve 8 / 8 başlangıç aynı dengeye iner. 5 bölgede tek açı yoktur: 90,0000° (6), 120,0000° (3), 180,0000° (1); enerji 6,474691. p = 12'de açılar kıpırdamaz, enerji 0,098109 olur. 6 bölgede 90,0000° (12) ve 180,0000° (3).",
        "explain": "Eş n vektörün toplamı sıfırsa cos θ = −1/(n − 1) olmalıdır. n = 4'te bu −1/3, yani 109,47°. n = 5'te −1/4 ister, ama 3B'de eş açılı beş yön yoktur; ölçülen gruplar eksenel ve ekvatoral köşelerin ayrışmasıdır. p'nin 1–12 aralığında geometriyi değiştirmemesi, şeklin büyük ölçüde itmenin ayrıntısından değil 'olabildiğince uzak dur' fikrinden geldiğini gösterir. Yine de bu bir sınırsız kural değildir: beş bölgede p ≈ 15'in üstünde kare piramit kazanır.",
        "id": "deney-bes-bolge-esit-paylasamaz"
      },
      {
        "title": "Ortaklanmamış çiftleri izle",
        "predict": "Modelde ortaklanmamış çiftlere bağ bölgeleriyle aynı uzaklığı verirsen amonyak ve suyun bağ açıları birbirine yaklaşır mı?",
        "do": "2 · Ortaklanmamış çiftler bölümünde NH₃ düğmesine, sonra H₂O düğmesine bas; X–A–X satırını ve Deney sütununu oku. H₂O seçiliyken ρ'yu 1,00'e, sonra 0,60'a çek. Sıfırla'ya basıp SO₂ ve SF₄ düğmelerini dene.",
        "observe": "NH₃ 106,69° (deney 106,67°, +0,02°), H₂O 104,57° (deney 104,48°, +0,10°). ρ = 1,00'de ikisi de 109,47°'ye döner; 0,60'ta H₂O 101,86°'ye iner, grafik tekdüzedir. SO₂ 114,46° (deney 119,5°). SF₄ 87,78°, 122,73° ve 170,73° verir; deney 87,81°, 101,55° ve 173,07°: ortadaki fark +21,18°.",
        "explain": "Merkeze yakın çift komşularını daha sert iter; iki çift tek çiftten çok sıkıştırır. Ama ρ = 0,80 NH₃'e bakılarak seçildi, yani NH₃'teki uyum ayarın kendisidir; H₂O gerçek bir öngörüdür. SO₂'deki çoklu bağlar ve SF₄'ün eksenel/ekvatoral bağ farkı modelde yoktur: açı yanlış yöne açılır.",
        "id": "deney-cift-sikistirir-ama-bir-ayardir"
      },
      {
        "title": "Çift bağın yerini değiştir",
        "predict": "Karbonat iyonunda bir rezonans çiziminden ötekine geçince merkezdeki bağ doğrultularının sayısı değişir mi?",
        "do": "3 · Lewis yapısından şekle bölümünde Formül menüsünden CO₃²⁻'yi seç; Sonraki rezonans yapısı düğmesine iki kez bas. Sonra SO₂'yi seç, kutuyu kaldırıp işaretle. En son SF₆'yı seçip kutuyu kaldır.",
        "observe": "CO₃²⁻: 24 e⁻ (C 4 + 3 × O 6 + 2), 1 çift ve 2 tek bağ, iki O'da −1, toplam −2; düğme (1/3), (2/3), (3/3) diye üç yapıyı gezer, şekil AX₃ düzlem üçgen. SO₂ kutu işaretliyken 2 çift bağ ve S'de 10 elektron; kutu kalkınca 1 çift, 1 tek bağ, S'de +1, 2 rezonans. İkisinde de AX₂E. SF₆ kutusuz yazılamaz: 12 elektron gerekir.",
        "explain": "Üç eş puanlı yapı, tek bir yapının yazamadığı gerçeği anlatır: üç bağ eştir. SO₂'nin iki yazımı biçimsel yükte ayrılır ama merkezde iki bağlı atom ve bir çift kalır; VSEPR için yalnız bu sayılar önemlidir. Genişlemiş oktet bir sayım tercihidir, molekülün ölçülen bir özelliği değil.",
        "id": "deney-formulden-sekle-rezonans-ve-oktet-secimi"
      },
      {
        "title": "Modelin sınırını ara",
        "predict": "Suyu doğrusal, karbondioksiti açılı çizince toplam oklar ne olur ve aynı düşünce ozonun ölçülen kutupluluğunu açıklayabilir mi?",
        "do": "Kutupluluk bölümünde H₂O’yu seçip açıyı 104,5°’den 180°’ye getir. Ardından CO₂’yi seçip açıyı 180°’den 150°’ye indir. O₃ satırında modelle deneyin uyumuna bak.",
        "observe": "Suyun göreli değeri 1,5183’ten sıfıra iner. Karbondioksitte 150° için 0,4607 elde edersin. Ozon için model sıfır verirken deneyde 0,530 D görülür.",
        "explain": "İlk iki değişiklik düşünce deneyidir. Aynı atomlar arasındaki bağları koruyup yalnızca geometriyi değiştirdik. Ozonda üç atomun da elektronegatifliği aynı. Bu basit model merkezdeki oksijenle uçlardaki oksijenlerin farklı yük dağılımlarını hesaba katmıyor.",
        "id": "deney-oklar-birbirini-goturur-mu"
      }
    ]
  },
  "wow": [
    {
      "title": "Ayna görüntüsü, başka bir koku",
      "body": "Karvon molekülünün iki biçimi vardır: atomları ve bağları tıpatıp aynıdır, yalnızca biri öbürünün ayna görüntüsüdür. Biri yeşil naneye (<em>Mentha spicata</em>), öbürü Karaman kimyonu tohumuna kokusunu verir. Burnundaki koku almaçları da kiral proteinlerdir; sağ elin sol eldiveni ayırt etmesi gibi bu iki biçimi ayırt ederler. Bu ancak karbonun dört bağı bir dörtyüzlü kurduğu için mümkündür: dört farklı grup taşıyan düz bir karbonun ayna görüntüsü kendisiyle çakışırdı. van 't Hoff'un 1874'te savunduğu şekli bugün bir yeşil nane yaprağıyla bir tutam Karaman kimyonunu art arda koklayarak duyabilirsin."
    },
    {
      "title": "Ters dönen şemsiye",
      "body": "Amonyak piramidi yerinde durmaz: azot, kuantum tünellemesiyle üç hidrojenin düzleminden geçip öbür tarafa geçebilir ve molekül rüzgârda ters dönen bir şemsiye gibi ters yüz olur. Bu ters dönüşe karşılık gelen frekans yaklaşık 24 GHz'dir, yani dalga boyu 1,25 cm civarında bir mikrodalga. 1934'te Cleeton ve Williams, bir molekülün mikrodalga soğurmasını ilk kez bu ters dönüş üzerinden ölçtü. 1953–1954'te Columbia Üniversitesi'nde Charles Townes, James Gordon ve Herbert Zeiger amonyak molekülleriyle ilk <strong>maseri</strong>, yani lazerin mikrodalga atasını kurup çalıştırdı. Düz bir molekülün ters dönecek bir tepesi olmazdı: bu frekans piramit şeklin doğrudan imzasıdır."
    },
    {
      "title": "Kar tanesinin altı kolu",
      "body": "Sudaki oksijenin çevresindeki dört bölge dörtyüzlü bir iskelet kurar: iki köşede kendi hidrojenleri, iki köşede komşu moleküllerin hidrojenlerini çeken ortaklanmamış çiftler. Su donunca her molekül dört komşusuna bu açılarla tutunur ve ortaya boşluklu, altıgen halkalardan oluşan bir kafes çıkar. Bu yüzden buz aynı kütledeki sudan yaklaşık %9 daha fazla yer kaplar (yoğunluğu yaklaşık 0,92 g/cm³) ve suyun üstünde yüzer; göller yukarıdan donar. Kar tanelerinin altı kollu simetrisi de bu altıgen kafesin büyüyüp gözle görülür hâle gelmiş yansımasıdır."
    }
  ],
  "reasoning": [
    {
      "title": "Kâğıda sığmayan dört yön",
      "example": "Bir öğrenci suyun iki bağıyla iki ortaklanmamış çiftini düzlemde bir artı işaretinin uçlarına yerleştirip H–O–H açısı için 90° buldu.",
      "prompt": "Dört noktayı eşit aralıklarla yerleştirirken hangi gizli kısıtı koydu? Kürenin üzerinde bu kısıtı kaldırınca bağ açısı için hangi iki farklı sayıyla karşılaşırsın?",
      "model": "Öğrenci bütün yönleri tek düzlemde tuttu. Uzayda dört eş yön bir dörtyüzlünün köşelerine bakabilir. İdeal açı yaklaşık 109,47°. Suyun bağ doğrultularıyla ortaklanmamış çiftleri eşdeğer olmadığından ölçülen H–O–H açısı yaklaşık 104,5°."
    }
  ],
  "worked": {
    "title": "Bir okun eksik kaldığı yer",
    "prompt": "Aynı doğru üzerinde ters yönlere bakan iki bağ oku düşün. Sola bakan okun boyu 1 birim, sağa bakanınki 0,5 birim. Toplam hangi yöne bakar?",
    "steps": [
      "Bir başlangıç noktası seç. İlk okla bir birim sola git.",
      "İkinci okun kuyruğunu ilk okun ucuna taşı. Sağa doğru yarım birim dön.",
      "Başladığın yerin hâlâ 1 − 0,5 = 0,5 birim solundasın."
    ],
    "result": "Toplam yarım birim sola bakar. Açı 180° olsa da kısa ok uzun okun yalnız yarısını dengeleyebildi."
  },
  "misconceptions": [
    {
      "myth": "Kâğıttaki Lewis yapısı molekülün gerçek şeklidir; metan düz bir artı işaretidir ve açıları 90°'dir.",
      "truth": "Lewis yapısı yalnızca kimin kime bağlı olduğunu ve elektron çiftlerini gösterir; sayfanın Lewis çizimi de 'açıları yansıtmaz' diye uyarır. Düzlemde dört bağ en fazla 90° aralıkla dizilebilir, üç boyutta ise 109,47°'ye açılır; birinci sekmede dört nokta sekiz rastgele başlangıcın hepsinden bu açıya iner. van 't Hoff'un argümanı da buydu: metan düz olsaydı CH₂Cl₂ iki ayrı biçimde bulunurdu; hep tek biçim bulunur."
    },
    {
      "myth": "Çift bağ iki, üçlü bağ üç ayrı elektron bölgesi sayılır.",
      "truth": "Çoklu bağın bütün elektronları aynı iki çekirdeğin arasındadır ve tek bir yönü gösterir; bu yüzden tek bölge sayılır. Üçüncü sekmede CO₂ iki çift bağla AX₂, HCN bir üçlü ve bir tek bağla yine AX₂ çıkar: ikisi de doğrusal, 180°. Dört bölge saysaydın bükük bir CO₂ beklerdin; ölçümler kusursuz bir doğru gösterir."
    },
    {
      "myth": "Polar bağları olan her molekül polardır.",
      "truth": "Kutupluluk, bağ dipollerinin vektör toplamıdır. CO₂'nin iki C=O bağı kutupludur ama zıt yönlere baktıkları için birbirini götürür; BF₃, CCl₄ ve SF₆'da da simetri okları sıfırlar. Sayfada suyun açısını 180°'ye açınca toplam 0,0000 olur; CO₂'yi 150°'ye bükünce 0,4607 belirir. Kutupluluğu bağlar değil, şekil belirler."
    },
    {
      "myth": "Bağ dipollerini toplayınca molekülün dipol momentini bulurum; model bir molekülü tutturduysa doğrudur.",
      "truth": "Toplama yalnız 'sıfır mı, değil mi?' sorusunda güvenilirdir. Model CH₃Cl ile CHCl₃'e aynı 0,9600'ı verir, deney 1,870 ve 1,040 D der; O₃'e sıfır der, deney 0,530 D. Açılarda da benzer: ρ NH₃'e göre ayarlandığı için NH₃'teki 0,02°'lik uyum bir kanıt değildir, aynı ayar SF₄'te 21°'den fazla ıskalar."
    }
  ],
  "glossary": [
    {
      "term": "VSEPR",
      "definition": "Değerlik Kabuğu Elektron Çifti İtmesi; merkez atomun çevresindeki elektron bölgelerinin birbirinden en uzak durduğu varsayımıyla molekül şeklini öngören niteliksel model."
    },
    {
      "term": "Lewis yapısı",
      "definition": "Bağları çizgi, ortaklanmamış elektronları nokta olarak gösteren iki boyutlu şema; bağlantıları verir, açıları vermez."
    },
    {
      "term": "Elektron bölgesi",
      "definition": "Merkez atomun çevresinde elektronların toplandığı bir yön: bir bağ (tekli, ikili ya da üçlü) ya da bir ortaklanmamış çift."
    },
    {
      "term": "Sterik sayı",
      "definition": "Merkez atomdaki elektron bölgelerinin toplamı (X + E); 2, 3, 4, 5 ve 6 değerleri doğrusal, düzlem üçgen, dörtyüzlü, üçgen çift piramit ve sekizyüzlü iskeleti verir."
    },
    {
      "term": "Ortaklanmamış elektron çifti",
      "definition": "Bağa katılmayan, yalnızca bir atoma ait elektron çifti; bağ çiftinden daha geniş yer kaplar, sayfada mor bir lob olarak çizilir."
    },
    {
      "term": "Biçimsel yük",
      "definition": "Bir atomun değerlik elektronu sayısından ortaklanmamış elektronlarının ve bağ sayısının çıkarılmasıyla bulunan muhasebe yükü; toplamı molekülün yüküne eşittir."
    },
    {
      "term": "Dipol momenti",
      "definition": "Bir molekülde artı ve eksi yük merkezlerinin ayrılığının ölçüsü; birimi debye (D), basit modelde bağ dipollerinin vektör toplamıyla tahmin edilir."
    },
    {
      "term": "Kiral",
      "definition": "Ayna görüntüsüyle üst üste çakıştırılamayan; sağ ve sol el gibi iki biçimi olan molekül."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Genel Kimya'da VSEPR bir sayım yöntemidir; Anorganik Kimya ve Kuantum Kimyası derslerinde aynı şekiller orbitallerin diliyle yeniden anlatılır. En eski yol, 1931'de Linus Pauling'in önerdiği <strong>hibritleşmedir</strong>: karbonun bir s ve üç p orbitali karışarak dörtyüzlünün köşelerine bakan dört eş sp³ orbitali oluşturur. Hibritleşme bilinen bir şekli betimler ama şekli kendisi öngörmez. Asıl hesap <strong>molekül orbital kuramıyla</strong> yapılır: elektronlar bütün moleküle yayılan dalgalara yerleşir ve şekil, toplam enerjinin en düşük olduğu geometri olarak bulunur. Bu sayfanın birinci sekmesindeki gradyan inişi, hesaplamalı kimyadaki <strong>geometri optimizasyonunun</strong> oyuncak bir hâlidir: orada 1/dᵖ yerine kuantum mekaniğinden gelen enerji yüzeyi vardır. Bu hesaplar VSEPR'in açıklayamadığı yerleri de açıklar: H₂S sudan çok daha dar, yaklaşık 92°'lik bir açıya sahiptir ve geçiş metali bileşiklerinin çoğu basit sayımla öngörülemez. Periyot 3 atomlarında 8'den fazla elektron yazmanın fiziksel anlamı da bu hesaplarda tartışılır; sayfanın onu bir seçenek olarak sunması bu yüzdendir.",
      "Kutupluluk tarafında, dipol momenti μ = Σ q<sub>i</sub>r<sub>i</sub> yük dağılımının birinci momentidir ve Fizik II'deki elektrik dipolüyle aynı niceliktir; kuantum kimyası onu elektron yoğunluğundan hesaplar. Bağ dipolü toplamının O₃ ve klorometanlarda bozulması, yükün bağlara bölünemediğini gösterir. Moleküllerin simetrisi <strong>grup teorisi</strong> ve nokta gruplarıyla sınıflandırılır: C<sub>3v</sub> amonyak dipol taşıyabilir, T<sub>d</sub> metan taşıyamaz; aynı sınıflama hangi titreşimlerin kızılötesi ışığı soğurabileceğini söyler. Lisedeki 'kaç bölge var?' sorusu, lisansta 'enerji yüzeyinin en dip noktası nerede ve hangi simetriye sahip?' sorusuna dönüşür."
    ],
    "topics": [
      "Biçimsel yük ve rezonans",
      "Hibritleşme ve değerlik bağı kuramı",
      "Molekül orbital kuramı",
      "Simetri ve nokta grupları",
      "Dipol momenti ve mikrodalga spektroskopisi",
      "Geometri optimizasyonu ve hesaplamalı kimya",
      "Stereokimya ve kiralite"
    ]
  },
  "quiz": [
    {
      "question": "Her biri 1 birim uzunluğunda iki bağ oku birbirine dik. Toplam okun boyu kaç birimdir?",
      "options": [
        "0 birim",
        "√2 birim",
        "1 birim",
        "2 birim"
      ],
      "answer": 1,
      "explanation": "İki oku uç uca taşıdığında dik üçgenin eşit kenarları oluşur. Toplam okun uzunluğu √(1² + 1²) olur."
    },
    {
      "question": "Bağ dipolü modelinde CH₄'ün k hidrojeni klorla değiştiriliyor. Dörtyüzlü köşelerde net ok (χ_Cl − χ_H)·√(k(4 − k)/3) ile büyür. Model hangi sırayı öngörür?",
      "options": [
        "CH₃Cl &lt; CH₂Cl₂ &lt; CHCl₃ &lt; CCl₄",
        "CH₃Cl = CHCl₃ &lt; CH₂Cl₂, CCl₄ sıfır",
        "CH₃Cl &gt; CH₂Cl₂ &gt; CHCl₃ &gt; CCl₄",
        "Hepsi aynı, çünkü hepsi dörtyüzlü"
      ],
      "answer": 1,
      "explanation": "Dört köşe vektörünün toplamı sıfır olduğu için k klorun toplamı, 4 − k hidrojenin toplamının eksisidir; k = 1 ve k = 3 aynı √1'i, k = 2 √(4/3)'ü verir: 0,9600, 1,1085, 0,9600, 0. Deney ise 1,870 &gt; 1,620 &gt; 1,040 &gt; 0 D der; model sırayı tutturamaz."
    },
    {
      "question": "Üçgen çift piramitte tek bir ortaklanmamış çift (SF₄) hangi köşeye oturur ve neden?",
      "options": [
        "Eksenel köşeye; orada 180°'lik bir komşusu olur",
        "Ekvatoral köşeye; orada 90°'lik yalnız iki komşusu vardır, eksenelde üç",
        "Fark etmez; iki yerleşimin enerjisi eşittir",
        "Merkez atomun üstüne, bütün bağlardan eşit uzağa"
      ],
      "answer": 1,
      "explanation": "En sert itme en yakın (90°) komşularla olur. Ekvatoral köşenin iki, eksenel köşenin üç 90°'lik komşusu vardır. Sayfa katı köşelerde ekvatoral yerleşimi 3,20868, eksenelini 3,23790 bulur; ρ = 1'de ise çift bağdan ayırt edilemez ve iki enerji eşitlenir."
    }
  ],
  "next": [
    {
      "href": "periyodik-tablo.html",
      "title": "Periyodik Tablo Laboratuvarı",
      "why": "Lewis sayımının girdileri oradadır: değerlik elektronlarını grup numarasından oku, tabloyu Elektronegatiflik (Pauling) değerine göre renklendirip bu sayfadaki Δχ değerleriyle karşılaştır."
    },
    {
      "href": "molekul.html",
      "title": "Moleküller ve Kimyasal Bağlar Laboratuvarı",
      "why": "Şekilden bağın kendisine geç: Morse kuyusunda bağ titreşimini incele, Dipol atölyesinde iki vektörün açısını ve büyüklüklerini değiştirerek toplamın ne zaman sıfırlandığını gör."
    },
    {
      "href": "atom-orbitalleri.html",
      "title": "Atom Orbitalleri: Hidrojen Benzeri Atomun Kesin Çözümü",
      "why": "Açısal şekiller sekmesinde üç p orbitalinin birbirine dik durduğunu gör; amonyaktaki açı neden 90° değil de 107°'ye yakın? Bu soru, köprüdeki hibritleşme fikrinin çıkış noktasıdır."
    },
    {
      "href": "organik-kimya-ve-izomeri.html",
      "title": "Organik Kimya ve İzomeri: Fonksiyonel Gruplar, İzomerler ve Kiralite",
      "why": "Şekilden yapıya: karbon iskeletleri, fonksiyonel gruplar, yapı izomerleri, kiralite ve konformasyon sayarak ve döndürerek incelenir."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 7.6 Molecular Structure and Polarity",
      "url": "https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",
      "note": "VSEPR, itme sıralaması, üçgen çift piramitte ekvatoral çiftler, molekül kutupluluğu ve dipol momenti; çözümlü örneklerle (İngilizce, açık ders kitabı)."
    },
    {
      "title": "PhET · Molecule Shapes (Molekül Şekilleri)",
      "url": "https://phet.colorado.edu/tr/simulations/molecule-shapes",
      "note": "Bağ ve ortaklanmamış çift ekleyip çıkararak 3B şekli kendin kur; gerçek moleküllerin açılarını modelle karşılaştır."
    },
    {
      "title": "Wikipedia · VSEPR theory",
      "url": "https://en.wikipedia.org/wiki/VSEPR_theory",
      "note": "Tsuchida (1939), Sidgwick–Powell (1940) ve Gillespie–Nyholm (1957) tarihçesi, AXE tablosu ve modelin istisnaları."
    },
    {
      "title": "Wikipedia · Jacobus Henricus van 't Hoff",
      "url": "https://en.wikipedia.org/wiki/Jacobus_Henricus_van_%27t_Hoff",
      "note": "1874 sonbaharındaki Felemenkçe broşür, 1875'teki La chimie dans l'espace, Kolbe'nin eleştirisi ve 1901 Nobel Kimya Ödülü."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki kutuplu bağ bir araya gelince molekül de mutlaka kutuplu olur mu?",
    "intro": "Karbondioksitte karbon iki oksijene, suda oksijen iki hidrojene bağlı. Her iki molekülde de oksijen bağ elektronlarını kendine daha güçlü çekiyor. Öyleyse neden suyun bir tarafı daha negatifken karbondioksitte iki uç birbirini dengeliyor?",
    "lens": "Önce sarı yayın hangi atomun çevresinde çizildiğine bak. Sağdaki mavi oku yönünü değiştirmeden taşı. Ucu ilk okun başladığı beyaz noktaya geri geliyor mu?",
    "practice": "İki bağın oklarını topla",
    "takeaway": "Molekülün şeklini anlamak için merkezdeki elektron bölgelerini say. Ardından okların yönünü elektronların hangi atoma çekildiğine göre belirle. Aynı sayıda bağ taşıyan iki molekülde bile farklı bir toplam bulabilirsin."
  }
};
