window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["permutasyonla-tam-etiket-sinamasi"] = {
  "predict": "Son ölçümü seçtiğinde en büyük mutlak ortalama farkı kaç olacak? Altı olası dağıtımdan kaçında bu farkı görmeyi bekliyorsun?",
  "transfer": {
    "prompt": "Bir öğretmen iki okuma yöntemini karşılaştırırken hızlı okuyanları baştan aynı gruba almış. Son puanların grup etiketlerini mümkün olan her biçimde değiştirerek yöntemlerin etkisini sınayabilir misin?",
    "answer": "Başlangıç hızı hem grubu hem de son puanı etkileyebilir. Yöntemlerin hiç etkisi olmasa bile hızlı okuyanların bir grupta toplanmasını beklersin. Bütün etiketlemeleri eş olasılıklı saymak bu seçim kuralını gözden kaçırır."
  },
  "slug": "permutasyonla-tam-etiket-sinamasi",
  "title": "Permütasyonla Tam Etiket Sınaması",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Dört kartı eşit büyüklükte iki gruba dağıt. Gözlenen grup farkı, etiketler rastgele dağıtılsaydı ne sıklıkla en az bu kadar büyük olurdu?",
  "hook": "Dört ölçümün en küçük ikisini aynı gruba koyduğunda ortalamalar birbirinden uzaklaşıyor. Şimdi yalnızca grup etiketlerini değiştir. Kaç farklı dağıtımda en az bu kadar büyük bir fark görürsün?",
  "bigIdea": "Dört ölçümden ikisine A etiketi vermenin altı yolu vardır. Sıfır varsayımı altında bu yollar eşit olasılıklıysa gözlenen fark kadar uç atamaların payını doğrudan sayabilirsin. İki yönlü sınamada farkın mutlak değerini kullanırsın.",
  "story": [
    "Kartlarda 1, 2, 3 ve değiştirilen son puan yazılı. Gözlenen ilk grupta ilk iki kart var. Sıfır varsayımında dört konum için grup etiketleri yer değiştirebiliyor ve ikişer kişilik altı olası etiketleme aynı ağırlığı taşıyor. İki yönlü karşılaştırmada mutlak fark kullanılıyor.",
    "Etiketlerin gerçekten değiştirilebilir olması deney düzenine veya varsayıma bağlıdır. Aynı kişinin önce ve sonra kaydını gelişigüzel bağımsız etiketler gibi karıştırmak uygun olmayabilir. Altı olasılıklı bu örnekte küçük p değerlerinin çözünürlüğü de sınırlıdır."
  ],
  "core": [
    {
      "heading": "Permütasyon sınaması",
      "body": "İlk gruba girecek iki kartı seçmenin altı yolunu listele. Her seferinde ilk grubun ortalamasından diğerinin ortalamasını çıkar. Mutlak farkı gözlenen mutlak fark kadar veya ondan büyük olan satırları sayıp altıya böl. Ters gruplama farkın işaretini değiştirir."
    },
    {
      "heading": "Değiştirilebilirlik",
      "body": "Son kart 6 ise gözlenen ortalamalar 1,5 ve 4,5, fark −3 puandır. En az bu büyüklükte iki yönlü iki etiketleme vardır. Pay 2/6 ≈ %33,33 olur. Dört konumdan sırasız iki seçim 4 × 3 / 2 = 6 etiketleme verir."
    },
    {
      "heading": "İki yönlü uçluk",
      "body": "A ve B’nin yerini değiştirince fark aynı büyüklükte ters yönlü olur. Kullanılan iki yönlü kural en az gözlendiği kadar uç farkların tamamını sayar. Etiketlerin gerçekten değiştirilebilir olması deney düzenine veya varsayıma bağlıdır."
    }
  ],
  "lab": {
    "intro": "<a href=\"#inceleme\">Hesap ve çizime dön</a>. Dört kartı eşit büyüklükte iki gruba dağıt. Gözlenen grup farkı, etiketler rastgele dağıtılsaydı ne sıklıkla en az bu kadar büyük olurdu?",
    "experiments": [
      {
        "title": "Altı etiketleme",
        "predict": "“Dördüncü gözlem” için 0 puan seçildiğinde iki yönlü uç etiketleme payı için hangi değeri beklersin?",
        "do": "“Dördüncü gözlem” sürgüsünü ilk konuma (0 puan) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "İlk gruba atanan iki kayıt sırasıyla okunduğunda ortalama farkı (puan) için tabloda şu değerler görülür: 1 ve 2 → 0 puan, 1 ve 3 → 1 puan, 1 ve 4 → -2 puan, 2 ve 3 → 2 puan, 2 ve 4 → -1 puan, 3 ve 4 → 0 puan. Hesabın sonucu 100 %.",
        "explain": "Dört konumdan sırasız iki seçim 4 × 3 / 2 = 6 etiketleme verir. Son kart 6 ise gözlenen ortalamalar 1,5 ve 4,5, fark −3 puandır. En az bu büyüklükte iki yönlü iki etiketleme vardır. Pay 2/6 ≈ %33,33 olur."
      },
      {
        "title": "Karşıt iki atama",
        "predict": "Dördüncü gözlem 0 puan yerine 4 puan olduğunda iki yönlü uç etiketleme payı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 puan) oku. Ardından 4 puan seçerek aynı göstergeyi karşılaştır.",
        "observe": "İki yönlü uç etiketleme payı ilk ayarda 100 %, 4 puan seçildiğinde 33,3333 %. İki durumda da hesap kuralı aynı.",
        "explain": "İlk gruba girecek iki kartı seçmenin altı yolunu listele. Her seferinde ilk grubun ortalamasından diğerinin ortalamasını çıkar. Mutlak farkı gözlenen mutlak fark kadar veya ondan büyük olan satırları sayıp altıya böl. Ters gruplama farkın işaretini değiştirir."
      },
      {
        "title": "Uçluk sırası",
        "predict": "“Dördüncü gözlem” için 10 puan seçildiğinde elde edeceğin iki yönlü uç etiketleme payı hangi varsayıma bağlı kalır?",
        "do": "“Dördüncü gözlem” sürgüsünde 10 puan seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "10 puan ayarında iki yönlü uç etiketleme payı 33,3333 % olarak okunur. Başlangıç ayarındaki gösterge 33,3333 % idi.",
        "explain": "Etiketlerin gerçekten değiştirilebilir olması deney düzenine veya varsayıma bağlıdır. Aynı kişinin önce ve sonra kaydını gelişigüzel bağımsız etiketler gibi karıştırmak uygun olmayabilir. Altı olasılıklı bu örnekte küçük p değerlerinin çözünürlüğü de sınırlıdır."
      }
    ]
  },
  "wow": [
    {
      "title": "Permütasyon sınaması ve başlangıç değeri",
      "body": "“Dördüncü gözlem” için 0 puan seçildiğinde iki yönlü uç etiketleme payı 100 %. Dört konumdan sırasız iki seçim 4 × 3 / 2 = 6 etiketleme verir."
    },
    {
      "title": "Değiştirilebilirlik ve karşılaştırma",
      "body": "Son kart 6 ise gözlenen ortalamalar 1,5 ve 4,5, fark −3 puandır. En az bu büyüklükte iki yönlü iki etiketleme vardır. Pay 2/6 ≈ %33,33 olur."
    },
    {
      "title": "İki yönlü uçluk ve yorum sınırı",
      "body": "Etiketlerin gerçekten değiştirilebilir olması deney düzenine veya varsayıma bağlıdır. Aynı kişinin önce ve sonra kaydını gelişigüzel bağımsız etiketler gibi karıştırmak uygun olmayabilir. Altı olasılıklı bu örnekte küçük p değerlerinin çözünürlüğü de sınırlıdır."
    }
  ],
  "worked": {
    "title": "Permütasyonla Tam Etiket Sınaması · hesabı kur",
    "prompt": "Karşıt iki atama. Dört kartı eşit büyüklükte iki gruba dağıt. Gözlenen grup farkı, etiketler rastgele dağıtılsaydı ne sıklıkla en az bu kadar büyük olurdu?",
    "steps": [
      "Son kart 6 ise gözlenen ortalamalar 1,5 ve 4,5, fark −3 puandır.",
      "En az bu büyüklükte iki yönlü iki etiketleme vardır.",
      "Pay 2/6 ≈ %33,33 olur."
    ],
    "result": "Tam permütasyon sınaması, etiketlerin değiştirilebilir olduğu koşulda gözlenen fark kadar uç atamaların payını hesaplar."
  },
  "misconceptions": [
    {
      "myth": "Grup etiketleri gözlenen veri ne olursa olsun serbestçe karıştırılabilir.",
      "truth": "Dört konumdan sırasız iki seçim 4 × 3 / 2 = 6 etiketleme verir. A ve B’nin yerini değiştirince fark aynı büyüklükte ters yönlü olur."
    },
    {
      "myth": "Yalnız gözlenenden kesin olarak daha büyük farklar uç kabul edilir.",
      "truth": "Etiketlerin gerçekten değiştirilebilir olması deney düzenine veya varsayıma bağlıdır. Aynı kişinin önce ve sonra kaydını gelişigüzel bağımsız etiketler gibi karıştırmak uygun olmayabilir. Altı olasılıklı bu örnekte küçük p değerlerinin çözünürlüğü de sınırlıdır."
    }
  ],
  "glossary": [
    {
      "term": "Permütasyon sınaması",
      "definition": "Etiketleri izin verilen düzenlerde değiştirerek istatistiği karşılaştırma."
    },
    {
      "term": "Değiştirilebilirlik",
      "definition": "Sıfır varsayımında izin verilen etiketlerin yer değiştirebilmesi."
    },
    {
      "term": "İki yönlü uçluk",
      "definition": "Gözlenen istatistiğin mutlak büyüklüğüyle yapılan karşılaştırma."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Çalışmada etiketler eşler içinde rastgele dağıtılmışsa bütün kartları karıştırmak gerçek atama mekanizmasını temsil etmez. Her çifti kendi içinde değiştirip olası atamaları saymak gerekir. Referans dağılımı deneyin izin verdiği atamalardan kurulur."
    ],
    "topics": [
      "Permütasyon sınaması",
      "Değiştirilebilirlik",
      "İki yönlü uçluk"
    ]
  },
  "quiz": [
    {
      "question": "Birinci grubun iki kartı dört karttan kaç yolla seçilir?",
      "options": [
        "Yirmi dört",
        "Altı",
        "Dört"
      ],
      "answer": 1,
      "explanation": "Dört konumdan sırasız iki seçim 4 × 3 / 2 = 6 etiketleme verir."
    },
    {
      "question": "Grupların adları değişince farkın hangi özelliği korunur?",
      "options": [
        "İşareti",
        "Birinci grubun üyeleri",
        "Mutlak büyüklüğü"
      ],
      "answer": 2,
      "explanation": "A ve B’nin yerini değiştirince fark aynı büyüklükte ters yönlü olur."
    },
    {
      "question": "Gözlenen uçluğa eşit etiketleme sayımda yer alır mı?",
      "options": [
        "Evet",
        "Hayır",
        "Yalnız pozitif farksa"
      ],
      "answer": 0,
      "explanation": "Kullanılan iki yönlü kural en az gözlendiği kadar uç farkların tamamını sayar."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Permütasyon sınaması ile kurduğun karşılaştırmanın dayandığı başka bir örneği incele."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Değiştirilebilirlik yorumunu farklı bir veri veya model üzerinde sınamayı sürdür."
    }
  ],
  "sources": [
    {
      "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.permutation_test.html",
      "title": "SciPy · Permutation test",
      "note": "Etiket değiş tokuşunun varsayımlarını ve tam sayımı açıklar."
    },
    {
      "url": "https://www.itl.nist.gov/div898/handbook/prc/section3/prc311.htm",
      "title": "NIST · Paired observations",
      "note": "Eşleştirilmiş gözlemler arasındaki farkların nasıl incelendiğini açıklar."
    }
  ],
  "revision": "Aralık 2026"
};
