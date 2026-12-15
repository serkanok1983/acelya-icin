window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["elektromanyetik-induksiyon"] = {
  "slug": "elektromanyetik-induksiyon",
  "title": "Elektromanyetik İndüksiyon: Değişen Akının Doğurduğu Akım",
  "field": "Fizik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Mıknatıs bobine en yakın konumdayken ibre neden sıfırda? Akının değişimini izle. Aynı yükün daha kısa sürede geçmesi için nelerin değiştiğini ölç.",
  "hook": "Kapalı bir tel çerçevenin yanından bir mıknatıs geçiriyorsun. İbre önce bir yana, sonra öteki yana sapıyor. Mıknatısın en yakın olduğu anda ibrenin nerede duracağını nasıl kestirirsin?",
  "predict": "Bağlantılar sabitken mıknatısın yaklaşması, durması ve geri çekilmesi ibrede nasıl bir iz bırakır? Kutbu çevirince bu izde ne değişir?",
  "transfer": {
    "prompt": "Bir bisiklet tekerleğindeki küçük mıknatıs her turda bisikletin kadrosuna sabitlenmiş bir bobinin yanından geçiyor. Aynı yolu iki kat hızla geçen mıknatısın yaklaşma evresinde en büyük gerilim ve geçen yükün büyüklüğü nasıl değişir? Direnç sabit, öz indüksiyon önemsiz.",
    "answer": "Mıknatıs aynı konumlardan geçtiği için akı değişimi aynı kalır. Yaklaşma süresi yarıya inince akı eğrisi zaman doğrultusunda sıkışır, eğim ve en büyük gerilim iki katına çıkar. Akım da her eş konumda iki katına çıkar ama yarı süreyle akar. Yaklaşma boyunca geçen yükün büyüklüğü değişmez."
  },
  "bigIdea": "Devredeki indüksiyon gerilimi, manyetik akının ne kadar hızlı değiştiğine bağlıdır. Akı eğrisini soldan sağa oku. Eğim büyüdükçe gerilimin büyüklüğü artar. Yatay bir bölümde ise akı sıfırdan farklı olsa bile indüksiyon gerilimi sıfırdır.",
  "moments": {
    "Kuzey": {
      "at": 500,
      "question": "Üçüncü saniyede altın renkli iz sıfır çizgisinden uzakta. İbre neden tam ortada?",
      "description": "İki saniyelik bekleyişte üst iz en yüksek değerinde yatay ilerliyor. Akının o andaki eğimi sıfır, akım da sıfır."
    },
    "Güney": {
      "at": 500,
      "question": "Akı sıfır çizgisinin altında kalırken ibre de sol tarafta mı kalıyor? Bu aralıktaki eğimi nasıl okursun?",
      "description": "Akı negatif ama sabit. Üçüncü saniyede eğim sıfır olduğundan ibre ortada. Mıknatısın öteki kutbunda da aynı durumu görürsün."
    }
  },
  "story": [
    "Bir tel halkayı sabitleyip mıknatısı yaklaştırdın. İbre saptı. Şimdi mıknatısı sabitleyip halkayı aynı biçimde yaklaştırdığını düşün. Yine bir sapma görebilirsin. Hangi durumda mıknatısın hareket ettiğini yalnızca ibreye bakarak söylemek kolay mı?",
    "Daha şaşırtıcı bir düzenek kur. İki bobin de yerinde kalsın. Birinden geçen akımı artırırsan ötekinin içinden geçen manyetik alan değişir. Devresi kapalı olan ikinci bobinde hiçbir parçayı hareket ettirmeden akım oluşturabilirsin. İlk bobinin akımı sabit kaldığında bu etki kaybolur."
  ],
  "core": [
    {
      "heading": "Halkanın içinden ne geçiyor?",
      "body": "Manyetik alanın bir yüzeye dik bileşeniyle yüzey alanını çarp. Düzgün alandaki bu çarpım <strong>manyetik akıyı</strong> (Φ) verir. Yüzeyi döndürmek ya da alanın içinde kalan bölümünü değiştirmek akıyı değiştirir.",
      "more": "Halkanın yönünü hesaba kat",
      "further": "Manyetik alanın büyüklüğü B, yüzey alanı A olsun. θ, yüzeye dik seçtiğin yönle manyetik alan arasındaki açıdır. Yüzey alana dikken akı büyüklüğü en yüksektir. Alan yüzey boyunca uzanıyorsa akı sıfırdır.",
      "formula": "Φ = BA cos θ",
      "formulaNote": "Akının birimi weberdir. 1 Wb = 1 T·m². Her sarımdan aynı akı geçiyorsa N sarımın akı bağı NΦ olur.",
      "advancedFormula": true
    },
    {
      "heading": "Bir saniyede ne kadar değişiyor?",
      "body": "<strong>Faraday yasasına</strong> göre tek sarımda ortalama indüksiyon gerilimi, akı değişiminin geçen süreye bölümünün ters işaretlisidir. Bu gerilime elektromotor kuvvet (EMK) denir. Kapalı bir devrede direnç R ise bu modelde akım I = ℰ/R olur.",
      "more": "Ortalama ve anlık değer",
      "further": "Akı grafiğinin düz bir parçasında iki uç arasındaki eğim her anda aynıdır. Eğri bir parçada tek bir andaki değeri arıyorsan o noktadaki teğetin eğimini al. Her sarımdan aynı akı geçen bir bobinde sonuç sarım sayısıyla çarpılır.",
      "formula": "ℰ<sub>ort</sub> = −N ΔΦ/Δt   ·   ℰ(t) = −N dΦ/dt",
      "formulaNote": "1 Wb/s, 1 volta eşittir. Devrenin kendi değişen akımının etkisini şimdilik ihmal ediyoruz.",
      "advancedFormula": true
    },
    {
      "heading": "Eksi işareti hangi yönü gösteriyor?",
      "body": "<strong>Lenz kuralı</strong> akımın oluşturduğu alanın akıdaki değişime karşı koyduğunu söyler. Sayfanın içine doğru akı artarken akım dışa doğru bir alan üretir. İçe doğru akı azalmaya başlarsa akım yön değiştirir.",
      "more": "Sabit hızda neden iş yapmak gerekir?",
      "further": "Dikdörtgen çerçeve düzgün alana girerken yüksekliği h olan kenar v süratiyle ilerler. Her saniyede hv kadar yeni yüzey alan içine girer. Bu yüzden gerilimin büyüklüğü Bhv olur. Manyetik fren kuvvetine karşı yapılan iş, akım taşınırken direncin ısınmasını sağlar.",
      "formula": "|ℰ| = Bhv   ·   |I| = Bhv/R   ·   P = I²R",
      "formulaNote": "Gerilim ve akım süratle orantılıdır. Dirençte ısınma gücü ise süratin karesiyle orantılıdır.",
      "advancedFormula": true
    },
    {
      "heading": "Bir akım darbesi ne kadar yük taşır?",
      "body": "Akımın birimi amperdir. 1 A, telin kesitinden saniyede 1 coulomb yük geçtiğini anlatır. Akım sabitken yükü bulmak için akımla süreyi çarp. Akım grafiğinde bu, dikdörtgenin işaretli alanıdır.",
      "more": "Gerilim değişirse",
      "further": "Akımı değişen bir devrede grafiği dar zaman dilimlerine ayır. Her birinin işaretli alanını topla. Sabit dirençli tek sarımda, öz indüksiyonu ihmal edince toplam yükü yalnızca başlangıç ve bitiş akılarıyla hesaplayabilirsin.",
      "formula": "Q = ∫ I dt = −ΔΦ/R",
      "formulaNote": "Ters yönlü iki eş darbenin net yükü sıfır olabilir. Isınmayı hesaplarken I² kullanıldığından iki darbe de ısınmaya katkı verir.",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "<a href='#aki-darbesi'>Akım darbesinde</a> bulduğun sonucu hatırla. Aynı ilişkiyi hareket eden çerçevede, raylar üzerinde kayan çubukta ve dönen bobinde ayrı ayrı sına.",
    "experiments": [
      {
        "title": "Aynı akı, ters akım",
        "predict": "Çerçeve yarısına kadar düzgün alana girdiğinde ve çıkarken yarısı içeride kaldığında ölçülen akımlar aynı yönde mi olur?",
        "do": "<a href='#cerceve'>Çerçeve deneyinde</a> başlangıç değerlerine dön. Ön kenarın konumunu sırasıyla 0,15 m, 0,45 m ve 0,75 m yap. Akımla akıyı birlikte izle. <a href='#cerceve-akisi-atolyesi'>Atölyede</a> akım ve güç tahminlerini kaydet.",
        "observe": "İlk ve son konumda akı 15 mWb. Akım önce saatin tersine, son konumda saat yönünde 0,10 A. Ortadaki konumda akı 30 mWb, akım sıfır.",
        "explain": "Çerçeve alana girerken içerdeki yüzeyi büyür, çıkarken küçülür. Çerçevenin tamamı içerideyken ise tel hareket etse bile akı değişmez."
      },
      {
        "title": "Çekme kuvveti ile gücün farkı",
        "predict": "Sürati iki katına çıkarınca çekme kuvveti ve gereken güç aynı oranda mı artar?",
        "do": "<a href='#lenz-guc'>Raydaki çubuğun</a> ayarlarını sıfırla. Çekme süratini önce 2, sonra 4 ve 8 m/s yap. Kuvvet ve güç kartlarını karşılaştır.",
        "observe": "Kuvvetler 0,010 N, 0,020 N ve 0,040 N. Güçler 0,020 W, 0,080 W ve 0,320 W.",
        "explain": "İki kat hızda iki kat kuvvet gerekir. Bir saniyede gidilen yol da iki katına çıktığından harcanan güç dört katına çıkar."
      },
      {
        "title": "Dirençle frenleme ayarı",
        "predict": "Alanı iki katına çıkarırsan ilk fren kuvvetini elde etmek için direnci kaç katına çıkarmalısın?",
        "do": "<a href='#lenz-guc'>Çubuğu</a> başlangıç değerlerine döndür. B değerini 0,5 T’den 1 T’ye çıkar. Devre direncini 2 Ω’dan başlayarak artır.",
        "observe": "Alanı ikiye katladığında kuvvet 0,010 N yerine 0,040 N olur. 8 Ω değerinde ilk kuvveti yeniden elde edersin.",
        "explain": "Akım alanla orantılı. Akım taşıyan uzunluğu L olan çubukta kuvvetin büyüklüğü ILB. Dolayısıyla kuvvet B²/R ile orantılı ve dört kat direnç artışı dengeyi geri getirir."
      },
      {
        "title": "Bir çeyrek turda değişenler",
        "predict": "Bobin bir çeyrek tur döndüğünde akı bağı ve gerilim en büyük değerlerine birlikte mi ulaşır?",
        "do": "<a href='#jenerator'>Jeneratörün</a> başlangıç ayarlarını yükle. Önce 0°, ardından 90°, 180° ve 270° konumlarını incele.",
        "observe": "0° konumunda akı bağı 1 Wb, gerilim 0 V. 90° konumunda akı bağı sıfır, gerilim yaklaşık +62,83 V. 180° ve 270° konumlarında bu büyüklüklerin işaretleri tersine döner.",
        "explain": "Sabit açısal hızla dönen bobinde akı bağı NBA cos(2πft) ile değişir. Eğimin ters işaretlisi 2πfNBA sin(2πft) olur. Gerilim tepesi ile akı tepesinin arasında çeyrek devir vardır."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı yük geçiyor, daha çok ısınıyor",
      "body": "150 ms boyunca 0,10 A taşıyan 2 Ω dirençte 3 mJ enerji açığa çıkar. Aynı yük 75 ms’de geçerse akım iki katına çıkar ve 6 mJ enerji açığa çıkar. Hesapta akımı karesine yükseltmek fark yaratır."
    },
    {
      "title": "Durgun iki bobin",
      "body": "Bir bobinin değişen akımı diğer bobinle ortak manyetik akıyı değiştirebilir. İdeal bir transformatörde iki bobinin uçlarındaki gerilimlerin oranı, sarım sayılarının oranına eşittir."
    },
    {
      "title": "Tam bir turda net yük",
      "body": "Dönen sarım bir tur sonunda başladığı yöne gelir. Direnç sabitse bir yönde geçen yükü öteki yönde geçen yük dengeler. Direnç tam tur boyunca yine de ısınır."
    }
  ],
  "worked": {
    "title": "İbre sapmasının taşıdığı yük",
    "prompt": "Direnci 2 Ω olan tek sarımda akı 150 ms boyunca düzgün biçimde 0’dan 30 mWb’ye çıkıyor. Ortalama gerilimi, akımı ve telden geçen yükü bul. Akının arttığı yüzey yönüne karşılık gelen dolaşımı pozitif al.",
    "steps": [
      "Önce birimleri çevir. 30 mWb = 0,030 Wb ve 150 ms = 0,150 s. Değişim pozitif.",
      "Akının zamana göre eğimi 0,030 / 0,150 = 0,20 Wb/s. Faraday yasasındaki eksi işaretiyle gerilim −0,20 V olur.",
      "Dirence böl. I = −0,20 / 2 = −0,10 A. Akım, pozitif seçtiğin dolaşımın ters yönünde akıyor.",
      "Akımı süreyle çarp. Q = −0,10 × 0,150 = −0,015 C. Yükün büyüklüğü 15 milicoulomb (mC)."
    ],
    "result": "150 ms boyunca 0,10 A büyüklüğünde akım geçti. Akımın işareti yönü gösterir. Geçen yükün büyüklüğünü ise akım grafiğinde sıfır çizgisiyle eğri arasındaki alandan okuyabilirsin."
  },
  "misconceptions": [
    {
      "myth": "Akı en yüksek değerdeyse gerilim de tepededir.",
      "truth": "Dönen bobinde akı eğrisinin tepesinde teğet yataydır. Gerilim o anda sıfırdır."
    },
    {
      "myth": "İndüksiyon akımı her zaman dış alana zıt bir alan oluşturur.",
      "truth": "Dış alanın oluşturduğu akı azalırken akım bu azalmaya karşı koyar. Oluşturduğu alan dış alanı destekleyebilir."
    },
    {
      "myth": "Akım yoksa indüksiyon gerilimi de yoktur.",
      "truth": "İletken yol kesildiğinde yükler uçlarda ayrışabilir. Akımın sürekli dolaşamadığı açık devrede de gerilim ölçülebilir."
    }
  ],
  "glossary": [
    {
      "term": "Manyetik akı (Φ<sub>B</sub>)",
      "definition": "Yüzeye dik manyetik alan bileşeninin yüzey boyunca integrali. Birimi weberdir (Wb)."
    },
    {
      "term": "İndüksiyon EMK'si (ℰ)",
      "definition": "Manyetik akı değişiminin doğurduğu, birim yük başına iş olarak ifade edilen gerilim. Birimi volttur (V)."
    },
    {
      "term": "Lenz kuralı",
      "definition": "İndüklenen akımın alanı, akımın doğmasına yol açan akı değişimine karşı koyar."
    },
    {
      "term": "Hareket EMK'si",
      "definition": "Hareket eden iletkendeki yükler üzerinde manyetik kuvvetin etkisiyle oluşan gerilim."
    },
    {
      "term": "Girdap akımları",
      "definition": "İletkenin içinde dolaşan ve değişen manyetik akıdan kaynaklanan kapalı akımlar."
    },
    {
      "term": "Etkin (RMS) gerilim",
      "definition": "Bir dirençte aynı ortalama ısınma gücünü veren sabit gerilim. Sinüs dalgası için tepe değerinin √2’ye bölümüdür."
    },
    {
      "term": "Öz-indüktans (L)",
      "definition": "Devrenin kendi akımındaki değişime karşı oluşturduğu gerilimi belirleyen katsayı. Birimi henrydir (H)."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Sabit bir kapalı yol için Maxwell–Faraday yasasını ∮ E·dl = −dΦ/dt biçiminde yazabilirsin. Hareketli iletkende yüklerin üzerine etki eden manyetik kuvveti de hesaba katarsın. Devreyle birlikte hareket eden bir gözlemcinin gördüğü elektrik ve manyetik alanların ilişkisi özel göreliliğe uzanır.",
      "Gerçek bir bobinde akımın kendisi de manyetik alan oluşturur. Öz indüktansı L olan bir devrede akımın değişimi L dI/dt + RI = ℰ bağıntısını izler. Zaman sabiti L/R, akımın neden aniden sıçramadığını gösterir."
    ],
    "topics": [
      "Maxwell–Faraday yasası",
      "Öz indüktans",
      "RL devreleri",
      "Özel görelilik"
    ]
  },
  "quiz": [
    {
      "question": "Sabit alanın içinde bir tel halka, yönünü değiştirmeden ilerliyor. Alan düzgün ve halka hep içeride. İndüksiyon gerilimi ne olur?",
      "options": [
        "Hızla birlikte sürekli artar.",
        "Sıfır kalır.",
        "Halka durduğunda en büyük olur."
      ],
      "answer": 1,
      "explanation": "Manyetik alan, halkanın alanı ve yönü aynı kaldığında akı değişmez. İki kenardaki hareket etkileri birbirini dengeler."
    },
    {
      "question": "Bir çerçevenin içinden geçen akı 0,1 saniyede 20 mWb azalıyor. Tek sarımlı, 2 Ω dirençli devrede ortalama akım kaç amperdir?",
      "options": [
        "−0,10 A",
        "+0,20 A",
        "+0,10 A"
      ],
      "answer": 2,
      "explanation": "ΔΦ = −0,020 Wb. Ortalama gerilim −ΔΦ/Δt = +0,20 V. 2 Ω dirence bölünce +0,10 A bulunur."
    },
    {
      "question": "Sabit süratle çekilen çubukta hızı üç katına çıkarıyorsun. B, L ve R aynı kalıyorsa ısınma gücü nasıl değişir?",
      "options": [
        "Dokuz katına çıkar.",
        "Üç katına çıkar.",
        "Aynı kalır."
      ],
      "answer": 0,
      "explanation": "İndüklenen akım hızla orantılıdır. Akım üç katına çıktığında I²R dokuz katına çıkar."
    }
  ],
  "reasoning": [
    {
      "title": "Bir mıknatısın iki geçişi",
      "example": "Bir mıknatıs bobine yaklaşırken ibre 2 saniye sağa sapıyor. Daha sonra mıknatısı aynı yoldan 1 saniyede geri çekiyorsun. Bobin kapalı devreye bağlı, direnç sabit.",
      "prompt": "Geri dönüşte ikinci sapmanın ortalama büyüklüğü ile yönünü açıkla. İki geçişteki net yük hakkında ne söyleyebilirsin?",
      "model": "Akı değişimi aynı büyüklükte ve ters işaretli. İkinci geçiş yarı sürede olduğundan ortalama akımın büyüklüğü iki katına çıkar ve ibre sola sapar. Öz indüksiyonu ihmal ettiğimiz modelde yükler eşit büyüklükte ve zıt işaretlidir. İki geçişteki net yük sıfırdır."
    }
  ],
  "next": [
    {
      "href": "lorentz-kuvveti.html",
      "title": "Lorentz Kuvveti: Yüklü Parçacık Laboratuvarı",
      "why": "Hareket eden yüklerin manyetik alanda nasıl yön değiştirdiğini incele."
    },
    {
      "href": "alternatif-akim.html",
      "title": "Alternatif Akım: RLC Devresi, Fazörler ve Rezonans",
      "why": "Jeneratörün ürettiği gerilimle farklı devrelerin akımını karşılaştır."
    },
    {
      "href": "maxwell-denklemleri-ve-alanlar.html",
      "title": "Maxwell Denklemleri ve Alanlar: Akı, Dolaşım ve Işık",
      "why": "İndüksiyonun elektromanyetik dalgalarla bağlantısını ara."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · 13.3 Motional Emf",
      "url": "https://openstax.org/books/university-physics-volume-2/pages/13-3-motional-emf",
      "note": "Hareket eden çubukta indüklenen gerilim, kuvvet ve enerji hesabı."
    },
    {
      "title": "The Feynman Lectures on Physics · Cilt II, Bölüm 17: The Laws of Induction",
      "url": "https://www.feynmanlectures.caltech.edu/II_17.html",
      "note": "Hareket EMK'si (v × B) ile zamanla değişen alanın doğurduğu elektrik alanın tek akı kuralında birleşmesi, akı kuralının istisnaları ve öz-indüktans (İngilizce, açık erişim)."
    },
    {
      "title": "MIT OpenCourseWare · 8.02 Physics II: Electricity and Magnetism",
      "url": "https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/",
      "note": "Faraday yasası, Lenz kuralı, manyetik frenleme güç bütçesi ve alternatif akım jeneratörleri üzerine lisans ders notları ve çözümlü problemler (İngilizce)."
    },
    {
      "title": "Wikipedia · Faraday's law of induction",
      "url": "https://en.wikipedia.org/wiki/Faraday%27s_law_of_induction",
      "note": "Faraday'ın Ağustos 1831 demir halka deneyi, Joseph Henry'nin 1830–1832 çalışmaları, Emil Lenz'in 1834 kuralı ve Maxwell–Faraday denkleminin türetilişi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Mıknatıs en yakındayken ibre neden sıfıra döner?",
    "intro": "Tel halkaya bir mıknatıs yaklaştır. İbre, telden geçen akımın yönünü ve büyüklüğünü gösteriyor. İbreyi okurken halkanın içinden geçen manyetik alanın zamanla nasıl değiştiğini izleyeceğiz.",
    "lens": "Mıknatısın durduğu iki saniyeye odaklan. Üstteki çizgi yataylaşınca alttaki iz nereye geliyor? Kutbu değiştirerek tekrar izle.",
    "practice": "Aynı akı değişimini daha kısa sürede gerçekleştir",
    "takeaway": "İbrenin sapmasını tahmin etmek için akının zamana göre eğimini oku. Mıknatıs beklerken akı sabit kalır, indüksiyon gerilimi sıfıra iner. Geri çekildiğinde eğim ve akımın yönü tersine döner."
  }
};
