window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["donme-dinamigi-ve-acisal-momentum"] = {
  "slug": "donme-dinamigi-ve-acisal-momentum",
  "title": "Dönme Dinamiği ve Açısal Momentum: Yuvarlanma ve Korunum",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki ağırlığı merkeze çekerek dönüş hızını değiştir. Ardından yokuşta bir halka ile silindiri yarıştır ve iki disk kenetlenince enerjinin izini sür.",
  "hook": "Bir gösteride patenci kollarını açıyor, ağır ağır bir tur atıyor. Kollarını toplayınca ikinci turunu ilkinden çok daha kısa sürede tamamlıyor. Peki onu kim hızlandırdı?",
  "predict": "Kütleler içeri çekildiğinde platform ilk hızının kaç katıyla döner?",
  "transfer": {
    "prompt": "Bir uydu, dönme ekseninden uzağa doğru iki panel açıyor. Dış tork önemsiz. Paneller açılınca eylemsizlik momenti üç katına çıkıyor. Başta 8 saniye süren bir turun yeni süresini ve dönme enerjisindeki değişimi açıkla.",
    "answer": "Açısal momentum sabit kaldığından eylemsizlik momenti üç katına çıkınca açısal hız üçte bire iner. Aynı açıyı taramak üç kat uzun sürer, bir tur 24 saniye alır. Dönme enerjisi de üçte bire iner. Geri kalan enerjinin nereye aktarıldığını öğrenmek için panelleri açan mekanizmayı incelemek gerekir."
  },
  "bigIdea": "Bir kütleyi eksenden iki kat uzağa taşırsan dönmeyi değiştirmeye karşı gösterdiği direnç dört katına çıkar. Eksene doğru çektiğinde ise aynı açısal momentumu daha yüksek bir dönüş hızıyla taşıyabilir.",
  "story": [
    "Elinde uçlarında iki boncuk olan hafif bir çubuk var. Çubuğu ortasından döndürüyorsun. Bir çeyrek turda boncuğun izlediği yolu hayal et. Boncuğu eksenden iki kat uzağa koyarsan aynı sürede iki kat uzun bir yay çizmesi gerekir.",
    "Bu çeyrek turu yine aynı sürede ve sabit hızla atarsa boncuğun sürati iki katına, hareket enerjisi dört katına çıkar. Uzaklığın karesi işte buradan gelir. İki denemede aynı hızı dayatmayı bıraktığında başka bir soruya geçersin. Sisteme dışarıdan tork etki etmiyorsa hangi hızla dönecek?"
  ],
  "core": [
    {
      "heading": "Eksenin yerini işaretle",
      "body": "Dönme ekseninden <em>r</em> kadar uzaktaki <em>m</em> kütlesinin katkısı <strong>mr²</strong> kadardır. Parçaların katkılarını topladığında <strong>eylemsizlik momentini</strong> (I) bulursun. Eksen değişince toplam da değişebilir.",
      "more": "Eksen kapının kenarındaysa",
      "further": "Kütlesi m olan düzgün bir levhayı önce ortasından geçen düşey bir eksen, sonra menteşe çevresinde döndür. Eksenler arasındaki uzaklık d ise ikinci eylemsizlik momenti ilkinden md² kadar büyüktür. Buna paralel eksen teoremi denir.",
      "formula": "I = Σ mᵢrᵢ²   ·   I = I<sub>merkez</sub> + md²",
      "formulaNote": "rᵢ, parçanın eksene dik uzaklığıdır. I birimi kg·m².",
      "advancedFormula": true
    },
    {
      "heading": "Dışarıdan kim döndürüyor?",
      "body": "Açısal hız (ω), birim zamanda taranan açıdır. Aynı eksene göre net dış tork, yani kuvvetlerin dışarıdan uyguladığı toplam döndürme etkisi sıfırsa <strong>açısal momentum</strong> L = Iω değişmez. I küçüldüğünde ω büyür.",
      "more": "Ek enerjinin kaynağını bul",
      "further": "Dönme enerjisini L cinsinden yazarsan sabit L için enerjiyle eylemsizlik momentinin ters orantılı olduğunu görürsün. Ağırlıkları içeri çekerken patencinin kasları iş yapar. Patencinin kimyasal enerjisinin bir bölümü dönme enerjisine dönüşür.",
      "formula": "K = ½Iω² = L²/(2I)",
      "formulaNote": "Açısal hız rad/s, enerji joule cinsinden ölçülür.",
      "advancedFormula": true
    },
    {
      "heading": "Yokuşta enerji nasıl paylaşılır?",
      "body": "Kaymadan yuvarlanan tekerleğin merkezi ilerlerken tekerlek döner. Aynı yükseklikten bırakılan iki cisimden kütlesi dış çepere daha yakın olan, kazandığı enerjinin daha büyük payını dönmeye ayırır. Merkezinin hızı daha düşük kalır.",
      "more": "Yarışın hesabını aç",
      "further": "Şekil katsayısı c = I/(mR²) ince halkada 1, düzgün dolu silindirde 1/2, düzgün dolu kürede 2/5 olur. Temas noktası kaymadığı için merkezin hızı v = ωR. Enerjiyi öteleme ve dönme paylarına ayırırsan mgh = ½mv²(1 + c) elde edersin. Burada g yerçekimi ivmesi, h düşülen yükseklik.",
      "formula": "a = g sin θ / (1 + c)   ·   v² = 2gh / (1 + c)",
      "formulaNote": "θ eğim açısıdır. Durgun başlayan cisimlerde kayma ve yuvarlanma direnci yok sayılır.",
      "advancedFormula": true
    },
    {
      "heading": "İki disk tek hızda buluşursa",
      "body": "Aynı eksende dönen iki disk sürtünmeyle kenetlendiğinde biri diğerine açısal momentum aktarır. Net dış tork yoksa toplam korunur. İşaretleri zıt iki dönüş birbirini dengeleyebilir. Bu sırada mekanik enerjinin bir kısmı ısıya dönüşebilir.",
      "more": "Kayma sırasında açığa çıkan ısı",
      "further": "Disklerin başlangıç hızlarını işaretleriyle al. Ortak hız, bu hızların eylemsizlik momentlerine göre ağırlıklı ortalamasıdır. Isıya dönüşen enerji, hız farkının karesiyle artar.",
      "formula": "ω<sub>son</sub> = (I₁ω₁ + I₂ω₂)/(I₁ + I₂)   ·   Q = ½ [I₁I₂/(I₁ + I₂)] (ω₁ − ω₂)²",
      "formulaNote": "Başlangıç hızları eşitse kayma olmaz, Q sıfırdır.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#agirlik-kollari'>İki ağırlıkla</a> bulduğun sonucu farklı kütle dağılımlarıyla sına. Bir ayarı değiştirirken diğerlerini sabit tut.",
    "experiments": [
      {
        "title": "Halkanın geride kaldığı yarış",
        "predict": "Aynı yarıçapta ve eşit kütlede bir küre ile bir halkayı kaymadan yuvarlatsan ne kadar süre farkı beklersin?",
        "do": "<a href='#yuvarlanma'>Yarışta</a> başlangıç değerlerine dön. İçi dolu küreyi ve ince halkayı sırayla seç. 4 m uzunluk ve 20° eğimde süreleri karşılaştır. Sonra <a href='#yuvarlanma-yarisi-atolyesi'>silindir ve halka için</a> tahminini kaydet.",
        "observe": "Küre yaklaşık 1,83 s, halka 2,18 s sürüyor. Halka yaklaşık 0,35 s sonra varıyor. İvmeleri sırasıyla 2,40 ve 1,68 m/s².",
        "explain": "Kürenin ötelemeye ayırdığı pay 5/7, halkanınki 1/2. Eşit kütle ve aynı yükseklik, aynı toplam enerjiyi verir. İlerlemenin hızı bu enerjinin paylaşımına bağlıdır."
      },
      {
        "title": "Bir patenci, iki son konum",
        "predict": "Başlangıçta I = 3,6 kg·m² ve ω = 4 rad/s. Son I değerini 1,2 yerine 2,4 kg·m² yaparsan son hızla enerji nasıl değişir?",
        "do": "<a href='#korunum'>Patenci deneyinde</a> önce başlangıç değerleriyle geçişi canlandır. Son eylemsizlik momentini 2,4 kg·m² olarak değiştir ve tekrar oynat.",
        "observe": "L iki denemede de 14,4 kg·m²/s. Son hız 12 rad/s yerine 6 rad/s, son enerji de 86,4 J yerine 43,2 J oluyor.",
        "explain": "Son eylemsizlik momenti iki katına çıktığında hem L/I hem de L²/(2I) yarıya iner."
      },
      {
        "title": "İkinci diskin yönünü değiştir",
        "predict": "Bir disk 10 rad/s ile dönüyor. Ötekinin hızını −5 yerine +5 rad/s yaparsan hangi durumda daha çok ısı açığa çıkar?",
        "do": "<a href='#kenetlenme'>Diskler için</a> başlangıç değerlerine dön. Eylemsizlik momentlerini 2 ve 3 kg·m² olarak tut. Yalnız ikinci diskin yönünü değiştir.",
        "observe": "Zıt yönde ortak hız 1 rad/s ve açığa çıkan ısı 135 J. Aynı yönde ortak hız 7 rad/s ve ısı 15 J.",
        "explain": "İlk hız farkı 15 rad/s iken ikincisi 5 rad/s. Fark üç katına çıkınca ısı dokuz katına çıkar."
      }
    ]
  },
  "wow": [
    {
      "title": "Tekerleğin en hızlı noktası",
      "body": "Kaymadan yuvarlanan tekerleğin merkezi v süratiyle ilerlerken yere değen nokta bir an durur. Tepedeki noktanın dönmeden gelen hızı ilerleme hızıyla aynı yöndedir. Yere göre sürati 2v olur."
    },
    {
      "title": "Daha büyük küre, daha az tur",
      "body": "Aynı uzunlukta iki rampada bir kürenin yarıçapını iki katına çıkar. Hız değişmese de büyük küre aynı yolu yarı sayıda turla tamamlar. Bir turda aldığı yol 2πR’dir."
    },
    {
      "title": "Aynı enerji, farklı yön",
      "body": "Bir diskin dönüşünü tersine çevirdiğinde kinetik enerjisi aynı kalır. Açısal momentumuysa işaret değiştirir. İki diskin hızlarını toplarken bu fark sonuca yansır."
    }
  ],
  "worked": {
    "title": "İki ağırlıkla bir saniyelik dönüş",
    "prompt": "Birer kilogramlık iki küçük ağırlık eksenden 1 m uzakta, 1 rad/s hızla dönüyor. Her birini 50 cm uzaklığa çekince yeni hız ne olur? Dış torku ve ağırlıkları taşıyan düzeneğin kendi eylemsizliğini ihmal et.",
    "steps": [
      "Başlangıçta her ağırlığın katkısı 1 × 1² = 1 kg·m². İkisi birlikte I = 2 kg·m² yapar.",
      "Korunacak çarpımı bul. L = Iω = 2 × 1 = 2 kg·m²/s.",
      "50 cm’yi 0,5 m olarak yaz. İki ağırlığın yeni toplamı 2 × 1 × 0,5² = 0,5 kg·m².",
      "Açısal momentumu yeni eylemsizlik momentine böl. ω = 2 / 0,5 = 4 rad/s. Başlangıçta bir saniyede 1 radyan tarıyordun, şimdi aynı sürede 4 radyan tarıyorsun."
    ],
    "result": "Uzaklık yarıya indiğinde iki ağırlığın katkısı dörtte bire düştü. Dönüş hızı dört katına çıktı. Bir sonraki deneyde tablanın kendisi de dönüyor. Onun katkısı da dörtte bire düşecek mi?"
  },
  "misconceptions": [
    {
      "myth": "Patenci hızlandıysa dışarıdan tork almıştır.",
      "truth": "Açısal momentum aynı kalırken eylemsizlik momenti azalabilir. Bu durumda açısal hız artar."
    },
    {
      "myth": "Halkanın geç varması sürtünmede daha fazla enerji kaybettiğini gösterir.",
      "truth": "İdeal kaymadan yuvarlanmada statik sürtünme enerji tüketmez. Halkanın kazandığı enerjinin yarısı dönmeye gider."
    },
    {
      "myth": "Diskler kenetlenirken toplam açısal momentum korunuyorsa ısınma olmaz.",
      "truth": "Başlangıçtaki açısal hızlar farklıysa kayma olur. İç torklar birbirini dengelerken mekanik enerji azalabilir."
    }
  ],
  "glossary": [
    {
      "term": "Eylemsizlik momenti (I)",
      "definition": "Dönme hızındaki değişime karşı gösterilen direncin ölçüsü. Seçilen eksene göre I = Σ mᵢrᵢ² veya sürekli cisimde I = ∫ r² dm."
    },
    {
      "term": "Şekil katsayısı (c)",
      "definition": "I = cmR² eşitliğindeki boyutsuz sayı. Düzgün dolu kürede 2/5, düzgün dolu silindirde 1/2, ince halkada 1."
    },
    {
      "term": "Açısal momentum (L)",
      "definition": "Sabit bir eksen çevresindeki dönmede eksen doğrultusundaki bileşeni L = Iω ile hesaplanan büyüklük. Birimi kg·m²/s."
    },
    {
      "term": "Kaymadan yuvarlanma",
      "definition": "Sabit zemine değen noktanın anlık hızının sıfır olduğu hareket. Merkezin hızı v = ωR."
    },
    {
      "term": "İç mekanik iş",
      "definition": "Sistemin bir parçasının ötekine uyguladığı kuvvetin yaptığı iş. Ağırlıkları içeri çekmek buna örnektir."
    },
    {
      "term": "İndirgenmiş eylemsizlik momenti",
      "definition": "İki disk arasındaki kaymaya bağlı enerji kaybını hesaplamada kullanılan I₁I₂/(I₁ + I₂) katsayısı. Birimi kg·m²."
    },
    {
      "term": "Paralel eksen teoremi",
      "definition": "Eksen, kütle merkezinden geçen paralel eksenden d kadar uzaktaysa I = I<sub>merkez</sub> + md² bağıntısı geçerlidir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Üç boyutta açısal hızla açısal momentum farklı doğrultularda olabilir. Aralarındaki ilişkiyi eylemsizlik tensörü verir. Asal eksenlerden biri etrafında dönüşte tek bir I değeri yeterlidir.",
      "Yörüngede de aynı soruyu sorabilirsin. Bir gezegeni Güneş’e doğru çeken kuvvetin Güneş’e göre torku sıfırdır. Gezegen yaklaşırken açısal hızı artar. <a href='kepler-yasalari.html'>Kepler’in eşit alanlar yasasında</a> bu değişimi izle."
    ],
    "topics": [
      "Eylemsizlik tensörü",
      "Asal eksenler",
      "Kepler yörüngeleri"
    ]
  },
  "quiz": [
    {
      "question": "Yalnız iki noktasal ağırlığın döndüğü düzende her uzaklık öncekinin üçte birine iniyor. Net dış tork sıfırsa açısal hız ne olur?",
      "options": [
        "Üç katına çıkar.",
        "Dokuz katına çıkar.",
        "Üçte bire iner."
      ],
      "answer": 1,
      "explanation": "Her katkı mr² olduğundan toplam I dokuzda bire iner. Iω sabit kalırsa ω dokuz katına çıkar."
    },
    {
      "question": "Aynı yükseklikten kaymadan inen, eşit kütleli bir silindir ve ince halka için hangi gözlem modelle tutarlıdır?",
      "options": [
        "Silindir önce varır. İkisinin de alttaki toplam kinetik enerjisi eşittir.",
        "Halka önce varır. Altta daha çok enerji kazanmıştır.",
        "İkisi aynı anda varır. Kütleleri eşittir."
      ],
      "answer": 0,
      "explanation": "Eşit mgh kazancı farklı paylaşılır. İçi dolu düzgün silindirin ötelemeye ayırdığı pay 2/3, halkanınki 1/2 olur."
    },
    {
      "question": "Dış tork yokken özdeş iki disk +6 ve −2 rad/s ile dönüyor. Kenetlenince ne olur?",
      "options": [
        "Birlikte dururlar.",
        "Ortak hız +4 rad/s olur.",
        "Ortak hız +2 rad/s olur."
      ],
      "answer": 2,
      "explanation": "Eylemsizlik momentleri eşit olduğundan işaretli hızların ortalamasını al. (6 − 2)/2 = 2 rad/s. Bir miktar enerji ısıya dönüşür."
    }
  ],
  "reasoning": [
    {
      "title": "Dolu küre ile küresel kabuk",
      "example": "Aynı dış yarıçapta ve eşit kütlede iki top, 2 m düşey yükseklikten kaymadan iniyor. Dolu kürede c = 2/5, ince küresel kabukta c = 2/3. Her biri 2 kg.",
      "prompt": "Alt uçtaki toplam enerjileri eşitse aynı anda mı varırlar? İvme ve enerji paylaşımından yararlanarak açıkla.",
      "model": "İkisi de 2 × 9,81 × 2 = 39,24 J kazanır. Dolu kürede c daha küçük olduğundan aynı eğimde ivmesi daha büyüktür ve önce varır. Dolu kürenin öteleme payı 5/7, küresel kabuğunki 3/5 olur. Küresel kabukla ince halkanın katsayıları farklıdır."
    }
  ],
  "next": [
    {
      "href": "tork-denge.html",
      "title": "Tork ve Denge: Kaldıraçtan Kayan Merdivene",
      "why": "Kuvvetin uygulandığı noktanın torku nasıl değiştirdiğini incele."
    },
    {
      "href": "dairesel-hareket.html",
      "title": "Dairesel Hareket: Hiç Yere Varmayan Düşüş",
      "why": "Merkezcil ivme ile açısal hızı ilişkilendir."
    },
    {
      "href": "is-enerji.html",
      "title": "İş, Enerji ve Güç Laboratuvarı",
      "why": "Bir mekanik enerji kaybını iş ve ısı üzerinden açıkla."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 1, 11.1 Rolling Motion",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion",
      "note": "Kaymadan yuvarlanma ivmesi, şekil katsayıları ve eğik düzlem örnekleri (İngilizce, açık ders kitabı)."
    },
    {
      "title": "OpenStax · University Physics Vol. 1, 11.3 Conservation of Angular Momentum",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/11-3-conservation-of-angular-momentum",
      "note": "L korunumu, buz pateni örneği ve esnek olmayan çarpışmalar (İngilizce)."
    },
    {
      "title": "The Feynman Lectures on Physics · Vol. I, Ch. 19: Center of Mass; Moment of Inertia",
      "url": "https://www.feynmanlectures.caltech.edu/I_19.html",
      "note": "Eylemsizlik momentinin tanımı ve katı cisimlerde dönme enerjisi (İngilizce, açık erişim)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Başlangıcın yarısı": {
      "at": 500,
      "question": "Kol henüz ilk uzunluğunun dörtte üçünde. Sarı dilim büyürken açısal hız hangi değere ulaştı?",
      "description": "Yarıçap 0,75 katına indi. Aynı zaman aralığındaki açı büyüdü. Açısal hız başlangıçtakinin yaklaşık 1,78 katı, açısal momentum ise değişmedi."
    },
    "Başlangıcın dörtte üçü": {
      "at": 500,
      "question": "Yarıçap şeridi ile hız şeridi kesikli çizgiyi aynı yönde mi geçiyor? İlk koşula göre sarı dilim nasıl değişti?",
      "description": "Kollar yarı yolda başlangıç uzunluğunun sekizde yedisine indi. Açısal hız yaklaşık 1,31 katına çıktı. İlk koşulun aynı anına göre taranan açı daha küçük."
    }
  },
  "reading": {
    "question": "Patenci kollarını topladığında neden hızlanır?",
    "intro": "Patencinin bir saniyede ne kadar döndüğünü düşün. Ellerini gövdesine yaklaştırınca kütlesi aynı kalıyor. Değişen, bu kütlenin dönme eksenine olan uzaklığı. İki ağırlıkla aynı etkiyi inceleyelim.",
    "lens": "Altın renkli ağırlığın eşit sürelerde bıraktığı iki izi merkeze birleştir. Aradaki açı, kol kısalırken nasıl değişiyor?",
    "practice": "Uzaklığı değiştir, hızları karşılaştır",
    "takeaway": "Patencinin nasıl hızlandığını açıklarken önce dış torku, sonra kütlenin yerini sor. Açısal momentum aynı kalabilir. Dönme enerjisindeki artışı ise kasların yaptığı iş açıklar."
  }
};
