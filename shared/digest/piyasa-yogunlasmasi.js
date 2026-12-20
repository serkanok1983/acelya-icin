window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["piyasa-yogunlasmasi"] = {
  "predict": "Seçtiğin aktarımda A’nın kazandığı alan B’nin kaybettiği alanı kaç birim aşacak?",
  "transfer": {
    "prompt": "Dört yayınevi de yirmi beşer kitap satıyorsa endeks neden 2.600’ün de altında kalır?",
    "answer": "Bu kez dört pay da eşittir. Dört tane 25² toplarım. Endeks 2.500 çıkar. Önceki denemede C ve D yirmişer kitapta sabitti."
  },
  "slug": "piyasa-yogunlasmasi",
  "title": "Pazar Payları ve Yoğunlaşma Endeksi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Satışlar el değiştirirken yoğunlaşma hangi noktada en düşük olur? Satışları sıfırdan yirmiye taşı. Sonra C ile D’yi birleştirip aynı yolu izle.",
  "hook": "Satışlar el değiştirirken yoğunlaşma hangi noktada en düşük olur? Yüz ders kitabının kırkını A, yirmişer tanesini B, C ve D satıyor. A’dan B’ye on kitaplık sipariş geçtiğinde ikisinin payı eşitleniyor. Aynı yönde on kitaplık bir sipariş daha geçerse endeks nereye döner?",
  "bigIdea": "Herfindahl–Hirschman endeksi yüzdelik payların karelerini toplar. İki payın toplamını sabit tutarsak karelerinin toplamı paylar eşitlendiğinde en küçük değerini alır.",
  "story": [
    "Bir kasabada geçen yıl satılan 100 ders kitabının her yayınevine 25’i düşmüş. Bu yıl on öğrenci B yerine A’nın kitabını alırsa paylar %35, %15, %25 ve %25 olur. Aynı 100 kitap şimdi daha az dengeli dağılmıştır.",
    "Karşılaştırmanın geçerli olması için iki yılda da aynı pazarı saymak gerekir. Kasabadaki bütün kitapları hesaba katarsan her yayınevinin satış sayısı ve toplam satış değişebilir. Bu durumda endeksteki farkın ne kadarının okurların tercihinden geldiğini nasıl anlarsın?"
  ],
  "core": [
    {
      "heading": "Satıştan paya",
      "body": "Toplam 200 kitaptan 50’sini satan bir yayınevinin payı 50 / 200 = %25’tir. Satış sayıları ikiye katlansa bile paylar değişmeyebilir. Endekse bu payları girersin."
    },
    {
      "heading": "Farkı karelere ayır",
      "body": "Başta iki kenarın uzunluğu 25. (25 + x)² = 625 + 50x + x² ve (25 − x)² = 625 − 50x + x². İki satırı toplayınca 50x terimleri birbirini götürür. Geriye başlangıçtaki 1.250’ye ek olarak iki tane x² kalır."
    },
    {
      "heading": "Puan mı, yüzde mi?",
      "body": "%25’ten %35’e çıkan pay 10 yüzde puan artar. Başlangıç payına göre artışı bulmak için 10’u 25’e bölersin. Aynı değişikliği bu kez %40 artış diye anlatırsın. Hesaba hangi sayının girdiğini birimiyle birlikte yaz."
    },
    {
      "heading": "Aynı pazar, farklı sayım",
      "body": "İki yayınevini tek kuruluş olarak sayarsak önce paylarını toplar, sonra kare alırız. Bu durumda endekse 20² + 20² yerine 40² eklenir. Çubukların toplamı değişmeden alanların toplamı değişebilir. Hangi kuruluşları ayrı saydığımızı belirtmeliyiz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki karenin farkı</strong>",
        "B, pazarın 10 yüzde puanını A’ya bıraktığında HHI’yi dört kareyi yeniden hesaplamadan bulabilir misin?",
        "Başlangıç endeksi 4 × 25² = 2.500. C ve D’nin payı aynı kaldığı için değişikliği A ile B üzerinden hesaplamak yeterli.",
        "A’nın alanı 35² − 25² = 600 artar. B’nin alanı 25² − 15² = 400 azalır. Net değişim 600 − 400 = 200 puandır.",
        "2.500 + 200 = 2.700. Başlangıçta aktarıma katılan iki pay eşit olduğu için kısa yoldan 2 × 10² = 200 artış da bulabilirsin."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#pay-kareleri\">Satışları A’dan B’ye aktar</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Satışları A’dan B’ye aktar",
        "id": "deney-pay-kareleri",
        "predict": "Bir yayınevinden ötekine satış geçtikçe yoğunlaşma endeksi önce düşüp sonra yükselebilir mi?",
        "do": "Satışları sıfırdan yirmiye taşı. Sonra C ile D’yi birleştirip aynı yolu izle.",
        "observe": "İki durumda da en düşük değer onuncu satışta. Birleştirme bütün değerleri 800 puan yükseltir.",
        "explain": "Karelerin kenarı yüzde payını, alttaki sayı o payın endekse katkısını gösterir."
      },
      {
        "id": "deney-b-den-a-ya-gecen-yuzde-puan-0-puan",
        "title": "Başlangıçta dört eşit pay",
        "predict": "Dört eşit payın her biri endekse kaç puan ekler?",
        "do": "Aktarımı 0’a getir. Bir karenin alanını hesapla, sonra sonucu dörtle çarp.",
        "observe": "Her pay %25. Her kare 625 birim yer kaplar. Alanların toplamı 2.500’dür.",
        "explain": "Dört yayınevi için en dengeli dağılım bu. Herhangi iki eşit pay arasında yapılacak aktarım, kareler toplamını artırır."
      },
      {
        "id": "deney-b-den-a-ya-gecen-yuzde-puan-10-puan",
        "title": "İki alanı karşılaştır",
        "predict": "B’den A’ya 10 puan geçince endeks kaç puan artar?",
        "do": "Aktarımı 10’a getir. A ve B’nin yeni alanlarını baştaki 625 ile karşılaştır.",
        "observe": "A’nın alanı 1.225’e çıkar. B’ninki 225’e iner. Endeks 2.700 olur.",
        "explain": "Kazanç 600, kayıp 400 birim. Aradaki 200 birim, 2 × 10² hesabıyla da bulunur."
      },
      {
        "id": "deney-b-den-a-ya-gecen-yuzde-puan-25-puan",
        "title": "Bütün pay el değiştirirse",
        "predict": "B’nin bütün payı A’ya geçtiğinde üç yayınevinin toplam katkısı ne olur?",
        "do": "Aktarımı 25’e getir. Şimdi hangi karenin kaybolduğuna bak.",
        "observe": "A’nın payı %50’ye ulaşır. C ile D %25’te kalır. HHI 3.750 olur.",
        "explain": "A tek başına 2.500 puan getirir. C ve D’nin toplam katkısı 1.250’dir. Başta dört yayınevinin birlikte yaptığı katkıyı şimdi tek başına A yapıyor."
      }
    ]
  },
  "wow": [
    {
      "title": "Büyükten küçüğe aktar",
      "body": "Başlangıç payları %40 ve %10 olsaydı büyükten küçüğe 10 puan aktarınca ne olurdu? 1.600 + 100 yerine 900 + 400 elde edersin. Bu kez yoğunlaşma 400 puan düşer."
    },
    {
      "title": "Rastgele iki satış",
      "body": "Satış listesinden rastgele bir kayıt seç, yerine koy ve yeniden seç. Dört eşit payda iki kaydın aynı yayınevine ait olma olasılığı 4 × 0,25² = 0,25’tir. HHI’yi 10.000’e bölmek aynı olasılığı verir."
    },
    {
      "title": "Aynı pay, başka birim",
      "body": "Tek yayınevli bir pazarda yüzdelik ölçekte 100² = 10.000 elde edersin. Payı 0 ile 1 arasında yazarsan sonuç 1 olur. İki rapordaki endeksleri karşılaştırmadan önce hangi ölçeğin kullanıldığına bak."
    }
  ],
  "worked": {
    "title": "Ortada en küçük",
    "prompt": "A’dan B’ye sırasıyla 0, 10 ve 20 satış geçtiğinde endeks ne olur?",
    "steps": [
      "40² + 20² + 20² + 20² = 2.800 ile başla.",
      "Paylar 30, 30, 20 ve 20 olunca kareler toplamı 2.600 olur.",
      "Son durumda 20 ve 40 yer değiştirir. Diğer paylar yine 20’dir."
    ],
    "result": "Endeks 2.800’e döner. İlk ve son pazarın en büyük yayınevleri farklıdır."
  },
  "misconceptions": [
    {
      "myth": "Endeks yalnız firma sayısına bakar.",
      "truth": "Firma sayısı aynı kalırken payların birbirinden uzaklaşması endeksi artırabilir."
    },
    {
      "myth": "Payları kesir veya yüzde yazmak aynı endeks sayısını verir.",
      "truth": "Yüzdeyle hesaplanan kareler toplamı kesirle hesaplanandan on bin kat büyüktür."
    }
  ],
  "glossary": [
    {
      "term": "Pazar payı",
      "definition": "Bir işletmenin satışlarının tanımlanan pazar toplamına oranı."
    },
    {
      "term": "HHI",
      "definition": "Yüzde cinsinden payların karelerinin toplamı."
    },
    {
      "term": "Yüzde puan",
      "definition": "İki yüzde değerinin aritmetik farkını gösteren birim."
    },
    {
      "term": "Pazar tanımı",
      "definition": "Ürün, yer ve dönem bakımından karşılaştırılan kapsam."
    },
    {
      "term": "Yoğunlaşma",
      "definition": "Satışların az sayıda katılımcıda toplanma derecesi."
    }
  ],
  "bridge": {
    "body": "Bir pazar çalışmasında önce payların aynı dönemi ve aynı ürün grubunu kapsadığını doğrula. Endekste bir artış görünce satış hacmindeki değişimi ayrıca sor.",
    "topics": [
      "Pazar payı",
      "HHI",
      "Yüzde puan"
    ]
  },
  "quiz": [
    {
      "question": "Aynı payları yalnız yayınevi adları arasında değiştirirsek HHI ne olur?",
      "options": [
        "Aynı kalır",
        "İki katına çıkar",
        "En büyük pay kadar artar"
      ],
      "answer": 0,
      "explanation": "Aynı sayıların karelerini farklı sırayla toplamak toplamı değiştirmez."
    },
    {
      "question": "Yayınevlerinin sayısı değişmeden yoğunlaşma artabilir mi?",
      "options": [
        "Firma sayısı aynı kalırken payların birbirinden uzaklaşması endeksi artırabilir.",
        "Endeks yalnız firma sayısına bakar.",
        "Payları kesir veya yüzde yazmak aynı endeks sayısını verir."
      ],
      "answer": 0,
      "explanation": "Dört kuruluşun her birinin payı %25 iken endeks 2.500’dür. İlk ikisinin paylarını %35 ve %15 yaparsan aynı dört kuruluşla endeks 2.700’e çıkar."
    },
    {
      "question": "Başlangıçta A ve B’nin payı %25’er. B’nin bütün satışları A’ya geçerse A’nın payı ne olur?",
      "options": [
        "%25",
        "%50",
        "%35"
      ],
      "answer": 1,
      "explanation": "A’nın kendi %25 payına B’nin %25 payını ekle. Pazarın yarısı artık A’da. Kalan kuruluşların her biri %25’te kalırsa endeks 50² + 25² + 25² = 3.750 olur."
    }
  ],
  "next": [
    {
      "href": "lorenz-egrisi-ve-gini.html",
      "title": "Lorenz Eğrisi ve Gini Katsayısı",
      "why": "Dört kişinin toplam geliri aynı kalırken eşitliğe yaklaştığımızı eğrinin neresinde görebiliriz?"
    },
    {
      "href": "banzhaf-oy-gucu.html",
      "title": "Ağırlıklı Oylamada Banzhaf Gücü",
      "why": "Dört oy taşıyan bir üye, üç oy taşıyan üyeden neden her kurulda daha güçlü çıkmaz?"
    }
  ],
  "sources": [
    {
      "title": "ABD Adalet Bakanlığı · HHI hesabı",
      "url": "https://www.justice.gov/atr/herfindahl-hirschman-index",
      "note": "Yüzde pazar paylarının karelerini toplamaya dayanan endeksi tanımlar."
    },
    {
      "title": "Minneapolis Merkez Bankası · Kareli paylarla örnek",
      "url": "https://www.minneapolisfed.org/article/2000/a-widget-example-of-the-herfindahlhirschman-index",
      "note": "Bir firmanın pay değişiminin yoğunlaşma hesabına etkisini sayısal bir örnekte gösterir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Satışlar el değiştirirken yoğunlaşma hangi noktada en düşük olur?",
    "intro": "Yüz ders kitabının kırkını A, yirmişer tanesini B, C ve D satıyor. A’dan B’ye on kitaplık sipariş geçtiğinde ikisinin payı eşitleniyor. Aynı yönde on kitaplık bir sipariş daha geçerse endeks nereye döner?",
    "lens": "Üst şeritte B’den A’ya geçenleri izle. Alttaki iki karenin büyüyen ve küçülen parçalarının alanını karşılaştır.",
    "practice": "Kareleri eşitle ve birleştir",
    "takeaway": "Herfindahl–Hirschman endeksi yüzdelik payların karelerini toplar. İki payın toplamını sabit tutarsak karelerinin toplamı paylar eşitlendiğinde en küçük değerini alır."
  },
  "moments": {
    "10 yüzde puan": {
      "at": 950,
      "question": "On yüzde puan aktarılınca iki karenin alanlarındaki fark endeksi ne kadar artırdı?",
      "description": "A 600 puan kazandı, B 400 puan yitirdi. Net artış 200 puan."
    },
    "20 yüzde puan": {
      "at": 950,
      "question": "Yirmi yüzde puan aktarınca ilk denemenin kaç katı artış var?",
      "description": "Kazanç 1.400, kayıp 600 puan. Artış 800 puanla on puanlık aktarımın dört katı."
    }
  }
};
