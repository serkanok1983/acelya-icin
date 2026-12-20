window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birim-cember"] = {
  "slug": "birim-cember",
  "title": "Birim Çember: Dönen Bir Noktanın Gölgeleri",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir kabinin yerini yalnız yüksekliğinden kestir. Çemberde iki yönü izle, sinüs ve kosinüsün işaretlerini ve dönmenin nasıl bir dalgaya dönüştüğünü gör.",
  "hook": "Dönme dolapta aynı yüksekliğe iki kez gelir misin? Sağ uçtan başlayıp yukarı doğru dönüyorsun. Bir arkadaşın yalnızca yerden yüksekliğini ölçüyor. Senin yükselmekte mi, alçalmakta mı olduğunu tek bir ölçümden anlayabilir mi? Önce merkeze göre sağını, solunu ve yüksekliğini ayrı ayrı izle.",
  "predict": "Seçtiğin yönde 120° döndüğünde parlak nokta merkezin hangi tarafında kalır? Yatay ve düşey koordinatlarından hangisinin işareti içi boş halkanınkinden farklı olur?",
  "transfer": {
    "prompt": "Bir dönme dolabın iki kabini, merkezin düşey doğrultusuna göre birbirinin ayna görüntüsü. Birim çemberde bunlardan biri 35° konumundaysa ötekinin açısı ve koordinatları nasıl bulunur?",
    "answer": "Yatay eksenin sağ ucundan saat yönünün tersine ölçtüğünde ikinci açı 180° − 35° = 145° olur. Kabinler aynı yükseklikte olduğundan sinüsleri eşittir. Yatay uzaklıkların yönleri ters olduğu için kosinüslerinin işaretleri farklıdır."
  },
  "bigIdea": "Çemberin merkezini başlangıç, yarıçapını birim al. Bir noktanın yatay koordinatına <strong>kosinüs</strong>, düşey koordinatına <strong>sinüs</strong> deriz. İkisini birlikte bilirsen noktanın yerini bulursun.",
  "story": [
    "İki kabinin arasına gergin bir ip çek. Çember üzerinde iki noktayı birleştiren bu doğru parçasına <strong>kiriş</strong> denir. Merkezden ipin ortasına giden çizgi iki eş dik üçgen oluşturur. Kirişin gördüğü merkez açı α ise üçgenlerin her birinde merkezdeki açı α/2 olur. Birim çemberde ipin yarı uzunluğu sin(α/2), tamamı 2 sin(α/2) kadardır. Şimdi bir kiriş tablosundan sinüsleri nasıl okuyabileceğini biliyorsun. İlk kiriş tablosunu İznik’te doğan Hipparkos’un hazırladığı kabul edilir. Bu tablo kayıp. Batlamyus’un <em>Almagest</em> adlı eserindeki 360 satırlık tabloysa günümüze ulaştı. Çapı 120 birim seçen Batlamyus, her yarım derece için kiriş uzunluğunu verdi. Bir derecelik yayı ele al. Tablodaki değeri bugünkü ondalık gösterime çevirince 1,047222, hesap makinesinde 120 sin(0,5°) yazınca yaklaşık 1,047184 bulursun. Aradaki fark bir birimin on binde birinden bile küçük.",
    "Dönme dolabın önünde iki gözlemci olduğunu düşün. İlki kabinin her saniye hangi yükseklikte olduğunu kâğıda işaretliyor. İkincisi aynı anlarda merkeze göre ne kadar sağda ya da solda olduğunu yazıyor. Dolap sabit hızla dönünce iki çizgi de aynı biçimi alır. Birini diğerinin üzerine getirmek için kâğıdı hangi yönde, ne kadar kaydırmalısın?",
    "Sağ uçta yatay koordinat en büyük değerini alır. Saat yönünün tersine çeyrek tur sonra en büyük değerini alan bu kez yüksekliktir. Bir tur 40 saniye sürüyorsa ilk gözlemcinin tepe noktası ikinci gözlemcininkinden 10 saniye sonra gelir. Trigonometride bu kaymayı açıyla ifade etmek, farklı hızlarda dönen dolapların hareketlerini karşılaştırmayı kolaylaştırır."
  ],
  "core": [
    {
      "heading": "Açıyı bir noktaya dönüştür",
      "body": "Sağ ucu 0° seç. Saat yönünün tersine dönüşleri pozitif, saat yönündekileri negatif say. Her iki yönde de 60° dönersen merkezin sağında kalırsın. Yukarıya giden noktanın sinüsü pozitif, aşağıya gideninki negatiftir. Açıyı θ harfiyle gösteriyoruz.",
      "more": "Dik üçgen çemberde nerede?",
      "further": [
        "Noktadan yatay eksene bir dik indir. Dik kenar uzunlukları, koordinatların işaretlerini kaldırdığında elde ettiğin sayılardır. Hipotenüs yarıçaptır. Pisagor teoreminden x² + y² = 1 çıkar.",
        "Çemberi büyüttüğünde gerçek uzunluklar değişir. Konumu birim çembere taşımak için merkeze göre ölçtüğün her iki bileşeni de yarıçapa böl."
      ],
      "formula": "x = cos θ,  y = sin θ,  x² + y² = 1",
      "formulaNote": "Üst uçta koordinatlar (0, 1), sol uçta (−1, 0), alt uçta (0, −1) olur.",
      "advancedFormula": false
    },
    {
      "heading": "Bir ölçümle kaç konum bulunur?",
      "body": "Çemberi yatay bir doğruyla kes. Doğru iki noktadan geçiyorsa yükseklikleri aynı, yatay koordinatları birbirinin ters işaretlisidir. Örneğin 30° ile 150° konumlarında sinüs 1/2 olur. Doğru en üstte veya en altta çembere tek noktada değer.",
      "more": "Bir yansıma ile bir dönmeyi ayır",
      "further": [
        "Düşey eksene göre yansıma (x, y) noktasını (−x, y) konumuna götürür. Saat yönünün tersine çeyrek tur dönüş ise (−y, x) verir. İlkinde yükseklik aynı kalır, ikincisinde önceki yatay koordinat yeni yükseklik olur.",
        "Noktaya uzanan doğrunun eğimi y/x, yani tan θ’dır. Üst ve alt uçlarda x = 0 olduğu için bu oran tanımsızdır."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Çemberden dalgaya",
      "body": "Dolap sabit hızla dönerken her saniye bir nokta koy. Sağa doğru geçen zamanı, yukarı doğru merkezden yüksekliği işaretle. Tepede yükseklik yavaş, orta çizgiyi geçerken hızlı değişir. Bir turda sinüs dalgasının bir dönemi tamamlanır.",
      "more": "Radyan neden hesapları kısaltır?",
      "further": [
        "Yay uzunluğunu yarıçapa bölersen açının radyan cinsinden ölçüsünü bulursun. Tam tur 2π radyan, çeyrek tur π/2 radyandır. Birim çemberde açı ile yayın uzunluğu aynı sayıyla ifade edilir.",
        "Sıfır yakınında küçük bir yayın uzunluğu ile düşey yükseliş birbirine çok yaklaşır. Açı radyan cinsindeyken sin h / h oranı 1’e yaklaşır. Derece cinsinden 1° = π/180 radyan olduğundan dereceyle çizilen sinüsün başlangıç eğimi π/180 olur."
      ],
      "formula": "s = rθ",
      "formulaNote": "Yay uzunluğu s, yarıçap r ve radyan cinsinden açı θ ile ölçülür.",
      "advancedFormula": true
    },
    {
      "heading": "İki hareketi tek okta birleştir",
      "body": "Aynı hızla dönen iki oku düşün. Biri sağa doğru 3, öteki yukarı doğru 4 birimden başlasın. Uç uca eklediklerinde oluşan okun boyu 5’tir. Birlikte döndüklerinde bu boy değişmez. Düşey hareketlerin toplamı da genliği 5 olan tek bir dalga verir.",
      "more": "Toplama formülünü oklardan çıkar",
      "further": [
        "Yatay birim oku θ kadar döndürürsen bileşenleri (cos θ, sin θ) olur. Düşey birim ok hep çeyrek tur ileridedir. Onun bileşenleri (−sin θ, cos θ) olur. Bu iki sütun dönme matrisini kurar.",
        "Düşey bileşenleri topla. 3 sin θ + 4 cos θ elde edersin. Bu toplamı, başlangıç açısını değiştirdiğin tek bir sinüsle yazabilirsin."
      ],
      "formula": "3 sin θ + 4 cos θ = 5 sin(θ + φ)",
      "formulaNote": "Başlangıç açısı φ için cos φ = 3/5 ve sin φ = 4/5. Bu yüzden φ yaklaşık 53,13° olur.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href=\"#kabin-yuksekligi\">Kabin deneyinde</a> bulduğun iki konumdan birini seç. Aşağıdaki deneylerde yön, çeyrek tur, ölçüm hatası ve hesaplama adımlarını sırayla değiştir.",
    "experiments": [
      {
        "title": "Bir çeyrek tur sonra",
        "predict": "Saat yönünün tersine çeyrek tur dönünce eski yatay koordinatın hangi koordinata dönüşeceğini tahmin et. İşareti korunur mu?",
        "do": "Birim çemberde 30°’yi seç ve kosinüsü not et. Açıyı 90° artırıp sinüsü oku. Sonra 60° ile 120°’nin yüksekliklerini karşılaştır.",
        "observe": "İlk konumda x ≈ 0,866. Çeyrek turdan sonra y ≈ 0,866. Hem 60°’de hem 120°’de yükseklik √3/2, yatay koordinatlar ise sırasıyla 1/2 ve −1/2.",
        "explain": "Çeyrek tur dönüşte sağa uzanan bileşen yukarıya döner. Aynı yükseklikte karşı tarafa geçmek ise düşey eksene göre yansımadır.",
        "id": "deney-ceyrek-tur-ileri-sin-90-cos"
      },
      {
        "title": "Düşey bir doğrunun eğimi",
        "predict": "Açı 90°’yi geçerken tanjantın işareti değişir mi? Tam 90°’de sonlu bir değer bekliyor musun?",
        "do": "Derece biriminde açı kutusuna sırayla 89, 89.9, 90 ve 90.1 yaz. Her seferinde Enter tuşuna bas. Kosinüsü ve tanjantı birlikte oku.",
        "observe": "Tanjant yaklaşık 57,3’ten 573’e çıkar. Tam 90°’de tanımsızdır. 90,1°’de yaklaşık −573 olur.",
        "explain": "Sinüs pozitif kalır. Kosinüs artıdan eksiye geçer ve tam 90°’de sıfır olur. Bu yüzden y/x oranına tek bir sonsuzluk değeri veremezsin.",
        "id": "deney-tan-90-sonsuz-mu"
      },
      {
        "title": "En yüksek örnek güvenilir mi?",
        "predict": "Bir dalgaya rastgele ölçüm hatası eklendiğinde yalnız tepeye bakmakla bütün örnekleri kullanmak aynı sonucu verir mi?",
        "do": "Dalgalar ve faz bölümünü sıfırla. A = 3 ve B = 4 iken genliği oku. Ölçüm gürültüsünü 0.3 yap. 200 denemenin ortalamasını 24 ve 72 örnek için karşılaştır.",
        "observe": "Kuramsal genlik 5. Bu denemelerde tepe yönteminin ortalama sapması yaklaşık +0,18’den +0,37’ye çıktı. En küçük kareler yönteminin ortalama sapması sıfıra yakın kaldı.",
        "explain": "En büyük ölçümü seçtiğinde yukarı yönlü hatayı da seçme olasılığın artar. En küçük kareler yöntemi bilinen frekanstaki dalgayı bütün ölçümlere uydurur.",
        "id": "deney-gurultude-genlik-tepeye-mi-bakmali-butun-orneklere-mi"
      },
      {
        "title": "Hesap makinesi hedefi aşarsa",
        "predict": "Dönüş adımlarını küçültmek her adımda hedefe daha çok yaklaşacağın anlamına gelir mi?",
        "do": "Hesap makinesinde CORDIC görünümünü seç. 30° hedefiyle adım sayısını 3 yap. Bir adım ilerleyip hataya bak. Ardından 8 ve 16 adımı karşılaştır.",
        "observe": "Uç noktalar arasındaki hata 3 adımda yaklaşık 0,043 iken 4 adımda 0,081’e çıkar. 8 adımda 0,0046 ve 16 adımda yaklaşık 0,000015 olur.",
        "explain": "CORDIC her adımda yönünü seçebildiğin sabit büyüklükte bir dönüş uygular. Kalan açı bir sonraki dönüşten küçükse hedefi yeniden aşabilirsin. Derinleş bölümünde ilk üç dönüşün hesabını bulabilirsin.",
        "id": "deney-cordic-her-adim-bir-bit-mi"
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı yüksekliğe ikinci kez ne zaman gelirsin?",
      "body": "Bir tur 36 saniye sürsün. En sağdan saatin tersi yönde başlayınca saniyede 10° dönersin. 30° konumuna 3. saniyede, 150° konumuna 15. saniyede geldin. Aralık 12 saniye. Bir sonraki 30° için 39. saniyeyi beklemen gerekiyor. Bu kez aralık 24 saniye."
    },
    {
      "title": "Yarım turdaki iki kabin",
      "body": "Birbirine tam karşılıklı iki kabinin koordinatları ters işaretlidir. Merkezin yerden yüksekliği 12 m ise bir kabin 17 m yüksekliğe geldiğinde karşısındaki 7 m yüksekliğe gelir. Dolap döndükçe bu iki yüksekliğin toplamı 24 m kalır."
    },
    {
      "title": "30° için ilk üç küçük dönüş",
      "body": "CORDIC yönteminde 45° dönünce 15° fazla gittin. Yaklaşık 26,565° geri dönersen bu kez 11,565° eksik kalırsın. Şimdi 14,036° ileri git. 32,471°’ye ulaştın. Son açı ile hedef arasında yaklaşık 2,471° var."
    }
  ],
  "worked": {
    "title": "Alçalan kabin nerede?",
    "prompt": "Yarıçapı 5 m olan dönme dolabın merkezi yerden 7 m yüksekte. Dolap saat yönünün tersine dönüyor. İnişteki kabin yerden 10 m yüksekteyken merkezin kaç metre sağında ya da solundadır?",
    "steps": [
      "Yerden ölçülen yükseklikten merkezinkini çıkar. Kabin 10 − 7 = 3 m yukarıda. Yarıçapa bölünce sinüs 3/5 = 0,6 olur.",
      "Yatay koordinatın karesi 1 − 0,6² = 0,64. İki seçenek var. Kosinüs 0,8 ya da −0,8 olabilir.",
      "Sağ taraftaki kabin yükselir, soldaki alçalır. İnişte olduğumuz için yatay koordinat −0,8 olur. Metreye dönmek için yarıçapla çarp."
    ],
    "result": "Kabin, merkezden geçen düşey doğrunun 4 m solundadır. Yalnızca yükseklik verilseydi 4 m sağdaki konum da mümkün olurdu."
  },
  "misconceptions": [
    {
      "myth": "Yüksekliği biliyorsam açıyı da tek başına bulabilirim.",
      "truth": "Bir tur içinde 30° ve 150° aynı sinüsü verir. Yatay konumun işareti bu iki açıyı ayırır."
    },
    {
      "myth": "Negatif açı sağa doğru hareket demektir.",
      "truth": "Eksi işareti saat yönünde dönüşü belirtir. −120° konumunda hem yatay hem düşey koordinat negatiftir."
    },
    {
      "myth": "Bir kabin en yüksek noktaya geldiğinde durur.",
      "truth": "Tam o anda düşey hızı sıfırdır. Dolap sabit hızla dönüyorsa kabinin yatay hızı o anda en büyük değerine ulaşır."
    }
  ],
  "glossary": [
    {
      "term": "Birim çember",
      "definition": "Merkezi orijinde, yarıçapı 1 olan çember, x² + y² = 1; θ açısının noktası (cos θ, sin θ)'dır."
    },
    {
      "term": "Radyan",
      "definition": "Yarıçapı 1 olan çemberde uzunluğu 1 olan yayı gören merkez açı; tam tur 2π rad, 1 rad ≈ 57.2958°."
    },
    {
      "term": "Referans açı (θ′)",
      "definition": "θ'nın son kolunun x ekseniyle yaptığı 0°–90° arasındaki açı; trigonometrik değerlerin büyüklüğünü verir, işaretini bölge belirler."
    },
    {
      "term": "Kiriş",
      "definition": "Bir çemberin iki noktasını birleştiren doğru parçası; yarıçapı 1 olan çemberde α yayının kirişi 2 sin(α/2)'dir."
    },
    {
      "term": "Dönme matrisi R(θ)",
      "definition": "Düzlemi orijin çevresinde θ kadar döndüren [cos θ −sin θ; sin θ cos θ] matrisi; determinantı 1'dir ve R(α)R(β) = R(α + β)."
    },
    {
      "term": "Fazör",
      "definition": "Bir sinüs dalgasını temsil eden dönen ok; boyu genliği, başlangıç açısı fazı verir ve aynı frekanstaki dalgalar oklar gibi toplanır."
    },
    {
      "term": "En küçük kareler",
      "definition": "Modelin parametrelerini, ölçümlerden farkların kareleri toplamı en küçük olacak biçimde seçen kestirim yöntemi."
    },
    {
      "term": "CORDIC",
      "definition": "Bir vektörü ±arctan 2⁻ᵏ açılarıyla döndürerek yalnız toplama, kaydırma ve küçük bir tabloyla sin ve cos hesaplayan algoritma (Volder, 1959)."
    }
  ],
  "bridge": {
    "body": [
      "CORDIC yönteminde k numaralı adımda arctan(2⁻ᵏ) kadar dönersin. Kalan açı sıfır ya da pozitifse d = 1, negatifse d = −1 seç. Yeni koordinatları eski x ve y değerleriyle eş zamanlı hesapla. Yeni x = x − d·2⁻ᵏy, yeni y = y + d·2⁻ᵏx. Okun boyu her adımda √(1 + 2⁻²ᵏ) katına çıkar. Başlangıçta bu çarpanların çarpımına bölersen sonda okun boyu tekrar 1 olur.",
      "30° hedefi için üç adımda başlangıç vektörü yaklaşık (0,613572, 0) olur. Önce 45° ileri, sonra yaklaşık 26,565° geri, son olarak 14,036° ileri dön. Elde edilen yatay ve düşey koordinatlar yaklaşık 0,843661 ve 0,536875. Hedef noktaya düz uzaklık bir kiriş uzunluğudur. İki açı arasındaki fark z ise bu uzunluk 2|sin(z/2)|, burada yaklaşık 0,0431 birimdir."
    ],
    "topics": [
      "Dönme matrisi",
      "Kiriş uzunluğu",
      "CORDIC algoritması"
    ]
  },
  "quiz": [
    {
      "question": "Bir kabin birim çemberin sol yarısında. Sinüsü 0,6 ise kosinüsü hangisidir?",
      "options": [
        "0,8",
        "−0,8",
        "−0,6"
      ],
      "answer": 1,
      "explanation": "x² = 1 − 0,36 = 0,64. Merkezin solunda x negatiftir. Bu yüzden x = −0,8."
    },
    {
      "question": "60° konumundaki noktayla aynı yükseklikte, fakat karşı taraftaki nokta hangi açıdadır?",
      "options": [
        "120°",
        "300°",
        "240°"
      ],
      "answer": 0,
      "explanation": "180° − 60° = 120°. Düşey eksene göre yansıma sinüsü korur. 300° ise yatay eksene göre yansımadır."
    },
    {
      "question": "Yarıçapı 10 m olan bir dolapta bir kabin çeyrek tur dönerken kaç metre yol alır?",
      "options": [
        "10 m",
        "10π m",
        "5π m"
      ],
      "answer": 2,
      "explanation": "Çeyrek tur π/2 radyandır. Yarıçapla çarptığında yay uzunluğu 10 × π/2 = 5π metre olur."
    }
  ],
  "next": [
    {
      "href": "karmasik-sayilar.html",
      "title": "Karmaşık Sayılar",
      "why": "Dönmenin cebiri: cos θ + i sin θ ile çarpmak düzlemi θ kadar döndürür ve toplama formülleri iki karmaşık sayının çarpımından tek satırda çıkar. Euler serisinin kısmi toplamlarının çemberdeki noktaya nasıl sarıldığını orada izle."
    },
    {
      "href": "matris-donusumleri.html",
      "title": "Matris Dönüşümleri: Düzlemi Dört Sayıyla Yeniden Çizmek",
      "why": "Hazır dönüşüm menüsünden Dönme'yi seç, açı kaydırıcısıyla evi döndür: determinant hep 1 kalır. Özvektörler sekmesine [0 −1; 1 0] yaz; 90°'de hiçbir doğrultu yerinde kalmaz, özdeğerler ±i çıkar."
    },
    {
      "href": "alternatif-akim.html",
      "title": "Alternatif Akım: Fazörler",
      "why": "Buradaki fazör toplamı bir devrede: Fazör diyagramında bobinin gerilimi akımdan 90° önde, kondansatörünki 90° geride döner ve üçünün toplamı kaynak gerilimini verir."
    },
    {
      "href": "taylor-serisi.html",
      "title": "Taylor Serisi",
      "why": "Bugünkü kütüphanelerin CORDIC yerine çoğunlukla seçtiği yol: sin ve cos'u polinomla yaklaşık; hatanın derece arttıkça nasıl eridiğini ve Lagrange sınırını ölç."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Calculus Volume 1, §3.5 Derivatives of Trigonometric Functions",
      "url": "https://openstax.org/books/calculus-volume-1/pages/3-5-derivatives-of-trigonometric-functions",
      "note": "Sinüs ve kosinüsün türevleri. Kanıt, limitler bölümündeki sin h / h → 1 limitini kullanır ve açıyı radyan kabul eder (İngilizce, açık ders kitabı)."
    },
    {
      "title": "Wikipedia · CORDIC",
      "url": "https://en.wikipedia.org/wiki/CORDIC",
      "note": "Volder'in 1956'daki Convair raporu ve B-58, 1959 yayını, Walther'in 1971'deki birleşik CORDIC'i, HP-35, Ay aracı ve Intel 8087; kazanç K (İngilizce)."
    },
    {
      "title": "Wikipedia · Ptolemy's table of chords",
      "url": "https://en.wikipedia.org/wiki/Ptolemy%27s_table_of_chords",
      "note": "Almagest'teki yarım derecelik kiriş tablosu, altmışlık yazım, Batlamyus teoremi ve 1°'nin kirişinin bir eşitsizlikle bulunuşu (İngilizce)."
    },
    {
      "title": "Wikipedia · Radian",
      "url": "https://en.wikipedia.org/wiki/Radian",
      "note": "Tanım, analizdeki rolü ve tarihçe: sözcüğün 1873'te basılması, SI'daki 1960 ve 1995 kararları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Saat yönünün tersi": {
      "at": 500,
      "question": "Parlak nokta 60° döndü. Hangisi halkanınkiyle aynı, yatay konum mu yükseklik mi?",
      "description": "İkisi de merkezin 0,5 birim sağında. Parlak nokta yaklaşık 0,866 birim yukarıda, halka aynı miktarda aşağıda."
    },
    "Saat yönü": {
      "at": 750,
      "question": "Açı −90° olduğunda sarı çizgi neden kayboldu? Düşey çizginin boyu ne kadar?",
      "description": "Parlak nokta tam altta. Yatay koordinat sıfır, düşey koordinat −1. Merkezle nokta arasındaki düşey uzaklık bir yarıçap."
    }
  },
  "reading": {
    "question": "Dönme dolapta aynı yüksekliğe iki kez gelir misin?",
    "intro": "Sağ uçtan başlayıp yukarı doğru dönüyorsun. Bir arkadaşın yalnızca yerden yüksekliğini ölçüyor. Senin yükselmekte mi, alçalmakta mı olduğunu tek bir ölçümden anlayabilir mi? Önce merkeze göre sağını, solunu ve yüksekliğini ayrı ayrı izle.",
    "lens": "Parlak nokta kabinin, içi boş halka ters yönde dönen eşinin yerini gösteriyor. Sarı yatay çizgiyi takip et. İki nokta ne zaman merkezin soluna geçiyor?",
    "practice": "Yükseklikten konumu bul",
    "takeaway": "Sinüs, merkeze göre düşey konumu verir. Aynı yükseklikteki iki noktayı kosinüsün işareti ayırır. Dönüş yönünü de biliyorsan hangi kabinin yükseldiğini söyleyebilirsin."
  }
};
