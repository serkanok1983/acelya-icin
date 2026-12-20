window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["satir-atlama-ve-goz-yanilmasi"] = {
  "slug": "satir-atlama-ve-goz-yanilmasi",
  "title": "Satır Atlamasını Metinden Çıkarmak",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kopyacının bakışını benzer sonlar arasında gezdirerek kısa metinde kaybolan cümleyi saptıyor.",
  "hook": "Bir cümle iki “geçtik” arasında nasıl kaybolur? Yolcular hanı ve çayı geçip kaleye varmış. Bir kopyada ise handan doğruca kaleye gidiyorlar. Kopyacının gözünün izleyebileceği yolu sen de izleyebilir misin?",
  "predict": "İlk satırın ardından kaleye varırsan yolculukta hangi duraktan hiç söz edilmeyecek?",
  "transfer": {
    "prompt": "Yan yana aynı sözcükle biten üç dizeden ortadaki bir nüshada yok. Hangi ek kanıt işine yarar?",
    "answer": "Başka bir nüshada dizeyi ve satır sonlarının yerini araştırırım. Bir düzeltme işareti, kenara geri alınan dize ya da kopyacının notu mekanizmayı sınamaya yardımcı olabilir."
  },
  "bigIdea": "Bir metni kopyalarken bakışını asıl sayfaya her dönüşte yeniden konumlandırırsın. İki satır aynı sözcükle bitiyorsa yanlış sona dönüp bir bölümü atlayabilirsin. Nüsha karşılaştırması böyle bir açıklamayı sınamaya yarar.",
  "story": [
    "Bir yol defterinde aynı fiil iki satır sonunda karşına çıkıyor. İkinci kopya birden daha kısa bir yolculuk anlatıyor. Kaybolan olayın sınırlarını gösterip olası kopyalama hareketini kurabilirsin. Kalemin niçin satır atladığı bulgulara dayanan bir varsayım olarak kalır.",
    "“Hanı geçtik. / Çayı geçtik. / Kaleye vardık.” “Hanı geçtik. / Kaleye vardık.” Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır. Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir."
  ],
  "core": [
    {
      "heading": "Aynı yere geri dönmek",
      "body": "“Hanı geçtik” cümlesini kâğıdına geçir. Gözün aslına döndüğünde son yazdığın sözcüğü ararsın. Onu bir satır aşağıda da bulabilirsin. İkinci “geçtik”ten sonra devam edersen henüz yazmadığın bir cümleyi yazdığını sanırsın."
    },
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
    "intro": "Uzun aktarımı yüksek sesle oku. Sonra kısa metindeki ortak başlangıcı ve bitişi uzun metinde işaretle.",
    "experiments": [
      {
        "title": "İki benzer durak",
        "predict": "Uzun metinde hangi sözcüğe bakarak dönersen iki olası konum bulursun?",
        "do": "Uzun aktarımda ilk iki cümlenin son sözcüklerini ayrı ayrı işaretle.",
        "observe": "İki ardışık bölüm “geçtik” ile biter. Aradaki çay geçişi bağımsız bir olaydır.",
        "explain": "Kopyacı ilk bitişten sonra gözünü aynı bitişin ikincisine kaydırırsa aradaki parçayı yazmadan devam edebilir.",
        "id": "deney-uzun-aktarim-ilk-okuma"
      },
      {
        "title": "Kaleye giden kısa yol",
        "predict": "Kısa aktarımda han ile kale arasından hangi olay çıkmış?",
        "do": "Kısa kaydı uzunuyla yan yana getir. Ortak cümleleri aynı hizaya al.",
        "observe": "Han ile kale korunmuş, “Çayı geçtik” cümlesi aradan çıkmıştır.",
        "explain": "Eksilmenin sınırları iki benzer sonla çakışır. Benzer son nedeniyle atlama açıklaması, metinlerin bu düzeniyle sınanır.",
        "id": "deney-kisa-aktarim-karsilastirma"
      },
      {
        "title": "Eksik mi, ek mi?",
        "predict": "Yalnız kısa kopyayı okusan bir satır eksik olduğunu anlayabilir misin?",
        "do": "Kısa tanığı kendi başına oku, ardından uzun tanığın ortadaki satırını çizelgene ekle.",
        "observe": "Çayı geçme eylemi uzun tanıkta vardır. Kısa tanığın bu eylemi hangi nedenle içermediği açık kalır.",
        "explain": "Kısa kopya bilinçli bir özet de olabilir. Benzer sonlar aktarım mekanizması için ipucudur. Aynı kopyada başka atlamaların ve özetleme alışkanlığının aranması gerekir.",
        "id": "deney-hizalama-sinir"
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
    "title": "Kıyı yolunda",
    "prompt": "Uzun metin “Kıyıya baktı. Dağa baktı. Eve döndü.” Kısa metin “Kıyıya baktı. Eve döndü.” Hangi parçayı hizalarsın?",
    "steps": [
      "Ortak başlangıcı ve ortak sonu alt alta yaz. Ortada eksik kalan “Dağa baktı” cümlesini işaretle.",
      "İki “baktı”nın konumunu bul. İlkinden ikincisine sıçrayan bir bakış kısa metni üretir."
    ],
    "result": "Bu olası bir kopyalama açıklaması. Birinin metni bilerek kısaltmış olması veya uzun metne ek yapılmış olması da araştırılmalı."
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
      "question": "Kısa nüshada yalnız ortadaki cümle eksik. Bunu en açık nasıl gösterirsin?",
      "answer": 1,
      "options": [
        "Sadece sayfaları sayarım",
        "Ortak başlangıç ve bitişi hizalarım",
        "Yalnız başlığın tarihini okurum"
      ],
      "explanation": "İki yandaki ortak parçalar hangi bölümün bir tanıkta bulunmadığını gösterir."
    },
    {
      "question": "İki ardışık satır aynı sözcükle bitiyor. Bundan ne çıkar?",
      "answer": 2,
      "options": [
        "Mutlaka atlama olmuştur",
        "Bir satır gereksizdir",
        "Bakış yanlış satır sonuna dönebilir"
      ],
      "explanation": "Biçim bir atlama olasılığı yaratır. Hata olup olmadığını göstermek için kopyayı karşılaştırmak gerekir."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir cümle iki “geçtik” arasında nasıl kaybolur?",
    "intro": "Yolcular hanı ve çayı geçip kaleye varmış. Bir kopyada ise handan doğruca kaleye gidiyorlar. Kopyacının gözünün izleyebileceği yolu sen de izleyebilir misin?",
    "lens": "İlk “geçtik”ten sonra sağdaki metne bak. Kopya hangi satırla devam ediyor? Çayın geçtiği satırı iki tarafta da bulmaya çalış.",
    "takeaway": "Yan yana iki benzer son, aradaki satırın gözden kaçmasına yol açabilir. Eksik satırı göstermekle onun neden atlandığını kanıtlamak farklı işlerdir.",
    "practice": "Kısa kopyadaki boşluğu yerleştir"
  },
  "moments": {
    "Üçüncü satıra": {
      "at": 880,
      "question": "Çay hangi kopyada kayboldu?",
      "description": "Han ile kale arasında kalması gereken cümleyi ara."
    },
    "İkinci satıra": {
      "at": 880,
      "question": "Kopya hangi olayla devam etti?",
      "description": "Çayı anlatan satırı iki tarafta da bul."
    }
  }
};
