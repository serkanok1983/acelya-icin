window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["banzhaf-oy-gucu"] = {
  "slug": "banzhaf-oy-gucu",
  "title": "Ağırlıklı Oylamada Banzhaf Gücü",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Dört oy taşıyan bir üye, üç oy taşıyan üyeden neden her kurulda daha güçlü çıkmaz?",
  "hook": "Dört oy taşıyan bir üye, üç oy taşıyan üyeden neden her kurulda daha güçlü çıkmaz?",
  "predict": "Karar eşiğini aşmak için A’nın katılımı kaç grupta belirleyici olacak?",
  "transfer": {
    "prompt": "Bir kurulda üç üyenin oy ağırlıkları 4, 3 ve 2. Karar için 5 oy gerekiyor. Dört oyu olan üye kararları diğerlerinden daha sık değiştirebilir mi?",
    "answer": "Hiçbir üye tek başına eşiği geçemez, her ikili ise geçer. Dolayısıyla her üye, öteki iki kişiden tam biri destek verdiğinde sonucu değiştirebilir. Üçünün de ikişer kritik katılımı ve eşit Banzhaf gücü vardır."
  },
  "bigIdea": "Banzhaf sayımı her üye için bu kritik geçişleri toplar. Normalize pay, üyenin kritik geçiş sayısını bütün üyelerin kritik geçiş toplamına böler. Oy miktarı aynı kalsa da gereken eşik değişince güç dağılımı değişebilir.",
  "story": [
    "Bir kurulda A dört, B üç ve C iki oy taşıyor. Karar için sabit bir kabul eşiği var. Bir üyenin gücünü okumak için onun katılmadığı her koalisyonu düşün. Katılınca kaybeden bir koalisyon kazanıyorsa o katılım kritiktir.",
    "Bu çalışma kurulun biçimsel kurallarını inceler. Kimlerin fiilen işbirliği yaptığına, toplantıya katılmadığına veya birbirinin önerisini izlediğine ilişkin veri kullanılmaz. Sayımdaki eşit durum ağırlığı gerçek siyasi tahmin değildir."
  ],
  "core": [
    {
      "heading": "Koalisyon",
      "body": "Bir öneriyi birlikte destekleyen katılımcılar kümesi. Banzhaf sayımı her üye için bu kritik geçişleri toplar. Normalize pay, üyenin kritik geçiş sayısını bütün üyelerin kritik geçiş toplamına böler. Oy miktarı aynı kalsa da gereken eşik değişince güç dağılımı değişebilir."
    },
    {
      "heading": "Kota",
      "body": "Kararın kabul edilmesi için gereken en düşük ağırlık. En küçük ikili B + C = 5 oy taşır, en büyük tekil A ise yalnız 4 oydur. Her üye diğer iki tekil koalisyondan herhangi birine katılıp onu kazandırır."
    },
    {
      "heading": "Kritik katılım",
      "body": "Kaybeden bir kümeyi kazanana dönüştüren üye eklenmesi. A ile B yalnız yedi oy taşır. Bu eşikte kazanç için üç üye de gerekir. Bu çalışma kurulun biçimsel kurallarını inceler. Kimlerin fiilen işbirliği yaptığına, toplantıya katılmadığına veya birbirinin önerisini izlediğine ilişkin veri kullanılmaz. Sayımdaki eşit durum ağırlığı gerçek siyasi tahmin değildir."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Kabul için gereken oy ayarını değiştirince “Kritik katılım sayısı” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Kabul için gereken oy · 4 oy",
        "predict": "Eşik dört iken A hangi boş koalisyonu tek başına kazandırabilir?",
        "do": "“Kabul için gereken oy” ayarını 4 oy olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A · 4 oy = 3 / B · 3 oy = 1 / C · 2 oy = 1. Toplam kritik katılım 5. A’nın normalize güç payı %60.",
        "explain": "A’nın dördüncü oya tek adımda ulaşması ona diğer üyelerde bulunmayan bir geçiş sağlar."
      },
      {
        "title": "Kabul için gereken oy · 5 oy",
        "predict": "Eşik beş iken B ile C bir araya geldiğinde A gerekli midir?",
        "do": "“Kabul için gereken oy” ayarını 5 oy olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A · 4 oy = 2 / B · 3 oy = 2 / C · 2 oy = 2. Toplam kritik katılım 6. A’nın normalize güç payı %33,3.",
        "explain": "Toplamları eşiğe eşit olduğu için A olmadan kazanırlar."
      },
      {
        "title": "Kabul için gereken oy · 8 oy",
        "predict": "Eşik sekiz iken en büyük ikilinin toplamı yeterli mi?",
        "do": "“Kabul için gereken oy” ayarını 8 oy olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A · 4 oy = 1 / B · 3 oy = 1 / C · 2 oy = 1. Toplam kritik katılım 3. A’nın normalize güç payı %33,3.",
        "explain": "A ile B yalnız yedi oy taşır. Bu eşikte kazanç için üç üye de gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Kritik katılım",
      "body": "Eşik dört iken A hangi boş koalisyonu tek başına kazandırabilir? A’nın dördüncü oya tek adımda ulaşması ona diğer üyelerde bulunmayan bir geçiş sağlar. Toplam kritik katılım 5. A’nın normalize güç payı %60."
    },
    {
      "title": "Normalize güç",
      "body": "Eşik beş iken B ile C bir araya geldiğinde A gerekli midir? Toplamları eşiğe eşit olduğu için A olmadan kazanırlar. Toplam kritik katılım 6. A’nın normalize güç payı %33,3."
    },
    {
      "title": "Ağırlıklı oy",
      "body": "Eşik sekiz iken en büyük ikilinin toplamı yeterli mi? A ile B yalnız yedi oy taşır. Bu eşikte kazanç için üç üye de gerekir. Toplam kritik katılım 3. A’nın normalize güç payı %33,3."
    }
  ],
  "worked": {
    "prompt": "Eşik beş olduğunda kararın kabulü için herhangi iki üyenin birlikte oy vermesi yeterli mi?",
    "steps": [
      "En küçük ikili B + C = 5 oy taşır, en büyük tekil A ise yalnız 4 oydur.",
      "Her üye diğer iki tekil koalisyondan herhangi birine katılıp onu kazandırır."
    ],
    "result": "Her birinin iki kritik katılımı vardır. A daha çok oy taşısa da normalize güçler üçte birdir."
  },
  "misconceptions": [
    {
      "myth": "Dört oy her eşikte üç oydan daha yüksek güç verir.",
      "truth": "Beş kotasında herhangi iki üye yeterlidir ve üç farklı ağırlık aynı kritik sayıya sahip olur."
    },
    {
      "myth": "Katılan her üye kritik sayılır.",
      "truth": "Koalisyon zaten kazanıyorsa o katılım geçiş yaratmaz."
    }
  ],
  "glossary": [
    {
      "term": "Koalisyon",
      "definition": "Bir öneriyi birlikte destekleyen katılımcılar kümesi."
    },
    {
      "term": "Kota",
      "definition": "Kararın kabul edilmesi için gereken en düşük ağırlık."
    },
    {
      "term": "Kritik katılım",
      "definition": "Kaybeden bir kümeyi kazanana dönüştüren üye eklenmesi."
    },
    {
      "term": "Normalize güç",
      "definition": "Üyenin kritik sayısının tüm kritik sayıların toplamına oranı."
    },
    {
      "term": "Ağırlıklı oy",
      "definition": "Üyelere farklı oy ağırlıkları tanıyan karar kuralı."
    }
  ],
  "bridge": {
    "body": "Bir kurulun karar eşiğini artırmadan önce küçük üyelerin kritik olduğu koalisyonları yaz. Üye sayısı ve oy payı sabitken güçteki değişimi göster.",
    "topics": [
      "Koalisyon",
      "Kota",
      "Kritik katılım"
    ]
  },
  "quiz": [
    {
      "question": "Kabul için gereken oy → 4 oy. “A · 4 oy” satırında hangi değeri bulursun?",
      "options": [
        "2 kritik katılım",
        "1 kritik katılım",
        "3 kritik katılım"
      ],
      "answer": 2,
      "explanation": "A’nın dördüncü oya tek adımda ulaşması ona diğer üyelerde bulunmayan bir geçiş sağlar. Toplam kritik katılım 5. A’nın normalize güç payı %60."
    },
    {
      "question": "Ağırlıklı Oylamada Banzhaf Gücü örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Dört oy her eşikte üç oydan daha yüksek güç verir.",
        "Katılan her üye kritik sayılır.",
        "Beş kotasında herhangi iki üye yeterlidir ve üç farklı ağırlık aynı kritik sayıya sahip olur."
      ],
      "answer": 2,
      "explanation": "Beş kotasında herhangi iki üye yeterlidir ve üç farklı ağırlık aynı kritik sayıya sahip olur. Bu çalışma kurulun biçimsel kurallarını inceler. Kimlerin fiilen işbirliği yaptığına, toplantıya katılmadığına veya birbirinin önerisini izlediğine ilişkin veri kullanılmaz. Sayımdaki eşit durum ağırlığı gerçek siyasi tahmin değildir."
    },
    {
      "question": "Kabul için gereken oy → 8 oy. “A · 4 oy” satırında hangi değeri bulursun?",
      "options": [
        "1 kritik katılım",
        "3 kritik katılım",
        "2 kritik katılım"
      ],
      "answer": 0,
      "explanation": "A ile B yalnız yedi oy taşır. Bu eşikte kazanç için üç üye de gerekir. Toplam kritik katılım 3. A’nın normalize güç payı %33,3."
    }
  ],
  "next": [
    {
      "href": "en-buyuk-kalan-yontemi.html",
      "title": "Tam Sayılı Temsilde En Büyük Kalan",
      "why": "Kotalar kesirli, sandalyeler tam sayılı olduğunda temsil toplamını nasıl korursun?"
    },
    {
      "href": "shapley-ile-maliyet-paylasimi.html",
      "title": "Ortak Maliyeti Shapley Değeriyle Paylaşmak",
      "why": "İki kütüphane tek bir depo kurarken ortak maliyeti katılma sırasından bağımsız nasıl paylaşabilir?"
    }
  ],
  "sources": [
    {
      "title": "Nebraska Üniversitesi · Banzhaf güç endeksi",
      "url": "https://mathbooks.unl.edu/Contemporary/sec-8-1-banzhaf.html",
      "note": "Kabul edilmeyen bir koalisyonu kabul sınırına taşıyan kritik seçmeni tanımlar."
    },
    {
      "title": "Princeton · Ağırlıklı oylama deneyi",
      "url": "https://web.math.princeton.edu/math_alive/Voting/Lab2/Weighted.html",
      "note": "Oy ağırlığını ve koalisyon içindeki kritik rolü değişen örneklerle karşılaştırır."
    }
  ],
  "revision": "Aralık 2026"
};
