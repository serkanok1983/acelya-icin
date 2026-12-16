window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["psikiyatri-tarihi-ve-tani-sistemleri"] = {
  "slug": "psikiyatri-tarihi-ve-tani-sistemleri",
  "title": "Psikiyatride Tanı: Bir Adın Tarihi ve İstatistiği",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İki değerlendirici dört fişte de aynı karara varıyor. İkisi birden yanılabilir mi? Ortak ölçütlerin tarihini izle, uyumu say ve fişlerin asıllarını aç.",
  "hook": "İki kişi her seferinde aynı sonuca varırsa ikisine de güvenebilir miyiz? Bir sınıflama kılavuzu iki kişinin aynı kaydı benzer biçimde okumasını sağlayabilir. Önce ne kadar uyuştuklarını say. Sonra ikisinin de gözden kaçırabileceği bir ayrıntıyı nasıl bulacağını düşün.",
  "predict": "A’nın kodlarını sabit tutup B’nin kodlarını değiştirdiğinde kaç fişte farklı sonuçlar göreceksin? İkisi de aynı kodu yazarsa doğru olduğunu nasıl sınarsın?",
  "transfer": {
    "prompt": "İki tarihçi mektuplardaki silik tarihleri aynı dijital kopyalardan okuyup 50 mektubun 49’una aynı yılı veriyor. Hangi oranı bildirebilirsin? İkisinin de yanıldığı bir mektubu nasıl bulursun?",
    "answer": "Ham uyum 49 / 50, yani %98. İkisinin de aynı yılı yazdığı mektupları asıllarıyla veya bağımsız gönderi kayıtlarıyla karşılaştırırım. Kopyada kaybolmuş bir rakam iki tarihçiyi birden yanıltabilir."
  },
  "bigIdea": "İki kişinin aynı kaydı benzer biçimde sınıflaması, değerlendiriciler arası güvenirliğe ilişkin bir ipucudur. Geçerlik için sınıflamaya yüklediğimiz anlamı başka kanıtlarla sınarız. Psikiyatrik tanıların tarihinde bu iki soru farklı araştırmalar doğurdu.",
  "story": [
    "Edirne’de II. Bayezid Dârüşşifâsı’nın odalarını ve ortasındaki mekânı inceleyen tarihçi, bakımın nasıl düzenlendiğine ilişkin ipuçları bulur. Ama bir yapının planından, farklı hekimlerin aynı yaşantıya hangi adı verdiğini çıkaramaz. Bakım tarihinden sınıflama tarihine geçerken başvuracağımız belgeler de değişir.",
    "On dokuzuncu yüzyılın sonunda Emil Kraepelin, bir görüşmede gözlenen belirtilerin yanı sıra durumun zaman içindeki seyrine bakmayı önerdi. Aynı gün birbirine benzeyen iki tablo yıllar içinde farklı yollar izleyebilirdi. Eugen Bleuler’in eleştirisine göre tek bir ad altında toplanan kişilerin izlediği yollar da birbirinden farklı olabiliyordu.",
    "Yirminci yüzyılda araştırmacılar bir başka soruyla karşılaştı. New York ve Londra’daki hastanelerde farklı tanıların sık görülmesi, başvuran kişilerden mi yoksa hekimlerin kullandığı ölçütlerden mi kaynaklanıyordu? Kurum kayıtlarını karşılaştırmanın yanında aynı malzemeyi farklı değerlendiricilere okutmayı düşün. İkinci düzenek, sorunun hangi bölümünü aydınlatır?",
    "Amerikan Psikiyatri Birliğinin 1980’de yayımladığı DSM-III, açık tanı ölçütlerine ağırlık verdi. Daha sonraki alan denemelerinde aynı kişiyle ayrı ayrı görüşen klinisyenlerin kararları da karşılaştırıldı. Bu düzende hem görüşmede ortaya çıkan bilgi hem de o bilginin yorumu değişebilir. Aynı kaydı okuyan iki kişiyle yapılan çalışma, sorunun daha dar bir bölümünü ele alır."
  ],
  "core": [
    {
      "heading": "Ölçütleri ortaklaştırmak",
      "body": "Bir ekip gözlem için son haftayı, başka bir ekip son ayı esas alıyor. Farklı kararları yorumlamadan önce iki ekibin aynı zaman aralığına bakmasını sağla. DSM ve Dünya Sağlık Örgütünün ICD sınıflaması gibi ortak başvuru kaynaklarının işlevlerinden biri, kullanılan terim ve ölçütleri açık hâle getirmektir."
    },
    {
      "heading": "Hangi uyuşmaları saydın?",
      "body": "İki görevli de aynı mühür için “var” derse bir uyuşma say. İkisi de “yok” dediğinde de bir uyuşma ekle. Uyuşma sayısını tüm fişlerin sayısına bölersen ham uyumu bulursun. Gerçeğe uygunluğu sınamak içinse önce görevlilerden bağımsız bir dayanak ara."
    },
    {
      "heading": "“Yok” çok sık söylenirse",
      "body": "Her görevli fişlerin onda dokuzunda “yok” diyor olsun. İki kod dizisini ayrı ayrı karıştırdığında bile “yok”ların çoğu karşılaşır. Cohen’in kappa katsayısı, her görevlinin kendi kod sıklıklarını koruyarak bağımsız eşleştirme altında beklenen uyumu hesaba katar.",
      "formula": "κ = (gözlenen uyum − beklenen uyum) / (1 − beklenen uyum)",
      "formulaNote": "Beklenen uyum, iki “var” payının çarpımıyla iki “yok” payının çarpımının toplamıdır. Her iki görevli her fişe yalnız aynı tek kodu verirse beklenen uyum 1 olur. Bu durumda κ tanımsızdır."
    },
    {
      "heading": "Mührün aslına bakabilmek",
      "body": "Bir fişin aslında mühür görürsen kopyadaki silik izi denetleyebilirsin. Psikiyatrik bir sınıflama için böyle tek ve kusursuz bir asıl çoğu zaman yoktur. Bir kategorinin zaman içindeki gidişi açıklayabildiği ileri sürülüyorsa bu iddiayı bağımsız izlem verileriyle sınamak gerekir."
    },
    {
      "heading": "Eşik ve taban oranı",
      "body": "Sürekli bir puana eşik koyduğunda çizginin iki yanındaki yakın puanları farklı sınıflarsın. Bazı sınıflamalarda kategoriye ek olarak şiddet gibi boyutlar da kaydedilir. Kurgusal bir taramada ise pozitif bir sonucun anlamı, araştırılan durumun grupta ne kadar sık görüldüğüne de bağlıdır."
    }
  ],
  "lab": {
    "intro": "Fişleri karşılaştırdıktan sonra her deneyde tek bir koşulu değiştir. Kurgusal örneklerdeki puanları ve oranları kendi sağlık durumuna uyarlama.",
    "experiments": [
      {
        "title": "Aynı %60 uyum, iki farklı κ",
        "predict": "Yüz kaydın altmışında uyuşan iki tablo, aynı kappa değerini vermek zorunda mı?",
        "do": "Uyum ve kappa bölümünde “Aynı %60 uyum (1)” ve “Aynı %60 uyum (2)” tablolarını aç. Önce satır ve sütun toplamlarına, sonra beklenen uyuma bak.",
        "observe": "Gözlenen uyum aynı. Beklenen uyum ilk tabloda %54, ikincisinde %46. Kappa 0,130’dan 0,259’a çıkıyor.",
        "explain": "İkinci tabloda beklenen uyum daha düşük. Gözlenen %60, bu kez beklenen düzeyin 14 yüzde puanı üzerinde. İlkinde arada yalnız 6 yüzde puanı vardı."
      },
      {
        "title": "Değerlendiriciler aynı, κ düşüyor",
        "predict": "Aynı doğruluk özelliklerine sahip görevliler daha seyrek bir durumla karşılaşırsa ham uyum ve kappa birlikte mi artar?",
        "do": "Kurgusal değerlendiricilerde duyarlılığı 0,85 ve özgüllüğü 0,90 tut. Yaygınlığı 0,20’den 0,05’e indir. Örneklemden ayrı verilen kuramsal değerleri oku.",
        "observe": "Modelde ham uyum %80,5’ten %81’in üzerine çıkıyor. Beklenen kappa yaklaşık 0,480’den 0,225’e düşüyor.",
        "explain": "İki görevli de “yok” kodunu daha sık kullanıyor. Bu yüzden bağımsız eşleştirmeyle beklenen uyum, ham uyumdan daha fazla artıyor."
      },
      {
        "title": "Pozitif sonuç ne kadar isabetli?",
        "predict": "Kurgusal durumda duyarlılık %90, özgüllük %95. Yaygınlık %2 ise olumlu sonuçların yarıdan fazlası isabetli olur mu?",
        "do": "Taban oranı bölümünde bu değerlerle nüfusu 10 000 seç. Önce doğru pozitifleri, ardından yanlış pozitifleri say.",
        "observe": "Durumun bulunduğu 200 kaydın 180’i pozitif. Kalan 9 800 kayıttan 490’ı da pozitif. Oran 180 / 670, yani yaklaşık %26,9.",
        "explain": "Duyarlılık hesabında payda, durumu olan kayıtların sayısıdır. Pozitif kestirim değerinde ise payda bütün pozitiflerdir. Burada bu iki sayı 200 ve 670."
      },
      {
        "title": "Eşiği kim koyar?",
        "predict": "Aynı puanlar üzerinde eşiği yükseltirsen neden daha az kayıt seçilir?",
        "do": "Kategori ve boyutta tek sürekliliği seç. Tohumu koru. Eşiği 1,5’ten 2’ye taşı ve histogramı izle.",
        "observe": "Sütunlar aynı yerlerde kaldı. Çizgi sağa taşındı. İki eşik arasındaki puanlar artık seçilen bölümün dışında.",
        "explain": "Sınıfa girenlerin oranı, kayıtlarda bir değişiklik olmadan da azalabilir. İki dönemi karşılaştırmadan önce kullanılan eşiği denetle."
      }
    ]
  },
  "wow": [
    {
      "title": "Tavan neden düşer?",
      "body": "A yüz fişin 18’ine, B ise yalnız 16’sına “var” dediyse en az iki ayrışma kaçınılmaz. Bu sıklıklarla en iyi eşleştirmede bile ham uyum %98’i geçemez."
    },
    {
      "title": "İlk adın sınırı",
      "body": "Bir sınıflamanın erken baskısında kullanılan adın daha sonra değişmesi, kişilerin de o tarihte değiştiği anlamına gelmez. Tarihçede bir adın hangi gözlem veya eleştiriyle değiştiğini araştır."
    },
    {
      "title": "Etiketlerin dili",
      "body": "Uyum ve kappa bölümünde yorum ölçeğini değiştir. Aynı sayısal değere farklı nitelemeler verilebildiğini görünce, bir çalışmayı aktarırken sayı ile değerlendirme kuralını birlikte yaz."
    }
  ],
  "worked": {
    "title": "On fişte iki ayrışma",
    "prompt": "On fişte A da B de ikişer kez “var” diyor. Yalnız bir fişte ikisi birden “var” demiş. Kaç fişte ikisi de “yok” dedi? Uyuşmaları beklenen düzeyin ne kadar üzerinde?",
    "steps": [
      "Her ikisinin “var” dediği tek fişi ayır. Geriye yalnız A’nın “var” dediği bir fiş ve yalnız B’nin “var” dediği bir fiş kalır. Böylece en az bir “var” alan üç fiş buldun.",
      "Kalan yedi fişe ikisi de “yok” dedi. Toplam uyum sekiz fişte, yani yüzde 80.",
      "Her görevlinin “var” payı 0,2, “yok” payı 0,8. Bağımsız eşleştirmede beklenen uyum 0,2 × 0,2 + 0,8 × 0,8 = 0,68.",
      "Gözlenenle beklenen arasında 12 yüzde puanı var. Tam uyuma kadar kalan 32 yüzde puanına bölünce 12 / 32 = 0,375 bulursun."
    ],
    "result": "Ham uyum %80, kappa 0,375. İki sayı aynı on fişi farklı biçimlerde özetliyor. Henüz fişlerin aslını görmedik. “Uyum ve kappa” bölümündeki ikiye iki tabloya sırayla 1, 1, 1 ve 7 yazarak hesabı sınayabilirsin."
  },
  "misconceptions": [
    {
      "myth": "Duyarlılık %90 ise pozitiflerin %90’ı doğrudur.",
      "truth": "Duyarlılık durumu olanlar arasında, pozitif kestirim değeri ise pozitifler arasında hesaplanır. Bu iki küme aynı kişileri içermeyebilir."
    },
    {
      "myth": "Yüksek uyum, ortak ölçütün geçerliğini kanıtlar.",
      "truth": "İki kişi aynı eksik kayıtla aynı hataya düşebilir. İddia için bağımsız bir araştırma veya izlem verisi ara."
    },
    {
      "myth": "İki farklı araştırmadaki kappa değerleri kılavuzları tek başına sıralar.",
      "truth": "Aynı kategorinin ne kadar yaygın olduğu, görüşme yöntemi ve değerlendiricilerin hangi bilgilere eriştiği de sonuçları etkiler."
    }
  ],
  "glossary": [
    {
      "term": "Nozoloji",
      "definition": "Hastalıkları sınıflandırma ve adlandırma ilkelerini inceleyen alan."
    },
    {
      "term": "Güvenilirlik",
      "definition": "Bağımsız değerlendiricilerin veya yinelenen ölçümlerin ne ölçüde tutarlı sonuç verdiğini anlatır."
    },
    {
      "term": "Geçerlilik",
      "definition": "Bir ölçümden çıkarılan yorumun, amaçlanan kullanım için eldeki kanıtlarla ne ölçüde desteklendiğini anlatır."
    },
    {
      "term": "Cohen'in kappası (κ)",
      "definition": "Gözlenen uyumla bağımsız eşleştirmede beklenen uyum arasındaki farkı, beklenen uyumdan tam uyuma kalan aralığa bölen katsayı."
    },
    {
      "term": "Taban oranı (yaygınlık)",
      "definition": "İncelenen nüfusta, belirli bir dönemde araştırılan durumun görüldüğü kişilerin payı."
    },
    {
      "term": "Duyarlılık ve özgüllük",
      "definition": "Duyarlılık, durumu olanlarda testin pozitif çıkma oranıdır. Özgüllük, durumu olmayanlarda testin negatif çıkma oranıdır."
    },
    {
      "term": "Pozitif kestirim değeri (PPV)",
      "definition": "Pozitif sonuçların ne kadarının doğru olduğunu gösteren oran. Hesabın paydası bütün pozitif sonuçlardır."
    },
    {
      "term": "Kültürel sıkıntı kavramı",
      "definition": "Bir toplulukta insanların yaşadıkları güçlükleri nasıl ifade ettiklerini, anlamlandırdıklarını ve açıkladıklarını ele alan kavram."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bayes dersindeki koşullu olasılıkları iki yönde oku. Bir durum varken testin pozitif çıkmasıyla, test pozitifken durumun bulunması arasında paydanın nasıl değiştiğini incele. Ardından ölçme dersinde aynı kaydı iki kişinin kodlamasıyla aynı kişinin iki farklı günde görüşmeye katılmasını karşılaştır."
    ],
    "topics": [
      "Araştırma yöntemleri",
      "Biyoistatistik ve epidemiyoloji",
      "ROC eğrisi ve olabilirlik oranı",
      "Sınıf içi korelasyon ve Fleiss κ",
      "Psikometri",
      "Bilim felsefesi: doğal türler",
      "Tıp tarihi",
      "Tıbbi antropoloji"
    ]
  },
  "quiz": [
    {
      "question": "İki görevli aynı on fişin tamamına “yok” dedi. Hangi sonuç çıkar?",
      "options": [
        "Kappa 1 olur.",
        "Ham uyum %100, kappa tanımsız.",
        "Bütün fişler kesinlikle boş."
      ],
      "answer": 1,
      "explanation": "Beklenen uyum da 1 olduğu için formülde hem pay hem payda sıfır. Fişlerin asılları hakkında henüz bilgi yok."
    },
    {
      "question": "Bir araştırmada ortak kayıt, diğerinde iki ayrı görüşme kullanıldı. Kappa farkını neden doğrudan kılavuza bağlayamazsın?",
      "options": [
        "Kappa yalnız yüz kayıtta çalışır.",
        "Ayrı görüşmelerde her zaman tam uyum olur.",
        "Karar için kullanılan bilgiler de değişebilir."
      ],
      "answer": 2,
      "explanation": "Ayrı görüşmelerde farklı ayrıntılar konuşulabilir. Yöntem değişikliğinin katkısı ile kılavuzun katkısını ayırmak gerekir."
    },
    {
      "question": "Kurgusal bir taramada 30 doğru ve 70 yanlış pozitif var. Pozitif sonuçların ne kadarı isabetli?",
      "options": [
        "%70",
        "%30",
        "Duyarlılık bilinmeden hesaplanamaz."
      ],
      "answer": 1,
      "explanation": "Yüz pozitif kaydın otuzu doğru. Burada payda, pozitif sonuçların toplamı."
    }
  ],
  "next": [
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Koşullu olasılığın yönünü değiştir. Pozitif bir sonucu yorumlarken paydanın nasıl seçildiğini incele."
    },
    {
      "href": "psikometri-ve-olcme.html",
      "title": "Psikometri: Güvenirlik, Geçerlik, Faktör Analizi, Madde Tepki Kuramı, Normlar",
      "why": "Aynı özellik iki yöntemle ölçüldüğünde sonuçların ne kadar örtüştüğünü incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Örneklemi değiştirdiğinde bulduğun uyum oranının neden dalgalandığını araştır."
    },
    {
      "href": "karar-ve-bilissel-yanliliklar.html",
      "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
      "why": "Bilgiyi doğal sıklıklarla ifade etmenin taban oranını fark etmeyi nasıl kolaylaştırdığını araştır."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Diagnostic and Statistical Manual of Mental Disorders",
      "url": "https://en.wikipedia.org/wiki/Diagnostic_and_Statistical_Manual_of_Mental_Disorders",
      "note": "DSM baskılarının sayfa ve bozukluk sayıları, Spitzer–Fleiss 1974, DSM-III ve alan denemeleri, 1973–74 kararları, DSM-5 κ değerleri (İngilizce)."
    },
    {
      "title": "PubMed · Regier ve ark. (2013), DSM-5 field trials, Part II",
      "url": "https://pubmed.ncbi.nlm.nih.gov/23111466/",
      "note": "İki ayrı görüşmede değerlendiriciler arası uyumu inceleyen DSM-5 alan denemeleri."
    },
    {
      "title": "Wikipedia · Rosenhan experiment",
      "url": "https://en.wikipedia.org/wiki/Rosenhan_experiment",
      "note": "Çalışmanın iddiaları, izleme çalışması, Spitzer ve Kety itirazları, Cahalan (2019) ve sonraki tartışma (İngilizce)."
    },
    {
      "title": "TDV İslâm Ansiklopedisi · Bîmâristan",
      "url": "https://islamansiklopedisi.org.tr/bimaristan",
      "note": "Fustat’taki İbn Tolun hastanesi ve Edirne’deki II. Bayezid Dârüşşifâsı üzerinden hastanelerin tarihi."
    },
    {
      "title": "Amerikan Psikiyatri Birliği · DSM tarihi",
      "url": "https://www.psychiatry.org/psychiatrists/practice/dsm/about-dsm/history-of-the-dsm",
      "note": "Sınıflama kılavuzlarının tarihçesi ve DSM-III’te açık ölçütlere geçiş."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki kişi her seferinde aynı sonuca varırsa ikisine de güvenebilir miyiz?",
    "intro": "Bir sınıflama kılavuzu iki kişinin aynı kaydı benzer biçimde okumasını sağlayabilir. Önce ne kadar uyuştuklarını say. Sonra ikisinin de gözden kaçırabileceği bir ayrıntıyı nasıl bulacağını düşün.",
    "lens": "A ve B’nin işaretlerini fiş fiş oku. İkisinin de “yok” demesini saymayı unutma. İkinci kayıtta hangi fişlerdeki kararlar değişiyor?",
    "practice": "Kopyaları asıllarıyla karşılaştır",
    "takeaway": "Aynı karara varmayı sayabilirsin. Bu kararın amaçlanan ayrımı yakalayıp yakalamadığını araştırırken, kararı verenlerden bağımsız hangi kanıtı kullanacağını da belirt."
  },
  "moments": {
    "İki uyuşma": {
      "at": 990,
      "question": "İki “yok” işareti hangi fişte bir eşleşme oluşturdu? Hangi iki fişte kodlar farklı?",
      "description": "Birinci ve üçüncü fişlerde kodlar eşleşti. İkinci ve dördüncüde A ile B ayrıştı."
    },
    "Dört uyuşma": {
      "at": 990,
      "question": "Artık dört fişte de kodlar eşleşiyor. Görevlilerin ikisinin de yanıldığı bir fişi nasıl bulurdun?",
      "description": "B’nin ikinci ve dördüncü fişlerdeki kodları A’nınkilerle aynı. Dört eşleşme var."
    }
  }
};
