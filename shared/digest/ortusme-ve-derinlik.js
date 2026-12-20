window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ortusme-ve-derinlik"] = {
  "predict": "İkinci baskıda levha öne geçince beyaz nokta kavşağı hangi yönde geçecek?",
  "transfer": {
    "prompt": "Bir ağaç gövdesi park levhasının altından ve üstünden görünüyor. Levha ağaca kaç metre uzaklıkta olabilir?",
    "answer": "Levhanın kenarı kesintisiz sürüyorsa levhayı önde okurum. Metre cinsinden uzaklığı bulmak için ölçek veya başka bir bakış noktası gerekir."
  },
  "slug": "ortusme-ve-derinlik",
  "title": "Örtüşmeden derinlik okumak",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Düz bir kâğıtta neyin önde olduğunu nasıl görüyorsun? Mavi şeridi ortaya getir. Sarıyı öne alıp dört kavşaktaki kırmızı çizgilerin yönünü karşılaştır.",
  "hook": "Düz bir kâğıtta neyin önde olduğunu nasıl görüyorsun? İki kurdele kesişiyor. Parmağınla sarı kurdelenin kenarından gidiyorsun. Maviye ulaştığında sarı çizgi devam ediyor mu, yoksa bir süre gözden mi kayboluyor?",
  "bigIdea": "Örtüşme, yerel bir sıralama ipucu verir. Bir kenar devam ederken öteki onda sonlanıyorsa gözümüz süren kenarı çoğu zaman öndeki biçime bağlar.",
  "story": [
    "İki renkli bir tiyatro afişi basıyorsun. Mavi disk sahnenin ışığı, sarı levha da perdesi olsun. İlk provada ışık perdenin önünde yüzüyor. İkinci provada perde ışığı kesiyor. İki baskıyı pencereye tutup üst üste koy. Diskin merkeziyle levhanın köşeleri aynı yerlere düşüyor. Öyleyse derinlik nereden geldi?",
    "Bir kâğıda küçük bir delik açıp yalnız üstteki birleşmeyi görünür bırak. Sarı kenarın sağından sola yürüdüğünü düşün. İlk baskıda bir kavşağa geldiğinde önünü mavi bir yay keser. İkinci baskıda aynı noktayı hiç dönmeden geçebilirsin. Bazen bir sahnenin düzenini çözmek için resmin birkaç milimetresini okumak yeter.",
    "Şimdi kapattığın bölgeyi geri aç. Alt kavşakta aynı sıralamayı destekleyen ikinci bir ipucu var mı? İki kâğıdın biçimini bildiğin için görünmeyen kısmı zihninde tamamlıyorsun. Gerçekte o bölümün kesilip kesilmediğini anlamak içinse üstteki kâğıdı kaldırman gerekir."
  ],
  "core": [
    {
      "heading": "Konturu parmağınla izle",
      "body": "Kontur bir biçimi çevresinden ayıran sınırdır. Ayrı bir kalem çizgisi bulunmasa da maviyle sarının buluştuğu yerde bir sınır görürsün. Parmağını o sınırda gezdirerek hangi biçime ait olabileceğini araştır."
    },
    {
      "heading": "T biçimli kavşak",
      "body": "Bir çizginin başka bir çizgiye dayanıp durduğu birleşmeyi T harfine benzetebilirsin. T’nin kesintisiz başı eğri de olabilir. Disk öndeyken yay T’nin başını oluşturur. Levha öne geçince bu görevi yatay kenar üstlenir."
    },
    {
      "heading": "Sıradan mesafe çıkar mı?",
      "body": "Örtüşme iki opak yüzeyin bakış doğrultusunda hangi sırada göründüğünü düşündürür. Ön yüzeyi kameraya yaklaştırıp boyunu uygun ölçüde küçültsen görüntüsü aynı kalabilir. İki yüzey arasındaki mesafeyi santimetreyle ölçmek için ek bilgi gerekir."
    },
    {
      "heading": "Saklanan parçayı sınamak",
      "body": "Kesişimin iki yanında kalan kısa parçaların yönlerini karşılaştır. Uçlar aynı doğrultudaysa onları tek şeridin devamı olarak okumak kolaylaşır. Resimde arkada gerçekten tek bir parça olup olmadığını ayrıca araştırmak gerekir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki direk, bir kurdele</strong>",
        "Kurdele soldaki direğin sınırında kesiliyor. Sağdaki direğin iki kenarı ise kurdeleye gelince duruyor. Yatay bir kesitte önden arkaya ne söyleyebilirsin?",
        "Solda direğin sınırı sürekli. Bu noktada direk kurdelenin önünde görünür.",
        "Sağda kurdelenin iki kenarı kesintisiz sürüyor. Bu noktada kurdele direği örter.",
        "İki sonucu ayrı ayrı yaz. Kurdele iki direk arasında yön değiştirmiş olabilir.",
        "Kurdele ilkinin arkasından, ikincinin önünden geçiyor gibi okunur. İki direk resimde birbiriyle örtüşmediği için yalnız bu ipuçlarıyla kendi aralarındaki mesafeyi bulamazsın."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-serit\">Hangi şerit kesildi?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Hangi şerit kesildi?",
        "id": "deney-iki-serit",
        "predict": "Kavşak aynı yerde kalırken hangi iz önde gördüğün şeridi değiştirdi?",
        "do": "Mavi şeridi ortaya getir. Sarıyı öne alıp dört kavşaktaki kırmızı çizgilerin yönünü karşılaştır.",
        "observe": "Merkez sabitken düşey çizgiler yerini yatay çizgilere bırakır.",
        "explain": "Öne alınan şeridin görünür kenarları sürer. Bununla iki şerit arasındaki fiziksel uzaklığı ölçemezsin."
      },
      {
        "title": "Disk önde",
        "predict": "Diskin önde olduğunu tek bir kenardan nasıl anlarsın?",
        "do": "“Disk önde” görünümünde sağ üst köşeden sola ilerle. Sarı kenarın bittiği noktayı bul.",
        "observe": "Yatay kenar mavi yaya dayanıyor. Yay bu noktanın iki yanına da uzanıyor.",
        "explain": "Kavşakta kesintisiz süren yay diskin sınırıdır. Sarı levhanın bir bölümü onun arkasında okunabilir.",
        "id": "deney-disk-onde-ilk-okuma"
      },
      {
        "title": "Levha önde",
        "predict": "Baskıyı ters sırayla alsan aynı noktada dönüş yapmak gerekir mi?",
        "do": "“Levha önde” görünümünde aynı yolu yürü. İlk birleşmeyi geçip sol köşeye varmayı dene.",
        "observe": "Doğrultunu değiştirmeden sol köşeye kadar gidebilirsin. Yayı iki ayrı noktada kaybedersin.",
        "explain": "Levha üstteyken bir önceki baskının görünür yayı artık kesintiye uğrar.",
        "id": "deney-levha-onde-karsilastirma"
      },
      {
        "title": "Derinlik ipucu",
        "predict": "Alt kavşak aynı ön ve arka sırasını veriyor mu?",
        "do": "“Yan yana” görünümünde iki çizimin üst yarısını elinle kapat. Sadece alttaki birleşmelere bak.",
        "observe": "Birinci çizimde yay, ikinci çizimde levhanın alt kenarı kesintisiz kalır.",
        "explain": "İki yerel ipucunun uyuşması yorumu güçlendirir. Yüzeylerin birbirine ne kadar uzak olduğu hâlâ açıkta kalır.",
        "id": "deney-derinlik-ipucu-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "T harfini döndür",
      "body": "Afişi baş aşağı tut. Üstteki kavşak alta gider. Kesilen ve süren sınırlar aynı kaldığı için ön ve arka sırası da korunabilir."
    },
    {
      "title": "Bir diski hiç çizmeden",
      "body": "Sarı levhanın arkasındaki mavi yayı kesip atsan iki baskıdan hangisi bunu ele verir? Disk öne geldiği anda eksik parçayı fark edebilirsin."
    },
    {
      "title": "Sıra değiştirince örgü doğar",
      "body": "Bir şeridi ötekinin üstünden, sonra altından geçir. İlk kesişmenin kesintisiz kenarı ikincisinde durur. Bu yerel değişim örgüyü iki düz şeritten ayırır."
    }
  ],
  "worked": {
    "title": "Tek kesinti, iki olasılık",
    "prompt": "Üstte ve altta iki mavi uç görüyorsun. İkisinin ortasında sarı bir kuşak var. Arkada tek şerit olduğunu kanıtlayabilir misin?",
    "steps": [
      "İki mavi ucun enleriyle doğrultularını karşılaştır.",
      "Sarı kenarın iki kavşakta da kesilmeden geçtiğini izle.",
      "Mavi şeridi ikiye kesip uçları sarının altına sakladığını düşün."
    ],
    "result": "Görüntü iki durumda da aynı olabilir. Sırayı okumakla arkadaki parçaları saymak farklı sorular."
  },
  "misconceptions": [
    {
      "myth": "Büyük parça hep önde görünür.",
      "truth": "Afişte iki biçimin boyu da korunur. Baskı sırasını değiştirince aynı büyüklükteki disk birinde önde, ötekinde arkada okunur."
    },
    {
      "myth": "Kesilen yayın devamı kesinlikle vardır.",
      "truth": "Gördüğün sınır bir diske de kenarı oyulmuş bir kâğıda da ait olabilir. Üstteki parçayı kaldırarak iki olasılığı sınayabilirsin."
    }
  ],
  "glossary": [
    {
      "term": "Örtüşme",
      "definition": "Bir biçimin diğerinin bir bölümünü görünmez kılacak biçimde yerleştirilmesi."
    },
    {
      "term": "Kontur",
      "definition": "Bir biçimi çevresinden ayıran sınır çizgisi."
    },
    {
      "term": "Derinlik ipucu",
      "definition": "Düz bir yüzeyde nesnelerin göreli uzamsal sırasını okumaya yarayan görsel ilişki."
    },
    {
      "term": "Biçimsel çözümleme",
      "definition": "Görsel bir düzeni sınır, ton, aralık ve yerleşim gibi özellikleri üzerinden inceleme."
    },
    {
      "term": "Görsel kanıt",
      "definition": "Bir yorumu sınamak için yapıtta gösterilebilen biçim veya ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Örtüşme",
      "Kontur",
      "Derinlik ipucu"
    ],
    "body": [
      "Görsel algı deneyinde bir gruba kavşakları, diğerine yalnız renkli alanların ortasını göster. Her gruptan öndeki parçayı seçmesini ve güven derecesini belirtmesini iste. Rengi sabit tutup kavşakların görünürlüğünü değiştirmek, sınır bilgisinin katkısını sınamaya yarar."
    ]
  },
  "quiz": [
    {
      "question": "Hangi değişiklik öndeki şeridi değiştirebilir?",
      "options": [
        "İki şeridi birlikte kaydırmak",
        "Kesişimde süren kenarı değiştirmek",
        "Görüntüyü büyütmek"
      ],
      "answer": 1,
      "explanation": "Şeritler yerinde kalırken kenarın kesildiği yönü değiştirmek yerel örtüşme ipucunu değiştirir."
    },
    {
      "question": "Bir biçimin başka bir biçimin bir bölümünü görünmez kılmasına ne ad verilir?",
      "options": [
        "Kontur",
        "Derinlik ipucu",
        "Örtüşme"
      ],
      "answer": 2,
      "explanation": "Örtüşmede bir konturun kesilmesi, iki biçimin ön ve arka sırasını okumaya yardım eder."
    },
    {
      "question": "Bir ağaç çiziminde gövdenin konturu düz devam ediyor, çitin yatay çizgileri gövdede kesiliyor. Hangi okuma desteklenir?",
      "options": [
        "Çizim ağacı çitten önde gösterir. Aralarındaki uzaklık açık kalır.",
        "Örtüşen iki şeklin gerçek uzaklığı kenar uzunluğundan bulunur.",
        "Büyük görünen parça her çizimde önde olmalıdır."
      ],
      "answer": 0,
      "explanation": "Çitin çizgisini soldan sağa izleyip nerede kesildiğini göster. Gövdenin aynı noktada kesintisiz kaldığını kontrol et."
    }
  ],
  "next": [
    {
      "href": "gorsel-sanatlar-ve-kompozisyon.html",
      "title": "Görsel Sanatlar ve Kompozisyon",
      "why": "Bir görsel öğenin yerleştirilmesinin bütün kompozisyona etkisini incele."
    },
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri",
      "why": "Çizimdeki sınır ve tekrarları geometrik bir yöntemle yeniden kur."
    }
  ],
  "sources": [
    {
      "title": "National Gallery of Art · Biçim",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-shape",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    },
    {
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 250,
      "question": "Beyaz nokta üst kavşağı geçerken sarı çizgiyi sola doğru sürdürebiliyor musun?",
      "description": "Beyaz nokta üstteki kırmızı çemberin merkezinde. Mavi yay çemberin iki yanına uzanıyor. Sarı yatay kenar sağdan gelip yayda bitiyor."
    },
    "Kılavuzları göster": {
      "at": 750,
      "question": "Bu kez kavşaktan düz geçebilmeni sağlayan hangi kenar?",
      "description": "Beyaz nokta ikinci baskının üst kavşağında. Sarı yatay sınır kesintisiz. Mavi yayın levhanın altına giren kısmını kesikli iz gösteriyor."
    }
  },
  "reading": {
    "question": "Düz bir kâğıtta neyin önde olduğunu nasıl görüyorsun?",
    "intro": "İki kurdele kesişiyor. Parmağınla sarı kurdelenin kenarından gidiyorsun. Maviye ulaştığında sarı çizgi devam ediyor mu, yoksa bir süre gözden mi kayboluyor?",
    "lens": "Beyaz nokta aynı kavşaktan iki kez geçiyor. Birinde yayı, diğerinde düz kenarı nasıl izlediğine bak.",
    "practice": "Kavşakta yolunu seç",
    "takeaway": "Örtüşme, yerel bir sıralama ipucu verir. Bir kenar devam ederken öteki onda sonlanıyorsa gözümüz süren kenarı çoğu zaman öndeki biçime bağlar."
  }
};
