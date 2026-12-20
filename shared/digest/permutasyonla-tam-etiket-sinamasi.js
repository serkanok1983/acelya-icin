window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["permutasyonla-tam-etiket-sinamasi"] = {
  "predict": "Son ölçümü seçtiğinde en büyük mutlak ortalama farkı kaç olacak? Altı olası dağıtımdan kaçında bu farkı görmeyi bekliyorsun?",
  "transfer": {
    "prompt": "Gözlediğin fark sıfırsa iki yönlü sınamada kaç satır sayılır?",
    "answer": "Her farkın mutlak değeri en az sıfır olduğu için altı satırı da sayarım. Sonuç 6/6 = 1 olur."
  },
  "slug": "permutasyonla-tam-etiket-sinamasi",
  "title": "Permütasyonla Tam Etiket Sınaması",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Altı dağıtım varken tek bir sonuç ne kadar sıra dışı olabilir? A’ya 3 ve 4’ü ver. Sonra yalnız sağ kuyruğu işaretleyip yeşil noktaları say.",
  "hook": "Altı dağıtım varken tek bir sonuç ne kadar sıra dışı olabilir? Dört ölçümün üstündeki A ve B etiketleri düştü. A grubunda iki ölçüm olduğunu biliyorsun. Sayılara dokunmadan etiketleri yeniden dağıt. A’nın B’yi geçmesiyle aralarında herhangi bir yönde büyük fark olması aynı soru mu?",
  "bigIdea": "Etiketlerin sıfır hipotezi altında eşit olasılıkla dağıldığını varsayarsak p değeri, önceden belirlediğimiz kurala göre gözlediğimiz kadar veya daha uç dağıtımların payıdır.",
  "story": [
    "Kartlarda 1, 2, 3 ve değiştirilen son puan yazılı. Gözlenen ilk grupta ilk iki kart var. Sıfır varsayımında dört konum için grup etiketleri yer değiştirebiliyor ve ikişer kişilik altı olası etiketleme aynı ağırlığı taşıyor. İki yönlü karşılaştırmada mutlak fark kullanılıyor.",
    "Etiketlerin gerçekten değiştirilebilir olması deney düzenine veya varsayıma bağlıdır. Aynı kişinin önce ve sonra kaydını gelişigüzel bağımsız etiketler gibi karıştırmak uygun olmayabilir. Altı olasılıklı bu örnekte küçük p değerlerinin çözünürlüğü de sınırlıdır.",
    "Dört kâğıdı masaya ters kapattım. Arkadaşım iki tanesinin üzerine birer düğme koydu. Kâğıtları açınca en küçük iki sayıyı seçmişti. En büyük iki sayıyı seçseydin de şaşırır mıydım? Düğmeler konmadan önce neyi şaşırtıcı bulduğumu yazmış olsaydım bu soruyu yanıtlamak kolaylaşırdı."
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
    },
    {
      "heading": "Yönü önceden seç",
      "body": "Sağ kuyrukta A ortalamasından B ortalamasını çıkarıp gözlenen fark veya üzerini sayarsın. İki yönlü sınamada farkın mutlak değerini karşılaştırırsın. Hangi kuralın soruna uyduğuna sonuçları görmeden karar vermelisin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Permütasyonla Tam Etiket Sınaması · hesabı kur</strong>",
        "Karşıt iki atama. Dört kartı eşit büyüklükte iki gruba dağıt. Gözlenen grup farkı, etiketler rastgele dağıtılsaydı ne sıklıkla en az bu kadar büyük olurdu?",
        "Son kart 6 ise gözlenen ortalamalar 1,5 ve 4,5, fark −3 puandır.",
        "En az bu büyüklükte iki yönlü iki etiketleme vardır.",
        "Pay 2/6 ≈ %33,33 olur.",
        "Tam permütasyon sınaması, etiketlerin değiştirilebilir olduğu koşulda gözlenen fark kadar uç atamaların payını hesaplar."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#etiket-cifti\">Hangi farklar en az bu kadar büyük?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Hangi farklar en az bu kadar büyük?",
        "id": "deney-etiket-cifti",
        "predict": "Gözlenen fark +2 ise sağdaki uçla iki ucu birlikte saymak aynı sonucu verir mi?",
        "do": "A’ya 3 ve 4’ü ver. Sonra yalnız sağ kuyruğu işaretleyip yeşil noktaları say.",
        "observe": "İki yönlü sayımda iki uç birlikte yanar. Sağ kuyrukta yalnız +2 kalır.",
        "explain": "Her satır ayrı bir etiket dağıtımıdır. Aynı farkı veren iki satırı birleştirirsen payda yanlış olur."
      },
      {
        "title": "Altı etiketleme",
        "predict": "“Dördüncü gözlem” için 0 puan seçildiğinde iki yönlü uç etiketleme payı için hangi değeri beklersin?",
        "do": "“Dördüncü gözlem” sürgüsünü ilk konuma (0 puan) al. Tablodaki girdileri incele ve sonucu hesapla.",
        "observe": "İlk gruba atanan iki kayıt sırasıyla okunduğunda ortalama farkı (puan) için tabloda şu değerler görülür: 1 ve 2 → 0 puan, 1 ve 3 → 1 puan, 1 ve 4 → -2 puan, 2 ve 3 → 2 puan, 2 ve 4 → -1 puan, 3 ve 4 → 0 puan. Hesabın sonucu 100 %.",
        "explain": "Dört konumdan sırasız iki seçim 4 × 3 / 2 = 6 etiketleme verir. Son kart 6 ise gözlenen ortalamalar 1,5 ve 4,5, fark −3 puandır. En az bu büyüklükte iki yönlü iki etiketleme vardır. Pay 2/6 ≈ %33,33 olur.",
        "id": "deney-alti-etiketleme"
      },
      {
        "title": "Karşıt iki atama",
        "predict": "Dördüncü gözlem 0 puan yerine 4 puan olduğunda iki yönlü uç etiketleme payı nasıl değişir? Değişimin yönünü ya da sabit kalma nedenini önce yaz.",
        "do": "İlk ayarı (0 puan) oku. Ardından 4 puan seçerek aynı göstergeyi karşılaştır.",
        "observe": "İki yönlü uç etiketleme payı ilk ayarda 100 %, 4 puan seçildiğinde 33,3333 %. İki durumda da hesap kuralı aynı.",
        "explain": "İlk gruba girecek iki kartı seçmenin altı yolunu listele. Her seferinde ilk grubun ortalamasından diğerinin ortalamasını çıkar. Mutlak farkı gözlenen mutlak fark kadar veya ondan büyük olan satırları sayıp altıya böl. Ters gruplama farkın işaretini değiştirir.",
        "id": "deney-karsit-iki-atama"
      },
      {
        "title": "Uçluk sırası",
        "predict": "“Dördüncü gözlem” için 10 puan seçildiğinde elde edeceğin iki yönlü uç etiketleme payı hangi varsayıma bağlı kalır?",
        "do": "“Dördüncü gözlem” sürgüsünde 10 puan seç. Göstergeyi başlangıç değeriyle ve çizimdeki son durumla karşılaştır.",
        "observe": "10 puan ayarında iki yönlü uç etiketleme payı 33,3333 % olarak okunur. Başlangıç ayarındaki gösterge 33,3333 % idi.",
        "explain": "Etiketlerin gerçekten değiştirilebilir olması deney düzenine veya varsayıma bağlıdır. Aynı kişinin önce ve sonra kaydını gelişigüzel bağımsız etiketler gibi karıştırmak uygun olmayabilir. Altı olasılıklı bu örnekte küçük p değerlerinin çözünürlüğü de sınırlıdır.",
        "id": "deney-ucluk-sirasi"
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
    "title": "En yüksek iki kart A’da",
    "prompt": "Ölçümler 1, 2, 3, 4. A’ya 3 ve 4 geldiyse iki yönde en az bu kadar uç kaç sonuç var?",
    "steps": [
      "A’nın ortalaması 3,5 ve B’ninki 1,5.",
      "Fark 2. Bu en büyük pozitif farktır.",
      "A’ya 1 ve 2 gelirse fark −2 olur."
    ],
    "result": "İki dağıtım da sınırda. İki yönlü p değeri 2/6, yalnız sağ kuyrukta 1/6’dır."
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
      "question": "İki yönlü sınamada sınırda kalan farkları ne yaparsın?",
      "options": [
        "İkisini de dışlarım",
        "İki işarette de sayarım",
        "Yalnız artı işaretliyi sayarım"
      ],
      "answer": 1,
      "explanation": "Mutlak farkı eşik kadar olanlar da en az o kadar uç sayılır."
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
  "revision": "Aralık 2026",
  "reading": {
    "question": "Altı dağıtım varken tek bir sonuç ne kadar sıra dışı olabilir?",
    "intro": "Dört ölçümün üstündeki A ve B etiketleri düştü. A grubunda iki ölçüm olduğunu biliyorsun. Sayılara dokunmadan etiketleri yeniden dağıt. A’nın B’yi geçmesiyle aralarında herhangi bir yönde büyük fark olması aynı soru mu?",
    "lens": "İki kırmızı kartın bulunduğu ilk ve son satırları karşılaştır. İki farkın işaretleri değişirken sıfıra olan uzaklıklarına bak.",
    "practice": "Uçları hangi kuralla sayarsın?",
    "takeaway": "Etiketlerin sıfır hipotezi altında eşit olasılıkla dağıldığını varsayarsak p değeri, önceden belirlediğimiz kurala göre gözlediğimiz kadar veya daha uç dağıtımların payıdır."
  },
  "moments": {
    "4 birim": {
      "at": 995,
      "question": "En uzak iki noktada hangi kartlar yer değiştirdi?",
      "description": "A’nın 1 ve 2’yi alması −2, 3 ve 4’ü alması +2 verdi. Uzaklıkları eşit."
    },
    "6 birim": {
      "at": 995,
      "question": "Dördüncü kart 6 olunca uçların sayısı değişti mi?",
      "description": "Farkın büyüklüğü 2’den 3’e çıktı. Yine yalnız iki satır en uçta olduğu için iki yönlü oran aynı kaldı."
    }
  }
};
