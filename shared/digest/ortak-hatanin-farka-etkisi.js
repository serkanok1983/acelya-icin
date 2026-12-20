window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ortak-hatanin-farka-etkisi"] = {
  "predict": "İkinci cetveli sola kaydırırken ilkini sabit bırakırsan hesapladığın uzunluk artar mı? İki cetveli birlikte kaydırdığında ne olur?",
  "transfer": {
    "prompt": "İlk okumada +1, son okumada +3 hata varsa farkta ne kadar hata kalır?",
    "answer": "Son okumadan ilkini çıkarınca hataların farkı +3 − 1 = +2 birim kalır. Sadece ortak olan birim gider."
  },
  "slug": "ortak-hatanin-farka-etkisi",
  "title": "Ortak Hata Fark Ölçümünü Nasıl Etkiler?",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Yanlış bir cetvel doğru uzunluğu verebilir mi? İki uca da 2 ekle. Ardından ölçeği büyütüp eklenen değeri −2’ye getir.",
  "hook": "Yanlış bir cetvel doğru uzunluğu verebilir mi? Baş tarafı kırık bir cetvelle masadaki parçayı ölçüyorsun. Uçların biri 4, öteki 7 çizgisinde. Cetvelin sıfırı kayıpsa yine de uzunluğu bulabilirsin. Peki cetvelin aralıkları da hatalıysa?",
  "bigIdea": "Her iki okumaya aynı sabit hata eklenirse çıkarma bu hatayı giderir. Ölçek çarpanı ise iki uç arasındaki farkı da çarpar.",
  "story": [
    "Çivilerin yerini değiştirmeden bir deney yap. İki cetvelin de sıfırını birer birim sola kaydır. Yeni okumalar 5 ve 8. Aralığı hesaplamak için sağdakinden soldakini çıkar. Her iki sayıya eklediğin birer birim çıkarma sırasında karşılıklı silindi. Şimdi sayıları topla. Eklediğin iki birimi nerede buluyorsun?",
    "İkinci denemede yalnızca sağ çivinin cetvelini kaydır. Solda yine 4, sağda 8 görüyorsun. Aralık 4 birim çıktı. İki denemede de sağdaki cetvel aynı miktarda hareket etti. Sonucu değiştiren, soldaki cetvelin ona eşlik edip etmemesi.",
    "Animasyonda kaymanın kaç birim olduğunu biliyordun. Atölyede ölçümü defalarca tekrarladığını düşün. Bu kez her denemede ne kadar kayma olduğunu bilmiyorsun. Elinde iki okumanın ayrı ayrı ne kadar dağıldığı ve birlikte nasıl değiştikleri hakkında bilgi var. Buradan aralığın ne kadar belirsiz olduğunu bulacaksın."
  ],
  "core": [
    {
      "heading": "Hangi pay siliniyor?",
      "body": "İlk okumaya A, ikinciye B de. İkisine de aynı h sayısını ekle. Parantezi açınca farkta bir +h ve bir −h bulursun. İkinci okumaya özgü ek bir hata varsa onu götürecek eş bir terim bulunmaz.",
      "formula": "(B + h) − (A + h) = B − A",
      "formulaNote": "Toplamda ise (A + h) + (B + h) = A + B + 2h çıkar."
    },
    {
      "heading": "Bir kaymadan çok sayıda denemeye",
      "body": "Her iki okumanın standart belirsizliğini 1 mm al. Hataların birlikte nasıl değiştiğini <strong>korelasyon katsayısı</strong> ρ ile göster. ρ = 1 olduğunda ortalamalarından eşit miktarda aynı yöne, ρ = −1 olduğunda eşit miktarda ters yöne saparlar. Aradaki değerlerde bu iki uç davranışın hiçbiri tam gerçekleşmez.",
      "formula": "u(fark) = √(2 − 2ρ) mm     ·     u(toplam) = √(2 + 2ρ) mm",
      "formulaNote": "Bu sayılar, iki girdinin standart belirsizliği birer milimetre olduğunda geçerli."
    },
    {
      "heading": "Açının anlattığı ilişki",
      "body": "Atölyedeki birim oklar iki belirsizliği temsil ediyor. Aralarındaki açının kosinüsü ρ. Uçları birleştiren sarı çizgi farkı, ortak başlangıçtan karşı köşeye uzanan turkuaz çizgi toplamı gösteriyor. Oklar dik olunca iki köşegen de aynı uzunlukta. Okları yaklaştırınca sarı çizgi kısalıyor."
    },
    {
      "heading": "Aynı hata sözü yetmiyor",
      "body": "İlk uç a, ikinci uç b olsun. Her ikisine de d eklenirse (b + d) − (a + d) = b − a bulursun. Oysa ikisinin de iki katı okunduğunda 2b − 2a = 2(b − a) çıkar. Hatanın iki ölçüme nasıl girdiğini bilmek gerekir.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Aynı hatalarla farklı belirsizlikler</strong>",
        "Her bir okumanın standart belirsizliği 1 mm, korelasyon +0,5. Fark ve toplam için hangi değerleri bulursun?",
        "İki ayrı varyansın toplamı 1 + 1 = 2 mm².",
        "Kovaryans 0,5 × 1 × 1 = 0,5 mm². Fark için bunun iki katını çıkar. 2 − 1 = 1 mm².",
        "Toplam için tersine ekle. 2 + 1 = 3 mm². İki varyansın da karekökünü al.",
        "Farkta 1 mm, toplamda yaklaşık 1,732 mm bulursun. 60° ayarında iki köşegeni kontrol et."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#cift-cetvel\">Ortak kayma mı, ortak çarpan mı?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Ortak kayma mı, ortak çarpan mı?",
        "id": "deney-cift-cetvel",
        "predict": "İki okumaya aynı sayıyı eklemek ve ikisini aynı sayıyla çarpmak farkı aynı biçimde mi etkiler?",
        "do": "İki uca da 2 ekle. Ardından ölçeği büyütüp eklenen değeri −2’ye getir.",
        "observe": "Büyütülmüş ölçekte şeridin yeri değişse de uzunluğu altı birim kalır.",
        "explain": "Yukarıdaki ilk okumalar sabittir. Alt cetvelde okumalara önce ölçek çarpanını, ardından ortak kaymayı uyguluyoruz."
      },
      {
        "id": "deney-karsit-hareket",
        "title": "Hatalar ters yöne giderse",
        "predict": "İki ok zıt yöne baktığında hangi köşegenin boyu sıfıra iner?",
        "do": "Korelasyonu −1 yap. Okların uçlarını birleştiren sarı kesik çizginin uzunluğunu oku.",
        "observe": "Açı 180°. Toplamın standart belirsizliği 0 mm, farkınki 2 mm.",
        "explain": "Bir girdinin pozitif sapması ötekinin negatif sapmasını toplamada götürüyor. Çıkarma sırasında iki katkı aynı yöne dönüyor."
      },
      {
        "id": "deney-ortaklik-yokken",
        "title": "Dik açıdaki iki ok",
        "predict": "Korelasyonu sıfıra getirince toplamın ve farkın belirsizliklerinin eşit olmasını bekler misin?",
        "do": "0 ayarında açıyı oku. İki köşegenin boylarını birim kenarlı karenin köşegeniyle karşılaştır.",
        "observe": "Oklar 90° açı yapıyor. İki standart belirsizlik de yaklaşık 1,4142 mm.",
        "explain": "Pisagor bağıntısı her iki köşegen için de √(1² + 1²) sonucunu verir. Bu hesapta korelasyon terimi sıfırdır."
      },
      {
        "id": "deney-tam-ortak-hareket",
        "title": "Uçlar çakışınca",
        "predict": "İki hata aynı yönde ve aynı miktarda değişirse farkın belirsizliğine ne olur?",
        "do": "Korelasyonu 0,5’ten 1’e getir. Sarı çizginin boyuyla toplam değerini birlikte izle.",
        "observe": "Farkın standart belirsizliği 1 mm’den sıfıra iner. Toplamınki yaklaşık 1,7321 mm’den 2 mm’ye çıkar.",
        "explain": "İki okun uçları çakışınca aralarındaki mesafe sıfır olur. Ortak sapma çıkarma işleminde silinir. Bu, çiviler arasındaki uzunluğun sıfır olduğu anlamına gelmez."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı veriden iki başka sonuç",
      "body": "İki ölçüm de 2 birim artarsa fark sabit kalır, toplam 4 birim artar. Aritmetik ortalamayı kullanırsan başlangıçtaki 2 birimlik kaymanın aynısını geri alırsın."
    },
    {
      "title": "Sıfıra inen hangisi?",
      "body": "Çivilerin arası 3 birim olabilir. Tam ortak bir kaymanın bu aralığa katkısı sıfırdır. Bir ölçümün değerini ve o değere ilişkin belirsizliği iki ayrı sayı olarak kaydet."
    },
    {
      "title": "Bir dik açının iki yanında",
      "body": "Korelasyonu +0,5’ten −0,5’e getir. Oklar arasındaki açı 60°’den 120°’ye açılırken iki köşegen birbirinin eski uzunluğunu alır."
    }
  ],
  "worked": {
    "title": "Kırık sıfır ve yanlış ölçek",
    "prompt": "4 ile 7 okumalarına iki eklemek ve önce ikisini de ikiyle çarpıp sonra iki eklemek hangi farkları verir?",
    "steps": [
      "Yalnız eklemeyle uçlar 6 ve 9 olur. Fark 3’tür.",
      "Çarpmayla önce 8 ve 14 elde edersin.",
      "İki ekleyince 10 ve 16 okursun."
    ],
    "result": "İkinci durumda fark 6’dır. Ortak toplamsal hata kayboldu ama ölçek hatası kaldı."
  },
  "misconceptions": [
    {
      "myth": "Aynı cihazı kullanmak tek başına ρ = 1 demektir.",
      "truth": "Ortak sıfır kaymasının yanında her okumaya özgü başka etkiler de bulunabilir. Paylaşılan kısmın büyüklüğünü ölçmek gerekir."
    },
    {
      "myth": "Korelasyon sıfırsa girdiler mutlaka bağımsızdır.",
      "truth": "Sıfır korelasyon doğrusal birliktelik olmadığını gösterir. Girdiler arasında doğrusal olmayan bir bağ yine bulunabilir."
    }
  ],
  "glossary": [
    {
      "term": "Kovaryans",
      "definition": "İki girdideki merkezden sapmaların birlikte nasıl değiştiğini ölçen nicelik."
    },
    {
      "term": "Korelasyon katsayısı",
      "definition": "Kovaryansı iki standart sapmanın çarpımına bölen birimsiz oran."
    },
    {
      "term": "Ortak hata bileşeni",
      "definition": "Aynı kaynaktan gelerek birden fazla ölçümün sonucunu birlikte etkileyen bileşen."
    },
    {
      "term": "Ölçülen büyüklük",
      "definition": "Birim ve deney koşullarıyla birlikte tanımlanmış ölçüm hedefi."
    },
    {
      "term": "Ölçüm modeli",
      "definition": "Girdi değerleri ile raporlanacak sonuç arasındaki nicel ilişki."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Belirsizlikler eşit olmasaydı iki okun boyları da farklı olurdu. Aynı yöne baksalar bile uçları arasında uzunluk farkı kalırdı. Genel bağıntıyı u²(B − A) = u²(B) + u²(A) − 2ρu(A)u(B) biçiminde yazıp ρ = 1 için tam kareyi bul."
    ],
    "topics": [
      "Kovaryans",
      "Korelasyon katsayısı",
      "Ortak hata bileşeni"
    ]
  },
  "quiz": [
    {
      "question": "İki okumaya da 3 birim eklenirse toplam ne kadar değişir?",
      "options": [
        "Aynı kalır",
        "6 birim artar",
        "3 birim artar"
      ],
      "answer": 1,
      "explanation": "Toplamda iki artış da aynı işaretle yer alır. Farkta ise birbirini götürür."
    },
    {
      "question": "Birer milimetrelik eş belirsizlikte ρ = 0 iken farkın standart belirsizliği kaçtır?",
      "options": [
        "0 mm",
        "2 mm",
        "√2 mm"
      ],
      "answer": 2,
      "explanation": "Korelasyon terimi sıfır. İki varyansı toplayıp karekökünü alırsın."
    },
    {
      "question": "Birim oklar zıt yönlüyken hangi standart belirsizlik sıfır olur?",
      "options": [
        "Toplamın",
        "Farkın",
        "Her ikisinin"
      ],
      "answer": 0,
      "explanation": "Eşit ve zıt sapmalar toplamda birbirini götürür. Farkın standart belirsizliği 2 mm olur."
    }
  ],
  "next": [
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem ve Ölçme",
      "why": "Sıfır hatasının ortaya çıkabileceği bir ölçüm düzeni kur."
    },
    {
      "href": "sayisal-analiz.html",
      "title": "Sayısal Analiz",
      "why": "Birbirine yakın okumaları çıkarmanın sayısal hassasiyeti nasıl etkilediğini incele."
    }
  ],
  "sources": [
    {
      "url": "https://physics.nist.gov/cuu/Uncertainty/combination.html",
      "title": "NIST · Combining uncertainty components",
      "note": "Duyarlılık katsayılarını ve ortak değişimin belirsizliğe katkısını gösterir."
    },
    {
      "url": "https://www.bipm.org/en/committees/jc/jcgm/publications",
      "title": "BIPM / JCGM · Ölçme kılavuzları",
      "note": "GUM ve Uluslararası Metroloji Sözlüğünün yayımlanan metinlerine erişim sağlar."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Her ikisi": {
      "at": 500,
      "question": "İki işaret 5 ve 8 çizgilerine geldi. Farkla birlikte toplam da ilk değerini korudu mu?",
      "description": "Fark yine 8 − 5 = 3. Toplam ise 11’den 13’e çıktı. İki okumaya da eklenen birer birimi toplamda görüyorsun."
    },
    "Yalnız ikinci": {
      "at": 500,
      "question": "Sarı işaret 8’i gösteriyor. Mavi işaretin altında ne okuyorsun?",
      "description": "Mavi işaret 4’te kaldı. Aralık artık 8 − 4 = 4 birim. İlk cetvel kaymadığı için ikinci okumadaki artış farka da yansıdı."
    }
  },
  "reading": {
    "question": "Yanlış bir cetvel doğru uzunluğu verebilir mi?",
    "intro": "Baş tarafı kırık bir cetvelle masadaki parçayı ölçüyorsun. Uçların biri 4, öteki 7 çizgisinde. Cetvelin sıfırı kayıpsa yine de uzunluğu bulabilirsin. Peki cetvelin aralıkları da hatalıysa?",
    "lens": "İlk işaretin altındaki mavi değeri oku. İkinci değerin artışını ilk değerinkiyle karşılaştır. Hangi durumda aralık genişliyor?",
    "practice": "İki hatayı birbirinden ayır",
    "takeaway": "Her iki okumaya aynı sabit hata eklenirse çıkarma bu hatayı giderir. Ölçek çarpanı ise iki uç arasındaki farkı da çarpar."
  }
};
