window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektrostatik"] = {
  "slug": "elektrostatik",
  "predict": "Sarı nokta çemberin sağ ucuna geldiğinde beyaz ok hangi yöne bakacak? Yakın yükün işareti kararı nasıl etkiliyor?",
  "transfer": {
    "prompt": "Bir haritada potansiyel çizgileri her 2 V’ta bir çizilmiş. Bir bölgede çizgiler arası 1 cm, ötekinde 4 cm. Hangi bölgede ortalama alan daha güçlü?",
    "answer": "Çizgilere dik ölçümde aynı potansiyel değişimi ilk bölgede dörtte bir uzaklıkta gerçekleşir. Yaklaşık değerler 200 ve 50 V/m olur."
  },
  "title": "Elektrostatik: Alan, Potansiyel ve Akı",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki yükün ortasına bir ölçüm noktası koy. Potansiyeli sıfırlayan düzenle elektrik alanı sıfırlayan düzeni karşılaştır.",
  "moments": {
    "Zıt işaretli": {
      "at": 333,
      "question": "İki ok ters yönlüyken toplam neden sola bakıyor? Hangi uzaklığı kullandın?",
      "description": "Sol uçta yakındaki pozitif yükün oku sola, uzaktaki negatif yükün oku sağa bakar."
    },
    "Aynı işaretli": {
      "at": 333,
      "question": "İki alan oku burada neden birbirini güçlendiriyor? Sağ uca geçince ikisi de nasıl değişir?",
      "description": "Sol uçta iki pozitif yükün katkısı da sola yönelir."
    }
  },
  "hook": "Sıfır volt ölçtüğün yerde elektrik alan olabilir mi? İki eşit büyüklükte yükü karşılıklı koydun. Ortada duran küçük bir artı yükü bırakmadan önce iki hesabı ayır. Hangi büyüklükleri işaretleriyle, hangilerini yönleriyle toplayacaksın?",
  "bigIdea": "Potansiyel, birim yük başına potansiyel enerjiyi anlatır. Elektrik alan ise küçük bir pozitif yükün nereye itileceğini gösterir. Alanın yönünü potansiyelin en hızlı azaldığı yön belirler.",
  "story": [
    "Richard Feynman, <em>Fizik Dersleri</em>'nin elektrostatik benzetmeler bölümünde bir lastik zarın biçimiyle elektrik potansiyelini yan yana koyar. Sabit gerilimli zarın küçük eğimleri için yükseklik, iki boyutlu bir potansiyelin matematiğini paylaşabilir. Yüksekliği bilmek ile eğimi bilmek aynı şey değildir: düz ama yüksek bir bölgede eğim sıfır olabilir; seçtiğin sıfır seviyesinden geçen eğik bir yerde ise eğim sıfır değildir.",
    "Bu benzetmenin sınırı da öğreticidir. Sayfadaki düz çizim, üç boyutlu noktasal yük alanının bir kesitidir; iki boyutlu zar problemiyle aynı fiziksel sistem değildir. Burada potansiyel 1/r, alanın büyüklüğü 1/r² ile değişir. Bir resmin iki boyutlu olması, hesaplanan alanın iki boyutlu olduğu anlamına gelmez.",
    "Elektrik problemini çözmek için önce soruyu seçersin: buraya konan yük ne kadar kuvvet görür; iki nokta arasında ne kadar iş gerekir; bir yüzey hangi net yükü çevreler? Laboratuvar bu sorulara sırayla yaklaşır. Kaynaklar sabit tutulur, test yükü onları yeniden dağıtmaz ve hiçbir parçacığın hareketi hesaplanmaz. Böylece bir kuvvet hesabını, hareket ya da malzeme davranışı tahminiyle karıştırmadan inceleyebilirsin."
  ],
  "core": [
    {
      "heading": "Kaynağı ve ölçümü ayır",
      "body": "Bir noktanın elektrik alanını sınamak için küçük bir artı yük koyduğunu düşün. Yükü iki katına çıkarırsan kuvvet de iki kat olur. Kuvveti yüke böldüğünde ikisinde de aynı alanı bulursun.",
      "formula": "<span class=vec>E</span> = kq <span class=vec>d</span>/|<span class=vec>d</span>|³; <span class=vec>F</span> = qₜ<span class=vec>E</span>; k = 1/(4πε₀)",
      "formulaNote": "d kaynaktan P'ye gider. Alan N/C, kuvvet N birimindedir. Sayfa ε₀ için CODATA 2022 merkez değeri 8,8541878188 × 10⁻¹² F/m kullanır; sabitin ölçüm belirsizliğini hesaplara yaymaz.",
      "advancedFormula": true,
      "more": "Kaynağı değiştir, yoksa yalnız probu mu?",
      "further": [
        "Bir kaynak yük q, kendisinden uzak bir P noktasında elektrik alan oluşturur. P'ye koyduğun test yükü qₜ bu alanın kaynağı değildir; bu modelde alanı değiştirmeden F = qₜE kuvvetini görür. Pozitif test yükünde kuvvet alanla aynı, negatifte zıt yöndedir. Kaynak yükünün işaretini değiştirmek ise hem alanı hem potansiyeli değiştirir. q ve qₜ coulomb, uzaklık metre olmalıdır: 1 nC = 10<sup>−9</sup> C."
      ]
    },
    {
      "heading": "Önce iki ayrı ok çiz",
      "body": "Pozitif yükün alanı ondan uzaklaşır. Negatif yükün alanı ona yaklaşır. Bir noktada ikisi de sağa bakıyorsa büyüklüklerini topla. Biri sola bakıyorsa büyük olandan küçük olanı çıkar.",
      "formula": "<span class=vec>E</span>(P) = Σ kqᵢ<span class=vec>d</span>ᵢ/rᵢ³; V(P) = Σ kqᵢ/rᵢ; ΔU = qₜΔV",
      "formulaNote": "Sıfır olmayan ideal noktasal yükün kendi konumunda bu ifadeler tanımsızdır. Ekran bu tekilliği yapay bir sonlu değere yuvarlamaz.",
      "advancedFormula": true,
      "more": "Aynı yükler, iki ayrı ölçüm noktası",
      "further": [
        "Kaynakları merkezden birer birim uzağa koy. Soldaki +q ve sağdaki −q olsun. Ortada artı yükten uzaklaşan ok ile eksi yüke yaklaşan ok sağa bakar. Potansiyel katkılarıysa işaretleri ters olduğu için birbirini götürür. Şimdi merkezin üç birim sağına geç. Artı yük dört, eksi yük iki birim uzakta kalır. Uzak kaynağın alanına bir birim dersen yakın kaynak dört birim verir. Sağı artı alarak +1 − 4 = −3 bulursun. Bu kez alan sola dönmüştür. Çemberin diğer noktalarında yatay ve düşey bileşenleri ayrı ayrı topla. Potansiyel içinse yön oku çizmen gerekmez. V(∞) = 0 seçtiğimizde her kaynağın işaretli kq/r değerini toplarsın."
      ]
    },
    {
      "heading": "Yükseklik ve eğim",
      "body": "Deniz seviyesinden geçen eğimli bir yolda yükseklik sıfırken yokuş bitmez. Benzer biçimde bir noktadaki potansiyel sıfır olsa bile iki yanındaki değerler farklıysa o yönde bir eğim olabilir.",
      "formula": "<span class=vec>E</span> = −∇V; Eₓ ≈ −[V(P + h<span class=hat>e</span>ₓ) − V(P − h<span class=hat>e</span>ₓ)]/(2h)",
      "formulaNote": "1 V/m = 1 N/C. V = 0, ∇V = 0 demek değildir; h ve h/2 için hata, her sayısal alanın aynı analitik alandan vektörel farkının normudur; fiziksel bir voltmetre ölçümü değildir.",
      "advancedFormula": true,
      "more": "Potansiyelin değeri değil, değişimi kuvveti belirler",
      "further": [
        "Sıfır olmayan alan, potansiyelin uzayda en hızlı azaldığı yöndedir; alan sıfırken böyle bir yön tanımlı değildir. Bir x doğrultusunda iki yakın noktadaki potansiyeli çıkarıp aralarındaki 2h uzaklığına bölersen Eₓ için merkezi fark yaklaşımı elde edersin. Sayfa bunu üç doğrultuda yapar ve Coulomb toplamından gelen alanla karşılaştırır. Düzgün bir bölgede yeterince küçük h için kesme hatası genellikle h² mertebesindedir; h'yi yarılamak hatayı yaklaşık dörtte bire indirir. Tekilliği aşan bir fark aralığı yerel türevi iyi temsil etmeyebilir; çok küçük adımda yuvarlama da etkili olur."
      ]
    },
    {
      "heading": "Kapalı bir yüzeyden geçen alan",
      "body": "Bir kutunun içine yük koyduğunu düşün. Alanın yüzeyden dışarı yönelen katkısını artı, içeri gireni eksi say. Bu işaretli toplam elektrik akısıdır. Dışarıdaki bir yük tek tek yüzleri etkilerken toplama net katkı yapmaz.",
      "formula": "Φ = ∮ <span class=vec>E</span>·<span class=hat>n</span> dA = Q<sub>iç</sub>/ε₀; küresel simetride Eᵣ4πr² = Q<sub>iç</sub>",
      "formulaNote": "Akının birimi N·m²/C'dir; elektrik yüklerinin gerçekten yüzeyden akması gerekmez. Sayfadaki Gauss yüzeyi merkezdeki küresel yükle eş merkezlidir.",
      "advancedFormula": true,
      "more": "Gauss yasası: kapalı yüzeyden net geçiş",
      "further": [
        "Yüzeyi küçük parçalara ayır; her parçanın dışa birim normaliyle alanın skaler çarpımını, parça alanıyla çarpıp topla. Dışarı yönlü katkı pozitif, içeri yönlü katkı negatiftir. Gauss yasası bu kapalı yüzey integralini içerideki net yüke bağlar. Sıfır net akı, alanın her yerde sıfır olması değildir. Küresel simetri olduğunda merkezdeş kürede alan radyal ve büyüklüğü sabittir; ancak bu ek bilgiyle integrali Eᵣ4πr² biçimine indirebilirsin."
      ]
    },
    {
      "heading": "İçerideki dağılımı araştır",
      "body": "Bir kürenin yükünü yalnız yüzeye ya da bütün hacme eşit biçimde dağıt. Dışarıdaki alan iki düzenlemede aynı olabilir. Daha küçük bir eş merkezli kürenin çevrelediği yük ise dağılıma göre değişir.",
      "formula": "Eᵣ(R⁺) − Eᵣ(R⁻) = σ/ε₀; σ = Q/(4πR²)",
      "formulaNote": "Kabukta iç limit 0, dış limit kQ/R²'dir. Düzgün hacim modelinde yüzey yükü tabakası bulunmadığından Eᵣ yüzeyde süreklidir. Buradaki boş kabuk koşulunu, içinde ayrıca yük bulunan her boşluğa genelleme.",
      "advancedFormula": true,
      "more": "Aynı toplam yük, farklı iç bölge",
      "further": [
        "İzole iletken ince küre kabuğunda, dış alan ve boşlukta yük yokken yük yüzeydedir: r < R için E = 0, V = kQ/R. Düzgün hacim yüklü yalıtkan kürede yük sabit dağıtılmıştır; içerilen yük Q(r/R)³ olur, dolayısıyla Eᵣ = kQr/R³. İkisinin r > R alanı aynıdır. Model yalıtkanın polarizasyonunu çözmez; her yerde ε₀ kullanır. Yüklü ince kabuğun r = R yüzeyinde iki tek taraflı alan limiti farklıdır; sayfa o noktaya tek bir alan atamaz. Potansiyel ise süreklidir.",
        "<strong>Düzgün kürenin içinde potansiyeli integralle bul</strong>",
        "Q = +4 nC yüklü, R = 1 m yarıçaplı düzgün hacim küresinde r = 0,5 m için Eᵣ, V ve kapalı küresel yüzey akısını hesapla. V(∞) = 0 al; sonuçları Küre ve akı sekmesindeki düzgün hacim modeliyle karşılaştır.",
        "Yük yoğunluğu ρ = Q/(4πR³/3) sabittir. Yarı yarıçapın hacmi toplamın (1/2)³ = 1/8'i olduğundan Q<sub>iç</sub> = 0,5 nC = 5 × 10⁻¹⁰ C. Gauss yasası Φ = Q<sub>iç</sub>/ε₀ ≈ 56,4705 N·m²/C verir.",
        "Küresel simetriyle Eᵣ4πr² = Q<sub>iç</sub>/ε₀. Böylece içeride Eᵣ(r) = kQr/R³; r = 0,5 m'de Eᵣ ≈ 17,9751 N/C. Dışarıda Eᵣ(s) = kQ/s² olduğundan yüzey potansiyeli V(R) = ∫<sub>R</sub><sup>∞</sup> kQ/s² ds = kQ/R ≈ 35,9502 V.",
        "Yüzeyden içeri gelirken potansiyel artar: V(r) − V(R) = −∫<sub>R</sub><sup>r</sup> kQs/R³ ds = kQ(R² − r²)/(2R³). Eksi işareti, pozitif dışa alanın tersine ilerlediğini kaydeder.",
        "Birleştir: V(r) = [kQ/(2R)]·[3 − (r/R)²]. r/R = 0,5 için V = (kQ/R)·11/8 ≈ 49,4315 V. Bu formül iç bölgeye aittir; dışarıda kQ/r kullanılır.",
        "Sayfada Q = 4, R = 1, r/R = 0,5 ve düzgün hacim seç. Tablo Eᵣ = 17,9751 N/C, V = 49,4315 V verir; analitik akı kartı 56,4705'tir. Varsayılan 16×32 ağın 56,5613 sonucu aynı integralin sonlu yüzey toplamıdır; analitik sonucun yerine geçmez.",
        "Yarı yarıçaptaki küresel yüzey toplam yükün sekizde birini çevreler. Akı 56,47 N·m²/C, alan 17,98 N/C ve potansiyel 49,43 V’tur. Yüzeye etki eden alanı yalnız içerideki yükle bulabilirsin. Potansiyeli sonsuzda sıfır seçtiğinde ise dıştaki küresel kabuklar da sonuca katkı yapar."
      ]
    }
  ],
  "lab": {
    "intro": "Önce kaynağı sabit tutup ölçüm noktasını taşı. Sonra noktayı sabit tutup kaynağın dağılımını değiştir.",
    "experiments": [
      {
        "title": "Uzaklığı ikiye katla",
        "predict": "Tek kaynakta potansiyel ve alan aynı oranda mı küçülür?",
        "do": "Yükten alana bölümünde tek yükün 1 m ve 2 m örneklerini aç. Alanı ve potansiyeli karşılaştırdıktan sonra deneme yükünün işaretini değiştir.",
        "observe": "1 metreden 2 metreye geçince yaklaşık 18 V, 9 V’a iner. Alan 18 N/C’den 4,5 N/C’ye düşer.",
        "explain": "Potansiyel uzaklığın tersiyle, alan uzaklığın karesinin tersiyle değişir.",
        "id": "deney-uzaklik-ile-test-yukunu-ayri-degistir"
      },
      {
        "title": "Ortadaki eğim",
        "predict": "İki zıt yük arasında sıfır volt okursan komşu değerler de sıfır mı?",
        "do": "Potansiyelin eğimi bölümünü sıfırla. Merkezin 0,1 m solundaki ve sağındaki değerleri oku. Adımı 0,05 m yapıp alan tahminini yeniden incele.",
        "observe": "Merkezin iki yanında +1,816 V ve −1,816 V okunur. Merkezde alan sağa yönelir.",
        "explain": "Potansiyel sağa doğru azalır. İki yandaki fark alanın yönünü gösterir.",
        "id": "deney-sifir-voltun-egimini-olc"
      },
      {
        "title": "Kabuğu doldur",
        "predict": "Bir kürenin içindeki ölçüm noktasında alanı yükün dağılımı etkiler mi?",
        "do": "Küre ve akı bölümünü sıfırla. Yarıçapın ortasında ölçüm yaparken kabuk ile düzgün yüklü hacim arasında geçiş yap.",
        "observe": "Kabuk içinde alan sıfırdır. Hacme dağılmış yükte aynı noktada yaklaşık 18 N/C bulunur.",
        "explain": "Küçük ölçüm yüzeyinin çevrelediği yük değişmiştir.",
        "id": "deney-icerilen-yuku-ve-yuzey-hesabini-ayir"
      },
      {
        "title": "Yüzeyin iki yanı",
        "predict": "Yüklü bir küresel kabuğun yüzeyinde hangi büyüklük süreklidir?",
        "do": "Aynı bölümde kabuk modeline dön. Yüzey seçeneğini aç. İç ve dış sınırları, ardından potansiyeli karşılaştır.",
        "observe": "Potansiyel iki taraftan da yaklaşık 35,95 V’a yaklaşır. Alanın iç ve dış sınırları farklıdır.",
        "explain": "İdeal ince kabukta yüzey yükü, alanın yüzeye dik bileşeninde sıçrama yaratır.",
        "id": "deney-yuklu-yuzeyin-hangi-tarafindasin"
      }
    ]
  },
  "wow": [
    {
      "title": "Alan sıfırken potansiyel sıfır olmak zorunda değil",
      "body": "Yükten alana sekmesinde iki yükü +2 nC, a = 1 m ve P = (0; 0) yap. Vektörler birbirini götürür: E = 0. Potansiyeller ise toplanır: V = 35,9502 V. Bu, dipolün V = 0 ve E ≠ 0 olan merkezinin tamamlayıcı örneğidir; sıfır alan tek başına kararlı dengeyi de kanıtlamaz."
    },
    {
      "title": "Kürenin merkezinde alan yok, potansiyel daha yüksek",
      "body": "Düzgün hacim modeli, Q = 4 nC ve R = 1 m için r/R'yi 0 yap: E = 0, V = 53,9253 V. Yüzeyde V = 35,9502 V'dir; merkez değeri bunun 3/2 katıdır. İçerideki potansiyel parabolü merkezde yatay teğete sahiptir. Potansiyelin değeriyle eğiminin farklı bilgiler taşıdığı bir kez daha görülür."
    },
    {
      "title": "Sıfır akı, kusursuz yüzey ağı demek değil",
      "body": "Varsayılan kabuğun içinde akı her ağda 0 çıkar; çünkü her örnekte E = 0'dır. Buna rağmen 16×32 ağın yüzey alanı hatası %0,1608'dir. Sıfırla çarpılan hatalı bir alan toplamı da sıfır verir. Bu yüzden laboratuvar akı hatasının yanında alan hatasını ayrıca gösterir; referans akı sıfırken bağıl akı hatasına yüzde 0 atamaz."
    }
  ],
  "reasoning": [
    {
      "title": "Aynı yön hangi bilgiyi gizler?",
      "example": "Bir gözlemci çemberin sol ucunda yalnızca beyaz okun sola baktığını görüyor. Soldaki kaynak pozitif. İki kaynağın yük büyüklükleri eşit.",
      "prompt": "Sağdaki kaynağın işaretini yalnızca bu gözlemle belirleyebilir misin? Okun uzunluğu nasıl yardımcı olur?",
      "model": "Soldaki kaynak dört birim sola katkı yapar. Sağdaki negatifse bir birim sağa, pozitifse bir birim sola katkı yapar. Toplam her iki durumda da sola bakar. Aynı ölçekte üç birimle beş birimi ayırt edebilirsen işareti bulabilirsin."
    }
  ],
  "worked": {
    "title": "İki eşit uzaklık",
    "prompt": "Solda +1 nC, sağda −1 nC var. Orta nokta her ikisine de 1 m uzaklıkta. Sonsuzda sıfır seçilen potansiyel ve alan ne olur?",
    "steps": [
      "Yaklaşık hesapta her kaynak 9 V büyüklüğünde katkı verir. İşaretlerle +9 − 9 = 0 V.",
      "Alan büyüklüklerinin her biri yaklaşık 9 N/C. Sol yük iter, sağ yük çeker.",
      "İki ok da sağa baktığı için toplam 9 + 9 = 18 N/C olur."
    ],
    "result": "Potansiyel sıfır olsa da pozitif deneme yükü sağa doğru kuvvet hisseder."
  },
  "misconceptions": [
    {
      "myth": "Potansiyel sıfırsa elektrik kuvveti de sıfırdır.",
      "truth": "Kuvvet F = qₜE ve E = −∇V ile belirlenir. Tek bir noktadaki V değeri türev değildir. Dipolün orta noktası V = 0, E ≠ 0 karşı örneğini doğrudan verir."
    },
    {
      "myth": "Gauss yüzeyindeki alanı bulmak için yalnız içerilen yükü bilmek yeterlidir.",
      "truth": "İçerilen yük toplam akıyı belirler; alanın her noktadaki değerini belirlemez. E'yi integral dışına çıkarmak için uygun simetri gerekir. Dış kaynaklar yerel alanı değiştirebilirken kapalı yüzeye net akı katkıları sıfırdır."
    },
    {
      "myth": "Test yükünü negatif yapmak kaynak alanını ters çevirir.",
      "truth": "Bu sayfada kaynaklar sabit, test yükü etkisiz bir probdur. Negatif qₜ kuvveti çevirir; E ve V değişmez. Gerçek iletkenlere yaklaştırılan sonlu bir yük kaynakların yeniden dağılmasına yol açabilir; bu etkileşim burada çözülmüyor."
    },
    {
      "myth": "İdeal yüklü kabuğun yüzeyindeki alan, iki limitin ortalamasıdır.",
      "truth": "Sayfa kabuğun üzerinde tek bir E değeri tanımlamaz; iç ve dış limitleri ayrı verir. Yüzey yüküne etkiyen özalanı dışlayan kuvvet hesapları başka bir tanım gerektirir ve bu laboratuvarın kapsamında değildir. Burada potansiyel sürekliliği, alanın da sürekli olduğunu söylemez."
    }
  ],
  "glossary": [
    {
      "term": "Elektrik alanı E",
      "definition": "İdeal pozitif test yüküne etkiyen kuvvetin yük başına vektörü; N/C veya V/m."
    },
    {
      "term": "Elektrik potansiyeli V",
      "definition": "Seçilen referansa göre potansiyel enerjinin yük başına değeri; volt = J/C. Bu modelde sonsuzda sıfır."
    },
    {
      "term": "Süperpozisyon",
      "definition": "Bağımsız kaynak katkılarını toplama ilkesi; alan bileşen bileşen, potansiyel skaler olarak toplanır."
    },
    {
      "term": "Gradyan ∇V",
      "definition": "Potansiyelin üç uzaysal kısmi türevinden oluşan vektör; sıfır değilse en hızlı artış yönündedir, E bunun negatifidir."
    },
    {
      "term": "Elektrik akısı Φ",
      "definition": "Alan ile dışa normalin skaler çarpımının yüzey integrali; kapalı yüzeyde Gauss yasasına bağlı işaretli nicelik."
    },
    {
      "term": "Gauss yüzeyi",
      "definition": "Akı hesabı için seçilen hayali kapalı yüzey; maddeden yapılmış bir kabuk olması gerekmez."
    },
    {
      "term": "Yüzey yük yoğunluğu σ",
      "definition": "Birim alan başına yük, C/m²; düzgün küre kabuğunda Q/(4πR²)."
    },
    {
      "term": "Merkezi fark",
      "definition": "Bir noktayı iki yandan örnekleyen türev yaklaşımı; yeterince düzgün fonksiyonda kesme hatası h² mertebesindedir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Vektör analizinde Gauss yasasının yerel biçimi ∇·E = ρ/ε₀, elektrostatik alanın dönümsüzlüğü ise ∇×E = 0'dır. E = −∇V yazınca <strong>Poisson denklemi</strong> ∇²V = −ρ/ε₀ elde edilir; yük olmayan açık bölgelerde bu, Laplace denklemi ∇²V = 0 olur. Bir çözümü seçmek için sınır koşulları gerekir. Noktasal ve yüzeysel ideal yüklerde sıradan düzgün fonksiyon dili her yerde yeterli değildir; tekillik ve sıçrama koşulları ayrıca ele alınır.",
      "Sayısal analizde aynı problem iki hata türünü görünür kılar. Merkezi farkın iki Taylor açılımı çıkarıldığında çift kuvvetli terimler gider; 2h ile bölünce türevden sonraki ilk genel hata terimi h² ile orantılıdır. Küresel yüzey toplamında ise ΔA = r²sinθ ΔθΔφ geometrik alanı yaklaştırır. Analitik referansla uyuşma, bu hesapları sınar; modelin doğayı bütün koşullarda anlattığını kanıtlamaz. Fiziksel deneyde kaynakların sabitliği, ölçüm belirsizliği ve çevrenin etkisi ayrıca incelenmelidir."
    ],
    "topics": [
      "Vektör analiz ve gradyan",
      "Gauss ve diverjans teoremi",
      "Poisson–Laplace denklemleri",
      "Elektrostatik sınır koşulları",
      "Merkezi fark ve yüzey integrali"
    ]
  },
  "quiz": [
    {
      "question": "Eşit iki artı yükün tam ortasında alan ne olur?",
      "answer": 1,
      "options": [
        "Sağa",
        "Sıfır",
        "Sola",
        "Yukarı"
      ],
      "explanation": "Eşit büyüklükte iki alan oku birbirine zıt yönelir."
    },
    {
      "question": "Bir deneme yükünün işareti tersine çevrilirse ne döner?",
      "answer": 2,
      "options": [
        "Kaynak yükü",
        "Alanın yönü",
        "Kuvvetin yönü",
        "Uzaklığın işareti"
      ],
      "explanation": "Kaynakların alanı aynı kalır. Kuvvet deneme yükünün işaretiyle yön değiştirir."
    },
    {
      "question": "Net akı sıfırsa hangi sonuç kesindir?",
      "answer": 1,
      "options": [
        "Hiç yük yok",
        "İçerideki net yük sıfır",
        "Alan her yerde sıfır",
        "Potansiyel her yerde sıfır"
      ],
      "explanation": "Kapalı yüzeydeki akı yalnız içerideki net yüke bağlıdır."
    }
  ],
  "next": [
    {
      "href": "turev.html",
      "title": "Türev: Kesenden Teğete",
      "why": "Merkezi, ileri ve geri farkı aynı fonksiyonda karşılaştır; h küçülürken kesme ve yuvarlama hatalarını izle."
    },
    {
      "href": "lorentz-kuvveti.html",
      "title": "Lorentz Kuvveti",
      "why": "Sabit noktadaki kuvvetten hareketli parçacığa geç; elektrik ve manyetik alanın yörüngeye etkisini karşılaştır."
    },
    {
      "href": "elektrik-devresi-simulasyonu.html",
      "title": "DC Devre Laboratuvarı",
      "why": "Uzaydaki potansiyel fikrini devre düğümlerinin gerilimlerine taşı; Ohm ve Kirchhoff denklemleriyle akımları incele."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · University Physics Vol. 2",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/5-3-coulombs-law",
      "note": "§5.3 Coulomb ve süperpozisyon; aynı kitabın §7.4 bölümünde E = −∇V ve alanın potansiyelden hesaplanması. Açık üniversite ders kitabı."
    },
    {
      "title": "OpenStax · Gauss yasasının uygulanması",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/6-3-applying-gausss-law",
      "note": "§6.3 küresel simetri ve düzgün hacim yükü; izleyen §6.4 iletken dengesi ve yüzey koşulları. Simetri olmadan akıdan noktasal alan çıkarılamayacağına dikkat."
    },
    {
      "title": "Feynman Lectures II · Electrostatic Analogs",
      "url": "https://www.feynmanlectures.caltech.edu/II_12.html",
      "note": "§12–3 küçük eğimli zar ile potansiyelin matematiksel benzerliği; §12–4 ve (12.23)–(12.25) düzgün kürenin iç ve dış potansiyeli. Caltech özgün ders metni."
    },
    {
      "title": "NIST · CODATA 2022 temel sabitler tablosu",
      "url": "https://physics.nist.gov/cuu/Constants/Table/allascii.txt",
      "note": "Vacuum electric permittivity satırı: ε₀ = 8,8541878188 × 10⁻¹² F/m, standart belirsizlik 1,4 × 10⁻²¹ F/m. Sayfanın sabiti bu merkez değerdir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Sıfır volt ölçtüğün yerde elektrik alan olabilir mi?",
    "intro": "İki eşit büyüklükte yükü karşılıklı koydun. Ortada duran küçük bir artı yükü bırakmadan önce iki hesabı ayır. Hangi büyüklükleri işaretleriyle, hangilerini yönleriyle toplayacaksın?",
    "lens": "Sarı noktayla birlikte dolaş. Beyaz okun yönünü tahmin ederken önce yakındaki kaynağı bul, sonra uzaktakinin oku nasıl değiştirdiğini izle.",
    "takeaway": "Bir noktadaki potansiyeli bulmak için işaretli katkıları topla. Alanı bulmak için okları topla. Sıfır potansiyel ile sıfır alan ayrı koşullardır.",
    "practice": "Ortadaki iki hesabı sınayalım"
  }
};
