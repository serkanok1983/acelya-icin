window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kromatografi-ve-ayirma-yontemleri"] = {
  "predict": "Çözücü 100 mm ilerlediğinde hangi iki rengi ayırmak en güç olacak? Bu iki lekenin merkezleri arasında kaç milimetre kalmasını bekliyorsun?",
  "transfer": {
    "prompt": "Bir kâğıt kromatogramının fotoğrafında alt kenardan başlangıç çizgisine 10 mm, bir lekenin merkezine 40 mm, çözücü cephesine 70 mm ölçtün. Aynı fotoğrafı iki kat büyütürsen gecikme faktörü değişir mi? İki oranı da hesapla.",
    "answer": "İki ölçüm de başlangıç çizgisinden yapılmalı. İlk fotoğrafta (40 − 10) / (70 − 10) = 30 / 60 = 0,50. Büyütülmüş fotoğrafta (80 − 20) / (140 − 20) = 60 / 120 = 0,50. Mesafeler iki katına çıktı, oran aynı kaldı."
  },
  "slug": "kromatografi-ve-ayirma-yontemleri",
  "title": "Kromatografi: Tutunma, Seçicilik ve Piklerin Yarışı",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Bir damla mürekkepteki üç boyayı izle. İki lekenin merkezini ölç, sonra kolon çıkışında iki maddenin nasıl tek tepe gibi görünebildiğini dene.",
  "moments": {
    "Çözücü A": {
      "at": 500,
      "question": "Sarı merkez 37,5 mm’ye ulaştı. Rf’yi hesaplarken neden 100 yerine 50’ye böldün? Morla kırmızı arasında kaç milimetre var?",
      "description": "Çözücü cephesi 50 mm’de. Sarı 37,5 mm, kırmızı 24 mm, mor 11,5 mm yol almış. Alttaki iki merkezin arası 12,5 mm."
    },
    "Çözücü B": {
      "at": 500,
      "question": "Morla kırmızının kenarları örtüşüyor. İki merkezi hangi işaretlerden ayırdın? Cephe iki kat ilerlerse merkezlerin arası ne olur?",
      "description": "Cephe 50 mm’de. Siyah noktalar mor lekenin merkezini 20 mm’de, kırmızınınkini 23,5 mm’de gösteriyor. Sarı 41 mm’de."
    }
  },
  "hook": "Bir kâğıda tek nokta koyuyorsun. Biraz sonra karşında üç renk var. Sarı en önde. Başka bir çözücü seçince sarı daha da ileri gidiyor. Bu iyi bir ayrım yaptığın anlamına gelir mi? Kararını vermeden önce morla kırmızı arasındaki boşluğa bak.",
  "bigIdea": "Çözücü, maddeleri taşıyan <strong>hareketli faz</strong>. Bu gösterimde kâğıt, maddelerin tutunduğu <strong>sabit fazı</strong> temsil ediyor. Kromatografide bir karışımı ayırabilmemizi sağlayan şey, bileşenlerin bu iki fazda geçirdikleri sürelerin farklı olmasıdır.",
  "story": [
    "Bir koşuyu yüksekten izlediğini düşün. Tek bir fotoğraf sana o anda koşucuların nerede olduklarını gösterir. Finişe koyduğun kamera ise aynı çizgiden kimlerin ne zaman geçtiğini kaydeder. Şimdi koşucuların yerini aynı türden binlerce molekülden oluşan gruplar alsın.",
    "Kâğıda baktığında bir grubun kapladığı lekeyi görürsün. Kolonun ucundaki dedektör ise geçişleri kaydeder. Aynı türden moleküller bile sabit fazda farklı süreler geçirebildiği için hepsi birden çıkmaz. Zaman içinde yükselip alçalan bir sinyal, yani bir pik oluşur."
  ],
  "core": [
    {
      "heading": "Kâğıdın neresinden ölçersin?",
      "body": "Her iki ölçüye de karışımı bıraktığın çizgiden başla. Lekenin merkezine kadar olan yolu çözücünün ön kenarına, yani <strong>cepheye</strong> kadar olan yola böl. Bu orana gecikme faktörü (R<sub>f</sub>) denir. 50 mm ilerleyen çözücüde 37,5 mm yol alan boya için 37,5 / 50 = 0,75 bulursun.",
      "more": "Bir oranla iki fazı karşılaştır",
      "further": "Denge hızla kuruluyorsa sabit fazdaki madde miktarının hareketli fazdakine oranını <strong>tutunma faktörü</strong> k ile gösterebiliriz. İdeal modelde R<sub>f</sub> = 0,25 ise k = 3. Aynı anda sabit fazda hareketli fazdakinin üç katı madde var.",
      "formula": "R<sub>f</sub> = 1 / (1 + k)",
      "advancedFormula": true
    },
    {
      "heading": "Lekenin yerini bir pik alırsa",
      "body": "Kolon, içinden hareketli fazın geçtiği ve sabit fazı barındıran bir tüptür. Çıkıştaki dedektörün sinyalini zamana karşı çizersen bir <strong>kromatogram</strong> elde edersin. Bir bileşenin pikinin en yüksek olduğu ana alıkonma süresi denir. Aynı miktar daha uzun sürede gelirse pik genişler ve alçalır.",
      "more": "Süre ile genişlik arasındaki bağı kur",
      "further": "Tutunmayan maddenin kolondan geçiş süresine t<sub>M</sub> diyelim. k = 2 için alıkonma süresi t<sub>R</sub> üç katına çıkar. N, kolonu temsil eden kuramsal denge basamaklarının sayısıdır. Simetrik Gauss modelinde sabit alıkonma süresinde N arttıkça taban genişliği W küçülür.",
      "formula": "t<sub>R</sub> = t<sub>M</sub>(1 + k) &nbsp; &nbsp; W = 4t<sub>R</sub> / √N",
      "advancedFormula": true
    },
    {
      "heading": "Merkez aralığı taban genişliğinin kaç katı?",
      "body": "Merkezler arasındaki süreyi iki pikin ortalama taban genişliğine böl. Elde ettiğin <strong>çözünürlük</strong> R<sub>s</sub> büyüdükçe pikler daha iyi ayrılır. Birbirine benzer simetrik pikler için 1,50 sık kullanılan bir hedeftir. Kuyruklar matematiksel olarak yine de örtüşür.",
      "more": "Daha uzun kolon mu, farklı bir çözücü mü?",
      "further": "İkinci maddenin tutunma faktörünü birincininkine bölersen seçiciliği (α) bulursun. İki madde aynı ölçüde tutuluyorsa α = 1 olur ve merkezleri çakışır. Aşağıdaki Purnell yaklaşımında seçiciliğin çarpanı sıfıra iner. Öteki koşullar sabitken kolon boyunu iki katına çıkarmak N’yi ikiye katlar. Merkezler farklıysa çözünürlük yalnızca √2 katına çıkar.",
      "formula": "R<sub>s</sub> ≈ (√N / 4) · ((α − 1) / α) · (k₂ / (1 + k₂))",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Kâğıttan <a href='#tlc'>ince tabakaya</a> geçerken yeni bir karışım kullanılıyor. Ardından <a href='#kromatogram'>kolon çıkışındaki kaydı</a> oku. <a href='#kolon-cozunurluk-atolyesi'>İki kolon planından</a> hangisini seçeceğini gerekçenle kaydet.",
    "experiments": [
      {
        "title": "En yakın iki leke",
        "predict": "8 cm’lik bir yürütmede polariteyi 0,10, 0,40 veya 0,90 seçebilirsin. Hangi ayarda birbirine en yakın iki lekenin merkezleri arasındaki uzaklık en büyük olur?",
        "do": "İnce tabaka deneyinde cepheyi 8 cm’de tut. Üç ayarı da dene. En yakın leke aralığını ve bu aralığın hangi çifte ait olduğunu not et.",
        "observe": "Modelde p = 0,10 için B ve C arasındaki fark yaklaşık 1,16 cm. 0,40’ta aynı çiftin arası 2,00 cm. 0,90’da üç leke de yukarı çıkar ama bu kez A ve B’nin arası yalnızca 0,39 cm kalır.",
        "explain": "Bu silika plakada daha polar çözücü kullanmak tüm bileşenlerin tutunmasını azalttı. Boyalar aynı ölçüde ilerlemediği için en yakın çift bile değişti."
      },
      {
        "title": "Merkezleri sabit tutup genişlikleri değiştir",
        "predict": "Kolon çıkışındaki iki maddenin geçiş süreleri aynı kalırsa yine de ayrımı artırabilir misin?",
        "do": "Kolon deneyini başlangıç değerlerine getir. Yalnız N’yi 1600’den 400’e indir. Ardından 10 000’e çıkar. Birinci ve ikinci piklerin süreleriyle genişliklerini ayrı ayrı oku.",
        "observe": "Merkezler 3,00 ve 3,50 dakikada kalır. N = 400 iken genişlikler 0,60 ve 0,70 dk, çözünürlük 0,77. N = 10 000 iken genişlikler 0,12 ve 0,14 dk, çözünürlük 3,85.",
        "explain": "Bu deneyde tutunma ve ölü süre sabit. N’yi 25 katına çıkarınca √N beş katına çıktı. Genişlikler beşte bire indiği için çözünürlük beş katına ulaştı."
      },
      {
        "title": "Aynı hedefe iki farklı yol",
        "predict": "15 cm’lik kolonda Purnell yaklaşımıyla çözünürlük 1,00. Seçiciliği 1,25’ten 1,50’ye çıkarmak mı, kolonu iki katına uzatmak mı aynı ölçüte göre 1,50 hedefine ulaştırır?",
        "do": "Tahmin atölyesinde kaydını oluştur. İki kat uzun kolonun düğmesiyle değerleri yükle. Sonra aynı kolonda seçiciliği 1,50 yapan düğmeye bas. Her iki plan için Purnell değerini ve bitiş süresini karşılaştır.",
        "observe": "Uzun kolonda Purnell değeri 1,41 ve süre 10 dakika. İki ayrı pik genişliğini kullanan hesap ise 1,54 veriyor. Seçiciliği artırılan kısa kolonda Purnell değeri 1,72, süre 5,80 dakika.",
        "explain": "Eşiğe yakınken kullandığın tanımı yaz. Yaklaşık hesap iki pik için de geç çıkanın daha büyük genişliğini alır. Bu yüzden ilk plan, iki genişlikle yapılan hesapta hedefe ulaşırken Purnell tahmininde biraz geride kalır."
      },
      {
        "title": "Tutunmalar eşitlenirse",
        "predict": "İki madde aynı ölçüde tutuluyorsa çok daha uzun bir kolon iki tepe gösterebilir mi?",
        "do": "Purnell deneyinde seçiciliği 1,00 yap. Plaka sayısını 1600’den 6400’e çıkarıp merkezlerin arasındaki süreyi ve çözünürlüğü kontrol et.",
        "observe": "Hem kısa hem uzun kolonda çözünürlük 0,00 kalır. Varsayılan k₁ = 2 ile 6400 plakada ikinci pikin çıkışı 30,72 dakikadır.",
        "explain": "Pik genişliğini ne kadar azaltırsan azalt, merkezler arasındaki süre sıfır kaldıkça oran da sıfırdır. Çözücü ya da sabit faz değişikliğiyle maddelerin farklı ölçüde tutulacağı bir koşul ararsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Renksiz maddelerin izi",
      "body": "Bir maddenin kolondan çıkışını izlemek için gözle görülebilen bir rengi olması gerekmez. Uygun bir dalga boyundaki morötesi ışığı soğuran bir bileşeni, dedektöre ulaşan ışığın azaldığı zaman aralığından izleyebilirsin."
    },
    {
      "title": "Tek sayıyı iki biçimde hesaplamak",
      "body": "Pikler 7,68 ve 8,448 dakikada, N = 1600 olsun. Gauss modelinde genişlikler sırasıyla 0,768 ve 0,8448 dakika. 0,768 dakikalık aralığı ortalama genişlik 0,8064’e bölünce 0,95 bulursun. İki piki de daha geniş olanın ölçüsünde sayarsan aynı aralıktan 0,91 çıkar. Purnell yaklaşımındaki farkı bu iki paydada görebilirsin."
    },
    {
      "title": "Bir metreye yaklaşan kolon",
      "body": "Önceki örnekte 38,4 cm’lik kolonda yaklaşık çözünürlüğün yuvarlanmamış değeri 10/11. Hedefin 1,50 ise 1,65 kat artış gerekiyor. Bunu yalnız uzunlukla elde etmek için 1,65² = 2,7225 kat uzun kolon gerekir. Boy yaklaşık 104,5 cm’ye, diğer koşullar sabitse ikinci pikin alıkonma süresi yaklaşık 23 dakikaya çıkar."
    }
  ],
  "worked": {
    "title": "İki dakikalık fark yeter mi?",
    "prompt": "Bir kolon çıkışında piklerin merkezleri 4. ve 6. dakikada. Taban genişlikleri 1,6 ve 2,4 dakika. Çözünürlük 1,50 hedefine ulaşıyor mu? Genişlikleri yarıya indirebilseydin ne değişirdi?",
    "steps": [
      "İki merkezi aynı saatten oku. 6 − 4 = 2 dakika. Bu aralık tek başına piklerin ayrıldığını söylemez.",
      "İki tabanın ortalama genişliğini hesapla. (1,6 + 2,4) / 2 = 2 dakika. Merkez aralığı ortalama genişliğe eşit. Rₛ = 2 / 2 = 1.",
      "Piklerin genişlikleri 0,8 ve 1,2 dakikaya düşerse ortalama 1 dakika olur. Merkezler aynı yerde kaldığına göre yeni oran 2 / 1 = 2."
    ],
    "result": "İlk durumda 1,50 hedefine ulaşamadık. İkinci durumda aynı iki dakikalık aralıkla hedefi aştık. Merkezler yerinden oynamadan da ayrım iyileşebilir."
  },
  "misconceptions": [
    {
      "myth": "Kolon boyu ikiye katlanınca çözünürlük de ikiye katlanır.",
      "truth": "Diğer koşullar ve birim boydaki plaka sayısı sabitken boyu dört katına çıkarmak çözünürlüğü ikiye katlar. Analiz süresi ise dört katına çıkar."
    },
    {
      "myth": "Bütün lekeler çözücü cephesine yaklaşınca ayrım iyileşir.",
      "truth": "İnce tabaka modelinde p = 0,90 iken bütün lekeler önde ama A ile B arasında 4 mm bile kalmaz."
    },
    {
      "myth": "Alçak bir pik her zaman daha az maddeye işaret eder.",
      "truth": "Doğrusal bir dedektörde aynı bileşenin aynı miktarı iki deneyde farklı sürelere yayılabilir. Daha geniş bir pik daha alçak olsa da altındaki alan aynı kalabilir."
    }
  ],
  "glossary": [
    {
      "term": "Sabit ve hareketli faz",
      "definition": "Kromatografide bir yüzeye yerleştirilmiş katı veya sıvı tabakaya sabit faz, maddeleri onun üzerinden taşıyan akışkana hareketli faz denir."
    },
    {
      "term": "Tutunma faktörü (k)",
      "definition": "Bir bileşenin sabit fazdaki miktarının hareketli fazdaki miktarına oranı. İdeal kolon modelinde fazladan geçen süreyi ölü süreye bölerek hesaplanır."
    },
    {
      "term": "Gecikme faktörü (R_f)",
      "definition": "Lekenin merkezinin aldığı yolun çözücü cephesinin aldığı yola oranı. Her iki yol başlangıç çizgisinden ölçülür."
    },
    {
      "term": "Ölü süre (t_M)",
      "definition": "Sabit fazla hiç etkileşmeyen (k = 0) bir izleyicinin kolonu baştan sona geçmesi için gereken süre."
    },
    {
      "term": "Teorik plaka sayısı (N)",
      "definition": "Kolondaki yayılmayı betimleyen denge basamağı sayısı. Aynı geçiş süresinde N ne kadar büyükse pik o kadar dardır."
    },
    {
      "term": "Seçicilik faktörü (α)",
      "definition": "Geç çıkan bileşenin tutunma faktörünün erken çıkanınkine oranı. İki bileşen eşit ölçüde tutulursa α = 1 olur."
    },
    {
      "term": "Pik çözünürlüğü (R_s)",
      "definition": "Komşu piklerin alıkonma süreleri farkının ortalama taban genişliğine oranı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Plaka sayısı N = L / H bağıntısında L kolon boyu, H bir denge basamağının etkin uzunluğudur. Burada H sabit tutuldu. Gerçek bir kolonda akışın doğrusal hızı u değişince H de değişebilir.",
      "Dolgulu bir kolon için van Deemter modeli H = A + B/u + Cu biçimindedir. A, moleküllerin izlediği yolların farklı olmasıyla ilgilidir. Çok yavaş akışta moleküllerin yol boyunca yayılması (B/u), çok hızlı akışta ise fazlar arasında denge kurmaya yeterli zaman kalmaması (Cu) öne çıkar. Ara hızlarda H en küçük değerine inebilir."
    ],
    "topics": [
      "Van Deemter denklemi ve optimum akış hızı",
      "Ters faz HPLC, UHPLC ve gradyan elüsyon",
      "Kapiler gaz kromatografisi (GC)",
      "Kiral sabit fazlar ve enantiyomer analizi",
      "Biyokimyada afinite ve boyut dışlama kromatografisi",
      "LC–MS ve GC–MS birleşik tayin yöntemleri"
    ]
  },
  "quiz": [
    {
      "question": "Bir çözücü 80 mm yol alırken iki leke 40 ve 60 mm ilerliyor. Aynı koşullarda gecikme faktörleri değişmeden cephe 100 mm’ye gelirse merkezler arasındaki aralık ne olur?",
      "options": [
        "25 mm",
        "20 mm",
        "50 mm"
      ],
      "answer": 0,
      "explanation": "Oranlar 40/80 = 0,50 ve 60/80 = 0,75. Cephe 100 mm’ye vardığında merkezler 50 ve 75 mm’de. Aradaki fark 25 mm."
    },
    {
      "question": "İki pik arasındaki süre 1,2 dk. Genişlikler 0,6 ve 1,0 dk. Taban genişliklerinin ortalamasına göre çözünürlük kaçtır?",
      "options": [
        "0,75",
        "1,20",
        "1,50"
      ],
      "answer": 2,
      "explanation": "Ortalama genişlik (0,6 + 1,0) / 2 = 0,8 dk. Merkezlerin arasındaki süreyi bu ortalamaya böldüğünde 1,2 / 0,8 = 1,50 çıkar."
    },
    {
      "question": "İki bileşenin merkezleri tam olarak çakışıyor. Modelde iki ayrı pik görebilmek için önce neyi denersin?",
      "options": [
        "Aynı kaydın zaman eksenini büyütmeyi",
        "Bileşenlerin tutunmasını farklı ölçülerde değiştirecek bir çözücüyü",
        "İki bileşenin miktarını da aynı oranda artırmayı"
      ],
      "answer": 1,
      "explanation": "Çakışan iki merkezi ayırmak için bir bileşenin ötekine göre daha erken ya da geç çıkmasını sağlamalısın. Yalnız ölçü birimini veya miktarı değiştirmek bunu sağlamaz."
    }
  ],
  "reasoning": [
    {
      "title": "Tek bir tepenin iki açıklaması",
      "example": "Bir kayıtta 6,4 dakikada dar ve simetrik bir tepe var. İkinci bir kayıtta aynı karışım iki farklı zamanda iki tepe veriyor.",
      "prompt": "İlk kayıttan hareketle karışımın tek bileşen içerdiğine karar verebilir miydin? İki bileşenin merkezleri tam aynı anda çıkıyorsa yalnızca tepeleri daraltmak yeter mi?",
      "model": "Bir tepe, tek bir maddeye de aynı anda çıkan iki maddeye de ait olabilir. Merkezler arası uzaklık sıfırken onu hangi pozitif genişliğe bölersen böl çözünürlük sıfırdır. İkinci kayıt, maddelerin farklı sürelerde tutulabildiği bir koşulun neden önemli olduğunu gösterir."
    }
  ],
  "next": [
    {
      "href": "kimyasal-denge-ve-gibbs-enerjisi.html",
      "title": "Kimyasal Denge ve Gibbs Enerjisi: Q, K, ΔG ve Çözünürlük",
      "why": "İki faz arasındaki dağılımın denge sabitiyle ilişkisini incele."
    },
    {
      "href": "organik-kimya-ve-izomeri.html",
      "title": "Organik Kimya ve İzomeri: Fonksiyonel Gruplar, İzomerler ve Kiralite",
      "why": "Benzer yapılı moleküllerin polaritelerinin neden farklılaşabildiğini araştır."
    },
    {
      "href": "spektroskopi-beer-lambert.html",
      "title": "Spektroskopi ve Beer–Lambert Yasası: Absorbans, Kalibrasyon, UV–Vis ve IR",
      "why": "Bir dedektörün ışık ölçümünü nasıl derişime çevirebildiğini gör."
    }
  ],
  "sources": [
    {
      "title": "NobelPrize.org · The Nobel Prize in Chemistry 1952 (Martin ve Synge)",
      "url": "https://www.nobelprize.org/prizes/chemistry/1952/summary/",
      "note": "Archer J. P. Martin ve Richard L. M. Synge'e dağılma kromatografisinin icadı için verilen 1952 Nobel Kimya Ödülü özeti ve tarihçesi (İngilizce)."
    },
    {
      "title": "IUPAC Gold Book · Retardation factor, R_F (R05353)",
      "url": "https://goldbook.iupac.org/terms/view/R05353",
      "note": "Düzlemsel kromatografide gecikme faktörünün resmi IUPAC tanımı ve tutunma faktörüyle ilişkisi (İngilizce)."
    },
    {
      "title": "IUPAC Gold Book · Peak resolution, R_s (P04465)",
      "url": "https://goldbook.iupac.org/terms/view/P04465",
      "note": "İki komşu kromatografik pikin taban genişlikleri üzerinden tanımlanan resmi çözünürlük bağıntısı (İngilizce)."
    },
    {
      "title": "Wikipedia · Chromatography",
      "url": "https://en.wikipedia.org/wiki/Chromatography",
      "note": "Tsvet'in CaCO₃ kolon deneyleri, normal/ters faz ilkeleri, düzlemsel ve kolon kromatografisi yöntemlerinin genel özeti (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Üç renk daha uzağa giderse onları ayırmak kolaylaşır mı?",
    "intro": "Filtre kâğıdına tek bir mürekkep lekesi damlattın. Çözücü yukarı tırmanırken boyaları da taşıyor. Bir boya kâğıda daha uzun süre tutunursa geride kalıyor. En öndeki renge bakıp karar vermeden önce birbirine en yakın iki izi bul.",
    "lens": "Siyah noktalar lekelerin merkezini gösteriyor. Çözücü 50 mm ilerlediğinde morla kırmızı arasında ne kadar yer kaldığına bak. Aynı ölçümü ikinci çözücüyle yap.",
    "takeaway": "Sarı leke daha uzağa giderken mor ve kırmızı birbirine yaklaşabildi. İki izi ayırabilmek için merkezlerin ne kadar uzak, izlerin ne kadar geniş olduğunu birlikte ölç. Kolon çıkışında aynı karşılaştırmayı zaman üzerinden yapabilirsin.",
    "practice": "Kâğıttaki izlerden dedektörün kaydına geç"
  }
};
