window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["lorenz-egrisi-ve-gini"] = {
  "predict": "Son pul da yerine ulaştığında gelir sırasının başındaki iki kişinin toplamı kaç pul olacak? Eğrinin orta noktası nerede kalacak?",
  "transfer": {
    "prompt": "Bir kasabada herkesin geliri tam iki katına çıktı. En düşük ve en yüksek gelir arasındaki para farkı büyüdü. Lorenz eğrisi ve Gini katsayısı da değişir mi?",
    "answer": "Her grubun toplam geliri ile kasabanın toplam geliri aynı oranda artar. Dolayısıyla grupların gelir payları korunur. Lorenz eğrisi yerinde kalır ve ondan hesaplanan Gini katsayısı da aynı çıkar."
  },
  "slug": "lorenz-egrisi-ve-gini",
  "title": "Lorenz Eğrisi ve Gini Katsayısı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yüz pul, dört kişi ve iki ayrı paylaşım. Bir pulu elden ele taşı, alt yarının payını Lorenz eğrisinde bul ve aradaki alanı Gini katsayısıyla ölç.",
  "hook": "Dört kişiye yüz pul dağıttın. Birinden beş pul alıp ötekine verdin. Ortalama yerinden oynamadı. Bu değişimin izini hangi çizgide bulabilirsin?",
  "bigIdea": "Lorenz eğrisi, en az geliri olandan başlayarak bir grubun toplam gelirin ne kadarını aldığını gösterir. Eşitlik doğrusu ile eğri arasındaki alan daraldıkça Gini küçülür. Ortalama bu değişimi tek başına gösteremez.",
  "story": [
    "Kooperatifin yıllık raporunda tek satır var. Kişi başına 25 pul. Masada dört üye oturuyor. İlk üyenin önünde 10, yanındakilerin önünde 25’er, sonuncunun önünde 40 pul görüyorsun. İlk ikisinin pullarını aynı kaba koy. Üyelerin yarısını saydın. Gelirin de yarısını topladın mı?",
    "En sağdan beş pul alıp soldaki ilk üyeye ver. Yanındaki ikinci üyenin önünde yine 25 pul var. Buna rağmen grafikte ikinci kişiye geldiğinde işaretin yukarı çıktığını görüyorsun. Çünkü o nokta ilk iki üyenin toplamını gösteriyor. Bir de son noktayı izle. Yüz pulun tamamını sayınca aktarımın izi orada kayboluyor."
  ],
  "core": [
    {
      "heading": "Nüfusun yarısı, gelirin ne kadarı?",
      "body": "Gelirleri küçükten büyüğe diz. Yatayda her kişi için dörtte bir adım ilerle. Düşeyde o kişinin gelir payı kadar yüksel. Başlangıç dağılımında önce %10’a, sonra %35’e, sonra %60’a ve son olarak %100’e ulaşırsın."
    },
    {
      "heading": "Alan nasıl bir sayıya dönüşür?",
      "body": "Tam eşitlikte nüfusun her dilimi kendi büyüklüğü kadar gelir alır. Bu doğrunun altında bir üçgen vardır. Eğriyle doğru arasındaki alanı bu üçgenin alanına bölünce Gini katsayısını elde edersin. Tam eşitlikte aradaki alan sıfırdır."
    },
    {
      "heading": "Bir aktarımın üç izi",
      "body": "En yüksek gelirden en düşüğe bir pul verdiğinde ilk üç birikimli toplamın her biri bir artar. Son toplam değişmez. Bu kural burada ilk üye ile son üye yer değiştirmediği için geçerli. Sıra değişirse önce kişileri yeniden dizmen gerekir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Karşılaştırmayı aç</a>. Animasyondaki iki örneği yan yana getir. Her pul bir gelir birimi. Önce nüfusun %50’sini gösteren satırı, sonra iki Gini değerini oku.",
    "experiments": [
      {
        "title": "En yüksek gelirden en düşüğe aktarım · 0 birim",
        "predict": "Hiç pul taşımadan alt yarının açığını kaç pul bulursun?",
        "do": "Aktarımı sıfıra indir ve karşılaştırma için sabitle. İlk iki üyeyi birlikte say.",
        "observe": "İlk iki üye 35 pul alıyor. Eşit paylaşımda ikisine birlikte 50 pul düşerdi.",
        "explain": "Aradaki 15 pul orta noktadaki farktır. Gini hesabı eğrinin diğer noktalarını da içerir."
      },
      {
        "title": "En yüksek gelirden en düşüğe aktarım · 5 birim",
        "predict": "Beş pul aktarınca nüfusun ilk dörtte üçünün payı değişecek mi?",
        "do": "Aktarımı 5 yap. Nüfusun %75’i satırını aktarım yapılmayan örnekle karşılaştır.",
        "observe": "İlk üç üyenin payı %60’tan %65’e çıktı. Son üyenin önünde 35 pul kaldı.",
        "explain": "Beş pul ilk üç kişinin dışından geldi. Üçünün kendi arasında aktarım yapsaydın bu toplam korunurdu."
      },
      {
        "title": "En yüksek gelirden en düşüğe aktarım · 15 birim",
        "predict": "Eğriyi eşitlik doğrusunun üstüne getirmek için kaç pul gerekir?",
        "do": "Ayarı 15’e çıkar. Dört satırdaki gelir paylarını nüfus yüzdeleriyle karşılaştır.",
        "observe": "Birikimli paylar %25, %50, %75 ve %100 oldu. İki çizgi üst üste bindi.",
        "explain": "Dört kişi de 25 pul alıyor. Doğruyla eğri arasındaki alan kalmayınca Gini sıfır olur."
      }
    ]
  },
  "wow": [
    {
      "title": "Yalnız bir pul",
      "body": "Bir pul sağdan sola geçtiğinde en az kazanan kişinin geliri onda bir artar. Aynı pul en çok kazanan kişinin ilk gelirinin kırkta biridir."
    },
    {
      "title": "Ortası aynı, şekli ayrı",
      "body": "10, 30, 30, 30 dağılımını 15, 25, 25, 35 ile karşılaştır. İlk iki kişi ikisinde de 40 pul alır. İlk ve üçüncü noktalar ise farklıdır."
    },
    {
      "title": "Dört kişilik sınır",
      "body": "Dört kişiden biri yüz pulun hepsini alsaydı eğri son çeyreğe kadar yatay kalırdı. Bu dersteki hesapla Gini 0,75 olurdu. Kişi sayısı burada önemlidir."
    }
  ],
  "worked": {
    "title": "Boyalı alanı dört dilimde ölç",
    "prompt": "Beş pul aktarınca eğrinin köşeleri %0, %15, %40, %65 ve %100’de. Gini’yi bu beş noktadan nasıl hesaplarsın?",
    "steps": [
      "Eşitlik çizgisinin yüksekliklerinden bu payları çıkar. Farklar 0, 10, 10, 10 ve 0 yüzde puanı.",
      "Dört eşit dilimin her birinde iki uçtaki farkların ortalamasını al. Yükseklikler 5, 10, 10 ve 5 puan.",
      "Her dilim genişliğin dörtte biri. Alanın tüm kareye oranı (5 + 10 + 10 + 5) / 400 = 0,075.",
      "Eşitlik doğrusunun altındaki üçgen karenin yarısını kaplar. 0,075’i 0,5’e böl."
    ],
    "result": "Gini 0,15 çıkar. Katsayı alanların oranıdır. En düşük gelirli kişinin payıyla aynı çıkması bu örneğe özgüdür."
  },
  "misconceptions": [
    {
      "myth": "Aynı ortalama aynı dağılım demektir.",
      "truth": "Dört üyenin toplamı sabitken paylar değişebilir. Düşük gelirli iki üyeyi birlikte izlemek bu farkı görünür kılar."
    },
    {
      "myth": "Gini katsayısı zenginlik miktarını verir.",
      "truth": "Tüm gelirleri aynı pozitif sayı ile çarpmak gelir paylarını ve katsayıyı korur."
    }
  ],
  "glossary": [
    {
      "term": "Lorenz eğrisi",
      "definition": "Birikimli nüfus payına karşı birikimli gelir payının izi."
    },
    {
      "term": "Gini katsayısı",
      "definition": "Eşitlik doğrusu ile Lorenz eğrisi arasındaki alanın eşitlik doğrusu altındaki alana oranı."
    },
    {
      "term": "Birikimli pay",
      "definition": "Sıralı grupların bir noktaya kadar toplanan payı."
    },
    {
      "term": "Aktarım",
      "definition": "Bir kişinin gelirinden başka bir kişiye geçen tutar."
    },
    {
      "term": "Tam eşitlik",
      "definition": "Eşit ağırlıkta her kişinin aynı gelire sahip olması."
    }
  ],
  "bridge": {
    "body": "İki mahallenin gelirlerini birleştirmeden önce kişi ağırlıklarını ve gelir tanımını eşleştir. Ortalamaları aynı olan iki grubun alt yarısına düşen payı ayrıca raporla.",
    "topics": [
      "Lorenz eğrisi",
      "Gini katsayısı",
      "Birikimli pay"
    ]
  },
  "quiz": [
    {
      "question": "Gelirler 10, 25, 25, 40 iken eğrinin nüfusun yarısına denk gelen yüksekliği nedir?",
      "options": [
        "%25",
        "%35",
        "%50"
      ],
      "answer": 1,
      "explanation": "İlk iki kişiyi toplarsın. 10 + 25 = 35 pul, yüz pulun %35’i."
    },
    {
      "question": "Aktarım sırasında eğrinin sağ ucu neden sabit kalır?",
      "options": [
        "Bütün gelirler hesaba katılmıştır.",
        "Son kişinin geliri değişmemiştir.",
        "Orta nokta sabittir."
      ],
      "answer": 0,
      "explanation": "En yüksek gelir de eklendiğinde bütün nüfusla birlikte bütün geliri kapsarsın."
    },
    {
      "question": "20, 20, 30, 30 paylaşımında ilk iki üyenin toplamı 40. Bu tek bilgi neyi belirler?",
      "options": [
        "Gini katsayısını",
        "En yüksek geliri",
        "Eğrinin orta noktasını"
      ],
      "answer": 2,
      "explanation": "Örneğin 15, 25, 25, 35 paylaşımının da orta noktası %40’tır. Diğer noktalara ayrıca bakmak gerekir."
    }
  ],
  "next": [
    {
      "href": "yoksulluk-acigi.html",
      "title": "Yoksulluk Sınırı ve Açık Endeksi",
      "why": "Eşik altında aynı sayıda hane kalırken yoksulluk açığı azalabilir mi?"
    },
    {
      "href": "esdeger-hane-geliri.html",
      "title": "Hane Büyüklüğü ve Eşdeğer Gelir",
      "why": "Aynı hanede bir odanın ve bir mutfağın paylaşılması gelir karşılaştırmasını nasıl etkiler?"
    }
  ],
  "sources": [
    {
      "title": "Dünya Bankası · Gini tanımı",
      "url": "https://databank.worldbank.org/metadataglossary/world-development-indicators/series/SI.POV.GINI",
      "note": "Lorenz eğrisindeki birikimli paylar ile Gini katsayısı arasındaki ilişkiyi tanımlar."
    },
    {
      "title": "Dünya Bankası · Yoksulluk ve eşitsizlik göstergeleri",
      "url": "https://datatopics.worldbank.org/world-development-indicators/themes/poverty-and-inequality.html",
      "note": "Aynı gelir ortalamasını taşıyan dağılımları karşılaştırırken hangi göstergelerin birlikte okunacağını gösterir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "5 pul": {
      "at": 780,
      "question": "Son pul ulaştığında alt yarı ile eşit paylaşım arasında kaç pul kaldı?",
      "description": "İlk iki yığında 15 ve 25 pul var. Orta nokta %40’ta, eşitlik doğrusu aynı yerde %50’de."
    },
    "15 pul": {
      "at": 900,
      "question": "Bütün yığınlar eşitlenince hangi iki çizgi üst üste geldi?",
      "description": "Her üye 25 pul aldı. Yeni eğri kesikli köşegeni kaplıyor. Alttaki soluk çizgi önceki dağılımı gösteriyor."
    }
  }
};
