window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bagisiklik-ve-mikrobiyoloji"] = {
  "slug": "bagisiklik-ve-mikrobiyoloji",
  "title": "Bağışıklık ve Mikrobiyoloji: Mikroplar, Savunma, Aşı ve Direnç",
  "field": "İnsan Bedeni",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "İlk yanıt sönünce geriye ne kalır? Aynı işareti ve yeni bir işareti ayrı ayrı göster, hücre gruplarını zaman içinde izle ve bağışıklık belleğinin sınırlarını keşfet.",
  "hook": "Yıldız işaretini iki kez gören bir grup ile önce yıldız, sonra baklava gören bir grupta aynı yanıtı bekler misin? İkinci karşılaşmayı tanımlarken takvime bir de işaretin kimliğini ekle.",
  "predict": "İlk tepeden sonra üç simge kalıyor. Seçtiğin koşulda grup tekrar büyüyecek mi? İkinci kaydın en yüksek noktası ilk tepeden nerede ayrılacak?",
  "transfer": {
    "prompt": "İki çizimde de ilk karşılaşmanın üzerinden aynı süre geçti. Birinde sarı halkalar var ama ikinci tepe yok. Diğerinde ikinci tepe var. Bir arkadaşın ilk çizimde hiç bellek oluşmadığını söylüyor. Ona hangi bilgiyi sorarsın?",
    "answer": "Her iki kayıtta da aynı işaret yeniden gösterildi mi? Sarı halkalar çizimde bellek hücrelerinin kaldığını gösteriyor. Yeni karşılaşma olmadığında ya da bambaşka bir işaret geldiğinde ilk grupta ikinci bir tepe beklemeyebilirsin. Ölçümün ne zaman alındığını da öğrenmek gerekir."
  },
  "bigIdea": "İlk karşılaşmanın ardından yanıt küçülürken bazı hücreler uzun süre kalabilir. Bu <strong>bellek hücrelerinin</strong> hangi işareti tanıdığı, sonraki karşılaşmada hangi grubun hızla yanıt verebileceğini belirler.",
  "story": [
    "Bir araştırmacının defterindeki iki çizgi aynı gün yükselmeye başlıyor. Birinin yanında “B hücreleri”, ötekinin yanında “antikorlar” yazıyor. İki çizgi neden üst üste gelmiyor? Çünkü araştırmacı birinde hücreleri sayıyor, ötekinde ise bazı hücrelerin salgıladığı moleküllerin düzeyini izliyor.",
    "İlk yanıtın ardından antikor düzeyi zamanla azalabilir. Bazı plazma hücreleri antikor salgılamayı sürdürebilir. Bellek B hücreleri ise aynı işaretle yeniden karşılaştıklarında yeni bir yanıta katılabilir. Yalnızca antikoru ölçen bir çizgi bütün bu hücrelerin sayısını tek başına anlatmaz.",
    "Şimdi defterde ikinci bir tepe görüyorsun. Hemen “bellek” yazmadan önce ilk karşılaşmanın işaretini, ikinci olayın zamanını ve iki çizginin neyi ölçtüğünü bul. Hatta ikinci olayın hiç yaşanmadığı bir kayıt iste. Animasyonda bu son karşılaştırmayı yapabiliyorsun."
  ],
  "core": [
    {
      "heading": "Bir mikrobun hangi parçası tanınır?",
      "body": "Bir bakteri ya da virüs pek çok moleküler yapı taşır. Bağışıklık sisteminin tanıyabildiği yapıya <strong>antijen</strong> denir. Bir antikorun bağlandığı bölge ise o yapının küçük bir parçası olabilir. Çizimdeki yıldız böyle bir bölgeyi temsil ediyor.",
      "more": "Yıldız bir türü temsil eder mi?",
      "further": [
        "Bir antijen farklı hücrelerin tanıyabileceği birden fazla bölge taşıyabilir. Bu bölgelerin her birine epitop denir. İki ayrı antijendeki yapılar birbirine yeterince benziyorsa aynı antikor her ikisine de bağlanabilir. Buna çapraz tepkime denir. Alıştırmada iki şekli ayırt etmeyi kolaylaştırmak için bu olasılığı dışarıda bıraktık."
      ]
    },
    {
      "heading": "Neden yalnız bir grup büyüyor?",
      "body": "Farklı B hücrelerinin yüzeyinde farklı yapıları tanıyan alıcılar bulunur. Uygun işareti tanıyan bir hücre gerekli ek sinyalleri de aldığında çoğalabilir. Aynı hücreden türeyen bu gruba <strong>klon</strong> denir.",
      "more": "Hücre ile salgıladığı molekül nasıl ayrılır?",
      "further": [
        "Etkinleşen B hücrelerinin bir bölümü antikor salgılayan plazma hücrelerine dönüşür. Bazıları bellek hücreleri olarak kalır. T hücreleri de bağışıklık yanıtına katılır ve bellek oluşturabilir. Burada yalnız bir hücre grubuna bakmak, gerçekte birlikte çalışan bu süreçlerden birini ayırt etmeye yarıyor."
      ]
    },
    {
      "heading": "İkinci karşılaşma ne zaman bir ilktir?",
      "body": "İlk kez yıldız gösterildi. Sonra baklava biçimli bir işaret geldi. Yıldızı tanıyan bellek hücreleri bu yeni işareti tanımıyorsa baklava grubunun ilk yanıtı şimdi başlar. Takvimdeki ikinci olay, bu grup için birincil yanıttır.",
      "more": "Neden önceki kaydı da görmelisin?",
      "further": [
        "Tek bir karede çok sayıda hücre görmek yanıtın ne kadar erken başladığını söylemez. Aynı işaretin daha önce görülüp görülmediğini, olayla ölçüm arasındaki süreyi ve başlangıç düzeyini karşılaştır. Büyük bir tepeyle erken bir yükselişi ayrı ayrı tarif edebilirsin."
      ]
    },
    {
      "heading": "Boyut ile sayıyı birbirinden ayır",
      "body": "Mikrobiyolojide bir resmin altında 1 µm, bir başkasında 100 nm yazabilir. İki çizgi ekranda aynı uzunlukta görünse bile birincisi gerçekte on kat daha uzun bir mesafeyi gösterir. Hücre simgelerinin çizim boyu da gerçek çapı vermez.",
      "more": "İki uzak ölçeği aynı eksene nasıl sığdırırsın?",
      "further": [
        "Logaritmik bir cetvelde 10’dan 100’e ve 100’den 1 000’e aynı mesafede gidersin. Her adım on kat büyümeyi gösterir. Bu yüzden aralığın tam ortasını bulurken geometrik ortalamayı kullanırsın. İki uçtan tek bir temsilî değer üretmek gerçek boyut çeşitliliğini gizleyebilir."
      ],
      "advancedFormula": true,
      "formula": "Geometrik orta = √(alt sınır × üst sınır)",
      "formulaNote": "Önce iki uzunluğu da aynı birime çevir. 1 mikrometre (µm) 1 000 nanometredir (nm)."
    },
    {
      "heading": "Bir kişiden topluluğa geçerken",
      "body": "Aşılar, bağışıklık sisteminin belirli antijenleri tanımasını ve bellek oluşturmasını sağlayabilir. Bir toplulukta bir enfeksiyonun yayılmasıysa kimlerin birbiriyle karşılaştığına ve bulaşma olasılığına da bağlıdır.",
      "more": "Eşik hesabı hangi varsayımları taşır?",
      "further": [
        "Herkesin aynı sıklıkta ve rastgele karşılaştığı basit bir modelde bağışık kişilerin payı arttıkça yeni bulaşma fırsatları azalır. Gerçekte temaslar ve bağışıklık düzeyleri değişebilir. Aynı ortalamaya sahip iki topluluk farklı sonuçlar yaşayabilir. Bu hesap kişisel koruma düzeyini göstermez."
      ],
      "advancedFormula": true,
      "formula": "R = R₀ · (1 − p), p<sub>eşik</sub> = 1 − 1/R₀",
      "formulaNote": "R₀ tamamen duyarlı bir toplulukta bir olgunun yol açtığı ortalama yeni olgu sayısıdır. p, bu modelde bulaş zincirine katılmayan bağışık paydır. R = 1 sınırını çözerek eşiği bulursun."
    }
  ],
  "lab": {
    "intro": "<a href=\"#bellek-isareti\">İkinci işareti değiştir.</a> Önce aynı anda iki grubu, sonra aynı grubu iki anda karşılaştır. Daha ayrıntılı grafiklere geçtiğinde düşey eksenin hücre sayısını mı, molekül düzeyini mi gösterdiğini kontrol et.",
    "experiments": [
      {
        "title": "Grafiğin hangi kısmına baktın?",
        "predict": "Bir eğrinin yalnız son kısmını görsen ilk bölümün nasıl değiştiğini anlayabilir misin?",
        "do": "İki işaretli çizimde baklavayı seç. Erken kayıtla daha geç kaydı karşılaştır. Bakteri büyümesi grafiğinde de yalnızca yatay bölüme bakıp sonra bütün çizimi incele.",
        "observe": "Hangi iki görüntü sana değişim yokmuş izlenimi verebilir? Yatay bölümden önce ya da sonra neler var?",
        "explain": "Kısa bir zaman aralığında görülen örüntü bütün olayın geçmişini vermez. Bir büyüme eğrisinin farklı bölümlerini ayrı ayrı yorumla.",
        "id": "deney-pencereyi-yanlis-yere-koy"
      },
      {
        "title": "Aynı işaret yeniden gelirse",
        "predict": "İlk karşılaşmadan kalan hücreler ikinci yanıtın başlama süresini nasıl etkileyebilir?",
        "do": "Bağışıklık bölümünde iki karşılaşmanın yerini bul. Bellek yok seçeneğini aç. Özellikle ikinci olaydan hemen sonraki antikor çizgisine bak.",
        "observe": "Bellek varken ve yokken ikinci yükselişin zamanını karşılaştır. Bu grafiğin düşey ekseninde hangi niceliği okuyorsun?",
        "explain": "Ana çizim hücreleri simgelerle gösteriyor. Ayrıntılı grafikte antikor düzeyini de izliyorsun. Bir molekülün düzeyi ile hücre sayısı farklı ölçümlerdir.",
        "id": "deney-bellegi-kapat-sonra-asiyla-ac"
      },
      {
        "title": "Bir nokta ile bir aralık",
        "predict": "Bir çalışmanın nokta tahminini gördüğünde hangi belirsizlik bilgisi hâlâ eksik?",
        "do": "Aşı ve kanıt bölümünde orman grafiğini aç. Çalışma ve karşılaştırma menüsünden iki farklı satır seç. Yatay çizgilerin uçlarını oku.",
        "observe": "Hangi çalışmanın aralığı daha dar? Çizgi 1 değerini içeriyor mu? OR ile HR aynı ölçüyü mü anlatıyor?",
        "explain": "Oranlar için 1 eşitliği gösterir. Her çizgi kendi ölçüsüne ait güven aralığıdır. İki farklı ölçünün sonuçlarını aynı sayıymış gibi birleştiremezsin.",
        "id": "deney-cocuk-felci-ve-yuzde-90-asilama"
      },
      {
        "title": "Pay artınca sayı da artar mı?",
        "predict": "Bir gruptaki simgelerin payı yükselirken sayıları aynı kalabilir mi?",
        "do": "Baklava işaretini seç. Yıldız grubundaki sayıyı daha geç kayıtta ve yanıtın ardından yeniden say. İki gruptaki toplamı da bul. Direnç bölümünde pay ile toplamın nasıl ayrı okunacağına bak.",
        "observe": "Yıldızların payını önce 3/10, sonra 3/5 olarak okuyorsun. Yıldız grubuna yeni simge eklendi mi?",
        "explain": "Payın paydası değişti. Bir grubun toplam içindeki ağırlığı, kendi sayısı değişmeden de artabilir. İki farklı grubu incelerken aynı ayrım önemlidir.",
        "id": "deney-direnc-hangi-yogunlukta-secilir"
      }
    ]
  },
  "wow": [
    {
      "title": "Bir işaret, iki farklı zaman",
      "body": "Yıldız grubundaki üç hücreyi çizimin başında ve baklava grubunun en kalabalık olduğu anda say. Üçü de duruyor. Öteki grup büyürken yıldızların toplam içindeki payı %75’ten %30’a iniyor."
    },
    {
      "title": "Sarı halkalar görünmez olsaydı",
      "body": "Tek bir fotoğraftan hücrelerin hangi işaretle daha önce karşılaştığını bilemezdin. Sarı halka, anlatıcı olarak eklediğimiz bir bilgi. Gerçek bir araştırmada hücreleri ayırt etmek için bağımsız kanıt gerekir."
    },
    {
      "title": "Bir kayıtta iki farklı cetvel",
      "body": "Bir mikrometreyle yüz nanometreyi karşılaştırırken 1 ve 100’e bakmak yanıltır. Aynı birime çevirince 1 000 ile 100 elde edersin. Şeklin yanında yazan küçücük birim karşılaştırmanın yönünü değiştirdi."
    }
  ],
  "worked": {
    "title": "Bir fotoğrafın söyleyemediği şey",
    "prompt": "Bir kayıtta yıldız grubunda üç, baklava grubunda bir simge var. Sonra ya yine yıldız gösteriliyor ya ilk kez baklava gösteriliyor ya da yeni bir işaret gelmiyor. Erken kayıtta sayılar yine üç ve bir. Hangi iki olasılık hâlâ açık?",
    "steps": [
      "Erken kaydı başlangıçla karşılaştır. Yıldız grubunda artış yok. Bu çizimde yıldız tekrar gösterilseydi erken kayıtta on simge görürdün.",
      "Yeni baklava işareti ilk anda görünür bir artış oluşturmuyor. İşaret hiç gelmediğinde de iki sayı sabit kalıyor. Erken kare bu iki kaydı ayıramaz.",
      "Daha geç kaydı aç. Baklava grubunda yedi simge varsa yeni işaret gösterilmiş. Grup tek simgede kaldıysa yeni işaret yok."
    ],
    "result": "Aynı erken görüntü iki ayrı öyküye uydu. Bu modelde onları ayıran gözlem, baklava grubunun daha geç kayıttaki büyüklüğü oldu."
  },
  "misconceptions": [
    {
      "myth": "İkinci olay her zaman ikincil yanıt demektir.",
      "truth": "Hangi işaretin hangi grup tarafından tanındığını sor. Şekli değiştirirsen bir grup ilk karşılaşmasını yaşıyor olabilir."
    },
    {
      "myth": "Antikor düzeyi düşerse bütün bellek hücreleri kaybolmuştur.",
      "truth": "Antikorlar moleküldür. Bellek hücreleri ise daha sonraki yanıta katılabilen hücrelerdir. İki nicelik farklı yollarla izlenir."
    },
    {
      "myth": "Modelde iki kat simge iki kat korunma gösterir.",
      "truth": "Simgeler bir hücre grubunun zaman içindeki değişimini temsil ediyor. Kişinin korunma düzeyini buradan hesaplayamazsın."
    }
  ],
  "glossary": [
    {
      "term": "Prokaryot",
      "definition": "DNA’sı zarla çevrili bir çekirdekte yer almayan hücre yapısına sahip canlı. Bakteriler ve arkeler bu gruptadır."
    },
    {
      "term": "İkilenme süresi",
      "definition": "Bir sayının iki katına ulaşması için geçen süre. Eğrinin farklı kısımlarında değişebilir."
    },
    {
      "term": "Koch postulatları",
      "definition": "Bir mikroorganizma ile hastalık arasındaki nedensel bağı tartışmak için geliştirilmiş tarihsel ölçütler."
    },
    {
      "term": "Klon seçimi",
      "definition": "Belirli bir yapıyı tanıyan hücrelerin uygun ek sinyallerle etkinleşip çoğalması."
    },
    {
      "term": "Bellek hücresi",
      "definition": "Bir bağışıklık yanıtının ardından uzun süre kalabilen ve sonraki karşılaşmada yanıta katılabilen hücre."
    },
    {
      "term": "Temel üreme sayısı R₀",
      "definition": "Bütünüyle duyarlı bir toplulukta tek bir olgunun yol açtığı ortalama yeni olgu sayısı."
    },
    {
      "term": "MİK",
      "definition": "Minimum inhibitör konsantrasyonun kısaltması. Belirli koşullarda ölçülen bir duyarlılık göstergesi."
    },
    {
      "term": "Mutant seçilim penceresi",
      "definition": "Farklı duyarlılıktaki grupların seçilim açısından karşılaştırılmasında kullanılan kuramsal bir kavram."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Çizimdeki yıldız grubu her erken kayıtta aynı sayıda simgeye ulaşıyor. Gerçek bir çalışmada aynı anda alınan ölçümler kişiler arasında değişebilir. Başlangıç değerlerini, değişimi ve ölçüm belirsizliğini ayrı ayrı göstermek için hangi grafiği seçerdin?",
      "Bağışıklık araştırmalarında hücre sayısı, antikor düzeyi ve klinik sonuçlar farklı soruları yanıtlar. İki grup arasında hangi sonucun karşılaştırıldığını ve ne kadar süre izlendiğini araştırma raporundan bulmadan tek bir yüksek eğriye anlam yüklemek güçtür."
    ],
    "topics": [
      "Tıbbi Mikrobiyoloji",
      "İmmünoloji",
      "Epidemiyoloji ve Halk Sağlığı",
      "Biyoistatistik ve meta-analiz",
      "Farmakoloji: farmakodinamik",
      "Matematiksel biyoloji: ADD ve dallanma süreçleri"
    ]
  },
  "quiz": [
    {
      "question": "İlk işaret yıldız, ikincisi baklava. Çizimde hangi grup ilk kez yanıt verecek?",
      "options": [
        "Yalnız yıldız grubu",
        "Baklava grubu",
        "Her iki grup aynı anda"
      ],
      "answer": 1,
      "explanation": "Bu çizimde yıldızı tanıyan grup baklavayı tanımıyor. Baklava grubunun geç yükselişini ikinci işareti değiştirerek görebilirsin."
    },
    {
      "question": "Erken kayıtta üç yıldız ve bir baklava simgesi var. Yeni bir işaretle hiç işaret gelmemesini hangi gözlem ayırır?",
      "options": [
        "Erken kayıttaki halka sayısı",
        "İlk işaretin rengi",
        "Daha geç kayıttaki baklava sayısı"
      ],
      "answer": 2,
      "explanation": "Sarı halkalar her iki durumda aynı. Daha geç kayıtta baklava sayısı yediye çıkarsa çizimde yeni işaret gösterilmiştir."
    },
    {
      "question": "Bir grafik antikor düzeyini gösteriyor. Bu çizgiden tek başına hangisini okuyamazsın?",
      "options": [
        "Bellek hücrelerinin tam sayısını",
        "En yüksek düzeyin hangi anda kaydedildiğini",
        "İki ölçüm arasında düzeyin artıp artmadığını"
      ],
      "answer": 0,
      "explanation": "Antikor düzeyi ve hücre sayısı farklı niceliklerdir. İlk grafiğin düşey ekseninde bir hücre sayımı bulunmuyor."
    }
  ],
  "next": [
    {
      "href": "salgin-modelleri-sir.html",
      "title": "Salgın Modelleri (SIR): R₀, Sürü Bağışıklığı, Rastlantı ve Ağlar",
      "why": "Kişilerin birbirleriyle karşılaşma biçimi topluluktaki örüntüyü nasıl değiştirir?"
    },
    {
      "href": "dogal-secilim.html",
      "title": "Doğal Seçilim: Popülasyon Genetiği Laboratuvarı",
      "why": "Bir grubun payını ve toplam sayıdaki değişimi nasıl ayırırsın?"
    },
    {
      "href": "homeostaz-ve-geri-besleme.html",
      "title": "Homeostaz ve Geri Besleme: Döngü, Glukoz–İnsülin, Isı ve İki Durumluluk",
      "why": "Bir uyarı ortadan kalktıktan sonra bir yanıt nasıl azalır?"
    },
    {
      "href": "gen-ifadesi-ve-molekuler-biyoloji.html",
      "title": "Gen İfadesi ve Moleküler Bilgi Akışı Laboratuvarı",
      "why": "Hücreler protein üretmek için hangi bilgiyi kullanır?"
    }
  ],
  "sources": [
    {
      "title": "Dünya Sağlık Örgütü · How do vaccines work?",
      "url": "https://www.who.int/news-room/feature-stories/detail/how-do-vaccines-work",
      "note": "Antijenleri, antikorları ve aynı işaretle yeniden karşılaşmanın anlamını resimlerle açıklayan giriş metni."
    },
    {
      "title": "Janeway ve arkadaşları · Immunobiology, Immunological memory",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK27158/",
      "note": "Birincil ve ikincil yanıtta bellek hücreleri ile antikor salgılayan hücrelerin rollerini inceleyen ders kitabı bölümü."
    },
    {
      "title": "OpenStax Microbiology",
      "url": "https://openstax.org/details/books/microbiology",
      "note": "3.2 (Semmelweis, Pasteur 1862, Lister 1867), 9.1 (büyüme evreleri, ikilenme süreleri), 15.2 (Koch postulatları 1884, Falkow 1988), 18.5 (variolasyon, Jenner 1796, aşı türleri)."
    },
    {
      "title": "Loudon I. Ignaz Phillip Semmelweis’ studies of death in childbirth. J R Soc Med 2013",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3807776/",
      "note": "Tablo 1 sayımları, 1840–1846 ve 1848 oranları, Semmelweis’in karşılanışı."
    },
    {
      "title": "Dünya Sağlık Örgütü · Kızamık bilgi notu (15 Temmuz 2026)",
      "url": "https://www.who.int/news-room/fact-sheets/detail/measles",
      "note": "Bir vakadan 18’e kadar ikincil enfeksiyon, 2000–2024’te önlenen yaklaşık 59 milyon ölüm, 2024 ölümleri ve 2025 aşılama kapsamı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir hücre grubu küçüldüğünde ilk karşılaşmayı unutmuş mu olur?",
    "intro": "Bir çizim defterinde aynı hücre grubuna ait üç kayıt buldun. Başta bir simge var, sonra on iki, en sonunda üç. Son kayıtta üç simge de sarı halkayla çevrilmiş. Bu halkaların neden çizildiğini anlamak için dördüncü sayfada ne görmek isterdin?",
    "lens": "Sarı halkalı üç simgeyi izle. Aynı işaretin yeniden göründüğü ve görünmediği kayıtlarda eğri ilk tepenin hizasına tekrar ulaşıyor mu?",
    "practice": "İkinci işareti seçip hücre gruplarını karşılaştır",
    "takeaway": "İlk yanıtın ardından belirli bir işareti tanıyan bellek hücreleri kalabilir. Aynı işaret yeniden ortaya çıktığında bu hücreler daha hızlı bir yanıta katkı verir. Bir grafiği yorumlarken neyin sayıldığını, hangi işaretin gösterildiğini ve kaydın ne zaman alındığını birlikte belirt."
  },
  "moments": {
    "Yeniden karşılaşma var": {
      "at": 840,
      "question": "İlk tepenin yüksekliğini gösteren kesikli çizgi şimdi eğrinin neresinde?",
      "description": "İlk tepede 12 simge vardı. Aynı işaret yeniden göründükten sonra grup bu karede 29 simgeye ulaştı. Ortadaki sarı halkalar ilk yanıttan kalan üç simgeyi işaretliyor."
    },
    "Yeniden karşılaşma yok": {
      "at": 840,
      "question": "İkinci bir tepe oluşmadıysa bellek hücreleri de kayboldu mu?",
      "description": "Üç sarı halka hâlâ orada. Aynı işaret yeniden gösterilmediği için bu kayıtta grup büyümüyor. Eğri ilk tepenin hizasının altında kaldı."
    }
  }
};
