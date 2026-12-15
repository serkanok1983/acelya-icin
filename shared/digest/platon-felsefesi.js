window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["platon-felsefesi"] = {
  "predict": "Orta köprüyü geçemezsen tapınağa hangi yoldan ulaşırsın? Doğru yola sapman, yolun nereye çıktığını bildiğini kanıtlar mı?",
  "transfer": {
    "prompt": "Bir arkadaşın adil bir kararı tanımlamak için üç hakem kararı anlatıyor. Platon’un diyaloglarındaki sorgulamayı sürdürmek istesen dördüncü örnek yerine ne sorardın?",
    "answer": "“Bu üç kararı adil kılan ortak özellik ne?” diye sorabilirsin. Arkadaşın bir ölçüt önerirse daha önce görmediği bir karara birlikte uygulayın. Böylece tanıdık örnekleri saymaktan onları neden aynı kavram altında topladığını açıklamaya geçersin."
  },
  "slug": "platon-felsefesi",
  "title": "Platon: Formlar, Bilgi ve Adalet",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Aynı tapınağa çıkan iki rotayı izle. Platon’un Menon ve Devlet diyaloglarında doğru bir kanaati, onu destekleyen gerekçeyi ve ortak ölçüt arayışını araştır.",
  "hook": "Biri kenti avucunun içi gibi biliyor. Öteki yolu doğru tahmin etti. İkisi de seni tapınağa götürdüyse yalnız varışa bakarak hangisinin yolu bildiğini anlayabilir misin? Bu kez orta köprüyü kapatalım.",
  "bigIdea": "Bir kanaatin doğru çıkmasıyla onu neden doğru saydığını açıklayabilmek arasındaki farkı, aynı hedefe çıkan iki yolda ara.",
  "story": [
    "Tapınağın önünde iki rehberle çekilmiş bir fotoğrafın var. İkisi de sana doğru yolu göstermiş. Rehberlerden biri bu kente dün gelmiş. Fotoğrafa bir şey daha ekleyebilseydin, hangisinin yolu bildiğine karar vermek için neyi kayda alırdın?",
    "Platon’un <em>Menon</em> diyaloğunda Sokrates bu soruyu Larissa’ya giden bir yolcu üzerinden tartışır. Kenti hiç görmemiş biri de yol hakkında doğru bir kanaate sahipse yolcuya iyi bir rehber olabilir. Öyleyse bilgiye neden daha çok değer verelim?",
    "Bunu sınamak için Larissa örneğine iki köprü ekleyelim. Rehberlerden biri “Üst sokağa çık” diyor. Öteki “Üst köprü de karşı kıyıya çıkıyor, oradan güneye inince tapınağı bulursun” diyor. İkinci tarifte haritaya bakarak denetleyebileceğin hangi iki bağlantı var?"
  ],
  "core": [
    {
      "heading": "Doğru kanaat neden elden kaçabilir?",
      "body": "Bugün doğru sokağa saptın. Yarın aynı kavşakta duraksarsan ne yaparsın? <em>Menon</em>’da Sokrates, doğru kanaatleri kaçıp gidebilen Daidalos heykellerine benzetir. Heykeli yerinde tutan bağın düşüncedeki karşılığı, kanaatin <strong>neden doğru olduğunu açıklayabilmektir</strong>. İki sokağın nasıl birleştiğini bilirsen unuttuğun tarifi yeniden kurabilirsin."
    },
    {
      "heading": "İki çizimi aynı kuralla nasıl düzeltiriz?",
      "body": "Bir dörtgenin bütün kenarları eşit olabilir. Peki açılardan biri 60° ise ona kare der misin? Çizimi düzeltirken kenarları eşit ve açıları dik olan kareyi ölçü alırsın. <em>Devlet</em>’in VI. kitabında geometrinin konusu, çizdiğimiz tek tek şekillerin ötesine uzanır. <strong>Form</strong> düşüncesi, değişen örnekleri değerlendirdiğimiz bu ortak ölçütün nasıl var olduğu sorusunu gündeme getirir."
    },
    {
      "heading": "Gölgeyi tanımakla kaynağını bilmek",
      "body": "<em>Devlet</em>’in VII. kitabında bir mahkûm duvardaki gölgeleri tanır. Arkasına dönünce önce gözleri kamaşır. Işığa alıştığında ateşle duvar arasında taşınan nesneleri görür. Artık gölgenin neden hareket ettiğini de açıklayabilir. Mağara benzetmesinde eğitim, alıştığımız görüntüyü doğuran koşullara dikkatimizi çevirmeyi gerektirir."
    },
    {
      "heading": "Kentteki adaletten insanın iç dünyasına",
      "body": "<em>Devlet</em>’in IV. kitabında Sokrates, adaleti önce kentte arar. Herkes kendi işini iyi yaparsa kent nasıl bir düzene kavuşur? Ardından insanın içinde de bir iş bölümü arar. Akıl kararlarımızı tartar, istekler bizi bir şeye yöneltir, atılganlık haksızlık karşısında öfkeyle kendini gösterebilir. Bir alandaki ilişkiyi öteki alanı anlamak için kullanmaya <strong>analoji</strong> denir. Peki bir kentte farklı insanların üstlendiği görevler tek bir kişide nasıl ayrılır?"
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Formlar ve ölçüt",
        "predict": "Bir dörtgenin dört kenarı eşitse onu kare sayabilir misin?",
        "do": "<a href=\"#kare-olcutu\">İki çizimi aç</a>. Dikdörtgenin genişliğini ve eşkenar dörtgenin işaretli açısını değiştir. Her ikisini de kareye dönüştür.",
        "observe": "Dikdörtgenin genişliğini 4 birime getirince kenarlar eşitlendi. Eşkenar dörtgende kenarlar zaten eşitti. İşaretli açı 90° olunca öteki üç açı da dik oldu.",
        "explain": "Ölçütü kullanman, o ölçütün çizimlerden bağımsız bir varlığı bulunduğunu tek başına kanıtlamaz."
      },
      {
        "title": "Menon ve doğru kanaat",
        "predict": "İki rehberin verdiği talimatlar aynı yere çıkıyorsa orta köprü kapanınca hangisi işe yarar?",
        "do": "“Rehberin tarifini sına” bölümünde iki yolu da köprü açıkken dene. Orta köprüyü kapat ve iki tarifi yeniden karşılaştır.",
        "observe": "İlk durumda iki rota tapınakta biter. Köprü kapanınca orta sokağı izleyen yolcu karşı kıyıya geçemez. Üst sokak hâlâ tapınağa çıkar.",
        "explain": "Yolu değiştirmek bir tarifi sınar. Rehberin neden o tarifi verdiğini anlamak için hangi bağlantıyı bildiğini de sormak gerekir."
      },
      {
        "title": "Mağara ve eğitim",
        "predict": "Aynı gölgeye bakıp daha önce bilmediğin bir şeyi nasıl anlayabilirsin?",
        "do": "“Mağara ve eğitim” kartını seç. Gölgeye bakarken göremediğin iki şeyi say. Işığın ve nesnenin yerini öğrendiğini düşün.",
        "observe": "Gölgenin biçimi değişmeden kalabilir. Onu neyin oluşturduğuna ilişkin açıklaman ise değişir.",
        "explain": "Mağara benzetmesinde eğitim, tanıdık bir görünüşü yeni ilişkiler içinde yorumlamana yardım eder."
      }
    ],
    "intro": "<a href=\"#kopru\">Rehberin tarifini sına</a> Önce yolu seç. Sonra seçimini koruyup orta köprüyü kapat. <a href=\"#argumanlar\">Menon’un savını</a> kendi yolculuğun üzerinden tartış."
  },
  "wow": [
    {
      "title": "Bağlanması gereken heykeller",
      "body": "Menon’da Sokrates doğru kanaati, kaçıp gitmesin diye bağlanan Daidalos heykellerine benzetir. Bir görüşün neden doğru olduğunu açıklamak, onu zihinde tutmanın yolu olarak düşünülür."
    },
    {
      "title": "İkinci kez doğru tahmin etmek",
      "body": "Bir rehber iki sefer de şans eseri doğru yolu seçebilir. “Üst köprüyü seçtim” sözüne “Çünkü aynı kıyıya çıkar” eklenince haritada ayrıca sınanabilecek bir iddia ortaya çıkar."
    },
    {
      "title": "Gözün iki türlü kamaşması",
      "body": "Mağaradan çıkarken ışığa, geri dönerken karanlığa alışmak zaman alır. Birinin duraksadığını görürsen az önce nereden geldiğini de sormak gerekir."
    }
  ],
  "worked": {
    "title": "Aynı talimat iki günde",
    "prompt": "Rehberin ilk tarifi “İlk kavşaktan orta köprüye çık, karşıya geç ve tapınağa kadar düz yürü” olsun. Tarifin nerede bozulduğunu bulup nedenini açıklayan bir alternatif kur.",
    "steps": [
      "Köprü açıkken tarifi izle. Karşı kıyıya geçince tapınak aynı sokağın sonunda.",
      "İkinci gün orta köprüyü kapat. Önceki tarifle nerede durduğunu göster. Hedefin yeri değişti mi?",
      "İlk kavşaktan kuzeye devam et. Üst köprüden geçip karşı kıyıdaki yolun sonunda güneye dön."
    ],
    "result": "İki köprü aynı kıyıları birleştiriyor. Üst köprünün ilerisindeki sokak tapınağa iniyor. Bu iki bağlantı yeni tarifi haritada denetlemeni sağlıyor. Rehberin neden bu yolu seçtiğini ayrıca sorabilirsin."
  },
  "misconceptions": [
    {
      "myth": "Bir diyalogda söylenen her şey Platon’un nihai görüşüdür.",
      "truth": "Kimin konuştuğu, savın neye yanıt olduğu ve metinde daha sonra nasıl sınandığı önemlidir."
    },
    {
      "myth": "Mağara yalnızca görmenin yanlış olduğunu ileri sürer.",
      "truth": "Benzetme eğitim, açıklama, alışkanlık ve siyasi sorumluluk hakkında birden fazla ilişki kurar."
    }
  ],
  "glossary": [
    {
      "term": "Form",
      "definition": "Platon’da ortak ve akılla kavranabilir bir nitelik veya yapı."
    },
    {
      "term": "Kanaat",
      "definition": "Bir şeyin öyle olduğuna ilişkin kabul veya sanı."
    },
    {
      "term": "Gerekçe",
      "definition": "Bir kabulün neye dayandığını açıklayan düşünce."
    },
    {
      "term": "Diyalog",
      "definition": "Savları konuşmacılar arasında sınamaya açan metin türü."
    },
    {
      "term": "Analoji",
      "definition": "Bir alandaki ilişkilerden başka bir alandaki ilişkileri düşünmeye yarayan benzetme."
    }
  ],
  "bridge": {
    "body": [
      "Gerekçenin bilgide yeterli olup olmadığı, çağdaş epistemolojide karşı örnekler üzerinden sınanır. Ruh ile kent arasındaki analoji ise hangi benzerliklerin bir sonucu taşıyabildiğini sorgulatır."
    ],
    "topics": [
      "Bilgi",
      "Form",
      "Diyalog"
    ]
  },
  "quiz": [
    {
      "question": "İki rehber de tapınağa vardı. Hangisinin yolu bildiğini anlamak için hangi ek bilgi daha yararlı olur?",
      "options": [
        "Üst sokağın tapınağa nasıl bağlandığını açıklayabilmesi",
        "Aynı yolu ikinci kez seçmesi",
        "Tapınağa ötekinden önce varması"
      ],
      "answer": 0,
      "explanation": "Bir seçimi tekrarlamak ya da hızlı yürümek alışkanlıkla da açıklanabilir. Bağlantıları tarif eden rehberin gerekçesini haritada sınayabilirsin."
    },
    {
      "question": "Kentteki görev ayrımının bir insanda da karşılığı olabileceğini en iyi hangi örnek destekler?",
      "options": [
        "Birinin hem yönetici hem üretici olması",
        "Susayan birinin suyu kirli bulup içmemesi",
        "Bir kentin üç mahalleye ayrılması"
      ],
      "answer": 1,
      "explanation": "Su içme isteğiyle suyun güvenliğine ilişkin yargı ayrı yönlere çekebilir. Bu çatışma, tek kişide iki ayrı işlevi görmemizi sağlar."
    },
    {
      "question": "İki öğrenci, farklı çizimleri aynı kare tanımıyla düzeltti. Hangi sonuç için ek gerekçe gerekir?",
      "options": [
        "İki öğrenci de ortak bir ölçüt kullandı.",
        "Aynı ölçüt farklı çizimlere uygulanabildi.",
        "Kare Formu bütün çizimlerden bağımsız olarak vardır."
      ],
      "answer": 2,
      "explanation": "Öğrencilerin ne yaptığını izleyerek ortak bir kural kullandıklarını görebiliriz. Kuralın nasıl var olduğu sorusu açık kalır."
    }
  ],
  "next": [
    {
      "href": "aristoteles-felsefesi.html",
      "title": "Aristoteles: Neden, Değişim ve Erdem",
      "why": "Form ve nesne ilişkisine farklı bir açıklamayla bak"
    },
    {
      "href": "epistemoloji.html",
      "title": "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım",
      "why": "Bilgi ve doğru inanç ayrımını karşı örneklerle sına"
    }
  ],
  "sources": [
    {
      "title": "Platon, Devlet",
      "url": "https://www.gutenberg.org/files/1497/1497-h/1497-h.htm",
      "note": "Jowett’in kamu malı çevirisi. IV, VI ve VII. kitaplar."
    },
    {
      "title": "Platon, Menon",
      "url": "https://www.gutenberg.org/files/1643/1643-h/1643-h.htm",
      "note": "Jowett’in kamu malı çevirisi. Doğru kanaat ve yol örneği."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Plato’s Middle Period Metaphysics and Epistemology",
      "url": "https://plato.stanford.edu/entries/plato-metaphysics/",
      "note": "Formlar ve bilginin nesnesine ilişkin yorumlar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "İlk güzergâh": {
      "at": 680,
      "question": "Sarı noktayı tapınakta görseydin artık hangi bilgiyi doğrudan okuyamazdın?",
      "description": "Sarı nokta orta köprünün üzerinde. Turkuaz iz kavşaktan bu köprüye geliyor. Yalnız tapınakta çekilmiş bir fotoğraf hangi köprüden geçtiğini söylemez."
    },
    "Kestirme kapalı": {
      "at": 640,
      "question": "Orta köprünün kapalı olduğunu ve rehberin başka bir yol bulduğunu hangi iki izden okuyorsun?",
      "description": "Kırmızı çarpı orta köprünün girişinde. Sarı nokta üst köprüde, turkuaz iz kavşaktan kuzeye çıkıyor. Tapınağa varmak için karşı kıyıda güneye dönmek gerekiyor."
    }
  },
  "reading": {
    "question": "Doğru yolu bulmak, yolu bildiğini gösterir mi?",
    "intro": "Bir yolun tapınağa çıktığını düşünüyorsun. Yol gerçekten oraya çıkıyorsa bu konuda doğru bir kanaatin var.",
    "lens": "Kırmızı çarpı orta köprüyü kapattığında sarı noktanın hangi kavşaktan yön değiştirdiğini izle.",
    "takeaway": "Varış, tarifin işe yaradığını gösterir. Rehberin ne bildiğini anlamak için gerekçesini de sınamak gerekir."
  }
};
