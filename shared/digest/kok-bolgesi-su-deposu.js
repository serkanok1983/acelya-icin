window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kok-bolgesi-su-deposu"] = {
  "predict": "Hangi parselde kaç milimetre su köklerin erişiminde kalacak? Yağmurun ne kadarı alt katmana geçecek?",
  "transfer": {
    "prompt": "En çok 40 mm su tutan kök bölgesinde 30 mm su var. Bitkiler gün içinde 8 mm kullanıyor. 15 mm yağış sabah düşerse mi, akşam düşerse mi gün sonunda daha çok su kalır?",
    "answer": "Sabah yağarsa 5 mm aşağı sızar ve kullanımın ardından 32 mm kalır. Akşam yağarsa önce 22 mm’ye düşen depoda yağmurun tamamına yer vardır. Son miktar 37 mm olur."
  },
  "slug": "kok-bolgesi-su-deposu",
  "title": "Kök Bölgesinin Su Deposu",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki tarlaya aynı yağmur yağıyor. Köklerin kullanabileceği suyu hesapla ve hangi tarlada ne kadar suyun derine sızdığını bul.",
  "hook": "Sağanak bitince iki komşu tarlaya bakıyorsun. Yağmur ölçerler aynı değeri gösteriyor. Oysa köklerin altına koyduğun kaplardan yalnız birine su damlamış. Bunun için toprağın farklı olması şart mı?",
  "bigIdea": "Yağmurdan önce kök bölgesinde ne kadar su olduğunu bilirsen yeni suya ne kadar yer kaldığını bulabilirsin. Bu modelde yağmur boşluğu doldurur. Artanı köklerin altına geçer.",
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
    }
  ],
  "lab": {
    "intro": "<a href='#karsilastirma'>İki parseli karşılaştır</a>. Önce hangi parselin daha erken dolacağını kestir. Sürgüyle yağışı değiştirirken başlangıç miktarlarını bir kenara yaz. Grafiği açtığında yataya yaklaşan kısma dikkat et.",
    "experiments": [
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
    "title": "Yağmur ölçeri tersinden oku",
    "prompt": "Yağmurdan önce 35 mm su bulunan bir parselin kapasitesi 60 mm. Olay sonunda alt katmana 12 mm geçtiğini ölçtün. Başka kayıp yoksa kaç milimetre yağmur yağmıştır?",
    "steps": [
      "Alt katmana su geçtiği için önce deponun dolduğunu biliyorsun.",
      "İlk 60 − 35 = 25 mm, başlangıçtaki boşluğu doldurdu.",
      "Aşağıda bulduğun 12 mm’yi ekle. Toplam yağış 25 + 12 = 37 mm."
    ],
    "result": "Denetlemek için başlangıç suyuyla yağışı topla. 35 + 37 = 72 mm, son ölçümdeki 60 mm ile alttaki 12 mm’nin toplamına eşit."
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
      "question": "Başlangıçta 15 mm su bulunan parsel 20 mm yağış alırsa ne kadar su tutmuş olur?",
      "options": [
        "20 mm yeni su",
        "35 mm yeni su",
        "45 mm yeni su"
      ],
      "answer": 0,
      "explanation": "Kapasiteye kadar 45 mm yer var. Yağışın 20 mm’si de tutulur ve toplam 35 mm olur."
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
  }
};
