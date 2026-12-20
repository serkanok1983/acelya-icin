window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["epistemoloji"] = {
  "slug": "epistemoloji",
  "predict": "Fotoğrafçı seçtiği türden tek bir nesneyi rastgele görüntülüyor. Beklediğin renk iki adada da aynı sıklıkta mı karşına çıkacak?",
  "transfer": {
    "prompt": "Kutu A’da altı mavi pul var. Kutu B’de beş mavi, bir sarı pul var. Bir arkadaşın tek kutudan çektiği altı mavi pulun fotoğraflarını gösteriyor. Hangi soruyu sorarsın? İki olası yanıtın sonucunu açıkla.",
    "answer": "Her seferinde pulu geri koyup koymadığını sorarım. Geri koyduysa B’den de altı kez mavi pul çekilebilir. Geri koymadan altı pulun hepsini çıkardıysa B’de sarı bir pul görmesi gerekirdi. O koşulda fotoğraflar yalnız A ile uyumlu."
  },
  "title": "Epistemoloji: Bilmek, Şans ve Şüphe",
  "field": "Felsefe ve Mantık",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Aynı siyah kuzgunu dört kez görmekle dört ayrı kuzgun görmek ne zaman farklı kanıt sağlar? İki adanın kayıtlarını karşılaştır. Bilmekle doğru tahmin etmeyi ayır.",
  "hook": "Siyah bir kuzgunun fotoğrafı hangi adada çekildi? Fotoğrafçı ya A ya B adasında. A’da dört kuzgunun hepsi siyah. B’de üçü siyah, biri beyaz. Fotoğrafçı adasındaki dört kuzgundan birini rastgele seçti. Elindeki fotoğraftan ne kadarını bilebilirsin?",
  "bigIdea": "Bir gözlemin bir açıklamayı <strong>desteklemesi</strong> için o gözlemin rakip açıklamada ne kadar beklendiğine bak. Rakip açıklama da aynı gözleme izin veriyorsa onu elemek için başka bir dayanak gerekir.",
  "story": [
    "Fotoğrafçı sana tek bir kare yolladı. “A adasındayım” demeden önce düşündün. Dört kuştan hangisini seçerse seçsin A’da siyah bir kuş görürdün. B’de ise beyaz kuşu seçebilirdi. Bir an B’yi elediğini sandın. Sonra B’deki üç siyah kuşu hatırladın.",
    "Bir saat sonra üç kare daha geldi. Kuşların tüyleri aynı koyulukta. Biri sol tarafa, öbürü sağ tarafa bakıyor. Aynı kuş da başını çevirebilir. Ayaklarındaki numaralı halkaları okuyunca daha iyi bir soru buldun. Bu karelerde kaç farklı kuş var?",
    "Bir arkadaşın aynı kareleri görüp “Kesin A” dedi. Gerçekten de fotoğrafçı A’daydı. Arkadaşın bunu biliyor muydu? Fotoğrafçının tek bir kuşu izlediğini sanan biriyle, dört ayrı numarayı okuyabilen biri aynı cevabı verebilir. Cevabın doğruluğunu denetlemek için konuma, gerekçesini değerlendirmek içinse kişinin elindeki kayda bakarsın.",
    "Bu ayrım tanıklığa da uzanır. İki kişi sana aynı dersliğin adını göndermiş. İkisi de aynı duyuruyu okuduysa duyurudaki bir hata iki mesaja birden geçebilir. İçlerinden biri dersliğe gidip öğretmeni görmüşse kapıyı yanlış yazan bir duyuruyu fark etme şansın doğar."
  ],
  "core": [
    {
      "heading": "Fotoğraf nasıl seçildi?",
      "body": "Fotoğrafçının dört kuştan her birini seçme şansı eşit. Siyah bir kuş görme olasılığı A’da dörtte dört, B’de dörtte üç. Kare A’yı destekliyor. B’den de böyle bir kare gelebilir.",
      "more": "Olasılıkları hangi yönde okudun?",
      "further": [
        "Dörtte üç, B adasında olduğunu varsaydığında siyah kuş görme olasılığıdır. Siyah kuş gördüğünde B’de olma olasılığını bulmak için başlangıçta iki adaya verdiğin ağırlıkları da bilmen gerekir.",
        "Gözlemin A ve B altındaki olasılıklarının oranına <strong>Bayes çarpanı</strong> denir. Siyah kuş için 1 ÷ (3/4) = 4/3. Başlangıçta A ve B eşit olasılıklıysa gözlemden sonra ağırlıkları 4’e 3 olur. A’nın olasılığı 4/7’ye çıkar. Ayakkabılar arasından rastgele seçimde iki adada da beyaz görme olasılığı 1, çarpan 1’dir. Başlangıç ağırlıkları değişmez."
      ]
    },
    {
      "heading": "Aynı kuşu yeniden saydın mı?",
      "body": "Her kuşun ayağında ayrı bir numara var. Aynı numara dört kez göründüğünde yalnız bir kuşun rengini öğrendin. Dört farklı numara görürsen adadaki her kuzgunu denetlemiş olursun.",
      "more": "Her tekrarda yeniden seçim yapılırsa",
      "further": [
        "Bir kuşu izleyip dört kez fotoğraflamakla, her defasında dört kuş arasından bağımsız bir çekiliş yapmak ayrı yöntemlerdir. İkincisinde B’de dört kez siyah gelme olasılığı (3/4)⁴ = 81/256. Çekilişler bağımsız olsa bile sonucun aynı kuşa denk gelmesi mümkün. Bu hesap, halka numaralarını görmeden yalnız renklere bakarken geçerli.",
        "“Bütün kuzgunlar siyahtır” ile “Siyah olmayan hiçbir şey kuzgun değildir” mantıksal olarak eşdeğerdir. Hempel’in kuzgun paradoksunda beyaz bir ayakkabının ikinci cümleye uyması ilk cümleye nasıl kanıt sayılabileceği sorusunu doğurur. Bir şeyin cümleye uymasıyla, onu elde etme olasılığının iki açıklamada farklı olması ayrı sorulardır."
      ]
    },
    {
      "heading": "Bir şeyi bildiğini ne zaman söylersin?",
      "body": "“Fotoğrafçı A’da” diyorsun. Buna inanıyor musun? Gerçekten A’da mı? Yargın neye dayanıyor? <strong>Gerekçeli doğru inanç</strong> görüşü bu üç soruya da evet dediğinde bilgiye ulaştığını savunur.",
      "more": "Şans ve Gettier sorunu",
      "further": [
        "Edmund Gettier’in karşı örnekleri bu üç koşulun birlikte yeterli olup olmadığını sorgular. Benzer bir örnekte Ece yıllardır doğru çalışan bir saate bakar. Tam üçtür ve saat üçü gösterir. Oysa saat on iki saat önce durmuştur. Ece’nin onu güvenilir saymak için gerekçesi vardı. Bir dakika sonra da aynı cevabı verebilecek olması seni düşündürüyor mu?",
        "Şüpheci bir itiraz, aynı görüntüyle uyumlu yanıltıcı bir durum kurar. Hangi alternatifin ciddiye alınması gerektiği tartışmalıdır. Yanılma olasılığını tamamen kaldırmayı şart koşmadan da güvenilir bir yöntemle rastgele tahmini ayırmaya çalışabilirsin."
      ]
    },
    {
      "heading": "Gerekçeyi kaynağına kadar izle",
      "body": "Aynı fotoğrafı sana iki arkadaşın gönderirse iki ayrı mesaj alırsın. Kuşun rengine ilişkin gözlem sayısı yine bir olabilir. Başkasının sözüne dayanarak yargıda bulunduğunda <strong>tanıklıktan</strong> yararlanırsın.",
      "more": "Bir gerekçenin arkasında ne var?",
      "further": [
        "Derslik numarasını Duru’dan öğrendin. Duru ise sana güvendiği için o numarayı söylüyorsa dayanağın yine kendine dönüyor. Temelcilik bazı inançların başka bir inançtan destek almadan gerekçelenebileceğini savunur. Bağdaşımcılık ise inançların bir bütün olarak birbirini nasıl desteklediğini sorar. İki kişinin birbirini tekrarlaması tek başına bu bütünlüğü sağlamaz."
      ]
    }
  ],
  "lab": {
    "intro": "İlk üç deneyde bir inancın dayanağını sorgula. Dördüncüde fotoğrafçının seçimini değiştir. Sonra <a href=\"#taniklik-atolyesi\">iki tanığın mesajlarına</a> bak. İkinci mesaj ilkinde bulunmayan hangi bilgiyi getiriyor?",
    "experiments": [
      {
        "title": "Ece’nin saati",
        "predict": "Durmuş bir saat tesadüfen doğru zamanı gösteriyor. Ece’nin gerekçesi var mı? Ece zamanı biliyor mu?",
        "do": "İlk sekmede “Durmuş saat” vakasını seç. Kendi yargını ver. Gerekçeli doğru inanç ile güvenlik sütunlarını karşılaştır.",
        "observe": "Bu yorumda Ece’nin inancı doğru ve gerekçeli. Güvenlik koşulu ise sağlanmıyor. Aynı saate biraz sonra baksa kolayca yanılabilirdi.",
        "explain": "Güvenlik koşulu, yakın durumlarda aynı yöntemle oluşan inancın yanlış olup olmayacağını sınar. Ece’nin doğru cevabını açıklayan rastlantıyı görünür kılıyor.",
        "id": "deney-sezgilerine-en-cok-hangi-cozumleme-uyuyor"
      },
      {
        "title": "Şüphecinin hangi kabulü değişti?",
        "predict": "Bir elin olduğunu bildiğini kabul eden Moore ile şüpheci, aynı çıkarım kuralını koruyup farklı sonuçlara ulaşabilir mi?",
        "do": "Şüphecilik sekmesinde üç kabulün tümünü birlikte dene. Sonra Şüpheci ile Moore seçeneklerinde A, B ve C satırlarını karşılaştır.",
        "observe": "Üçü birden kabul edilince uygun satır yok. Şüpheci A’yı, Moore C’yi reddedince birer uygun satır kalıyor. İkisi de B’yi kabul ediyor.",
        "explain": "B burada bilinen bir gerektirmenin sonucuna geçmeyi ifade ediyor. Şüpheci kendi durumundan emin olamayacağını, Moore ise elini bildiğini başlangıç alıyor. Tablo bu başlangıçlardan hangisinin daha iyi olduğunu ölçmüyor.",
        "id": "deney-suphecinin-uclusunu-tutarli-kilmak"
      },
      {
        "title": "Bir inancı ikinci kez gördüğünde",
        "predict": "Bir gerekçe zinciri aynı inanca dönüyorsa dayanakları daha geriye izlemek yeni bir bilgi getirir mi?",
        "do": "Gerekçenin yapısı sekmesinde önce Temelci, ardından Döngülü seçeneğini aç. Hedef inançtan başlayıp bağlantıları izle. İlk tekrarı bul.",
        "observe": "Temelci örnekte zincir üç inançta duruyor. Döngülü örnekte beş inançtan sonra ikinci inanca dönülüyor. Döngüde üç farklı inanç var.",
        "explain": "Bir yolu tekrar tekrar izlemek yeni bir dayanak getirmiyor. Temelci örnekte ise zincirin sonunda doğrudan deneyime dayanan bir kabul bulunuyor.",
        "id": "deney-zincir-nerede-biter"
      },
      {
        "title": "Ayakkabı için seçim kuralı",
        "predict": "İki dünyadaki bütün nesneler arasından seçersen beyaz bir ayakkabı iki dünyada da tam aynı olasılıkla mı gelir?",
        "do": "Tümevarım ve Bayes sekmesinde bir milyon nesneli başlangıç düzenini aç. Siyah kuzgun ve beyaz ayakkabı çarpanlarını karşılaştır. Sonra yalnız kuzgun seçen yönteme geç.",
        "observe": "İlk düzende siyah kuzgunun çarpanı yaklaşık 1,0101. Beyaz ayakkabınınki 1’i yaklaşık milyonda bir aşıyor. Yalnız kuzgun seçtiğinde ayakkabı ekleme düğmesi kapanıyor.",
        "explain": "Adalarda yalnız ayakkabılardan seçim yapmıştın. Burada tüm nesneler arasından seçim yapınca siyah olmayan ve kuzgun olmayan nesnelerin payı önem taşıyor. İki dünyada bu paylar az da olsa farklı.",
        "id": "deney-kac-beyaz-ayakkabi-bir-siyah-kuzguna-bedel"
      }
    ]
  },
  "wow": [
    {
      "title": "Dörtte üç kimin şansı?",
      "body": "B adasında siyah kuzgun görme şansını bilirsin. Fotoğrafçı B’ye hiç gitmiyorsa o şansın yüksekliği B’de çekilmiş fotoğraf bulmana yardım etmez."
    },
    {
      "title": "Hatalı kaydı çoğaltmak",
      "body": "Yanlış sınıf numarası içeren bir afişin on kopyasını bulursan afişin ne dediğini doğrulayabilirsin. Öğrencilerin hangi sınıfta olduğunu öğrenmek için başka bir gözlem ara."
    },
    {
      "title": "Bir beyaz kuş yeter",
      "body": "“Bu adadaki her kuzgun siyah” iddiasını aynı adada görülen tek bir beyaz kuzgun çürütür. Kuşun hangi adada kaydedildiğini bilmek de rengi kadar önemlidir."
    }
  ],
  "worked": {
    "title": "Üç siyah kuştan sonra",
    "prompt": "A’da dört siyah, B’de üç siyah ve bir beyaz kuzgun var. Aynı adada 1, 2 ve 3 numaralı kuşların siyah olduğunu gördün. Bir fotoğraf daha isteyeceksin. Hangi kuşun fotoğrafı işine yarar?",
    "steps": [
      "A’yı dene. Bu üç kuşun da siyah olması kayda uyuyor.",
      "B’yi dene. Beyaz kuşa 4 numarayı verirsen üç gözlemin de doğru kalıyor.",
      "Yeniden 2 numarayı görmek, 4 numaraya verdiğin rengi sınamaz. Bu yüzden fotoğrafçıdan 4 numarayı iste."
    ],
    "result": "Dördüncü kuş beyazsa yalnız B, siyahsa yalnız A mümkün. Bu karar, adalardaki kuş listelerinin eksiksiz ve numaraların tekil olmasına dayanıyor."
  },
  "misconceptions": [
    {
      "myth": "Her yeni fotoğraf bir kuş daha demektir.",
      "truth": "Aynı numaralı kuşu farklı açılardan görüntülemek öteki kuşların renklerini belirlemez."
    },
    {
      "myth": "İnancım doğruysa biliyorum.",
      "truth": "İki ada arasından yazı tura ile seçtiğinde doğruyu tutturabilirsin. Seçimin kuşların rengiyle ilgili hiçbir gözleme dayanmıyor."
    }
  ],
  "glossary": [
    {
      "term": "Gerekçe",
      "definition": "Bir inancı akla yatkın kılan dayanak."
    },
    {
      "term": "Gettier vakası",
      "definition": "Gerekçeli ve doğru bir inancın rastlantı yüzünden bilgi sayılmasının kuşkulu göründüğü örnek."
    },
    {
      "term": "Kapanış ilkesi",
      "definition": "Bildiğin bir önermenin başka bir önermeyi gerektirdiğini de biliyorsan ve bu yolla o sonucu çıkarıyorsan onu da bildiğin ilkesi."
    },
    {
      "term": "Duyarlılık",
      "definition": "Önerme yanlış olsaydı kişinin ona inanmayacak olması."
    },
    {
      "term": "Güvenlik",
      "definition": "Benzer koşullarda aynı yöntemle kolayca yanlış bir inanca varmayacak olmak."
    },
    {
      "term": "Bozucu",
      "definition": "Bir inancı ya da onun dayanağını zayıflatan bilgi."
    },
    {
      "term": "Bayes çarpanı",
      "definition": "Bir gözlemin iki açıklama altındaki olasılıklarının oranı."
    },
    {
      "term": "Epistemik akran",
      "definition": "İlgili konuda seninle aynı kanıta sahip ve senin kadar yetkin kabul edilen kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir epistemoloji dersinde Gettier vakasının tek bir ayrıntısını değiştir. Doğruluk, inanç ve gerekçenin korunup korunmadığını incele. Sonra bilgi yargının değişip değişmediğini tartış.",
      "Olasılık modelinde aday adalara farklı başlangıç ağırlıkları ver. Fotoğrafın hangi yöntemle seçildiğini sabit tuttuğunda ilk görüşün ile kanıtın katkısını ayrı ayrı görebilirsin."
    ],
    "topics": [
      "Gettier sorunu",
      "Güvenilircilik ve erdem epistemolojisi",
      "Kip mantığı ve karşı olgusallar",
      "Şüphecilik ve bağlamcılık",
      "Bayesçi onay kuramı",
      "Toplumsal epistemoloji"
    ]
  },
  "quiz": [
    {
      "question": "İki adadaki bütün ayakkabılar beyaz. Rastgele bir ayakkabı seçip beyaz olduğunu gördün. Hangi ada destek kazandı?",
      "options": [
        "A adası",
        "B adası",
        "Hiçbiri"
      ],
      "answer": 2,
      "explanation": "İki adada da bu sonuç kesindi. Gözlem ağırlıkların oranını değiştirmedi."
    },
    {
      "question": "Biri beyaz, üçü siyah dört kuştan üç fotoğraf aldın. Üç karede de siyah bir kuş var. Beyaz kuş hakkında ne öğrenebilirsin?",
      "options": [
        "Aynı kuşu üç kez gördüysen dördüncüsü beyazdır.",
        "Üç ayrı siyah kuşu tanıdıysan kalan kuş beyazdır.",
        "Henüz beyaz kuş olmadığını kanıtladın."
      ],
      "answer": 1,
      "explanation": "Üç farklı numara siyah kuşlara aitse beyaz kuş için yalnız bir numara kalır."
    },
    {
      "question": "Saat durmuş olmasına rağmen Ece doğru saati söylüyor. Şansın rolünü hangi soru açığa çıkarır?",
      "options": [
        "Bir dakika sonra baksaydı ne diyecekti?",
        "Saatin çerçevesi ne renk?",
        "Odada kaç kişi vardı?"
      ],
      "answer": 0,
      "explanation": "Bir dakika sonra görüntü aynı kalacak ama cevap yanlış olacaktı."
    }
  ],
  "next": [
    {
      "href": "mantik-ve-argumantasyon.html",
      "title": "Mantık ve Argümantasyon: Geçerlilik, Kanıt, Safsatalar ve Paradokslar",
      "why": "Şüpheciyle Moore’un hangi çıkarım biçimlerini kullandığını karşılaştır."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Kuzgun gözleminden önce iki adaya verdiğin ağırlıkları değiştirmeyi dene."
    },
    {
      "href": "bilim-felsefesi.html",
      "title": "Bilim Felsefesi: Sınır Çizme, Duhem–Quine, Kuhn, Lakatos, Gerçekçilik",
      "why": "Bir gözlemin hangi varsayımlar altında bir kuramı çürütebildiğini incele."
    },
    {
      "href": "din-felsefesi-ve-kelam.html",
      "title": "Din Felsefesi ve Kelâm: Tanrı Argümanları, Kötülük, İman ve Akıl",
      "why": "İnanç için ne kadar kanıt gerektiğini başka bir tartışmaya taşı."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · The Analysis of Knowledge",
      "url": "https://plato.stanford.edu/entries/knowledge-analysis/",
      "note": "Üçlü çözümleme ve Theaetetus, Gettier vakaları, yanlış dayanak, duyarlılık, güvenlik, Zagzebski'nin tarifi, sahte ambarlar ve önce bilgi yaklaşımı (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Skepticism",
      "url": "https://plato.stanford.edu/entries/skepticism/",
      "note": "Kapanış ilkesi, Dretske'nin zebrası, Nozick ve kapanış, bağlamcılık, Kartezyen ve Pyrrhoncu şüphecilik (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · The Problem of Induction",
      "url": "https://plato.stanford.edu/entries/induction-problem/",
      "note": "Hume'un Treatise ve Enquiry'deki argümanı, Reichenbach, Strawson, Bayes 1764 ve Laplace'ın ardılık kuralı (İngilizce)."
    },
    {
      "title": "Wikipedia · Raven paradox",
      "url": "https://en.wikipedia.org/wiki/Raven_paradox",
      "note": "Hempel'in paradoksu, Nicod ölçütü, Good'un 1960 Bayesçi yanıtı ve 1967 karşı örneği “The White Shoe is a Red Herring” (İngilizce)."
    },
    {
      "title": "Internet Encyclopedia of Philosophy · Gettier Problems",
      "url": "https://iep.utm.edu/gettier/",
      "note": "Yanlış çekirdek kanıt (Lehrer 1965) ve Feldman'ın itirazı, bozulamazlık (Lehrer ve Paxson 1969), nedensel kuram, sahte ambarlar, sezgilerin kültürler arası değişkenliği (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Siyah bir kuzgunun fotoğrafı hangi adada çekildi?",
    "intro": "Fotoğrafçı ya A ya B adasında. A’da dört kuzgunun hepsi siyah. B’de üçü siyah, biri beyaz. Fotoğrafçı adasındaki dört kuzgundan birini rastgele seçti. Elindeki fotoğraftan ne kadarını bilebilirsin?",
    "lens": "Üst sıra A, alt sıra B adası. Halka her sırada çekilebilecek dört fotoğrafı tarıyor. İkinci denemede fotoğrafçı iki adada da yalnız beyaz ayakkabılar arasından seçim yapıyor.",
    "practice": "Fotoğraftaki kuşların kimliğini denetle",
    "takeaway": "Tek siyah kuzgun fotoğrafı A’yı destekledi. B’de de üç siyah kuş olduğundan bu fotoğrafla adanın hangisi olduğunu bilemedin. Dört ayrı siyah kuşun numaralarını gördüğünde B’yi eledin. Kanıtını anlatırken ne gördüğünü, onu nasıl seçtiğini ve hangi olasılıkların kaldığını belirt."
  },
  "moments": {
    "Kuzgunu izle": {
      "at": 800,
      "question": "Halkanın içindeki hangi kuş, siyah bir kuş fotoğrafının iki adada aynı ölçüde beklenmediğini gösteriyor?",
      "description": "A’nın son kuşu siyah, B’nin son kuşu beyaz. Üstte dört, altta üç siyah kuş var."
    },
    "Ayakkabıyı izle": {
      "at": 800,
      "question": "Son kareleri karşılaştır. Beyaz bir ayakkabı fotoğrafı görürsen hangi adayı eleyebilirsin?",
      "description": "Her iki sıradaki dört ayakkabı da beyaz. Son sütundaki halkalar aynı renkteki iki ayakkabıyı çevreliyor."
    }
  }
};
