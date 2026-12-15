window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["shapley-ile-maliyet-paylasimi"] = {
  "slug": "shapley-ile-maliyet-paylasimi",
  "title": "Ortak Maliyeti Shapley Değeriyle Paylaşmak",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki kütüphaneyi ortak depoya iki ayrı sırayla yerleştir. Her birinin eklediği maliyeti say, ilk gelenin avantajını ya da dezavantajını iki sıranın ortalamasıyla gider.",
  "hook": "İki kütüphane ayrı depolara 60 ve 40 birim ödeyecekti. Birlikte tek depo kurunca fatura küçüldü. Tasarrufu paylaşırken ilk imzayı kimin attığı önemli mi?",
  "predict": "A kütüphanesi ikinci sırada gelince kaç kitaplık maliyet ekleyecek? İki sıradaki maliyetinin ortalaması kaç birim olacak?",
  "transfer": {
    "prompt": "Bir sergi için Deniz tek başına 90, Ece tek başına 50 birime araç kiralayabiliyor. Birlikte tek araç 100 birim tutuyor. İki olası katılım sırasını eşit ağırlıkla sayarsan Deniz ne öder?",
    "answer": "Deniz önce katılırsa maliyeti 90 birim artırır. Ece’den sonra katılırsa 50 birimlik gider 100’e çıktığı için Deniz’in katkısı 50 birim olur. İki katkının ortalaması 70 birimdir, kalan 30 birimi Ece öder."
  },
  "bigIdea": "Bir üyenin katılmasıyla maliyetin ne kadar arttığını her olası sıra için hesapla. Katkıların eşit ağırlıklı ortalaması o üyenin Shapley payıdır. Bu iki kütüphanenin tasarruftan aldığı miktar eşit, faturadaki payları farklıdır.",
  "story": [
    "İki kütüphane az okunan kitaplarını ortak bir depoya taşıyacak. A kendi deposunu 60 birime, B ise 40 birime kurabiliyor. Birlikte kurduklarında fiyat 80’e düşüyor. B’nin yöneticisi “A deposunu zaten kuracaktı. Biz eklenen 20’yi ödesek yetmez mi?” diye soruyor.",
    "Aynı mantığı bu kez B ilk gelmiş gibi yürüt. B’nin 40 birimlik deposu hazır olsun. A gelince 40 birim daha gerekiyor. Bu iki hikâyede A’nın maliyeti birinde 60, ötekinde 40. Shapley hesabı iki olasılığa da aynı ağırlığı vererek giriş sırasının etkisini dengeler."
  ],
  "core": [
    {
      "heading": "Rafa ne kadar eklendi?",
      "body": "Bir üye gelmeden önceki maliyeti, o üye geldikten sonraki tutardan çıkar. Elde ettiğin fark o sıradaki marjinal maliyettir. İlk üye tek başına geldiği için karşılaştıracağı boş grubun maliyetini sıfır alıyoruz."
    },
    {
      "heading": "Sıraların ortalaması",
      "body": "Üst rafta A, altta B ilk sırada. Aynı kütüphaneye ait iki kitap dizisini soldan hizala. Uzunlukların tam ortasını bulmak, iki sıradaki maliyetleri toplayıp ikiye bölmenin görsel karşılığıdır."
    },
    {
      "heading": "Faturanın kapanması",
      "body": "Her sırada ilk ödeme ile sonradan eklenen fark ortak tutarı tamamlar. İki sırayı topladığında iki fatura kadar maliyet elde edersin. İkiye bölünce tek faturaya dönersin. Bu nedenle payların toplamı ortak maliyeti karşılar."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Karşılaştırmayı aç</a>. Önce iki kütüphaneyi sırayla ilk gelen olarak düşün. Her birinin maliyetini ayrı hesapladıktan sonra panellerdeki paylarla karşılaştır.",
    "experiments": [
      {
        "title": "Birlikte kurulum maliyeti · 60 birim",
        "predict": "Ortak depo 60 birime kurulabiliyorsa B ikinci sırada ne kadar ekler?",
        "do": "Kurulum maliyetini 60’a getir ve bu örneği sabitle. Üst rafta A’nın tek başına kapladığı alanı düşün.",
        "observe": "B ikinci gelirse ek maliyet sıfır. İlk gelirse 40 birim gerekiyor. B’nin ortalama payı 20.",
        "explain": "Bir sırada hiç ek maliyet getirmemesi, her sırada sıfır getireceği anlamına gelmez."
      },
      {
        "title": "Birlikte kurulum maliyeti · 80 birim",
        "predict": "Fatura 20 birim arttığında bu artışı hangi kütüphane karşılar?",
        "do": "Ortak maliyeti 80 yapıp iki panelde de A ve B paylarını karşılaştır.",
        "observe": "A’nın payı 40’tan 50’ye, B’ninki 20’den 30’a çıktı.",
        "explain": "Her üye iki sıradan birinde ikinci gelir. Ortak maliyetteki artışın yarısı bu yüzden her birinin ortalamasına eklenir."
      },
      {
        "title": "Birlikte kurulum maliyeti · 100 birim",
        "predict": "Ortak maliyet 100 olursa sıra hâlâ bir fark yaratır mı?",
        "do": "Ayarı en sağa getir. A’nın ilk ve ikinci sırada ne kadar yer kaplayacağını bul.",
        "observe": "A iki sırada da 60, B iki sırada da 40 birim maliyet ekledi.",
        "explain": "Ortak depo ayrı depolarla aynı fiyata gelince paylaşılacak bir tasarruf kalmadı."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir ayraçlık kazanç",
      "body": "Ortak fatura 80 olduğunda iki kütüphane de tek başına ödeyeceğinden bir kitaplık, yani 10 birim az öder."
    },
    {
      "title": "Tam yarısı kime yarar?",
      "body": "80’i iki eşit paya bölersen B zaten tek başına ödeyeceği 40’ı öder. Yirmi birimlik tasarrufun tamamı A’ya gider."
    },
    {
      "title": "Üçüncü bir kütüphane",
      "body": "Üç üye olduğunda altı ayrı sıra yazabilirsin. Her biri iki kez ilk, iki kez ortanca, iki kez son üye olarak görünür. İkili grupların maliyetlerini de bilmen gerekir."
    }
  ],
  "worked": {
    "title": "İndirimden kim ne aldı?",
    "prompt": "Ortak maliyet 70 birim olsun. İki ayrı depoya göre 30 birim tasarrufu Shapley hesabıyla paylaş.",
    "steps": [
      "A önce gelirse 60, B ikinci gelirse 70 − 60 = 10 birim ekler.",
      "B önce gelirse 40, A ikinci gelirse 70 − 40 = 30 birim ekler.",
      "A için (60 + 30) / 2 = 45 ve B için (10 + 40) / 2 = 25 bulursun."
    ],
    "result": "Ödemeler 45 + 25 = 70. Ayrı depo fiyatlarından düşünce ikisinin de 15 birim kazandığını görürsün."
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
      "question": "Fatura 80 iken B önce gelirse A’nın ek maliyeti kaçtır?",
      "options": [
        "20",
        "40",
        "60"
      ],
      "answer": 1,
      "explanation": "B için zaten 40 ayrılmış. A gelince toplam 80’e çıkar. Aradaki fark 40."
    },
    {
      "question": "Ortak maliyet 90’a çıkarsa A’nın iki sıradaki ortalama payı ne olur?",
      "options": [
        "55",
        "45",
        "50"
      ],
      "answer": 0,
      "explanation": "A ilk sırada 60, ikinci sırada 90 − 40 = 50 ekler. Ortalaması 55."
    },
    {
      "question": "Sıra hesabında iki kütüphanenin maliyet payları neye eşit olarak toplanır?",
      "options": [
        "Ayrı depoların toplamına",
        "Toplam tasarrufa",
        "Ortak depo maliyetine"
      ],
      "answer": 2,
      "explanation": "Her sıra aynı ortak faturayı tamamlar. Aynı toplamların ortalaması da ortak tutardır."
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
  "revision": "Aralık 2026",
  "moments": {
    "80 birim": {
      "at": 815,
      "question": "Turkuaz ayraçların arasında kaç kitaplık fark görüyorsun?",
      "description": "A üst rafta altı, alt rafta dört kitaplık maliyet ekledi. İki sınırın ortası beşinci kitabın sonunda."
    },
    "100 birim": {
      "at": 825,
      "question": "İki ayraç neden aynı düşey çizgide buluşuyor?",
      "description": "A her iki sırada da altı kitaplık maliyet getiriyor. A’nın payı 60 birim, B’ninki 40 birim."
    }
  }
};
