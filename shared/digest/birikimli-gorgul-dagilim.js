window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birikimli-gorgul-dagilim"] = {
  "slug": "birikimli-gorgul-dagilim",
  "title": "Görgül Dağılım ve Eşikler",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir sözcük değişince sayım neden üç kişi artıyor? Sınırı 5’e getir. Eşit olanları dışarıda bırakıp altın noktanın iki konumunu karşılaştır.",
  "hook": "Bir sözcük değişince sayım neden üç kişi artıyor? Gişede bekleme hedefi beş dakika. Tam beş dakikada bilet alan üç kişi var. Yönetim raporuna bu üç kişiyi katıp katmayacağını hangi ifade belirler?",
  "predict": "Eşiğe eşit kayıtları da sayınca altı ölçümün kaçını içeri alacaksın?",
  "transfer": {
    "prompt": "On kaydın dördü bir eşikten küçük, yedisi o eşiği aşmıyor. Kaçı eşikte?",
    "answer": "Yedi kayıttan dördü zaten solda. Kalan üç kayıt eşik değerinde olmalı. Sıçrama 3/10 olur."
  },
  "bigIdea": "Görgül dağılım fonksiyonu seçilen değere eşit veya ondan küçük gözlemlerin payını verir. Bir basamağın yüksekliği o değerin kaç kez tekrarlandığını gösterir.",
  "story": [
    "Gişede kaydedilen süreler 2, 4, 4, 7, 9 ve 10 dakika. Yönetici ortalamadan önce dört dakika içinde hizmet alanların payını istiyor. Her bekleyiş ayrı bir kayıt. İki kişinin aynı sürede hizmet alması veriyi teke indirmek için gerekçe oluşturmuyor.",
    "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez.",
    "Gişedeki saat yalnızca tam dakikaları basıyor. Görevli aynı dakikaya düşen üç bileti ayırıp bana uzattı. Biri öbüründen birkaç saniye önce kesilmiş olabilir. Kayıt çizelgesinden bu sırayı çıkaramam. Üçünü de aynı basamağa koymamın nedeni bu."
  ],
  "core": [
    {
      "heading": "Eşik",
      "body": "Bir eşik seç. O eşikten küçük veya ona eşit bütün süreleri say, sonra altıya böl. Eşiği iki farklı süre arasında oynatırsan sayım aynı kalır. Dörtte iki kayıt bulunduğundan birikimli pay orada iki kaydın payı kadar sıçrar."
    },
    {
      "heading": "Birikimli pay",
      "body": "Eşik 4 dakikada 2, 4 ve 4 listede kalır. Üç kaydı altıya böldüğünde %50 bulursun. Eşiği 3 dakikaya indirince yalnız ilk kişi kalır. Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar."
    },
    {
      "heading": "Basamak",
      "body": "Dört ile beş arasında yeni ziyaret süresi bulunmuyor. Payda ve sayım aynı kalır. On dakikadan sonra altı kaydın her biri eşik altında kalır. Bu basamaklar altı gözleme aittir."
    },
    {
      "heading": "Bir basamağın iki yanı",
      "body": "Bir değerin hemen solundaki pay ile değerin üzerindeki payı karşılaştır. Fark yalnız o noktaya düşen gözlemlerden gelir. Gözlemler aynı süreye yuvarlanmışsa basamağın iriliğinde ölçüm çözünürlüğünün de payı olabilir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Görgül Dağılım ve Eşikler · hesabı kur</strong>",
        "Aynı dakikada iki ziyaretçi. Altı kişi için bir bekleme süresi hedefi konuyor. Tam dört dakika bekleyen iki kişiyi dört dakikalık hedefi tutturmuş saymak grafiği nasıl değiştirir?",
        "Eşik 4 dakikada 2, 4 ve 4 listede kalır.",
        "Üç kaydı altıya böldüğünde %50 bulursun.",
        "Eşiği 3 dakikaya indirince yalnız ilk kişi kalır.",
        "Görgül dağılım, eşiği aşmayan kayıtların payını verir; tekrarlanan değerlerde daha büyük bir basamak oluşur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#esik-kapisi\">Eşit olanlar içeri mi?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Eşit olanlar içeri mi?",
        "id": "deney-esik-kapisi",
        "predict": "“Beş dakikadan az” ile “en çok beş dakika” arasındaki fark kaç bilettir?",
        "do": "Sınırı 5’e getir. Eşit olanları dışarıda bırakıp altın noktanın iki konumunu karşılaştır.",
        "observe": "İki sayım arasındaki fark üç bilettir. Sınırı altıya alınca fark kaybolur.",
        "explain": "Mavi basamak eşitleri içeren birikimli payı gösterir. Altın nokta seçtiğin sayım kuralına uyar."
      },
      {
        "title": "İlk kayıttan önce",
        "predict": "“Bekleme eşiği” için 1 dk seçildiğinde eşiği aşmayanların payı için hangi değeri beklersin?",
        "do": "“Bekleme eşiği” sürgüsünü ilk konuma (1 dk) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "Kayıt sırası sırasıyla okunduğunda bekleme süresi (dk) için tabloda şu değerler görülür: 1 → 2 dk, 2 → 4 dk, 3 → 4 dk, 4 → 7 dk, 5 → 9 dk, 6 → 10 dk. Hesabın sonucu 0 %.",
        "explain": "Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar. Eşik 4 dakikada 2, 4 ve 4 listede kalır. Üç kaydı altıya böldüğünde %50 bulursun. Eşiği 3 dakikaya indirince yalnız ilk kişi kalır.",
        "id": "deney-ilk-kayittan-once"
      },
      {
        "title": "Aynı dakikada iki ziyaretçi",
        "predict": "Bekleme eşiği 1 dk yerine 5 dk olduğunda eşiği aşmayanların payı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (1 dk) oku. Ardından 5 dk seçerek aynı göstergeyi karşılaştır.",
        "observe": "Eşiği aşmayanların payı ilk ayarda 0 %, 5 dk seçildiğinde 50 %. İki durumda da hesap kuralı aynı.",
        "explain": "Bir eşik seç. O eşikten küçük veya ona eşit bütün süreleri say, sonra altıya böl. Eşiği iki farklı süre arasında oynatırsan sayım aynı kalır. Dörtte iki kayıt bulunduğundan birikimli pay orada iki kaydın payı kadar sıçrar.",
        "id": "deney-ayni-dakikada-iki-ziyaretci"
      },
      {
        "title": "Son kişiye ulaşmak",
        "predict": "“Bekleme eşiği” için 10 dk seçildiğinde elde edeceğin eşiği aşmayanların payı hangi varsayıma bağlı kalır?",
        "do": "“Bekleme eşiği” sürgüsünde 10 dk seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "10 dk ayarında eşiği aşmayanların payı 100 % olarak okunur. Başlangıç ayarındaki gösterge 50 % idi.",
        "explain": "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez.",
        "id": "deney-son-kisiye-ulasmak"
      }
    ]
  },
  "wow": [
    {
      "title": "Eşik ve başlangıç değeri",
      "body": "“Bekleme eşiği” için 1 dk seçildiğinde eşiği aşmayanların payı 0 %. Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar."
    },
    {
      "title": "Birikimli pay ve karşılaştırma",
      "body": "Eşik 4 dakikada 2, 4 ve 4 listede kalır. Üç kaydı altıya böldüğünde %50 bulursun. Eşiği 3 dakikaya indirince yalnız ilk kişi kalır."
    },
    {
      "title": "Basamak ve yorum sınırı",
      "body": "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez."
    }
  ],
  "worked": {
    "title": "Saat tam beşi gösterdiğinde",
    "prompt": "1, 3, 5, 5, 5 ve 8 dakikalık sürelerde beşinci dakikadaki sıçrama hangi büyüklükte?",
    "steps": [
      "Beşten küçük iki kayıt buldun.",
      "Eşitleri ekleyince altı kaydın beşine ulaşırsın.",
      "İki payı çıkar. 5/6 − 2/6 = 3/6."
    ],
    "result": "Basamak bütün örneğin yarısı kadar yükselir."
  },
  "misconceptions": [
    {
      "myth": "Aynı süreyi iki kez görmek tek ziyaret sayılır.",
      "truth": "Her satır bir kişi. Aynı süre, basamağın yüksekliğine iki kişinin katkı yapmasını sağlar. Dört ile beş arasında yeni ziyaret süresi bulunmuyor. Payda ve sayım aynı kalır."
    },
    {
      "myth": "Eşikten büyük süreler de birikimli payın payına yazılır.",
      "truth": "Bu basamaklar altı gözleme aittir. Yeni bir ziyaretçinin dört dakika içinde işlem görme şansını değerlendirmek istiyorsan gişenin hangi saatlerde gözlendiğini de sor. Kapalı saatlerde hiç kayıt olmaması sıfır bekleme anlamına gelmez."
    }
  ],
  "glossary": [
    {
      "term": "Eşik",
      "definition": "Süreleri dahil etmekte kullanılan üst sınır."
    },
    {
      "term": "Birikimli pay",
      "definition": "Eşiği aşmayan gözlem sayısının bütün gözlemlere oranı."
    },
    {
      "term": "Basamak",
      "definition": "Eşik bir gözlem değerini geçtiğinde paydaki artış."
    },
    {
      "term": "Gözlem",
      "definition": "Bir zaman, kişi veya nesne için veri kümesine yazılan tek kayıt."
    },
    {
      "term": "Özet ölçü",
      "definition": "Bir listeden seçilmiş bir özelliği tek sayıyla ifade eden değer."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bekleme eşiğini puana, sonra yeniden bekleme süresine çevir. Bu kez soruyu tersinden sor: ziyaretçilerin en az yarısının işini bitirdiği ilk dakika hangisidir? Birikimli eğrinin tersinden okunması, yüzdelikler için bir tanım verir."
    ],
    "topics": [
      "Eşik",
      "Birikimli pay",
      "Basamak"
    ]
  },
  "quiz": [
    {
      "question": "İki gözlem arasında neden yatay çizgi var?",
      "options": [
        "Sayım yeni kayıt almadı",
        "O aralıkta süre ölçülemiyor",
        "Bütün gözlemler eşit"
      ],
      "answer": 0,
      "explanation": "Eşiği değiştirmek, yeni bir gözlem aşılana ya da eşitlik sağlanana kadar payı değiştirmez."
    },
    {
      "question": "Hangi iki eşik aynı birikimli payı verir?",
      "options": [
        "9 ve 10 dakika",
        "4 ve 5 dakika",
        "3 ve 4 dakika"
      ],
      "answer": 1,
      "explanation": "Dört ile beş arasında yeni ziyaret süresi bulunmuyor. Payda ve sayım aynı kalır."
    },
    {
      "question": "En uzun sürenin ötesinde pay kaçtır?",
      "options": [
        "Yüzde elli",
        "Yüzde sıfır",
        "Yüzde yüz"
      ],
      "answer": 2,
      "explanation": "On dakikadan sonra altı kaydın her biri eşik altında kalır."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Eşik ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım",
      "why": "Birikimli pay yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/ecdf.html",
      "title": "R · Empirical Cumulative Distribution Function",
      "note": "Görgül dağılımın basamaklarını ve eşit değerlerin sayımını açıklar."
    },
    {
      "url": "https://stat.ethz.ch/R-manual/R-devel/library/stats/html/quantile.html",
      "title": "R · Sample Quantiles",
      "note": "Sıra değerlerinden çeyreklik ve yüzdelik üretme yöntemlerini karşılaştırır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir sözcük değişince sayım neden üç kişi artıyor?",
    "intro": "Gişede bekleme hedefi beş dakika. Tam beş dakikada bilet alan üç kişi var. Yönetim raporuna bu üç kişiyi katıp katmayacağını hangi ifade belirler?",
    "lens": "Kapı dörde vardığında aynı konumdaki iki boncuğun rengini izle. Kapı yediye kadar ilerlerse sayı ne zaman yeniden değişir?",
    "practice": "Kapının kuralını seç",
    "takeaway": "Görgül dağılım fonksiyonu seçilen değere eşit veya ondan küçük gözlemlerin payını verir. Bir basamağın yüksekliği o değerin kaç kez tekrarlandığını gösterir."
  },
  "moments": {
    "10 birim": {
      "at": 500,
      "question": "Kapı beşi gösterdiğinde iki tane dört de içeri girdi mi?",
      "description": "İki tane dört ve bir tane iki içeride. Altı kaydın üçü sayıldı."
    },
    "4 birim": {
      "at": 500,
      "question": "Kapı ikinci birime geldiğinde sınıra değen boncuk sayılıyor mu?",
      "description": "İlk boncuk sınırın tam üzerinde. Eşitlik dahil olduğu için pay 1/6 oldu."
    }
  }
};
