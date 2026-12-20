window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["en-erken-teslim-tarihi"] = {
  "slug": "en-erken-teslim-tarihi",
  "predict": "İşleri teslim gününe göre sıralarsan hangisi gecikecek, yoksa hepsi yetişecek mi?",
  "transfer": {
    "prompt": "B dokuzuncu güne kadar bekleyebilirse vade sırasında herkes zamanında teslim alır mı?",
    "answer": "A dördüncü, C yedinci ve B dokuzuncu günde hazırdır. Hiçbiri kendi teslim gününü aşmaz."
  },
  "title": "Tek Makinede En Erken Teslim Tarihi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Son sipariş aynı saatte biterken müşteri neden daha çok bekler? B’nin vadesini 4 yap. Sıralama kuralını değiştirip kırmızı aralığın hangi işe geçtiğini bul.",
  "hook": "Son sipariş aynı saatte biterken müşteri neden daha çok bekler? Makineyi dokuz gün çalıştırman şart. Ama müşterilere üç farklı gün için söz verdin. En kısa işi önce basmakla ilk sözü önce tutmak arasında nasıl seçim yaparsın?",
  "bigIdea": "Tüm işler baştan hazırsa ve arada hazırlık süresi yoksa tek makinede en erken vadeden başlamak en büyük teslim sapmasını en aza indirir.",
  "story": [
    "Tek bir makine başta hazır üç işi ara vermeden yapıyor. A dört gün sürüyor ve yedinci gün, C üç gün sürüyor ve sekizinci gün teslim edilmeli. B iki gün sürüyor. B’nin teslim tarihini değiştirerek işlerin bitişini kronolojik sırayla izle.",
    "Bu kural ortalama bekleme süresini veya geç iş sayısını en aza indirme garantisi vermez. İşlerin farklı günlerde gelmesi, farklı makineler veya öncelik zorunluluğu problemin koşullarını değiştirir. Eşit vadede burada harf sırası kullanılır.",
    "Matbaanın duvarında iki takvim var. Birinde siparişlerin teslim günleri, ötekinde makinenin boş saatleri işaretlenmiş. Kısa bir iş araya girmek istediğinde önce onu basarsak kimin ne kadar bekleyeceğini sağdaki takvimden, beklemenin gecikmeye dönüşüp dönüşmeyeceğini soldakinden okuyorum."
  ],
  "core": [
    {
      "heading": "Teslim tarihi",
      "body": "İşin tamamlanmasının beklendiği hedef gün. En erken teslim tarihi kuralı işleri artan teslim tarihine göre dizer. Tek makinede bütün işler başlangıçta hazırken en büyük teslim sapmasını en küçük yapar. Sapma tamamlanma günü eksi teslim günüdür, erkenden biten işler için negatif olabilir."
    },
    {
      "heading": "Tamamlanma zamanı",
      "body": "İşin makineden çıktığı gerçek zaman. A ve B aynı vadede olduğundan A önce yapılır. A dördüncü, B altıncı, C dokuzuncu günde tamamlanır. Tamamlanmadan vade gününü çıkar. A için 4 − 7, B için 6 − 7, C için 9 − 8 hesaplanır."
    },
    {
      "heading": "Teslim sapması",
      "body": "Tamamlanma zamanı ile hedef tarih arasındaki işaretli fark. Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez. Bu kural ortalama bekleme süresini veya geç iş sayısını en aza indirme garantisi vermez. İşlerin farklı günlerde gelmesi, farklı makineler veya öncelik zorunluluğu problemin koşullarını değiştirir. Eşit vadede burada harf sırası kullanılır."
    },
    {
      "heading": "Son işin bitişinden fazlası",
      "body": "İş süresi şeridin genişliği, takvimdeki bitiş noktası sağ ucudur. Bu uç teslim işaretinin sağındaysa fark gecikmedir. Erken biten bir işin kazandığı günler başka bir müşterinin gecikmesini silmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "B’nin vadesi yedinci gün olduğunda harf sırasıyla hangi sapmalar oluşur?",
        "A ve B aynı vadede olduğundan A önce yapılır. A dördüncü, B altıncı, C dokuzuncu günde tamamlanır.",
        "Tamamlanmadan vade gününü çıkar. A için 4 − 7, B için 6 − 7, C için 9 − 8 hesaplanır.",
        "Sapmalar −3, −1 ve +1 gündür. En büyük sapma C’de bir gündür."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#vade-seridi\">İki sırayı aynı takvimde dene</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İki sırayı aynı takvimde dene",
        "id": "deney-vade-seridi",
        "predict": "Bütün işler aynı gün bitiyorsa iki sıranın en uzun gecikmesi de aynı mıdır?",
        "do": "B’nin vadesini 4 yap. Sıralama kuralını değiştirip kırmızı aralığın hangi işe geçtiğini bul.",
        "observe": "C’nin bir günlük gecikmesinin yerini A’nın iki günlük gecikmesi alır.",
        "explain": "Aynı vadede harf sırasını koruyoruz. Toplam işlem süresi her iki kuralda da dokuz gün."
      },
      {
        "title": "B işinin teslim günü · 3 gün",
        "predict": "B üçüncü gün teslim edilecekse niçin başa gelir?",
        "do": "“B işinin teslim günü” ayarını 3 gün olarak seç. Bu durumu karşılaştırma için sabitle.",
        "observe": "B = -1 / A = -1 / C = 1. İş sırası B → A → C. En büyük teslim sapması 1 gün.",
        "explain": "Kural işlem süresine değil üç vadenin sıralamasına bakar.",
        "id": "deney-b-isinin-teslim-gunu-3-gun"
      },
      {
        "title": "B işinin teslim günü · 7 gün",
        "predict": "B yedinci güne geldiğinde negatif sapma ne anlama gelir?",
        "do": "“B işinin teslim günü” ayarını 7 gün olarak seç. Sabit örnekle yan yana oku.",
        "observe": "A = -3 / B = -1 / C = 1. İş sırası A → B → C. En büyük teslim sapması 1 gün.",
        "explain": "İş vadesinden önce bitmiştir. İşin süresi veya maliyeti negatif değildir.",
        "id": "deney-b-isinin-teslim-gunu-7-gun"
      },
      {
        "title": "B işinin teslim günü · 10 gün",
        "predict": "Teslim günü ona ötelenince B’nin son sıraya gelmesi bitiş gününü uzatır mı?",
        "do": "“B işinin teslim günü” ayarını 10 gün olarak seç. İlk tahmininde hangi sayı ya da ilişkinin değiştiğini belirt.",
        "observe": "A = -3 / C = -1 / B = -1. İş sırası A → C → B. En büyük teslim sapması -1 gün.",
        "explain": "Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez.",
        "id": "deney-b-isinin-teslim-gunu-10-gun"
      }
    ]
  },
  "wow": [
    {
      "title": "Teslim sapması",
      "body": "B üçüncü gün teslim edilecekse niçin başa gelir? Kural işlem süresine değil üç vadenin sıralamasına bakar. İş sırası B → A → C. En büyük teslim sapması 1 gün."
    },
    {
      "title": "Azami sapma",
      "body": "B yedinci güne geldiğinde negatif sapma ne anlama gelir? İş vadesinden önce bitmiştir. İşin süresi veya maliyeti negatif değildir. İş sırası A → B → C. En büyük teslim sapması 1 gün."
    },
    {
      "title": "Kesintisiz işlem",
      "body": "Teslim günü ona ötelenince B’nin son sıraya gelmesi bitiş gününü uzatır mı? Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez. İş sırası A → C → B. En büyük teslim sapması -1 gün."
    }
  ],
  "worked": {
    "title": "Üç kitap siparişi",
    "prompt": "A dört, B iki, C üç gün sürüyor. Vadeler sırasıyla 7, 4 ve 8 ise hangi sıra daha küçük bir en uzun gecikme verir?",
    "steps": [
      "Vade sırasıyla B, A, C işleri 2, 6 ve 9. günlerde biter.",
      "C bir gün gecikir. Öteki iki iş vaktinde hazır.",
      "Süre sırasıyla B, C, A işleri 2, 5 ve 9. günlerde biter."
    ],
    "result": "A iki gün gecikir. Vade sırası en uzun gecikmeyi bir güne indirir."
  },
  "misconceptions": [
    {
      "myth": "En kısa iş önce yapılmalıdır.",
      "truth": "Bu farklı bir amaç için uygun olabilir. En büyük teslim sapmasında belirleyici anahtar vadedir."
    },
    {
      "myth": "Negatif sapma gecikmiş iş demektir.",
      "truth": "Negatif sapma teslim tarihinden önce bitişi gösterir."
    }
  ],
  "glossary": [
    {
      "term": "Teslim tarihi",
      "definition": "İşin tamamlanmasının beklendiği hedef gün."
    },
    {
      "term": "Tamamlanma zamanı",
      "definition": "İşin makineden çıktığı gerçek zaman."
    },
    {
      "term": "Teslim sapması",
      "definition": "Tamamlanma zamanı ile hedef tarih arasındaki işaretli fark."
    },
    {
      "term": "Azami sapma",
      "definition": "Bütün işlerin teslim sapmalarının en büyük değeri."
    },
    {
      "term": "Kesintisiz işlem",
      "definition": "Başladıktan sonra duraklatılmadan tamamlanan iş."
    }
  ],
  "bridge": {
    "body": "Üç basılı işin vade kartlarını değiştirip her sırada son bitiş gününü ve en büyük sapmayı ayrı hesapla. Aynı toplam iş yükünün farklı gecikme sonuçları doğurduğunu göster.",
    "topics": [
      "Teslim tarihi",
      "Tamamlanma zamanı",
      "Teslim sapması"
    ]
  },
  "quiz": [
    {
      "question": "Bir iş iki gün erken, diğeri üç gün geç biterse en büyük gecikme kaç gündür?",
      "options": [
        "Bir gün",
        "Üç gün",
        "Beş gün"
      ],
      "answer": 1,
      "explanation": "Geciken siparişin müşterisi öteki siparişin erken bitmesinden süre kazanmaz."
    },
    {
      "question": "Tek Makinede En Erken Teslim Tarihi örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "En kısa iş önce yapılmalıdır.",
        "Bu farklı bir amaç için uygun olabilir. En büyük teslim sapmasında belirleyici anahtar vadedir.",
        "Negatif sapma gecikmiş iş demektir."
      ],
      "answer": 1,
      "explanation": "Bu farklı bir amaç için uygun olabilir. En büyük teslim sapmasında belirleyici anahtar vadedir. Bu kural ortalama bekleme süresini veya geç iş sayısını en aza indirme garantisi vermez. İşlerin farklı günlerde gelmesi, farklı makineler veya öncelik zorunluluğu problemin koşullarını değiştirir. Eşit vadede burada harf sırası kullanılır."
    },
    {
      "question": "B işinin teslim günü → 10 gün. “C” satırında hangi değeri bulursun?",
      "options": [
        "-3 gün",
        "0 gün",
        "-1 gün"
      ],
      "answer": 2,
      "explanation": "Üç işin toplam süresi dokuz gündür, sıralama son bitişi değiştirmez. İş sırası A → C → B. En büyük teslim sapması -1 gün."
    }
  ],
  "next": [
    {
      "href": "kritik-yol-ve-bolluk.html",
      "title": "Proje Ağında Kritik Yol ve Bolluk",
      "why": "Bir işi bir gün hızlandırmak hangi durumda projenin bitiş tarihini hiç değiştirmez?"
    },
    {
      "href": "minimaks-pismanlik.html",
      "title": "Belirsizlikte En Küçük Azami Pişmanlık",
      "why": "Hangi günün geleceği bilinmiyorsa, sonradan en fazla ne kadar fırsat kaçırmış olabileceğini nasıl sınırlarsın?"
    }
  ],
  "sources": [
    {
      "title": "Kleinberg ve Tardos · Teslim zamanına göre sıralama",
      "url": "https://www.cs.princeton.edu/~wayne/kleinberg-tardos/pdf/04GreedyAlgorithmsI.pdf",
      "note": "Bir makinede en büyük teslim sapmasını azaltan iş sırası için yer değiştirme gerekçesini verir."
    },
    {
      "title": "Washington Üniversitesi · Açgözlü çizelgeleme",
      "url": "https://courses.cs.washington.edu/courses/cse417/24au/lectures/Lecture10/Lecture10_ho.pdf",
      "note": "İş süreleri ile teslim tarihlerini kullanarak açgözlü sıralamayı kurar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Son sipariş aynı saatte biterken müşteri neden daha çok bekler?",
    "intro": "Makineyi dokuz gün çalıştırman şart. Ama müşterilere üç farklı gün için söz verdin. En kısa işi önce basmakla ilk sözü önce tutmak arasında nasıl seçim yaparsın?",
    "lens": "İş şeritlerinin sağ ucunu kendi beyaz çizgisiyle karşılaştır. B’nin teslim tarihi değiştiğinde sırada kim yer değiştiriyor?",
    "practice": "İki sıranın en geç işini karşılaştır",
    "takeaway": "Tüm işler baştan hazırsa ve arada hazırlık süresi yoksa tek makinede en erken vadeden başlamak en büyük teslim sapmasını en aza indirir."
  },
  "moments": {
    "4. gün": {
      "at": 960,
      "question": "Hangi şerit kendi teslim işaretini geçti?",
      "description": "C işi dokuzuncu güne uzanıyor. Beyaz çizgisi sekizinci günde kaldığı için bir gün geç bitiyor."
    },
    "9. gün": {
      "at": 960,
      "question": "B en sona geçtiğinde sözü tutuluyor mu?",
      "description": "A ve C birlikte yedi gün sürer. İki günlük B dokuzuncu günün sonunda tam zamanında biter."
    }
  }
};
