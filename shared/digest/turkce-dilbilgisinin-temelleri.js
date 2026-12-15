window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["turkce-dilbilgisinin-temelleri"] = {
  "predict": "Atlası izle. “Kitaplıklarımız” sözcüğüne getireceğin son ek hangi soruya yanıt verecek?",
  "transfer": {
    "prompt": "“Yalnız yolcu bekledi” ile “Yolcu yalnız bekledi” cümlelerinde “yalnız” sözcüğünün görevini hangi sorularla ayırt edebilirsin?",
    "answer": "İlkinde “Nasıl bir yolcu?” sorusunu sorarak yalnız sözcüğünü yolcuyu niteleyen bir sıfat olarak okuyabilirsin. İkincide “Nasıl bekledi?” sorusuna “tek başına” yanıtını verirsen sözcük zarf görevi üstlenir. Vurgu başka okumalar da doğurabilir."
  },
  "slug": "turkce-dilbilgisinin-temelleri",
  "title": "Türkçe Dil Bilgisinin Temelleri: Kök, Ek, Tür ve Öge",
  "field": "Dil ve Edebiyat",
  "level": "Lise",
  "minutes": 35,
  "tagline": "Bir atlası rafta bul, sonra başka bir rafa taşı. Değişen eki izle, sözcüklerin görevini sınayıp tek bir fiilin içine sığan cümleyi çöz.",
  "hook": "“Atlas kitaplıklarımızda duruyor.” Onu başka bir odadan getirdiğini anlatmak istiyorsun. “Atlası kitaplıklarımızda taşıyoruz” dersen hareketin varacağı yer anlaşılır mı?",
  "bigIdea": "Bir sözcüğü çözmek için iki kez bak. Önce kökün ve eklerin nasıl bir anlam kurduğunu izle. Sonra sözcüğün cümlede hangi sözcükle ilişki kurduğunu bul.",
  "story": [
    "Bir okul kütüphanesinde sayım yaptığını düşün. Bir arkadaşın “Kaç kitap var?” diye soruyor. Sen kitaplıkları saymışsın. İkiniz de sayıları doğru yazsanız bile listeleriniz uyuşmaz. Küçücük bir ek, saydığınız nesneyi değiştirdi.",
    "Şimdi iki kitaplığın üstüne aynı okulun etiketini yapıştır. “Kitaplıklar” diyerek sayıca birden çok olduklarını, “kitaplıklarımız” diyerek bizimle ilişkilerini anlatıyorsun. Sonuna -da eklediğinde ise başka bir eşyayı bulmak için kullanabileceğin bir adresin var.",
    "Adresin anlamını yüklemle birlikte dene. “Atlas kitaplıklarımızda duruyor” derken atlası rafta bulursun. “Atlası kitaplıklarımıza taşıyoruz” dediğinde raf hedef olur. Bu kez atlası taşıyanlar da cümlede gizli. “Taşıyoruz” sözcüğünün sonunda onları bulabilir misin?"
  ],
  "core": [
    {
      "heading": "Kökten gövdeye",
      "body": "Kitap adından -lık ile kitaplık adını türettin. İkisi de ad olduğu hâlde artık iki ayrı sözlük maddesi var. Yapım eki her zaman türü değiştirmez. Türemiş biçime gövde deriz. Çoğul, iyelik ve hâl ekleri bu örnekte gövdeye sırasıyla eklenir.",
      "formula": "kitap + lık + lar + ımız + da",
      "formulaNote": "Kitaplık yeni addır. Son üç parça çekim ekidir."
    },
    {
      "heading": "Değişen ses, değişmeyen görev",
      "body": "“Dolapta” ve “çekmecede” aynı yer sorusunu yanıtlar. Bulunma ekini -DA diye yazdığımızda D harfi d veya t, A harfi a veya e seçeneklerini temsil eder. Dolabın sonundaki sert p, t biçimini gerektirir. Son ünlü a olduğu için ekin ünlüsü de a olur."
    },
    {
      "heading": "Hangi sözcüğe bağlanıyor?",
      "body": "“Güzel kız bahçede güzel konuştu.” İlk “güzel” sözcüğünden sonra gelen adı, ikinciden sonra gelen fiili bul. Birincisi kızı niteleyen sıfat, ikincisi konuşma biçimini anlatan zarftır. İkisini sırayla silersen hangi bilgiyi yitirdiğini duyarsın."
    },
    {
      "heading": "Zamanı ve kişiyi bul",
      "body": "“Okuyan çocuk geldi.” Okuma işini anlatan “okuyan” burada çocuğu niteleyen bir sıfat-fiildir. “Okumak” bir isim-fiil, “okuyunca” ise zarf-fiildir. Cümlenin yargısını “geldi” taşır. “Geldik” diye değiştirdiğinde hem yüklemin kişi bilgisi hem de ona uyan özne değişir."
    },
    {
      "heading": "Sözcükten öbeğe",
      "body": "“Eski atlas üst rafta duruyor.” Ne duruyor? Yanıt “eski atlas” öbeğinin tümüdür. “Eski” sözcüğünün türü sıfat, öbeğin görevi öznedir. “Eski atlası üst rafa taşıdık” dediğinde aynı öbek belirtme ekiyle nesne olur. Taşıyanı ise yüklemin sonundaki -k bildirir."
    }
  ],
  "lab": {
    "intro": "Kök ve ekler bölümünde <em>kitaplıklarımızda</em> ile <em>kitaplıklarımıza</em> düğmelerini sırayla seç. Son satırı kapatarak iki sözcükte hangi parçaların ortak kaldığını tahmin et. Sonra en sağdaki ekin görevini tabloda denetle.",
    "experiments": [
      {
        "title": "Sıra kuralı: “kitaplar”a -lık eklenir mi?",
        "predict": "Saydığın şey kitaplıksa çoğul ekini nereye koyarsın?",
        "do": "Kök ve ekler bölümünde “kitaplar + -lık ?” düğmesini dene. Ardından “kitaplıklarımızda” örneğinin son iki ekini sırayla geri al.",
        "observe": "İlk deneme “kitaplar” biçiminde duruyor. İkinci denemede “kitaplıklar” kalıyor.",
        "explain": "Kitapları çoğaltırsan kitaplar, kitaplıkları çoğaltırsan kitaplıklar elde edersin. Bu iki anlam için -lar ekinin hangi gövdeyi izlediğini göster."
      },
      {
        "title": "Aynı sözcük, iki tür: “güzel” ve “güzel”",
        "predict": "“Güzel” iki kez geçiyor. İkisinin de görevi aynı olabilir mi?",
        "do": "Sözcük türleri bölümünde ilk cümleyi aç. İki “güzel” için de önce sıfat seç. Diğer sözcükleri etiketleyip Denetle düğmesine bas.",
        "observe": "İkinci “güzel” için “Nasıl konuştu?” sorusunu sor. Yanıtın hangi eyleme bağlı olduğunu göster.",
        "explain": "İkinci seçimi zarf yapıp yeniden denetle. Sözcüğün yazımı aynı kaldığı hâlde nitelediği sözcük değişti."
      },
      {
        "title": "Olumsuz geniş zaman: “gelmezim” mi, “gelmem” mi?",
        "predict": "Geniş zamanda “gelmezsin” diyorsan kendin için ne dersin?",
        "do": "Çekim ve fiilimsi bölümünde gel- fiilini ve geniş zamanı seç. Olumsuzluk kutusunu işaretle.",
        "observe": "“Gelmem” ve “gelmeyiz” biçimlerini “gelmezsin” ve “gelmezler” ile karşılaştır.",
        "explain": "Birinci tekil ve çoğul kişide z görünmez. “Gelmezim” tahmininde bulunduysan kuralı hangi kişiden genellediğine bak."
      },
      {
        "title": "Hitap özne değildir",
        "predict": "“Elif, bu mektubu kime verdin?” sorusunda kişi bilgisini hangi sözcük taşıyor?",
        "do": "Cümle bölümünde sekizinci örneği seç. Önce “verdin” sözcüğünü etiketle, sonra öteki öbekleri işaretleyip yanıtları göster.",
        "observe": "“Elif” seslenmedir. “Bu mektubu” nesne, “kime” yer tamlayıcısı, “verdin” yüklemdir.",
        "explain": "Elif adını çıkarsan da -n, soruyu karşındaki kişiye yöneltir. Özne “sen”dir. “Elif bu mektubu kime verdi?” sorusuyla karşılaştır."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir sözcük, iki ayrı sayım",
      "body": "“Kitaplarımız” sözcüğündeki iki çoğulluk izini bul. Kitapların sayısını -lar, kitaplarla ilişkisi olan “biz”i -ımız gösterir. “Kitabımız” diyerek ikisini birbirinden ayırabilirsin."
    },
    {
      "title": "Eki sökünce harf de değişir",
      "body": "“Kitabım” sözcüğünden -ım ekini çıkar. Yazıda “kitab” biçimini bırakmak yerine “kitap” köküne dönersin. Bir ekin sınırını ararken ses değişimini de hesaba kat."
    },
    {
      "title": "Raf bir anda özne olabilir",
      "body": "“Kitaplıkları taşıdık.” Şimdi “Kitaplıklar devrildi” de. Biraz önce taşıdığın nesne, ikinci cümlede başına bir iş gelen öznedir. Bir sözcüğün görevi eşyanın fiziksel özelliklerinden çıkmaz."
    }
  ],
  "worked": {
    "title": "Tek sözcüklük haber",
    "prompt": "“Görüşmeyecekmişiz.” Bu haberi alan kişi programı önceden biliyor mu? Fiildeki hangi parça sana bir ipucu veriyor?",
    "steps": [
      "Önce “gör” ile “görüş”ü yan yana getir. Buradaki -üş, iki kişinin bir araya gelmesi anlamını kuruyor.",
      "Görüş-me bölümündeki olumsuzluğu ve ardından gelecek zamanı bul. İki ünlü arasındaki y ile “görüşmeyecek” biçimi oluşuyor.",
      "“Görüşmeyeceğiz” ile “görüşmeyecekmişiz” sözlerini karşılaştır. İkinci biçimde -miş, planı yeni öğrenmiş olma yorumuna kapı açıyor.",
      "Hazır örneklerden “görüşmeyecekmişiz”i seç. Son parça -iz ile kimin görüşmeyeceğini belirle."
    ],
    "result": "“Biz” bilgisini kişi ekinden okuyabilirsin. Haberin nereden geldiğini ise yalnız -miş ekine bakarak belirleyemezsin. Bir arkadaşın bildirmiş de olabilir, takvime bakınca yeni fark etmiş de olabilirsin."
  },
  "misconceptions": [
    {
      "myth": "Sözcüğe yeni bir anlam katan her ek yapım ekidir.",
      "truth": "-lar da “çokluk” anlamı katar ama çekim ekidir. Ölçüt anlam değil, yeni bir sözcük (sözlük maddesi) kurup kurmadığıdır. Çekim ekleri her uygun sözcüğe düzenli gelir (kitaplar, evler, kalemler); yapım ekleri seçicidir (kitaplık var, renklik sözlükte yok)."
    },
    {
      "myth": "Cümlenin başındaki yalın ad öznedir.",
      "truth": "Türkçede öge sırası serbesttir. “Çocuğu köpek ısırdı.” cümlesinde özne köpek, belirtili nesne çocuğu'dur; belirtme eki nesneyi işaretler. Başta duran ad bir hitap da olabilir: “Elif, bu mektubu kime verdin?” cümlesinde Elif cümle dışı unsurdur."
    },
    {
      "myth": "Bağlaç olan de, sert ünsüzden sonra te olur: “gidip te”.",
      "truth": "TDK'ye göre bağlaç da/de ayrı yazılır ve hiçbir zaman ta/te olmaz: “gidip de”. Sertleşme yalnız eklerde olur; bağlaç ayrı bir sözcüktür. Ayırt etmek için çıkarma sınaması: “Ben de geldim”den de çıkarınca “Ben geldim” kurulu kalır; “Kitabım evde kaldı”dan -de çıkarınca cümle bozulur."
    },
    {
      "myth": "Bir sözcüğün türü sözlükte yazılandır, değişmez.",
      "truth": "Tür cümledeki görevle belirlenir. “Hızlı tren”de hızlı sıfat, “hızlı gidiyor”da zarftır; “Bu kitap”ta bu sıfat, “Bunu getir”de zamirdir. Sözlük yalnızca bir sözcüğün hangi türlerde kullanıldığını listeler."
    }
  ],
  "glossary": [
    {
      "term": "Kök",
      "definition": "Bir sözcükten bütün ekler atıldığında kalan, anlamı olan ve daha küçük parçalara ayrılamayan temel parça (göz, gör-)."
    },
    {
      "term": "Yapım eki",
      "definition": "Kökten ya da gövdeden yeni bir sözcük, yani sözlükte ayrı bir madde kuran ek (göz-lük, gör-üş)."
    },
    {
      "term": "Çekim eki",
      "definition": "Yeni sözcük kurmayan, sözcüğü cümledeki görevine bağlayan ek: çokluk, iyelik, hâl, kip ve kişi ekleri."
    },
    {
      "term": "Ek-fiil",
      "definition": "Adları yüklem yapan ve fiillerle birleşik zaman kuran ekleşmiş fiil: -(y)DI, -(y)mIş, -(y)sA, -DIr (yorgundu, geliyordum)."
    },
    {
      "term": "Fiilimsi",
      "definition": "Fiilden türeyip cümlede ad, sıfat ya da zarf gibi çalışan, çekimli fiil olmayan biçim: isim-fiil, sıfat-fiil, zarf-fiil."
    },
    {
      "term": "Yüklem",
      "definition": "Cümlede yargıyı taşıyan, çekimli fiil ya da ek-fiil almış addan oluşan temel öge."
    },
    {
      "term": "Belirtili nesne",
      "definition": "Yüklemin bildirdiği işten etkilenen ve belirtme hâli eki -(y)I almış öge (kitapları dizdiler)."
    },
    {
      "term": "Cümle dışı unsur",
      "definition": "Hitap, ünlem ya da bağlaç gibi cümlede bulunup yargıya öge olarak katılmayan sözcük veya söz öbeği."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Okul dil bilgisi, Türkçeyi düzenli kurallarla anlatan bir başlangıç modelidir. Üniversitede iki yöne açılır. Türk Dili ve Edebiyatı bölümlerinde ses bilgisi, biçim bilgisi ve söz dizimi ayrı derslerdir; burada eklerin tarihine, Eski Türkçedeki biçimlerine ve ağızlardaki karşılıklarına da bakılır. Dil bilimi bölümlerinde ise aynı olgular <strong>biçimbirim</strong>, <strong>öbek</strong> ve <strong>bağımlılık</strong> kavramlarıyla, başka dillerle karşılaştırılarak çözümlenir.",
      "Bu sayfanın tartışmalı bıraktığı yerler de oraya taşınır: olumsuzluk -mA'nın sınıfı, vasıta ekinin bir hâl eki sayılıp sayılmayacağı, fiilimsi eklerinin yeri, fiilimsili cümlelerin basit mi birleşik mi olduğu. Bilgisayarla dil işlemede ise sayfanın ek dizicisine benzeyen biçim çözümleyiciler, Türkçe sözcükleri kök ve eklerine ayırarak arama, yazım denetimi ve makine çevirisinde kullanılır."
    ],
    "topics": [
      "Türk Dili I–II",
      "Türkiye Türkçesi Ses Bilgisi ve Biçim Bilgisi",
      "Türkiye Türkçesi Söz Dizimi",
      "Biçimbilim",
      "Söz dizimi (dil bilimi)",
      "Eski Türkçe",
      "Bilgisayarlı dil bilimi"
    ]
  },
  "quiz": [
    {
      "question": "“İşletme” sözcüğündeki -me ile “işlenmedi” sözcüğündeki -me aynı türden ek midir?",
      "options": [
        "Evet, ikisi de olumsuzluk ekidir.",
        "Hayır: “işletme”deki -me yeni bir ad kuran yapım eki, “işlenmedi”deki -me fiili olumsuz yapan çekim ekidir.",
        "Hayır: “işletme”deki -me çekim eki, “işlenmedi”deki -me yapım ekidir.",
        "Evet, ikisi de isim-fiil ekidir."
      ],
      "answer": 1,
      "explanation": "Ekin sesine değil işine bak. “İşletme” sözlükte ayrı bir maddedir (bir kuruluş): -me yeni sözcük kurmuştur, yapım ekidir. “İşlenmedi”de -me olumsuzluk ekidir ve okul dil bilgisi onu çekim eki sayar. Sayfanın dizicisi “işletmecilerin” örneğinde dört yapım eki sayar, alıştırma üreteci de seviye 1'in ilk sorusunda “işlenmedi”deki -me için “Çekim eki” yanıtını bekler."
    },
    {
      "question": "“Pencereden soğuk bir rüzgâr esiyordu.” cümlesinde “soğuk bir rüzgâr” hangi ögedir?",
      "options": [
        "Belirtisiz nesne",
        "Özne",
        "Zarf tamlayıcısı",
        "Yer tamlayıcısı"
      ],
      "answer": 1,
      "explanation": "“Ne esiyordu?” sorusu ögeyi bulur ama türünü söylemez. Esmek nesne alan bir fiil değildir: “neyi esiyordu?” sorulamaz. Öyleyse yalın hâldeki “soğuk bir rüzgâr” işi yapan, yani öznedir. “Pencereden” ise ayrılma ekli yer tamlayıcısıdır."
    },
    {
      "question": "“Okumak” fiilinin olumsuz geniş zaman 1. çoğul kişi biçimi hangisidir?",
      "options": [
        "okumazız",
        "okumayız",
        "okumazlarız",
        "okumıyız"
      ],
      "answer": 1,
      "explanation": "Olumsuz geniş zaman eki -mAz'ın z'si 1. tekil ve 1. çoğul kişide düşer, ünlüler arasına kaynaştırma ünsüzü y girer: oku-ma-y-ız. Tablonun geri kalanı z'yi korur: okumazsın, okumaz, okumazsınız. 03 sekmesinde oku- fiilini geniş zamanda olumsuz çekerek doğrulayabilirsin."
    }
  ],
  "next": [
    {
      "href": "turkcenin-ses-yapisi.html",
      "title": "Türkçenin Ses Yapısı: Ünlü Uyumu, Ünsüz Değişimi ve Hece",
      "why": "Bu sayfada çalışan ünlü uyumu, ünsüz benzeşmesi, yumuşama ve ünlü düşmesinin nereden geldiğini ve hecenin nasıl bölündüğünü ayrıntısıyla gösterir."
    },
    {
      "href": "sozdizimi-ve-dilbilgisi.html",
      "title": "Söz Dizimi ve Dil Bilgisi: Biçimbirim, Öbek, Ağaç ve Sözcük Dizimi",
      "why": "Önşart dizisinde bir sonraki adım: kök ve eki biçimbirim, cümle ögelerini öbek ve ağaç olarak dil biliminin araçlarıyla yeniden ele alır ve dilleri sözcük dizimine göre karşılaştırır."
    },
    {
      "href": "anlambilim-ve-edimbilim.html",
      "title": "Anlambilim ve Edimbilim: Anlam İlişkileri, Frege, Kapsam, Grice, Söz Edimleri",
      "why": "Biçimden anlama geçer: sözcükler arası anlam ilişkileri, kapsam belirsizliği ve bir sözün söylendiği bağlamda ne iş gördüğü."
    },
    {
      "href": "etimoloji-ve-dil-aileleri.html",
      "title": "Etimoloji ve Dil Aileleri: Ses Denklikleri, Soy Ağaçları, Alıntılar",
      "why": "Sözcüklerin ve eklerin tarihine bakar: düzenli ses denkliklerinin dilleri nasıl akraba gösterdiğini ve alıntı sözcüklerin dile nasıl yerleştiğini anlatır."
    }
  ],
  "sources": [
    {
      "title": "TDK Yazım Kuralları: Bağlaç Olan da, de'nin Yazılışı",
      "url": "https://www.tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-da-denin-yazilisi/",
      "note": "Bağlaç da/de'nin ayrı yazılışı, ünlü uyumu ve hiçbir zaman ta/te olmaması; sayfa öteki yazım kurallarını da TDK'den alır."
    },
    {
      "title": "Turkish grammar (Wikipedia)",
      "url": "https://en.wikipedia.org/wiki/Turkish_grammar",
      "note": "Ek sırası, vasıta ekinin tartışmalı yeri, olumsuz geniş zamanda 1. kişide z düşmesi, kişi eki takımları."
    },
    {
      "title": "Dîvânu Lugâti't-Türk (Vikipedi)",
      "url": "https://tr.wikipedia.org/wiki/Dîvânu_Lugâti't-Türk",
      "note": "Yazılış yılları ve amacı, tek yazma nüsha, Ali Emîrî'nin bulması ve ilk baskı."
    },
    {
      "title": "Türk Dil Kurumu (Vikipedi)",
      "url": "https://tr.wikipedia.org/wiki/Türk_Dil_Kurumu",
      "note": "1932'de Türk Dili Tetkik Cemiyeti olarak kuruluş, Birinci Türk Dil Kurultayı ve 1936'daki ad değişikliği."
    },
    {
      "title": "Geometri (kitap) (Vikipedi)",
      "url": "https://tr.wikipedia.org/wiki/Geometri_(kitap)",
      "note": "1937 baskısı, Agop Dilaçar'ın 1971 önsözü ve Atatürk'e atfedilen geometri terimleri."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Bulunma eki": {
      "at": 745,
      "question": "İki kitaplık da bizim. Atlasın durduğu yeri hangi ek bildiriyor?",
      "description": "Üst raftaki atlasın çevresinde halkalar var. -ımız parçasından sonra -da beliriyor."
    },
    "Yönelme eki": {
      "at": 793,
      "question": "Atlas henüz yoldayken hedefini söylemek için -ımız parçasından sonra hangi sesi ekledin?",
      "description": "Atlas kesik çizgi boyunca sol rafa yaklaşıyor. Sözcüğün sonunda a var."
    }
  }
};
