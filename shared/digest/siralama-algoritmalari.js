window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["siralama-algoritmalari"] = {
  "slug": "siralama-algoritmalari",
  "predict": "C sıraya girince A ile B hangi konumlarda olacak? Önce geleni harfleri kapatarak da bulabilir misin?",
  "transfer": {
    "prompt": "Başvuru saatine göre dizilmiş bir yarışmacı listesini puana göre yeniden sıralayacaksın. Puanı eşit olanlarda ilk başvuranın önde kalması için algoritmanın hangi özelliğini ararsın?",
    "answer": "Kararlı bir sıralama seçersin. Algoritma puanları eşit iki kaydın birbirine göre sırasını korur. Böylece başvuru saatini yeniden karşılaştırmadan önceki sıralamanın bilgisinden yararlanırsın."
  },
  "title": "Sıralama: Sonucun Sakladığı Bilgi",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 30,
  "tagline": "Aynı puanı alan iki kişinin başvuru sırasını sakla. Puanlara bakınca aynı görünen iki sıralamada biletlerin izlediği yolları karşılaştır.",
  "hook": "İki biletin puanı aynıysa önce gelen yine önde mi kalır? A ve B sırayla gişeye geldi. İkisinin de puanı 2. Sonradan gelen C’nin puanı 1 olursa küçük puanı öne alacaksın. C’yi başa koymanın A ile B’yi nasıl etkilediğine bakalım.",
  "bigIdea": "Eşit puanlıların birbirine göre ilk sırasını her girdide koruyan sıralama yöntemine <strong>kararlı</strong> deriz. A’nın bir basamak gerilemesi sorun yaratmaz. Asıl soru, başlangıçta arkasında olan B’nin önüne geçip geçmediğidir.",
  "story": [
    "Bir etkinliğe önce A, sonra B, en son C başvurdu. Öncelik puanı küçük olan içeri daha erken giriyor. Eşit puan alanlar başvuru sırasına göre bekleyecek. Gişedeki görevli üç bileti masaya dizdi. İlk ikisinin üstünde 2 yazıyor. Üçüncüde 1 var. Şimdi bu bileti başa almanın iki yolunu dene.",
    "Birinci denemede C’yi önce B ile, ardından A ile değiştir. İkincide masayı baştaki hâline döndür ve C’yi doğrudan A ile değiştir. İki fotoğrafın altında da 1, 2, 2 yazacak. Yalnızca puanları alan biri farkı asla göremez. A ile B’ye sorarsan kimin öne geçtiğini hemen söylerler."
  ],
  "core": [
    {
      "heading": "Puanı karşılaştır, bileti taşı",
      "body": "2A ile 2B’deki sayı, sıralamayı belirleyen anahtardır. Harf ise başvuru sırasını hatırlatır. Karar verirken yalnızca sayıya bak. Bir kaydı taşırken puanla harfi birlikte götür.",
      "formula": "a₀ ≤ a₁ ≤ … ≤ aₙ₋₁",
      "formulaNote": "Bu eşitsizlik tek başına yeterli değildir; kayıtların korunması da gerekir. İndisler 0'dan başlar.",
      "more": "İki sıralamayla iki bilgiyi nasıl tutarsın?",
      "further": [
        "Bir biletin puanı karşılaştırma anahtarıdır. Harfi ise o bileti diğerlerinden ayırır. Puanları her seferinde küçükten büyüğe dizerken ilk üç biletin de tam bir kez kaldığını denetle. Harflerden birinin kaybolması, doğru puan dizisine rağmen sonucun hatalı olduğunu gösterir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Uzak bir takasta araya bak",
      "body": "A ile C doğrudan yer değiştirirse A ortadaki B’nin üzerinden atlar. Eşit iki bileti birbirleriyle hiç takas etmeden de ilk sıralarını bozabilirsin. Komşu takaslarında hangi kural bu geçişi engeller?",
      "formula": "key(A) = key(B), başlangıçta A önce<br>Kararlı sonuçta da A önce",
      "formulaNote": "Sonuç kartı yalnız mevcut girdiyi sınar. Tek başarılı örnek bütün girdiler için kararlılık kanıtı değildir.",
      "more": "Komşu takaslarında eşitlik anını incele",
      "further": [
        "Komşu takaslı eklemeli sıralamada bir biletin ötekini geçebilmesi için önce onunla yan yana gelmesi gerekir. Puanlar eşitse bu yöntem takas yapmaz. Seçmeli yöntemdeyse C ile A uzaktan yer değiştirebilir. B kıpırdamadan A’nın önüne geçmiş olur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Sıralı bölüm büyürken",
      "body": "Eklemeli yöntemde soldaki biletler her tur bittiğinde kendi aralarında sıralıdır. Yeni bir bilet en başa girerse hepsinin konumu değişebilir. Seçmeli yöntemde ise her tur bir sonraki yeri kesinleştirir.",
      "formula": "Başlangıç → korunma → bitiş",
      "formulaNote": "Mor bölümün anlamını yanındaki açıklama belirler. Eklemelide 'sıralı' ile 'son yerinde' aynı iddia değildir.",
      "more": "Her turun sonunda doğru kalan önermeyi bul",
      "further": [
        "<strong>Döngü değişmezi</strong>, belirli döngü sınırlarında doğru kalan önermedir. Kabarcıkta sağ son ek, seçmelide sol önek nihai yerindedir. Eklemelide sol önek yalnız kendi içinde sıralıdır; sonra gelen küçük kayıt onu kaydırabilir. Doğruluk kanıtı başlangıcı, her turda korunmayı ve döngü sonunda bütün diziyi kapsamasını ayrı ayrı gösterir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bakmak ile taşımayı ayır",
      "body": "Yan yana duran 2A ve 2B’yi karşılaştırdın. İki sayı eşit olduğu için elini biletlere sürmedin. Sayaçta bir karşılaştırma var, yazma yok. Bir takas yaptığında ise iki yuvaya yazarsın.",
      "formula": "W = 2 × takas sayısı",
      "formulaNote": "Bu sayfadaki üç takaslı sürüm için geçerli; kaydırmalı ekleme veya tamponlu birleştirme için farklı sayım gerekir.",
      "more": "Görüntü adımı ve işlem sayısı neden ayrılır?",
      "further": [
        "<strong>C</strong> yalnız anahtar karşılaştırmalarını, <strong>W</strong> ana diziye yazmaları sayar. Bir gerçek takas W'ye 2 ekler; tur sonu açıklaması yeni görüntü üretip hiçbir karşılaştırma yapmayabilir. İndis denetimleri, çizim ve geçici değişkenler bu sayaçlara dahil değildir. Görüntü hızını değiştirmek C veya W'yi değiştirmez."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Ters çiftleri say",
      "body": "2A, 2B, 1C dizisinde A ve C bir ters çift, B ve C bir başka ters çifttir. A ile B eşit olduğu için ters çift sayılmaz. Yan yana iki ters kaydı değiştirince tam bir terslik giderirsin.",
      "formula": "I = #{(i,j): i&lt;j ve aᵢ&gt;aⱼ}<br>W = 2I<br>Azalan farklı anahtarlarda I = n(n−1)/2",
      "formulaNote": "I boyutsuz bir çift sayısıdır. Uzaktan takas yapan seçmeli için bir takas birden fazla tersliği giderebilir.",
      "more": "Sekiz ve on altı bilet için takas sayısını hesapla",
      "further": [
        "<strong>Terslik</strong>, i&lt;j iken aᵢ&gt;aⱼ olan çifttir; eşitler terslik sayılmaz. Sırası yanlış iki komşuyu takas etmek tam bir tersliği yok eder, diğer çiftlerin toplamını değiştirmez. Bu nedenle kabarcık ve komşu takaslı eklemelinin toplam takası başlangıç terslik sayısına eşittir. Bu, bütün karşılaştırmaların takasla sonuçlandığı anlamına gelmez.",
        "<strong>Komşu takaslarının kesin hesabı</strong> Sekiz kaydı büyükten küçüğe diz. Komşu takaslı Eklemeli yönteminde kaç karşılaştırma ve kaç dizi yazması gerekir? Kayıt sayısını 16’ya çıkardığında bu sayılar kaç katına çıkar?",
        "n farklı anahtarın azalan dizisinde her i&lt;j çifti terstir. Çift sayısı I=8×7/2=28'dir.",
        "Yeni gelen her kayıt öneğin en küçüğüdür. Eklemelinin turları 1,2,…,7 karşılaştırma ve aynı sayıda komşu takası yapar: C=28.",
        "Her takas ana diziye iki kayıt yazar: W=2I=56. Sona git sonucundaki 28 ve 56 bu seçilmiş sayım sözleşmesini doğrular.",
        "n=16 için I=C=16×15/2=120 ve W=240. Oran 120/28=30/7≈4,286. Genel oran C(2n)/C(n)=2(2n−1)/(n−1), n büyüdükçe 4'e yaklaşır.",
        "Sekiz kayıt ters sıralandığında 28 karşılaştırma ve 56 dizi yazması gerekir. Her komşu takası iki yazma demektir. On altı kayıtta sayaçlar 120 ve 240’tır. Sorulan oran her iki sayaç için 120/28 ≈ 4,286’dır. Tam dört çıkmamasını n(n − 1)/2 formülündeki doğrusal terim açıklar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "İlk iki bileti eşit puanlı tut. Üçüncü biletin puanını değiştir ve aynı diziyi üç yöntemle sırala. Sonucu yazarken yalnız puanları verirsen hangi bilgiyi kaybettiğini de açıkla.",
    "experiments": [
      {
        "title": "Üç kayıtla kararlılığı çürüt",
        "predict": "C’yi tek bir takasla başa alırsan daha önce gelen A mı, yoksa B mi önde kalır?",
        "do": "2A, 2B, 1C örneğinde Eklemeli ve Seçmeli yöntemlerini sırayla sona götür. Ardından 2A, 2B, 2C’yi seçip kararlılık gözlemini tekrarla.",
        "observe": "1C ile biten girdide Eklemeli, A’yı B’nin önünde tutar. Seçmeli, B’yi A’nın önüne geçirir. Üç puan da 2 olunca iki yöntemde de ilk sıra korunur.",
        "explain": "Bir tek ters örnek kararlılık iddiasını çürütür. Tüm puanların eşit olduğu denemenin başarılı olması, her başka girdide de sıranın korunacağını göstermez."
      },
      {
        "title": "Zaten sıralı olmak kime yarar?",
        "predict": "Artan sekiz puanda tek turdan sonra durabilen bir yöntem var mı? Hangisi bütün çiftleri karşılaştırır?",
        "do": "Sekiz kayıtla Artan’ı seç. Her yöntemi sona götür. Karşılaştırma sayılarıyla yazma sayılarını ayrı ayrı not et.",
        "observe": "Kabarcık ve Eklemeli C=7, W=0; Seçmeli C=28, W=0. Görüntü hızı son sayaçları değiştirmez.",
        "explain": "Kabarcık tek takassız turla durur. Eklemeli her yeni kaydı öneğin sonuyla bir kez kıyaslar. Seçmeli, kalan minimumu aramayı sürdürür: 7+6+…+1=28. Sıfır yazma, sıfır çalışma demek değildir."
      },
      {
        "title": "Terslikler yazma sayısını söylesin",
        "predict": "Sekiz bilet ters sıradaysa kaç komşu takası gerekir? On altı bilette bu sayı tam dört katına çıkar mı?",
        "do": "Azalan girdide Eklemeli’yi sekiz ve on altı kayıt için sona götür. Sonra aynı iki girdiyi kabarcık sıralamasıyla karşılaştır.",
        "observe": "n=8 için C=28, W=56; n=16 için C=120, W=240. Karşılaştırma ve yazma oranı 120/28≈4,286; tam 4 değil.",
        "explain": "Her çift terstir: I=n(n−1)/2. Bu girdide her karşılaştırma bir komşu takasını tetikler. n²'nin katsayısı büyümeyi belirler; −n terimi sonlu boyuttaki oranı dört değerinden ayırır. Oran büyük n'de dörde yaklaşır."
      },
      {
        "title": "Mor bölüm bir söz veriyor",
        "predict": "İlk iki bilet sıraya girdiyse konumları da kesinleşmiş midir? Son biletin puanını düşürürsen ne olur?",
        "do": "2A, 2B, 1C örneğini Eklemeli ile çalıştır. İkinci görüntü adımında mor bölümün içini oku. C başa geçince aynı biletlere tekrar bak.",
        "observe": "Eklemelide ilk tur sonunda önek 2A,2B sıralıdır; sonuçta ikisi de sağa kayar. Kabarcığın ilk tur sonunda sağdaki 2B nihai yerindedir. Morun iki durumda farklı bir garantisi vardır.",
        "explain": "Eklemeli yalnız işlenen öneğin iç düzenini korur; henüz okunmayan 1C daha küçüktür. Kabarcık bir tam taramayla kalan maksimumu sona taşımıştır. Yerel bir önermeyi bütün dizi hakkında daha güçlü bir önermeye çevirmemek, doğruluk kanıtının özüdür."
      }
    ]
  },
  "wow": [
    {
      "title": "Sabit duran bilet",
      "body": "Seçmeli sıralamada B, ikinci yerinden ayrılmaz. Buna rağmen A ile B’nin aralarındaki sıra tersine döner. Bir kaydın kendi konumuna bakmak yetmeyebilir."
    },
    {
      "title": "2.016 kıyas, en çok 63 takas",
      "body": "n=64 için seçmeli her girdide 63+…+1=2.016 anahtar karşılaştırması yapar. Her turda en çok bir takas vardır: en çok 63 takas, 126 ana dizi yazması. Karşılaştırmayı ve yazmayı ayrı saymak algoritmaların farklı maliyetlerini açığa çıkarır."
    },
    {
      "title": "Önce ikinci anahtar",
      "body": "Üç kayıt düşün: Banu Demir, Cem Aras, Ada Demir. Önce ada göre sırala: Ada, Banu, Cem. Sonra soyada göre kararlı sırala: Cem Aras, Ada Demir, Banu Demir. İkinci geçiş aynı soyadı grubunda ilk geçişin ad sırasını korur. İki ayrı sıralamayla soyad–ad düzeni kurulabilir."
    }
  ],
  "worked": {
    "title": "Bir sırada iki doğru sonuç",
    "prompt": "Gişede 2A, 2B, 1C sırası var. C’yi önce komşularıyla, sonra doğrudan A ile değiştir. Sonuçtan başvuru sırasını hangi durumda okuyabilirsin?",
    "steps": [
      "C’yi önce B ile değiştir. 2A, 1C, 2B oldu. Sonra C’yi A ile değiştir. Son sıra 1C, 2A, 2B. A hâlâ B’den önce.",
      "İlk sıraya dön. En küçük puan C’de. Onu doğrudan A ile değiştirince 1C, 2B, 2A elde edersin. Arada kalan B artık A’dan önce.",
      "Harfleri kapat. İki sonuçta da yalnızca 1, 2, 2 görürsün. Kaybolan bilgiyi yakalamak için eşit puanlı kayıtların kimliğine ihtiyacın var."
    ],
    "result": "Komşularla ilerleyen C, A ile B’nin sırasını korudu. Uzaktan takas yapan seçmeli yöntem ise ters çevirdi. Bu tek örnek, seçmeli yöntemin bu sürümünün kararlı olmadığını gösterir."
  },
  "misconceptions": [
    {
      "myth": "Doğru sıralanmış bir sonuç mutlaka kararlıdır.",
      "truth": "Anahtarlar sıralı olsa bile eşit anahtarların kimlik sırası değişebilir. 1C,2B,2A doğru sıralıdır; 2A,2B,1C girdisinin kararlı sonucu değildir."
    },
    {
      "myth": "Bir örnekte sıra korunuyorsa algoritma kararlıdır.",
      "truth": "Sonuç kartı mevcut girdiyi değerlendirir. Evrensel kararlılık için bütün geçerli girdileri kapsayan gerekçe gerekir; eşitlerin komşu takasında geçememesi böyle bir gerekçedir."
    },
    {
      "myth": "Mor kayıtlar her algoritmada nihai yerlerindedir.",
      "truth": "Eklemelinin mor öneği yalnız kendi içinde sıralıdır. Sonradan işlenen küçük kayıt bu öneğin içine yerleşebilir."
    },
    {
      "myth": "Görüntü adımı sayısı çalışma süresidir.",
      "truth": "Kareler karşılaştırma, takas ve açıklama olaylarını içerir. Donanım, çizim ve programlama ayrıntıları ölçülmediği için bu sayaçlardan saniye sonucu çıkarılamaz."
    }
  ],
  "glossary": [
    {
      "term": "Anahtar",
      "definition": "Bir kaydı sıralarken karşılaştırılan değer."
    },
    {
      "term": "Permütasyon",
      "definition": "Özgün öğeleri eksiltmeden veya çoğaltmadan yeniden sıralama."
    },
    {
      "term": "Kararlılık",
      "definition": "Eşit anahtarlı kayıtların başlangıçtaki göreli sırasını bütün geçerli girdilerde koruma özelliği."
    },
    {
      "term": "Önek / son ek",
      "definition": "Bir dizinin başından / sonundan alınan kesintisiz bölümü."
    },
    {
      "term": "Döngü değişmezi",
      "definition": "Döngünün belirtilen sınırlarında her yinelemede doğru olan önerme."
    },
    {
      "term": "Terslik",
      "definition": "i&lt;j olmasına rağmen soldaki anahtarın sağdakinden büyük olduğu kayıt çifti."
    },
    {
      "term": "Sayım sözleşmesi",
      "definition": "Hangi işlemin hangi sayaca kaç birim eklediğini belirleyen açık ölçüm modeli."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Algoritmalara Giriş ve Ayrık Matematik dersleri burada buluşur. Döngü değişmezi, matematiksel tümevarımın programdaki karşılığıdır: başlangıçta doğru olduğunu göster, bir tur doğruysa sonraki turda da doğru kaldığını kanıtla, bitişte hedef önermeyi çıkar. Kayıtların korunması ile anahtarların sıralanması ayrı yükümlülüklerdir.",
      "Algoritma Analizi'nde terslik sayısı bir ilerleme ölçüsüdür: negatif olamaz ve her yanlış komşu takası onu bir azaltır. Böylece yalnız sonlanma değil, kesin takas sayısı da elde edilir. Farklı bir uygulamaya geçerken bu hesabı yeniden kurmak gerekir; ikili arama karşılaştırmaları azaltabilir ama dizi içinde kayıt taşımanın maliyetini kendiliğinden ortadan kaldırmaz."
    ],
    "topics": [
      "Tümevarım",
      "Döngü değişmezleri",
      "Algoritma doğruluğu",
      "Terslik sayısı",
      "En iyi ve en kötü durum",
      "Çok anahtarlı sıralama"
    ]
  },
  "quiz": [
    {
      "question": "2A,2B,1C girdisinin hangi sonucu hem doğru hem kararlıdır?",
      "options": [
        "1C,2B,2A",
        "1C,2A,2B",
        "2A,1C,2B",
        "1C,1C,2A"
      ],
      "answer": 1,
      "explanation": "Anahtarlar artmalı, bütün kayıtlar korunmalı ve eşit 2'lerde A, B'den önce kalmalıdır. Diğer seçenekler bu üç koşuldan en az birini bozar."
    },
    {
      "question": "Eklemelinin ilk turunda 2A,2B öneği sıralı. Henüz işlenmeyen 1C için ne söylenebilir?",
      "options": [
        "Önek artık hiç değişmez",
        "1C öneğe girince iki 2 sağa kayabilir",
        "1C silinmelidir",
        "Bu durum algoritmanın hatalı olduğunu gösterir"
      ],
      "answer": 1,
      "explanation": "Değişmez öneğin kendi içindeki sırasıdır; nihai konum sözü vermez. 1C başa yerleşince yine sıralı, bu kez üç kayıtlık bir önek oluşur."
    },
    {
      "question": "Azalan 10 farklı kaydı komşu takaslı Eklemeli ile sıralarken kaç ana dizi yazması gerekir?",
      "options": [
        "9 yazma",
        "45 yazma",
        "90 yazma",
        "100 yazma"
      ],
      "answer": 2,
      "explanation": "10×9/2=45 terslik vardır. Her komşu takası bir tersliği yok edip iki ana dizi yazması yapar: W=90. Bu sayı geçici skaler atamaları içermez."
    }
  ],
  "next": [
    {
      "href": "siralama-yarisi.html",
      "title": "Sıralama Yarışı: İş Sayacı",
      "why": "Aynı girdide karşılaştırma, ana dizi ve tampon yazmalarının ayrı maliyetlerini karşılaştır."
    },
    {
      "href": "algoritmalar.html",
      "title": "Algoritmalar: Adımları Say",
      "why": "Adım, doğruluk ve çalışma maliyeti düşüncesini başka problemlere taşı."
    },
    {
      "href": "veri-yapilari.html",
      "title": "Veri Yapıları Laboratuvarı",
      "why": "Kaydı hangi yapıda tuttuğunun taşıma ve erişim maliyetini nasıl değiştirdiğini incele."
    }
  ],
  "sources": [
    {
      "title": "NIST DADS · Bubble sort",
      "url": "https://xlinux.nist.gov/dads/HTML/bubblesort.html",
      "note": "Komşu takası, takassız turda durma ve kararlılık. Deney sayaçları sayfanın belirli uygulamasından hesaplandı."
    },
    {
      "title": "NIST DADS · Selection sort",
      "url": "https://xlinux.nist.gov/dads/HTML/selectionSort.html",
      "note": "Takaslı seçmelinin kararsızlığı; yerleştirmeli sürümle farkı."
    },
    {
      "title": "MIT OCW 6.006 · Insertion sort, merge sort (2011)",
      "url": "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/mit6_006f11_lec03/",
      "note": "Kayıt permütasyonu, komşu takaslı eklemeli, ters girdi ve karşılaştırma/taşıma ayrımı."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "1C": {
      "at": 650,
      "question": "İlk takas bittiğinde A ve B arasına kim girdi? Sonraki takasta hangi iki bilet yer değiştirecek?",
      "description": "Soldan sağa 2A, 1C, 2B var. C, B’nin soluna geçti. C’nin yeni komşusu A ve 1, 2’den küçük."
    },
    "2C": {
      "at": 410,
      "question": "Sıranın son iki biletinde aynı sayıyı görüyorsun. Bu durumda C neden yerinde kalıyor?",
      "description": "B ve C’nin puanları eşit. Eklemeli yöntem, gelen biletin puanı soldakinden küçükse takas yapar. B önde kalır."
    }
  },
  "reading": {
    "question": "İki biletin puanı aynıysa önce gelen yine önde mi kalır?",
    "intro": "A ve B sırayla gişeye geldi. İkisinin de puanı 2. Sonradan gelen C’nin puanı 1 olursa küçük puanı öne alacaksın. C’yi başa koymanın A ile B’yi nasıl etkilediğine bakalım.",
    "lens": "A’nın yeşil, B’nin sarı biletini takip et. C sola giderken bu ikisinin birbirini geçip geçmediğine bak. Sonra C’nin puanını 2 yap.",
    "practice": "Başvuru sırasını koruyabilir misin?",
    "takeaway": "Sayılar doğru sırada olsa bile eşit puanlılar arasındaki sıra kaybolabilir. İki eşit kaydın birbirini geçtiği tek bir örnek, yöntemin kararlılık sözü veremeyeceğini gösterir. Sözün her dizide tutulacağını göstermek içinse taşıma kuralını incele."
  }
};
