window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bilissel-psikoloji-ve-terapi"] = {
  "slug": "bilissel-psikoloji-ve-terapi",
  "title": "Bilişsel Psikoloji ve Bilişsel Terapi",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir renk sözcüğü tepkiyi niçin geciktirebilir? Sentetik Stroop verisini çöz, sonra Beck ve Ellis’in olayla yorum arasına koyduğu ayrımı incele.",
  "hook": "Bir arkadaşın sana renkli kalemle bir sözcük yazdı. Mürekkebin rengini hemen söylemeni istiyor. Aklına önce okuduğun sözcük gelirse ne olur? Aynı dört harfi iki farklı renkte dene.",
  "predict": "Mürekkep rengini söylerken ağzından çıkan ilk sözcük ekrandakiyle aynı mı olacak?",
  "transfer": {
    "prompt": "Bir arkadaşın mesajını okudu ama yanıt vermedi. “Bana kızmış” düşüncesini, gözlediğin olaydan nasıl ayırırsın?",
    "answer": "Okundu işareti ve yanıtın henüz gelmemesi kaydedebildiğin iki ayrıntıdır. Kızgınlık, bu ayrıntılara verdiğin olası bir anlamdır. Aynı gözlemin “Şu anda yazacak zamanı yok” yorumuyla da bağdaşması, aradaki farkı gösterir."
  },
  "bigIdea": "Bilişsel psikoloji, dikkatin ve belleğin nasıl çalıştığını gözlenebilir ipuçlarıyla araştırır. Bir tepkinin süresini ölçebiliriz. Bu süreyi hangi zihinsel işlemin uzattığını anlamak ise karşılaştırma gerektirir.",
  "story": [
    "Duru, renk kartlarını arkadaşına önce uyumlu, sonra uyumsuz sırayla gösteriyor. İkinci turun sonunda süreler birbirine çok yakın. “Demek ki arkadaşım sözcükten hiç etkilenmiyor” diye düşünüyor. Arkadaşıysa başka bir ayrıntıyı fark etmiş.",
    "“İlk turda her karttan sonra durup sana bakıyordum. İkincide doğrudan sonraki karta geçtim.” Duru kronometrede geçen sürenin içine hem rengi söylemenin hem de kartlar arasındaki duraklamaların girdiğini anlıyor.",
    "İkili yeni bir deneme tasarlıyor. Bu kez süreyi her kart açıldığında başlatıp yanıt verildiğinde durduracaklar. Bir de sırayı dengeleyecekler. Sen bu değişikliklerin hangisinin hangi sorunu çözeceğini ayrı ayrı açıklayabilir misin?"
  ],
  "core": [
    {
      "heading": "Okumak ve rengi söylemek",
      "body": "Turuncu mürekkeple yazılmış “MAVİ” sözcüğünü okursan yanıtın “mavi” olur. Rengi söylemen istendiğinde doğru yanıt “turuncu”dur. Sözcüğü okuma eğilimin, rengi söylemeni yavaşlatabilir. Bu çatışmayı <strong>Stroop görevi</strong> ile inceleyebiliriz.",
      "more": "Hızla birlikte neyi kaydedersin?",
      "further": "Bir grupta rengi söyleme süresi kısalırken hatalar da artabilir. Doğru yanıtların sürelerini ve hatalı yanıtların oranını birlikte incelemek, hızdaki değişimi yorumlamayı kolaylaştırır."
    },
    {
      "heading": "Nötr bir karşılaştırma bul",
      "body": "Mavi yazılmış “MAVİ” yanıtını hızlandırabilir. Turuncu yazılmış “MAVİ” ise yavaşlatabilir. İkisini ayırmak için renk adı içermeyen “XXXX” gibi nötr bir dizinin rengini de söylet. Nötr süreye göre hızlanmaya <strong>kolaylaştırma</strong>, yavaşlamaya <strong>girişim</strong> diyoruz.",
      "more": "Nötr bir işaret her sorunu çözer mi?",
      "further": "Harf dizisi ile tanıdık bir sözcük farklı biçimlerde işlenebilir. Yazı boyutunu ve kullanılan renkleri eşleştirsen bile seçtiğin nötr işaretin sonuçları nasıl etkileyebileceğini düşün."
    },
    {
      "heading": "Bellek hangi birimi tutuyor?",
      "body": "1 9 2 3 2 0 2 3 dizisine bir an bakıp gözlerini kapat. 1923 ve 2023 sana tanıdık iki tarihse sekiz rakamı iki anlamlı küme olarak hatırlayabilirsin. Miller’ın ele aldığı <strong>kümeleme</strong>, bir bellek görevinde neyi bir birim saydığımızı değiştirir.",
      "more": "Ön bilgi neden önemli?",
      "further": "Aynı tarihler başka bir okur için tanıdık olmayabilir. Hangi rakamları birlikte hatırladığını sormak, kaç rakamı doğru söylediğinin yanında yeni bir bilgi sağlar."
    },
    {
      "heading": "Olaydan yoruma nasıl geçeriz?",
      "body": "Öğretmenin “Projeyi yarın konuşalım” dedi. Aklından “Yetersiz buldu” düşüncesi geçti ve sunumunu yeniden yazmaya başladın. Ellis’in <strong>ABC</strong> ayrımında A olay, B olayla ilgili inanç ya da yorum, C ise duygusal veya davranışsal sonuçtur.",
      "more": "Beck’in otomatik düşünce kavramı",
      "further": "Bir olayın ardından hızla beliren “Yetersiz buldu” türündeki bir yorum, otomatik düşünceye örnek olabilir. Öğretmenin amacını kendi sözlerinden araştırabiliriz. Renk söyleme süresi kişinin bu olay hakkında ne düşündüğünü göstermez."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Sıra farkı",
        "predict": "İkinci blok daha hızlıysa hangi ölçüm bundan yararlanır?",
        "do": "Sentetik Stroop’ta önce uyumlu, sonra önce uyumsuzu seç.",
        "observe": "Başlangıç girdileriyle fark 70 ve 150 ms arasında değişir.",
        "explain": "Pratik aynı olmasına rağmen hangi gruba düştüğü farkı değiştirir."
      },
      {
        "title": "Sırayı dengele",
        "predict": "İki sıra dengelendiğinde fark kaç milisaniye olur?",
        "do": "Blok sırasını iki sıra dengeli yap, pratik katsayısını değiştir.",
        "observe": "Başlangıç girişim ve kolaylaştırmasıyla fark 110 ms kalır.",
        "explain": "Eşit pratik payı iki ortalama çıkarıldığında birbirini götürür."
      },
      {
        "title": "ABC kaydını ayır",
        "predict": "Mesajı yetersizlik olarak okumak hangi bileşene aittir?",
        "do": "ABC panelinde önce olay, sonra inanç veya yorum kaydını aç.",
        "observe": "Yetersizlik ifadesi mesajın kendisinde yer almaz.",
        "explain": "Bir bilişsel şema olayın metniyle ona verilen anlamı ayırır."
      }
    ],
    "intro": "<a href=\"#stroop\">Süre modelinde</a> görevlerin sırasını değiştir. <a href=\"#karsilastirma\">Örnekleri karşılaştırırken</a> hangi bilginin gözlendiğini, hangisinin çıkarım olduğunu ayır."
  },
  "wow": [
    {
      "title": "Nötr koşul",
      "body": "Uyumlu ve uyumsuz arasındaki farkın tamamı girişimden gelmeyebilir. Nötr uyaran, iki katkıyı ayrı ölçmeye yarar."
    },
    {
      "title": "Ters işaret mümkün",
      "body": "Girişim küçük ve pratik büyükse tek bir blok sırası, toplam farkın eksi görünmesine bile yol açar."
    },
    {
      "title": "Gruplama birimi",
      "body": "Öğrenilmiş bir tarih, dört bağımsız rakam gibi hatırlanmayabilir. Öbekleme, hatırlama görevindeki etkili birimi değiştirir."
    }
  ],
  "worked": {
    "title": "Sırayı tersine çevirince fark neden büyüdü?",
    "prompt": "Bir modelde uyumlu renk 580 ms, uyumsuz renk 690 ms sürüyor. İkinci sıradaki görev alıştırma sayesinde 40 ms kısalıyor. Eşit büyüklükte iki grup görevleri ters sırayla yapsın.",
    "steps": [
      "Önce uyumlu görevi yapan grupta uyumsuz görev 690 − 40 = 650 ms sürer. Uyumsuzdan uyumluyu çıkar. Fark 650 − 580 = 70 ms.",
      "Önce uyumsuz görevi yapan grupta bu kez uyumlu süre 580 − 40 = 540 ms olur. Aynı çıkarma sırasını koru. Fark 690 − 540 = 150 ms.",
      "İki grubu eşit ağırlıkla birleştir. (70 + 150) ÷ 2 = 110 ms. Başlangıçtaki 690 − 580 farkına döndün."
    ],
    "result": "Bu modelde alıştırma her iki görevde de aynı süreyi kazandırdığı için sırayı dengelemek işe yaradı. Şimdi 110 ms’nin ne kadarının yavaşlamadan kaynaklandığını bulmak için üçüncü bir ölçüme ihtiyacımız var."
  },
  "misconceptions": [
    {
      "myth": "Tepki süresi doğrudan bir kişinin dikkatini ölçer.",
      "truth": "Tepki süresi algı, karar, motor yanıt ve deney sırası gibi birden çok etkeni yansıtır."
    },
    {
      "myth": "Olumsuz bir olayın tek bilişsel sonucu olur.",
      "truth": "Olayın yorumu ve önceki deneyimler farklı kişilerde veya koşullarda farklılaşabilir."
    }
  ],
  "glossary": [
    {
      "term": "Stroop girişimi",
      "definition": "Bir uyaranın ilgisiz boyutunun istenen tepkiyi geciktirmesi."
    },
    {
      "term": "Karşı dengeleme",
      "definition": "Olası sıra etkilerini koşullara eşit dağıtmak için sıraları değiştirme."
    },
    {
      "term": "Öbekleme",
      "definition": "Ayrı öğeleri bellekte daha büyük anlamlı birimler hâlinde düzenleme."
    },
    {
      "term": "Otomatik düşünce",
      "definition": "Beck’in yaklaşımında bir olay üzerine hızlı beliren yorum."
    },
    {
      "term": "ABC şeması",
      "definition": "Ellis’te olay, değerlendirme ve sonuç arasındaki kavramsal ayrım."
    }
  ],
  "bridge": {
    "body": [
      "Tepki süresi deneyindeki sıra etkisi, öğrenme görevlerindeki pratik etkisine benzer. Gelişim araştırmasında farklı yaştaki katılımcıları karşılaştırırken de görev deneyimini düşün."
    ],
    "topics": [
      "Dikkat",
      "Gelişim",
      "Deney sırası"
    ]
  },
  "quiz": [
    {
      "question": "İkinci görev alıştırmayla hızlanıyor. Sıra etkisini dengelemek için ne yaparsın?",
      "options": [
        "Herkese önce uyumlu görevi veririm.",
        "Yalnız ikinci görevi tekrarlarım.",
        "İki eşit gruba görevleri ters sırayla veririm."
      ],
      "answer": 2,
      "explanation": "Her koşul eşit sıklıkta ikinci sıraya gelir. Böylece modeldeki eşit alıştırma kazançları birbirini dengeler."
    },
    {
      "question": "Öğretmen “Projeyi yarın konuşalım” diyor. ABC örneğinde B hangisidir?",
      "options": [
        "Öğretmenin cümlesi",
        "“Projeyi yetersiz buldu” düşüncesi",
        "Sunumu yeniden yazmak"
      ],
      "answer": 1,
      "explanation": "B, öğretmenin söylediği söze yüklenen anlamdır. Sunumu yeniden yazmak bu örnekte davranışsal sonuçtur."
    },
    {
      "question": "Uyumlu süre 580 ms, nötr süre 620 ms ve uyumsuz süre 690 ms. Girişim kaç milisaniye?",
      "options": [
        "70 ms",
        "40 ms",
        "110 ms"
      ],
      "answer": 0,
      "explanation": "Girişim için uyumsuz süreden nötr süreyi çıkarırız. 690 − 620 = 70 ms. Kalan 40 ms kolaylaştırmadır."
    }
  ],
  "reasoning": [
    {
      "title": "Aynı yönerge, başka sunum",
      "example": "Yapay bellek görevi. Bir gruba bir serginin hazırlanması için altı yönerge üç başlık altında verilir. Diğer gruba farklı altı yönerge tek listede verilir. Beş dakika sonra başlıklı gruptakiler daha çok yönergeyi hatırlar.",
      "prompt": "Sonuç bilgiyi kümelere ayırma fikriyle nasıl bağdaşır? Sunuş biçiminin etkisini ölçmek için bu karşılaştırmada neyi sabit tutarsın? Hangi sonuç daha güçlü dayanak olur?",
      "model": "Başlıklar hatırlarken ipucu sağlayabilir ve birbiriyle ilişkili maddeleri birlikte çağırmayı kolaylaştırabilir. Listeler farklıysa maddelerin tanıdıklığı ve güçlüğü de sonucu açıklayabilir. Aynı maddeleri ve okuma süresini kullanıp yalnız başlıkları değiştir. Rastgele ayrılmış gruplarda üstünlük sürerse farkı sunuş biçimine bağlamak daha güçlü olur."
    }
  ],
  "next": [
    {
      "href": "gelisim-psikolojisi.html",
      "title": "Gelişim Psikolojisi",
      "why": "Piaget ve Vygotsky’nin gelişim sorularını karşılaştır"
    },
    {
      "href": "bellek-ve-ogrenme.html",
      "title": "Bellek ve Öğrenme: Unutma Eğrisi, Seri Konum, Çalışma Belleği, Yanlış Anılar",
      "why": "Hatırlama performansı ile öğrenme düzenini incele"
    }
  ],
  "sources": [
    {
      "title": "J. R. Stroop, Studies of Interference in Serial Verbal Reactions (1935)",
      "url": "https://psychclassics.yorku.ca/Stroop/",
      "note": "Renk adı ve sözcük yanıtlama düzeni."
    },
    {
      "title": "G. A. Miller, The Magical Number Seven, Plus or Minus Two (1956)",
      "url": "https://psychclassics.yorku.ca/Miller/",
      "note": "Bilginin öbeklenmesi ve ölçülerin ayrımı."
    },
    {
      "title": "A. T. Beck, Thinking and Depression I (1963)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/14045261/",
      "note": "Bilişsel içerik ve örüntüler."
    },
    {
      "title": "A. Ellis, Rational Psychotherapy (1958)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/13563813/",
      "note": "Ellis’in erken yaklaşımından bir makale."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Uyumlu": {
      "at": 630,
      "question": "Sözcüğü okusan ve yalnızca sağdaki boyanın rengini söylesen iki yanıtın ne olur?",
      "description": "Solda MAVİ yazıyor. Sağdaki renk de mavi. Bu denemede doğru yanıt, kişinin hangi ipucunu izlediğini tek başına göstermez."
    },
    "Uyumsuz": {
      "at": 630,
      "question": "Yalnızca mürekkebin rengini söylemen istendiğinde hangi yanıtı vermen gerekir?",
      "description": "Solda MAVİ yazıyor ama sağdaki renk turuncu. Rengi doğru söylemek için turuncu demek gerekir. Bu karede yanıt süresine ilişkin bir ölçüm yok."
    }
  },
  "reading": {
    "question": "“MAVİ” sözcüğü turuncu yazılmışsa mürekkebin rengini söylemek neden zorlaşabilir?",
    "intro": "Bir sözcüğü gördüğünde çoğu zaman onu kendiliğinden okursun. Oysa bu görevde yalnızca rengi söylemen isteniyor. Sözcükle renk farklı yanıtlar çağrıştırdığında ne olur?",
    "lens": "Önce mürekkebin rengini sesli söyle. Sonra sözcükle rengin aynı ve farklı olduğu iki durumda aklına ilk gelen yanıtı karşılaştır.",
    "takeaway": "Okuduğun sözcük, söylemen gereken renkle yarışabilir. Bu etkinin büyüklüğünü ölçmek için uygun bir karşılaştırma gerekir. Gündelik bir olayı yorumlarken de gördüğümüzle ona verdiğimiz anlamı ayrı tutabiliriz.",
    "practice": "Karşılaştırma noktanı seç"
  }
};
