window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["normal-dagilim"] = {
  "predict": "Seçtiğin atölyede 55 mm ölçümü merkezden kaç standart sapma uzakta olacak? Okun ucu turkuaz bölgenin içinde mi, sınırında mı, dışında mı kalacak?",
  "transfer": {
    "prompt": "Sıcaklığı sabit bir odada termometre hep 2 derece fazla gösteriyor. Bağımsız okuma hatalarının standart sapması 3 derece. Dokuz okumanın ortalamasında hangi iki sayıyı beklersin?",
    "answer": "Ortalamaların standart hatası 3 / √9 = 1 derece olur. Ortalamaların merkezi yine gerçek sıcaklığın 2 derece üstünde kalır. Sabit farkı saptamak için doğruluğunu bildiğim bir ölçümle karşılaştırırım."
  },
  "slug": "normal-dagilim",
  "title": "Normal Dağılım: Toplanan Rastlantıların Çan Eğrisi",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir ölçüm ne kadar sıra dışı? İki cetveli karşılaştır. Ölçümleri tekrarladığında ortalamaların nasıl toplandığını, cetvel kaydığında neyin değiştiğini gör.",
  "hook": "50 mm beklerken 55 mm okudun. Aradaki fark büyük mü? İki atölyede de parçaların ortalama boyu 50 mm. Birinde hemen her parça bu boya çok yakın, diğerinde boylar daha geniş bir aralığa yayılıyor. Aynı 55 mm’lik parçayı hangi atölyede görünce daha çok şaşırırdın?",
  "bigIdea": "Normal dağılımda <strong>ortalama</strong> çanın merkezini, <strong>standart sapma</strong> genişliğini belirler. Bir uzunluğun ne kadar sıra dışı olduğunu anlamak için onu kendi dağılımının cetvelinde oku. Bir aralığın olasılığını ise eğrinin altında o aralığa düşen alan verir.",
  "story": [
    "İki atölyenin her birinde en kısa parçadan en uzuna doğru bir sıra kur. Her sıranın ortalamasına bir işaret koy, sonra o atölyenin standart sapması kadar bir şerit kes. Elindeki parçanın ortalamadan uzaklığını bu şeritle ölç. Aynı beş milimetre bir atölyede tam bir şerit, öbüründe şeridin yalnızca bir bölümü eder.",
    "Şimdi üretimden ölçüm masasına geç. Masada tek bir çubuk var. Onu her seferinde yeniden yerleştirip ölçtüğünde küçük okuma farkları görüyorsun. Dört okumayı ortalayıp defterine bir nokta koy. Bu işi birçok kez tekrarlarsan defterdeki her nokta dört ayrı okumayı özetler.",
    "Noktaların birbirine yaklaşması seni yanıltabilir. Cetvel her defasında dört milimetre fazla gösteriyorsa yüz kez de ölçsen bu fazlalığı ortalamaya katarsın. Bu yüzden bir kümeye bakarken ne kadar sıkı toplandığını ve nerede toplandığını ayrı ayrı incele."
  ],
  "core": [
    {
      "heading": "Ortak bir cetvel",
      "body": "Ölçümden ortalamayı çıkar. Farkı standart sapmaya böldüğünde birimsiz bir sayı, yani standart puan elde edersin. İşareti merkezin hangi yanında olduğunu, büyüklüğü kaç standart sapma uzaklaştığını gösterir.",
      "more": "55 mm’lik bir parça için ilk atölyede (55 − 50) / 5 = 1, ikincide (55 − 50) / 8 = 0,625 bulursun. İkinci atölyede aynı boy merkeze göre daha sıradandır.",
      "further": "Merkezi çıkarıp ölçeği değiştirmek sıralamayı korur. Bu dönüşüm sağa çarpık bir dağılımın çarpıklığını gidermez.",
      "formula": "z = (x − μ) / σ",
      "formulaNote": "μ ortalama, σ pozitif standart sapma ve x tek bir ölçümdür.",
      "advancedFormula": true
    },
    {
      "heading": "Yüksekliğin altındaki alan",
      "body": "Normal dağılımda ortalamanın bir standart sapma altı ile üstü arasında yaklaşık %68,27 olasılık vardır. İki standart sapmaya kadar genişlettiğinde bu oran %95,45’e çıkar. İki durumda da saydığın şey eğrinin altındaki alan.",
      "more": "Animasyonun boncukları normal dağılımı temsil eden sonlu bir dizidir. Boncukların verdiği oran ile sürekli eğrinin alanı tam olarak aynı olmak zorunda değil.",
      "further": "Bir uzunluk aralığını daraltırken eğrinin yüksekliği büyük kalsa bile alan sıfıra yaklaşır. Sürekli bir dağılımda tam bir noktaya düşme olasılığı sıfırdır.",
      "advancedFormula": false
    },
    {
      "heading": "Ortalamanın kendi dağılımı",
      "body": "Aynı dağılımdan bağımsız ölçümler alıp her birinde n ölçüm bulunan çok sayıda grup oluştur. Her grubun ortalamasını al. Bu ortalamaların standart sapmasına standart hata denir.",
      "more": "Her grupta dört ölçüm yerine on altı ölçüm kullanırsan standart hata yarıya iner. Yalnızca grup sayısını artırırsan aynı dağılımın şeklini daha ayrıntılı görürsün.",
      "further": "Bağımsız ölçümlerin varyanslarını toplarsın. Toplamı n’ye bölüp ortalama alırken varyans n²’ye bölünür. Sonuç σ²/n olur. Karekökü standart hatadır.",
      "formula": "SE = σ / √n",
      "formulaNote": "Aynı dağılımdan bağımsız ölçümlerde geçerlidir. Tek gözlemdeki yayılım σ olarak kalır.",
      "advancedFormula": true
    },
    {
      "heading": "Çan ne zaman ortaya çıkar?",
      "body": "Ölçümlerin kendisi normal dağılıyorsa bağımsız ölçümlerin ortalaması her grup büyüklüğünde normaldir. Bir zarın yüzleri gibi farklı bir dağılımdan da başlayabilirsin. O zaman ortalamaların şekli örneklem büyüdükçe çana yaklaşabilir.",
      "more": "Merkezi limit teoreminin burada kullandığımız biçimi, aynı dağılımdan gelen bağımsız gözlemler ve sonlu, sıfırdan büyük varyans varsayar. Standartlaştırılmış ortalamanın dağılımı standart normale yaklaşır.",
      "further": "Çarpık bir dağılımda bu yakınlaşma yavaş olabilir. Otuz gözlem her durumda yeterli sayılmaz. Q–Q grafiği, özellikle uçlardaki sapmaları bir doğruya göre görmeni sağlar.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Bir seferde tek ayarı değiştir. Benzetimi karşılaştırırken aynı tohumu kullanırsan rastgele seçimleri tekrarlayabilirsin.",
    "experiments": [
      {
        "title": "Çivilerin bıraktığı iz",
        "id": "deney-bin-top-binom-kurami-tutuyor-mu",
        "predict": "Beş sırada sağa sapma olasılığı onda birse en çok top hangi kutuya düşer?",
        "do": "Galton tahtasında beş sıra ve p = 0,1 ayarını seç. Bin top ekle. En soldaki kutuyu diğerleriyle karşılaştır.",
        "observe": "Hiç sağa gitmeme olasılığı 0,9’un beşinci kuvveti, yaklaşık %59. Topların çoğunu tek bir kutuda görebilirsin.",
        "explain": "Beş kararın her birinde sola gitme olasılığı yüksek. Simetrik bir çan bu yığılmayı iyi temsil edemez."
      },
      {
        "title": "Satır sayısını artır",
        "id": "deney-normal-yaklasimin-kirildigi-yer-p-0-1",
        "predict": "Çivi sırası sayısı artınca sağa sapma sayısı her değeri eşit sıklıkta mı alır?",
        "do": "Aynı p = 0,1 ile elli sıra ayarına geç. Bin top daha bırak ve en kalabalık kutunun yerini izle.",
        "observe": "Sağa sapma sayısının beklenen değeri artık 50 × 0,1 = 5. Yığılma sol uçtan içeri kayar.",
        "explain": "Top sayısı görülen oranların kararlılığını, çivi sırası sayısı tek topun geçtiği karar sayısını değiştirir."
      },
      {
        "title": "Bir bekleyişin ortalaması",
        "id": "deney-ustel-bekleme-sureleri-cana-doner-mi",
        "predict": "Üstel bekleme sürelerini otuzar otuzar ortalarsan uzun sağ kuyruk nasıl görünür?",
        "do": "Merkezi limit bölümünde üstel dağılımı seç. Önce bir, sonra otuz gözlemle kalan örneklemleri hemen çek. Q–Q noktalarını karşılaştır.",
        "observe": "Orta bölümdeki noktalar çoğu zaman doğruyu daha yakından izler. En uç noktalara ayrıca bak.",
        "explain": "Ortalamayı oluşturan bağımsız terimler arttıkça tek bir uzun bekleyişin ağırlığı azalır."
      },
      {
        "title": "Yüz aralığın hepsi mi?",
        "id": "deney-95-guven-neyin-yuzde-95-i",
        "predict": "%95 güven düzeyinde kurulan yüz aralıktan tam beşinin hedefi kaçırması gerekir mi?",
        "do": "Güven aralıklarında bilinen standart sapmayı kullan. Aralıkları oluştur, kapsama oranını kaydet ve yeni tohumla yinele.",
        "observe": "Kurulan aralıklar değişir, hedef alınan ortalama sabit kalır. Kapsama oranlarını karşılaştır.",
        "explain": "%95 güven, yöntemin uzun dönemdeki kapsama oranıdır. Her yüz aralığa tam beş kaçırma garantisi vermez."
      }
    ]
  },
  "wow": [
    {
      "title": "Yüksek çan, küçük olasılık",
      "body": "Merkez hedef aralığın dışındaysa daralan çanın tepe noktası yükselirken hedefe düşen alan küçülebilir."
    },
    {
      "title": "Yarım hata",
      "body": "Bağımsız ölçüm sayısını ikiye katlamak standart hatayı ancak √2’ye böler. Yarıya indirmek için dört kat veri gerekir."
    },
    {
      "title": "Aynı sırada",
      "body": "Bütün okumaları kendi dağılımlarının ortak ortalaması ve standart sapmasıyla dönüştürdüğünde en uzun parça yine en uzun parçadır."
    }
  ],
  "worked": {
    "title": "Dört okuma mı, on altı mı?",
    "prompt": "Gerçek boyu 50 mm olan bir çubukta her okuma ortalama 50 mm ve standart sapma 4 mm ile normal dağılıyor. Bağımsız okumaların ortalaması 48 ile 52 mm arasında kalsın istiyorsun. Dört ölçümden on altıya geçtiğinde olasılık nasıl değişir?",
    "steps": [
      "Aralık iki yana eşit uzanıyor. Sınırların merkezden uzaklığı 2 mm.",
      "Dört ölçümde standart hata 4 / √4 = 2 mm. Sınırlar merkezin birer standart sapma uzağında. Ortalamaların yaklaşık %68,27’si bu aralıkta kalır.",
      "On altı ölçümde standart hata 4 / √16 = 1 mm. Aynı sınırlar artık merkezin iki standart sapma uzağında. Olasılık yaklaşık %95,45."
    ],
    "result": "Ölçüm sayısı dörde katlandı, standart hata yarıya indi. Aralık aynı kaldığı hâlde altına aldığı olasılık arttı. Bu sonuçta cetvelin ortalamada doğru okuması önemli."
  },
  "misconceptions": [
    {
      "myth": "Standartlaştırınca her dağılım normal olur.",
      "truth": "Standartlaştırma merkezi ve birimi değiştirir. İki tepeli bir dağılımın iki tepesi yerinde kalır."
    },
    {
      "myth": "Tekrar sayısı artınca bütün hatalar silinir.",
      "truth": "Bağımsız dalgalanmalar ortalamada azalır. Cetvelin her okumaya eklediği sabit miktar kalır."
    }
  ],
  "glossary": [
    {
      "term": "Normal dağılım",
      "definition": "Ortalaması çevresinde simetrik, çan biçimli sürekli olasılık dağılımı."
    },
    {
      "term": "Standart sapma",
      "definition": "Varyansın karekökü, ölçümlerin kendi biriminde yayılım ölçüsü."
    },
    {
      "term": "Standart puan",
      "definition": "Bir değerin ortalamadan işaretli uzaklığının standart sapmaya oranı."
    },
    {
      "term": "Standart hata",
      "definition": "Bir tahmin edicinin örnekleme dağılımındaki standart sapması."
    },
    {
      "term": "Yoğunluk",
      "definition": "Bir aralıktaki integrali o aralığın olasılığını veren fonksiyon."
    },
    {
      "term": "Merkezi limit teoremi",
      "definition": "Uygun koşullarda standartlaştırılmış toplamların dağılımının normale yaklaşmasını açıklayan teorem."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Normal yaklaşımın kalitesini incelerken hangi bölgeyle ilgilendiğini belirt. Ortadaki çok sayıda gözlem iyi uyuşsa bile nadir olayların olasılıkları önemli ölçüde farklı çıkabilir.",
      "Ölçümler ortak bir etkenden kaynaklanan dalgalanmaları paylaşıyorsa toplamın varyansında kovaryans terimleri de bulunur. Bu durumda standart hata için bağımsızlık formülünü yeniden değerlendirmek gerekir."
    ],
    "topics": [
      "Moment üreten ve karakteristik fonksiyonlar",
      "Büyük sayılar yasası",
      "Lindeberg ve Lyapunov koşulları",
      "Hipotez testleri ve p değerleri",
      "Regresyon ve Ekonometri",
      "Deney Tasarımı: örneklem büyüklüğü ve güç",
      "Bayesçi güvenilirlik aralıkları",
      "Bootstrap ve yeniden örnekleme"
    ]
  },
  "quiz": [
    {
      "question": "Merkez 50 mm ve standart sapma 8 mm ise 46 mm’nin standart puanı kaçtır?",
      "options": [
        "−0,5",
        "+0,5",
        "−4"
      ],
      "answer": 0,
      "explanation": "46 − 50 = −4 mm. Sekize bölünce merkezin yarım standart sapma altında olduğunu bulursun."
    },
    {
      "question": "Tek ölçümün standart sapması 6 mm. Dokuz bağımsız ölçümün ortalamasının standart hatası nedir?",
      "options": [
        "6 mm",
        "2 mm",
        "3 mm"
      ],
      "answer": 1,
      "explanation": "Ölçüm sayısının karekökü üçtür. Altıyı üçe böldüğünde iki milimetre kalır."
    },
    {
      "question": "Cetvel hep 4 mm fazla gösteriyor. Daha çok bağımsız ölçüm ortalandığında ne beklersin?",
      "options": [
        "Sabit fark yok olur.",
        "Hedef değişir.",
        "Ortalama yanlış merkez çevresinde sıkılaşır."
      ],
      "answer": 2,
      "explanation": "Her okumaya eklenen aynı 4 mm, toplamı ölçüm sayısına böldüğünde de ortalamada kalır."
    }
  ],
  "next": [
    {
      "href": "pascal-ucgeni.html",
      "title": "Pascal Üçgeni",
      "why": "Galton tahtasında belli bir kutuya kaç yol çıktığını say."
    },
    {
      "href": "rastgele-yuruyus.html",
      "title": "Rastgele Yürüyüş",
      "why": "Biriken adımların yayılımıyla ortalamaların daralmasını karşılaştır."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Bir aralık kurma yönteminin gerçek ortalamayı hangi sıklıkta kapsadığını araştır."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Yeni bir gözlemin olası açıklamalara verdiğin ağırlıkları nasıl değiştirdiğini gör."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Using the Normal Distribution",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/6-2-using-the-normal-distribution",
      "note": "Standart puanlara dönüşüm ve eğri altındaki olasılık alanları."
    },
    {
      "title": "OpenStax · The Central Limit Theorem for Sample Means",
      "url": "https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages",
      "note": "Örneklem ortalamalarının dağılımı ve standart hata."
    },
    {
      "title": "Wikipedia · Central limit theorem",
      "url": "https://en.wikipedia.org/wiki/Central_limit_theorem",
      "note": "Klasik, Lyapunov ve Lindeberg biçimleri, yakınsama hızı ve tarihçe: de Moivre, Laplace, Galton'un sözleri ve Pólya'nın 1920'deki adlandırması (İngilizce)."
    },
    {
      "title": "Vikipedi · Normal dağılım",
      "url": "https://tr.wikipedia.org/wiki/Normal_da%C4%9F%C4%B1l%C4%B1m",
      "note": "Yoğunluk fonksiyonu, standartlaştırma, 68–95–99.7 kuralı ve hata fonksiyonu üzerine Türkçe bir başlangıç."
    },
    {
      "title": "Wikipedia · Student's t-distribution",
      "url": "https://en.wikipedia.org/wiki/Student%27s_t-distribution",
      "note": "Gosset'in 1908 makalesi ve takma adı, Fisher'ın katkısı, serbestlik derecesi ve t ile kurulan güven aralıkları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "50 mm beklerken 55 mm okudun. Aradaki fark büyük mü?",
    "intro": "İki atölyede de parçaların ortalama boyu 50 mm. Birinde hemen her parça bu boya çok yakın, diğerinde boylar daha geniş bir aralığa yayılıyor. Aynı 55 mm’lik parçayı hangi atölyede görünce daha çok şaşırırdın?",
    "lens": "Mercan renkli ok 55 mm’yi gösteriyor. Sağdaki sarı çizgi, ortalamanın bir standart sapma üzerinde. Cetvel değişirken ok çizginin neresinde kalıyor?",
    "practice": "Hedefi sabitle, ölçüm sayısını değiştir",
    "takeaway": "Bir ölçümün ortalamaya uzaklığını standart sapmayla karşılaştır. Birden çok bağımsız ölçümün ortalamasına geçtiğinde standart hatayı kullan. Tekrar, rastgele dalgalanmayı azaltır. Cetvelin her okumaya eklediği sabit hatayı korur."
  },
  "moments": {
    "5 mm": {
      "at": 500,
      "question": "Okun sağdaki sarı çizgiyle çakışmasını hangi iki uzunluğun eşitliği açıklıyor?",
      "description": "Merkez 50 mm, sağ sınır 55 mm. Ölçümün merkezden 5 mm uzaklığı bir standart sapma ediyor."
    },
    "8 mm": {
      "at": 500,
      "question": "Sağ sınır artık 58 mm. Merkezden 55 mm’ye kadar olan mesafe sarı çizgiye kadar olanın kaçta kaçı?",
      "description": "Ok ile merkez arasındaki 5 mm, merkez ile sınır arasındaki 8 mm’nin sekizde beşi. Standart puan 0,625."
    }
  }
};
