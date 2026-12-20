window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["motifte-zamansal-genisleme"] = {
  "predict": "İlk saniye bittiğinde fa notasının hangi ucundasın? Seçtiğin şeridin hangi kısmı henüz çalınmadı?",
  "transfer": {
    "prompt": "Bir koreograf iki kısa adımla uzun bir adımı 1, 1, 2 vuruştan 3, 3, 6 vuruşa taşıdı. Adımların toplam içindeki payları değişti mi?",
    "answer": "Her süre üçe katlandı. Son adım başta 2/4, sonra 6/12 ile dizinin yarısını kaplıyor. İlk iki adımın her biri de toplamın dörtte biri olarak kaldı."
  },
  "slug": "motifte-zamansal-genisleme",
  "title": "Motifin süresini genişletmek",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İlk iki notayı ve son notayı ayrı katsayılarla uzatıp süre oranlarını karşılaştırıyor.",
  "hook": "İki kat uzun çalınan ezgi aynı motif midir? Piyanist ilk iki notayı kısa, sonuncuyu uzun tutuyor. Bir ikinci piyanist bitişi geciktiriyor. Bütün cümleyi mi genişletti, yoksa yalnız son sesi mi uzattı?",
  "bigIdea": "Zamansal genişletmede bir motifin bütün süreleri aynı sayıyla çarpılır. Perde sırası ve uzunlukların birbirine oranı korunur. Yalnız son sesi uzatmak da bitişi geciktirir ama cümlenin iç dengesini değiştirir.",
  "story": [
    "Bir kâğıt şeridi dörde katla. Açtığında ilk bölmeye do, ikinciye re, son iki bölmeye birlikte fa yaz. Şeridi soldan sağa parmağınla tara. Son iki bölmenin ortasındaki kat çizgisinden geçerken yeni bir tuşa basma. Fa’yı sürdür. Dört eşit bölmeye üç nota yerleştirdin.",
    "Şimdi ilk şeridin iki katı uzunlukta bir şerit hazırla ve aynı yerlerden katla. Parmağını aynı hızla gezdirirsen ikinci şeridi bitirdiğinde iki kat zaman geçmiş olur. Birinciyi bitirdiğin anda ikincinin ortasına, tam da fa’nın başlayacağı yere gelirsin. İki şeridi soldan hizalayınca bu ilişkiyi görebilirsin."
  ],
  "core": [
    {
      "heading": "Cetvelleri hizala",
      "body": "İki şerit aynı genişlikte basılmış olabilir. Önce sağ uçlarındaki süreleri oku. Biri bir, öteki iki saniye gösteriyorsa aynı genişlikteki iki parça farklı süreler demektir. Bu yüzden başlangıçları ortak bir saniye cetveline taşı."
    },
    {
      "heading": "Ritmik genişletme",
      "body": "Bir motifin sürelerini aynı katsayıyla çarptığında ritmik genişletme elde edersin. Do 0,25 yerine 0,50 saniye, re 0,25 yerine 0,50 saniye, fa ise 0,50 yerine 1 saniye çalınır."
    },
    {
      "heading": "Süre oranı",
      "body": "Her sesi o icranın en kısa notasına böl. İlk şeritte yarım saniyelik fa iki çeyrek, ikincide bir saniyelik fa iki yarım eder. İki icrada da elde ettiğin sayı dizisi 1, 1, 2 olur."
    },
    {
      "heading": "Motif sınırı",
      "body": "Kısa motif bir saniyede biter. Ortak cetvel iki saniyeye uzandığı için kalan zamanda sessizlik duyarsın. Bu boşluğu motifin içine katarsan fa’nın toplam içindeki payını yanlış hesaplarsın."
    }
  ],
  "lab": {
    "intro": "Önce iki çarpanı eşitle. Sonra ilkini koruyup yalnız son çarpanı değiştir. Hazır iki icrayı dinlerken cetvellerin sağ uçlarını da oku.",
    "experiments": [
      {
        "title": "Son sesin payı",
        "predict": "Kısa örnekte fa, do ile re’nin toplamı kadar sürer mi?",
        "do": "Kısa biçimi dinle. Do ve re’den sonra fa başladığında masaya bir kez vur.",
        "observe": "Do ve re birer çeyrek saniye, fa tek başına yarım saniye sürer.",
        "explain": "Birbirini izleyen ilk iki notanın toplamı son notanın süresine eşit.",
        "id": "deney-kisa-bicim-ilk-okuma"
      },
      {
        "title": "Üç süreyi böl",
        "predict": "Genişletilmiş örnekte son süre ilk sürenin kaç katıdır?",
        "do": "İkinci karttaki üç süreyi oku. Hepsini bu karttaki do’nun süresine böl.",
        "observe": "Yarım, yarım ve bir saniye için sırasıyla 1, 1 ve 2 bulursun.",
        "explain": "Uzun biçimde saydığın birim büyüdü. Birimlerin dizilişi korundu.",
        "id": "deney-genisletilmis-bicim-karsilastirma"
      },
      {
        "title": "Aynı boyda iki şerit",
        "predict": "İki icra aynı genişlikte çizilmişse toplam süreleri de eşit midir?",
        "do": "Kartların sağ ucunu oku. Ardından animasyonda bir saniye çizgisini bul.",
        "observe": "Kartlardaki bir tam genişlik önce bir, sonra iki saniyeye karşılık gelir.",
        "explain": "Ortak cetvelde kısa şerit uzun olanın yarısı kadar yer kaplar. Farklı ölçeklerdeki uzunlukları doğrudan karşılaştıramazsın.",
        "id": "deney-motif-siniri-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "İki ayrı son",
      "body": "İlk cümle bittiği anda uzun cümle henüz son notasına girdi. Bir şeridin sağ ucunu ötekinin renk değiştirdiği çizgiyle eşleştir."
    },
    {
      "title": "Üç nota, dört bölme",
      "body": "Fa iki bölmeye yayılsa da bir kez çalınıyor. Bölme sınırlarıyla tuşa basma anlarını ayrı ayrı sayarsan farkı görebilirsin."
    },
    {
      "title": "Bir eşlik ekle",
      "body": "İki icrada da saniyede dört kez masaya vur. Kısa motif dört, genişletilmiş motif sekiz vuruşluk yer kaplar. Elinin hızıysa aynı kalır."
    }
  ],
  "worked": {
    "title": "İki yol, iki saniye",
    "prompt": "Bir motif 0,25 + 0,25 + 0,5 saniye sürüyor. İkinci biçim 0,25 + 0,25 + 1,5 saniye. Tam genişleme var mı?",
    "steps": [
      "İlk iki sesin süre oranı 1. Son sesinki 1,5/0,5 = 3.",
      "Oysa süreleri ikiye katlasaydın 0,5 + 0,5 + 1 saniye duyardın."
    ],
    "result": "Her iki yeni toplam da iki saniye eder. İlk iki notanın girişleri hangi işlemin yapıldığını gösterir."
  },
  "misconceptions": [
    {
      "myth": "Motifi genişletmek için yalnız son sesi uzatmak yeterlidir.",
      "truth": "Süreleri en kısa ses cinsinden yazınca do, re ve fa için bir, bir, iki dizisi elde edilir. Yeni süreler 0,6, 1,2 ve 0,6 saniyedir. İç oran bir, iki, bir kalır."
    },
    {
      "myth": "Süreler iki katına çıkınca perdeler de bir oktav yükselir.",
      "truth": "Aynı katsayının üç süreye uygulanması ritmik genişletmeyi gösterir. İkinci kayıtta üç sesli motifin tamamı iki saniye sürer. Burada yalnız bir motif dinleniyor. Bütün eserin temposunun düştüğünü veya yalnız motifin genişletildiğini ayırmak için aynı anda süren bağımsız bir vuruş ya da eşlik gerekir."
    }
  ],
  "glossary": [
    {
      "term": "Ritmik genişletme",
      "definition": "Bir motifin sürelerini ortak katsayıyla uzatarak ritmik oranlarını koruma."
    },
    {
      "term": "Süre oranı",
      "definition": "İki sesin uzunluklarının birbirine göre ölçüsü."
    },
    {
      "term": "Motif sınırı",
      "definition": "Karşılaştırılan kısa müzik biriminin başladığı ve bittiği yer."
    },
    {
      "term": "İcra",
      "definition": "Bir ezginin belirli bir zamanda ses, vurgu ve süre seçimleriyle gerçekleştirilmesi."
    },
    {
      "term": "Karşılaştırmalı dinleme",
      "definition": "Bir değişkeni izlemek için iki ses örneğini aynı ölçüte göre yeniden dinleme."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Ritmik genişletme",
      "Süre oranı",
      "Motif sınırı"
    ],
    "body": [
      "Tek bir ses kaydında bütün parçayı yavaşlatmak ile bir motifi daha uzun nota değerleriyle yazmak benzer duyulabilir. Düzenli bir eşlik ekle ve her icrada bir motifin kaç eşlik vuruşu sürdüğünü say. Karşılaştırma için dışarıdan bir zaman ölçüsü kazandın."
    ]
  },
  "quiz": [
    {
      "question": "İki saniyelik biçimin kısa motifin orantılı genişlemesi olduğunu hangi ölçüm gösterir?",
      "options": [
        "Yalnızca fa bir saniye uzamıştır.",
        "Üç süre de iki katına çıkmıştır.",
        "İki kayıtta da üç nota duyulmuştur."
      ],
      "answer": 1,
      "explanation": "Üç süreyi de aynı sayıyla çarptığında hem fa’nın iki birimlik yeri hem de do ile re’nin eşitliği korunur."
    },
    {
      "question": "Bütün nota sürelerini aynı oranda uzatan işleme ne ad verilir?",
      "options": [
        "Süre oranı",
        "Motif sınırı",
        "Ritmik genişletme"
      ],
      "answer": 2,
      "explanation": "Ritmik genişletmede her sesin süresi aynı katsayıyla çarpılır. Bu örnekte kullanılan katsayı ikidir."
    },
    {
      "question": "Bir motifin süreleri 0,2, 0,4 ve 0,2 saniye. Üç kat genişletmede yeni süre dizisi nasıl olmalı?",
      "options": [
        "Yeni süreler 0,6, 1,2 ve 0,6 saniyedir. İç oran bir, iki, bir kalır.",
        "Süreler iki katına çıkınca perdeler de bir oktav yükselir.",
        "Motifi genişletmek için yalnız son sesi uzatmak yeterlidir."
      ],
      "answer": 0,
      "explanation": "Birinci ve üçüncü sesin eşitliğini, ortadaki sesin iki kat oluşunu not et. Üç süreyi de aynı katsayıyla, bu örnekte üçle çarp."
    }
  ],
  "next": [
    {
      "href": "muzik-kurami-ve-akort.html",
      "title": "Müzik Kuramı ve Akort",
      "why": "Sesler arasındaki uzaklığın akort sistemleriyle ilişkisini araştır."
    },
    {
      "href": "ritim-olcu-ve-poliritmi.html",
      "title": "Ritim, Ölçü ve Poliritmi",
      "why": "İcradaki başlangıçları ölçü çizgisi ve vuruşla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "Puget Sound Üniversitesi · Ezgisel dönüşümler",
      "url": "https://musictheory.pugetsound.edu/mt21c/MelodicAlteration.html",
      "note": "Robert Hutchinson’ın açık ders kitabında ezgisel dönüşümler bölümündeki gösterim ve müzikal örnekler."
    },
    {
      "title": "Puget Sound Üniversitesi · Nota ve sus süreleri",
      "url": "https://musictheory.pugetsound.edu/mt21c/DurationalSymbols.html",
      "note": "Robert Hutchinson’ın açık ders kitabında nota ve sus süreleri bölümündeki gösterim ve müzikal örnekler."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Kısa biçim": {
      "at": 425,
      "question": "İmleç bir saniyeyi geçtiğinde kısa şeritte neden ses yok?",
      "description": "İmleç 1,10 saniyede. Kısa biçimdeki fa bitmiş, seçilen şeridin sağında boşluk kalmış."
    },
    "Genişletilmiş biçim": {
      "at": 425,
      "question": "Aynı anda uzun şeridin hangi notasındasın?",
      "description": "Saat 1,10 saniyeyi gösteriyor. İmleç alt şeritteki fa’ya yeni girmiş."
    }
  },
  "reading": {
    "question": "İki kat uzun çalınan ezgi aynı motif midir?",
    "intro": "Piyanist ilk iki notayı kısa, sonuncuyu uzun tutuyor. Bir ikinci piyanist bitişi geciktiriyor. Bütün cümleyi mi genişletti, yoksa yalnız son sesi mi uzattı?",
    "lens": "Birinci saniyede iki şeridin aynı yerine bak. Hangi fa henüz başlıyor? İki motifin son sesine ayırdığı payı karşılaştır.",
    "takeaway": "Toplam süreyi bilmek yetmez. Her notanın yeni süresini kendi eski süresine böldüğünde aynı çarpanı buluyorsan ritim oranları korunmuştur.",
    "practice": "Son notayı ayrı uzatmayı dene"
  }
};
