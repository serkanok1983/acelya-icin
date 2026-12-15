window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["faz-diyagramlari-ve-hal-degisimleri"] = {
  "slug": "faz-diyagramlari-ve-hal-degisimleri",
  "predict": "Sarı sınır ilerledikçe geride kalan taneciklerin hareket alanı nasıl değişir?",
  "transfer": {
    "prompt": "1 atm’de iki kapta da 0 °C’de toplam 100 g buz ve su var. Özdeş ısıtıcılarla ilk kapta sıcaklık 10 saniye, ikincide 30 saniye sonra yükselmeye başlıyor. Kayıplar yoksa ilk buz kütleleri hakkında ne söyleyebilirsin?",
    "answer": "İki kap da erime sıcaklığından başladığı için bekleme süresince gelen enerji buzu eritir. Aynı güçte 30 saniyede aktarılan enerji 10 saniyedekinin üç katıdır. İkinci kapta başlangıçta ilk kaptakinin üç katı kadar buz vardı. Isıtıcıların gücünü bilmeden gram cinsinden miktarları bulamam."
  },
  "title": "Faz Diyagramları: Gizli Isıdan Üçlü Noktaya",
  "field": "Kimya",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Buz erirken termometre duruyor. Aktarılan enerjiyi say, kalan buzu ölç. Ardından faz haritasında kuru buzun neden sıvılaşmadan gaza geçtiğini araştır.",
  "hook": "Termometre bir dakika boyunca aynı değeri gösterdi. Isıtıcının çalışıp çalışmadığını anlamak için kapta başka neye bakarsın?",
  "bigIdea": "Saf bir maddenin katı ve sıvı hâllerine iki ayrı <strong>faz</strong> diyoruz. Sabit basınçta bu iki faz dengedeyken sıcaklık değişmeden biri büyüyüp öteki küçülebilir. Isınma eğrisindeki yatay bölümde olanı taneciklerin düzeninde ve eriyen buzun kütlesinde görebilirsin.",
  "story": [
    "Bir kaba 0 °C’de sıvı su, ötekine aynı kütlede 0 °C’de buz koy. İkisine de aynı miktarda, buzu tamamen eritmeye yetmeyecek kadar enerji aktar. Birinci kapta termometre yükselir. İkinci kapta termometreyi okuyan bir gözlemci, aynı enerjinin içeri girdiğini fark etmeyebilir.",
    "Isının bu etkisini araştıran Joseph Black’in çalışmalarından kalan “gizli ısı” adı bu ölçüm farkını akla getirir. Termometrenin yanına bir terazi koyarsan katı ve sıvı kütlelerini ayrı ayrı izleyebilirsin. Birlikte tarttığında ise erimenin izini toplam kütlede bulamazsın."
  ],
  "core": [
    {
      "heading": "Termometre neyi kaçırıyor?",
      "body": "Buzun içinde su molekülleri belli konumların çevresinde titreşir. Isı aldıkça düzenli yapı çözülür ve moleküller sıvıda komşularını değiştirebilir. Erime sırasında sıcaklığı değiştirmeden aktarılan enerjiye <strong>gizli ısı</strong> denir.",
      "more": "Isınmayı erimeden ayır",
      "further": "Tek bir fazı ısıtırken gereken enerji kütleye, öz ısıya ve sıcaklık farkına bağlıdır. Örneğin 100 g buzu −20 °C’den 0 °C’ye getirmek için 100 × 2,09 × 20 = 4180 J harcanır. Bu noktada buz daha yeni erimeye başlar.",
      "formula": "Q = m c ΔT",
      "formulaNote": "m gram, c bir gramın sıcaklığını bir derece yükseltmek için gereken enerji, ΔT sıcaklık farkıdır.",
      "advancedFormula": true
    },
    {
      "heading": "Bir saniyede kaç gram erir?",
      "body": "1 atm basınçta 0 °C’deki 1 g buzu eritmek için yaklaşık 333,55 jul (J) gerekir. 500 watt (W) gücündeki ısıtıcı, kayıp yoksa her saniye 500 J aktarır. Eriyecek buz varken bir saniyede 500 / 333,55 ≈ 1,50 g buz sıvıya dönüşür.",
      "more": "Güçten süreye geç",
      "further": "m gram maddeye gram başına L jul vermek gerekiyorsa toplam enerji Q = mL olur. Isıtıcının gücü P ve geçen süre t ise Q = Pt. İkisini eşitle. 1 atm’de kaynayan 1 g suyu buharlaştırmak için gereken 2257 J, erime enerjisinin yaklaşık 6,77 katıdır.",
      "formula": "t = mL / P",
      "formulaNote": "Aynı kütle ve güçte süreleri karşılaştırırken yalnızca iki faz değişiminde gereken enerjilerin oranı kalır.",
      "advancedFormula": true
    },
    {
      "heading": "Hangi faza geçebilirsin?",
      "body": "Faz diyagramında yatay eksen sıcaklık, düşey eksen basınçtır. Basıncı sabit tutup sağa ilerle. Üç fazın dengede buluştuğu <strong>üçlü noktanın</strong> altından geçersen bu haritada sıvı bölgesine uğramazsın. Açık havadaki kuru buz bu yüzden doğrudan gaza geçer.",
      "more": "Kaynama çizgisinin iki ucu",
      "further": "Sıvının denge buhar basıncı dış basınca ulaştığında kaynama başlar. Basıncı düşürürsen bu eşiğe daha düşük sıcaklıkta ulaşırsın. Sıvı ile gazın birlikte dengede olduğu çizgi üçlü noktadan başlar ve kritik noktada son bulur. Her iki kritik değerin de üzerinde tek bir akışkan faz vardır."
    }
  ],
  "lab": {
    "intro": "Önce <a href='#isinma'>ısınma eğrisinde</a> iki yatay bölümü karşılaştır. Ardından <a href='#erime-buharlasma-atolyesi'>tahminini kaydet</a>. <a href='#clausius'>Kaynama</a> ve <a href='#faz-haritasi'>faz haritası</a> deneylerinde basıncın etkisini ayrı ayrı izle.",
    "experiments": [
      {
        "title": "İki yatay bölümün süresi",
        "predict": "100 g buzu 0 °C'de tamamen eritmek mi yoksa 100 °C'deki suyu tamamen buharlaştırmak mı daha uzun sürer? Kütleyi 250 g'a ya da ısıtıcı gücünü 1000 W'a çıkardığında iki platonun süre oranı değişir mi?",
        "do": "Isınma eğrisi deneyinde 100 g ve 500 W ile başla. Isı miktarını 20 kJ, sonra 150 kJ yap. Ölçümleri yaz. Kütleyi 250 g yapıp iki platonun süresine bak. Son olarak başlangıç değerlerine dön ve yalnız gücü 1000 W’a çıkar.",
        "observe": "−20 °C’den başlayan 100 g buz için 20 kJ’da sıvı payı %47,4 ve sıcaklık 0 °C. 150 kJ’da ise buhar payı %31,3 ve sıcaklık 100 °C. 500 W’ta erime 66,71 s, kaynama 451,4 s sürer. 250 g seçince ikisi de 2,5 katına çıkar. 100 g’a dönüp gücü ikiye katlarsan sürelerin ikisi de yarıya iner.",
        "explain": "İlk 4,18 kJ buzu 0 °C’ye getirir. Bu yüzden aynı 20 kJ ile başlangıçta 0 °C’deki örneğe göre daha az buz erir. İki platonun süre oranında kütle ve güç sadeleşir. Geriye 2257 / 333,55 ≈ 6,77 kalır."
      },
      {
        "title": "Su ve etanol hangi sıcaklıkta kaynar?",
        "predict": "Dış basınç 101,33 kPa yerine Everest zirvesindeki 33 kPa ya da basınçlı kaptaki 200 kPa olduğunda suyun kaynama sıcaklığı eşit adımlarla mı kayar? 80 kPa basınç ve 90 °C sıcaklıkta su mu kaynar, etanol mü?",
        "do": "Kaynama deneyinde suyu seç. Sıcaklığı 90 °C’de tutarak dış basıncı 33, 80 ve 200 kPa yap. Hesaplanan kaynama sıcaklıklarını karşılaştır. Ardından basıncı tekrar 80 kPa yapıp etanolü seç.",
        "observe": "Modelde su 33 kPa’da yaklaşık 70,6 °C’de, 80 kPa’da 93,4 °C’de ve 200 kPa’da 120,4 °C’de kaynıyor. 80 kPa’da etanolün kaynama eşiği yaklaşık 72,2 °C. Seçtiğin 90 °C, iki eşiğin arasında.",
        "explain": "Kaynama eğrisinin eğimi sıcaklığa bağlıdır. Basıncı eşit aralıklarla artırınca sıcaklıktaki artışlar giderek küçülür. Aynı dış basınca ulaşmak için gereken sıcaklık maddeye göre de değişir."
      },
      {
        "title": "Kuru buz hangi koşullarda eriyebilir?",
        "predict": "1 atm açık havada süblimleşen CO₂'yi sıvı hâlde görmek için yalnızca sıcaklığı değiştirmek yeter mi, yoksa önce basıncı mı artırmak gerekir? Basıncı kritik noktanın da üstüne çıkarırsan kaynama sınırı kalır mı?",
        "do": "Faz diyagramında karbondioksiti seç. Önce 1 atm’deki yolu izle. Sonra 1000 kPa ve −50 °C için fazı oku. Son olarak 9000 kPa’daki yolda bir kaynama noktası aramayı dene.",
        "observe": "1 atm’de kuru buz yaklaşık −78,5 °C’de doğrudan gaza geçer. 1000 kPa’da erime sınırı −56,46 °C, kaynama sınırı −39,83 °C. Aradaki −50 °C’de sıvı CO₂ var. 9000 kPa’da ise kaynama sınırını göremiyorsun.",
        "explain": "101,325 kPa, CO₂’nin üçlü nokta basıncının altında. 1000 kPa’da sıvıyı görebileceğin bir sıcaklık aralığı var. 9000 kPa ise kritik basıncı aşıyor. Sıkıştırılmış sıvıyı bu basınçta ısıttığında kaynama olmadan süperkritik bölgeye geçiyorsun."
      },
      {
        "title": "Buz hangi koşullarda erimeden gaz olur?",
        "predict": "Kuru buzun açık havada yaptığı doğrudan katı→gaz geçişini su hangi basınç bölgesinde yapar? Basınç 25 000 kPa düzeyine çıktığında buzun erime sıcaklığı CO₂ gibi yükselir mi, yoksa düşer mi?",
        "do": "Faz diyagramında suyu seç. Önce 0,20 kPa’daki yolu izle. Sonra 25 000 kPa’da erime sıcaklığına bak. İkinci değeri 1 atm’deki erime sıcaklığıyla karşılaştır.",
        "observe": "0,20 kPa’da buz yaklaşık −12,93 °C’de doğrudan gaz olur. 25 000 kPa’da modelin verdiği erime sıcaklığı yaklaşık −1,85 °C. Bu, 1 atm’deki değerden düşük.",
        "explain": "0,20 kPa, suyun üçlü nokta basıncının altında. Bu yolda kararlı sıvı bölgesi yoktur. Daha yüksek basınçta gördüğün erime eğrisinin sola yatması, buz erirken hacmin küçülmesiyle ilgilidir."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı enerjinin iki izi",
      "body": "10 kJ enerji, 0 °C’de yaklaşık 30 g buzu eritir. Aynı enerjiyi 100 g sıvı suya verirsen, kaynama başlamadığı sürece sıcaklığı yaklaşık 23,9 °C yükseltir. Hesapta suyun öz ısısı 4,184 J/(g·K)."
    },
    {
      "title": "Buzun erime çizgisi neden sola eğilir?",
      "body": "Sıradan buz eridiğinde aynı kütlenin kapladığı hacim küçülür. Basıncı artırmak daha az hacim kaplayan sıvıyı destekler. Bu yüzden basınç arttıkça suyun bu bölgedeki erime sıcaklığı biraz düşer."
    },
    {
      "title": "Kaynamayı haritada bulmak",
      "body": "Yaklaşık bir kaynama sıcaklığı bulmak için Clausius–Clapeyron bağıntısını kullanabilirsin. Buharı ideal gaz, molar buharlaşma entalpisini sabit al. Suda 1/T = 1/373,15 − (8,3145 / 40 650) ln(p / 101,325) yaz. Basınç p kilopaskal, sıcaklık T kelvin cinsinden. 170 kPa için bulduğun değerden 273,15 çıkarıp deneyin sıcaklık göstergesiyle karşılaştır."
    }
  ],
  "worked": {
    "title": "Yirmi saniye sonra kaç gram buz kaldı?",
    "prompt": "1 atm’de 0 °C’ye ulaşmış 100 g saf buzun üzerine 500 W’lık bir ısıtıcıdan 20 saniye boyunca enerji aktarılıyor. Isı kaybı yok. Kapta ne kadar buz kaldı, termometre ne gösterir?",
    "steps": [
      "Önce saati enerjiye çevir. Her saniye gelen 500 J, 20 saniyede 10 000 J eder. Bu da 10 kJ.",
      "Buzun tamamını eritmek için 100 × 333,55 = 33 355 J gerekir. Elimizdeki enerji bunun altında. Demek ki hâlâ buz var.",
      "Her gram 333,55 J aldığına göre 10 000 / 333,55 ≈ 29,98 g buz erimiştir. Başlangıçtaki 100 gramdan bu miktarı çıkar."
    ],
    "result": "Yaklaşık 70,02 g buz ve 29,98 g sıvı su var. İki faz hâlâ dengede olduğundan sıcaklık 0 °C. Buzun tükendiğini anlamak için yalnızca termometreyi izlemek yetmez."
  },
  "misconceptions": [
    {
      "myth": "Kaynayan saf suya daha çok ısı verirsem sıcaklığı hemen yükselir.",
      "truth": "Basınç sabit ve iki faz dengedeyken gücü artırmak bir saniyede buharlaşan miktarı artırır. 1 atm’de 100 g kaynar suyun tamamını buharlaştırmak 500 W’ta 451,4 s, 1000 W’ta 225,7 s sürer."
    },
    {
      "myth": "Buhar oluştuysa kaynama başlamıştır.",
      "truth": "Islak bir kumaş oda sıcaklığında da kurur. Yüzeyden buharlaşma sürerken sıvının içinde kaynama kabarcıkları oluşması gerekmez."
    },
    {
      "myth": "Buz ısıtılınca her zaman önce erir.",
      "truth": "Saf suyun faz diyagramında 0,20 kPa boyunca ilerle. Katıdan doğrudan gaz bölgesine geçersin."
    }
  ],
  "glossary": [
    {
      "term": "Gizli ısı (ΔH)",
      "definition": "Sabit basınçta bir maddenin sıcaklığı değişmeden bir fazdan ötekine geçmesi için birim kütleye veya mole aktarılması gereken entalpi."
    },
    {
      "term": "Duyulur ısı",
      "definition": "Tek fazlı bir maddenin sıcaklığını ΔT kadar değiştiren ve Q = m·c·ΔT bağıntısıyla hesaplanan ısı enerjisi."
    },
    {
      "term": "Denge buhar basıncı",
      "definition": "Kapalı bir kapta belirli bir sıcaklıkta buharlaşma ile yoğuşma hızlarının eşitlendiği anda buharın uyguladığı basınç."
    },
    {
      "term": "Üçlü nokta",
      "definition": "Saf bir maddenin katı, sıvı ve gaz fazlarının birlikte dengede bulunabildiği, serbestlik derecesi sıfır (F = 0) olan tek (T, P) noktası."
    },
    {
      "term": "Kritik nokta",
      "definition": "Sıvı ve gaz yoğunluklarının eşitlenip buharlaşma gizli ısısının sıfırlandığı, sıvı–gaz sınır eğrisinin sonlandığı uç nokta."
    },
    {
      "term": "Süperkritik akışkan",
      "definition": "Kritik sıcaklık ve kritik basıncın üzerinde oluşan, sıvı benzeri çözücü yoğunluğu ile gaz benzeri yayınırlığı birleştiren tek faz."
    },
    {
      "term": "Süblimleşme",
      "definition": "Bir katının sıvı hâle uğramadan doğrudan gaz hâline geçmesi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Faz haritasındaki çizginin iki yanında farklı fazlar daha kararlıdır. Bir fizikokimya dersinde iki fazın kimyasal potansiyellerini eşitleyerek çizginin eğimini bulabilirsin.",
      "Bir çözeltiyi incelerken sıcaklık ve basınca bileşimi de eklersin. Saf su haritasıyla tuzlu suyun ne zaman donacağını tek başına belirleyemezsin."
    ],
    "topics": [
      "Kimyasal potansiyel ve Gibbs yüzeyleri",
      "Clapeyron ve Antoine–Wagner denklemleri",
      "Fügasite ve gerçek akışkanlar",
      "İkili T–x ve ötektik faz diyagramları",
      "Katı polimorfları ve yüksek basınç fiziği",
      "Kritik olgular ve ikinci mertebe geçişler"
    ]
  },
  "quiz": [
    {
      "question": "Bir kapta 0 °C’deki buz ve su 1 atm’de dengede. Isı aktarımı sürerken termometre hâlâ 0 °C’yi gösteriyor. Erimeyi hangi ölçüm doğrular?",
      "options": [
        "Kabın toplam kütlesinin sabit kalması",
        "Sıvı suyun kütlesinin artması",
        "Geçen sürenin uzaması"
      ],
      "answer": 1,
      "explanation": "Erime sırasında katıdan sıvıya madde geçer. Kap dışına madde çıkmıyorsa aynı toplam kütle, farklı buz ve su paylarıyla elde edilebilir."
    },
    {
      "question": "0 °C’de 50 g saf buzu eritmek için 500 W’lık ısıtıcı kullanıyorsun. Aynı basınçta hem buz kütlesini hem gücü iki katına çıkarırsan kayıpsız modelde erime süresi nasıl değişir?",
      "options": [
        "Aynı kalır.",
        "Yarıya iner.",
        "İki katına çıkar."
      ],
      "answer": 0,
      "explanation": "Buz iki kat enerji ister. Isıtıcı da saniyede iki kat enerji verir. İki durumda da süre 50 × 333,55 / 500 ≈ 33,36 saniyedir."
    },
    {
      "question": "Bir maddenin üçlü noktasındaki basınç 518 kPa. Faz haritasında 101 kPa’da katı bölgesinden başlayıp sağa ilerlediğinde ilk sınırı geçince hangi faza ulaşırsın?",
      "options": [
        "Sıvıya",
        "Süperkritik akışkana",
        "Gaza"
      ],
      "answer": 2,
      "explanation": "101 kPa, üçlü noktanın altındadır. Katı ile gazın sınırını geçtin. Bu geçişe süblimleşme denir."
    }
  ],
  "reasoning": [
    {
      "title": "İki termometre, tek madde",
      "example": "Bir gözlemci saf su kaynarken 100 °C okuyor. Öteki aynı saflıktaki suyun yaklaşık 93 °C’de kaynadığını kaydediyor.",
      "prompt": "İki kayıt da doğru olabilir mi? Kaynama deneyinde hangi ayarı değiştirip neyi karşılaştırırsın?",
      "model": "Her iki ölçüm de doğru olabilir. Dış basınç azaldığında suyun buhar basıncı bu yeni değere daha düşük sıcaklıkta ulaşır. Modelde 101,325 kPa için 100 °C, 80 kPa için yaklaşık 93,4 °C bulurum. Gerçek ölçümleri yorumlamak için iki yerdeki basıncı da öğrenmem gerekir."
    }
  ],
  "next": [
    {
      "href": "termokimya-ve-hess-yasasi.html",
      "title": "Termokimya ve Hess Yasası: Kalorimetre, Döngüler ve Bağlar",
      "why": "Erime sırasında alınan enerjiyi bir kalorimetrede nasıl ölçebileceğini incele."
    },
    {
      "href": "cozeltiler-ve-koligatif-ozellikler.html",
      "title": "Çözeltiler ve Koligatif Özellikler: Raoult, Donma, Kaynama ve Osmoz",
      "why": "Saf suya tuz eklediğinde donma ve kaynama sıcaklıklarına ne olduğunu araştır."
    },
    {
      "href": "termodinamik.html",
      "title": "Termodinamik: PV Diyagramı, İş, Isı ve Çevrimler",
      "why": "Buharlaşan suyun çevreye karşı yaptığı işi hacim değişimine bağla."
    }
  ],
  "sources": [
    {
      "title": "NIST Chemistry WebBook · Su ve Karbondioksit Termofiziksel Verileri",
      "url": "https://webbook.nist.gov/chemistry/",
      "note": "H₂O, CO₂ ve etanol için üçlü nokta, kritik nokta, doygunluk buhar basıncı, öz ısı ve hâl değişimi entalpisi referans verileri (İngilizce)."
    },
    {
      "title": "IUPAC Gold Book · Phase rule",
      "url": "https://goldbook.iupac.org/terms/view/P04533",
      "note": "Dengedeki bir sistemde bileşen sayısı, faz sayısı ve serbestlik dereceleri arasındaki ilişkiyi tanımlar (İngilizce)."
    },
    {
      "title": "Wikipedia · Phase diagram",
      "url": "https://en.wikipedia.org/wiki/Phase_diagram",
      "note": "Tek bileşenli P–T faz diyagramları, Clapeyron ve Clausius–Clapeyron eğimleri, suyun yoğunluk anomalisi ve yüksek basınç buz polimorfları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Sisteme ısı ver": {
      "at": 850,
      "question": "Sarı sınırın gerisindeki beyaz halkayı bul. İzi yalnız bir örgü noktasının çevresinde mi kalmış?",
      "description": "Tanecik başlangıçtaki sırasından ayrılıp alttaki komşusunun yerine yaklaştı. Sıvı payı %85’e çıktı. İki faz hâlâ birlikte ve sıcaklık sabit."
    },
    "Sistemden ısı çek": {
      "at": 850,
      "question": "Beyaz halkanın bıraktığı uzun iz nerede bitiyor? Son hareketleri ile sıvıdaki ilk hareketlerini nasıl ayırt edersin?",
      "description": "İz iki sıra arasına uzanıyor. Şimdi tanecik üst sıradaki yerinin çevresinde titreşiyor. Sıvı payı %15’e indi. Katı büyürken sıcaklık değişmedi."
    }
  },
  "reading": {
    "question": "Buz erirken termometre neden 0 °C’de bekler?",
    "intro": "Bir bardakta büyük bir buz parçası, ötekinde birkaç buz kırıntısı var. İki bardakta da buz ile saf su normal hava basıncında dengede. Termometreler aynı değeri gösteriyor. İkisine de saniyede aynı miktarda ısı verirsen hangi bardakta sıcaklık daha önce yükselir?",
    "lens": "Beyaz halkayla işaretlenen taneciği izle. Sarı sınır onu geçtikten sonra ne kadar uzağa gidebiliyor? Isı akışının yönünü çevirip aynı taneciğe yeniden bak.",
    "takeaway": "Termometre 0 °C’de beklerken buzun kütlesi azalabilir. Isı akışının yönünü görmek için katı ile sıvının sınırını izle. Geçişin hangi sıcaklıkta olacağını belirlerken maddenin cinsini ve basıncı da hesaba kat.",
    "practice": "Son buz parçasının eridiği anı bul"
  }
};
