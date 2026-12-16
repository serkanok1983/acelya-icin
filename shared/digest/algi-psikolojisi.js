window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["algi-psikolojisi"] = {
  "slug": "algi-psikolojisi",
  "title": "Algı Psikolojisi: Duyumu Ölçmek",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Kanatları değiştir, iki çizgiyi gözüne eşit gelene kadar ayarla. Kendi ölçümlerinde ilk bakışın, başlangıç noktasının ve tekrarın payını araştır.",
  "hook": "Süsleri çıkarınca boyu değişmemiş bir çıta neden gözüne daha kısa gelebilir? Önce çıtaları uç uca hizala. Sonra eşitliğe göz kararıyla ulaştığın noktayı kendin ölç.",
  "predict": "Sence üstteki gövde mi daha uzun, alttaki mi, yoksa ikisi eşit mi? Karar verirken hangi uçlara baktın?",
  "transfer": {
    "prompt": "Bir seramikçi iki mozaikteki merkez taşlarını eşit görüyor. Birini her denemede küçükten başlayıp büyüttüğünü öğreniyorsun. Çevredeki taşların etkisini başlangıç boyunun etkisinden nasıl ayırırsın?",
    "answer": "Önce çevreyi sabit tutup eşitlik ayarlarını hem büyüterek hem küçülterek toplarım. Sonra çevreyi kaldırır, aynı başlangıçlarla ve karışık sırayla yeniden denerim. İki görünümde aynı yönden başlayan ayarları karşılaştırırım. Fark yalnızca bir yönde çıkarsa bu ayrıntıyı da belirtirim."
  },
  "bigIdea": "Bir çıtanın boyunu cetvelle ölçersin. Sana ne kadar uzun göründüğünü anlamak içinse başka bir çıtayı, ikisini eşit görene kadar ayarlarsın. Bu ikinci ölçümü tekrarladığında hem hangi boyda durma eğiliminde olduğunu hem de kararının ne kadar değiştiğini görebilirsin.",
  "story": [
    "İki kişi aynı resme bakıp “Üstteki daha uzun” diyebilir. Biri için alt çıtayı bir milimetre uzatman yeter. Öteki üç milimetre daha ister. “Hangisi uzun?” sorusu ikisine de aynı yanıtı verdirdi. “Eşit görünmesi için ne kadar ekleyelim?” sorusu ise aralarındaki farkı açığa çıkardı. Algı araştırmacıları bu ikinci yönteme <strong>ayarlama yöntemi</strong> diyor.",
    "Öğleden sonra deneyi bir daha kurdun. İlk denemede çok kısa bir çıtadan başlayıp boyunu uzattın, ikinci denemede uzun bir çıtayı kısalttın. İkisinde de ilk kez “oldu” dediğin yerde durdun. Eşit gördüğün dar bir aralık varsa iki yönden o aralığın farklı kenarlarına varmış olabilirsin. Bunu araştırmak için başlangıç yönlerini sırayla ya da karışık verip her iki yönde yeterince deneme toplarsın.",
    "Başka bir yöntem de her seferinde ayrı bir çift göstermek. Alt çıtanın boyunu bu kez deneyi kuran kişi önceden seçer. Sen yalnızca hangisinin daha uzun göründüğünü söylersin. Her boyda “alttaki” yanıtının oranını çıkar. İki yanıtın eşit sıklıkta beklendiği boy, öznel eşitliği kestirmenin başka bir yoludur. İki yöntem farklı değerler verirse önce sırayı, başlangıçları ve yanıt verme kuralını incele."
  ],
  "core": [
    {
      "heading": "Eşitlik için iki ayrı ölçü",
      "body": "Üst çizginin boyuna %100 diyelim. Alt çizgiyi %106’ya getirdiğinde eşit görüyorsan onu fiziksel eşitliğin altı yüzde puanı ötesine uzattın. Aynı koşulda birçok kez durduğun yerlerin ortalaması, <strong>öznel eşitlik noktanı</strong> tahmin etmenin bir yoludur.",
      "formula": "sapma = <span class=ov>x</span> − gerçek,  SH = s / √n,  t = sapma / SH",
      "formulaNote": "n deneme sayısı, s örneklem standart sapması, SH ise standart hatadır. Tüm ayarlar aynıysa SH sıfır olur ve t oranını hesaplayamazsın.",
      "more": "Ortalama ne kadar kararlı?",
      "further": [
        "Diyelim ki üç ayarın %106, %108 ve %110. Ortalama %108, örneklem standart sapması 2 yüzde puanı. Aynı koşulda bağımsız tekrarlar varsayarsan ortalamanın standart hatası yaklaşık 1,15 puan olur. Öğrenme, yorgunluk veya bir önceki kararı hatırlama bu varsayımı zayıflatabilir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Bir farkı ne zaman seçersin?",
      "body": "100 birimlik bir çizgide 3 birim farkı seçebiliyorsun. 200 birimlik bir çizgide aynı başarı için 6 birim gerekirse oran iki durumda da %3 olur. Bu, <strong>Weber yasasının</strong> öngördüğü örüntüdür. Burada soru değişti. Artık iki çizgiden uzun olanı ne sıklıkta bulduğunu ölçüyorsun.",
      "formula": "Δ = k·S,  p² = 1 − p² ⇒ p = √½ ≈ %70,7",
      "formulaNote": "S başlangıç boyu, Δ aranan fark, k ise Δ/S oranıdır. Kısa bir merdivenin son basamağı, gerçek eşiği tek başına vermez.",
      "more": "Merdiven neden yaklaşık %70,7’yi arar?",
      "further": [
        "İki doğru yanıt üst üste gelince fark azalır. Tek bir yanlışta artar. Aynı düzeyde doğru yanıt olasılığı p ve yanıtlar bağımsızsa aşağı adımın olasılığı p², yukarı adımınki 1 − p² olur. Eşit büyüklükte küçük adımlarla bu olasılıkların dengelendiği bölgeyi ararız.",
        "Doğru yanıt olasılığının farkla değişimini gösteren eğriye psikometrik fonksiyon denir. Fark eşiği bu eğride seçtiğimiz başarı düzeyine karşılık gelir. Çok zayıf uyaranlarda Weber oranı değişebilir."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İki kat büyük mü görünüyor?",
      "body": "Bir dairenin alanına 100 puan ver. Alanı dört katına çıkan ikinci daireye kaç puan verirsin? Fechner, fark edebildiğin adımları sayarak bir ölçek kurdu. Stevens ise izleniminin büyüklüğünü doğrudan bir sayıyla anlatmanı istedi.",
      "formula": "Fechner: ψ = α·ln(S/S₀)  ·  Stevens: ψ = k·Sᵃ ⇔ ln ψ = ln k + a·ln S",
      "formulaNote": "ψ duyum büyüklüğünü, S uyaranı gösterir. Kuvvet denklemindeki k ölçek katsayısıdır. Bu katsayı ile Weber oranı farklı niceliklerdir.",
      "more": "Logaritma ve kuvvet modeli nasıl ayrılır?",
      "further": [
        "Fechner’in varsayımına göre fark edilebilir en küçük farkların (FEF) her biri duyumda aynı büyüklükte bir adıma karşılık gelir. Weber oranı sabitse başlangıç değerini her adımda 1 + k ile çarparsın. Bu yüzden her ikiye katlama aynı sayıda adım ekler. Adım sayısı ln(S/S₀) / ln(1 + k) olur.",
        "Stevens’ın kuvvet modelinde üs 0,7 ise alanı dört katına çıkarmak puanı yaklaşık 2,64 ile çarpar. İki modelin aynı alanlar için verdiği puanları kendi yanıtlarınla karşılaştır. Birkaç yanıtın bir modele yakınlığı bütün gözlemciler için yeterli kanıt sayılmaz."
      ],
      "advancedFormula": true
    },
    {
      "heading": "İsabetleri ve yanlış alarmları birlikte say",
      "body": "Gürültülü bir resimde silik bir leke arıyorsun. Leke varken “var” dersen isabet, leke yokken “var” dersen yanlış alarm kaydedilir. Emin olamadığında da “var” demeye başlarsan iki oran birden artabilir. Duyarlılığı yorumlarken ikisine de bak.",
      "formula": "d′ = z(H) − z(F),  c = −[z(H) + z(F)] / 2,  AUC = Φ(d′/√2)",
      "formulaNote": "Φ standart normal dağılımın birikimli olasılığını, z ise tersini verir. Kısa dizilerde bu hesapların belirsizliği yüksektir.",
      "more": "İki orandan duyarlılık ve karar ölçütüne",
      "further": [
        "Leke olan 16 resmin 12’sine, boş olan 16 resmin 4’üne “var” dedin. Uç oranlarda sonsuz değerleri önlemek için sayfa her paya 0,5 ve paydaya 1 ekler. İsabet H = 12,5/17 ≈ 0,735 ve yanlış alarm F = 4,5/17 ≈ 0,265 olur.",
        "Eşit varyanslı normal modelde iç tepkinin iki dağılımı arasındaki uzaklığı d′, karar sınırını c ile gösteririz. Bu örnekte z(H) ≈ 0,63 ve z(F) ≈ −0,63. Buradan d′ ≈ 1,26 ve c ≈ 0 çıkar.",
        "Ölçütü kaydırınca oluşan yanlış alarm ve isabet çiftleri ROC eğrisini çizer. Örnekte eğri altındaki alan yaklaşık 0,81. Modelde rastgele seçilen lekeli bir resmin boş bir resimden daha güçlü iç tepki üretme olasılığı budur."
      ],
      "advancedFormula": true
    },
    {
      "heading": "Hangi yanılgının bedeli ağır?",
      "body": "Bir fotoğraf arşivinde nadir bir kuşu ararken kaçırdığın kareyi bir daha bulamayacaksın. Fazladan işaretlediğin kareyi ise sonra eleyebilirsin. Böyle bir durumda daha az ipucuyla “var” demenin bir gerekçesi var. Bu karar sınırına <strong>ölçüt</strong> diyoruz.",
      "formula": "c* = ln β / d′,  β = [(1 − p)/p] · [(D<sub>DR</sub> + M<sub>YA</sub>) / (D<sub>İ</sub> + M<sub>K</sub>)]",
      "formulaNote": "D doğru ret (DR) veya isabetin (İ) değerini, M yanlış alarm (YA) veya kaçırmanın (K) maliyetini temsil eder. Ödül ve maliyetler simetrikse ikinci çarpan 1 olur.",
      "more": "Sıklık ve hata bedeli sınırı nasıl etkiler?",
      "further": [
        "İç tepkinin ortalamaları −d′/2 ve +d′/2, varyansları 1 olsun. Sinyalin olasılığı p iken iki hatanın bedeli aynıysa doğru yanıt oranını en yüksek yapan sınır ln((1 − p)/p)/d′ olur. d′ pozitifken sinyal sıklaştıkça sınır düşer.",
        "Önceki örnekte p = 0,75 ve d′ ≈ 1,26 al. Sınırı sıfırdan yaklaşık −0,87’ye indirirsen beklenen isabet %93’e, yanlış alarm %60’a yaklaşır. Dört resmin üçü lekeli olduğundan toplam doğruluk yaklaşık %74’ten %80’e çıkar."
      ],
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href=\"#ayar-izleri\">altı örnek ayarı</a> incele. Ardından <a href=\"#panel-il\">kendi ayarlarını</a> karşılaştır ve <a href=\"#mozaik-merkezi-atolyesi\">mozaikteki iki taşı</a> göz kararıyla değerlendir. Çizgi denemeleri bu sayfa açıkken tutulur. Aşağıdaki deney notlarını kaydedersen daha sonra yeniden açabilirsin.",
    "experiments": [
      {
        "title": "Hangi yönden başladın?",
        "id": "deney-muller-lyer-i-kendi-gozunde-olc",
        "predict": "Alt çizgiyi kısadan başlayarak uzatırsan sence nerede durursun? Ters yönden geldiğinde aynı boyu bulur musun?",
        "do": "Müller-Lyer çiziminde alt çizgiyi ayarla. <strong>Eşit görünüyor</strong> düğmesiyle altı deneme yap. Kanat uzunluğunu sıfıra indirip aynı başlangıçlardan yeniden dene. Başlangıç sırasını başa almak için önce <strong>Varsayılana dön</strong> düğmesini kullan.",
        "observe": "Deneme listesinin üstünde aynı kanat ayarına ait kısa ve uzun başlangıçları bul. Her grupta kaç ölçüm var? Hangi ortalama %100’e yakın?",
        "explain": "İlk boyu değiştirince durduğun yer de değişiyorsa kanat etkisini araştırırken aynı başlangıçları karşılaştır. Bir yönde az deneme varsa daha fazla ölçüm yap."
      },
      {
        "title": "Basamak sayısı artarsa",
        "id": "deney-weber-orani-ve-kisa-merdivenin-yalani",
        "predict": "Modeldeki gözlemci için Weber oranı %3. Altı dönüşten on iki dönüşe geçince sonucun bu sayıya yaklaşacağını düşünüyor musun?",
        "do": "Weber yasasında k değerini 0,030 ve tohumu 1 bırak. <strong>200 merdiven yürüt</strong>. Önce 6, sonra 12 dönüşle tekrarla. Kendi merdiveninde üst ya da alt çizgiyi seç.",
        "observe": "Kısa dizide dönüşlerden hesaplanan oran %4,43, tüm yanıtlardan hesaplanan %2,90. Uzun dizide %3,89 ve %2,92. Hangi hesap dizi uzunluğundan daha çok etkilendi?",
        "explain": "İlk basamakta fark %25. İlk birkaç dönüş, eşiğin çok üzerinde kalabilir. Bütün yanıtlardan yararlanan yöntem, hangi eşik değerinin gözlemleri daha olası kıldığını hesaplar."
      },
      {
        "title": "Dairenin alanına puan ver",
        "id": "deney-alanlari-sayiyla-soyle-logaritma-mi-kuvvet-mi",
        "predict": "Sol dairenin alanı 100 puansa dört katı alan için 400 puan verir misin?",
        "do": "Fechner ve Stevens deneyinde on daireye puan ver. Eksenleri değiştirip her iki modelin tahminlerini incele. Sonra Fechner sayacında uyaranı önce iki, ardından dört katına çıkar.",
        "observe": "İlk tohumda model gözlemcinin kuvvet üssü 0,826. Yeni benzetimde 0,644. Aynı büyüme kuralını kullandığın hâlde hesaplanan üs nasıl değişti?",
        "explain": "Modele rastgele değişkenlik eklendi. On yanıtla hesapladığın üs örnekten örneğe oynar. Sayacın kuralı ise sabit. İki kez ikiye katlamak iki eşit adım dizisi ekler."
      },
      {
        "title": "Seyrek leke, sık leke",
        "id": "deney-beklenti-gormeyi-degil-karari-kaydirir",
        "predict": "Leke dört resmin üçünde varsa daha sık “var” demek doğru yanıt oranını nasıl etkiler?",
        "do": "Sinyal saptama deneyinde d′ değerini 1,5 bırak. Sinyal olasılığını %75 yap. Ölçüt sıfırken oranları not et. <strong>Doğruluğu en çoklayan ölçüt</strong> düğmesine bas.",
        "observe": "Başlangıç tohumuyla doğruluk %76,3’ten %82,0’ye yükselirken yanlış alarm oranı %52,4’e çıkıyor. Her biri için hangi resimleri paydaya aldığını açıkla.",
        "explain": "Yanlış alarm yalnızca boş resimler üzerinden hesaplanır. Doğruluk tüm resimleri kapsar. Bu örnekte daha çok leke yakalamanın kazancı, boş resimlerdeki kaybı aştı. Modelin duyarlılığı sabit kaldı."
      }
    ]
  },
  "wow": [
    {
      "title": "Bir gözlem, iki soru",
      "body": "Bir kez tam %100’ü bulabilirsin. Bir sonraki denemede nerede duracağını anlamak için önceki ayarlarının ne kadar değiştiğini de bilmen gerekir."
    },
    {
      "title": "Değişen payda",
      "body": "Yüz fotoğraftan yalnızca birinde kuş varsa hep “yok” diyerek %99 doğruluk elde edersin. Tek kuşu kaçırmış olman, amacını bilmeden bu oranı yorumlamanın güçlüğünü gösterir."
    },
    {
      "title": "Kaç karar gerekiyor?",
      "body": "Eşit olasılıklı sekiz konumu üç evet-hayır sorusuyla ayırabilirsin. Her yanıtta geriye kalan konumların yarısını ele. Tepki süresi deneyinde seçenek sayısını her ikiye katladığında benzer bir süre eklenip eklenmediğine bak."
    }
  ],
  "worked": {
    "title": "Bir çizgi, iki başlangıç",
    "prompt": "Üst çizgi %100. Alt çizgiyi kısadan başlayıp uzattığında %100 ile %104’te, uzundan başlayıp kısalttığında %112 ile %116’da durdun. Bir arkadaşın her seferinde %107 ile %109 arasında durduğunu söylüyor. Kayıtların bu yorumu destekliyor mu?",
    "steps": [
      "Dört ayarı topla ve dörde böl. (100 + 104 + 112 + 116) / 4 = 108. Fiziksel eşitliğin sekiz yüzde puanı üzerindesin.",
      "Kayıtları tek tek oku. %108’de hiç durmadın. En küçük ve en büyük ayarın arasında 116 − 100 = 16 puan var.",
      "Şimdi başlangıçlara göre ayır. Kısa başlayan iki ayarın ortalaması %102, uzun başlayanlarınki %114. Grupların ortalamaları arasında 12 puan var.",
      "İki yönden de daha çok deneme yap. Sırayı karıştır. Kanatları kaldırıp aynı başlangıçlarla tekrarla. Hangi farkın sürdüğüne bak."
    ],
    "result": "%108 bütün ayarların ortalaması. Bu dört kayıtta, uzundan başladığın iki denemede de daha yüksek bir değerde durdun. Farkın nedenini sınamak için başlangıç boyunu ve kanatları ayrı ayrı değiştirmelisin."
  },
  "misconceptions": [
    {
      "myth": "Çizgilerin eşit olduğunu öğrenirsem artık gözüm de onları eşit görür.",
      "truth": "Uçları cetvelle kontrol ettikten sonra kanatları yeniden aç. Boyları bildiğin hâlde ilk izlenimin sürebilir. Kendi izlenimini tek bir doğru yanıta uydurman gerekmez."
    },
    {
      "myth": "Eşiğin altındaki hiçbir farkı seçemem.",
      "truth": "Bu deneyde eşik, doğru yanıt oranının yaklaşık %70,7 olduğu düzeydir. Daha küçük bir farkı da bazen seçebilirsin. İki seçenekten birini rastgele seçsen bile ortalama başarı %50 olur."
    },
    {
      "myth": "Daha çok isabet, daha yüksek duyarlılık demek.",
      "truth": "Her resme “var” de. Bütün lekeleri bulursun ama boş resimlerin tamamı da yanlış alarm olur. Bu yüzden isabeti ve yanlış alarmı kendi paydalarıyla birlikte incele."
    },
    {
      "myth": "Ekrandaki süre yalnızca düşünme hızımı gösteriyor.",
      "truth": "Telefonun görüntüyü çizmesi ve dokunuşu kaydetmesi de zaman alır. İki ölçümü karşılaştırmak için cihazı ve yanıt biçimini sabit tut, hataları da say."
    }
  ],
  "glossary": [
    {
      "term": "Psikofizik",
      "definition": "Fiziksel uyaranın büyüklüğüyle kişinin bu uyaranı nasıl algıladığı arasındaki ilişkiyi ölçen araştırma alanı."
    },
    {
      "term": "Öznel eşitlik noktası (ÖEN)",
      "definition": "Karşılaştırdığın uyaranın, sabit tuttuğun uyarana eşit göründüğü değer. Ayarlama yönteminde aynı koşulda verdiğin birden çok kararla tahmin edilir."
    },
    {
      "term": "Fark edilebilir en küçük fark (FEF)",
      "definition": "İki uyaranı, deneyde seçilen başarı düzeyinde ayırt etmene yetecek fark. Bu merdiven deneyinde hedef yaklaşık %70,7 doğru yanıttır."
    },
    {
      "term": "Weber oranı (k)",
      "definition": "Fark eşiğini standart uyaranın büyüklüğüne bölerek bulduğun Δ/S oranı. Birçok koşulda orta şiddetteki uyaranlar için yaklaşık sabit kalır."
    },
    {
      "term": "Psikometrik fonksiyon",
      "definition": "Bir uyaran değişirken belirli bir yanıtın olasılığının nasıl değiştiğini gösteren eğri."
    },
    {
      "term": "Duyarlılık (d′)",
      "definition": "Eşit varyanslı normal modelde sinyalin olduğu ve olmadığı iki iç tepki dağılımının ortalamaları arasındaki uzaklık. Birimi ortak standart sapmadır."
    },
    {
      "term": "ROC eğrisi",
      "definition": "Karar ölçütünü değiştirirken oluşan yanlış alarm ve isabet oranlarını eşleştiren eğri. Yatay eksende yanlış alarm, düşey eksende isabet oranı bulunur."
    },
    {
      "term": "Hick–Hyman yasası",
      "definition": "Eşit olasılıklı seçeneklerle yapılan bazı görevlerde her ikiye katlamanın tepki süresine yaklaşık aynı süreyi eklediği örüntü. Modeli TS = a + b·log₂ n biçiminde yazabilirsin."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Çizgi deneyini bir araştırmaya dönüştür. Kısa ve uzun başlangıçları eşit sayıda kullan. Grubun yarısı önce kanatlı, öteki yarısı önce kanatsız çizgileri görsün. Her kişinin iki koşul arasındaki farkını hesapla. Sonra sırayı tersine çevirmenin sonucu değiştirip değiştirmediğine bak. Böylece pratik yapmanın etkisini kanatların etkisinden ayırmaya bir adım daha yaklaşırsın.",
      "Şimdi denemelerin süresini de ölç. Bir katılımcı hızlandığında hata sayısı artıyor mu? Çok yavaş birkaç yanıt ortalamayı nasıl değiştiriyor? Tepki sürelerini karşılaştırırken ortancayı da hesapla. İnsanların karar vermeden önce ne kadar kanıt beklediğini inceleyen modeller, hem yanıtın doğruluğunu hem de süresini birlikte açıklamaya çalışır."
    ],
    "topics": [
      "Psikometrik fonksiyon uydurma",
      "Uyarlamalı psikofizik yöntemler",
      "Sinyal saptama ve karar kuramı",
      "z-ROC ve eşit olmayan varyans",
      "Bilgi kuramı ve tepki süresi",
      "Hız–doğruluk ödünleşimi",
      "Ölçme kuramı ve ölçek türleri"
    ]
  },
  "quiz": [
    {
      "question": "Altı ayarın ortalaması %108. Kısa başlayan üç denemenin ortalaması %100 ise uzun başlayanların ortalaması kaç?",
      "options": [
        "%108",
        "%116",
        "%104",
        "%100"
      ],
      "answer": 1,
      "explanation": "İki grupta eşit sayıda ayar var. %108 iki ortalamanın tam ortasında. Kısa grup sekiz puan aşağıdaysa uzun grup sekiz puan yukarıda olmalı. Alıştırmada uçlar arası farkı 20 yapıp iki grubu ayır."
    },
    {
      "question": "Bir resim dizisinde hem isabet hem yanlış alarm oranı arttı. Bunu hangi değişiklik tek başına açıklayabilir?",
      "options": [
        "Boş resimlerin sayısını bilmek",
        "Emin olmadığında da “var” demek",
        "Yanıtları daha geç kaydetmek"
      ],
      "answer": 1,
      "explanation": "Karar ölçütünü düşürdüğünde hem lekeli hem boş resimlerde daha sık “var” yanıtı çıkabilir. Bu örüntüden tek başına duyarlılığın artıp artmadığını çıkaramazsın."
    },
    {
      "question": "Tepki süresi ölçümüne her denemede aynı 60 ms'lik cihaz gecikmesi ekleniyor. Hick–Hyman doğrusu TS = a + b·log₂ n'de ne değişir?",
      "options": [
        "Yalnız eğim b artar",
        "Yalnız kesişim a 60 ms artar",
        "a ve b ikisi de 60 ms artar",
        "Hiçbir şey değişmez"
      ],
      "answer": 1,
      "explanation": "Her ölçüme aynı 60 ms eklenirse iki ölçümün farkı değişmez. Doğru, eğimini koruyarak 60 ms yukarı kayar. Gecikmeyi değiştirerek sonucu sınayabilirsin."
    }
  ],
  "next": [
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Bir işareti kaçırmakla boş bir resimde işaret bulmak, hipotez sınamasındaki hangi iki hata türüne karşılık gelir?"
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Bir ipucunu yorumlarken olayın baştan ne kadar sık görüldüğünü hesaba kat. Aynı kanıtı iki ayrı başlangıç olasılığıyla tart."
    },
    {
      "href": "karar-ve-bilissel-yanliliklar.html",
      "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
      "why": "Bir seçeneği ne kadar sık kazandırdığına göre değerlendir. Sonra ödülleri değiştirip aynı kararda kalıp kalmadığını incele."
    },
    {
      "href": "bellek-ve-ogrenme.html",
      "title": "Bellek ve Öğrenme: Unutma Eğrisi, Seri Konum, Çalışma Belleği, Yanlış Anılar",
      "why": "İlk izlenimini kaydetmekle onu ertesi gün hatırlamak arasındaki farkı, tekrar öğrenme ve hatırlama deneyleriyle araştır."
    }
  ],
  "sources": [
    {
      "title": "OpenStax · Psychology 2e, 5.1 Sensation versus Perception",
      "url": "https://openstax.org/books/psychology-2e/pages/5-1-sensation-versus-perception",
      "note": "Mutlak eşik, fark eşiği, Weber yasası ve sinyal saptama kuramına giriş (İngilizce, açık ders kitabı)."
    },
    {
      "title": "H. Levitt (1971) · Transformed up-down methods in psychoacoustics",
      "url": "https://pubmed.ncbi.nlm.nih.gov/5541744/",
      "note": "Doğru ve yanlış yanıtların sonraki denemeyi belirlediği merdiven yöntemleri. PubMed’de yayın künyesi."
    },
    {
      "title": "H. Stanislaw ve N. Todorov (1999) · Calculation of signal detection theory measures",
      "url": "https://pubmed.ncbi.nlm.nih.gov/10495845/",
      "note": "İsabet ve yanlış alarm oranlarından duyarlılık ve ölçüt hesabı. PubMed’de makale özeti."
    },
    {
      "title": "Wikipedia · Weber–Fechner law",
      "url": "https://en.wikipedia.org/wiki/Weber%E2%80%93Fechner_law",
      "note": "Weber'in oranı, Fechner'in 1860 tarihli Elemente der Psychophysik'i ve logaritma yasası, yasaların zayıf ve güçlü uyaranlarda bozulması (İngilizce)."
    },
    {
      "title": "Wikipedia · Hick's law",
      "url": "https://en.wikipedia.org/wiki/Hick%27s_law",
      "note": "Hick (1952) ve Hyman (1953) deneyleri, TS = b·log₂(n + 1) biçimi ve yasanın istisnaları (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Ters yönlü kanatlar": {
      "at": 595,
      "question": "Kılavuzlar kanatların hangi noktalarından geçiyor?",
      "description": "Gövde uçları, kanatların birleştiği renkli noktalarda. Sol ve sağ uçları iki kesikli kılavuz birleştiriyor. Kanatların serbest uçları bu çizgilerin dışında ya da içinde kalıyor."
    },
    "Kanatsız uçlar": {
      "at": 795,
      "question": "Cetvelin hangi iki sayısı arasında iki çizginin de aynı noktasına geldin?",
      "description": "Sarı çizgi iki gövdeyi de 120 ile 180 işaretlerinin arasında kesiyor. Gövdelerin sağda kalan bölümlerinin nerede bittiğine bak."
    }
  },
  "reading": {
    "question": "İki çizgiyi eşit gördüğünde cetvel de sana katılır mı?",
    "intro": "Bir resme çerçeve yaptığını düşün. İki çıtanın ucuna farklı yönlere bakan süsler taktın. Birinin gövdesi daha uzun görünüyor. Testereyi eline almadan önce hangi iki noktanın arasını ölçerdin?",
    "lens": "Kanatların gövdeyle birleştiği iki ucu bul. Cetvel gelmeden karar ver. Kanatları kaldırınca kararını değiştirdin mi?",
    "practice": "Ölçümlerini başlangıç boyuna göre ayır",
    "takeaway": "Önce hangi uçları ölçtüğünü söyle. Sonra aynı koşuldaki ayarlarının nerede toplandığını ve ne kadar değiştiğini göster. Bir fark bulursan, kanatlara bağlamadan önce kısa ve uzun başlayan denemelerini ayrı ayrı karşılaştır."
  }
};
