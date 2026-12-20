window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["pisagor"] = {
  "predict": "Seçtiğin dört üçgen, kenarı 7 birim olan karenin kaç birimkaresini kaplar? Kaydırma bitince kaç birimkare boş kalacağını hangi iki yolla bulabilirsin?",
  "transfer": {
    "prompt": "Düz bir bahçede iki doğrusal patika aynı noktadan çıkıp 6 ve 8 metre sonra bitiyor. Uçları arasındaki düz uzaklık 11 metre. Patikaların başlangıçta yaptığı açıyı nasıl sınıflandırırsın? Hangi ölçüme dayandın?",
    "answer": "Patikalar düz ve zemin yataysa dik açı için uçların uzaklığı 10 metre olurdu. İki uzunluğu sabit tutup uçları birbirinden uzaklaştırdığında aradaki açı büyür. 11 metrelik uzaklık, açının 90°’yi aştığını gösterir."
  },
  "slug": "pisagor",
  "title": "Pisagor: Kare, Üçlü ve Küre",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Dört üçgeni kaydırıp Pisagor eşitliğini alanla kanıtla. İki çıtanın arasındaki açıyı uçlarının uzaklığından tanı. Aynı hesabı kürede sına.",
  "hook": "Bir kare boşluk mu daha büyük, iki kare boşluk mu? İki eş kare tepsiye dörder tane üçgen kurabiye dizdin. Kurabiyelerin hepsi aynı boyda ve dik üçgen biçiminde. Bir tepside ortada tek kare boşluk kaldı. Ötekinde karşılıklı köşelerde iki kare boşluk var. Hangi tepside daha çok yer kaldı?",
  "bigIdea": "Bir kenarın üzerine çizdiğin karenin alanı, kenar uzunluğunun karesidir. <strong>Aynı boşluğu iki yoldan ölçmek</strong>, bir dik üçgenin en uzun kenarıyla öteki iki kenarı arasında bağ kurmanı sağlar.",
  "story": [
    "Elinde bir kil tablet var. Bir satırda, bugünkü yazımla 119 ve 169 sayılarını okuyorsun. Bunlar bir dikdörtgenin kısa kenarıyla köşegeniyse uzun kenarı kaçtır? Önce iki kare arasındaki alan farkını bul. 169² − 119² = (169 − 119)(169 + 119) = 50 · 288 = 14.400. Aradığın kenar 120. MÖ 1800 dolaylarına tarihlenen <em>Plimpton 322</em> tabletinde 119 ve 169’a karşılık gelen değerler korunmuş. 120’yi ise bu iki sayıdan hareketle sen tamamladın. Bu hesap, tableti yazan kişinin hangi yöntemi izlediğini tek başına göstermez. Tabletin ne amaçla hazırlandığı hâlâ tartışılıyor.",
    "Çin matematik geleneğinde <em>Zhoubi Suanjing</em> adlı metin aynı ilişkiyi 3, 4 ve 5 uzunluklarıyla ele alır. Metnin bugünkü biçimi genellikle Han dönemine tarihlenir. Üçgenleri yeniden düzenleyen ünlü çizim ise üçüncü yüzyılda Zhao Shuang’ın yazdığı yorumla birlikte anılır. Bir sayı örneğinden genel bir kanıta geçmek için çizimin hangi özelliğinin seçtiğin sayılara bağlı olmadığını sormalısın.",
    "Öklid’in <em>Elementler</em> adlı eserinde birbirini izleyen iki önerme, matematikte yönün önemini gösterir. I.47’de bir açının dik olduğunu bilerek alan eşitliğine ulaşırsın. I.48’de verilen bilgi değişir. Bu kez üç uzunluğu biliyorsun ve aynı eşitlikten açının dik olduğunu çıkarıyorsun. Bir köşenin düzgünlüğünü üç ip parçasıyla denetlemek için bu ikinci önerme gerekir."
  ],
  "core": [
    {
      "heading": "Eğik duran boşluk gerçekten kare mi?",
      "body": "Üçgenin dik açıyı oluşturan kenarlarına a ve b diyelim. Dik açının karşısındaki en uzun kenar <strong>hipotenüs</strong>. Uzunluğu c olsun. Soldaki boşluğun her kenarı bir hipotenüs. Dört kenar eşit. Peki köşelerin her biri de dik mi?",
      "more": "Köşeyi oluşturan üç açıya bak",
      "further": [
        "Boşluğun bir köşesinde iki üçgenin dar açılarıyla boşluğun kendi açısı yan yana durur. Üç açı bir doğru açı oluşturur ve toplamları 180° eder.",
        "Üçgenler eş olduğu için iki dar açıyı tek bir dik üçgenin açıları gibi sayabilirsin. Toplamları 90° eder. Boşluğa 90° kaldı. Dört köşede de aynı gerekçe geçerli."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Boşluğu iki kez ölç",
      "body": "Sağdaki düzende her üçgen çifti a ile b kenarlı bir dikdörtgen oldu. Geriye a ve b kenarlı iki kare kaldı. Solda ise tek bir c kenarlı kare var. Dış çerçeve ve dört üçgen aynı olduğuna göre iki küçük karenin alanları toplamı büyük karenin alanına eşittir.",
      "more": "Benzer üçgenler neden aynı sonucu verir?",
      "further": [
        "Hipotenüse bir yükseklik indir. Ayak, hipotenüsü p ve q uzunluklarında iki parçaya bölsün. p, a kenarına bitişik olsun. İki küçük üçgen de büyük üçgenle aynı açılara sahip.",
        "Benzerlikten a/c = p/a, dolayısıyla a² = cp çıkar. Aynı yolla b² = cq. Toplarsan c(p + q) = c² olur. 3, 4 ve 5 birimlik üçgende p = 1,8 ve q = 3,2.",
        "Öklid’in kanıtındaki iki dikdörtgenin alanları da cp ve cq olur. Kanıtlar bölümünde kayma hareketini izle. Bir paralelkenarın tabanı ve yüksekliği değişmeden üst kenarını yana kaydırırsan alanı da değişmez."
      ],
      "formula": "a² + b² = c²",
      "formulaNote": "Bir kenarı bulmak için toplamın karekökünü al. 3² + 4² = 25 olduğunda c = 5 birim.",
      "advancedFormula": false
    },
    {
      "heading": "Açıdan uzunluğa, uzunluktan açıya",
      "body": "İki çıtanın uzunluklarını sabit tut. Menteşeyi açtıkça uçlar birbirinden uzaklaşır. Uçlar arasındaki uzaklığa c diyelim. Bu uzaklık dik konumdaki değerden küçükse menteşedeki açı dar, büyükse geniştir. Eşitlik sağlandığında açı diktir. Bu son çıkarıma <strong>teoremin tersi</strong> denir.",
      "more": "Kosinüsle bütün açıları karşılaştır",
      "further": [
        "Menteşedeki açıya γ diyelim. a kenarını yatay koy. b kenarının yatay bileşeni b cos γ, düşey bileşeni b sin γ olur. Uçlar arasındaki yatay ve düşey farkları bir dik üçgenin kenarları gibi düşünebilirsin.",
        "c² = (a − b cos γ)² + (b sin γ)². Kareleri açıp cos²γ + sin²γ = 1 kullandığında kosinüs teoremi çıkar. Dar açı için kosinüs pozitif, geniş açı için negatiftir."
      ],
      "formula": "c² = a² + b² − 2ab cos γ",
      "formulaNote": "3 ve 4 birimlik çıtalar 60° açı yaptığında 25 − 12 = 13, 120° açı yaptığında 25 + 12 = 37 elde edersin.",
      "advancedFormula": true
    },
    {
      "heading": "Sayıları ve yüzeyi değiştir",
      "body": "3, 4, 5 bir <strong>Pisagor üçlüsü</strong>. Üç kenar da birer pozitif tam sayı. Her birini ikiyle çarparsan alanların hepsi dört katına çıkar, eşitlik korunur. Peki aynı uzunlukları bir kürenin yüzeyinde yay olarak ölçersen ne olur? Bu kez düzlemdeki kareleri kuramazsın.",
      "more": "Tam sayı üçlülerinden küresel üçgenlere",
      "further": [
        "Ortak böleni 1’den büyük olmayan üçlüler ilkeldir. Aralarında asal, biri tek öteki çift, m > n > 0 tam sayılarını seç. m² − n², 2mn ve m² + n² bir ilkel üçlü verir. m = 2 ve n = 1 ile ilk örneğini bul. Hipotenüsü en çok N olan ilkel üçlülerin sayısının N/(2π) değerine oranı, N büyüdükçe 1’e yaklaşır.",
        "Kürede iki nokta arasındaki en kısa yolu bir büyük çemberin kısa yayı boyunca ölç. Merkezden geçen bir düzlemin küreyi kestiği çember büyüktür. Dik açılı iki yayın karşısındaki üçüncü yay için küresel kosinüs kuralını kullan.",
        "Her yol, merkezde α = 1.000/6.371 ≈ 0,156961 radyanlık açı görür. Bu yaklaşık 8,993° eder. Başlangıçta iki yol dik kesişir. Küresel kosinüs kuralındaki cos 90° çarpanı sıfır olduğu için cos(c/R) = cos²α kalır.",
        "Önce iki kenar yayı arasındaki üçüncü yayın merkez açısını bul. Sonra bu açıyı yarıçapla çarp. c = R · arccos(cos²α) ≈ 1.411,29754 km çıkar. Küçük açılarda aynı hesabı sin²(c/(2R)) = 2 sin²(α/2) − 2 sin⁴(α/2) ile daha duyarlı yapabilirsin.",
        "Düzlemde 1.000√2 ≈ 1.414,21356 km bulurdun. Fark yaklaşık 2,916 km. İlk düzeltmeyi uygula. c² ≈ 2.000.000 − 1.000⁴/(3 · 6.371²) ≈ 1.991.787,724 km². Buradan c ≈ 1.411,30710 km çıkar. Kalan fark yaklaşık 9,56 metre.",
        "İki eş açı için tan A = 1/cos α. Her biri yaklaşık 45,354346° olduğundan toplam 180,708692° çıkar. Açı fazlalığı E ≈ 0,708692° ≈ 0,012369 radyan. Aynı değeri E = 2 arctan(tan²(α/2)) ile bulabilirsin. Yuvarlamadan E ile R²’yi çarp. Alan yaklaşık 502.054 km². Düzlemdeki 500.000 km²’den biraz büyük."
      ],
      "formula": "cos(c/R) = cos(a/R) · cos(b/R)",
      "formulaNote": "R yarıçapı, a, b ve c yay uzunluklarını gösterir. Uzunluğu yarıçapa böldüğünde merkez açısını radyan cinsinden bulursun.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href=\"#menteseli-citalar\">menteşeli çıtalarla</a> kurduğun ölçütü kullan. Sonraki deneylerde sayıların ve yüzeyin değişmesiyle bu ölçütün nerede geçerli kaldığına bak.",
    "experiments": [
      {
        "title": "Aynı çerçevede iki farklı alan",
        "predict": "Dik kenarların toplamı 7 birim kalırken çarpımları azalırsa hipotenüse ait kare büyür mü?",
        "do": "Kanıtlar bölümünde 3–4–5 üçgenini ve ardından a = 2, b = 5 örneğini seç. Yeniden düzenlemeyi oynat. Öklid ve benzer üçgenler yollarında aynı alanların yerini bul.",
        "observe": "Dört üçgenin toplam alanı 24’ten 20’ye inerken geriye kalan alan 25’ten 29’a çıktı. Dış kare 49 birimkare kaldı.",
        "explain": "Üçgenlerin alanları toplamı 4 × ab/2 = 2ab olur. Dış kareden daha az alan çıkardığında geriye daha çok yer kalır.",
        "id": "deney-49-dan-24-cikinca-25-kalir"
      },
      {
        "title": "İki yana açılan menteşe",
        "predict": "Açıyı 90°’den iki yönde de 30° değiştirsen c² hangi yönde artar? İki fark aynı büyüklükte mi?",
        "do": "Kanıtlar bölümünde 3–4–5 ile başla. Önce γ = 60°, sonra γ = 120° seç. c² değerlerini 25 ile karşılaştır.",
        "observe": "60° için 13, 120° için 37 birimkare okursun. Alanlar 25’ten eşit ölçüde uzak. Uzunluklar ise √13 ve √37.",
        "explain": "Kosinüs 60°’de 0,5 ve 120°’de −0,5 olur. Düzeltme terimi aynı büyüklükte kalıp işaret değiştirir. Karekök almak eşit uzaklıkları korumaz.",
        "id": "deney-60-ile-120-arasinda-12-br2"
      },
      {
        "title": "Bir üçlü mü, onun katı mı?",
        "predict": "3, 4, 5 ile 6, 8, 10 aynı biçimde iki üçgen kurar. Yalnızca ilkel üçlüleri sayarsan ikisi de listeye girer mi?",
        "do": "Pisagor üçlülerinde N = 1000 seç. Bütün üçlülerle ilkel üçlüleri karşılaştır. Ardından m = 12, n = 5 örneğini seçip üç sayıyı denetle.",
        "observe": "881 üçlünün 158’i ilkel. 6, 8 ve 10 sayılarının hepsini 2’ye bölebilirsin. 119, 120 ve 169 ise ortak bir çarpanla küçültülemez.",
        "explain": "119² + 120² = 14.161 + 14.400 = 28.561 = 169². Ardı ardına gelen 119 ve 120’nin ortak böleni yalnız 1 olduğundan üçlü ilkeldir.",
        "id": "deney-158-uclu-ve-bir-babil-satiri"
      },
      {
        "title": "Dünya üzerinde iki yol",
        "predict": "Kürede 1.000 km uzunluğunda iki dik yolun uçları arasındaki uzaklığı düzlemde hesaplarsan fazla mı, eksik mi bulursun?",
        "do": "Eğri yüzeyde bölümünde sıfırla. 1.000 km’lik örnekte düzlem hesabını küreyle karşılaştır. Sonra iki kenarı da 10 km yap ve oktantı seç.",
        "observe": "Düzlem hesabı ilk örnekte yaklaşık 2,916 km, ikinci örnekte yaklaşık 2,9 mm fazla verir. Oktantta üç açının her biri 90°.",
        "explain": "Küre üzerinde dik açı kurmakla düzlemdeki alan kanıtının tüm koşullarını sağlamış olmazsın. Kenarlar yarıçapa göre kısaldıkça düzlem hesabı iyi bir yaklaşım olur.",
        "id": "deney-bin-kilometre-2-9160-kilometre-kisa"
      }
    ]
  },
  "wow": [
    {
      "title": "Kilden bir 119, 120, 169",
      "body": "Plimpton 322, Eski Babil döneminden bir kil tablettir; yaygın tarihleme MÖ 1800 dolaylarıdır ve bugün Columbia Üniversitesi'ndedir. Korunan satır 119 ile 169'u yazar; 120 bu ikisinden tamamlanır, 119² + 120² = 28 561 = 169². Sayfada m = 12 ve n = 5 aynı üçlüyü üretir, 14 161 + 14 400 = 28 561. Tabletin ders notu mu, üçgen listesi mi olduğu ise açık bir tartışmadır; sayfa bu tartışmayı çözmez, sayıyı üretir."
    },
    {
      "title": "Bir milletvekilinin yamuğu",
      "body": "1876'da James A. Garfield, henüz ABD Temsilciler Meclisi üyesiyken bir kanıt yayımladı. Beş yıl sonra, 1881'de, başkan oldu. Şekil bir yamuktur: paralel kenarlar a ve b, yükseklik a + b. Alan (a + b)²/2'dir. İçeride iki dik üçgen birer ab/2, hipotenüslerin dik birleştiği üçüncü üçgen c²/2 eder. (a + b)²/2 = ab + c²/2 açılınca a² + b² = c² kalır. Sayfadaki dört üçgenli boşlukla aynı cins bir alan özdeşliğidir; sayfa Garfield'ın yamuğunu çizmez."
    },
    {
      "title": "Dik üçgenin bütün kenarları eşit olabilir mi?",
      "body": "Bir kürede ekvatorun çeyreğini çiz. İki ucundan Kuzey Kutbu’na en kısa yoldan git. Üç kenar da bir büyük çemberin dörtte biri, yani πR/2 uzunluğunda. Üç açı da 90°. Toplamın 180°’yi aşan kısmı π/2 radyan olduğundan alan πR²/2 çıkar. Gerçekten de bu üçgen kürenin sekizde birini kaplar. R = 6.371 km için her kenar yaklaşık 10.008 km. Aynı dik kenarları düzlemde kullansaydın üçüncü kenar yaklaşık 14.153 km olurdu."
    }
  ],
  "worked": {
    "title": "Bir tahtanın köşesini denetle",
    "prompt": "Tahtanın bir köşesinden başlayıp kenarların birinde 5 cm, ötekinde 12 cm işaretledin. Köşe dikse işaretlerin arası kaç santimetre olmalı? Cetvelin 12,8 cm gösterirse ne düşünürsün?",
    "steps": [
      "Dik köşe varsayımıyla iki küçük karenin alanlarını topla. 5² + 12² = 25 + 144 = 169 cm².",
      "Uzunluk için karekök al. 13 × 13 = 169 olduğundan işaretlerin arasını 13 cm beklersin.",
      "Ölçümün 12,8 cm. Uçlar dik konumdakinden daha yakın. İşaretler doğru yerdeyse köşe 90°’den küçük olabilir."
    ],
    "result": "Dik köşede uzaklık 13 cm olur. 2 mm’lik farkı anlamlı saymadan önce cetvelin hassasiyetini ve işaretlerin yerini denetle. Ölçüler kesinse açı dardır."
  },
  "misconceptions": [
    {
      "myth": "Dört kenarı eşit olduğuna göre ortadaki şekil karedir.",
      "truth": "Bir eşkenar dörtgenin de dört kenarı eşittir. Boşluğun köşelerinin dik olduğunu iki dar açının toplamını kullanarak ayrıca göster."
    },
    {
      "myth": "Dik kenarlar tam sayıysa hipotenüs de tam sayıdır.",
      "truth": "Dik kenarlar 2 ve 5 birimse hipotenüs √29 birimdir. 29, ardışık iki tam kare olan 25 ile 36 arasında yer alır."
    },
    {
      "myth": "Çıtaların arasındaki açı darsa üçgenin bütün açıları dardır.",
      "truth": "Uzunlukları 1 ve 5 birim olan çıtaları 60° açıyla aç. Karşıdaki kenarın karesi 21 olur. En uzun kenarın karesi 25 iken öteki iki karenin toplamı 22 olduğundan en büyük açı geniştir."
    }
  ],
  "glossary": [
    {
      "term": "Hipotenüs",
      "definition": "Dik açının karşısındaki kenar; sayfada A ile B'nin koordinatları arasındaki uzaklık c."
    },
    {
      "term": "Karşıt teorem",
      "definition": "c² = a² + b² ise bu kenarların arasındaki açının 90° olduğunu söyleyen önerme; Öklid'in I.48'i."
    },
    {
      "term": "İlkel üçlü",
      "definition": "a, b, c'nin 1'den büyük ortak böleni olmayan pozitif tam sayı çözümü; her üçlü bir ilkel üçlünün k katıdır."
    },
    {
      "term": "Kayma",
      "definition": "Tabanı ve yüksekliği sabit tuttuğu için paralelkenarın alanını değiştirmeyen dönüşüm; Jacobi determinantı 1'dir."
    },
    {
      "term": "Geometrik ortalama",
      "definition": "İki pozitif sayının çarpımının karekökü; dik kenar, hipotenüs ile bitişik parçanın geometrik ortasıdır."
    },
    {
      "term": "Küresel fazlalık",
      "definition": "Küresel üçgende açıların toplamının π radyandan farkı; Girard'a göre alan bölü R²'ye eşittir."
    },
    {
      "term": "Büyük çember",
      "definition": "Kürenin merkezinden geçen bir düzlemin küreyle arakesiti; iki nokta arasındaki en kısa yol onun yayıdır."
    },
    {
      "term": "Jeodezik",
      "definition": "Bir yüzeyin üstünde iki noktayı birleştiren, yerel olarak en kısa eğri; kürede büyük çember yayına denk gelir."
    }
  ],
  "bridge": {
    "body": [
      "Düzlemde dik iki adımın karşısındaki uzaklığın karesi, adımların kareleri toplamıdır. Üç boyutta bir kutunun önce taban köşegenini, sonra bu köşegenle yüksekliğin oluşturduğu dik üçgenin hipotenüsünü bul. Üç kenarın karelerini toplarsın. Aynı işlem n boyutlu birim küpün köşegeninin √n olduğunu gösterir.",
      "Küredeki küçük bir dik üçgen için c² ≈ a² + b² − a²b²/(3R²) yaklaşımını kullanabilirsin. Bu ilk düzeltme iki uzunluk da yarıya indiğinde on altıda bire iner. Uzunluk farkını bulurken karelerin farkını iki uzunluğun toplamına böl. Böylece uzunluktaki fark yaklaşık sekizde bire düşer."
    ],
    "topics": [
      "İç çarpım",
      "Küresel geometri",
      "Benzerlik ve alan"
    ]
  },
  "quiz": [
    {
      "question": "Kenarları 6 ve 8 birim olan iki karenin toplam alanına eşit karenin kenarı kaç birimdir?",
      "options": [
        "14 birim",
        "10 birim",
        "100 birim"
      ],
      "answer": 1,
      "explanation": "36 + 64 = 100 birimkare. Karenin kenarı √100 = 10 birim."
    },
    {
      "question": "7 ve 24 birimlik iki çıtanın serbest uçları arasında 26 birim var. Menteşedeki açı nasıl bir açıdır?",
      "options": [
        "Dar açı",
        "Dik açı",
        "Geniş açı"
      ],
      "answer": 2,
      "explanation": "7² + 24² = 625 = 25². Uçlar dik konumdakinden 1 birim daha uzak. Açı 90°’yi geçti."
    },
    {
      "question": "Ekvatorun dörtte birini ve bu yayın iki ucundan Kuzey Kutbu’na giden meridyen parçalarını birleştirirsen açıların toplamı kaç olur?",
      "options": [
        "270°",
        "180°",
        "360°"
      ],
      "answer": 0,
      "explanation": "Meridyenler ekvatoru dik keser. İki meridyen de kutupta birbirine dik. Üç dik açı toplam 270° eder. Düzlem varsayımı burada geçerli değildir."
    }
  ],
  "next": [
    {
      "href": "vektorler.html",
      "title": "Vektörler: Bileşenler, Çarpımlar ve Bağıl Hareket",
      "why": "Bir okun boyu √(x² + y²)'dir; aradaki açı kosinüs teoremiyle dolar. Dik oklarda cos 90° = 0 olduğu için çapraz terim düşer."
    },
    {
      "href": "birim-cember.html",
      "title": "Birim Çember",
      "why": "cos γ ve sin γ, yarıçapı 1 olan çemberdeki noktanın iki koordinatıdır. Buradaki cos 60° = 1/2 ve cos 120° = −1/2 orada okunur."
    },
    {
      "href": "konik-kesitler.html",
      "title": "Konik Kesitler",
      "why": "Üçlüler grafiğindeki isteğe bağlı eğriler, odağı başlangıçta olan parabollerdir. Konik sayfası parabolü, elipsi ve hiperbolü tek bir dışmerkezlikle kurar."
    },
    {
      "href": "gorelilik-uzayzaman.html",
      "title": "Özel Görelilik",
      "why": "Işık saati bir dik üçgendir; ayrıntı o sayfadadır. Buradaki küresel üçgen ise düz uzay bitince açılar toplamının neden 180°'de kalmadığını gösterir."
    }
  ],
  "sources": [
    {
      "title": "Vikipedi · Pisagor teoremi",
      "url": "https://tr.wikipedia.org/wiki/Pisagor_teoremi",
      "note": "Teorem, karşıtı ve Öklid I'deki yeri; Türkçe genel çerçeve."
    },
    {
      "title": "Wikipedia · Plimpton 322",
      "url": "https://en.wikipedia.org/wiki/Plimpton_322",
      "note": "Eski Babil tableti: korunan satırda kısa kenar ve köşegen yazılıdır, uzun kenar onlardan tamamlanır; tabletin amacı tartışmalıdır (İngilizce)."
    },
    {
      "title": "Wikipedia · Pythagorean triple",
      "url": "https://en.wikipedia.org/wiki/Pythagorean_triple",
      "note": "Öklid'in (m, n) formülü ve ilkel üçlünün koşulları. Hipotenüs sayımının ana terimi N/(2π), Lehmer 1900'dür (İngilizce)."
    },
    {
      "title": "MathWorld · Spherical Trigonometry",
      "url": "https://mathworld.wolfram.com/SphericalTrigonometry.html",
      "note": "Küresel kosinüs kuralı, dik üçgen bağıntıları ve açı fazlalığı (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "3 ve 4": {
      "at": 520,
      "question": "Sağdaki düzende sol üstte birleşen iki üçgen tepsinin kaç birimkaresini kapattı?",
      "description": "İki üçgenin en uzun kenarları çakıştı. Dört sıra ve üç sütunluk dikdörtgen 12 birimkare kaplıyor."
    },
    "2 ve 5": {
      "at": 520,
      "question": "Bu kez dikdörtgenin çevresi yine 14 birim. Alanı da 12 birimkare kaldı mı?",
      "description": "Sol üstteki iki üçgen 2 × 5 boyutunda bir dikdörtgen kurdu. Alanı 10 birimkare. Diğer çift de aynı alanı kaplar."
    }
  },
  "reading": {
    "question": "Bir kare boşluk mu daha büyük, iki kare boşluk mu?",
    "intro": "İki eş kare tepsiye dörder tane üçgen kurabiye dizdin. Kurabiyelerin hepsi aynı boyda ve dik üçgen biçiminde. Bir tepside ortada tek kare boşluk kaldı. Ötekinde karşılıklı köşelerde iki kare boşluk var. Hangi tepside daha çok yer kaldı?",
    "lens": "Soldaki şekil yerinde kalsın. Sağda ilk üçgen kayıp durduğunda hangi iki parça bir dikdörtgen oluşturuyor? Sonra öbür ikisini izle.",
    "practice": "Dik açıyı uzaklıktan tanı",
    "takeaway": "Tepsinin alanından aynı dört üçgeni çıkardığında boşlukların toplam alanı değişmez. Düzlemde c² = a² + b² eşitliği, a ile b arasındaki açının dik olduğunu da gösterir. Kenarı arıyorsan karekök al."
  }
};
