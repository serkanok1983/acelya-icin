window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["piyasa-yogunlasmasi"] = {
  "predict": "Seçtiğin aktarımda A’nın kazandığı alan B’nin kaybettiği alanı kaç birim aşacak?",
  "transfer": {
    "prompt": "İki kasabada da en büyük fırın ekmeğin yarısını satıyor. Kalan yarıyı birinde tek fırın, ötekinde eşit paylı beş fırın satıyor. Yoğunlaşma endeksleri aynı çıkar mı?",
    "answer": "İlk kasabada iki tane 50’nin karesini topladığında 5.000 bulursun. İkincide 50’nin karesine beş tane 10’un karesini eklersin ve sonuç 3.000 olur. En büyük fırının payı aynı kalsa da küçük payların dağılımı endeksi değiştirir."
  },
  "slug": "piyasa-yogunlasmasi",
  "title": "Pazar Payları ve Yoğunlaşma Endeksi",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir yayınevi diğerinden satış kazandığında pazarın toplamı değişmiyor. Peki payları temsil eden karelerin toplam alanı nasıl değişiyor?",
  "hook": "Dört yayınevi yıl boyunca eşit sayıda kitap satıyor. Ertesi yıl B’nin kaybettiği bütün satışları A kazanıyor. Toplam satış aynı kaldıysa pazarın yoğunlaşma endeksi niçin değişsin? Cevap için iki karenin kenarlarına ve alanlarına ayrı ayrı bak.",
  "bigIdea": "Bir pazar payını karenin kenarı olarak düşün. Herfindahl–Hirschman endeksi (HHI) bu karelerin alanlarını toplar. İki eşit payın birine x puan ekleyip ötekinden x puan çıkarırsan payların toplamı değişmez. Karelerin toplamı ise <strong>2x²</strong> kadar artar. Aktarımı iki katına çıkarınca endeksteki artış dört katına çıkar.",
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
    }
  ],
  "lab": {
    "intro": "Önce dört eşit payı sabitle. Sonra B’nin payından A’ya aktardığın her puanın endekse etkisini izle. İlk puanla son puan aynı katkıyı mı yapıyor?",
    "experiments": [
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
    "prompt": "B, pazarın 10 yüzde puanını A’ya bıraktığında HHI’yi dört kareyi yeniden hesaplamadan bulabilir misin?",
    "steps": [
      "Başlangıç endeksi 4 × 25² = 2.500. C ve D’nin payı aynı kaldığı için değişikliği A ile B üzerinden hesaplamak yeterli.",
      "A’nın alanı 35² − 25² = 600 artar. B’nin alanı 25² − 15² = 400 azalır. Net değişim 600 − 400 = 200 puandır."
    ],
    "result": "2.500 + 200 = 2.700. Başlangıçta aktarıma katılan iki pay eşit olduğu için kısa yoldan 2 × 10² = 200 artış da bulabilirsin."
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
      "question": "B’den A’ya geçen yüzde puan → 0 puan. “A” satırında hangi değeri bulursun?",
      "options": [
        "%25",
        "%35",
        "%50"
      ],
      "answer": 0,
      "explanation": "Her firmanın katkısı 625’tir ve dört eşit katkı 2.500 eder. Yüzde payların kareleri toplamı (HHI) 2.500."
    },
    {
      "question": "Pazar Payları ve Yoğunlaşma Endeksi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Firma sayısı aynı kalırken payların birbirinden uzaklaşması endeksi artırabilir.",
        "Endeks yalnız firma sayısına bakar.",
        "Payları kesir veya yüzde yazmak aynı endeks sayısını verir."
      ],
      "answer": 0,
      "explanation": "Firma sayısı aynı kalırken payların birbirinden uzaklaşması endeksi artırabilir. Endeksin anlamı pazarın tanımına bağlıdır. Aynı yayınevleri tek tür kitap için ölçüldüğünde ve bütün yayıncılık içinde ölçüldüğünde ayrı paylara sahip olabilir. İndeks tek başına fiyat davranışı veya hukuki sonuç saptamaz."
    },
    {
      "question": "B’den A’ya geçen yüzde puan → 25 puan. “A” satırında hangi değeri bulursun?",
      "options": [
        "%25",
        "%50",
        "%35"
      ],
      "answer": 1,
      "explanation": "B’nin payı sıfıra iner. Üç pozitif payla endeks yeniden hesaplanır. Yüzde payların kareleri toplamı (HHI) 3.750."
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
  "revision": "Aralık 2026"
};
