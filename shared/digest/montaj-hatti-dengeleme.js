window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["montaj-hatti-dengeleme"] = {
  "predict": "Sırayı bozmadan dört işlemi en az kaç tezgâha sığdırabilirsin?",
  "transfer": {
    "prompt": "Bir paketleme hattında sırasıyla 3, 3 ve 2 dakika süren üç bölünemez iş var. Çevrim süresini 4 dakika seçersen iki istasyon yeter mi?",
    "answer": "Toplam iş yükü sekiz dakika olduğu için iki istasyon ilk bakışta yeterli görünür. Oysa en kısa iki işin toplamı bile beş dakikadır. Dört dakika sınırına uymak için her işi ayrı bir istasyona vermelisin."
  },
  "slug": "montaj-hatti-dengeleme",
  "title": "Sabit İş Sırasında İstasyon Dengeleme",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?",
  "hook": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?",
  "bigIdea": "Çevrim süresi bir istasyona ürün başına ayrılan süredir. Bu örnekte toplam on dakikalık iş yükü aynı kalırken istasyon sayısı ve kullanılmayan süre, ardışık işlerin kutulara nasıl sığdığıyla değişir.",
  "story": [
    "Bir onarım kiti sırasıyla 3, 2, 4 ve 1 dakikalık dört işlemden geçiyor. İşler bölünemiyor ve sıra değişmiyor. Her istasyona sıradaki işi sığdığı sürece ekle. Sığmayan iş bir sonraki istasyonun ilk görevi oluyor.",
    "Sabit sıra ve pozitif sürelerle en uzun sığan ön eki almak bu basit düzen için en az istasyon sayısını verir. Serbest öncelik ağı, farklı makineler veya görev bölme olanağı bulunduğunda aynı yöntemin en iyi sonucu vereceği varsayılamaz."
  ],
  "core": [
    {
      "heading": "Çevrim süresi",
      "body": "Bir istasyona ürün başına ayrılan çalışma süresi. Çevrim süresi bir istasyona ürün başına ayrılan süredir. Bu örnekte toplam on dakikalık iş yükü aynı kalırken istasyon sayısı ve kullanılmayan süre, ardışık işlerin kutulara nasıl sığdığıyla değişir."
    },
    {
      "heading": "İş yükü",
      "body": "Bir ürünün gerektirdiği görev sürelerinin toplamı. İlk iki işlem 3 + 2 = 5 dakika eder ve ilk istasyonu doldurur. Kalan 4 + 1 = 5 dakikalık iki işi ikinci istasyona yerleştir."
    },
    {
      "heading": "Öncelik",
      "body": "Görevlerin gerçekleştirilmesi gereken sıra ilişkisi. Bir istasyon bütün işi taşır fakat ürün çıkışları arasındaki süre on dakikadır. Sabit sıra ve pozitif sürelerle en uzun sığan ön eki almak bu basit düzen için en az istasyon sayısını verir. Serbest öncelik ağı, farklı makineler veya görev bölme olanağı bulunduğunda aynı yöntemin en iyi sonucu vereceği varsayılamaz."
    }
  ],
  "lab": {
    "intro": "Önce tahminini kaydet. İzin verilen çevrim süresi ayarını değiştirince “İstasyon başına iş dakikası” satırlarını aynı ölçek üzerinde karşılaştırabilirsin.",
    "experiments": [
      {
        "title": "İzin verilen çevrim süresi · 4 dakika",
        "predict": "Çevrim dört dakika olduğunda toplam on dakika neden yalnız üç istasyona sığmaz?",
        "do": "“İzin verilen çevrim süresi” ayarını 4 dakika olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İstasyon 1 = 3 / İstasyon 2 = 2 / İstasyon 3 = 4 / İstasyon 4 = 1. 4 istasyon, ürün başına toplam boş süre 6 dakika. Hat verimi %62,5.",
        "explain": "Sırayı koruyan gruplar 3, 2, 4 ve 1 olarak ayrılır, her yeni iş önceki istasyonun sınırını aşar."
      },
      {
        "title": "İzin verilen çevrim süresi · 5 dakika",
        "predict": "Beş dakikalık çevrim hangi iki çifti bir araya getirir?",
        "do": "“İzin verilen çevrim süresi” ayarını 5 dakika olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İstasyon 1 = 5 / İstasyon 2 = 5. 2 istasyon, ürün başına toplam boş süre 0 dakika. Hat verimi %100.",
        "explain": "Üç ile iki ve dört ile bir ayrı ayrı tam beş eder."
      },
      {
        "title": "İzin verilen çevrim süresi · 10 dakika",
        "predict": "Çevrim on dakikaya çıkınca yüksek verim tek başına yüksek üretim hızı gösterir mi?",
        "do": "“İzin verilen çevrim süresi” ayarını 10 dakika olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İstasyon 1 = 10. 1 istasyon, ürün başına toplam boş süre 0 dakika. Hat verimi %100.",
        "explain": "Bir istasyon bütün işi taşır fakat ürün çıkışları arasındaki süre on dakikadır."
      }
    ]
  },
  "wow": [
    {
      "title": "Öncelik",
      "body": "Çevrim dört dakika olduğunda toplam on dakika neden yalnız üç istasyona sığmaz? Sırayı koruyan gruplar 3, 2, 4 ve 1 olarak ayrılır, her yeni iş önceki istasyonun sınırını aşar. 4 istasyon, ürün başına toplam boş süre 6 dakika. Hat verimi %62,5."
    },
    {
      "title": "Boş süre",
      "body": "Beş dakikalık çevrim hangi iki çifti bir araya getirir? Üç ile iki ve dört ile bir ayrı ayrı tam beş eder. 2 istasyon, ürün başına toplam boş süre 0 dakika. Hat verimi %100."
    },
    {
      "title": "Hat verimi",
      "body": "Çevrim on dakikaya çıkınca yüksek verim tek başına yüksek üretim hızı gösterir mi? Bir istasyon bütün işi taşır fakat ürün çıkışları arasındaki süre on dakikadır. 1 istasyon, ürün başına toplam boş süre 0 dakika. Hat verimi %100."
    }
  ],
  "worked": {
    "prompt": "Çevrim beş dakika olunca hangi işler aynı istasyonda buluşur?",
    "steps": [
      "İlk iki işlem 3 + 2 = 5 dakika eder ve ilk istasyonu doldurur.",
      "Kalan 4 + 1 = 5 dakikalık iki işi ikinci istasyona yerleştir."
    ],
    "result": "İki istasyonda toplam kapasite on dakikadır. Boşluk kalmaz ve bu modelde hat verimi yüzde yüz olur."
  },
  "misconceptions": [
    {
      "myth": "İstasyon sayısını yalnız toplam iş/çevrim hesabı verir.",
      "truth": "Bu bölüm bir alt sınır sağlar, bölünmeyen işlerin sıralı biçimde sığması da gerekir."
    },
    {
      "myth": "Yüzde yüz hat verimi her durumda en yüksek hızdır.",
      "truth": "Aynı verime sahip hatlar farklı çevrim süreleriyle farklı hızlarda ürün çıkarır."
    }
  ],
  "glossary": [
    {
      "term": "Çevrim süresi",
      "definition": "Bir istasyona ürün başına ayrılan çalışma süresi."
    },
    {
      "term": "İş yükü",
      "definition": "Bir ürünün gerektirdiği görev sürelerinin toplamı."
    },
    {
      "term": "Öncelik",
      "definition": "Görevlerin gerçekleştirilmesi gereken sıra ilişkisi."
    },
    {
      "term": "Boş süre",
      "definition": "Ayrılan istasyon süresinin kullanılmayan kısmı."
    },
    {
      "term": "Hat verimi",
      "definition": "Toplam iş yükünün istasyon sayısı ile çevrim süresinin çarpımına oranı."
    }
  ],
  "bridge": {
    "body": "Bir ekip dört işi aynı sırada yaparken son işlemi ikiye bölebilseydi dört dakikalık çizelgeyi yeniden kur. Sonucun hangi kuralın değişmesine bağlı olduğunu belirt.",
    "topics": [
      "Çevrim süresi",
      "İş yükü",
      "Öncelik"
    ]
  },
  "quiz": [
    {
      "question": "İzin verilen çevrim süresi → 4 dakika. “İstasyon 1” satırında hangi değeri bulursun?",
      "options": [
        "5 dakika",
        "3 dakika",
        "10 dakika"
      ],
      "answer": 1,
      "explanation": "Sırayı koruyan gruplar 3, 2, 4 ve 1 olarak ayrılır, her yeni iş önceki istasyonun sınırını aşar. 4 istasyon, ürün başına toplam boş süre 6 dakika. Hat verimi %62,5."
    },
    {
      "question": "Sabit İş Sırasında İstasyon Dengeleme örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "İstasyon sayısını yalnız toplam iş/çevrim hesabı verir.",
        "Bu bölüm bir alt sınır sağlar, bölünmeyen işlerin sıralı biçimde sığması da gerekir.",
        "Yüzde yüz hat verimi her durumda en yüksek hızdır."
      ],
      "answer": 1,
      "explanation": "Bu bölüm bir alt sınır sağlar, bölünmeyen işlerin sıralı biçimde sığması da gerekir. Sabit sıra ve pozitif sürelerle en uzun sığan ön eki almak bu basit düzen için en az istasyon sayısını verir. Serbest öncelik ağı, farklı makineler veya görev bölme olanağı bulunduğunda aynı yöntemin en iyi sonucu vereceği varsayılamaz."
    },
    {
      "question": "İzin verilen çevrim süresi → 10 dakika. “İstasyon 1” satırında hangi değeri bulursun?",
      "options": [
        "3 dakika",
        "5 dakika",
        "10 dakika"
      ],
      "answer": 2,
      "explanation": "Bir istasyon bütün işi taşır fakat ürün çıkışları arasındaki süre on dakikadır. 1 istasyon, ürün başına toplam boş süre 0 dakika. Hat verimi %100."
    }
  ],
  "next": [
    {
      "href": "kritik-yol-ve-bolluk.html",
      "title": "Proje Ağında Kritik Yol ve Bolluk",
      "why": "Bir işi bir gün hızlandırmak hangi durumda projenin bitiş tarihini hiç değiştirmez?"
    },
    {
      "href": "birim-ogrenme-egrisi.html",
      "title": "Tekil Ürün Süresinde Öğrenme Eğrisi",
      "why": "Sekizinci ürünün üretim süresi neden üçüncü ürünün süresinden sabit bir miktar çıkarılarak bulunamaz?"
    }
  ],
  "sources": [
    {
      "title": "Hat Dengeleme Araştırma Grubu · Problem türleri",
      "url": "https://assembly-line-balancing.de/",
      "note": "Çevrim süresi, istasyon sayısı ve öncelik koşullarıyla kurulan dengeleme problemini sınıflandırır."
    },
    {
      "title": "LINDO · Montaj hattı dengeleme modeli",
      "url": "https://www.lindo.com/downloads/PDF/LINGO.pdf#page=839",
      "note": "İşlerin süre ve sıra kısıtlarıyla istasyonlara atanmasını bir model üzerinde gösterir."
    }
  ],
  "revision": "Aralık 2026"
};
