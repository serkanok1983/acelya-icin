window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["denklem-denklestirme"] = {
  "slug": "denklem-denklestirme",
  "title": "Denklem Denkleştirme: Atom Sayımından Sıfır Uzayına",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Oksijen çiftini iki su molekülünde yeniden bul. Katsayıları değiştirerek atomları ve elektrik yükünü iki tarafta eşitle.",
  "hook": "Üç molekülden iki molekül oluştu. Bir şey kayboldu mu? İki hidrojen molekülüyle bir oksijen molekülünü çizdin. Son karede iki su molekülü var. Çizimin doğru olduğunu göstermek için her iki karede neyi sayarsın?",
  "predict": "Seçtiğin başlangıçta bir O₂ var. Kaç su molekülü oluşabilir ve sonda kaç H₂ molekülü bulursun?",
  "transfer": {
    "prompt": "Bir çizimde üç H₂O₂ molekülü tamamen su ve oksijen moleküllerine ayrılıyor. Çizimi yapan kişi son kareye üç su koydu. Bütün atomları koruyarak yalnız tam O₂ molekülleri ekleyebilir mi? En küçük uygun çizimi tarif et.",
    "answer": "Üç H₂O₂ içinde altı H ile altı O var. Üç su bütün H’leri ve üç O’yu kullanır. Kalan üç O’yu ikili gruplara ayıramam. İki H₂O₂ ile başlarsam iki su ve bir O₂ çizebilirim. Her iki tarafta dört H ve dört O olur."
  },
  "bigIdea": "Kimyasal tepkimede atomlar yeni gruplar kurar. Her elementin atom sayısı korunurken molekül sayısı değişebilir. <strong>Denkleştirme</strong>, formüllerin önüne iki tarafta da aynı atom sayılarını ve aynı toplam yükü veren katsayıları yazmaktır.",
  "story": [
    "Isıtılan kalayın kütlesi arttı. Teraziye yalnız metali koyduysan bu artışın nereden geldiğini nerede ararsın? Lavoisier 1774’te kabı açmadan tartarak metalin yanında gazı da hesaba kattı. Metalin kazandığı kütlenin kaynağı kapta zaten vardı. Bugün aynı olayı yazarken oksijen atomlarını denklemin soluna eklemek gerekir.",
    "Bu sayımı kâğıtta yapabilmek için önce formül üzerinde anlaşmak gerekiyordu. Dalton su için HO yazmıştı. Berzelius elementleri harflerle gösteren bir yazım geliştirdi. Avogadro’nun gaz hacimleriyle molekül sayılarını ilişkilendiren önerisi ve Cannizzaro’nun 1858’de yayımladığı açıklama, atom kütlesi ile molekül kütlesini ayırt etmeye yardım etti.",
    "Bir atomu daha eklemek kimi zaman bambaşka bir madde verir. Aynı 12 g karbon, CO içinde yaklaşık 16 g oksijenle, CO₂ içinde 32 g oksijenle birleşir. Bu, katlı oranlar yasasına bir örnektir. İki gaz birlikte oluşuyorsa toplam karbonu bilmek her birinden ne kadar oluştuğunu söylemeye yetmez.",
    "Bu son soruyu Matris yöntemi bölümüne taşı. C + O₂ → CO + CO₂ için birden çok katsayı dizisi çalışıyor. Tabloda her element bir satır ve her madde bir sütun. Lawrence Thorne’un anlattığı yöntem, hangi sayıları seçmekte serbest olduğunu bu tablodan görmeni sağlıyor. İki ürün arasındaki oranı bulmak için ek bir ölçüm gerekecek."
  ],
  "core": [
    {
      "heading": "Küçük sayı nereye ait?",
      "body": "H₂O içindeki küçük 2 bir molekülde kaç H olduğunu söyler. Formülün önündeki <strong>katsayı</strong> bütün molekülü çoğaltır. 2 H₂O yazınca dört H ile iki O sayarsın. H₂O₂ yazarsan bu kez hidrojen peroksit elde edersin.",
      "more": "Parantezleri ve kristal suyunu say",
      "further": [
        "Ca(OH)₂’deki son 2, hem O hem H için geçerlidir. Bu yüzden 3 Ca(OH)₂ toplam üç Ca, altı O ve altı H içerir.",
        "CuSO₄·5H₂O formülünde sülfattan dört, sudan beş oksijen gelir. Bir formül biriminde dokuz O ve on H vardır. Dışarıdaki katsayı hepsini aynı oranda çarpar."
      ],
      "formula": "Atom sayısı = katsayı × formüldeki sayı",
      "formulaNote": "Yazılmayan katsayı 1’dir.",
      "advancedFormula": false
    },
    {
      "heading": "Kaptakilerle harcananları ayır",
      "body": "Üç H₂ ile bir O₂ varsa iki su oluşur ve bir H₂ artar. Önce kapta gördüğün her şeyi yaz. Her iki taraftan da aynı H₂’yi çıkarınca yalnız değişime katılanlar kalır.",
      "more": "Aynı denklemi farklı ölçeklerde oku",
      "further": [
        "2 H₂ + O₂ → 2 H₂O ve 4 H₂ + 2 O₂ → 4 H₂O aynı oranı verir. En küçük tam sayı dizisini ortak bölenle sadeleştirerek bulursun. Mol cinsinden H₂ + ½ O₂ → H₂O yazılabilir. Tek tek molekül çizerken yarım O₂ yerine bütün diziyi iki katına çıkar.",
        "Bir mol H₂ yaklaşık 2 g, bir mol O₂ yaklaşık 32 g gelir. İki mol H₂ ile bir mol O₂ yaklaşık 36 g su verir. Katsayıları molar kütlelerle çarpınca toplam kütlenin de korunduğunu görebilirsin.",
        "Miktarlar eşleşmiyorsa her girenin mol miktarını denklemdeki pozitif katsayısına böl. En küçük bölüm tepkime ilerlemesinin üst sınırını verir. Örneğin 3 mol H₂ ve 1 mol O₂ için 3 ÷ 2 = 1,5 ve 1 ÷ 1 = 1 mol bulursun. En çok 2 × 1 = 2 mol su oluşabilir. Bir mol H₂ artar."
      ],
      "formula": "3 H₂ + O₂ → 2 H₂O + H₂",
      "formulaNote": "Değişimi gösteren denklem 2 H₂ + O₂ → 2 H₂O olur.",
      "advancedFormula": false
    },
    {
      "heading": "Farkları tek tek sıfırla",
      "body": "Sağdaki atom sayısından soldakini çıkar. Sıfır bulduğun satır denktir. Bir katsayıyı değiştirince o maddedeki bütün elementleri yeniden denetle. İyonlar varsa aynı işlemi toplam elektrik yükü için de yap.",
      "more": "Elektronları yarı tepkimelerle izle",
      "further": [
        "Fe²⁺ → Fe³⁺ yazınca demir sayısı eşit ama sağda bir birim fazla pozitif yük var. Sağ tarafa bir elektron ekleyince +3 − 1 = +2 olur. Bu yükseltgenme yarı tepkimesidir.",
        "Asidik çözeltide permanganatın indirgenme yarı tepkimesinde dört oksijen için dört su, sekiz hidrojen için sekiz H⁺ yaz. Sol yükü sağdaki +2’ye indirmek için sola beş elektron ekle. Bir demir iyonu bir elektron verdiğinden demir satırını beşle çarp.",
        "Yükseltgenme basamaklarının ortalaması farklı atomları gizleyebilir. Propanda iki uçtaki karbon −3, ortadaki −2 düzeyindedir. Tablodaki −8/3 bu üç değerin ortalamasıdır."
      ],
      "formula": "MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O",
      "formulaNote": "Beş Fe²⁺ iyonunun verdiği beş elektronu eklediğinde elektronlar iki taraftan silinir.",
      "advancedFormula": true
    },
    {
      "heading": "Birden fazla doğru oran olabilir mi?",
      "body": "Karbon yanarken hem CO hem CO₂ oluşuyorsa atomları koruyan birden fazla ürün dağılımı bulabilirsin. Tersine, CH₄ + O₂ → CO₂ yazımında sağda hiç H yok. Eksik ürünü bulmadan katsayılarla sorunu çözemezsin.",
      "more": "Bileşim matrisinden sıfır uzayına",
      "further": [
        "Bileşim matrisi A’da girenlerin atom sayıları artı, ürünlerinki eksi yazılır. Katsayı vektörü v ile çarpınca soldan sağı çıkarmış olursun. Bu, Fark sütununun ters işaretlisidir. İkisinde de hedef sıfır.",
        "Gauss–Jordan yöntemiyle indirgenmiş basamak biçimini bul. Pivot sayısı rank r, madde sayısı n ise sıfır uzayının boyutu n − r olur. Boyut sıfırsa yalnız sıfır vektörü kalır. Bir boyutta varsa pozitif çözüm ölçek dışında tektir. Tüm maddeleri kullanmak için her katsayı pozitif olmalıdır.",
        "Propanda n = 4 ve r = 3. Son katsayıyı 4 seçince ilk üçü 1, 5 ve 3 olur. C + O₂ → CO + CO₂ örneğinde n = 4 ve r = 2 olduğundan iki serbest değişken kalır. İki temel tepkimenin farklı katlarını toplayabilirsin."
      ],
      "formula": "A·v = 0<br>v = p·(2, 1, 2, 0) + q·(1, 1, 0, 1)",
      "formulaNote": "İkinci satır yalnız C, O₂, CO, CO₂ sırası içindir. p ve q pozitifse iki ürün de yer alır.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#ders-atolye'>Ortak denklem paneline dön</a>. Önce katsayıları değiştir ve Fark sütununa bak. Ardından aynı tepkimeyi Matris yöntemi ve Stokiyometri bölümlerinde incele. Kendi denklemini yazarken iyon yükü için <code>Fe^3+</code> biçimini kullan.",
    "experiments": [
      {
        "title": "Propanda son katsayı",
        "predict": "Bir C₃H₈ için önce üç CO₂ ve dört H₂O yazdın. Hangi satır açık kaldı?",
        "do": "Propanın yanmasını seç. CO₂’yi 3, H₂O’yu 4 ve O₂’yi 5 yap. Sonra aynı sırayla tüm katsayıları iki katına çıkar.",
        "observe": "İlk iki düzeltmeden sonra solda 2, sağda 10 oksijen var. O₂ katsayısı 5 olunca farklar sıfırlanır. 2, 10, 6, 8 dizisi de denktir.",
        "explain": "Üç CO₂ için altı, dört H₂O için dört O atomu gerekir. Beş O₂ bunu sağlar. Katsayılar iki katına çıkınca aktarılan elektron sayısı da 20’den 40’a çıkar.",
        "id": "deney-propani-elle-denklestir"
      },
      {
        "title": "Atomlar eşitken yükler",
        "predict": "Bir MnO₄⁻, bir Fe²⁺ ve sekiz H⁺ iyonundan bir Mn²⁺, bir Fe³⁺ ve dört su yazarsan hangi satırda fark kalır?",
        "do": "Asidik ortamda permanganat ve demir tepkimesini seç. H⁺ için 8, su için 4 yaz. İki demir katsayısını birlikte artır.",
        "observe": "Atomların farkları sıfır. Başta yükler +9 ve +5. Demir katsayıları 5 olduğunda iki yük de +17 ve elektron sayısı 5 olur.",
        "explain": "Her ek Fe²⁺ ve Fe³⁺ çifti sağdaki yükü soldakine göre bir birim artırır. Dört çift daha gerektiğinden toplam beş demir iyonu kullanırsın.",
        "id": "deney-atomlar-tamam-yuk-degil"
      },
      {
        "title": "Aynı elementlerle iki ürün",
        "predict": "C + O₂ → CO + CO₂ için iki farklı katsayı dizisi bulabilir misin? CO katsayısı sıfır olursa ne değişir?",
        "do": "İki bağımsız tepkime örneğini aç. Matris yönteminde Sona’ya bas. 5, 3, 4, 1 dizisini dene. Ardından ikinci ışının katsayılarını uygula.",
        "observe": "İki bağımsız satır ve dört sütun var. 5, 3, 4, 1 dizisi denk. 1, 1, 0, 1 dizisinde atomlar korunuyor ama CO yer almadığından Eksik yazıyor.",
        "explain": "İlk çizim iki kez 2 C + O₂ → 2 CO ile bir kez C + O₂ → CO₂ toplamıdır. İkinci çizimde tek başına karbondioksit oluşumunu yazdın.",
        "id": "deney-bir-denklem-iki-tepkime"
      },
      {
        "title": "Artan alüminyum",
        "predict": "50 g Fe₂O₃ ile 25 g Al için alüminyumun hepsine ihtiyaç var mı?",
        "do": "Termit tepkimesini seç. Stokiyometri bölümünde n/ν sütununu oku. Tartılan demir kütlesi için 30,5 g değerini gir.",
        "observe": "Bölümler 0,3131 mol ve 0,4633 mol. 8,103 g Al artar. Kuramsal demir 34,97 g, tartılanın buna oranı %87,2 çıkar.",
        "explain": "Bir mol Fe₂O₃ iki mol Al ister. 0,3131 mol Fe₂O₃ için yaklaşık 16,90 g Al yeter. Tepkimeyi demir oksit miktarı sınırlar.",
        "id": "deney-hafif-olan-mi-once-biter"
      }
    ]
  },
  "wow": [
    {
      "title": "Kütle aslında azıcık azalır",
      "body": "Bir mol metan yandığında yaklaşık 890 kJ ısı açığa çıkar. Einstein'ın E = mc² bağıntısına göre bu enerji Δm = E/c² ≈ 9.9·10⁻¹² kg, yani yaklaşık 10 nanogramlık bir kütleye karşılık gelir: 80 gramlık CH₄ + 2O₂ karışımının on milyarda biri mertebesi (1.2·10⁻¹⁰). Isı kaptan çıkıp gidince ürünler gerçekten bu kadar hafifler, ama kimyacının terazisi bunu göremez; tam olarak korunan kütle-enerjidir. Güneş'te hidrojeni helyuma çeviren füzyonda kaybolan kütlenin payı binde 7'ye çıkar."
    },
    {
      "title": "Toplamı 1028 eden dokuz katsayı",
      "body": "Sayfanın 'zor örnek'i: 10 K₄[Fe(CN)₆] + 122 KMnO₄ + 299 H₂SO₄ → 162 KHSO₄ + 5 Fe₂(SO₄)₃ + 122 MnSO₄ + 60 HNO₃ + 60 CO₂ + 188 H₂O. Dokuz katsayının toplamı 1028, her iki tarafta 2995 atom var. Demir (+2 → +3), karbon (+2 → +4) ve azot (−3 → +5) aynı anda yükseltgenir, mangan (+7 → +2) indirgenir: 610 elektron el değiştirir. Matris yöntemi 8 × 9'luk matrisi 43 adımda çözer ve x₉ = 188 seçer, çünkü 188 bütün kesirlerin paydalarının en küçük ortak katıdır."
    },
    {
      "title": "22.4 litre artık standart değil",
      "body": "Okulda ezberlenen '1 mol gaz 22.4 L' değeri 0 °C ve 1 atm (101.325 kPa) içindir. IUPAC 1982'de standart basıncı yuvarlak 1 bar'a (100 kPa) çekti ve eski değerin bırakılmasını önerdi; ideal gazın molar hacmi böylece 22.711 L/mol oldu. Fizik değişmedi, yalnızca tanım değişti: iki değerin oranı tam 1.01325'tir. Sayfanın Gaz hacmi koşulu menüsü üç tanım arasında seçim yaptırır (25 °C ve 1 bar'da 24.790 L/mol); bir kitaptan aldığın sayının hangi koşula ait olduğunu sormak gerekir."
    }
  ],
  "worked": {
    "title": "Oksijen çiftleri üçlü gruplara nasıl dağılır?",
    "prompt": "Al + O₂ → Al₂O₃ denkleminde oksijen solda ikişer, sağda üçer sayılıyor. Formülleri değiştirmeden en küçük tam sayı katsayılarını bul. Sonra kütleyle denetle. Al için 27 g/mol, O için 16 g/mol kullan.",
    "steps": [
      "Bir Al₂O₃ için üç O gerekir. Bir O₂ yetmez, iki O₂ ise dört O verir. İkişer ve üçer sayarken ilk ortak toplam 6 olur.",
      "Altı O için solda 6 ÷ 2 = 3 tane O₂, sağda 6 ÷ 3 = 2 tane Al₂O₃ yaz.",
      "Sağdaki iki formül biriminde 2 × 2 = 4 Al var. Sol tarafta Al’nin katsayısını 4 yap. Şimdi her iki tarafta da dört Al ve altı O bulunuyor.",
      "Mol hesabıyla denetle. Solda 4 × 27 + 3 × 32 = 204 g var. Sağdaki bir mol Al₂O₃ için 2 × 27 + 3 × 16 = 102 g bulursun. İki molü 204 g eder."
    ],
    "result": "4 Al + 3 O₂ → 2 Al₂O₃. Oksijen sayısını altıda eşitlemek, alüminyumun katsayısını da belirledi. Bu üç katsayıyı aynı tam sayıya bölerek daha küçük pozitif tam sayılar elde edemezsin."
  },
  "misconceptions": [
    {
      "myth": "Denkleştirirken formüldeki küçük sayıları (alt indisleri) de değiştirebilirim.",
      "truth": "Alt indis maddenin kimliğidir: H₂O'yu H₂O₂ yapmak suyu hidrojen peroksite çevirir. Yalnız katsayılar değişir. Matematik bile tek başına yetmez: sayfadaki 'H₂O₂ → H₂O + O₂ + H₂' denklemi 3H₂O₂ → 2H₂O + 2O₂ + H₂ diye 'denk' yazılabilir, ama hidrojen peroksit bozunurken hidrojen gazı vermez. Denklem, gerçekte olan tepkimenin kaydıdır."
    },
    {
      "myth": "Denkleştirmek, iki tarafın kütlelerini eşitlemek demektir.",
      "truth": "Sıra tersidir: her element ayrı ayrı eşitlenince kütle eşitliği kendiliğinden gelir, çünkü molar kütleler atom ağırlıklarının toplamıdır. Tek bir kütle eşitliği, element sayısı kadar koşulun yerini tutamaz. Sayfada H₂SO₄ + NaOH'u bütün katsayılar 1 iken bırak: Stokiyometri sekmesindeki Σν·M kartı girenler 138.069, ürünler 160.051 g/mol der; 1, 2, 1, 2'de iki taraf da 178.066 g/mol olur."
    },
    {
      "myth": "Her kimyasal denklemin tek bir denk biçimi vardır.",
      "truth": "Çözüm uzayı bir boyutlu ve bütün katsayılar pozitifse en küçük tam sayı oranı tektir. C + O₂ → CO + CO₂ içinse iki bağımsız tepkime var. Hem 3 C + 2 O₂ → 2 CO + CO₂ hem de 5 C + 3 O₂ → 4 CO + CO₂ atomları korur. İki olasılığı ayırt etmek için ürünlerin oranını ölçmek gerekir."
    },
    {
      "myth": "Hiçbir elementin yükseltgenme basamağı değişmiyorsa tepkime redoks değildir.",
      "truth": "Yalnız ortalamalara baktıysan önemli bir ayrıntıyı kaçırabilirsin. NH₄NO₃ içinde amonyumun azotu −3, nitratın azotu +5 düzeyindedir. Ortalamaları +1 olur. N₂O’da da ortalama +1 çıkar. Bu eşitlik tek tek azotların yükseltgenme basamaklarının korunduğunu göstermez."
    }
  ],
  "glossary": [
    {
      "term": "Stokiyometri",
      "definition": "Tepkimeye giren ve çıkan maddelerin miktarları arasındaki nicel ilişkilerin hesabı; adı Yunanca 'öğe' ve 'ölçü' sözcüklerinden gelir."
    },
    {
      "term": "Bileşim matrisi (A)",
      "definition": "Satırları elementler (ve gerekirse yük), sütunları maddeler olan, girenler için artı, ürünler için eksi atom sayılarını tutan tablo."
    },
    {
      "term": "Rank",
      "definition": "Bir matrisin doğrusal bağımsız satır (ya da sütun) sayısı; eliminasyonda pivot sayısına eşittir."
    },
    {
      "term": "Sıfır uzayı (çekirdek)",
      "definition": "A·v = 0'ı sağlayan bütün v vektörlerinin kümesi; boyutu sütun sayısı eksi rank'tır ve denk katsayıların hepsi bu uzaydadır."
    },
    {
      "term": "Yükseltgenme basamağı",
      "definition": "Farklı atomlar arasındaki bağ elektronları daha elektronegatif atoma verilmiş, aynı atomlar arasındakiler eşit bölünmüş sayılınca bir atoma düşen resmî yük; elektron alışverişini saymak için kullanılır."
    },
    {
      "term": "Yarı tepkime",
      "definition": "Bir redoks tepkimesinin yalnız yükseltgenme ya da yalnız indirgenme kısmı; elektronlar madde gibi yazılır (MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O)."
    },
    {
      "term": "Sınırlayıcı giren",
      "definition": "Mol sayısının katsayısına oranı (n/ν) en küçük olan, bu yüzden ilk tükenen ve ürün miktarını belirleyen giren."
    },
    {
      "term": "Tepkime ilerlemesi (ξ)",
      "definition": "Tepkimenin kaç 'mol tepkime' yürüdüğü; her madde ν·ξ mol harcanır ya da oluşur, tam dönüşümde ξ = min(n/ν)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Lisede denkleştirme bir bulmacadır; üniversitede bir <strong>doğrusal cebir</strong> problemi ve bir muhasebe ilkesidir. <strong>Genel Kimya</strong>'da stokiyometri, sınırlayıcı giren ve redoks denkleştirme ilk haftaların konusudur. <strong>Analitik Kimya</strong>'da aynı hesaplar ölçüme döner: permanganatla demir tayininde MnO₄⁻ + 5Fe²⁺ + 8H⁺ oranı, büretten harcanan her mililitreyi demir miligramına çevirir; KMnO₄ kendi indikatörüdür, ilk fazla damla çözeltiyi pembeye boyar. <strong>Lineer Cebir</strong> dersinde A·v = 0'ın çözüm kümesi bir alt uzaydır; boyutunu rank–sıfırlık teoremi verir, tabanını sayfanın kullandığı indirgenmiş basamak biçimi (RREF) yazar.",
      "<strong>Kimya Mühendisliği</strong>'nin temel derslerinden kütle ve enerji denkliklerinde bir reaktöre giren ve çıkan akımlar element element ya da tepkime ilerlemesi ξ ile yazılır. Kaç bağımsız tepkime gerektiğini yine n − rank A söyler: C, O₂, CO ve CO₂ için iki. Yüksek fırınların Boudouard tepkimesi C + CO₂ → 2CO yeni bir tepkime değil, sayfadaki iki ışının farkıdır (r₁ − r₂). <strong>Fizikokimya</strong>'da ξ'nin nerede durduğunu sınırlayıcı giren değil, kimyasal denge belirler. Biyokimya ve sistem biyolojisinde binlerce tepkimeli metabolik ağlar bir <em>stokiyometrik matris</em> S ile yazılır ve kararlı durumda akılar S·v = 0'ı sağlar: aynı sıfır uzayı fikri, bu kez hücre ölçeğinde. Her tepkime atomları koruduğu için, maddelerin atom sayılarını tutan işaretsiz matris E ile E·S = 0'dır."
    ],
    "topics": [
      "Rank–sıfırlık teoremi",
      "Stokiyometrik matris ve tepkime ağları",
      "Bağımsız tepkime sayısı",
      "Tepkime ilerlemesi (ξ)",
      "Kütle denklikleri",
      "Kimyasal denge",
      "Redoks titrasyonları",
      "Metabolik akı analizi"
    ]
  },
  "quiz": [
    {
      "question": "2 H₂O içindeki atomları hangi sayım doğru gösterir?",
      "options": [
        "2 H ve 2 O",
        "4 H ve 1 O",
        "4 H ve 2 O"
      ],
      "answer": 2,
      "explanation": "Katsayı hem iki H’yi hem de bir O’yu ikiyle çarpar. Yalnız ilk atoma uygularsan bir oksijeni kaçırırsın."
    },
    {
      "question": "2 N₂ + 6 H₂ → 4 NH₃ için hangi yorum doğru?",
      "options": [
        "H atomları eşitlenmemiş.",
        "Denk ve bütün katsayılar ikiye bölünebilir.",
        "Azotun alt indisini değiştirmek gerekir."
      ],
      "answer": 1,
      "explanation": "İki tarafta da dört N ve on iki H var. Katsayıları ikiye bölünce iki N ve altı H kalır. Oran korunur."
    },
    {
      "question": "Fe²⁺ → Fe³⁺ yarı tepkimesinde bir elektron nereye eklenmeli?",
      "options": [
        "Sağa",
        "Sola",
        "İki tarafa da"
      ],
      "answer": 0,
      "explanation": "Sağ tarafta +3 ve −1 toplanınca +2 kalır. Bu, soldaki demir iyonunun yüküne eşittir."
    }
  ],
  "next": [
    {
      "href": "asit-baz-titrasyonu.html",
      "title": "Asit-Baz Titrasyonu Laboratuvarı",
      "why": "Stokiyometri çözeltide: Çok protonlu asitler sekmesinde H₂C₂O₄'ü seç; iki protonun her biri bir mol NaOH istediği için ikinci eşdeğerlik noktası birincinin tam iki katı hacimde gelir."
    },
    {
      "href": "elektrokimya.html",
      "title": "Elektrokimya Laboratuvarı: Hücre, Nernst, Faraday",
      "why": "Yarı tepkimeleri iki ayrı kaba koy: Daniell pilinde çinkonun verdiği elektronlar telden bakıra akar ve voltmetre bu alışverişin itici gücünü ölçer."
    },
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Determinant sıfıra inince bir 2×2 matris düzlemi bir çizgiye ezer: bir doğrultudaki bütün vektörler sıfıra gider. Sıfır uzayı ve rankın gözle görülen hâli."
    },
    {
      "href": "fotosentez-solunum.html",
      "title": "Fotosentez ve Solunum Laboratuvarı: Enerji, Işık, Proton",
      "why": "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O'yu burada denkleştirdin; hücrenin onu Krebs döngüsü ve ATP üretimiyle nasıl adım adım yürüttüğünü orada izle."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Chemistry 2e, 4.1 Writing and Balancing Chemical Equations",
      "url": "https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations",
      "note": "Atom sayım tablolarıyla denkleştirme, alt indisin neden değiştirilemeyeceği, iyonik ve net iyonik denklemler; bölümün devamı stokiyometri ve verim (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · Chemical equation",
      "url": "https://en.wikipedia.org/wiki/Chemical_equation",
      "note": "Denkleştirme bölümü: deneme yöntemi, homojen doğrusal sistem, bileşim matrisinin çekirdeği (sıfır uzayı) ve yükün ek satır olarak eklenmesi (İngilizce)."
    },
    {
      "title": "L. R. Thorne · An Innovative Approach to Balancing Chemical-Reaction Equations (arXiv)",
      "url": "https://arxiv.org/abs/1110.4321",
      "note": "Chem. Educator 15, 304–308 (2010) makalesinin arşiv sürümü: katsayıları bileşim matrisinin sıfır uzayından bulmanın hesap makinesiyle bile yapılabilen bir yolu (İngilizce)."
    },
    {
      "title": "Wikipedia · Stoichiometry",
      "url": "https://en.wikipedia.org/wiki/Stoichiometry",
      "note": "Terimin kökeni (Richter, 1792), sınırlayıcı giren ve yüzde verim, tepkime ilerlemesi ve stokiyometrik matris (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Üç molekülden iki molekül oluştu. Bir şey kayboldu mu?",
    "intro": "İki hidrojen molekülüyle bir oksijen molekülünü çizdin. Son karede iki su molekülü var. Çizimin doğru olduğunu göstermek için her iki karede neyi sayarsın?",
    "lens": "Ortadaki O₂’nin iki atomunu izle. Üst sırada bir su molekülü tamamlanınca alttaki O için hangi H çifti kalıyor? Üçüncü H₂’yi ekleyince ortadaki çifte bak.",
    "practice": "Amonyak denklemindeki iki farkı kapat",
    "takeaway": "Üç molekül ikiye indi. Dört hidrojen ve iki oksijen atomu yer değiştirdi ve hepsi yeni çizimde yerini buldu. Kapta üçüncü bir H₂ varsa o aynı kaldı. Bir denklemi denetlerken her elementi ayrı say, iyon varsa toplam yüke de bak."
  },
  "moments": {
    "2 H₂": {
      "at": 500,
      "question": "Üstteki su tamamlandı. İkinci su için geride hangi atomlar var?",
      "description": "Sol altta bir O ile iki H kaldı. Hepsi ikinci suya katılabilir. Üstteki suyla birlikte dört H ve iki O sayarsın."
    },
    "3 H₂": {
      "at": 500,
      "question": "Bir O kaldı. İki H₂ çiftinden kaçı daha suya katılabilir?",
      "description": "Alttaki çift bir O ile suyu tamamlar. Çerçevedeki iki H aynı H₂ molekülünde kalır. O çift de başlangıçtaki altı H’nin bir parçasıdır."
    }
  }
};
