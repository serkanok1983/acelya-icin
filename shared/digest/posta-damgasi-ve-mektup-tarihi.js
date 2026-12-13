window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["posta-damgasi-ve-mektup-tarihi"] = {
  "slug": "posta-damgasi-ve-mektup-tarihi",
  "title": "Posta Damgası ve Mektubun Zamanı",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir mektuba tarih verirken elindeki günün hangi eyleme ait olduğunu düşün. Bir zarfın üstündeki tarih ile mektubun içindeki tarih uyuşmadığında gönderim öyküsünü nasıl kurarsın?",
  "hook": "Mektubun başında 4 Mayıs yazıyor. Zarfın üzerinde ise iki ayrı damga var. Postada geçen süreyi hesaplarken hangi tarihi başlangıç almalısın?",
  "predict": "Çıkış ve varış damgalarına göre mektup kaç gün yolda kalmış olur?",
  "transfer": {
    "prompt": "“Yarın yola çıkıyorum” yazan 4 Mayıs tarihli mektubun çıkış damgası 6 Mayıs. Yazarın yolculuğunu iki gün ertelediğini söyleyebilir misin?",
    "answer": "“Yarın” sözü yazıldığı güne göre 5 Mayıs’a işaret eder ve bir niyeti bildirir. Mektubu bir başkası daha sonra postaya vermiş olabilir. Yolculuğun ne zaman başladığını saptamak için örneğin yazarın yolda tuttuğu günlüğe bakabilirsin."
  },
  "bigIdea": "Mektubun içindeki tarih, yazarın verdiği bilgidir. Zarfın üzerindeki iki damga ise posta işlemlerine aittir. 4 Mayıs ile 6 Mayıs arasında geçen iki günü yol süresine eklememelisin. Varış damgası şubeye ulaşmayı belgeler. Alıcının mektubu ne zaman açtığı bilinmiyor.",
  "story": [
    "Bir mektuba tarih verirken elindeki günün hangi eyleme ait olduğunu düşün. Yazar yazmayı bitirmiş olabilir, posta şubesi zarfı daha sonra işleme alabilir ve alıcı açılışı hiç kaydetmeyebilir. Bu anları tek tarihe indirirsen belgenin dolaşımına ait ayrıntıları kaybedersin.",
    "““4 Mayıs, akşam. Yarın dükkâna uğrayacağım.”” “Çıkış şubesi 6 Mayıs / Varış şubesi 8 Mayıs” Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez. Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır."
  ],
  "core": [
    {
      "heading": "İç tarih",
      "body": "Belgeyi yazanın metin içinde verdiği zaman bilgisi. Yazar satırı 4 Mayıs akşamı diye tarihlemiştir. Yarın sözü bu iç tarihe göre yorumlanır. İç tarih yazanın verdiği zamandır. Sözü edilen gelecekteki ziyaretin gerçekleştiği ayrıca belgelenmelidir."
    },
    {
      "heading": "Çıkış damgası",
      "body": "Postanın gönderim yönündeki işlemini yer ve zamanla işaretleyen damga. Posta işlemleri arasındaki fark iki gündür. Yazı tarihinden çıkış damgasına da iki gün vardır. Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez."
    },
    {
      "heading": "Varış kaydı",
      "body": "Postanın bir varış noktasında işlem gördüğünü bildiren kayıt. İç tarihten varışa dört gün vardır; bu iki süre farklı olayları karşılaştırır. Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Mektubun içi · ilk okuma",
        "predict": "Bir zarfın üstündeki tarih ile mektubun içindeki tarih uyuşmadığında gönderim öyküsünü nasıl kurarsın?",
        "do": "“Mektubun içi” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "Yazar satırı 4 Mayıs akşamı diye tarihlemiştir. Yarın sözü bu iç tarihe göre yorumlanır.",
        "explain": "İç tarih yazanın verdiği zamandır. Sözü edilen gelecekteki ziyaretin gerçekleştiği ayrıca belgelenmelidir."
      },
      {
        "title": "Zarf ve damga · karşılaştırma",
        "predict": "“Zarf ve damga” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? Yazar satırı 4 Mayıs akşamı diye tarihlemiştir. Yarın sözü bu iç tarihe göre yorumlanır.",
        "do": "“Zarf ve damga” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Posta işlemleri arasındaki fark iki gündür. Yazı tarihinden çıkış damgasına da iki gün vardır.",
        "explain": "Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez."
      },
      {
        "title": "Varış kaydı · sınır",
        "predict": "“Yarın” sözü çıkış damgasındaki tarihe göre mi, yazıldığı tarihe göre mi okunur?",
        "do": "Mektuptaki zaman sözünü kendi tarihine bağla. Ardından varış damgasıyla arasındaki günleri işaretle.",
        "observe": "4 Mayıs akşamındaki “yarın”, 5 Mayıs’a işaret eder. 8 Mayıs varış damgası niyet edilen ziyaretin gerçekleştiğini göstermez.",
        "explain": "Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır."
      }
    ]
  },
  "wow": [
    {
      "title": "Mektubun içi",
      "body": "Yazar satırı 4 Mayıs akşamı diye tarihlemiştir. Yarın sözü bu iç tarihe göre yorumlanır. İç tarih yazanın verdiği zamandır. Sözü edilen gelecekteki ziyaretin gerçekleştiği ayrıca belgelenmelidir."
    },
    {
      "title": "Zarf ve damga",
      "body": "Posta işlemleri arasındaki fark iki gündür. Yazı tarihinden çıkış damgasına da iki gün vardır. Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte i̇ç tarih",
    "prompt": "İç tarih 11 Haziran, çıkış damgası 12 Haziran, varış damgası 15 Haziran. Hangi süreyi üç gün olarak verebilirsin?",
    "steps": [
      "On ikisi ile on beşi arasındaki fark üç takvim günüdür.",
      "İç tarihten varışa dört gün vardır; bu iki süre farklı olayları karşılaştırır."
    ],
    "result": "Üç günü çıkış ve varış posta işlemleri arasındaki fark olarak tanımla."
  },
  "misconceptions": [
    {
      "myth": "Varış damgasını okurun mektubu açtığı saat saymak.",
      "truth": "İç tarih yazanın verdiği zamandır. Sözü edilen gelecekteki ziyaretin gerçekleştiği ayrıca belgelenmelidir. Üç günü çıkış ve varış posta işlemleri arasındaki fark olarak tanımla."
    },
    {
      "myth": "Mektuptaki gelecek tasarısını gerçekleşmiş ziyaret gibi aktarmak.",
      "truth": "Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez. Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır."
    }
  ],
  "glossary": [
    {
      "term": "İç tarih",
      "definition": "Belgeyi yazanın metin içinde verdiği zaman bilgisi."
    },
    {
      "term": "Çıkış damgası",
      "definition": "Postanın gönderim yönündeki işlemini yer ve zamanla işaretleyen damga."
    },
    {
      "term": "Varış kaydı",
      "definition": "Postanın bir varış noktasında işlem gördüğünü bildiren kayıt."
    },
    {
      "term": "Kaynak bağlamı",
      "definition": "Bir kaydın üretildiği zaman, yer, amaç ve kullanım ilişkileri."
    },
    {
      "term": "Doğrulama",
      "definition": "Bir iddiayı ondan bağımsız olabilecek başka bir kayıt üzerinden sınama."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "İç tarih",
      "Çıkış damgası",
      "Varış kaydı"
    ],
    "body": [
      "“Posta Damgası ve Mektubun Zamanı” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: İç tarih 11 Haziran, çıkış damgası 12 Haziran, varış damgası 15 Haziran. Hangi süreyi üç gün olarak verebilirsin? İç tarihten varışa dört gün vardır; bu iki süre farklı olayları karşılaştırır. Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır."
    ]
  },
  "quiz": [
    {
      "question": "“Mektubun içi” ile “Zarf ve damga” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Varış damgasını okurun mektubu açtığı saat saymak",
        "Posta işlemleri arasındaki fark iki gündür. Yazı tarihinden çıkış damgasına da iki gün vardır.",
        "Mektuptaki gelecek tasarısını gerçekleşmiş ziyaret gibi aktarmak"
      ],
      "answer": 1,
      "explanation": "Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez."
    },
    {
      "question": "Belgeyi yazanın metin içinde verdiği zaman bilgisi Bu tanım hangi terime ait?",
      "options": [
        "Çıkış damgası",
        "Varış kaydı",
        "İç tarih"
      ],
      "answer": 2,
      "explanation": "İç tarih bu örnekte şöyle izlenebilir: Yazar satırı 4 Mayıs akşamı diye tarihlemiştir. Yarın sözü bu iç tarihe göre yorumlanır."
    },
    {
      "question": "İç tarih 11 Haziran, çıkış damgası 12 Haziran, varış damgası 15 Haziran. Hangi süreyi üç gün olarak verebilirsin?",
      "options": [
        "Üç günü çıkış ve varış posta işlemleri arasındaki fark olarak tanımla.",
        "Mektuptaki gelecek tasarısını gerçekleşmiş ziyaret gibi aktarmak.",
        "Varış damgasını okurun mektubu açtığı saat saymak."
      ],
      "answer": 0,
      "explanation": "On ikisi ile on beşi arasındaki fark üç takvim günüdür. İç tarihten varışa dört gün vardır; bu iki süre farklı olayları karşılaştırır."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Bir tarihsel kaydın ölçüm ve yer seçimiyle ilişkisini araştır."
    },
    {
      "href": "arkeoloji-ve-tarihleme.html",
      "title": "Arkeoloji ve Tarihleme",
      "why": "Belgenin tarihlendirilmesini maddi buluntunun bağlamıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "USPS · Posta damgasını okumak",
      "url": "https://about.usps.com/newsroom/statements/010226-postmarking-myths-and-facts.htm",
      "note": "Posta idaresinin damga tarihini teslim ve işlem tarihlerinden nasıl ayırdığını incele."
    },
    {
      "title": "National Archives · Yazılı belgeyi çözümlemek",
      "url": "https://www.archives.gov/education/lessons/worksheets/analyze-a-written-document-intermediate",
      "note": "Yazar, tarih ve amaç üzerine soruları belgenin içinden gösterebildiğin izlerle yanıtla."
    }
  ],
  "revision": "Aralık 2026"
};
