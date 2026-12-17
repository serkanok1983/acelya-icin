window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["rastgele-yuruyus"] = {
  "slug": "rastgele-yuruyus",
  "title": "Rastgele Yürüyüş: Sarhoşun Yolu, Şansın Yasası",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "On altı kısa yolu izle. Son adımda evde olmakla eve ilk kez dönmeyi ayır. Binlerce adım attığında yürüdüğün yolla başlangıca uzaklığını karşılaştır.",
  "hook": "Dördüncü adımda evdesin. İlk kez mi döndün? Bir sokağın ortasındaki evinden çıkıyorsun. Her adımda yeniden para at. Yazı gelirse bir kapı sağa, tura gelirse bir kapı sola git. Dört adımın sonunda evinin önünde duran iki kişi düşün. Birinin daha önce de evin önünden geçmiş olması mümkün mü?",
  "predict": "Seçtiğin son adımda kaç yol evde bitecek? O ana kadar eve en az bir kez dönmüş kaç yol olacak? İki sayının eşit olmasını bekliyor musun?",
  "transfer": {
    "prompt": "Bir robot sağa ya da sola birer kare gidiyor. Beş adım sonunda başlangıçtan bir kare uzakta olduğunu biliyorsun. Hiç geri dönmeden de bu konuma ulaşabilir mi? Aynı konumda biten iki yol yaz.",
    "answer": "Üç sağ ve iki sol adım robotu bir kare sağda bırakır. Önce üç sağ, sonra iki sol giderse arada sıfırı görmez. Sağ, sol, sağ, sol, sağ sırasındaysa başlangıca iki kez uğrar."
  },
  "bigIdea": "<strong>Rastgele yürüyüşte</strong> adımlar birikir. Dört adım attığını bilmek ne kadar yol yürüdüğünü söyler. Nerede kaldığını bulmak için yönleri, eve ilk kez ne zaman döndüğünü bulmak için de yönlerin sırasını bilmen gerekir.",
  "story": [
    "Defterine iki yürüyüş çiz. İlkinde sağa, sola, sağa, sola git. İkincisinde önce iki adım sağa, sonra iki adım sola git. İkisinde de dördüncü adımı aynı kapının önünde bitirdin. İkinci adımda evde karşılaşmak için söz verseydiniz hanginiz beklerdi?",
    "Şimdi yalnız üçüncü adımın fotoğrafı var. Evin bir kapı sağında üç yürüyüşçü görüyorsun. Biri iki adım sağa gitmiş, sonra geri gelmiş. Diğer ikisi eve döndükten sonra sağa çıkmış. Son adıma aynı yerden başlayacaklar ama ilk dönüşleri hakkında aynı şeyi söyleyemezsin.",
    "Binlerce adım için bütün yolları çizmek yerine çok sayıda yürüyüşün son noktasını işaretleyebilirsin. Evden eşit uzaklıkta, karşıt yönlerde duran iki yürüyüşçünün konum ortalaması sıfır olur. İkisi de evde olmayabilir. Bulutun ne kadar yayıldığını nasıl ölçerdin?"
  ],
  "core": [
    {
      "heading": "İki adımdan dört yol çıkar",
      "body": "İlk adımda sağa ya da sola gidebilirsin. Her olasılığın ardından iki seçenek daha var. İki kez sağa, iki kez sola ya da her yöne birer kez gidebilirsin. Son durumda sırayı değiştirmek yeni bir yol verir.",
      "more": "Böylece iki adımda üç konuma dört yoldan ulaşırsın. Para adil ve atışlar bağımsız ise dört yolun her biri eşit olasılıklıdır. Konumlar ise eşit olasılıklı değildir.",
      "further": "Bir konuma ulaşmak için bir önceki adımda sağ ya da sol komşuda bulunmalısın. İki komşuya giden yol sayılarını topladığında Pascal üçgenini elde edersin.",
      "advancedFormula": false
    },
    {
      "heading": "Dönüşün zamanını belirt",
      "body": "Sıfırda bitmek için sağ ve sol adım sayılarının eşit olması gerekir. Bu yüzden tek sayıda adımın sonunda sıfıra ulaşamazsın. Yine de arada sıfıra uğramış olabilirsin.",
      "more": "İlk dönüşü ararken başlangıcı sayma. İlk adımdan sonra sıfırı ilk gördüğün anı işaretle. Daha sonraki dönüşler bu anı değiştiremez.",
      "further": "Toplam adım sayısı 2m olsun. Sıfırda bitmek için m adımı sağa, m adımı sola atmalısın. Sağ adımların yerlerini seçerek bütün bu yolları sayabilirsin.",
      "formula": "P(S₂ₘ = 0) = C(2m, m) / 2²ᵐ",
      "formulaNote": "Bu formül bağımsız ve eşit olasılıklı birim adımlarda tam 2m anında sıfırda olmayı hesaplar. İlk dönüş için eski ziyaretleri de elemek gerekir.",
      "advancedFormula": true
    },
    {
      "heading": "Bulutun genişliği",
      "body": "Sola ve sağa aynı olasılıkla gidildiğinde ortalama konum evde kalır. Uzaklıkları ölçmek için her konumun karesini al, bu kareleri ortala ve karekökünü bul. Eksi değerler artık artıları götürmez. Bu ölçüye kareli ortalama uzaklık denir.",
      "more": "Bağımsız ve yönsüz birim adımların her biri ortalama karesel uzaklığa bir birim ekler. Yüz adımda kareli ortalama uzaklık 10, dört yüz adımda 20 olur.",
      "further": "Önceki konuma yeni adımı ekleyip toplamın karesini aç. İki kat çarpımın beklenen değeri sıfırdır. Yeni adımın karesi ise her zaman birdir. Bu hesap her adımda aynı biçimde yinelenir.",
      "formula": "√E[Sₙ²] = √n",
      "formulaNote": "Sₙ tek boyuttaki konum, n adım sayısı. Bu ölçü ile mutlak uzaklıkların aritmetik ortalaması farklıdır.",
      "advancedFormula": true
    },
    {
      "heading": "Rüzgâr da varsa",
      "body": "Sağa gitme olasılığı %60, sola gitme olasılığı %40 olsun. Bir adımda ortalama 0,6 − 0,4 = 0,2 birim sağa ilerlersin. Yüz adım sonunda beklenen konum artık sıfırdan 20 birim sağdadır.",
      "more": "Bu değişime sürüklenme denir. Bulutun merkezi yer değiştirirken noktalar yeni merkezin çevresine yayılmayı sürdürebilir.",
      "further": "Sabit yön olasılıkları ve bağımsız adımlarda ortalama kayma adım sayısıyla orantılıdır. Merkez çevresindeki standart sapma ise adım sayısının kareköküyle büyür.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Bir tam sayım ile benzetimi karşılaştırırken önce yürüyüş kuralını belirle. Tohumu sabit tutarsan aynı yürüyüşleri yeniden izleyebilirsin.",
    "experiments": [
      {
        "title": "İlk dönüşü yakala",
        "id": "deney-bulut-ne-kadar-uzaga-gider-n-mi-0-886-n-mi",
        "predict": "Dördüncü adımda evde olan altı kartın kaçında iki sarı halka görürsün?",
        "do": "On altı kartta son konum kuralını seç. Dördüncü adımda aydınlanan yolların hangilerinin ikinci adımda da sıfıra dokunduğuna bak.",
        "observe": "Dört kartta iki sarı halka, ikisinde tek sarı halka var. İlk dönüş seçeneğiyle ikinci grubu ayır.",
        "explain": "İkinci adımda eve dönmenin iki yolu var. O noktadan iki adım daha atıp yeniden dönmenin de iki yolu var. Çarpımları dört eder."
      },
      {
        "title": "Yüz kat süre",
        "id": "deney-murekkep-damlasi-on-kat-uzaga-yuz-kat-sure",
        "predict": "Adım sayısını yüzden on bine çıkarırsan kareli ortalama uzaklık kaç katına çıkar?",
        "do": "Düzlemde kafes modelinde önce yüz, sonra on bin adım seç. Hemen tamamla düğmesiyle iki bulutun ölçülerini karşılaştır.",
        "observe": "Birim adımda kareli ortalama uzaklık için kuramsal değerler 10 ve 100. Ekranın ölçeğini de kontrol et.",
        "explain": "Süre yüz katına çıktığında kareli ortalama uzaklık on katına çıkar. Benzetim sonuçları sınırlı sayıda örneğe dayanır."
      },
      {
        "title": "Merkezi kaydır",
        "id": "deney-suruklenme-ve-yayilma-iki-standart-hatalik-bir-uyari",
        "predict": "Sağ adım olasılığını 0,5’ten 0,6’ya çıkarınca yüz adımın sonunda konum ortalaması nereye gider?",
        "do": "Tek boyutta yüz adımı seç. Eşit olasılıkla ve sürüklenme ayarıyla iki yürüyüş grubunu tamamla.",
        "observe": "İlk ortalamayı sıfırla, ikinciyi +20 ile karşılaştır. Noktaların bu merkezlerin çevresine ne kadar yayıldığına da bak.",
        "explain": "Her adımdaki 0,2 birimlik ortalama sağa kayma yüz adımda birikir. Tek bir yürüyüşün orada biteceği garanti edilmez."
      },
      {
        "title": "Gözlemi ne zaman kestin?",
        "id": "deney-doner-mi-donmez-mi-polya-nin-uc-boyutu",
        "predict": "Bin adım boyunca dönmeyen bir yürüyüşçünün hiçbir zaman dönmeyeceğini söyleyebilir misin?",
        "do": "Geri dönüş bölümünde gözlem süresini değiştir. Bir, iki ve üç boyut için başlangıca dönmüş olanların oranlarını izle.",
        "observe": "Daha uzun izlediğinde geç dönenleri yakalayabilirsin. Son adıma kadar dönmeyenlerin sonraki yolu bilinmiyor.",
        "explain": "Sonlu deneyden sonsuz süreye doğrudan geçemezsin. Simetrik kafes yürüyüşünde bir ve iki boyutta er geç dönüş olasılığı bir, üç boyutta birden küçüktür."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı son, farklı geçmiş",
      "body": "Üçüncü adımda aynı kapıya gelen üç yoldan ikisi daha önce evden geçmiş olabilir. Son fotoğrafta bunu ayırt edemezsin."
    },
    {
      "title": "İki uzaklık",
      "body": "Dört sağ adım atan da iki sağ ve iki sol adım atan da dört birim yol alır. Biri dört birim uzakta, diğeri evdedir."
    },
    {
      "title": "Tek adımlar",
      "body": "Her birim adım konumun tek ya da çift oluşunu değiştirir. Yüz birinci adımda başlangıçta olmayı bekleyemezsin."
    }
  ],
  "worked": {
    "title": "Aynı on altı karta üç soru",
    "prompt": "Adil bir parayla dört bağımsız adım atıyorsun. Son anda evde olma, ilk kez o anda eve dönme ve o ana kadar en az bir kez dönme olasılıklarını bul.",
    "steps": [
      "Her adımda iki seçenek var. Dört adım için 2 × 2 × 2 × 2 = 16 eşit olasılıklı yol elde edersin.",
      "Son anda evde olmak için iki sağ adımın yerini seç. Dört yerden ikisini 6 yolla seçersin. Sonuç 6/16.",
      "İkinci adımda eve uğramamak için önce iki adım aynı yönde git. Sonra ters yönde iki adım at. Başlangıç yönünü seçmenin iki yolu var. İlk kez dördüncü adımda dönüş 2/16.",
      "İkinci adımda dönen iki başlangıcın her birini dört şekilde tamamlayabilirsin. Bu sekiz yola ilk kez dördüncüde dönen ikisini ekle."
    ],
    "result": "Dördüncü adımda evde olma olasılığı %37,5. İlk kez o anda dönme %12,5. Dördüncü adıma kadar en az bir kez dönme ise %62,5. Olayların tanımını değiştirince aynı kartlardan farklı sayılar çıkıyor."
  },
  "misconceptions": [
    {
      "myth": "Her adım eşit olasılıklıysa her konum eşit olasılıklıdır.",
      "truth": "Aynı konumda biten birden fazla yol olabilir. İki adımda merkezin iki, sağ ucun bir yolu vardır."
    },
    {
      "myth": "Ortalama konum sıfırsa herkes eve dönmüştür.",
      "truth": "Sağ ve sol taraftaki konumlar birbirini dengeleyebilir. Tek adımda bile ortalama sıfır olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Rastgele yürüyüş",
      "definition": "Konumu, birbirine eklenen rastgele adımlarla değişen süreç."
    },
    {
      "term": "Yer değiştirme",
      "definition": "Bitiş konumu ile ilk konum arasındaki yönlü fark."
    },
    {
      "term": "İlk dönüş",
      "definition": "Başlangıçtan ayrıldıktan sonra ilk kez aynı noktaya gelme."
    },
    {
      "term": "Kareli ortalama uzaklık",
      "definition": "Uzaklıkların karelerinin ortalamasının karekökü."
    },
    {
      "term": "Sürüklenme",
      "definition": "Rastgele adımların belirli bir yöndeki ortalama kayması."
    },
    {
      "term": "Difüzyon",
      "definition": "Parçacıkların rastgele hareketlerle zaman içinde yayılması."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Yürüyüşün sonraki yönü geçmişten bağımsız olduğunda bugünkü konum bir sonraki konumun dağılımını belirler. Bu Markov özelliğidir. Daha önce eve uğrayıp uğramadığını anlamak için ayrıca bir kayıt gerekir.",
      "Parçacık bulutunda tek bir çizgiyi izlemek yerine yoğunluğun zamanla nasıl yayıldığını inceleyebilirsin. Adım boyunu ve süresini birlikte küçülten uygun bir ölçekleme difüzyon denklemine götürür."
    ],
    "topics": [
      "Markov zincirleri",
      "Brown hareketi ve Wiener süreci",
      "Difüzyon (ısı) denklemi",
      "Itô hesabı ve stokastik diferansiyel denklemler",
      "İlk geçiş süreleri",
      "Yürüyüşler ve elektrik devreleri",
      "Kendini kesmeyen yürüyüşler ve polimerler"
    ]
  },
  "quiz": [
    {
      "question": "Bir doğru üzerinde yedi birim adımdan sonra sıfırda bitme olasılığı nedir?",
      "options": [
        "Yarımdır.",
        "Sıfırdır.",
        "Yönlerin sırasına göre değişir."
      ],
      "answer": 1,
      "explanation": "Yedi adımı sağ ve sol olarak iki eşit gruba ayıramazsın."
    },
    {
      "question": "Yüz adımın kareli ortalama uzaklığını üç katına çıkarmak için yönsüz birim adımlarla toplam kaç bağımsız adım gerekir?",
      "options": [
        "300 adım",
        "600 adım",
        "900 adım"
      ],
      "answer": 2,
      "explanation": "Karekökü üç katına çıkarmak için adım sayısını dokuzla çarparsın."
    },
    {
      "question": "Sağ, sağ, sol, sol dizisi için ilk dönüş hangi adımda olur?",
      "options": [
        "Dördüncü",
        "İkinci",
        "Üçüncü"
      ],
      "answer": 0,
      "explanation": "Konumlar sırayla +1, +2, +1 ve 0. İlk sıfır dördüncü adımdadır."
    }
  ],
  "next": [
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Bağımsız adımları toplamakla ortalamalarını almak arasındaki farkı incele."
    },
    {
      "href": "ideal-gaz.html",
      "title": "İdeal Gaz",
      "why": "Tek bir parçacığın izinden çok sayıda parçacığın davranışına geç."
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Şansın kuşaklar boyunca bir sıklığı nasıl değiştirdiğini izle."
    },
    {
      "href": "pi-yaklasimi.html",
      "title": "π Yaklaşımı",
      "why": "Tekrar sayısının tahminin yayılımını nasıl etkilediğini araştır."
    }
  ],
  "sources": [
    {
      "title": "Feynman Lectures · Cilt I, Bölüm 6: Probability",
      "url": "https://www.feynmanlectures.caltech.edu/I_06.html",
      "note": "6-3 'The random walk' kısmı: N adımda kök ortalama kare uzaklığın √N olduğunu çapraz terimlerin ortalamada sıfırlanmasıyla gösterir (İngilizce)."
    },
    {
      "title": "Wikipedia · Random walk",
      "url": "https://en.wikipedia.org/wiki/Random_walk",
      "note": "Kafes yürüyüşleri, Pearson'ın 1905 mektubu, Pólya'nın yineleme teoremi, Kakutani'ye atfedilen söz, Rayleigh dağılımı ve uygulamalar (İngilizce)."
    },
    {
      "title": "Wikipedia · Gambler's ruin",
      "url": "https://en.wikipedia.org/wiki/Gambler%27s_ruin",
      "note": "İflas olasılığının fark denklemiyle çözümü, Pascal'ın 1656 mektubu ve Huygens'in 1657 kitabındaki üç zarlı problem (İngilizce)."
    },
    {
      "title": "MathWorld · Pólya's Random Walk Constants",
      "url": "https://mathworld.wolfram.com/PolyasRandomWalkConstants.html",
      "note": "Pólya'nın 1921 teoremi, 3B dönme olasılığı 0.340537 ve Watson'ın 1939 integrali; 4 ile 8 boyut arası değerler (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Dört adım": {
      "at": 750,
      "question": "Üçüncü adımda evin iki yanındaki en yakın dairelerde üçer yol var. Her üçlüden kaç yol eve daha önce uğramadı?",
      "description": "Her yandaki üç yolun ikisi ikinci adımda sıfırdaydı. Birer yol ise iki adım uzaklaştıktan sonra yaklaştı. Pembe izler bu son iki yolu gösteriyor."
    },
    "Üç adım": {
      "at": 670,
      "question": "İkinci adımın sonunda dört yoldan ikisi evde. Üçüncü adımın iki seçeneği de bu kişileri nereye götürecek?",
      "description": "Her iki yol da sıfırdan ayrılıyor. Sağa ya da sola atılacak tek adımın ardından evden bir kapı uzakta olacaklar."
    }
  },
  "reading": {
    "question": "Dördüncü adımda evdesin. İlk kez mi döndün?",
    "intro": "Bir sokağın ortasındaki evinden çıkıyorsun. Her adımda yeniden para at. Yazı gelirse bir kapı sağa, tura gelirse bir kapı sola git. Dört adımın sonunda evinin önünde duran iki kişi düşün. Birinin daha önce de evin önünden geçmiş olması mümkün mü?",
    "lens": "Sarı sütun evin hizası. Her satır bir adımı gösteriyor. Dairelerdeki sayılar o konuma kaç farklı yoldan ulaşabildiğini söylüyor. İkinci adımdan sonra sarı sütundan ayrılan kolları izle.",
    "practice": "Eve dönenleri üç ayrı kuralla say",
    "takeaway": "Bir konum, o konuma hangi yoldan geldiğini söylemez. İlk dönüşü sayarken önceki adımlara da bak. Çok sayıda yürüyüşte ise merkezin nerede kaldığını ve yolların ne kadar yayıldığını ayrı ayrı ölç."
  }
};
