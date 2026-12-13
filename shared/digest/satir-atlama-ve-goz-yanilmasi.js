window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["satir-atlama-ve-goz-yanilmasi"] = {
  "slug": "satir-atlama-ve-goz-yanilmasi",
  "title": "Satır Atlamasını Metinden Çıkarmak",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir yol defterinde aynı fiil iki satır sonunda karşına çıkıyor. Bir kopyada eksik olan satırın iki yanında aynı söz varsa nasıl bir aktarım hatası düşünülebilir?",
  "hook": "“Hanı geçtik. Çayı geçtik. Kaleye vardık.” Bir kopyada çaydan hiç söz edilmiyor. Kopyacının gözü ilk “geçtik”ten sonra nereye dönmüş olabilir?",
  "predict": "Kopyacının gözü seçtiğin satıra döndüğünde hangi yolculuk ayrıntıları yeni nüshaya geçer?",
  "transfer": {
    "prompt": "İki kopyadan birinde “Yol bitti. Gün bitti. Ateş söndü.”, diğerinde “Yol bitti. Ateş söndü.” yazıyor. Üçüncü kopyada “Gün bitti” satırını bulursan kısa metindeki eksikliği kesin olarak açıklamış olur musun?",
    "answer": "Yinelenen “bitti” sözcüğü, kopyacının gözünün bir satırdan ötekine kaymış olabileceğini düşündürür. Fakat iki uzun kopya aynı örnekten türemiş olabilir. Kopyaların akrabalığı ve satır sonlarının yerleri bu açıklamayı sınamana yardım eder."
  },
  "bigIdea": "Kopyacı ilk bitişten sonra gözünü aynı bitişin ikincisine kaydırırsa aradaki parçayı yazmadan devam edebilir. Han ile kale korunmuş, “Çayı geçtik” cümlesi aradan çıkmıştır.",
  "story": [
    "Bir yol defterinde aynı fiil iki satır sonunda karşına çıkıyor. İkinci kopya birden daha kısa bir yolculuk anlatıyor. Kaybolan olayın sınırlarını gösterip olası kopyalama hareketini kurabilirsin. Kalemin niçin satır atladığı bulgulara dayanan bir varsayım olarak kalır.",
    "“Hanı geçtik. / Çayı geçtik. / Kaleye vardık.” “Hanı geçtik. / Kaleye vardık.” Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır. Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir."
  ],
  "core": [
    {
      "heading": "Benzer son",
      "body": "Ardışık metin birimlerinin bitişinde yinelenen ortak sözcük veya harf dizisi. İki ardışık bölüm “geçtik” ile biter. Aradaki çay geçişi bağımsız bir olaydır. Kopyacı ilk bitişten sonra gözünü aynı bitişin ikincisine kaydırırsa aradaki parçayı yazmadan devam edebilir."
    },
    {
      "heading": "Atlama",
      "body": "Aktarım sırasında bir metin parçasının yeni kopyada yer almaması. Han ile kale korunmuş, “Çayı geçtik” cümlesi aradan çıkmıştır. Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır."
    },
    {
      "heading": "Hizalama",
      "body": "Karşılaştırılan nüshalarda birbirine denk düşen parçaların belirlenmesi. Kısa metindeki birleşme noktasını uzun metindeki iki bitişle hizala. Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir."
    }
  ],
  "lab": {
    "intro": "Örnekler bu ders için hazırlandı. Seçiciyle birini tek başına aç veya ikisini karşılaştır. Her örneğin altındaki okuma notunu, önce kendi dayanağını belirledikten sonra açabilirsin.",
    "experiments": [
      {
        "title": "Uzun aktarım · ilk okuma",
        "predict": "Bir kopyada eksik olan satırın iki yanında aynı söz varsa nasıl bir aktarım hatası düşünülebilir?",
        "do": "“Uzun aktarım” seçeneğine geç. Açıklamayı açmadan önce örnekte gösterebileceğin ayrıntıyı seç.",
        "observe": "İki ardışık bölüm “geçtik” ile biter. Aradaki çay geçişi bağımsız bir olaydır.",
        "explain": "Kopyacı ilk bitişten sonra gözünü aynı bitişin ikincisine kaydırırsa aradaki parçayı yazmadan devam edebilir."
      },
      {
        "title": "Kısa aktarım · karşılaştırma",
        "predict": "“Kısa aktarım” örneğine geçtiğinde şu ilk gözlemin hangi kısmı değişir? İki ardışık bölüm “geçtik” ile biter. Aradaki çay geçişi bağımsız bir olaydır.",
        "do": "“Kısa aktarım” seçeneğini aç. Seçtiğin ayrıntıyı ilk örnekteki karşılığıyla eşleştir.",
        "observe": "Han ile kale korunmuş, “Çayı geçtik” cümlesi aradan çıkmıştır.",
        "explain": "Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır."
      },
      {
        "title": "Hizalama · sınır",
        "predict": "Kısa kopyada iki satır arasına hangi eylemi kesin olarak yeniden yerleştirebilirsin?",
        "do": "Kısa tanığı kendi başına oku, ardından uzun tanığın ortadaki satırını çizelgene ekle.",
        "observe": "Çayı geçme eylemi uzun tanıkta vardır. Kısa tanığın bu eylemi hangi nedenle içermediği açık kalır.",
        "explain": "Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Uzun aktarım",
      "body": "İki ardışık bölüm “geçtik” ile biter. Aradaki çay geçişi bağımsız bir olaydır. Kopyacı ilk bitişten sonra gözünü aynı bitişin ikincisine kaydırırsa aradaki parçayı yazmadan devam edebilir."
    },
    {
      "title": "Kısa aktarım",
      "body": "Han ile kale korunmuş, “Çayı geçtik” cümlesi aradan çıkmıştır. Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir."
    }
  ],
  "worked": {
    "title": "Yeni bir örnekte benzer son",
    "prompt": "“Yola baktı. / Göle baktı. / Kapıyı itti.” dizisini başka bir kopyada “Yola baktı. / Kapıyı itti.” diye buldun. Hangi özelliği incelemelisin?",
    "steps": [
      "Her iki eski cümlenin sonunda aynı “baktı” fiili yer alır.",
      "Kısa metindeki birleşme noktasını uzun metindeki iki bitişle hizala."
    ],
    "result": "Aradaki cümlenin benzer son yüzünden atlanmış olabileceğini belirt, kesinlik bildirme."
  },
  "misconceptions": [
    {
      "myth": "Her kısa metnin mutlaka ilk biçim olduğunu söylemek.",
      "truth": "Kopyacı ilk bitişten sonra gözünü aynı bitişin ikincisine kaydırırsa aradaki parçayı yazmadan devam edebilir. Aradaki cümlenin benzer son yüzünden atlanmış olabileceğini belirt, kesinlik bildirme."
    },
    {
      "myth": "Atlanan satır sayısını bilerek yazarı belirlemek.",
      "truth": "Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır. Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Benzer son",
      "definition": "Ardışık metin birimlerinin bitişinde yinelenen ortak sözcük veya harf dizisi."
    },
    {
      "term": "Atlama",
      "definition": "Aktarım sırasında bir metin parçasının yeni kopyada yer almaması."
    },
    {
      "term": "Hizalama",
      "definition": "Karşılaştırılan nüshalarda birbirine denk düşen parçaların belirlenmesi."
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
      "Benzer son",
      "Atlama",
      "Hizalama"
    ],
    "body": [
      "“Satır Atlamasını Metinden Çıkarmak” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: “Yola baktı. / Göle baktı. / Kapıyı itti.” dizisini başka bir kopyada “Yola baktı. / Kapıyı itti.” diye buldun. Hangi özelliği incelemelisin? Kısa metindeki birleşme noktasını uzun metindeki iki bitişle hizala. Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir."
    ]
  },
  "quiz": [
    {
      "question": "“Uzun aktarım” ile “Kısa aktarım” arasındaki ilişkiyi hangi gözlem destekler?",
      "options": [
        "Her kısa metnin mutlaka ilk biçim olduğunu söylemek",
        "Han ile kale korunmuş, “Çayı geçtik” cümlesi aradan çıkmıştır.",
        "Atlanan satır sayısını bilerek yazarı belirlemek"
      ],
      "answer": 1,
      "explanation": "Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır."
    },
    {
      "question": "Ardışık metin birimlerinin bitişinde yinelenen ortak sözcük veya harf dizisi Bu tanım hangi terime ait?",
      "options": [
        "Atlama",
        "Hizalama",
        "Benzer son"
      ],
      "answer": 2,
      "explanation": "Benzer son bu örnekte şöyle izlenebilir: İki ardışık bölüm “geçtik” ile biter. Aradaki çay geçişi bağımsız bir olaydır."
    },
    {
      "question": "“Yola baktı. / Göle baktı. / Kapıyı itti.” dizisini başka bir kopyada “Yola baktı. / Kapıyı itti.” diye buldun. Hangi özelliği incelemelisin?",
      "options": [
        "Aradaki cümlenin benzer son yüzünden atlanmış olabileceğini belirt, kesinlik bildirme.",
        "Atlanan satır sayısını bilerek yazarı belirlemek.",
        "Her kısa metnin mutlaka ilk biçim olduğunu söylemek."
      ],
      "answer": 0,
      "explanation": "Her iki eski cümlenin sonunda aynı “baktı” fiili yer alır. Kısa metindeki birleşme noktasını uzun metindeki iki bitişle hizala."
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
      "title": "TEI P5 · Eleştirel aygıt ve metin tanıkları",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/TC.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Eleştirel aygıt ve metin tanıkları."
    },
    {
      "title": "TEI P5 · Birincil kaynakların aktarımı",
      "url": "https://tei-c.org/release/doc/tei-p5-doc/en/html/PH.html",
      "note": "Metindeki yayın kararını karşılaştırabileceğin bölüm: Birincil kaynakların aktarımı."
    }
  ],
  "revision": "Aralık 2026"
};
