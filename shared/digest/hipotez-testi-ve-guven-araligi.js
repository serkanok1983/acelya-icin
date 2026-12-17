window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["hipotez-testi-ve-guven-araligi"] = {
  "slug": "hipotez-testi-ve-guven-araligi",
  "predict": "İlk dört aralık sarı çizgiyi kapsıyor. Beşincinin merkezi hedefin 2,16 standart hata sağında. Seçtiğin güven düzeyinde bu aralığın sol ucu hedefe ulaşacak mı?",
  "transfer": {
    "prompt": "Bir ölçüm çalışmasında ortalama süre farkı için %95 güven aralığı 0,1 ile 0,3 saniye arasında. Yeni düzenin işe yaraması için en az bir saniye kazanmak gerekiyor. Sonucu nasıl açıklarsın?",
    "answer": "Aralık sıfırı dışarıda bıraktığı için aynı modele dayalı iki yönlü testte sıfır farkı %5 düzeyinde reddederim. Ancak aralığın üst sınırı bile bir saniyenin altında. Bu sonuç istenen büyüklükte bir kazancı desteklemiyor."
  },
  "title": "Hipotez Testi ve Güven Aralığı: Belirsizliği Ölçmek",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 35,
  "tagline": "Bir kesim makinesinin hedefi 50 mm. Örneklem ortalaması 52,16 mm çıkarsa ne dersin? Aralıkların genişliğini değiştir ve test kararının hangi bilgiye bağlı olduğunu gör.",
  "hook": "İki milimetrelik bir sapma seni şaşırtır mı? Bir makine kâğıdı şeritlere ayırıyor. Usta ortalama uzunluğun 50 mm olduğunu söylüyor. Ölçtüğün şeritlerin ortalaması biraz daha yüksek. Makinenin ayarını tartışmadan önce başka bir avuç şerit seçsen ne kadar farklı bir ortalama bulabileceğini düşün.",
  "bigIdea": "İki milimetrelik bir fark, ortalamalar genellikle onda bir milimetre oynuyorsa dikkat çekicidir. Ortalamalar birkaç milimetre oynuyorsa aynı fark pek şaşırtıcı olmayabilir. Karar vermek için <strong>gözlenen farkı, örneklemden örnekleme beklenen değişimle</strong> karşılaştırırız.",
  "story": [
    "Şeritleri kutudan rastgele seçip her grubun ortalamasına cetvelde bir işaret koyduğunu düşün. Bütün işaretlerin aynı noktaya düşmesini beklemezsin. İşaretlerin ne kadar yayıldığı, bir avuç şeritle makinenin genel ortalamasını ne kadar hassas tahmin edebildiğini anlatır.",
    "Şimdi bir kâğıt parçasına eşit uzunlukta iki kol çiz. Kâğıdın ortasını sırayla her işaretin üzerine getir. Hedefi örten kolları say. Modelin ortalamasını sen belirlediğin için bu sayımı yapabiliyorsun. Gerçek makinede bilmediğin şey zaten bu ortalama.",
    "Atölyenin sorusu biraz farklı. Usta sana sınanabilir bir değer önerdi. 50 mm çizgisini kâğıdın altına yerleştirip bu değerin gözlenen ortalamaya ne kadar uzak düştüğüne bakabilirsin. Sınadığın hedefle bilinmeyen gerçek ortalama aynı şey olmak zorunda değil."
  ],
  "core": [
    {
      "heading": "Tek şeritle ortalamayı ayır",
      "body": "Tek tek şeritlerin boyları arasındaki değişkenliği standart sapmayla anlatırız. Aynı sayıda şeritten oluşan örneklemlerin ortalamaları da değişir. Bu ortalamaların dağılımının standart sapmasına standart hata denir.",
      "more": "Kesim sayısını dörtle çarp",
      "further": "Bağımsız, aynı dağılımdan gelen ölçümlerde ortalamanın standart hatası kesim sayısının kareköküyle ters orantılıdır. Standart sapma 10 mm ise 25 kesimde standart hata 2 mm, 100 kesimde 1 mm olur. Aynı şeridi tekrar tekrar ölçmek bu kadar bağımsız kesim sağlamaz.",
      "formula": "SH = σ / √n",
      "formulaNote": "σ tek ölçümün standart sapması, n bağımsız ölçüm sayısı.",
      "advancedFormula": true
    },
    {
      "heading": "Aralık neyi kapsar?",
      "body": "Örneklem ortalamasının iki yanına birer hata payı ekleyerek güven aralığı kurarız. Normal dağılım ve bilinen standart sapmayla %95 düzeyinde her kol yaklaşık 1,96 standart hata uzunluğundadır.",
      "more": "On örnekte neden tam %95 yok?",
      "further": "%95 güven, örneklem alma ve aralık kurma işlemini aynı koşullarda çok sayıda yinelediğinde gerçek ortalamayı kapsayan aralıkların uzun dönemdeki oranını anlatır. On aralıkta dokuzunun ya da onunun hedefi yakalaması olağandır. Veri geldikten sonra eldeki aralığın sınırları da gerçek ortalama da sabittir.",
      "advancedFormula": false
    },
    {
      "heading": "Bir değeri sınamak",
      "body": "Sıfır hipotezin, makinenin ortalama kesim uzunluğunun 50 mm olduğu iddiası olsun. İki yönlü testte hem beklenenden kısa hem de beklenenden uzun bir ortalama bu iddiaya karşı kanıt olabilir.",
      "more": "p değerinin sorduğu soru",
      "further": "Sıfır hipotezi ve model varsayımları doğru olsaydı test istatistiğinin gözlediğin kadar veya daha uç bir değer alma olasılığına p değeri diyoruz. İki yönlü z testinde iki kuyruğu birlikte sayarsın. p değerinden doğrudan hipotezin doğru olma olasılığını okuyamazsın.",
      "formula": "z = (örneklem ortalaması − 50) / SH",
      "formulaNote": "Mutlak değer büyüdükçe iki kuyrukta kalan toplam olasılık küçülür.",
      "advancedFormula": true
    },
    {
      "heading": "Kararın iki tür riski",
      "body": "Hedef doğruyken onu reddetmek birinci tür hatadır. Gerçekte ortalama değişmişken bunu fark edemeyebilirsin. Bu da ikinci tür hatadır. Seçtiğin büyüklükte gerçek bir farkı testin yakalama olasılığına güç denir.",
      "more": "Eşiği ne zaman seçmeli?",
      "further": "Yanlış alarmı azaltmak istersen daha düşük bir anlamlılık düzeyi seçebilirsin. Aynı örneklem büyüklüğünde bu değişiklik belirli bir farkı yakalama gücünü de azaltabilir. İnceleyeceğin farkı, ölçüm sayısını ve karar eşiğini sonuçları görmeden önce belirle.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Her deneyde önce hangi değerin sabit kaldığını yaz. Ardından tek bir ayarı değiştirip öngörünü görüntüyle karşılaştır.",
    "experiments": [
      {
        "title": "Şeritlerin ortalaması",
        "id": "deney-carpiklik-1-n-hiziyla-soner",
        "predict": "Kesim sayısını dört katına çıkarmak aralığın genişliğini dörtte bire mi indirir?",
        "do": "Şerit alıştırmasında %95 güvenle 25 ve 100 kesimi karşılaştır. İki uç arasındaki uzaklığı bul.",
        "observe": "İlk aralık 7,84 mm, ikincisi 3,92 mm genişliğinde. Örneklem ortalaması iki durumda da aynı.",
        "explain": "Standart hata, kesim sayısının kareköküne bölünerek bulunur. Kesim sayısı dört katına çıktığında genişlik yarıya iner."
      },
      {
        "title": "Standart sapmayı da tahmin et",
        "id": "deney-bilinmezken-1-96-yetmez",
        "predict": "Evrenin standart sapmasını bilmediğinde küçük örneklemlerde hangi katsayıya ihtiyaç duyarsın?",
        "do": "Güven aralığı deneyinde normal evren, beş gözlem ve %95 güven seç. Örneklemden hesaplanan s ile kurulan t aralığını, yine s ile kurulan z aralığıyla karşılaştır.",
        "observe": "Aynı verilerde t aralığı daha geniştir. Tekrarlar boyunca hangi yöntemin kapsama oranı %95’e daha yakın?",
        "explain": "Beş gözlemden yayılımı da tahmin etmek belirsizlik getirir. Normal modelde dört serbestlik dereceli t dağılımı bunu hesaba katar."
      },
      {
        "title": "Yanlış alarmı say",
        "id": "deney-p-degerleri-h0-altinda-duzgundur",
        "predict": "Hedef gerçekten doğruyken test hiç reddetme kararı verir mi?",
        "do": "p değeri deneyinde gerçek ortalamayı 50, testi iki yönlü, anlamlılık düzeyini %5 seç. Çok sayıda tekrarın sonucunu oku.",
        "observe": "Reddetme oranı yaklaşık %5 çevresinde olmalı. Tohumu değiştirince aynı sayıyı bulmak zorunda mısın?",
        "explain": "Eşik, doğru bir sıfır hipotezini uzun dönemde ne sıklıkta yanlışlıkla reddedeceğini denetler. Her deney grubunda birebir aynı sayıyı dayatmaz."
      },
      {
        "title": "Yirmi kez şansını dene",
        "id": "deney-gereken-n-ve-yirmi-testin-tuzagi",
        "predict": "Her biri %5 yanlış alarm veren yirmi bağımsız testte en az bir yanlış alarm bekleme olasılığı yarıyı geçer mi?",
        "do": "Güç bölümünde çoklu test sayısını 20’ye ve anlamlılık düzeyini %5’e getir. Düzeltme öncesi ve sonrasını karşılaştır.",
        "observe": "Hiç yanlış alarm olmamasının olasılığı 0,95’in yirminci kuvveti, yaklaşık %35,8. Geriye yaklaşık %64,2 kalır.",
        "explain": "Yirmi sıfır hipotezinin de doğru olduğu bu örnekte tek testin hata oranı bütün grubun hata oranından küçüktür. Bonferroni her testte daha küçük bir eşik kullanır."
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı merkez, iki karar",
      "body": "Hedefi ilk aralığın dışında, ikinci aralığın içinde buldun. Yeni kesim yapmadan yalnız güven düzeyini değiştirdin."
    },
    {
      "title": "Sabit hedef",
      "body": "Tekrarlanan deneylerde yer değiştirenler aralıklardır. Aynı makine modelinden örnek alıyorsan modelin gerçek ortalaması sabit kalır."
    },
    {
      "title": "Dört kat veri",
      "body": "Ölçüm sayısını ikiye katlamak belirsizliği yarıya indirmez. Bağımsız ölçümlerde standart hatayı yarıya indirmek için dört kat gözlem gerekir."
    }
  ],
  "worked": {
    "title": "Yüz şerit, iki güven düzeyi",
    "prompt": "Bağımsız 100 kesimin ortalaması 52,16 mm. Boyların normal dağıldığını ve standart sapmanın 10 mm olduğunu biliyoruz. 50 mm hedefi %95 ve %99 güven aralıklarının hangisinde kalır?",
    "steps": [
      "Ortalamanın standart hatası 10 / √100 = 1 mm. Hedefe uzaklık 52,16 − 50 = 2,16 mm, yani 2,16 standart hata.",
      "%95 için sola ve sağa 1,96 mm git. Alt sınır 50,20 mm, üst sınır 54,12 mm. Hedef alt sınırın 0,20 mm solunda.",
      "%99 için iki yana yaklaşık 2,576 mm git. Sınırlar 49,584 ve 54,736 mm oldu. Bu kez 50 mm içeride.",
      "İki yönlü z testinde p yaklaşık 0,0308. Bu değer 0,05’ten küçük, 0,01’den büyük."
    ],
    "result": "Aynı gözlemle %5 anlamlılık düzeyinde hedefi reddeder, %1 düzeyinde reddedemezsin. Gözlenen fark her iki hesapta da 2,16 mm. Gerçek bir çalışmada karar eşiğini sonuca bakarak seçme."
  },
  "misconceptions": [
    {
      "myth": "%95 güven aralığı şeritlerin %95’ini içine alır.",
      "truth": "Bu aralık ortalama kesim uzunluğunu tahmin eder. Tek bir yeni kesimin uzunluğu için farklı bir aralığa ihtiyaç vardır."
    },
    {
      "myth": "p = 0,03 ise hedefin doğru olma olasılığı %3’tür.",
      "truth": "Hedef doğru varsayıldığında verinin ne kadar uç olduğunu ölçtün. Ters yöndeki olasılığı hesaplamadın."
    },
    {
      "myth": "Hedefi reddedemediysem makine tam ayarındadır.",
      "truth": "Aynı verilerle uyumlu başka değerleri de incele. Aralık, önem taşıyan sapmaları içerecek kadar geniş olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Standart hata",
      "definition": "Bir tahmin edicinin örnekleme dağılımının standart sapması."
    },
    {
      "term": "Güven düzeyi",
      "definition": "Yöntemin tekrarlanan örneklemelerde amaçladığı kapsama oranı."
    },
    {
      "term": "Hata payı",
      "definition": "Bu dersteki simetrik aralıkta merkez ile bir uç arasındaki uzaklık."
    },
    {
      "term": "Sıfır hipotezi",
      "definition": "Verilerin hangi iddiayla karşılaştırılacağını belirleyen varsayım."
    },
    {
      "term": "p değeri",
      "definition": "Sıfır hipotezi altında test istatistiğinin gözlenen kadar veya daha uç olmasının olasılığı."
    },
    {
      "term": "Güç",
      "definition": "Belirli bir alternatif doğruyken testin sıfır hipotezini reddetme olasılığı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir sonraki adım, ölçümlerin birbirinden bağımsız olup olmadığını incelemektir. Art arda kesilen şeritlerde makinenin yavaşça ısınması ortak bir eğilim yaratırsa bağımsızlık hesabıyla bulduğun standart hata yanıltıcı olabilir.",
      "Birden çok karşılaştırmada hangi soruların önceden belirlendiğini ve kaç sonuç arasından seçim yapıldığını araştır. Tek bir küçük p değerini yorumlarken görünmeyen karşılaştırmaları da hesaba katman gerekir."
    ],
    "topics": [
      "Matematiksel istatistik",
      "Neyman–Pearson lemması",
      "Olabilirlik oranı testi",
      "Güç analizi ve deney tasarımı",
      "Regresyonda çıkarım",
      "Bayesçi kredi aralığı",
      "Yanlış keşif oranı"
    ]
  },
  "quiz": [
    {
      "question": "Standart sapma 10 mm. 25 bağımsız kesimin ortalamasının standart hatası kaçtır?",
      "options": [
        "2 mm",
        "4 mm",
        "10 mm"
      ],
      "answer": 0,
      "explanation": "Standart sapmayı √25 = 5 sayısına böl. 10/5 = 2 mm."
    },
    {
      "question": "%95 güven aralığı 50,20 ile 54,12 mm arasında. Aynı iki yönlü testte 50 mm hedefi için %5 düzeyinde ne söylersin?",
      "options": [
        "Hedef kesinlikle yanlıştır.",
        "Hedefi reddedemem.",
        "Hedefi reddederim."
      ],
      "answer": 2,
      "explanation": "Hedef aralığın altında kalıyor. Test kararı her zaman bir hata olasılığı taşır."
    },
    {
      "question": "Örneklem aynıyken güven düzeyi yükselirse burada aralık nasıl değişir?",
      "options": [
        "Daralır.",
        "Genişler.",
        "Merkezi sola kayar."
      ],
      "answer": 1,
      "explanation": "Daha yüksek kapsama için aynı standart hatayı daha büyük bir katsayıyla çarparız."
    }
  ],
  "next": [
    {
      "href": "normal-dagilim.html",
      "title": "Normal Dağılım ve Merkezi Limit Teoremi",
      "why": "Normal dağılımın iki kuyruğunda kalan alanı yeniden incele."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Bir hipoteze veri geldikten sonra nasıl olasılık verilebileceğini araştır."
    },
    {
      "href": "algi-psikolojisi.html",
      "title": "Algı Psikolojisi: Yanılsamalar, Eşikler, Sinyal Saptama ve Tepki Süresi",
      "why": "Bir karar eşiğini değiştirince kaçırma ve yanlış alarm oranlarını karşılaştır."
    },
    {
      "href": "regresyon-ve-korelasyon.html",
      "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
      "why": "Bir doğrunun eğimi için aralık kurarken hangi varsayımları eklediğini düşün."
    }
  ],
  "sources": [
    {
      "title": "NIST · Confidence Limits for the Mean",
      "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm",
      "note": "Ortalama için güven sınırları, kapsama ve iki yönlü hipotez testi ilişkisi."
    },
    {
      "title": "Wikipedia · P-value",
      "url": "https://en.wikipedia.org/wiki/P-value",
      "note": "Tanım, H₀ altında düzgünlük, ASA 2016 bildirisinden alıntılar ve Arbuthnot'un 1710 doğum oranı hesabı (İngilizce)."
    },
    {
      "title": "Wikipedia · Confidence interval",
      "url": "https://en.wikipedia.org/wiki/Confidence_interval",
      "note": "Uzun vadeli kapsama yorumu, sık yapılan yanlış okumalar, Neyman'ın 1934 makalesi ve 1937 kuramı (İngilizce)."
    },
    {
      "title": "MacTutor · William Sealy Gosset",
      "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Gosset/",
      "note": "St Andrews matematik tarihi arşivi: 1899'da Guinness, 1906–07'de Pearson'ın laboratuvarı, \"Student\" adı ve dağılımı rastgele örneklemlerle sınaması (İngilizce)."
    },
    {
      "title": "Wikipedia · Central limit theorem",
      "url": "https://en.wikipedia.org/wiki/Central_limit_theorem",
      "note": "De Moivre 1733, Laplace 1812 ve Pólya'nın 1920'de koyduğu ad; teoremin koşulları ve türleri (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İki milimetrelik bir sapma seni şaşırtır mı?",
    "intro": "Bir makine kâğıdı şeritlere ayırıyor. Usta ortalama uzunluğun 50 mm olduğunu söylüyor. Ölçtüğün şeritlerin ortalaması biraz daha yüksek. Makinenin ayarını tartışmadan önce başka bir avuç şerit seçsen ne kadar farklı bir ortalama bulabileceğini düşün.",
    "lens": "Sarı çizgi modelin gerçek ortalaması. Her beyaz nokta ayrı bir örneklemin ortalaması. Beşinci sırada aralığın sol ucunu izle. Aynı noktaları koruyup güven düzeyini artırınca ne değişiyor?",
    "practice": "Şerit sayısı ile güven düzeyini ayrı ayrı değiştir",
    "takeaway": "Örneklem ortalaması farkın büyüklüğünü, güven aralığı tahminin belirsizliğini gösterir. Hedefin aralığın dışında kalması, aynı varsayımlarla yapılan iki yönlü testte hedef değeri reddetmene karşılık gelir. Farkın kullanım açısından önemli olup olmadığı ayrı bir sorudur."
  },
  "moments": {
    "%95": {
      "at": 570,
      "question": "Beşinci aralığın sol ucuyla sarı çizgi arasında kalan açıklık kaç standart hata?",
      "description": "Beşinci nokta hedeften 2,16 standart hata uzakta. Sola 1,96 standart hata uzanınca geriye 0,20 standart hatalık bir açıklık kaldı. İlk beş aralıktan dördü hedefi kapsıyor."
    },
    "%99": {
      "at": 570,
      "question": "Beşinci nokta hiç kıpırdamadı. Aralığın sol ucu sarı çizgiyi ne kadar geçti?",
      "description": "Merkez hedeften 2,16 standart hata uzakta. Sola 2,576 standart hata uzanınca hedefi 0,416 standart hata geçtin. Tamamlanan beş aralık da hedefi kapsıyor."
    }
  }
};
