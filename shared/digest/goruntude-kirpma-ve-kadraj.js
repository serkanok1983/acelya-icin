window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["goruntude-kirpma-ve-kadraj"] = {
  "slug": "goruntude-kirpma-ve-kadraj",
  "predict": "Kadraj daralırken tabelanın sağ kenarı kesildiği anda direği hâlâ görebilecek misin?",
  "transfer": {
    "prompt": "Bir fotoğrafta yarışın bitiş çizgisini geçen tek bir koşucu görüyorsun. Fotoğrafın kenarları kesilmişse “yarışı tek başına tamamladı” başlığını nasıl sınarsın?",
    "answer": "Önce geniş kadrajı ararım. Kırpılan bölümde aynı anda bitiren başka koşucular bulunabilir. Tam görüntüde de kimse görünmüyorsa yarışın tamamı hakkında konuşmak için başka anlara ait kayıtlar gerekir."
  },
  "title": "Kırpma ve kadrajın tanıklığı",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Tek bir park resminden iki farklı haber çıkar mı? Bankı yakın plana al, tabelanın görüntüden çıktığı ânı bul ve alt yazının sınırını çiz.",
  "hook": "Bir park broşüründe bankı görüyorsun, yön tabelasını göremiyorsun. Bu resme bakarak parkta tabela bulunmadığını söyleyebilir misin?",
  "bigIdea": "Kırpma, bir görüntünün hangi bölümünü görebildiğini değiştirir. Yakın kesitte yer almayan bir nesnenin sahnede bulunup bulunmadığını sınamak için kaynak görüntüye dön.",
  "story": [
    "Bir parkın girişine yeni bir tabela kondu. Broşürün kapağında ise yalnızca bir bank ve ardındaki tepeler görünüyor. Editörün “Tabela söküldü mü?” diye soruyor. Önünde aynı çizimden hazırlanmış iki görüntü var. Yanıtı ararken önce bankın ayaklarını bul. İki görüntüde de aralarındaki yolun ve oturma tahtasının konumuna bak.",
    "Soldaki çizim sabit kalsın. Sağdaki çerçeve yaklaşırken tabelanın okunu takip et. Bir an gelir ki ok kesilir ama direk hâlâ görünür. Biraz sonra direkte de aynı şeyi görürsün. Tabelayı yerinden kaldıran birini hiç görmedin. Sadece hangi bölümün görüntüye girdiğini değiştirdin.",
    "Kaynak çizimi kapat. Yakın görüntüye bakıp tek başına savunabileceğin bir alt yazı kur. “Bankın arkasında tepeler görünüyor” diyebilirsin. “Bankın çevresinde yön tabelası yok” dersen kadrajın dışını da tarif etmiş olursun. Şimdi geniş resmi açıp bu iki cümleyi ayrı ayrı sına."
  ],
  "core": [
    {
      "heading": "Kadrajı dört kenardan oku",
      "body": "Kadraj, sahnenin görüntüye alınan kısmını belirler. Bir görüntüyü incelerken önce ortadaki konuya bak. Ardından kenar boyunca dolaş. Çerçeveye dayanıp kesilen bir yol ya da dal sana dışarıda kalan bölüm hakkında soru sordurabilir."
    },
    {
      "heading": "Kırpma ve büyütme",
      "body": "Kırpınca kaynak görüntünün daha küçük bir alanını seçersin. Bu alanı eski çerçeveye yeniden sığdırırsan nesneler daha büyük görünür. Bankın tahtasındaki bir işaretin daha geniş görünmesi, kaynakta bulunmayan bir yazıyı okunur hâle getirmez."
    },
    {
      "heading": "Sağ kenarı hesapla",
      "body": "Kaynakta bir noktanın soldan uzaklığına x diyelim. Kesitin sol sınırı 27 ve genişliği 144 birimse sağ sınır 171’dedir. Tabelanın en soldaki noktası 214’te başlar. Bu yüzden genişliğin tamamı kadrajın dışında kalır.",
      "formula": "Sağ sınır = sol sınır + genişlik",
      "formulaNote": "Bir noktanın kadraja girmesi için yüksekliği de üst ve alt sınırlar arasında kalmalı."
    }
  ],
  "lab": {
    "intro": "<a href='#atolye'>İki park çizimini aç.</a> İlk okumanı dar kadrajla yap. Geniş kadrajı açtığında alt yazında değiştireceğin tek ifadeyi seç.",
    "experiments": [
      {
        "title": "Geniş kadraj · ilk okuma",
        "predict": "Geniş kadrajdan bankın ve tabelanın hangi ilişkisini çıkarırsın?",
        "do": "“Geniş kadraj” görünümünde bankın sağ ayağını ve tabela direğini bul. Soldan sağa sırala.",
        "observe": "Bankın sağ ayağı solda, direk onun sağında kalır. İkisi aynı zeminde görünür.",
        "explain": "Çizim iki konumun resimdeki sırasını verir. Aralarındaki mesafeyi metreyle okumak için ölçek gerekir."
      },
      {
        "title": "Dar kadraj · karşılaştırma",
        "predict": "Dar kesitte hangi gözlem hâlâ doğrulanabilir?",
        "do": "“Dar kadraj” görünümünde bankın kaç ayağını görebildiğini say. Tabelanın yerine bakmayı dene.",
        "observe": "Bankın iki ayağı da seçilir. Sağdaki tabela için artık kadrajda bir yer gösteremezsin.",
        "explain": "Aynı kesit bazı gözlemleri korur, başkaları için gereken çevre bilgisini kaybettirir."
      },
      {
        "title": "Bağlam kaybı · sınır",
        "predict": "Kaybın nedeni kırpma mı, nesnenin taşınması mı?",
        "do": "“Yan yana” seçeneğinde bankın tahta uçlarını eşleştir. Animasyonda beyaz çerçeveyi son kareye kadar izle.",
        "observe": "Kaynak çizimde direk yerinde durur. Sağ kenar direği geçip bankın yakınına gelir.",
        "explain": "İki görüntünün aynı kaynaktan alındığını bildiğimiz için kaybı yeniden kırparak açıklayabiliriz."
      }
    ]
  },
  "wow": [
    {
      "title": "Sabit resimde yaklaşma",
      "body": "300 birim genişliğindeki resmi 144’e kırpıp aynı çerçevede göster. Bank yaklaşık 2,08 kat geniş görünür. Kamerayı taşımadan yaklaşma izlenimi elde ettin."
    },
    {
      "title": "Direksiz levha",
      "body": "Animasyonu direğin kaybolduğu anda durdur. Levhanın küçük bir parçası hâlâ kenarda asılı gibi görünür. Çerçevenin tesadüfi kesişimi nesnenin yapısını yanlış okutabilir."
    },
    {
      "title": "Kayıp bilgi geri gelir mi?",
      "body": "Dar kesiti daha küçük gösterirsen çevresinde boş yer açılır. O boşluğa tabelanın konumunu geri koymak için yine kaynak resme ulaşman gerekir."
    }
  ],
  "worked": {
    "title": "Bir başlığı sınamak",
    "prompt": "Bir gazete, “Tabelasız park” başlığına kanıt olarak soldan 190’da başlayan ve 40 birim genişliğindeki bir kesiti veriyor. Levha 214 ile 245 arasında. Bu kesit levhanın ne kadarını tutar?",
    "steps": [
      "Sağ sınırı bul. 190 + 40 = 230 birim.",
      "Levha 214’te başlıyor. Kesitte 214 ile 230 arası görünür. Yüksekliğin tamamını içerdiğini varsay.",
      "230 − 214 = 16 birim görünür. Geriye kalan 15 birim çerçevenin dışında."
    ],
    "result": "Levhanın yarıdan fazlası bu kesitte. Görünen kısmı tanıyamamak, yokluk iddiasını doğrulamaz. Başlığı sınamadan önce kaynak resmi iste."
  },
  "misconceptions": [
    {
      "myth": "Kadrajdan çıkan nesne sahneden kaldırılmıştır.",
      "truth": "Kaynak çizimin sağını kestiğinde tabela kaybolur. Tam çizime geri döndüğünde onu aynı yerde bulursun."
    },
    {
      "myth": "Daha büyük görüntü daha çok çevre bilgisi verir.",
      "truth": "Bir kesiti büyütmek seçili alandaki ayrıntıları incelemeyi kolaylaştırabilir. Dışarıda kalan öğeleri geri getirmez."
    }
  ],
  "glossary": [
    {
      "term": "Kadraj",
      "definition": "Bir sahnenin görüntü içine alınan bölümünü belirleyen çerçeve."
    },
    {
      "term": "Kırpma",
      "definition": "Var olan bir görüntünün kenarlarını dışarıda bırakarak yeni çerçeve seçme işlemi."
    },
    {
      "term": "Bağlam kaybı",
      "definition": "Seçilen parça çevresinden ayrılınca daha önce kurulabilen bir ilişkinin görünmez olması."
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
      "Kadraj",
      "Kırpma",
      "Bağlam kaybı"
    ],
    "body": [
      "Aynı haber fotoğrafından konuyu merkezde tutan ve çevresini gösteren iki kesit hazırla. Her kesite bir alt yazı ekle. Bir arkadaşın hangi ifadelerin görüntüde gösterilebildiğini işaretlesin. Sonra yazıları değiştirip yorumda çerçevenin ve sözcüklerin payını ayrı ayrı incele."
    ]
  },
  "quiz": [
    {
      "question": "Dar kesiti geniş kadrajla karşılaştırdığında hangi gözlemi doğrularsın?",
      "options": [
        "Kırpılan nesne görüntüden çıkarsa sahneden kaldırıldığı kesinleşir",
        "Dar kesitte bankın ayrıntısı belirginleşirken tabela görünmez oluyor.",
        "Yakın kadraj her durumda daha fazla çevre bilgisi verir"
      ],
      "answer": 1,
      "explanation": "Kaynakta tabela bankın sağındadır. Dar kesit bu bölgeye ulaşmadan biter."
    },
    {
      "question": "Sahnenin görüntüye giren bölümünü belirleyen çerçevenin adı nedir?",
      "options": [
        "Kırpma",
        "Bağlam kaybı",
        "Kadraj"
      ],
      "answer": 2,
      "explanation": "Kadraj görünür sınırları belirler. Kırpma, kaydedilmiş görüntü içinde yeni bir kadraj seçmektir."
    },
    {
      "question": "Bir masanın fotoğrafında çaydanlık ve bardak var. Bardağa yakın kırpmada çaydanlık görünmüyor. Alt yazı nasıl kurulmalı?",
      "options": [
        "Yakın kadraj bardağı gösterir. Bu kesit masada çaydanlık bulunmadığı iddiasını desteklemez.",
        "Yakın kadraj her durumda daha fazla çevre bilgisi verir.",
        "Kırpılan nesne görüntüden çıkarsa sahneden kaldırıldığı kesinleşir."
      ],
      "answer": 0,
      "explanation": "Yakın kadrajın gerçekten gösterdiği nesneyi belirt. Çaydanlığın görünmediği alanın geniş fotoğrafta nerede kaldığını göster."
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
      "title": "Getty · Biçimsel çözümleme",
      "url": "https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html",
      "note": "Bir yapıttaki çizgi, alan ve düzen ilişkileri için çözümleme araçları."
    },
    {
      "title": "National Gallery of Art · Biçim",
      "url": "https://www.nga.gov/educational-resources/elements-art/elements-art-shape",
      "note": "Müze koleksiyonundan örneklerle görsel öğenin bir eserde nasıl kullanıldığını incele."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalnız çizim": {
      "at": 500,
      "question": "Tabelanın hangi parçası kesilmişken direğin tamamını hâlâ seçebiliyorsun?",
      "description": "Sağ kenar tabelanın levhasını kısmen kesiyor. Direk ve bankın iki ayağı hâlâ sağdaki kesitin içinde."
    },
    "Kılavuzları göster": {
      "at": 600,
      "question": "Sağ sınır 223 dolayına indiğinde tabelanın sol ucuyla direğinden hangisi içeride?",
      "description": "Sol uç 214’te, direk 226’da başlıyor. Beyaz çerçevenin sağ kenarı bu iki konumun arasından geçiyor."
    }
  }
};
