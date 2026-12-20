window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hasarli-metinde-tamamlama"] = {
  "slug": "hasarli-metinde-tamamlama",
  "predict": "“Arpa” sözcüğünü seçtiğin kartta nerede göreceksin? Bu sözcük pusulanın üzerinde de okunabiliyor mu?",
  "transfer": {
    "prompt": "Bir mektupta “Sevgili” sözcüğünün ardından kâğıt kopmuş. Zarf Selma adına. Eksik yerine doğrudan Selma yazabilir misin?",
    "answer": "Zarf muhatap için bir ipucu verir. Mektubun bir lakapla ya da “kardeşim” gibi bir hitapla başlaması da mümkün. Önerimi işaretler, gerekçesini zarfla ilişkilendiririm."
  },
  "title": "Hasarlı Metinde Editörün Tamamlaması",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yırtık bir bilette kalan harfleri başka bir kayıtla karşılaştırıp editörün ekini sınırlıyor.",
  "hook": "Bir makbuz kâğıttaki deliği doldurabilir mi? Bir ambar pusulasının ortası kopmuş. İki çuvalın içindekini merak ediyorsun. Aynı numarayı taşıyan bir makbuz bulunca neyi öğrenirsin, hangi harfler hâlâ eksik kalır?",
  "bigIdea": "Başka bir kayıt aynı teslimatın içeriğini bildirebilir. Buna dayanarak hasarlı bir metni tamamlarsan okura eklediğin kısmı ve bu ekin dayanağını açıkla. Bir teslimatın içeriğini bilmek, kayıp satırı harfi harfine okumaya yetmez.",
  "story": [
    "Bir serginin kataloğuna eski bir ambar pusulası girecek. Fotoğrafın altına tek satır yazman isteniyor. Solda “İki çuval”, sağda “ambara girdi.” okunuyor. Arada masanın koyu rengi görünüyor. Fotoğrafı büyütüyorsun. Büyüyen şey kâğıttaki delik.",
    "İlk taslağına “arpa” yazdın. Yanındaki arkadaşın cümleyi “un” diye okuyor. İki sözcük de kulağa doğal geliyor. Tam o sırada dosyadan 42 numaralı bir makbuz çıkıyor. Pusulada da aynı numara var. Makbuz bu teslimatın iki çuval arpa olduğunu bildiriyor.",
    "Fotoğrafı yeniden aç. Az önce göremediğin bir harfi şimdi seçebiliyor musun? Yeni belge yük hakkındaki bilgini değiştirdi. Kataloğa yazacağın satırda bu bilgiyi nereden aldığını okurun da fark edebilmesi gerekiyor."
  ],
  "core": [
    {
      "heading": "İki ayrı güven düzeyi",
      "body": "İki çuval arpanın ambara girdiğine iyice inanmış olabilirsin. Yazarın tam o noktaya “arpa” mı, “yeni arpa” mı yazdığına ise o kadar güvenmeyebilirsin. İçerikle ilgili güvenini boşlukta kaç sözcük bulunduğuna taşımamaya dikkat et."
    },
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
    "intro": "Pusulanın iki aktarımını karşılaştır. Bir okur önerini çıkardığında hâlâ hangi bilgileri okuyabiliyor?",
    "experiments": [
      {
        "title": "Yırtığın iki ucu",
        "predict": "Mal adını tamamlamadan miktarı ve varılan yeri bulabilir misin?",
        "do": "“Korunan iz”i aç. Köşeli ayraçtaki hasar açıklamasını parmağınla kapatıp iki yanı oku.",
        "observe": "Solda sayı ve çuval, sağda ambar ve giriş eylemi kalıyor.",
        "explain": "Malın adını kaybetmiş olsak da miktarla gideceği yer arasındaki ilişkiyi aktarabiliyoruz.",
        "id": "deney-korunan-iz-ilk-okuma"
      },
      {
        "title": "Ayraç içine geç",
        "predict": "Arpa önerisini kaldırırsan hangi sözcükler yerinde kalır?",
        "do": "“Editörün önerisi”ni seç. Sonra iki aktarımı yan yana getir. Yalnız farklı görünen parçaları kopyala.",
        "observe": "“[yırtık]” yerine “[arpa?]” geliyor. İki uçtaki sözcükler korunuyor.",
        "explain": "Öneriyi ayraçla sınırladığında okur, tahminine katılmasa da geri kalan metni kullanabilir.",
        "id": "deney-editorun-onerisi-karsilastirma"
      },
      {
        "title": "Ortak numarayı sil",
        "predict": "Makbuzun numarası 43 olsaydı iki kayıt arasındaki hangi bağ zayıflardı?",
        "do": "Animasyonda “Teslim makbuzu”nu aç. İki kâğıttaki 42 sayısını bul. Yalnız makbuzdaki sayıyı değiştirdiğini düşün.",
        "observe": "Çuval sayısı yine uyuşur. Aynı teslimat için düzenlendiklerini gösteren ortak numara kaybolur.",
        "explain": "Aynı gün iki sevkiyat yapılmış olabilir. Öneriyi koruyacaksan bu yeni belirsizliği de açıklamalısın.",
        "id": "deney-isaret-anahtari-sinir"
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
    "title": "Yarım kalan varış yeri",
    "prompt": "Kopuk bir bilette “Anka” okunuyor. Aynı numaralı yolcu çizelgesinde “Ankara” yazıyor. Biletteki adı nasıl basarsın?",
    "steps": [
      "Bilette dört harf seçiliyor. Onları değiştirmeden kaydet.",
      "Çizelgeden aldığın son iki harfi bu derste kullanılan ayraçlarla ekle."
    ],
    "result": "Anka[ra?] biçiminde yayımlar, son iki harfi çizelgeye dayanarak önerdiğini açıklarsın."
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
  },
  "reading": {
    "question": "Bir makbuz kâğıttaki deliği doldurabilir mi?",
    "intro": "Bir ambar pusulasının ortası kopmuş. İki çuvalın içindekini merak ediyorsun. Aynı numarayı taşıyan bir makbuz bulunca neyi öğrenirsin, hangi harfler hâlâ eksik kalır?",
    "lens": "Boşluğun iki yanındaki sözcükleri gözden kaçırma. Alt kartta bir ürün adı belirdiğinde bu adı hangi kâğıtta gördüğünü hatırla.",
    "takeaway": "Bir kayıp sözcük için güçlü bir gerekçe bulsan da onu senin tamamladığını göster. Böylece okur belgede görünen kısmı yeniden kurabilir.",
    "practice": "Pusulayı önerinle birlikte yayımla"
  }
};
