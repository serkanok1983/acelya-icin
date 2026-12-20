window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sozlu-tarihte-gorusmeci"] = {
  "slug": "sozlu-tarihte-gorusmeci",
  "predict": "Seçtiğin soruyu duyduktan sonra fenerlerden, gürültüden ya da korkudan ilk kimin söz etmesini beklersin?",
  "transfer": {
    "prompt": "Bir sporcu “Son dakikada” demiş. Bunu “Son dakikada umudunu yitirdi” diye haberleştirmeden önce neye bakarsın?",
    "answer": "Sorunun tam metnini, önceki konuşmayı ve yanıtın devamını dinlerim. Soru “Ne zaman oyuna girdiniz?” ise aynı parça bambaşka bir olayı tarihler."
  },
  "title": "Sözlü Tarihte Görüşmecinin Sorusu",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı kısa yanıtı farklı soruların ardından okuyup bir duyguyu ilk kimin adlandırdığını saptıyor.",
  "hook": "“Gürültüden” diyen tanık korktuğunu söylemiş midir? Bir söyleşinin ortasından tek sözcük kesmişler. “Gürültüden.” Anlatıcı bir korkuyu mu açıklıyor, bir sesi neden işitemediğini mi söylüyor? Soruyu duyana kadar ikisi de mümkün.",
  "bigIdea": "Sözlü tarih görüşmesinde sorunun dili anlatıcının önüne bazı olasılıkları ötekilerden önce getirebilir. Bu etkiyi görmek için konuşma sırasını koru. Anlatıcının sözcükleriyle ona sunulan sözcükleri birbirine karıştırma.",
  "story": [
    "İskeledeki eski bir şenliği anlatan sergi için kısa bir alıntı arıyorsun. Dökümde “Evet, biraz tedirgindim.” cümlesi gözüne çarpıyor. Panonun başlığına “Korku dolu bir gece” yazmak üzereyken bir satır yukarı bakıyorsun.",
    "“Kalabalık sizi korkuttu mu?” Korkuyu ilk dile getiren görüşmeciymiş. Tanık “evet” diyor ama hemen ardından “biraz” sözcüğüyle duygunun derecesini sınırlıyor ve kendi sözcüğünü seçiyor. Panoda bunlardan hangisi kalacak?",
    "Şimdi aynı kişiyle görüşmenin iki farklı biçimde ilerleyebileceğini düşün. Birinde söze iskeleyle başla, diğerinde korkuyla. Anlatıdaki ilk ışığın ne zaman yandığını izle. İki kurmaca konuşma, sorunun bir yanıta ne kadar yer bıraktığını denemeni sağlıyor."
  ],
  "core": [
    {
      "heading": "Örtük bir kabul",
      "body": "“Neden geri döndünüz?” sorusu kişinin geri döndüğünü kabul ederek başlar. “Sonra ne oldu?” ise sözü başka yönlere de açar. İlk soru bazen yerinde olabilir. Karar vermek için kişinin az önce geri döndüğünü kendisinin söyleyip söylemediğine bak."
    },
    {
      "heading": "Sorudaki davet",
      "body": "“Kalabalık sizi korkuttu mu?” bir duygu öneriyor ve hayır deme olanağı bırakıyor. “En çok neyden korktunuz?” ise korku yaşandığını baştan kabul ediyor. Anlatıcı bu varsayımı reddedebilir ama önce sorunun çerçevesine karşı çıkması gerekir."
    },
    {
      "heading": "Tanığın kendi sırası",
      "body": "“İskelede o günü nasıl hatırlıyorsunuz?” sorusu da bir yer ve gün seçiyor. İlk ayrıntıyı anlatıcıya bırakıyor. “Önce” ile “sonra”yı işaretlediğinde tanığın görüntüden sese nasıl geçtiğini görebilirsin."
    },
    {
      "heading": "Alıntının sınırı",
      "body": "Soru değişince gerçek bir görüşmede tam olarak hangi cevabın geleceğini bilemeyiz. Bu iki döküm olası konuşmaları gösteriyor. Birini ötekine karşı doğruluk sınavı gibi kullanmak yerine her cevabın hangi soruya verildiğini kaydet."
    }
  ],
  "lab": {
    "intro": "İskeledeki iki dökümde soruları da yanıtlara kat. Sonra canlandırmadaki kısa yanıtın tek başına ne söylediğini sınamaya dön.",
    "experiments": [
      {
        "title": "Korku ile tedirginlik",
        "predict": "Görüşmecinin kullandığı fiil yanıtta aynı şiddetle mi karşılanıyor?",
        "do": "“Yönlendiren soru”yu seç. Duyguyu anlatan sözcüklerle derecesini bildiren sözü ayrı yaz.",
        "observe": "Soruda “korkuttu”, yanıtta “biraz tedirgindim” var.",
        "explain": "“Evet”i tek başına aktardığında anlatıcının duyguyu nasıl tanımladığını kaçırırsın.",
        "id": "deney-yonlendiren-soru-ilk-okuma"
      },
      {
        "title": "Anlatıcının sırası",
        "predict": "Açık bir soru duyunca anlatıcı önce sesi mi, ışığı mı hatırlıyor?",
        "do": "“Açık çağrı”yı aç. İki zaman sözcüğünün ardından gelen ayrıntıları sırala.",
        "observe": "Anlatıcı önce ışıklardan söz ediyor, sonra gürültünün arttığını bildiriyor.",
        "explain": "Görüşmeci duyu sırasını vermiyor. Tanık kendi anlatısında görme ile işitmeyi birbirine bağlıyor.",
        "id": "deney-acik-cagri-karsilastirma"
      },
      {
        "title": "Tek sözcüğün yükü",
        "predict": "Soru satırını çıkarırsan korkunun adını yanıtta bulabilir misin?",
        "do": "Animasyonda “Korkuyu varsayan”ı seç. Yanıtı önce tek başına, sonra soruyla birlikte oku.",
        "observe": "Duygunun adını soru veriyor. Yanıtta yalnız bu duygunun kaynağı söyleniyor.",
        "explain": "Alıntıda soruyu saklarsan gürültü ile korku arasındaki bağın nasıl kurulduğunu da göstermiş olursun.",
        "id": "deney-yonlendirme-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "“Biraz”ı geri koy",
      "body": "“Tedirgindim” ile “Biraz tedirgindim” aynı yoğunluğu taşımaz. Panoya sığması için keseceğin tek bir sözcük, tanığın duygusunu büyütebilir."
    },
    {
      "title": "Bir sessizlik deneyi",
      "body": "Fenerlerden söz eden yanıtta korku geçmiyor. Bir insan hem fenerleri hatırlayabilir hem de tedirgin olmuş olabilir. İki anlatı bir arada mümkün."
    },
    {
      "title": "Sesin iki zamanı",
      "body": "Anlatıcı sesin sonradan arttığını hatırlıyor. Kayıt, şenlik sırasında yapılmış bir ses ölçümü olsaydı gürültü hakkında hangi başka soruları sorabilirdin?"
    }
  ],
  "worked": {
    "title": "Bir sıfatın kaynağı",
    "prompt": "“O güzel sabah ne yaptınız?” sorusuna tanık “Balığa çıktım” diyor. Tanık sabahı güzel bulmuş mu?",
    "steps": [
      "Sıfatı kimin söylediğini bul. “Güzel” görüşmecinin sesinde duyuluyor.",
      "Yanıtta tanığın neyi açıkça bildirdiğini ayır. Balığa çıktığını anlatıyor."
    ],
    "result": "“O sabah balığa çıktığını anlattı” diyebilirsin. Sabahı nasıl değerlendirdiği için kendi sözlerini ara."
  },
  "misconceptions": [
    {
      "myth": "Açık soru her türlü yönlendirmeyi ortadan kaldırır.",
      "truth": "İskele ve gün seçimi bile bir sınır çizer. Açık soru, bu çerçevede ilk anıyı seçme işini anlatıcıya bırakır."
    },
    {
      "myth": "Yönlendirilmiş bir sorunun cevabı işe yaramaz.",
      "truth": "Tanığın sunulan ifadeye katıldığını, onu daralttığını ya da reddettiğini bu tür bir yanıtta da görebilirsin."
    }
  ],
  "glossary": [
    {
      "term": "Görüşmeci",
      "definition": "Anlatının üretilmesine sorduğu sorular ve izleme biçimiyle katılan kişi."
    },
    {
      "term": "Açık soru",
      "definition": "Önceden belirli bir cevaba yöneltmeden anlatı kurulmasına alan açan soru."
    },
    {
      "term": "Yönlendirme",
      "definition": "Sorudaki ifade veya seçeneklerle belli bir yanıtı öne çıkarma."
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
      "Görüşmeci",
      "Açık soru",
      "Yönlendirme"
    ],
    "body": [
      "Kısa bir görüşme dökümünü iki sütuna ayır. İlkine görüşmecinin konuşmaya kattığı sözcükleri, ikincisine anlatıcının seçtiği ayrıntıları yaz. Bir sözcük karşı tarafa geçtiğinde biçimi ya da anlamı değişmiş mi, işaretle. Aynı alıntıyı soruyla ve sorusuz okuyan iki kişinin yorumlarını karşılaştır."
    ]
  },
  "quiz": [
    {
      "question": "Hangi soru korkunun yaşandığını baştan kabul ediyor?",
      "options": [
        "O günü nasıl hatırlıyorsunuz?",
        "En çok neyden korktunuz?",
        "Kalabalık sizi korkuttu mu?"
      ],
      "answer": 1,
      "explanation": "“En çok” ile başlayan soru korkunun kaynağını seçmeye davet ediyor."
    },
    {
      "question": "“Evet, biraz tedirgindim.” yanıtında duygunun derecesini hangi sözcük sınırlıyor?",
      "options": [
        "Biraz",
        "Evet",
        "Kalabalık"
      ],
      "answer": 0,
      "explanation": "“Biraz” ifadesi tanığın verdiği onayın kapsamını daraltıyor."
    },
    {
      "question": "Fenerlerin anlatıldığı dökümden ne çıkarabilirsin?",
      "options": [
        "Şenlikte hiç korku yaşanmadı.",
        "Gürültü kesinlikle ölçüldü.",
        "Anlatıcı ışıktan sonra sesten söz etti."
      ],
      "answer": 2,
      "explanation": "“Önce” ile “sonra” tanığın hatırladığı sırayı veriyor."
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
      "title": "Oral History Association · Görüşme uygulamaları",
      "url": "https://oralhistory.org/best-practices/",
      "note": "Görüşmeyi hazırlarken ve kaydederken anlatıcının söz hakkını nasıl gözetebileceğini incele."
    },
    {
      "title": "National Archives · Yazılı belgeyi çözümlemek",
      "url": "https://www.archives.gov/education/lessons/worksheets/analyze-a-written-document-intermediate",
      "note": "Bir dökümün ne zaman, kim tarafından ve hangi amaçla hazırlandığını araştır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Açık hatırlama": {
      "at": 606,
      "question": "Fenerlerden ilk kim söz etti ve bu sırada gürültü anlatıya girdi mi?",
      "description": "Anlatıcı fenerleri gördüğünü söylüyor. İskele aydınlanmış. Gürültüyü anlatan ikinci cümle henüz görünmüyor."
    },
    "Korkuyu varsayan": {
      "at": 284,
      "question": "Tanık konuşmadan hemen önce görüşmeci hangi duyguyu dile getirdi?",
      "description": "Görüşmecinin “En çok neyden korktunuz?” sorusu görünüyor. Anlatıcının bölümünde henüz yalnız bekleme işaretleri var."
    }
  },
  "reading": {
    "question": "“Gürültüden” diyen tanık korktuğunu söylemiş midir?",
    "intro": "Bir söyleşinin ortasından tek sözcük kesmişler. “Gürültüden.” Anlatıcı bir korkuyu mu açıklıyor, bir sesi neden işitemediğini mi söylüyor? Soruyu duyana kadar ikisi de mümkün.",
    "lens": "Soru belirince anlatıcıyı beklemeden dur. Duyguyu adlandıran ilk sözcük hangi konuşmacıdan geliyor? Yanıt başlayınca ipucunu sına.",
    "takeaway": "Bir sözü aktarırken onu çağıran soruyu da sakla. Böylece anlatıcının seçtiği sözcükleri görüşmecinin sunduklarından ayırabilirsin.",
    "practice": "İki konuşmayı sırayla oku"
  }
};
