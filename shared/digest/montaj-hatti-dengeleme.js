window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["montaj-hatti-dengeleme"] = {
  "predict": "Sırayı bozmadan dört işlemi en az kaç tezgâha sığdırabilirsin?",
  "transfer": {
    "prompt": "Sıra 3, 1, 2, 4 iken iki tezgâh için en kısa çevrim kaç dakikadır?",
    "answer": "Altı dakika yeterli. 3 + 1 ilk tezgâha, 2 + 4 ikinciye sığar. Beş dakikada eşit bölmek gerekir ama 3, 4, 6, 10 ara toplamları arasında 5 yoktur."
  },
  "slug": "montaj-hatti-dengeleme",
  "title": "Sabit İş Sırasında İstasyon Dengeleme",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki dakika boş yer varken neden bir tezgâh daha açılıyor? Çevrimi 4 yap. Sırayı değiştirip yan yana gelebilen iki parçayı bul. Ardından 5’i dene.",
  "hook": "İki dakika boş yer varken neden bir tezgâh daha açılıyor? Her dört dakikada bir ürün ilerliyor. Bir işin yarısını bu tezgâhta, kalanını sonrakinde yapamıyorsun. Hangi boşlukların işe yaradığına toplam dakikalar kadar işlemlerin sırası da karar veriyor.",
  "bigIdea": "Toplam iş süresini çevrim süresine bölüp yukarı yuvarlamak gereken istasyon sayısına bir alt sınır verir. Sıra ve bölünmezlik bu sınıra ulaşmayı engelleyebilir.",
  "story": [
    "Bir onarım kiti sırasıyla 3, 2, 4 ve 1 dakikalık dört işlemden geçiyor. İşler bölünemiyor ve sıra değişmiyor. Her istasyona sıradaki işi sığdığı sürece ekle. Sığmayan iş bir sonraki istasyonun ilk görevi oluyor.",
    "Sabit sıra ve pozitif sürelerle en uzun sığan ön eki almak bu basit düzen için en az istasyon sayısını verir. Serbest öncelik ağı, farklı makineler veya görev bölme olanağı bulunduğunda aynı yöntemin en iyi sonucu vereceği varsayılamaz.",
    "Usta, aynı uzunluktaki dört tezgâhın üstüne işlerin süreleri kadar tahta parçaları dizdi. İlk parçanın yanındaki aralık sonuncuyu alıyordu. Elimi uzattığımda ‘O son parçayı oraya koyarsan boyayı kurumadan paketlemiş olursun’ dedi. Sıra kuralının maliyetini ilk kez boş bir aralıkta gördüm."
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
    },
    {
      "heading": "Boşluk neden devredilemiyor?",
      "body": "İşlemlerin sırası sabitse ilk tezgâha sığan en uzun başlangıç dizisini koyabilirsin. Bir sonraki işlem sığmazsa geride bıraktığın zamanı sonraki tezgâha ekleyemezsin. Her satır yeniden aynı süreyle başlar.",
      "more": "Bir örnek daha çöz",
      "further": [
        "Çevrim beş dakika olunca hangi işler aynı istasyonda buluşur?",
        "İlk iki işlem 3 + 2 = 5 dakika eder ve ilk istasyonu doldurur.",
        "Kalan 4 + 1 = 5 dakikalık iki işi ikinci istasyona yerleştir.",
        "İki istasyonda toplam kapasite on dakikadır. Boşluk kalmaz ve bu modelde hat verimi yüzde yüz olur."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#tezgah-sirasi\">Parçaları bölmeden yerleştir</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Parçaları bölmeden yerleştir",
        "id": "deney-tezgah-sirasi",
        "predict": "Toplam on dakikalık işi dört dakikalık üç istasyona her sırada sığdırabilir misin?",
        "do": "Çevrimi 4 yap. Sırayı değiştirip yan yana gelebilen iki parçayı bul. Ardından 5’i dene.",
        "observe": "Yeni sırada 3 ve 1 birlikte çalışılır. Dört dakikalık çevrimde üç tezgâh yeter. Beş dakikada ilk sıra avantaj kazanır.",
        "explain": "Sıra değişikliği yalnız üretim süreci izin veriyorsa yapılabilir. Düğme bu iki olasılığı karşılaştırıyor."
      },
      {
        "title": "İzin verilen çevrim süresi · 4 dakika",
        "predict": "Çevrim dört dakika olduğunda toplam on dakika neden yalnız üç istasyona sığmaz?",
        "do": "“İzin verilen çevrim süresi” ayarını 4 dakika olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "İstasyon 1 = 3 / İstasyon 2 = 2 / İstasyon 3 = 4 / İstasyon 4 = 1. 4 istasyon, ürün başına toplam boş süre 6 dakika. Hat verimi %62,5.",
        "explain": "Sırayı koruyan gruplar 3, 2, 4 ve 1 olarak ayrılır, her yeni iş önceki istasyonun sınırını aşar.",
        "id": "deney-izin-verilen-cevrim-suresi-4-dakika"
      },
      {
        "title": "İzin verilen çevrim süresi · 5 dakika",
        "predict": "Beş dakikalık çevrim hangi iki çifti bir araya getirir?",
        "do": "“İzin verilen çevrim süresi” ayarını 5 dakika olarak seç. Sabit örnekle yan yana oku.",
        "observe": "İstasyon 1 = 5 / İstasyon 2 = 5. 2 istasyon, ürün başına toplam boş süre 0 dakika. Hat verimi %100.",
        "explain": "Üç ile iki ve dört ile bir ayrı ayrı tam beş eder.",
        "id": "deney-izin-verilen-cevrim-suresi-5-dakika"
      },
      {
        "title": "İzin verilen çevrim süresi · 10 dakika",
        "predict": "Çevrim on dakikaya çıkınca yüksek verim tek başına yüksek üretim hızı gösterir mi?",
        "do": "“İzin verilen çevrim süresi” ayarını 10 dakika olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "İstasyon 1 = 10. 1 istasyon, ürün başına toplam boş süre 0 dakika. Hat verimi %100.",
        "explain": "Bir istasyon bütün işi taşır fakat ürün çıkışları arasındaki süre on dakikadır.",
        "id": "deney-izin-verilen-cevrim-suresi-10-dakika"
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
    "title": "Üç tezgâh yeter mi?",
    "prompt": "Sıra 3, 2, 4, 1 dakika. Çevrim dört dakikaysa on dakika nasıl dağılır?",
    "steps": [
      "Onu dörde bölüp yukarı yuvarlayınca üç bulursun.",
      "Yan yana sürelerin toplamı 5, 6 ve 5. Hiçbiri dört dakikaya sığmaz.",
      "Her işlem için ayrı bir tezgâh ayır."
    ],
    "result": "Dört tezgâh gerekir. Çevrim başına 16 − 10 = 6 dakika boş kalır."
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
      "question": "Dört dakikalık çevrimde tek başına beş dakika süren bölünemez bir işlem varsa ne olur?",
      "options": [
        "İki boş istasyon yeter.",
        "Bu kurallarla hat kurulamaz.",
        "İşlemi en sona taşımak yeter."
      ],
      "answer": 1,
      "explanation": "Daha çok istasyon eklemek işlemin tek başına ihtiyaç duyduğu süreyi kısaltmaz."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki dakika boş yer varken neden bir tezgâh daha açılıyor?",
    "intro": "Her dört dakikada bir ürün ilerliyor. Bir işin yarısını bu tezgâhta, kalanını sonrakinde yapamıyorsun. Hangi boşlukların işe yaradığına toplam dakikalar kadar işlemlerin sırası da karar veriyor.",
    "lens": "İkinci renkli parçanın ilk tezgâha sığıp sığmadığını izle. Ardından son bir dakikalık parça için yer ara.",
    "practice": "İşleri sırayla yerleştir",
    "takeaway": "Toplam iş süresini çevrim süresine bölüp yukarı yuvarlamak gereken istasyon sayısına bir alt sınır verir. Sıra ve bölünmezlik bu sınıra ulaşmayı engelleyebilir."
  },
  "moments": {
    "5 dakika": {
      "at": 970,
      "question": "İki tezgâhın ikisi de nasıl tam doldu?",
      "description": "3 ile 2, ardından 4 ile 1 aynı beş dakikalık çevrime sığıyor."
    },
    "4 dakika": {
      "at": 970,
      "question": "Çevrim bir dakika kısalınca hangi komşular ayrıldı?",
      "description": "3 ile 2 ve 4 ile 1 artık ayrı çalışılır. Ortadaki 2 ile 4 de sığmaz."
    }
  }
};
