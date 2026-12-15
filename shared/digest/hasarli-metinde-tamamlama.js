window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hasarli-metinde-tamamlama"] = {
  "slug": "hasarli-metinde-tamamlama",
  "predict": "Seçtiğin kayda göre “arpa” okumasını ne kadar güvenle savunabilirsin?",
  "transfer": {
    "prompt": "Yırtılmış bir bilette “Anka…” okunuyor. Düzenleyen şirketin Ankara’ya sefer yaptığını biliyorsun. Kent adını yayımlarken nerede durur, nerede bir öneride bulunursun?",
    "answer": "Görülen dört harfi olduğu gibi aktarır, kalan bölümü açıkça işaretlerim. Örneğin “Anka[ra?]” yazıp köşeli ayraçtaki bölümün belirsiz bir tamamlama önerisi olduğunu belirtirim. Sefer listesi bu okuma ihtimalini güçlendirir, kayıp harfleri görünür kılmaz."
  },
  "title": "Hasarlı Metinde Editörün Tamamlaması",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "“İki çuval”dan sonra kâğıt yırtılmış. Bir ambar pusulası ile bir makbuzu karşılaştır, baskıda hangi harfleri ayraç içine alacağına karar ver.",
  "hook": "Pusuladaki delik bir sözcüğü yutmuş. Çuvallarda ne olduğunu başka bir kaynaktan öğrensen o sözcüğü hiç işaret koymadan basar mıydın?",
  "bigIdea": "Makbuz yükün ne olduğunu söyleyebilir. Hasarlı pusulada hangi harflerin yazılı olduğu ayrı bir sorudur. Gördüğün harfleri olduğu gibi aktar, boşluğu doldururken ekini ve gerekçeni göster.",
  "story": [
    "Bir serginin kataloğuna eski bir ambar pusulası girecek. Fotoğrafın altına tek satır yazman isteniyor. Solda “İki çuval”, sağda “ambara girdi.” okunuyor. Arada masanın koyu rengi görünüyor. Fotoğrafı büyütüyorsun. Büyüyen şey kâğıttaki delik.",
    "İlk taslağına “arpa” yazdın. Yanındaki arkadaşın cümleyi “un” diye okuyor. İki sözcük de kulağa doğal geliyor. Tam o sırada dosyadan 42 numaralı bir makbuz çıkıyor. Pusulada da aynı numara var. Makbuz bu teslimatın iki çuval arpa olduğunu bildiriyor.",
    "Fotoğrafı yeniden aç. Az önce göremediğin bir harfi şimdi seçebiliyor musun? Yeni belge yük hakkındaki bilgini değiştirdi. Kataloğa yazacağın satırda bu bilgiyi nereden aldığını okurun da fark edebilmesi gerekiyor."
  ],
  "core": [
    {
      "heading": "Kâğıtta ne kaldı?",
      "body": "Metinde kaybolmuş bölüme lakuna denir. Başlangıcını ve sonunu belirlemek için okunabilen son ve ilk sözcükleri yaz. Burada eksik kısmı iki yandan sınırlayabiliyoruz. Yırtığın içinde kaç harf olduğunu henüz bilmiyoruz."
    },
    {
      "heading": "Boşluğu doldurmanın iki gerekçesi",
      "body": "“Arpa” cümlenin yapısına uyuyor. Aynı teslimata ait makbuz da arpa verildiğini söylüyor. İlk gerekçe “un” için de geçerli. İkinci gerekçe iki öneri arasında seçim yapmana yardım ediyor. Bu iki dayanağı ayrı ayrı yaz."
    },
    {
      "heading": "Bir satır, bir açıklama",
      "body": "Bu derste “[yırtık]” hasarı, “[arpa?]” ise belirsiz bir tamamlama önerisini gösteriyor. Köşeli ayraç içindeki her ek, editörün sorumluluğunda. Yeni bir yayını okurken önce işaret anahtarına bak. Başka bir editör aynı işaretlere farklı görevler vermiş olabilir."
    }
  ],
  "lab": {
    "intro": "Aynı pusulanın iki aktarımını sırayla incele. Bir başkasının senin önerini çıkarıp geriye kalan metni okuyabilmesini sağla.",
    "experiments": [
      {
        "title": "Korunan iz · ilk okuma",
        "predict": "Yırtığın üstünü hiç doldurmadan kaç çuvalın nereye girdiğini yazabilir misin?",
        "do": "“Korunan iz”i aç. Köşeli ayraçtaki hasar açıklamasını parmağınla kapatıp iki yanı oku.",
        "observe": "Solda sayı ve çuval, sağda ambar ve giriş eylemi kalıyor.",
        "explain": "Malın adını kaybetmiş olsak da miktarla gideceği yer arasındaki ilişkiyi aktarabiliyoruz."
      },
      {
        "title": "Editörün önerisi · karşılaştırma",
        "predict": "“Arpa”yı çıkarınca cümlenin başka hangi bölümü değişecek?",
        "do": "“Editörün önerisi”ni seç. Sonra iki aktarımı yan yana getir. Yalnız farklı görünen parçaları kopyala.",
        "observe": "“[yırtık]” yerine “[arpa?]” geliyor. İki uçtaki sözcükler korunuyor.",
        "explain": "Öneriyi ayraçla sınırladığında okur, tahminine katılmasa da geri kalan metni kullanabilir."
      },
      {
        "title": "İşaret anahtarı · sınır",
        "predict": "Makbuzun numarası 43 olsaydı hangi gerekçen zayıflardı?",
        "do": "Animasyonda “Teslim makbuzu”nu aç. İki kâğıttaki 42 sayısını bul. Yalnız makbuzdaki sayıyı değiştirdiğini düşün.",
        "observe": "Çuval sayısı yine uyuşur. Aynı teslimat için düzenlendiklerini gösteren ortak numara kaybolur.",
        "explain": "Aynı gün iki sevkiyat yapılmış olabilir. Öneriyi koruyacaksan bu yeni belirsizliği de açıklamalısın."
      }
    ]
  },
  "wow": [
    {
      "title": "Delik büyüdü",
      "body": "Fotoğrafı büyütmek, kalan kâğıttaki silik bir çizgiyi okumayı kolaylaştırabilir. Kâğıdın koptuğu yerde ise büyütebileceğin bir mürekkep izi kalmamıştır."
    },
    {
      "title": "Kısa sözcük sığar mı?",
      "body": "Bir sözcüğün basılı biçimini kesip yırtığa koymayı dene. El yazısında harf genişliği, aralıklar ve kısaltmalar değiştiği için bu deneme tek başına karar verdirmez."
    },
    {
      "title": "İki çuval ne kadar?",
      "body": "Ürünün adını bulsan bile toplam ağırlığı elde etmiş olmazsın. Bir çuvalın kaç kilo aldığına ve ne kadar doldurulduğuna ilişkin bilgi ararsın."
    }
  ],
  "worked": {
    "title": "Kumaşın ilk harfi",
    "prompt": "Bir defterde “Üç top b[yırtık] satın alındı.” yazıyor. İlişkili faturada “üç top bez” geçiyor. “Bez” okumasının hangi parçasını ayraç içine alırsın?",
    "steps": [
      "Sağlam kalan “b”yi işaretle. Bu harfi faturaya bakmadan da okuyabiliyorsun.",
      "Faturanın aynı alışverişe ait olduğunu denetle. Fatura “bez” önerisini destekliyor.",
      "Yalnız görmediğin iki harfi ekle. Sözcüğü bütünüyle ayraç içine alırsan görünen “b”yi de tahmin etmiş gibi olursun."
    ],
    "result": "“Üç top b[ez?] satın alındı.” diye aktarır, açıklamada faturaya dayandığımı söylerim."
  },
  "misconceptions": [
    {
      "myth": "Kulağa en doğal gelen sözcüğü olduğu gibi basabilirim.",
      "truth": "“Un” da “arpa” da bu cümleyi tamamlıyor. Tercihini gerekçelendirirken öteki olasılığın neden daha zayıf kaldığını göster."
    },
    {
      "myth": "Makbuzu bulunca yırtığı işaretlememe gerek kalmaz.",
      "truth": "Makbuz yükü adlandırıyor. Pusulada aynı ürünün kısaltılmış ya da daha uzun bir ifadeyle yazılmış olması da mümkün."
    }
  ],
  "glossary": [
    {
      "term": "Lakuna",
      "definition": "Hasar ya da kayıp nedeniyle metinde oluşan boşluk."
    },
    {
      "term": "Tamamlama",
      "definition": "Kaynakta okunamayan bölüme editörün gerekçeyle önerdiği metin."
    },
    {
      "term": "İşaret anahtarı",
      "definition": "Bir yayının kullandığı özel ayraç ve simgelerin açıklaması."
    },
    {
      "term": "Tanık",
      "definition": "Bir metnin belirli bir yerdeki okumasını koruyan yazılı kaynak."
    },
    {
      "term": "Editör",
      "definition": "Yayıma hazırladığı metin için seçimini ve bu seçimin dayanağını açıklayan kişi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Lakuna",
      "Tamamlama",
      "İşaret anahtarı"
    ],
    "body": [
      "Bir dijital yayında aynı pusulanın iki görünümünü tasarla. İlkinde kaybı, ikincisinde tamamlama önerini göster. Her görünümden görüntüdeki aynı noktaya dönülebilsin. Sonra “arpa” sözcüğünü arayan bir araştırmacı için iki sonuç kümesi oluştur. Hangi sonuçlarda sözcük gerçekten belgede okunuyor, hangilerinde yalnız editörün ekinde bulunuyor?"
    ]
  },
  "quiz": [
    {
      "question": "Pusulanın üzerinde tek başına hangi bilgi okunuyor?",
      "options": [
        "Arpanın ağırlığı",
        "Çuval sayısı",
        "Yükü taşıyanın adı"
      ],
      "answer": 1,
      "explanation": "“İki çuval” sözü yırtığın solunda bütünüyle korunmuş."
    },
    {
      "question": "Bu derste “[arpa?]” nasıl okunmalı?",
      "options": [
        "Arpa sözcüğünü editör öneriyor.",
        "Belgede dört silik harf var.",
        "Belgeyi yazan kişi soru soruyor."
      ],
      "answer": 0,
      "explanation": "Hem ayraçları hem soru işaretini aktarımı hazırlayan kişi koyuyor."
    },
    {
      "question": "Makbuz ile pusula aynı teslimata aitse hangi çıkarım güçlenir?",
      "options": [
        "Yırtık dört harf genişliğindedir.",
        "Yazıcı hiç kısaltma kullanmamıştır.",
        "Çuvallarda arpa taşınmıştır."
      ],
      "answer": 2,
      "explanation": "Makbuz ürünün adını içerir. Pusulanın yazımı konusunda bu kadar kesin konuşamayız."
    }
  ],
  "next": [
    {
      "href": "siir-cozumleme.html",
      "title": "Şiir Çözümleme",
      "why": "Metindeki bir tercihin sözcük ve dize sınırına etkisini incele."
    },
    {
      "href": "akademik-yazma-ve-kaynak-kullanimi.html",
      "title": "Akademik Yazma",
      "why": "Bir editör kararını hangi kaynağa dayandırdığını belirt."
    }
  ],
  "sources": [
    {
      "title": "TEI P5 · Okunamayan boşluğun gösterimi",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-gap.html",
      "note": "Kâğıtta eksik kalan bölümü bir metin aktarımında nasıl işaretleyebileceğini incele."
    },
    {
      "title": "TEI P5 · Editörün eklediği metin",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/ref-supplied.html",
      "note": "Boşluk ile editörün oraya önerdiği sözcüğün ayrı ayrı nasıl kaydedildiğine bak."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Editörün önerisi": {
      "at": 635,
      "question": "“Arpa” ile “un” arasında seçim yaptıracak hangi harf eksik?",
      "description": "Üstte iki sağlam uç arasında bir boşluk var. Alttaki editör notunda iki ayrı ürün adı deneniyor."
    },
    "Teslim makbuzu": {
      "at": 696,
      "question": "42 sayısı hangi iki kâğıtta var ve “arpa” hangisinde açıkça yazılı?",
      "description": "Pusula ve makbuz 42 numarasını taşıyor. İki çuvalın içinde ne olduğu alttaki makbuzda okunuyor."
    }
  }
};
