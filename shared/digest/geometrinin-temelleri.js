window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["geometrinin-temelleri"] = {
  "slug": "geometrinin-temelleri",
  "predict": "Taban 6 birim. Seçtiğin yükseklikte üçgeni sağa taşıdıktan sonra kaç sıra kare oluşur? İlk şekil ve son dikdörtgen için kaç birimkare boya gerekir?",
  "transfer": {
    "prompt": "Bir kukla sahnesindeki dikdörtgen bayrağın üst kenarını 2 cm yana kaydırdın. Tabanı ve yüksekliği değişmedi. Sonra yeni biçimin tüm kenarlarını üç katına çıkardın. İlk bayrağın bir yüzüne 5 mL boya yetiyorsa son bayrağa ne kadar boya gerekir? İki adımı ayrı ayrı açıkla.",
    "answer": "Dikdörtgen bayrağın üst kenarını kaydırarak elde ettiğin paralelkenarda taban ve dik yükseklik aynı. Boya yine 5 mL. Tüm uzunluklar üç katına çıkınca taban da yükseklik de üçe katlanır. Alan 9 katına çıkar. Aynı kalınlıkta bir kat için 45 mL gerekir."
  },
  "title": "Geometrinin Temelleri: Beş Kabulden Hacme",
  "field": "Matematik",
  "level": "Lise",
  "minutes": 45,
  "tagline": "Bir karınca eğik kenarı izliyor, bir damla tabana dik düşüyor. Paralelkenarın alanını hangi yol belirler? Üçgeni taşı ve kareleri say.",
  "hook": "Panonun yalnız üst kenarını yana kaydırırsan alanı değişir mi? Bir dikdörtgenin alt kenarını masaya sabitle. Üst kenarı, yüksekliği hiç değiştirmeden sağa kaydır. Eğik kenarlar uzuyor. Aynı miktar boya yeni panonun yüzüne yeter mi? Karar vermeden önce hangi uzunluğu ölçmen gerektiğini düşün.",
  "bigIdea": "Bir sıra kaç kare alır? Bunu taban belirler. Kaç sıra üst üste gelir? Bunu iki paralel kenar arasındaki <strong>dik uzaklık</strong> belirler. Eğik kenar uzasa bile bu iki sayı sabit kaldıkça kaplanan alan değişmez.",
  "story": [
    "Bir kâğıda çizdiğin paralelkenarın alanı için iki arkadaşın farklı yanıtlar verdi. Biri cetvelle eğik kenarı ölçtü, öteki üst köşeden tabana bir dikme indirdi. Cetvelin hassasiyeti bu tartışmayı çözebilir mi? Kâğıdı dikme boyunca kesip iki parçayı bir dikdörtgene dönüştürürsen aradığın uzunluğu görürsün. Ölçümler değişse bile akıl yürütmen yeni örneklerde de işe yarar.",
    "Öklid, MÖ 300 dolaylarında yazdığı <em>Öğeler</em>’in birinci kitabında tam da böyle bir durum inceler. Aynı taban üzerinde, aynı iki paralel arasında kalan paralelkenarların alanları eşittir. Şekillerden biri çok yatık olduğunda bile bu sonuç geçerlidir. Peki bunu kanıtlarken hangi bilgilere güvenebilirsin? On üç kitaptan oluşan eserin başında tanımlar, ortak kavramlar ve doğru kabul edilen beş önerme yer alır. Bu önermelere <strong>postulat</strong> denir.",
    "Bir doğruya dışındaki bir noktadan kaç paralel çizebilirsin? Öklid düzleminde yalnız bir tane. Beşinci postulatın bu eşdeğer biçimi Playfair aksiyomu diye bilinir. Küre yüzeyinde ise doğruların görevini büyük çemberler üstlenir. İki farklı büyük çember kesişir. Bir üçgen çizip köşelerindeki açıları topladığında bu değişikliğin sonucunu görebilirsin.",
    "Katı cisimlerde de görünüş yanıltabilir. Bir deste kartı masada yana doğru kaydır. Her kat aynı kartı içerdiği sürece eğik destenin hacmi değişmez. Bir piramitteyse katlar tepeye yaklaştıkça küçülür. Bu kez katların kaç tane olduğunu bilmek yetmez. Her katın hangi yükseklikte, ne kadar geniş olduğunu da bilmelisin. Kesitlerle hacim bulmanın çıkış noktası budur."
  ],
  "core": [
    {
      "heading": "Kes, kaydır ve boşluğu doldur",
      "body": "Tabanı 6, yüksekliği 3 birim olan paralelkenarın üst köşesinden dik in. Soldaki üçgeni bir taban boyu sağa kaydır. Eğik kenarlar üst üste geldiğinde boşluksuz bir dikdörtgen oluşur. Üç sırada altışar kare, toplam 18 birimkare sayarsın.",
      "more": "Üçgen, yamuk ve daire için aynı fikir",
      "further": [
        "Bu kesme işlemi, dikmenin ayağı tabanın üzerindeyken kolayca görülür. Daha yatık paralelkenarlarda da tabana paralel her kesitin uzunluğu taban kadardır. Sabit taban ve sabit yükseklikte alan değişmez.",
        "Bir üçgenin eşini yarım tur çevirip yanına koyarsan iki üçgen bir paralelkenar yapar. Bu yüzden üçgenin alanı taban ile yüksekliğin çarpımının yarısıdır. İki eş yamuğu da böyle birleştirince tabanı iki paralel kenarın toplamı olan bir paralelkenar elde edersin.",
        "Daireyi ince eş dilimlere ayır. Bir yukarı bir aşağı bakacak biçimde diz. Dilimler inceldikçe dizinin genişliği çevrenin yarısına, yüksekliği yarıçapa yaklaşır. Parçaların toplam alanı aynı kaldığı için dikdörtgene yaklaştığında πr × r = πr² bulursun."
      ],
      "formula": "A = b × h",
      "formulaNote": "b taban uzunluğu, h o tabana dik yüksekliktir. İkisini de metreyle ölçersen alanı metrekareyle bulursun.",
      "advancedFormula": true
    },
    {
      "heading": "Kaydırmakla büyütmenin farkı",
      "body": "Eni 4, boyu 3 metre olan bir panoyu iki katına büyüt. Yeni en 8, boy 6 metre. Yan yana iki, üst üste iki eski pano sığar. Çevre iki katına çıkarken alan dört katına çıkar. Aynı işlemi bir kutunun derinliğine de uygularsan sekiz kutuluk yer açılır.",
      "more": "Yüzey ne kadar boya, hacim ne kadar malzeme ister?",
      "further": [
        "Benzer şekillerin karşılıklı uzunlukları aynı k katsayısıyla çarpılır. Alan k², hacim k³ ile çarpılır. Bir maketi büyüttüğünde boya tabakasının kalınlığı aynıysa gereken boya miktarı yüzey alanıyla artar. Aynı malzemeden yapılmış, içi dolu bir modelin kütlesi ise hacmiyle artar.",
        "Yarıçapı r olan kürenin yüzey alanı 4πr², hacmi 4πr³/3’tür. r = 3 cm için her iki sayısal değer de 36π olur. Birimleri farklı olduğundan bunlar aynı büyüklük değildir."
      ]
    },
    {
      "heading": "Açı, şeklin neresini belirler?",
      "body": "Üçgenin bir köşesinden karşı kenara paralel bir doğru çiz. Diğer iki açının eşleri iç ters açı olarak bu köşenin iki yanında belirir. Üçü birlikte bir doğru açı, yani 180° eder. Bu nedenle düzlemde iki açıyı bilirsen üçüncüyü de bulursun.",
      "more": "Paralellik kalkınca hangi eşitlikler kalır?",
      "further": [
        "Bir kesişimde karşı karşıya duran ters açılar eşittir. İkisi de aynı komşu açıyla 180° oluşturur. Oysa iki ayrı doğruyu kesen bir çizginin oluşturduğu yöndeş açıların eşitliği için doğruların paralel olması gerekir.",
        "Dışbükey bir n-geni bir köşesinden n − 2 üçgene bölersen iç açıları toplamı (n − 2) × 180° olur. Küre üzerinde büyük çember yaylarıyla çizilmiş bir üçgende başka kurallar işler. Kuzey Kutbu ile ekvatorda aralarında çeyrek tur olan iki nokta üç dik açılı bir üçgen oluşturur."
      ]
    },
    {
      "heading": "Aynı biçim, aynı boy mu?",
      "body": "İki açısı eşit olan iki üçgen benzerdir. Boyları farklı olabilir ama karşılıklı kenarlarının oranı sabittir. Aynı boyda ve biçimde olanlara <strong>eş üçgenler</strong> deriz. Örneğin üç kenarı da eşleştirebiliyorsan üçgenler eştir.",
      "more": "İki kenar ve bir açı neden bazen yetmez?",
      "further": [
        "İki kenarla aralarındaki açı üçgeni belirler (KAK). Bir kenar ve onun iki ucundaki açılar da yeter (AKA). Fakat verilen açı iki kenarın arasında değilse aynı verilerle iki üçgen çizilebilir (KKA).",
        "A’dan bir ışın çiz. AC kenarının uzunluğu b, kenarın ışınla yaptığı dar açı A olsun. B noktası hem ışının üzerinde hem de C’ye a uzaklığında olmalı. C merkezli, a yarıçaplı çember ışını iki ayrı noktada keserse iki çözüm vardır.",
        "C’den ışına dik in. Dik uzaklık h = b × sin A olur. h &lt; a &lt; b ise iki kesişim, a = h ise tek kesişim bulursun. a daha küçükse hiç üçgen oluşmaz. a en az b kadarsa bir üçgen kalır. Işının başlangıcıyla çakışan kesişim bir üçgen vermez."
      ]
    },
    {
      "heading": "Gölgeden yüksekliğe, kesitten hacme",
      "body": "Güneş ışınları paralel kabul edildiğinde aynı düz zeminde dik duran bir çubukla bir kule benzer gölge üçgenleri kurar. Yüksekliğin gölge uzunluğuna oranı aynıdır. Bir piramidi tabanına paralel kestiğinde de her katta tabanın benzerini görürsün.",
      "more": "Kule hesabını ve piramidin katlarını incele",
      "further": [
        "Dik üçgende dar bir açı için karşı kenarın hipotenüse oranına sinüs, komşu dik kenarın hipotenüse oranına kosinüs, karşı kenarın komşu dik kenara oranına tanjant denir. Açıları eşleşen dik üçgenlerde benzerlik sayesinde bu oranlar sabittir.",
        "Düz bir zeminde dik duran kulenin gölgesi 60 m. Aynı anda dik tuttuğun bir metrelik çubuğun gölgesini yaklaşık 1,19 m, Güneş’in yükseklik açısını 40° ölçüyorsun. İki ölçüyle ayrı ayrı kule yüksekliğini bul. Açıyı bir derece farklı okursan sonuç ne kadar değişir?",
        "Çubuk ve kule zemine dik. Güneş ışınlarını paralel kabul edersen iki gölge ucunda da aynı açıyı bulursun. Böylece iki açısı eş olan iki benzer üçgen çizmiş oldun.",
        "Kule yüksekliğine H de. Benzerlikten H/60 = 1/1,19. Buradan H ≈ 50,4 m çıkar.",
        "Doğrudan açıyla hesaplarsan H = 60 · tan 40° ≈ 50,346 m olur. Çubuğun gölgesi tam olarak 1/tan 40° ≈ 1,19175 m olsaydı iki hesap örtüşürdü. Gölgeyi santimetreye yuvarlamak aradaki küçük farkı açıklıyor.",
        "Aynı gölge için 60 · tan 39° ≈ 48,6 m ve 60 · tan 41° ≈ 52,2 m bulursun. Türev biliyorsan değişimi ayrıca kestirebilirsin. Açıyı radyanla yazınca H′(α) = 60/cos²α. Bir derecelik fark için 102,2 · π/180 ≈ 1,78 m elde edersin.",
        "Piramidin tepesinden yüksekliğin yarısına inince kesitteki kenarlar yarı boydadır. Kesit alanı tabanın dörtte biridir. İnce katmanları en küçük ve en büyük kesitlerine göre doldurursan hacim için alt ve üst sınırlar bulursun. Katmanlar inceldikçe iki sınır taban alanı ile yüksekliğin çarpımının üçte birine yaklaşır.",
        "Cavalieri ilkesine göre aynı yükseklikteki iki cismin tabanlarına paralel kesitlerinin alanları her düzeyde eşitse hacimleri eşittir. Yarım küreyi, içinden koni oyulmuş silindirle karşılaştır. Yarıçap R iken z yüksekliğinde daire alanı π(R² − z²), halka alanı πR² − πz². Bu eşitlik her katta korunur."
      ],
      "formula": "V = ∫<sub>0</sub><sup>h</sup> A(z) dz",
      "formulaNote": "Kesit alanı A(z), yükseklik h. Taban alanı B olan piramitte tepeden z uzaklığındaki kesit için A(z) = B × (z/h)². Toplam hacim B × h/3 olur.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce taban ve yüksekliği sabit tutup eğimi değiştirdin. Şimdi açıları, üçgenleri ve katmanları karşılaştır. Her denemede hangi ölçüyü sabit tuttuğunu belirt.",
    "experiments": [
      {
        "title": "Paralellik bozulunca hangi eşitlik yıkılır?",
        "predict": "Alt doğruyu 8° eğersen yöndeş açılar yine eşit kalır mı? Ya ters açılar ve karşı durumlu iç açılar? Doğrular hangi tarafta kesişir?",
        "do": "Açılar ve paralellik bölümünde 1 ve 5 numaralı yöndeş açıları karşılaştır. Doğrular paralel kutusunu kaldır. Ardından 1 ve 3 numaralı ters açıları, sonra 4 ve 5 numaralı karşı durumlu iç açıları seç.",
        "observe": "Paralelken 1 ve 5 numaralı açılar 60° idi. Alt doğru eğilince beşinci açı 52° oldu. Doğrular sağda kesişti. Ters açılar yine eşit. Karşı durumlu iki iç açının toplamı da 180°’den 172°’ye indi.",
        "explain": "Ters açıları karşılaştırırken tek bir kesişime bakıyorsun. Yöndeş açılarda iki kesişim var. Alt doğru 8° döndüğünde alttaki açı değişir. Aynı yandaki iç açıların toplamı sağda 180°’den küçük olduğu için doğrular o tarafta buluşur."
      },
      {
        "title": "KKA: aynı verilerle iki üçgen",
        "predict": "∠A = 35°, b = 8, a = 5,5 verilirse kaç üçgen çizilebilir? a'yı 3,5'e indirir ya da 9'a çıkarırsan ne olur?",
        "do": "Eşlik ve benzerlik bölümünde KKA ile iki üçgen kuran örneği seç. BC kenarının uzunluğunu 3,5’e, ardından 9’a getir. Son olarak teğet örneğini seç.",
        "observe": "Başlangıçta C’nin ışına uzaklığı yaklaşık 4,59. Yarıçap 5,5 iken çember ışını iki yerde kesiyor. Yarıçapı 3,5’e indirince hiç kesişim yok. 9’a çıkarınca bir kesişim var. Teğet örneğinde 30°, 8 ve 4 veriliyor. Tek dik üçgen oluşuyor.",
        "explain": "C merkezli çemberin iki kesişimi de ışının başlangıcından ilerideyse iki üçgen kurulur. 5,5 birim, 4,59 birimlik dik uzaklıktan büyük, 8 birimlik AC’den küçük. Teğette yarıçap dik uzaklığa eşittir. İki olasılık tek noktada buluşur."
      },
      {
        "title": "Altı karelik sıralardan daire dilimlerine",
        "predict": "Aynı tabandaki iki paralelkenarın yükseklikleri arasında bir birim var. Alan farkı kaç kare? Aynı daireyi daha ince dilimlersen toplam alan değişir mi?",
        "do": "03 · Alan bölümünde 6 × 3 ve 6 × 2 paralelkenarlarını sırayla seç. Her seferinde “Kes ve taşı” sürgüsünü sonuna getir. Eğimi değiştirip deneyi tekrarla. Şimdi şekli sıfırla, Üçgen seç ve yüksekliği 4 iken kes. Ardından yarıçapı 3 olan daireyi 6, 12 ve 96 dilimle dene. Son olarak “İç ve dış çokgen” görünümüne geç.",
        "observe": "Paralelkenarlarda alan 18 ve 12 birimkare. Üçgen, yüksekliği 2 olan bir paralelkenara dönüşüyor. Alan yine 12. Dairede dizinin genişliği sırayla 9,000, 9,317 ve 9,423 birim oluyor. Yükseklik 2,598’den 2,998’e çıkıyor. Alan her seferinde yaklaşık 28,27 birimkare. 96 kenarlı çokgenler 3,14103 &lt; π &lt; 3,14272 sınırlarını veriyor.",
        "explain": "Paralelkenarların arasındaki fark bir sıra. Üçgeni keserken parçalar aynı kaldığı için alan korunuyor. Dairede de aynı parçaları yeniden dizdin. Dilim sayısı n iken genişlik nr·sin(180°/n), yükseklik r·cos(180°/n) olur. Genişlik πr’ye, yükseklik r’ye yaklaşır. Bu iki sınırın çarpımı dairenin alanını verir.",
        "id": "deney-kesip-dizmek-ve-daire-dilimleri"
      },
      {
        "title": "Piramidin üçte biri ve Arşimet'in halkası",
        "predict": "Taban 3 × 3, yükseklik 4 olan piramidi 5 katmanlı basamaklarla içten ve dıştan kuşatırsan hacim hangi iki sayı arasında kalır? Katman sayısı 60 olunca bu aralık ne kadar daralır?",
        "do": "Hacim bölümünde piramidin katman sayısını 5, 20 ve 60 yap. Ardından kürede R = 3 ve z/R = 0,6 seç. Dairenin alanını halkayla karşılaştır.",
        "observe": "5 katmanda alt sınır 8,64, üst sınır 15,84. 20 katmanda 11,115 ile 12,915. 60 katmanda yaklaşık 11,70 ile 12,30. Hacim 12 birimküp. Kürede seçtiğin yükseklikte hem daire hem halka yaklaşık 18,10 cm².",
        "explain": "Komşu basamakları eşleştirince iki toplamın farkı tek bir taban katmanının hacmi kadar kalır. 5 katmanda 36/5 = 7,2, 60 katmanda 36/60 = 0,6. Kürede daire ve halka için eşitlik tek bir yükseklikle sınırlı kalmaz. Cavalieri ilkesini uygulamak için her yükseklikte sağlanması gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Üç köşeyi de dik dönebilir misin?",
      "body": "Küre üzerinde Kuzey Kutbu’ndan ekvatora in. Ekvator boyunca çeyrek tur git ve yeniden kutba dön. İki meridyen ekvatoru dik keser. Aralarındaki boylam farkı 90° olduğu için kutuptaki açı da diktir. Üç açının toplamı 270° olur. Bu yolu sekiz eş üçgen küreyi kaplayacak şekilde tekrarlayabilirsin. Her üçgenin alanı 4πR²/8 = πR²/2. Düzlemde kanıtladığın açı kuralını yeni bir yüzeye taşırken hangi varsayımın değiştiğini düşün."
    },
    {
      "title": "Alanda olan hacimde olmaz",
      "body": "Alanları eşit iki çokgenden biri sonlu sayıda parçaya kesilip ötekine dönüştürülebilir (Bolyai–Gerwien). Hacimde bu bozulur: Max Dehn'in 1901 tarihli makalesi, aynı hacimli bir küp ile düzgün bir dörtyüzlünün düzlem yüzlü parçalara kesilip birbirine dönüştürülemeyeceğini gösterdi. Gauss da piramit formülünün ispatlarının bir sınır sürecine dayanmak zorunda kalmasından yakınmıştı."
    },
    {
      "title": "Arşimet'in mezar taşı",
      "body": "Küre, içine tam sığdığı silindirin hacminin 2/3'üdür ve yüzeyi 4πR², silindirin yan yüzeyine (2πR · 2R) eşittir. Arşimet bu sonucu o kadar sevdi ki mezar taşına bir silindirle küre konmasını istedi; Cicero mezarı otlar arasında bu işaretten tanıdığını yazdı. Sayfada R = 3 cm iken hacim 113,10 cm³, yüzey 113,10 cm² çıkar: aynı sayı, iki farklı birim."
    }
  ],
  "worked": {
    "title": "Aynı boya iki kapıya da yeter mi?",
    "prompt": "Bir kapı 4 m genişliğinde ve 3 m yüksekliğinde bir dikdörtgen. Diğer kapının tabanı ve yüksekliği aynı, ama üst kenarı 4 m sağa kaymış. Yan kenarların her biri 5 m. Bir yüzü boyamak ve dört kenara şerit çekmek için ne kadar yüzey ve uzunluk hesaplamalısın?",
    "steps": [
      "İlk kapının bir yüzü 4 × 3 = 12 m². Dört kenarın toplamı 4 + 3 + 4 + 3 = 14 m.",
      "İkinci kapıda da taban 4 m, dik yükseklik 3 m. Kayma tam bir taban kadar. Soldaki üçgeni sağa taşıdığında aynı dikdörtgen oluşur. Alan yine 12 m².",
      "İkinci kapının çevresinde ikişer tane 4 ve 5 metrelik kenar var. Şerit uzunluğu 2 × (4 + 5) = 18 m.",
      "5 metreyi yükseklik diye alsaydın 4 × 5 = 20 m² bulurdun. Oysa bu sayı beş sıra kare gerektirir. Üst ve alt kenar arasında yalnız üç sıra yer var."
    ],
    "result": "Her kapı için 12 m² yüzeyi boyayacaksın. İkinci kapıya 4 m fazla şerit gerekiyor. İki kapının alanlarının eşit olması çevrelerinin de eşit olduğunu göstermez."
  },
  "misconceptions": [
    {
      "myth": "Kenarları 3 katına çıkan bir şeklin alanı da 3 katına çıkar.",
      "truth": "Alan iki uzunluğun çarpımıdır, ikisi de 3 katına çıkar: alan 9, hacim 27 katına çıkar. 02 sekmesinde k = 3 seçince sayımlar 3,000, 9,000 ve 26,979 (kuram 27,000) verir."
    },
    {
      "myth": "İki kenarı ve bir açısı eşit olan iki üçgen eştir.",
      "truth": "Açı iki kenarın arasındaysa (KAK) evet. Açı kenarlardan birinin karşısındaysa (KKA) hayır: ∠A = 35°, b = 8, a = 5,5 ile c = 3,52 ve c = 9,59 olan iki farklı üçgen kurulur."
    },
    {
      "myth": "Paralelkenarın alanı taban çarpı yan kenardır.",
      "truth": "Alan taban çarpı tabana dik yüksekliktir. Eğik yan kenar yükseklikten uzundur; 03 sekmesinde kaymayı değiştirdiğinde yan kenar uzar ama sayılan alan 24,00'te kalır."
    },
    {
      "myth": "Ters açıların eşit olması için doğruların paralel olması gerekir.",
      "truth": "Ters açılar tek bir kesişme noktasında oluşur ve ikisi de aynı açının bütünleridir; her zaman eşittir. Paralellik yalnız iki ayrı doğrudaki açıları (yöndeş, iç ters, karşı durumlu) bağlar."
    }
  ],
  "glossary": [
    {
      "term": "Postulat (aksiyom)",
      "definition": "Kanıtsız kabul edilen ve öteki önermelerin ondan türetildiği başlangıç önermesi."
    },
    {
      "term": "Playfair aksiyomu",
      "definition": "Bir doğruya dışındaki bir noktadan tek bir paralel çizilebileceğini söyleyen, beşinci postulatın eşdeğer biçimi."
    },
    {
      "term": "Yöndeş açılar",
      "definition": "Bir kesenin iki doğruyla yaptığı, kesenin aynı yanında ve doğrulara göre aynı konumda duran açı çifti."
    },
    {
      "term": "Eşlik (≅)",
      "definition": "Biri ötelenip döndürüldüğünde ve gerekirse yansıtıldığında diğeriyle tam örtüşen şekillerin ilişkisi."
    },
    {
      "term": "Benzerlik (∼)",
      "definition": "Karşılık gelen açıları eşit, karşılık gelen kenarları aynı k oranında olan iki şeklin ilişkisi."
    },
    {
      "term": "Açı fazlası",
      "definition": "Küre üzerindeki bir üçgenin açıları toplamının 180°'yi aşan kısmı; radyan cinsinden alan/R²'ye eşittir."
    },
    {
      "term": "Cavalieri ilkesi",
      "definition": "Her yükseklikteki kesit alanları eşit olan iki cismin hacimlerinin eşit olduğunu söyleyen ilke."
    },
    {
      "term": "Tüketme yöntemi",
      "definition": "Bir alanı ya da hacmi içten ve dıştan gittikçe yaklaşan şekillerle sıkıştırarak bulan eski Yunan sınır yöntemi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bu sayfanın üç fikri lisansta yeni adlarla döner. Ölçeklemede k² ve k³, lineer cebirde bir dönüşümün alanı ve hacmi determinantı kadar büyütmesi olur. Cavalieri'nin kesitleri, Kalkülüs derslerinde V = ∫A(z)dz kesit integraline ve dönel cisimlerin hacmine dönüşür; piramidin basamakları da Riemann toplamlarının ilk örneğidir. Dik üçgendeki oranlar birim çemberle her açıya genişler ve dalgaların, dönmelerin dili olur.",
      "Paralellik postulatının hikâyesi diferansiyel geometride sürer: kürede açı fazlasının alanla orantılı olması, Gauss–Bonnet teoreminin en basit hâlidir ve eğriliği tanımlamanın bir yoludur. Fizikte ve mühendislikte ölçekleme yasaları aynı hesaba dayanır: bir yapının ağırlığı k³ ile, onu taşıyan kesit k² ile büyür. Teknik çizim, yer ölçmeciliği ve bilgisayar grafiği de benzer üçgenler ve açı ölçümüyle çalışır."
    ],
    "topics": [
      "Analitik geometri",
      "Lineer cebir: determinant",
      "Kalkülüs: kesit integrali",
      "Riemann toplamları",
      "Diferansiyel geometri",
      "Ölçekleme yasaları"
    ]
  },
  "quiz": [
    {
      "question": "İçi dolu bir bronz maketi her yönde üç katına büyütüyorsun. İlkine 0,5 L boya ve 2 kg bronz gerekti. Aynı malzemeyle ve aynı kalınlıkta boya kullanırsan ikincisi ne ister?",
      "options": [
        "1,5 L boya, 6 kg bronz",
        "4,5 L boya, 18 kg bronz",
        "4,5 L boya, 54 kg bronz",
        "9 L boya, 54 kg bronz"
      ],
      "answer": 2,
      "explanation": "Yüzey alanı iki yönde arttı. 3² × 0,5 = 4,5 litre boya gerekiyor. Bronz hacimle artar. 3³ × 2 = 54 kilogram gerekir."
    },
    {
      "question": "Tabanı 7 cm ve yüksekliği 4 cm olan bir paralelkenarın üst kenarı sağa kayıyor. Dik yükseklik değişmiyor, yan kenar 5 cm oluyor. Alan ve çevre kaçtır?",
      "options": [
        "35 cm² ve 24 cm",
        "28 cm² ve 22 cm",
        "28 cm² ve 24 cm",
        "35 cm² ve 22 cm"
      ],
      "answer": 2,
      "explanation": "Alan 7 × 4 = 28 cm². Çevreyi bulmak için iki tabanı ve iki eğik kenarı toplarsın. 2 × (7 + 5) = 24 cm."
    },
    {
      "question": "Yarıçapı 3 cm olan kürenin hacmi yaklaşık 113,10 cm³, yüzey alanı yaklaşık 113,10 cm². Yarıçapı 6 cm olunca iki değer nasıl değişir?",
      "options": [
        "İki sayı yine eşit kalır",
        "Hacim 904,78 cm³, yüzey 452,39 cm²",
        "Hacim 452,39 cm³, yüzey 904,78 cm²",
        "İkisi de 4 katına çıkar"
      ],
      "answer": 1,
      "explanation": "İlk hacim 36π cm³, ilk yüzey alanı 36π cm². Hacim sekiz katına çıkıp 288π cm³, yüzey alanı dört katına çıkıp 144π cm² olur. Yuvarlamayı sonda yaptığında yaklaşık 904,78 cm³ ve 452,39 cm² bulursun."
    }
  ],
  "next": [
    {
      "href": "pisagor.html",
      "title": "Pisagor Teoremi: Kanıtlar, Üçlüler ve Eğri Yüzey",
      "why": "Basamağın sıradaki adımı: alanlarla Pisagor kanıtları, açı 90°'den sapınca kosinüs teoremi ve küre üzerinde dik üçgen."
    },
    {
      "href": "birim-cember.html",
      "title": "Birim Çember: Sinüs, Kosinüs ve Dönmeler",
      "why": "Dik üçgende tanımlanan sinüs ve kosinüs burada her açıya genişler; dalgalar ve dönmeler bu tanımdan çıkar."
    },
    {
      "href": "konik-kesitler.html",
      "title": "Konik Kesitler: Elips, Parabol ve Hiperbol",
      "why": "Hacim sekmesindeki koniyi bu kez eğik düzlemlerle kesersin: çember, elips, parabol ve hiperbol çıkar."
    },
    {
      "href": "riemann-toplamlari.html",
      "title": "Riemann Toplamları ve Sayısal İntegral",
      "why": "Piramidin iç ve dış basamakları burada genel bir yönteme döner: alanı dikdörtgen, yamuk ve parabollerle ölçüp hatanın n ile nasıl küçüldüğünü görürsün."
    }
  ],
  "sources": [
    {
      "title": "Öklid · Elemanlar, I. Kitap",
      "url": "https://mathcs.clarku.edu/~djoyce/java/elements/bookI/bookI.html",
      "note": "David E. Joyce’un İngilizce çevirisinde beşinci postulat, üçgenin açı toplamı (I.32) ve Pisagor bağıntısı (I.47)."
    },
    {
      "title": "Parallel postulate (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Parallel_postulate",
      "note": "Beşinci postulatı ispat girişimleri (Proklos, İbnü'l-Heysem, Hayyam, Tusi, Saccheri), Playfair 1795, Lobaçevski 1829, Bolyai 1831, Beltrami 1868."
    },
    {
      "title": "Hilbert's third problem (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Hilbert%27s_third_problem",
      "note": "1900'de sorulan problem, Dehn'in 1901 makalesi, küp ve düzgün dörtyüzlü, Bolyai–Gerwien teoremi, Gauss'un sınır süreci üzerine yakınması."
    },
    {
      "title": "Cavalieri's principle (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Cavalieri%27s_principle",
      "note": "Cavalieri'nin 1635 kitabı, Zu Chongzhi ve Zu Gengzhi, yarım küre = silindir − koni kesit karşılaştırması."
    },
    {
      "title": "On the Sphere and Cylinder (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/On_the_Sphere_and_Cylinder",
      "note": "MÖ 225 dolayı; küre/silindir hacim oranı 2/3, yüzey 4πr², mezar taşı ve Cicero'nun mezarı bulması."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "3 birim": {
      "at": 305,
      "question": "Karınca ile damla aynı yükseklikten indi. Hangi yol üç sırayı doğrudan ölçüyor?",
      "description": "Damla üst köşenin tam altına vardı. Karınca iki birim solda. Sağdaki ölçekte üç eş aralık var."
    },
    "2 birim": {
      "at": 840,
      "question": "Solda bir sıranın toplamı belirdi. Alt sırayı da bitirmek için daha kaç kare gerekir?",
      "description": "Üçgen sağdaki boşluğa oturdu. Üst sırada altı kare işaretli. Alt sıradaki altı karenin işaretlenmesi yeni başlıyor."
    }
  },
  "reading": {
    "question": "Panonun yalnız üst kenarını yana kaydırırsan alanı değişir mi?",
    "intro": "Bir dikdörtgenin alt kenarını masaya sabitle. Üst kenarı, yüksekliği hiç değiştirmeden sağa kaydır. Eğik kenarlar uzuyor. Aynı miktar boya yeni panonun yüzüne yeter mi? Karar vermeden önce hangi uzunluğu ölçmen gerektiğini düşün.",
    "lens": "Karınca eğik kenarı izlerken damla dik iniyor. İki yolun hangisi birim karelerin sıra sayısını verir? Kesilen üçgenin hangi boşluğu doldurduğuna bak.",
    "practice": "Panoyu önce eğ, sonra büyüt",
    "takeaway": "Yana kaydırdığında taban ve dik yükseklik aynı kaldığı için alan değişmedi. Çerçeve ise uzadı. Bütün uzunlukları aynı oranda büyüttüğünde alan iki yönde birden büyür. Bir şeklin hangi ölçüsünü karşılaştırdığını ve birimini belirt."
  }
};
