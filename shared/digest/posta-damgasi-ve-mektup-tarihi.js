window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["posta-damgasi-ve-mektup-tarihi"] = {
  "slug": "posta-damgasi-ve-mektup-tarihi",
  "title": "Posta Damgası ve Mektubun Zamanı",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Çıkış gününü ve postada geçen süreyi ayarlayıp varış tarihini davetle karşılaştırıyor.",
  "hook": "Mektubun “yarın”ı okurun eline ne zaman geçer? “Yarın seni görmeye geleceğim.” Zarfı açtığın gün yola çıksan belki çok geç kalırsın. Bu sözü kâğıdın üzerindeki hangi tarihle birlikte okumalısın?",
  "predict": "Gösterilen varış tarihiyle çıkış arasında kaç gün var? Yazı tarihinden başlasaydın kaç gün fazla sayardın?",
  "transfer": {
    "prompt": "Bir e-postanın taslağı cuma yazılmış, pazartesi yollanmış. “Yarın teslim ederim” sözü için neyi doğrulamalısın?",
    "answer": "Cümlenin ne zaman yazıldığını ve gönderilmeden önce güncellenip güncellenmediğini araştırırım. Gönderim saati tek başına “yarın”ın hangi gün olduğunu çözemeyebilir."
  },
  "bigIdea": "Bir mektubun yazılışı ile postaya verilişi arasında günler geçebilir. Metindeki “yarın”ı yazarın gününden, postadaki süreyi ise zarftaki çıkış ve varış kayıtlarından hareketle yorumlarız.",
  "story": [
    "Bir mektuba tarih verirken elindeki günün hangi eyleme ait olduğunu düşün. Yazar yazmayı bitirmiş olabilir, posta şubesi zarfı daha sonra işleme alabilir ve alıcı açılışı hiç kaydetmeyebilir. Bu anları tek tarihe indirirsen belgenin dolaşımına ait ayrıntıları kaybedersin.",
    "““4 Mayıs, akşam. Yarın dükkâna uğrayacağım.”” “Çıkış şubesi 6 Mayıs / Varış şubesi 8 Mayıs” Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez. Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır."
  ],
  "core": [
    {
      "heading": "Bir tarihin başına fiil koy",
      "body": "Notlarına yalnızca “4 Mayıs, 6 Mayıs, 8 Mayıs” yazdığında birkaç gün sonra neyi ölçtüğünü unutabilirsin. “Yazar tarih attı”, “postane çıkışı damgaladı”, “varış postanesi kaydetti” diye yaz. Böylece son damganın mektubun okunduğu günü göstermediğini de fark edersin."
    },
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
    "intro": "Mektubun içindeki sözü okuyup bir tarih yaz. Zarfı açtığında bu tarihle karşılaştırabileceğin iki yeni tarih göreceksin.",
    "experiments": [
      {
        "title": "Yazarın takvimi",
        "predict": "“Yarın” sözü mektubu yazanın hangi gününü anlatıyor?",
        "do": "Mektubun içindeki tarihi bulup bir gün ileri git.",
        "observe": "Yazar satırı 4 Mayıs akşamı diye tarihlemiştir. Yarın sözü bu iç tarihe göre yorumlanır.",
        "explain": "İç tarih yazanın verdiği zamandır. Sözü edilen gelecekteki ziyaretin gerçekleştiği ayrıca belgelenmelidir.",
        "id": "deney-mektubun-ici-ilk-okuma"
      },
      {
        "title": "İki damga arası",
        "predict": "Yazım ile çıkış ve çıkış ile varış arasında aynı sayıda gün mü var?",
        "do": "Zarftaki damgaları sırala. İlkinden mektubun tarihini çıkar, sonra ikinci damgadan ilkini çıkar.",
        "observe": "Posta işlemleri arasındaki fark iki gündür. Yazı tarihinden çıkış damgasına da iki gün vardır.",
        "explain": "Şube damgaları zarfın işlem gördüğü anları destekler. Alıcının zarfı tam olarak ne zaman okuduğunu bu iki damga göstermez.",
        "id": "deney-zarf-ve-damga-karsilastirma"
      },
      {
        "title": "Bir niyetin izi",
        "predict": "Geciken bir zarf, yazarın ziyaretini de ertelediğini gösterir mi?",
        "do": "Mektuptaki zaman sözünü kendi tarihine bağla. Ardından varış damgasıyla arasındaki günleri işaretle.",
        "observe": "4 Mayıs akşamındaki “yarın”, 5 Mayıs’a işaret eder. 8 Mayıs varış damgası niyet edilen ziyaretin gerçekleştiğini göstermez.",
        "explain": "Zarfın gerçekten içindeki mektuba ait olduğu doğrulanmalıdır. Ayrı dosyadan gelen bir zarf yanlış mektupla birleştirilmişse bütün kronoloji yanıltır.",
        "id": "deney-varis-kaydi-sinir"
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
    "title": "Geç yollanan davet",
    "prompt": "2 Haziran tarihli bir kartta “üç gün sonra” yazıyor. Çıkış 4, varış 7 Haziran. Davetin günü ile varış arasında ne var?",
    "steps": [
      "Yazarın takviminde üç gün sonrasını bul. 2 + 3 = 5 Haziran.",
      "Varış günü 7 Haziran. Aradaki fark 7 − 5 = 2 gün."
    ],
    "result": "Kart davette sözü edilen tarihten iki gün sonra varış kaydına geçmiş. Zarf, buluşmanın gerçekleşip gerçekleşmediğini söylemiyor."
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
      "question": "Mektup 1 Mayıs tarihli. Çıkış 3 Mayıs, varış 7 Mayıs. Damgalar arasında kaç gün var?",
      "answer": 1,
      "options": [
        "Altı gün",
        "Dört gün",
        "İki gün"
      ],
      "explanation": "İç tarih ile varış arasında altı gün var. İki posta işleminin gün farkı ise 7 − 3 = 4."
    },
    {
      "question": "Varış damgasından sonra hangi işlem hâlâ belirsizdir?",
      "answer": 2,
      "options": [
        "Zarfın varış işlemi",
        "Üzerindeki damganın tarihi",
        "Alıcının mektubu ne zaman okuduğu"
      ],
      "explanation": "Postane kaydı alıcının okuma anını göstermez. Bunun için söz gelimi tarihli bir cevap mektubu aranabilir."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Mektubun “yarın”ı okurun eline ne zaman geçer?",
    "intro": "“Yarın seni görmeye geleceğim.” Zarfı açtığın gün yola çıksan belki çok geç kalırsın. Bu sözü kâğıdın üzerindeki hangi tarihle birlikte okumalısın?",
    "lens": "Mektuptaki günü bir kenara ayır. Zarfın üzerine basılmış iki damganın arasını say. Varışı değiştirince yazarın “yarın”ı da yer değiştiriyor mu?",
    "takeaway": "İç tarih, çıkış damgası ve varış damgası üç ayrı olaya işaret eder. Olayların günlerini birbirinden çıkarabilirsin. Saat bilgisi yoksa tam kaç saat geçtiğini bilemezsin.",
    "practice": "Tarihleri sahiplerine geri ver"
  },
  "moments": {
    "8 Mayıs": {
      "at": 880,
      "question": "İki damga arasında kaç gün var?",
      "description": "6 ve 8 Mayıs’ı mektubun içinden değil, zarfın üzerinden oku."
    },
    "10 Mayıs": {
      "at": 880,
      "question": "Hangi tarih yerinde kaldı?",
      "description": "Çıkış damgasıyla varış damgası arasındaki yeni farkı bul."
    }
  }
};
