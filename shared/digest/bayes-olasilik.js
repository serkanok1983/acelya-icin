window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["bayes-olasilik"] = {
  "slug": "bayes-olasilik",
  "title": "Bayes Teoremi: Kanıtla Fikir Değiştirmenin Matematiği",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Bir düğme denetleyicisi kusurların %80’ini buluyor. Uyarı alan düğmelerin kaçı gerçekten kusurlu? Aynı sayımı iki yönde okuyarak Bayes kuralını kur.",
  "hook": "Makine uyardı. Düğme büyük olasılıkla kusurlu mu? Bir atölyede yüz düğmeyi denetliyorsun. Makine her on kusurlu düğmeden sekizini yakalıyor. Her on sağlam düğmeden birine de yanlışlıkla uyarı veriyor. Bir uyarıya ne kadar güveneceğini söylemek için partideki kusurlu sayısını bilmen gerekir mi?",
  "predict": "Seçtiğin partide uyarı kutusuna daha çok kusurlu düğme mi, daha çok sağlam düğme mi girecek? Tahmininde başlangıçtaki sayıları nasıl kullandın?",
  "transfer": {
    "prompt": "Bir arşivde 20 el yazması, 180 basılı belge var. Bir arama aracı el yazmalarının 15’ini ve basılıların 18’ini işaretliyor. İşaretli bir belgenin el yazması olma olasılığı %75 mi?",
    "answer": "%75, aracın bulduğu el yazmalarının bütün el yazmalarına oranı. Aradığım payda 15 + 18 = 33 işaretli belge. Bunların 15’i el yazması, yani yaklaşık %45,5."
  },
  "bigIdea": "“Kusurluların kaçı uyarı aldı?” diye sorarsan bütün kusurluları sayarsın. “Uyarı alanların kaçı kusurlu?” diye sorarsan kutunun içine bakarsın. İki sorunun <strong>payı aynı</strong>. Paydaları ise farklı olabilir.",
  "story": [
    "Atölyenin ustası, makinenin yakaladığı kusurları sayıp “On düğmeden sekizini buluyor” diyor. Sen ise kutunun başında, uyarı aldığı hâlde sağlam çıkan dokuz düğme görüyorsun. Ustanın söylediğiyle senin gördüğün nasıl bağdaşabilir?",
    "Usta işe bütün kusurluları bir kenara ayırarak başladı. Senin elindeki düğmeleri ise makine seçti. Makine sağlam bir düğmeye seyrek olarak uyarı veriyor. Ama sağlam düğmeler başlangıçta öyle çok ki kutunun yarısından fazlasını doldurabiliyorlar.",
    "Ertesi gün başka bir parti geliyor. Makinenin ayarı aynı, kusurlu düğmeler üç katına çıkmış. Bu kez uyarıların büyük bölümünün yerinde olduğunu görüyorsun. İki günü karşılaştırırken hem makinenin nasıl çalıştığını hem de önüne nelerin geldiğini hesaba katmak gerekiyor."
  ],
  "core": [
    {
      "heading": "Koşul hangi grubu seçiyor?",
      "body": "P(K | U) ifadesini sağdan başlat. U, uyarı alan düğmeleri seçiyor. K, bu seçimin içinde kusurlu çıkanları gösteriyor. Dikey çizginin sağındaki koşul hangi düğmeleri sayacağını belirler.",
      "more": "Aynı kesişimi iki yönde oku",
      "further": "Kusurlu ve uyarı almış düğmeler iki grubun kesişimindedir. Bu sayıyı bütün kusurlulara bölersen P(U | K) elde edersin. Bütün uyarılara bölersen P(K | U) elde edersin. Koşulu sağlayan hiç düğme yoksa ilgili kesri kuramazsın.",
      "advancedFormula": false
    },
    {
      "heading": "Uyarı iki yoldan gelir",
      "body": "Önce bütün partideki kusur payını al. Bu paya önsel olasılık denir. Kusurluların uyarı alma oranıyla çarptığında hem kusurlu hem de uyarı almış düğmelerin bütün parti içindeki payını bulursun. Aynı hesabı sağlamlar için de yap.",
      "more": "Bayes kuralının paydasını kur",
      "further": "Kusurlu düğmelerle sağlam düğmeler birbirinden ayrı iki grup ve birlikte bütün partiyi kapsıyor. Bu yüzden iki kaynaktan gelen uyarıların paylarını toplamak toplam uyarı olasılığını verir.",
      "formula": "P(K | U) = P(U | K) P(K) / P(U)",
      "formulaNote": "S sağlam düğmeyi gösterirse P(U) = P(U | K) P(K) + P(U | S) P(S).",
      "advancedFormula": true
    },
    {
      "heading": "Bir uyarı ne kadar güçlü?",
      "body": "Kusurlu bir düğmenin uyarı alma olasılığı %80, sağlamın %10. Uyarı kusurlularda sekiz kat daha sık görülüyor. Bu bilgi, uyarıdan önceki kusurlu sayısının sağlam sayısına oranını sekizle çarpmamızı sağlar.",
      "more": "Orandan olasılığa dön",
      "further": "Kusurlu ve sağlam sayıları başlangıçta 1’e 9 oranında olsun. Uyarıdan sonra oran 8’e 9 olur. Bu, 17 uyarıdan 8’inin gerçek kusura işaret etmesi demektir. “Sekiz kat” çarpanı burada olasılığa değil, iki grubun birbirine oranına uygulanır.",
      "advancedFormula": false
    },
    {
      "heading": "İkinci uyarı yeni kanıt mı?",
      "body": "İlk uyarıyı iki ekranda görmek sana ikinci bir ölçüm vermez. Düğmeyi yeniden incelesen bile aynı çizik iki incelemede de makineyi yanıltabilir. Hesap için ikinci uyarının ilkinden sonra ne sıklıkta geldiğini bilmelisin.",
      "more": "Bağımsızlık nerede gerekiyor?",
      "further": "Aynı çarpanı tekrar kullanmak için denetimler her iki grupta da aynı başarı oranlarıyla ve koşullu olarak bağımsız çalışmalı. İlk uyarıyı kopyalayan bir ekranda, ilk uyarı biliniyorsa ikinci uyarı her iki grupta da kesindir. Yeni çarpan 1 olur.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Her denemede önce hangi grubun payda olduğunu belirt. Sayımla modelin beklediği oranı ayrı tut.",
    "experiments": [
      {
        "title": "Yanlış uyarının yükü",
        "id": "deney-99-dogru-bir-test-ve-tohumun-gurultusu",
        "predict": "Kusurlu sayısı 20 iken yanlış uyarıları iki katına çıkarmak çoğunluğu tersine çevirir mi?",
        "do": "Düğme tablosunda 20 kusurlu seç. Uyarı alanların oranını oku. Sonra on sağlamdan ikisinin uyarı almasını sağla.",
        "observe": "16 doğru uyarı her iki durumda da var. Yanlış uyarı sayısı 8’den 16’ya çıkıyor.",
        "explain": "Kusurlu payı yaklaşık %66,7’den %50’ye iner. Bu kez iki grup eşitlenir. Biraz daha fazla yanlış uyarı çoğunluğu tersine çevirirdi."
      },
      {
        "title": "Kapıyı kim açtı?",
        "id": "deney-monty-hall-sunucunun-ne-bildigi-her-seyi-degistirir",
        "predict": "Sunucu ödülün yerini bilmiyorsa boş bir kapının açılması sana yine aynı bilgiyi verir mi?",
        "do": "Koşullu olasılık deneyinde Monty Hall bölümüne git. Üç kapıyla, ödülün yerini bilen ve bilmeyen sunucuların sonuçlarını karşılaştır.",
        "observe": "Ödülün yerini bilmeyen sunucunun ödülü açığa çıkardığı oyunlar sayılmıyor. Geçerli oyunların payına da bak.",
        "explain": "Klasik oyunda sunucu her zaman keçi gösterir ve değiştirirsen kazanma olasılığın 2/3 olur. Bilmeden rastgele açtığı kapıda keçi görürsen kalan iki kapı eşit olasılıklıdır."
      },
      {
        "title": "Aynı atışa iki başlangıç",
        "id": "deney-guclu-onsel-zayif-onsel-ve-kapsama",
        "predict": "Önsel ortalamaları aynı olan iki kişi tek bir tura görünce aynı ölçüde mi fikir değiştirir?",
        "do": "Beta–binom deneyinde önce iki parametreyi de 1, sonra ikisini de 5 al. Her seferinde başlangıçtan itibaren atışları sil ve elle tek bir tura ekle.",
        "observe": "Önsel ortalama iki kez de 1/2. Turadan sonra ilkinde 2/3, ikincisinde 6/11 elde edersin.",
        "explain": "Beta modelinde tura ilk parametreyi bir artırır. İlk iki parametrenin toplamı büyükse tek gözlemin ortalamaya katkısı daha küçüktür."
      },
      {
        "title": "Kanıtı sırayla oku",
        "id": "deney-hangi-torba-kanit-birim-birim-birikir",
        "predict": "Aynı renkten art arda iki çekiliş her torbayı eşit ölçüde destekler mi?",
        "do": "Ardışık güncelleme deneyinde iki torbanın renk paylarını farklı seç. İlk çekilen rengin hangi torbada daha yaygın olduğunu ve o torbanın payını kaydet.",
        "observe": "O rengi daha sık veren torbanın olasılığı artar. Değişen sayı torbanın seçilmiş olma olasılığıdır.",
        "explain": "Torbanın kendi renk bileşimiyle hangi torbayı seçtiğine dair bilgin ayrı şeylerdir. Her yeni çekilişten önce bir önceki güncellemenin sonucunu kullanırsın."
      }
    ]
  },
  "wow": [
    {
      "title": "Seyrek hata, çok sayıda uyarı",
      "body": "Sağlamların yalnız onda biri yanlış uyarı alıyor. Sağlamların sayısı fazla olduğunda bu küçük pay, kutuda en çok gördüğün gruba dönüşebiliyor."
    },
    {
      "title": "İki farklı yüzde aynı anda doğru",
      "body": "Aynı sekiz düğmeyi önce 10 kusurlunun, sonra 17 uyarının içinde say. Hem %80 hem de yaklaşık %47,1 bulman iki ayrı soruyu yanıtladığını gösterir."
    },
    {
      "title": "Kopyalanan kanıt",
      "body": "Tek bir uyarıyı yüz kere yazdırabilirsin. Kopyaların her birinde aynı düğmeyi görürsün. Yeni bir bilgi eklenmediği için olasılığın değişmez."
    }
  ],
  "worked": {
    "title": "Sekiz doğru uyarı neden yarıdan az?",
    "prompt": "Kusurlu payı %10 olan yüz düğmelik partide bütün uyarıları bir kutuda topladın. Kutudan rastgele bir düğme çekiyorsun. Kusurlu çıkma olasılığı nedir?",
    "steps": [
      "Partide 10 kusurlu ve 90 sağlam düğme var. Bu örnekte makinenin belirtilen oranları tam olarak tutturduğunu varsay.",
      "Kusurlu düğmelerin 10 × 0,8 = 8 tanesi, sağlam düğmelerin 90 × 0,1 = 9 tanesi uyarı alır.",
      "Kutuda 8 + 9 = 17 düğme var. Çekebileceğin düğmelerin sekizi kusurlu. Olasılık 8/17, yaklaşık %47,1."
    ],
    "result": "Uyarı, kusur olasılığını %10’dan yaklaşık %47,1’e çıkardı. Bu ciddi bir artış. Yine de kutudan sağlam bir düğme çekme olasılığın biraz daha yüksek."
  },
  "misconceptions": [
    {
      "myth": "Kusurluların %80’i uyarı alıyorsa uyarıların %80’i doğrudur.",
      "truth": "Birinci yüzde bütün kusurlulara dayanır. İkinci yüzde için yanlış uyarıları da saymalısın."
    },
    {
      "myth": "Uyarı kusurlularda sekiz kat sık. Öyleyse kusur olasılığını sekizle çarparım.",
      "truth": "Sekizle çarpılan, kusurluların sağlamlara oranıdır. Olasılığa dönmek için iki grubun toplamına böl."
    },
    {
      "myth": "İki kez duymak iki ayrı kanıttır.",
      "truth": "İki bildirimin aynı gözlemden gelip gelmediğini denetle. İkinci bildirim birincinin kopyası olabilir."
    }
  ],
  "glossary": [
    {
      "term": "Önsel olasılık",
      "definition": "Yeni kanıt öğrenilmeden önce bir olaya verilen olasılık."
    },
    {
      "term": "Sonsal olasılık",
      "definition": "Yeni bilgi hesaba katıldıktan sonra güncellenen olasılık."
    },
    {
      "term": "Koşullu olasılık",
      "definition": "Belirli bir olayın gerçekleştiği bilindiğinde başka bir olayın olasılığı."
    },
    {
      "term": "Kesişim",
      "definition": "İki koşulu birden sağlayan sonuçlar kümesi."
    },
    {
      "term": "Olabilirlik oranı",
      "definition": "Gözlenen kanıtın iki farklı varsayım altında ortaya çıkma olasılıklarının birbirine oranı."
    },
    {
      "term": "Yanlış uyarı",
      "definition": "Bu örnekte sağlam bir düğme için verilen uyarı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Kanıtla görüş güncellemeyi sınıflandırma modellerinde de görebilirsin. Örneğin aynı arama aracını iki ayrı arşivde kullanırsan el yazmalarının başlangıçtaki payı değişebilir. Aracın iki tür için bulma oranları aynı kalsa da sonuçların bileşimi değişir.",
      "Olasılık kuramında bir sonraki adım, tek tek durumlara verdiğin olasılıkları sürekli bir bilinmeyenin değerlerine yaymaktır. Beta–binom modeli bilinmeyen bir tura gelme olasılığı hakkında bu türden bir dağılım kurar."
    ],
    "topics": [
      "Koşullu bağımsızlık",
      "Beta–binom ve eşlenik önseller",
      "Güven ve inanılır aralıklar",
      "Ki-kare bağımsızlık testi",
      "Markov zinciri Monte Carlo",
      "Kalman filtresi",
      "Bayes ağları ve nedensellik",
      "Bilgi kuramı ve log-oranlar"
    ]
  },
  "quiz": [
    {
      "question": "20 kusurlu ve 80 sağlam düğme var. Kusurlulardan 16, sağlamlardan 8 uyarı geldi. Uyarı alanların kaçı kusurlu?",
      "options": [
        "16/20",
        "16/24",
        "8/80"
      ],
      "answer": 1,
      "explanation": "16 doğru uyarıyı, 16 doğru ve 8 yanlış uyarının toplamına böl."
    },
    {
      "question": "Kusurluların uyarı alma olasılığı %80, sağlamlarınki %10. Uyarı iki grupta eşit sıklıkta mı?",
      "options": [
        "Hayır, kusurlularda sekiz kat sık.",
        "Evet, iki grup da uyarı alıyor.",
        "Başlangıç sayıları bilinmeden söylenemez."
      ],
      "answer": 0,
      "explanation": "Grup içindeki oranlar verilmiş. 0,80 / 0,10 = 8. Grupların büyüklüğü toplam uyarı sayılarını etkiler."
    },
    {
      "question": "Makine aynı uyarıyı iki ayrı ekrana gönderiyor. İkincisi neden ek bilgi sağlamıyor?",
      "options": [
        "Uyarı nadir geldiği için",
        "Ekranlardan biri küçük olduğu için",
        "İlk kayıt bilindiğinde ikinci kayıt zaten belli olduğu için"
      ],
      "answer": 2,
      "explanation": "İki ekran aynı ölçümü gösteriyor. İkinci kaydın ilkinden bağımsız bir gözlemi yok."
    }
  ],
  "next": [
    {
      "href": "epistemoloji.html",
      "title": "Epistemoloji: Bilgi, Gettier, Şüphecilik, Gerekçe ve Tümevarım",
      "why": "Kanıtın bir inancı ne ölçüde desteklediğini felsefi gerekçeleriyle tartış."
    },
    {
      "href": "karar-ve-bilissel-yanliliklar.html",
      "title": "Karar ve Bilişsel Yanlılıklar: İnsanlar Gerçekte Nasıl Seçer?",
      "why": "Başlangıç oranını gözden kaçırdığın kararları incele."
    },
    {
      "href": "makine-ogrenmesi-derin-ogrenme-llm.html",
      "title": "Makine Öğrenmesi: Gradyan İnişi, Sinir Ağları ve Dil Modelleri",
      "why": "Bir sınıflandırıcının yanılgılarını iki grup için ayrı ayrı değerlendir."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Bir varsayım doğruysa hangi gözlemlerin şaşırtıcı olacağını araştır."
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy · Bayes' Theorem",
      "url": "https://plato.stanford.edu/entries/bayes-theorem/",
      "note": "Teoremin farklı biçimleri, olabilirlik oranı ve kanıtın felsefedeki yeri üzerine derin ve güvenilir bir giriş."
    },
    {
      "title": "3Blue1Brown · Bayes' theorem",
      "url": "https://www.3blue1brown.com/lessons/bayes-theorem",
      "note": "Teoremi alanlar ve kişi sayılarıyla görselleştiren ders; “kütüphaneci mi çiftçi mi?” örneğiyle taban oranı sezgisi."
    },
    {
      "title": "Wikipedia · Bayes' theorem",
      "url": "https://en.wikipedia.org/wiki/Bayes%27_theorem",
      "note": "Formül, tıbbi test örnekleri ve tarihçe: Price'ın düzenlemesi, 23 Aralık 1763 okuması, Laplace'ın 1774 makalesi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Makine uyardı. Düğme büyük olasılıkla kusurlu mu?",
    "intro": "Bir atölyede yüz düğmeyi denetliyorsun. Makine her on kusurlu düğmeden sekizini yakalıyor. Her on sağlam düğmeden birine de yanlışlıkla uyarı veriyor. Bir uyarıya ne kadar güveneceğini söylemek için partideki kusurlu sayısını bilmen gerekir mi?",
    "lens": "Önce kırmızı düğmelerin kaçının sarı kutuya taşındığını izle. Mavi düğmeler gelince kutudaki kırmızıların sayısı ile payını ayrı ayrı düşün.",
    "practice": "Soruyu değiştir, aynı düğmeleri yeniden say",
    "takeaway": "Bir uyarıyı değerlendirirken önce kusurun başlangıçta ne kadar yaygın olduğunu sor. Ardından uyarının iki olası kaynağını da say. Uyarı alanlar içindeki kusur payını bu iki sayıyla bulabilirsin."
  },
  "moments": {
    "%10": {
      "at": 620,
      "question": "Kutuda sekiz kırmızı var. Dışarıdaki 90 sağlam düğmenin onda biri gelirse kutunun çoğunluğu hangi renk olur?",
      "description": "Kusurlu on düğmenin sekizi kutuda. İkisi dışarıda kaldı. Sağlamların uyarıları henüz kutuya girmedi."
    },
    "%30": {
      "at": 620,
      "question": "Kutudaki kırmızıların sayısı 24. Kalan 70 sağlamdan kaçı uyarı alacak? Bu sayı çoğunluğu değiştirmeye yeter mi?",
      "description": "Kusurlu 30 düğmenin 24’ü kutuda. Altısını makine kaçırdı. Sağlamlardan henüz hiçbiri taşınmadı."
    }
  }
};
