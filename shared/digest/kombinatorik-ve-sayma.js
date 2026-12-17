window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kombinatorik-ve-sayma"] = {
  "predict": "Seçtiğin odada herkes birbiriyle birer kez el sıkışacak. A ile başlayan çizgiler bittiğinde B satırı kaç yeni çizgi daha getirecek? Sonunda kaç çizgi, kaç kayıt olacak?",
  "transfer": {
    "prompt": "Bir kütüphanede beş tür kitaptan ikisi vitrine çıkacak. Aynı türden iki ayrı kitap da sergilenebilir. Tür etiketlerini sayarken sağ ve sol yer değiştirse de aynı seçim kabul ediliyor. Kaç farklı etiket çifti yazarsın?",
    "answer": "Farklı türleri seçmenin 5 × 4 / 2 = 10 yolu var. İki etiketin aynı olduğu beş çifti ayrıca eklerim. Toplam 15 farklı etiket çifti çıkar. Kitapların kimlikleri bu sayımda kullanılmıyor."
  },
  "slug": "kombinatorik-ve-sayma",
  "title": "Kombinatorik: Listelemeden Saymanın Sanatı",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir tokalaşma neden iki deftere yazılır? Desenli karolarda sırayı ve tekrarı değiştir. Aynı sonucun kaç kez sayıldığını bulup şapka ve doğum günü sorularını çöz.",
  "hook": "Bir odada herkes el sıkıştı. Defterlerde neden iki katı yazıyor? Kapıda herkese bir defter verdin. El sıkıştığın kişinin adını yazıyorsun, o da seninkini yazıyor. Kimse aynı kişiyle iki kez tokalaşmıyor. Çıkışta bütün satırları saydığında gerçekte neyi saymış oldun?",
  "bigIdea": "Sırayı değiştirince yeni bir sonuç elde edip etmediğini sınamak için <strong>iki kişinin yerini değiştir</strong>. Ayşe ile Bora’nın tokalaşması hâlâ aynı karşılaşmadır. Ama birinin konuşmacı, ötekinin sunucu olduğu bir toplantıda rolleri değiştirmek yeni bir görev dağılımı verir.",
  "story": [
    "Salondaki konuşmaların kaydını tutuyorsun. İlk listede “Deniz, Ece’ye soru sordu” yazıyor. İkinci listede “Ece, Deniz’e soru sordu.” Bunları tek satırda birleştirirsen iki sorudan biri kaybolur. Kimden kime gidildiğini bilmek istiyorsan okun yönü önemlidir.",
    "Aynı iki kişinin el sıkışmasını saydığında ise yön bilgisi fazlalık olur. Altı kişilik odada ilk kişinin beş, ikincinin dört, üçüncünün üç yeni karşılaşması var. Dördüncüye iki, beşinciye bir kalır. Son kişinin defteri dolu olsa da listeye ekleyeceği yeni bir karşılaşma yoktur.",
    "İki sayımı yan yana koy. Her deftere beş ad yazmak 30 kayıt verir. Yeni karşılaşmaları sırayla eklemek 5 + 4 + 3 + 2 + 1 = 15 verir. İki kat farkın kaynağını tabloda görebilirsin. Köşegenin bir tarafındaki her noktanın öteki tarafta bir halkası var."
  ],
  "core": [
    {
      "heading": "Aynı iki kişi, iki farklı görev",
      "body": "Dört kişi arasından bir sunucu seçmek için dört, kalanlardan bir konuşmacı seçmek için üç seçeneğin var. Her ilk seçimin ardından üç dal açıldığı için 4 × 3 = 12 görev dağılımı bulursun. Sırayı gözeten bu tür seçimlere permütasyon denir.",
      "more": "İki görev aynı kişiye de verilebilseydi ikinci seçim yine dört seçenek sunardı. Tekrar izni ile sıranın önemi birbirinden ayrı iki karardır.",
      "further": "İlk seçime göre sonraki seçenek sayısı değişiyorsa her dalı ayrı sayıp sonuçları topla. Çarpım kuralı en kolay, aynı düzeydeki her düğüm eşit sayıda dal verdiğinde kullanılır.",
      "advancedFormula": false
    },
    {
      "heading": "Bir çifti kaç defa gördün?",
      "body": "Dört kişiden bir ekip kurduğunda iki yazılış aynı ikiliyi verir. 12 sıralı kaydı ikişer ikişer ayırınca altı ekip kalır. Sırayı önemsemeden yapılan seçime kombinasyon denir.",
      "more": "Üç kişilik bir ekibin adlarını altı sırada yazabilirsin. Bu yüzden sıralı, tekrarsız üçlülerin sayısını 3 × 2 × 1 = 6’ya bölersin.",
      "further": "Bir kişiyi ayırıp ekipte olduğu ve olmadığı durumları toplarsan Pascal üçgenindeki iki komşunun toplamına ulaşırsın.",
      "formula": "C(n, k) = n! / (k! · (n − k)!)",
      "formulaNote": "n farklı kişiden k kişilik ekip kurarken her ekip tam k! kez yazılır. Ünlem işareti faktöriyeli gösterir.",
      "advancedFormula": true
    },
    {
      "heading": "Aynı desenden iki tane olursa",
      "body": "İki karoda çiçek ve yıldızın sırasını değiştirebilirsin. İki çiçeğin yerini değiştirdiğinde ise ikinci bir diziliş çıkmaz. Farklı desenli çiftlerle aynı desenli çiftleri ayırman gerekir.",
      "more": "Sırasız seçimde her desenden kaç tane olduğunu kaydedebilirsin. İki çiçek, hiç yıldız, hiç dalga ve hiç baklava için kayıt (2, 0, 0, 0) olur.",
      "further": "Yıldızlar ve çubuklar gösteriminde iki yıldız seçilen karoları, üç çubuk dört deseni birbirinden ayırır. Beş yere üç çubuğu yerleştirmenin C(5, 3) = 10 yolu vardır.",
      "advancedFormula": false
    },
    {
      "heading": "Olasılığa geçerken",
      "body": "Bir torbadan eşit olasılıkla bir karo çekip yerine koy. İkinci çekişte de aynı kural geçerli. Çiçek ile yıldızın birlikte gelmesinin iki yolu, iki çiçek gelmesinin bir yolu var. Sırasız on desenin olasılıkları bu yüzden farklı.",
      "more": "Bir olayın olasılığını sayarak bulurken her birinin olasılığı eşit olan sonuçları seç. Burada 16 sıralı çiftin her biri 1/16 olasılıkla gelir.",
      "further": "Doğum günü sorusunda da aynı ilkeyi kullanırsın. Günleri eşit olasılıklı ve bağımsız varsaydığında kişilerin doğum günlerini sırayla yazmak her kayda aynı ağırlığı verir. Herkesin farklı güne düştüğü kayıtları sayıp geriye kalanı bulmak daha kolaydır.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Karoları, doğum günlerini ve <a href='#sapka-atolyesi'>vestiyerdeki şapkaları</a> sayarken önce hangi sonuçları bir araya getireceğine karar ver. Sonra kendi hesabını deneyle karşılaştır.",
    "experiments": [
      {
        "title": "Dört kuralın tablosu",
        "id": "deney-siranin-bedeli",
        "predict": "Aynı karodan iki tane seçmek serbest olursa kaç yeni diziliş gelir?",
        "do": "İki karolu panoda tekrarı açıp kapat. Aynı işlemi sırayı önemseyerek ve önemsemeden yap.",
        "observe": "Köşegenin açılması hem altı hem on iki sonuca dörder pano ekler.",
        "explain": "Köşegenin her hücresi kendi aynasıdır. İkizleri ayrı saymak, iki kurala da doğru katkıyı ekler."
      },
      {
        "title": "Bir odadaki çiftler",
        "id": "deney-23-kisilik-oda",
        "predict": "23 kişinin her ikilisini ayrı ayrı kontrol etmek istesen kaç karşılaştırma gerekir?",
        "do": "Doğum günü bölümünde 365 günü ve 23 kişiyi seç. Bir kişinin öteki 22 kişiyle yaptığı karşılaştırmaları bütün oda için say.",
        "observe": "253 çift bulursun. Ekrandaki ortak gün olasılığı yaklaşık %50,73. Bir çifte ait olasılıkla odadaki olayın olasılığını ayır.",
        "explain": "253 çiftin ortak gün olayları çakışabilir. Olasılıkları toplamak yerine herkesin farklı bir günde doğması olasılığını birden çıkar."
      },
      {
        "title": "Dört şapkanın sonuncusu",
        "id": "deney-sapka-odasi-ve-1-e",
        "predict": "Tam üç kişinin kendi şapkasını aldığı bir dağıtım mümkün mü?",
        "do": "Vestiyer atölyesinde tahminini kaydet. Dağıtımlar tablosunda iki ve üç eşleşmeli satırları karşılaştır.",
        "observe": "Tam iki eşleşmeye ait altı dağıtım var. Üç eşleşmenin bulunduğu satır boş.",
        "explain": "İki kişi doğru şapkayı aldıysa kalan ikisi takas yapabilir. Üçü aldıysa geriye son kişinin kendi şapkası kalır."
      },
      {
        "title": "Dengeli diziler",
        "id": "deney-ayni-sayinin-dort-yuzu",
        "predict": "İki açma ve iki kapama işaretini dizmenin altı yolu da geçerli parantez verir mi?",
        "do": "Catalan bölümünde boyutu ikiye getir. İleri ve geri giderek açma işaretlerinin konumlarını incele.",
        "observe": "Yalnızca (()) ve ()() kalır. İlk işaret kapama olamaz.",
        "explain": "İki açma için dört yerden ikisini seçmek altı sıra sayar. Her başlangıç parçasında kapama sayısı açma sayısını aşmamalı. Bu koşul dört sırayı eler."
      }
    ]
  },
  "wow": [
    {
      "title": "Dolu defter, sıfır yeni eş",
      "body": "Son kişinin satırında beş kayıt bulunabilir. Önceki beş kişinin satırını bitirdiysen bu satırdan yeni bir çift gelmez."
    },
    {
      "title": "Yarıyı geçen olasılık",
      "body": "23 kişilik bir odada 253 farklı çift var. Birinin seninle aynı gün doğmasıyla herhangi iki kişinin aynı gün doğması farklı olaylardır."
    },
    {
      "title": "Atlanmış sayı",
      "body": "Dört kişinin kendi şapkasını alma sayısı sıfırdan dörde kadar her değeri alamaz. Son şapkanın kime kalacağını düşün."
    }
  ],
  "worked": {
    "title": "Dört desenli karo kutusu",
    "prompt": "Çiçek, yıldız, dalga ve baklava desenli karolardan istediğin kadar var. İki karoluk bir panoda sağ ile solun yeri önemsizse kaç desen yapabilirsin?",
    "steps": [
      "İki farklı karo için ilkini dört, ikincisini üç şekilde seçersin. Bu 12 sıralı diziliş verir.",
      "Çiçek ile dalgayı hangi sırada koyarsan koy aynı desen çıkıyor. Her çiftin iki yazılışı var. 12 / 2 = 6.",
      "Aynı desenin iki kez kullanıldığı panoları ekle. Dört çeşit karo bu kez dört pano verir."
    ],
    "result": "6 + 4 = 10 desen var. 16 dizilişi doğrudan ikiye bölseydin dört ikiz panonun her birini yarım saymış olurdun."
  },
  "misconceptions": [
    {
      "myth": "Sıra önemsizse sayıyı daima ikiye bölerim.",
      "truth": "Bütün sonuçların tam iki yazılışı varsa ikiye bölebilirsin. İkiz karoların yalnız bir yazılışı var."
    },
    {
      "myth": "Dört desenden çıkan on pano eşit olasılıklıdır.",
      "truth": "Bağımsız iki çekişte farklı desenlerin iki olası sırası var. İkizlerin olasılığı bunun yarısıdır."
    }
  ],
  "glossary": [
    {
      "term": "Permütasyon",
      "definition": "Öğelerin sırasını gözeten diziliş."
    },
    {
      "term": "Kombinasyon",
      "definition": "Öğelerin sırasını gözetmeden yapılan seçim."
    },
    {
      "term": "Faktöriyel",
      "definition": "Pozitif bir tam sayıdan bire kadar olan tam sayıların çarpımı. Sıfır faktöriyel bir kabul edilir."
    },
    {
      "term": "Çarpım kuralı",
      "definition": "Her aşamada sabit sayıda seçeneğin bulunduğu bir sürecin yollarını bu sayıları çarparak sayma."
    },
    {
      "term": "Güvercin yuvası ilkesi",
      "definition": "Nesne sayısı kutu sayısını aşarsa en az bir kutu en az iki nesne alır."
    },
    {
      "term": "İçerme ve dışlama",
      "definition": "Birleşimi sayarken kesişimlerin yinelenen katkılarını sırayla çıkarıp ekleme yöntemi."
    },
    {
      "term": "Catalan sayısı",
      "definition": "Belirli sayıda parantez çiftinin dengeli dizilişlerini sayan dizinin ilgili terimi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Çift sayma yönteminde aynı nesne kümesini iki ayrı kuralla sayarak bir eşitlik kanıtlarsın. Tokalaşma tablosunda satır toplamlarının bütün çizgilerin sayısının iki katına eşit olduğunu gördün.",
      "Üreteç fonksiyonları aynı işi daha büyük seçimlerde yapar. Bir terimin üssüne seçilen karo sayısını, katsayısına bu sayıyı veren seçimlerin adedini yazabilirsin."
    ],
    "topics": [
      "Ayrık matematik",
      "Üreteç fonksiyonları",
      "Özyinelemeler",
      "Olasılık kuramı",
      "Poisson yaklaşımı",
      "Stirling formülü",
      "Algoritma analizi"
    ]
  },
  "quiz": [
    {
      "question": "Dört kişiden bir başkan ve farklı bir yazman kaç yolla seçilir?",
      "options": [
        "6 yol",
        "12 yol",
        "16 yol"
      ],
      "answer": 1,
      "explanation": "Görevler farklı olduğu için dört başkan adayının her birine üç yazman eşlik edebilir."
    },
    {
      "question": "Üç desenden sırasız iki karo seçilecek. Aynı desen iki kez kullanılabiliyor. Kaç sonuç var?",
      "options": [
        "6 sonuç",
        "9 sonuç",
        "3 sonuç"
      ],
      "answer": 0,
      "explanation": "Üç farklı desen çifti ve üç ikiz pano vardır. Toplam altıya ulaşır."
    },
    {
      "question": "İki bağımsız ve eşit olasılıklı çekişte çiçek ile yıldız neden iki çiçekten daha olasıdır?",
      "options": [
        "Daha çok çiçek var.",
        "Yıldız hep önce gelir.",
        "İki farklı sıra aynı çifti verir."
      ],
      "answer": 2,
      "explanation": "Çiçek ve yıldızın yerleri değişebilir. İki çiçek için bunu yaptığında yeni bir sıra oluşmaz."
    }
  ],
  "next": [
    {
      "href": "pascal-ucgeni.html",
      "title": "Pascal Üçgeni Laboratuvarı",
      "why": "Seçilen ekipte bir kişi var mı yok mu diye ayırıp Pascal toplamını kur."
    },
    {
      "href": "bayes-olasilik.html",
      "title": "Bayes ve Koşullu Olasılık Laboratuvarı",
      "why": "Olasılığı eşit olan kayıtlarla koşullu olasılıkları karşılaştır."
    },
    {
      "href": "cizge-teorisi.html",
      "title": "Çizge Teorisi: Yapı, Değişmezler ve Teoremler",
      "why": "Bir çizgenin bütün düğümlerindeki dereceleri toplayıp kenarları say."
    },
    {
      "href": "fibo.html",
      "title": "Fibonacci: Kareler, Alan ve Eğrilik",
      "why": "Küçük örnekleri birleştirerek yeni bir sayma bağıntısı kur."
    }
  ],
  "sources": [
    {
      "title": "OpenStax College Algebra 2e · Counting Principles",
      "url": "https://openstax.org/books/college-algebra-2e/pages/9-5-counting-principles",
      "note": "Çarpım kuralı, permütasyon ve kombinasyonun örneklerle açıklanması."
    },
    {
      "title": "Wikipedia · Catalan number",
      "url": "https://en.wikipedia.org/wiki/Catalan_number",
      "note": "Tanım, dört aile, özyineleme, C(n) ~ 4ⁿ/(n<sup>3/2</sup>√π); tarihçe: Euler 1751, Segner 1758–59, Minggatu ve 1988, adın Riordan'dan gelişi (İngilizce)."
    },
    {
      "title": "Wikipedia · Derangement",
      "url": "https://en.wikipedia.org/wiki/Derangement",
      "note": "D(n), özyineleme, n!/e'nin en yakın tam sayısı; Montmort 1708 ve 1713, Nicolaus Bernoulli (İngilizce)."
    },
    {
      "title": "Wikipedia · Birthday problem",
      "url": "https://en.wikipedia.org/wiki/Birthday_problem",
      "note": "Tam olasılık (23 kişide 0,5073), yaklaşımlar, kendi doğum gününüz için 253 kişi, doğum günü saldırısı; Davenport ve von Mises atfı (İngilizce)."
    },
    {
      "title": "Wikipedia · Pigeonhole principle",
      "url": "https://en.wikipedia.org/wiki/Pigeonhole_principle",
      "note": "Genelleştirilmiş ilke ⌈N/k⌉, örnekler; Leurechon'un 1622 saç örneği ve Dirichlet'nin 1834 Schubfachprinzip'i (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Altı kişi": {
      "at": 400,
      "question": "Altıncı çizgi çizildiğinde B satırındaki iki işaretten hangisi A’nın sırası gelince konmuştu?",
      "description": "İlk beş çizgi A’dan çıktı. Altıncı çizgi B ile C’yi bağladı. B satırında A sütununda bir halka, C sütununda dolu bir nokta var."
    },
    "Beş kişi": {
      "at": 400,
      "question": "A’nın dört çizgisi tamamlandı. B’nin satırındaki tek işaret hangi karşılaşmaya ait? B kaç yeni çizgi ekleyebilir?",
      "description": "Tabloda dört nokta ve dört halka var. B’nin ilk halkası A ile el sıkıştığını gösteriyor. Geriye C, D ve E kaldı."
    }
  },
  "reading": {
    "question": "Bir odada herkes el sıkıştı. Defterlerde neden iki katı yazıyor?",
    "intro": "Kapıda herkese bir defter verdin. El sıkıştığın kişinin adını yazıyorsun, o da seninkini yazıyor. Kimse aynı kişiyle iki kez tokalaşmıyor. Çıkışta bütün satırları saydığında gerçekte neyi saymış oldun?",
    "lens": "A ile B arasındaki ilk çizgiyi izle. Sağdaki tabloda aynı anda hangi iki kutu doldu? B’nin sırası geldiğinde ilk kutusu neden dolu?",
    "practice": "Sıranın fark yarattığı durumları ayır",
    "takeaway": "Önce tek bir sonucun ne olduğunu tarif et. Sonra aynı sonuca çıkan kayıtları eşleştir. Her sonuç aynı sayıda tekrarlanıyorsa tek bir bölme yeter. Tekrar sayısı değişiyorsa grupları ayrı say."
  }
};
