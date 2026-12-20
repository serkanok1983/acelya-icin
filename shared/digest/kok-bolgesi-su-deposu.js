window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kok-bolgesi-su-deposu"] = {
  "predict": "Hangi parselde kaç milimetre su köklerin erişiminde kalacak? Yağmurun ne kadarı alt katmana geçecek?",
  "transfer": {
    "prompt": "Yağış 40 mm, bitkinin kullanımı 10 mm. Akşam yağan yağmurun tamamı köklerde kalır mı?",
    "answer": "Akşam depoda 35 mm su olur. Sadece 25 mm boş yer kaldığından yağmurun 15 mm’si derine sızar."
  },
  "slug": "kok-bolgesi-su-deposu",
  "title": "Kök Bölgesinin Su Deposu",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı tarlaya aynı yağmur akşam yağınca köklerde daha çok su kalabilir mi? Kullanımı 10 mm’de tut. Yağışı 10, 20 ve 30 mm yapıp iki parseli karşılaştır.",
  "hook": "Aynı tarlaya aynı yağmur akşam yağınca köklerde daha çok su kalabilir mi? Bir tarlada gün başında 45 milimetre su var. Köklerin erişebildiği bölüm en çok 60 milimetre tutuyor. Yağmur sabah yağarsa toprağın boş yeriyle akşam yağarsa bulacağı boşluk aynı mı?",
  "bigIdea": "Kök bölgesi dolunca fazlalık derine sızar. Bitkilerin önceden kullandığı su depoda yer açar. Aynı yağışın ne kadarının kalacağı bu yüzden olayların sırasına bağlıdır.",
  "story": [
    "Bir bahçıvan aynı bitkiyi iki eş parsele ekiyor. Birine dün su vermiş, ötekini sulamamış. Bugün yağmur başlıyor. Bahçıvanın merak ettiği, iki tarlaya ne kadar su düştüğünden çok, bitkilerin bu yağmurun ne kadarından yararlanabileceği.",
    "Köklerin erişebildiği toprak katmanını bir depo gibi düşün. İki parselde de kullanılabilir suyun üst sınırı 60 mm. Başlangıçta kuru dediğimiz parselde bile 15 mm su var. Dünkü sulamanın ardından nemli parselde 45 mm kalmış. Her iki depoya da 15 mm ekleyince hangisinde yer kalıyor?",
    "Şimdi bir damlayı daha izle. Kuru başlayan parsel onu tutabilecek durumda. Nemli başlayanda ise modelin çizdiği sınıra gelmiş olmalısın. O damlayı da saymak istiyorsan bakışını köklerin altına çevir. Suyun hikâyesi kök bölgesinden çıktığı anda bitmiyor."
  ],
  "core": [
    {
      "heading": "Yağmura yer açan fark",
      "body": "Kök bölgesi, bitkinin su alabildiği toprak katmanıdır. Hesapta buradaki kullanılabilir suyun üst sınırından başlangıç miktarını çıkar. Elde ettiğin fark, yağmurun bu katmanda tutulabilecek en büyük kısmı. Örneğin 45 mm suyu olan bir parselde 15 mm daha tutabilirsin.",
      "formula": "Boş yer = 60 mm − başlangıçtaki kullanılabilir su"
    },
    {
      "heading": "Kalan suyla eklenen suyu ayır",
      "body": "Gün sonunda 60 mm su görmen, o gün 60 mm yağmur tutulduğu anlamına gelmez. Yağmurun katkısını bulmak için son miktardan başlangıç değerini çıkar. Yağıştan geriye kalan kısmı model alt katmana geçiriyor.",
      "formula": "Derine geçen = yağış − kök bölgesindeki artış"
    },
    {
      "heading": "Cetvel toprakta neyi ölçer?",
      "body": "Bir metrekarede bir litre suyu düz bir tabaka hâlinde yaydığında kalınlığı 1 mm olur. Çizimdeki cetvel de dağınık gözeneklerde bulunan suyu böyle bir tabakaya çeviriyor. Kökün uzunluğunu ya da ıslanan toprağın gerçek derinliğini bu cetvelden okuyamazsın."
    },
    {
      "heading": "Milimetreyi biriktir",
      "body": "Su derinlikleri aynı yüzey alanına göre veriliyor. Bir milimetre su bir metrekarede bir litredir. Başlangıçtaki suyla yağışı topla. Bitkinin kullandığını ve alttan sızanı çıkar. Sızan su bu hesapta köklerin erişebildiği bölümden çıkmış sayılıyor.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Yağmur ölçeri tersinden oku</strong>",
        "Yağmurdan önce 35 mm su bulunan bir parselin kapasitesi 60 mm. Olay sonunda alt katmana 12 mm geçtiğini ölçtün. Başka kayıp yoksa kaç milimetre yağmur yağmıştır?",
        "Alt katmana su geçtiği için önce deponun dolduğunu biliyorsun.",
        "İlk 60 − 35 = 25 mm, başlangıçtaki boşluğu doldurdu.",
        "Aşağıda bulduğun 12 mm’yi ekle. Toplam yağış 25 + 12 = 37 mm.",
        "Denetlemek için başlangıç suyuyla yağışı topla. 35 + 37 = 72 mm, son ölçümdeki 60 mm ile alttaki 12 mm’nin toplamına eşit."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#kok-yagis\">Yağmuru gün içinde kaydır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Yağmuru gün içinde kaydır",
        "id": "deney-kok-yagis",
        "predict": "Yağmur sabah yerine akşam yağarsa kökler için gün sonunda kaç milimetre fazla su kalır?",
        "do": "Kullanımı 10 mm’de tut. Yağışı 10, 20 ve 30 mm yapıp iki parseli karşılaştır.",
        "observe": "İlkinde fark yok. Sonra akşam yağışıyla beş ve on milimetre daha çok su kalır.",
        "explain": "Her iki durumda da yağış tek seferde düşüyor. Yüzey akışını ve diğer kayıpları dışarıda bıraktık."
      },
      {
        "title": "Yağmurdan önce ne kadar yer var?",
        "predict": "Kuru başlayan parsel ötekinden ne kadar fazla yağmur tutabilir?",
        "do": "Yağışı 0 mm seç. İki parselin gösterdiği miktarı ayrı ayrı 60 mm’den çıkar.",
        "observe": "Solda 15 mm su ve 45 mm boş yer, sağda 45 mm su ve 15 mm boş yer var.",
        "explain": "Kuru parselde 30 mm daha fazla yer var. Bu farkın tamamını kullanmak için yağmurun da yeterince uzun sürmesi gerekir.",
        "id": "deney-yagistan-once"
      },
      {
        "title": "Köklerin altında biriken su",
        "predict": "Yağış 30 mm olursa sağdaki köklerin altına kaç milimetre geçer?",
        "do": "Sürgüyü 30 mm’ye taşı. Her parselde yağmurdan önceki suyla 30 mm’yi topla ve ekrandaki son miktarı çıkar.",
        "observe": "Solda 15 + 30 − 45 = 0 mm, sağda 45 + 30 − 60 = 15 mm bulursun.",
        "explain": "Nemli toprağın kullanabileceği 15 mm boşluk ilk yarıda doluyor. İkinci yarıda gelen suyun tümü bu modelde aşağı geçiyor.",
        "id": "deney-depoda-kalan-ve-tasan"
      },
      {
        "title": "Üstten aynı, alttan farklı",
        "predict": "İki parselde aynı miktarda su kalınca alttaki kaplar da eşit dolar mı?",
        "do": "Yağışı 60 mm yap. İki son miktarı karşılaştır. Her birinin ne kadar arttığını hesapla.",
        "observe": "İki parselde de 60 mm kaldı. Ancak solda artış 45 mm, sağda yalnız 15 mm.",
        "explain": "Bu kez soldan 15 mm, sağdan 45 mm süzülmüş olmalı. Köklerdeki son ölçüm, yağmurdan önceki farkı tek başına gösteremiyor.",
        "id": "deney-iki-dolu-depo"
      }
    ]
  },
  "wow": [
    {
      "title": "Dolu ama sızdırmıyor",
      "body": "Tam 15 mm yağış nemli parseldeki son boşluğu doldurur. Sınırda durursan altta hiç su bulamazsın. Fazlalık ancak sınırı aştığında başlar."
    },
    {
      "title": "İki ölçüm arasındaki eşik",
      "body": "Sürgüdeki 10 ve 20 mm işaretleri arasında tam dolma anı saklı. Başlangıçta 45 mm su varsa bu eşiği iki işaretin tam ortasında bulabilirsin."
    },
    {
      "title": "Bir milimetre, bin litre",
      "body": "1.000 m² büyüklüğünde bir parselin her metrekaresindeki kullanılabilir su 1 mm artarsa kök bölgesindeki toplam artış 1.000 litre olur."
    }
  ],
  "worked": {
    "title": "Gün sonunda beş milimetre",
    "prompt": "Bitki 10 mm kullanıyor, yağmur 20 mm getiriyor. Gün başındaki 45 mm suya iki sırada ne olur?",
    "steps": [
      "Sabah yağarsa 45 + 20 = 65 mm eder. Bunun 5 mm’si derine geçer.",
      "Kalan 60 mm’den 10 mm kullanılır. Gün 50 mm ile biter.",
      "Akşam yağarsa önce 10 mm kullanılır. Kalan 35 mm’ye 20 mm eklenir."
    ],
    "result": "Akşam yağışında 55 mm su kaldı. Aradaki 5 mm fark sabahın sızıntısına eşit."
  },
  "misconceptions": [
    {
      "myth": "Toprak su deposu yağmurla sınırsız büyür.",
      "truth": "Modelde belirli kök derinliğinin tutabildiği kullanılabilir suyun bir üst sınırı vardır."
    },
    {
      "myth": "Aynı son nem aynı su geçmişini gösterir.",
      "truth": "Başlangıçta nemli olan parsel daha erken doyabilir ve alttaki katmana daha çok su bırakabilir."
    }
  ],
  "glossary": [
    {
      "term": "Kök bölgesi",
      "definition": "Bitki köklerinin su alabildiği toprak derinliği."
    },
    {
      "term": "Kullanılabilir su",
      "definition": "Belirtilen alt ve üst nem sınırları arasında depolanan su."
    },
    {
      "term": "Derine sızma",
      "definition": "Kök bölgesinin alt sınırını aşarak aşağı geçen su."
    },
    {
      "term": "Tarla kapasitesi",
      "definition": "Fazla su süzüldükten sonra toprakta kalan nem düzeyi."
    },
    {
      "term": "Su yüksekliği",
      "definition": "Su hacminin yatay arazi alanına bölünmesiyle bulunan eşdeğer kalınlık."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Gerçek bir tarlada su yavaş süzülebilir. Yağıştan hemen sonra ve ertesi sabah aynı derinliklerden örnek alabilsen hangi iki gözlem, bu tek bölmeli modeldeki anında sızma varsayımını sınamana yardım ederdi?"
    ],
    "topics": [
      "Kök bölgesi",
      "Derine sızma",
      "Su yüksekliği"
    ]
  },
  "quiz": [
    {
      "question": "Yağmur her iki sırada da boşluğa sığıyorsa gün sonu farkı kaçtır?",
      "options": [
        "Sıfır",
        "Yağış miktarı kadar",
        "Günlük kullanım kadar"
      ],
      "answer": 0,
      "explanation": "Derine kaçan su yoksa iki sırada da aynı başlangıca aynı suyu ekleyip aynı kullanımı çıkarırsın."
    },
    {
      "question": "45 mm ile başlayan parselde yağış 15 mm. Alt katmana ne kadar su geçer?",
      "options": [
        "15 mm",
        "0 mm",
        "60 mm"
      ],
      "answer": 1,
      "explanation": "Toplam 60 mm. Depo tam dolunca fazladan su kalmıyor."
    },
    {
      "question": "İki parselin de sonunda 60 mm suyu var. Aynı yağışta hangisinden daha çok su sızdı?",
      "options": [
        "İkisinden eşit",
        "Kuru başlayandan",
        "Nemli başlayandan"
      ],
      "answer": 2,
      "explanation": "Nemli başlayanda daha az yer vardı. Aynı yağışın daha büyük kısmı derine geçti."
    }
  ],
  "next": [
    {
      "href": "fotosentez-solunum.html",
      "title": "Fotosentez ve Solunum",
      "why": "Köklerden yapraklara ulaşan suyla yaprağın gaz alışverişinin nasıl ilişkilendiğini düşün."
    },
    {
      "href": "iklim-ve-sera-etkisi.html",
      "title": "İklim ve Sera Etkisi",
      "why": "Günlük yağmur hesabından bir mevsimin su bilançosuna geçerken buharlaşmayı da hesaba kat."
    }
  ],
  "sources": [
    {
      "title": "FAO 56 · Kök bölgesinde su dengesi",
      "url": "https://www.fao.org/4/X0490E/x0490e0e.htm",
      "note": "Toprak suyu, kök derinliği ve su stresi varsayımlarını açıklar."
    },
    {
      "title": "FAO 56 · Bitki katsayısı yöntemi",
      "url": "https://www.fao.org/4/x0490e/x0490e0a.htm",
      "note": "Referans buharlaşma-terleme ile bitkiye özgü katsayı arasındaki ilişkiyi kurar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "30 mm": {
      "at": 500,
      "question": "Sağdaki depo tam doldu. Yağışın kalan yarısına hangi parselde yer var?",
      "description": "15 mm yağdı. Solda 30 mm, sağda 60 mm su var. Derine henüz su geçmedi."
    },
    "15 mm": {
      "at": 500,
      "question": "Sağdaki deponun son çentiğine ulaşmak için kaç milimetre daha lazım?",
      "description": "Yağış 7,5 mm’ye ulaştı. Solda 22,5 mm, sağda 52,5 mm su var."
    }
  },
  "reading": {
    "question": "Aynı tarlaya aynı yağmur akşam yağınca köklerde daha çok su kalabilir mi?",
    "intro": "Bir tarlada gün başında 45 milimetre su var. Köklerin erişebildiği bölüm en çok 60 milimetre tutuyor. Yağmur sabah yağarsa toprağın boş yeriyle akşam yağarsa bulacağı boşluk aynı mı?",
    "lens": "Yağışın sağdaki kök bölgesini doldurduğu anı ara. O andan sonra gelen suyun hangi katmana geçtiğini izle.",
    "practice": "Yağışın sırasını değiştir",
    "takeaway": "Kök bölgesi dolunca fazlalık derine sızar. Bitkilerin önceden kullandığı su depoda yer açar. Aynı yağışın ne kadarının kalacağı bu yüzden olayların sırasına bağlıdır."
  }
};
