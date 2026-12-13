window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["shapley-ile-maliyet-paylasimi"] = {
  "slug": "shapley-ile-maliyet-paylasimi",
  "title": "Ortak Maliyeti Shapley Değeriyle Paylaşmak",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki kütüphane tek bir depo kurarken ortak maliyeti katılma sırasından bağımsız nasıl paylaşabilir?",
  "hook": "İki kütüphane tek bir depo kurarken ortak maliyeti katılma sırasından bağımsız nasıl paylaşabilir?",
  "predict": "Ortak depo için A’nın iki sıradaki ek maliyetinin ortalaması kaç olacak?",
  "transfer": {
    "prompt": "Bir sergi için Deniz tek başına 90, Ece tek başına 50 birime araç kiralayabiliyor. Birlikte tek araç 100 birim tutuyor. İki olası katılım sırasını eşit ağırlıkla sayarsan Deniz ne öder?",
    "answer": "Deniz önce katılırsa maliyeti 90 birim artırır. Ece’den sonra katılırsa 50 birimlik gider 100’e çıktığı için Deniz’in katkısı 50 birim olur. İki katkının ortalaması 70 birimdir, kalan 30 birimi Ece öder."
  },
  "bigIdea": "İki katılımcı için Shapley payı, iki olası giriş sırasındaki marjinal maliyetlerin aritmetik ortalamasıdır. Her sırada ek maliyetler ortak toplamı verdiğinden ortalama paylar da hiçbir kalem açıkta bırakmaz.",
  "story": [
    "A kütüphanesi tek başına 60, B tek başına 40 birime depo kurabiliyor. Ortak deponun maliyetini seç. Bir kurum ilk katılırsa kendi başına kurulum maliyetini, ikinci katılırsa ortak maliyete eklediği farkı getirir.",
    "Burada boş koalisyonun maliyeti sıfır ve iki katılım sırası eşit ağırlıklıdır. Paylaşım kuralı kullanım yoğunluğunu, katılımcıların bütçesini veya tarafların gerçekte hangi anlaşmayı kabul edeceğini tek başına belirlemez."
  ],
  "core": [
    {
      "heading": "Koalisyon",
      "body": "Birlikte hareket eden katılımcılar kümesi. İki katılımcı için Shapley payı, iki olası giriş sırasındaki marjinal maliyetlerin aritmetik ortalamasıdır. Her sırada ek maliyetler ortak toplamı verdiğinden ortalama paylar da hiçbir kalem açıkta bırakmaz."
    },
    {
      "heading": "Marjinal maliyet",
      "body": "Bir katılımcı gruba eklendiğinde toplam maliyetteki değişim. B tek başına önce gelirse katkısı 40’tır. A’dan sonra gelirse toplam 60’tan 80’e çıkar. B için iki katkının ortalaması (40 + 20) / 2 = 30’dur. A’nın payı 50’ye tamamlanır."
    },
    {
      "heading": "Katılım sırası",
      "body": "Kuruluşların gruba eklendiği varsayımsal sıra. Birleşmeden tasarruf yoktur, iki kurum kendi tekil maliyetlerine geri döner. Burada boş koalisyonun maliyeti sıfır ve iki katılım sırası eşit ağırlıklıdır. Paylaşım kuralı kullanım yoğunluğunu, katılımcıların bütçesini veya tarafların gerçekte hangi anlaşmayı kabul edeceğini tek başına belirlemez."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. Birlikte kurulum maliyeti ayarını değiştirince “Maliyet birimi” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "Birlikte kurulum maliyeti · 60 birim",
        "predict": "Ortak maliyet 60’a inince B ikinci sırada hangi ek maliyeti doğurur?",
        "do": "“Birlikte kurulum maliyeti” ayarını 60 birim olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "A’nın maliyet payı = 40 / B’nin maliyet payı = 20. A ve B toplam 60 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim.",
        "explain": "A’nın deposu zaten 60 birim olduğundan B ikinci gelirse toplam maliyet artmaz."
      },
      {
        "title": "Birlikte kurulum maliyeti · 80 birim",
        "predict": "Ortak maliyet 80 iken sıra ortalaması neden eşit bölüşümden ayrılır?",
        "do": "“Birlikte kurulum maliyeti” ayarını 80 birim olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A’nın maliyet payı = 50 / B’nin maliyet payı = 30. A ve B toplam 80 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim.",
        "explain": "İlk sıradaki ayrı kurulum maliyetleri iki kurum için farklıdır."
      },
      {
        "title": "Birlikte kurulum maliyeti · 100 birim",
        "predict": "Ortak kurulum maliyeti ayrı kurulumların toplamına, yani 100’e eşit olduğunda ne paylaşılır?",
        "do": "“Birlikte kurulum maliyeti” ayarını 100 birim olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A’nın maliyet payı = 60 / B’nin maliyet payı = 40. A ve B toplam 100 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim.",
        "explain": "Birleşmeden tasarruf yoktur, iki kurum kendi tekil maliyetlerine geri döner."
      }
    ]
  },
  "wow": [
    {
      "title": "Katılım sırası",
      "body": "Ortak maliyet 60’a inince B ikinci sırada hangi ek maliyeti doğurur? A’nın deposu zaten 60 birim olduğundan B ikinci gelirse toplam maliyet artmaz. A ve B toplam 60 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim."
    },
    {
      "title": "Shapley değeri",
      "body": "Ortak maliyet 80 iken sıra ortalaması neden eşit bölüşümden ayrılır? İlk sıradaki ayrı kurulum maliyetleri iki kurum için farklıdır. A ve B toplam 80 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim."
    },
    {
      "title": "Bütçe dengesi",
      "body": "Ortak kurulum maliyeti ayrı kurulumların toplamına, yani 100’e eşit olduğunda ne paylaşılır? Birleşmeden tasarruf yoktur, iki kurum kendi tekil maliyetlerine geri döner. A ve B toplam 100 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim."
    }
  ],
  "worked": {
    "prompt": "Ortak depo 80 birime kurulursa B’nin iki sıra içindeki maliyet katkıları nelerdir?",
    "steps": [
      "B tek başına önce gelirse katkısı 40’tır. A’dan sonra gelirse toplam 60’tan 80’e çıkar.",
      "B için iki katkının ortalaması (40 + 20) / 2 = 30’dur. A’nın payı 50’ye tamamlanır."
    ],
    "result": "A 50, B 30 öder. Ayrı kurulumlara göre kazanılan 20 birimi ikisi de onar birim paylaşır."
  },
  "misconceptions": [
    {
      "myth": "İşbirliği maliyeti her zaman yarı yarıya paylaşılır.",
      "truth": "İki katılımcı olsa da bağımsız maliyetleri farklı olduğundan iki marjinal ortalama farklı çıkabilir."
    },
    {
      "myth": "İlk gelen gerçekten önce depoyu kurmalıdır.",
      "truth": "Sıralar bir maliyet dağıtım hesabında kullanılır, inşaat zaman çizelgesi sayılmaz."
    }
  ],
  "glossary": [
    {
      "term": "Koalisyon",
      "definition": "Birlikte hareket eden katılımcılar kümesi."
    },
    {
      "term": "Marjinal maliyet",
      "definition": "Bir katılımcı gruba eklendiğinde toplam maliyetteki değişim."
    },
    {
      "term": "Katılım sırası",
      "definition": "Kuruluşların gruba eklendiği varsayımsal sıra."
    },
    {
      "term": "Shapley değeri",
      "definition": "Tüm sıralardaki marjinal katkıların eşit ağırlıklı ortalaması."
    },
    {
      "term": "Bütçe dengesi",
      "definition": "Dağıtılan payların toplamının ortak maliyete eşit olması."
    }
  ],
  "bridge": {
    "body": "Üç arşiv bir sunucuyu paylaştığında yalnız üçlü ve tekli maliyetler yetmez. İkili grupların maliyetlerinin hangi katılma sıralarında gerektiğini göster.",
    "topics": [
      "Koalisyon",
      "Marjinal maliyet",
      "Katılım sırası"
    ]
  },
  "quiz": [
    {
      "question": "Birlikte kurulum maliyeti → 60 birim. “A’nın maliyet payı” satırında hangi değeri bulursun?",
      "options": [
        "50 birim",
        "60 birim",
        "40 birim"
      ],
      "answer": 2,
      "explanation": "A’nın deposu zaten 60 birim olduğundan B ikinci gelirse toplam maliyet artmaz. A ve B toplam 60 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim."
    },
    {
      "question": "Ortak Maliyeti Shapley Değeriyle Paylaşmak örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "İşbirliği maliyeti her zaman yarı yarıya paylaşılır.",
        "İlk gelen gerçekten önce depoyu kurmalıdır.",
        "İki katılımcı olsa da bağımsız maliyetleri farklı olduğundan iki marjinal ortalama farklı çıkabilir."
      ],
      "answer": 2,
      "explanation": "İki katılımcı olsa da bağımsız maliyetleri farklı olduğundan iki marjinal ortalama farklı çıkabilir. Burada boş koalisyonun maliyeti sıfır ve iki katılım sırası eşit ağırlıklıdır. Paylaşım kuralı kullanım yoğunluğunu, katılımcıların bütçesini veya tarafların gerçekte hangi anlaşmayı kabul edeceğini tek başına belirlemez."
    },
    {
      "question": "Birlikte kurulum maliyeti → 100 birim. “B’nin maliyet payı” satırında hangi değeri bulursun?",
      "options": [
        "40 birim",
        "20 birim",
        "30 birim"
      ],
      "answer": 0,
      "explanation": "Birleşmeden tasarruf yoktur, iki kurum kendi tekil maliyetlerine geri döner. A ve B toplam 100 birimi karşılıyor. Ayrı çalışma maliyeti 100 birim."
    }
  ],
  "next": [
    {
      "href": "banzhaf-oy-gucu.html",
      "title": "Ağırlıklı Oylamada Banzhaf Gücü",
      "why": "Dört oy taşıyan bir üye, üç oy taşıyan üyeden neden her kurulda daha güçlü çıkmaz?"
    },
    {
      "href": "girdi-cikti-gereksinimi.html",
      "title": "Girdi–Çıktı Modelinde Brüt Üretim",
      "why": "Seksen birim nihai talebi karşılamak için neden seksenden fazla üretim gerekebilir?"
    }
  ],
  "sources": [
    {
      "title": "Carnegie Mellon · Kooperatif oyunlar ve Shapley değeri",
      "url": "https://www.cs.cmu.edu/~arielpro/15896s15/docs/896s15-7.pdf",
      "note": "Koalisyona giriş sırasını değiştirip her sıradaki marjinal katkıyı almanın hesabını verir."
    },
    {
      "title": "Paris Dauphine · Marjinal katkı ile paylaşım",
      "url": "https://www.lamsade.dauphine.fr/~airiau/Teaching/CoopGames/2012/coopgames-7%5B8up%5D.pdf",
      "note": "Kooperatif oyunlarda Shapley değerinin toplamı paylaşma özelliğini açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
