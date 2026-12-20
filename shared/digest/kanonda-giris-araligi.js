window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kanonda-giris-araligi"] = {
  "slug": "kanonda-giris-araligi",
  "predict": "Üstteki ilk do, alttaki hangi notayla buluşacak? Birlikte kaç vuruş kalacak?",
  "transfer": {
    "prompt": "İki kişi beşer saniye boyunca konuşuyor. İkinci kişi ilkinden üç saniye sonra başlıyor. Sekiz saniyelik kayıtta neden on saniyelik konuşma var?",
    "answer": "Üçüncü saniyeden beşinciye kadar iki kişi birlikte konuşur. Bu iki saniye iki konuşmacının sürelerine de dâhildir. Kaydın süresini bulurken beş artı beşten iki çıkarılır."
  },
  "title": "Kanonda ikinci ses ne zaman girer?",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "İki partinin giriş aralığını ve uzunluğunu değiştirerek ortak vuruşları duyuyor.",
  "hook": "Bir ezgiyi geç başlatınca neresi iki sesli kalır? Sen do, re, mi söyle. Arkadaşın ilk notanı bir oktav yukarıdan tekrarlasın ama ikinci vuruşu beklesin. Onun ilk do’su hangi sesinle buluşacak?",
  "bigIdea": "Kanonda sonraki ses bir öncekinin ezgisini belirli bir gecikmeyle izler. Bu gecikme, ayrı ayrı aynı diziyi söyleyen iki kişinin birlikte hangi aralıkları duyuracağını belirler.",
  "story": [
    "Masaya iki elini koy. Sol elinin üç parmağıyla sırayla do, re, mi seslerini temsil et. Sol elin re’ye geldiğinde sağ elin do ile başlasın. İki elin aynı anda masaya değdiği anları say. Bitirdiğinde sağ elinin son parmağı bir an tek başına kalacak.",
    "Bir kez daha dene. Sağ elini bu kez sol elin mi’ye ulaşıncaya kadar beklet. Her iki el yine üçer kez masaya vurdu. Peki iki elin birlikte vurduğu kaç an kaldı? Altı ayrı notayı saymak sana bunu söyleyemez. Hangi iki notanın aynı anda başladığını da bilmen gerekiyor.",
    "Bir kanonu dinlerken kulağını iki türlü kullanabilirsin. Bir çalgıyı başından sonuna izlersen ezginin nasıl tekrarlandığını duyarsın. Her vuruşta iki çalgıya birden kulak verirsen aynı ezgiden doğan farklı ses çiftlerini yakalarsın. Çizimi durdur ve bir sütunu yukarıdan aşağıya oku."
  ],
  "core": [
    {
      "heading": "İki şeridi kaydır",
      "body": "Notaları iki ayrı kâğıda eşit aralıklarla yaz. Kâğıtları aynı hizaya koyarsan ilk nota ilk notayla buluşur. İkinci kâğıdı bir göz sağa çekince onun ilk notası üsttekinin ikincisiyle aynı sütuna düşer."
    },
    {
      "heading": "Beklediğin vuruşu da say",
      "body": "Öncü ses ilk vuruşta başlıyor. İzleyen ses bir vuruş beklerse ikinci vuruşta, iki vuruş beklerse üçüncüde girer. Gecikmeyi bulmak için girişlerin sıra numaralarını birbirinden çıkar. İki diye sayarken başlamak bir vuruş beklemek demektir."
    },
    {
      "heading": "Aynı ezgiyi yukarıdan söylemek",
      "body": "Her çalgı önce do’dan re’ye, ardından re’den mi’ye çıkıyor. Üst çalgının bütün notaları alttakilerin bir oktav yukarısında. Onu kanondaki ikinci ses olarak tanımana yardım eden şey, ezginin adımlarını ve ritmini gecikmeyle yinelemesi."
    },
    {
      "heading": "Dikey çizginin anlattığı",
      "body": "İkinci ses ilkinden bir vuruş sonra girerse üstteki do alttaki re ile çalınır. Sonraki vuruşta üstte re, altta mi var. İki çizgi iki ses çiftini bağlıyor. Atölyedeki her nota tam 0,4 saniye sürdüğünden bu beraberlik 0,8 saniye sürer."
    }
  ],
  "lab": {
    "intro": "Kısa ezgiyi bir ve iki vuruş gecikmeyle dinle. Alttaki iki icrada da ilk ortak nota çiftini bul.",
    "experiments": [
      {
        "title": "Üst sesin girişi",
        "predict": "Bir vuruşluk beklemeden sonra altta hangi tuş yanar?",
        "do": "Bir vuruş sonra seçeneğini aç. Üstteki ilk çubuğun sol kenarından aşağı bak.",
        "observe": "Üstte do, altta re aynı anda başlıyor. Bir sonraki sütunda üstte re, altta mi var.",
        "explain": "İki çalgının da duyulduğu iki sütun buldun. Her biri 0,4 saniye sürdüğüne göre ortak süre 0,8 saniye.",
        "id": "deney-bir-vurus-sonra-ilk-okuma"
      },
      {
        "title": "Yalnız biten sesler",
        "predict": "İki vuruş bekleyen partinin kaç notası ilk ses sustuktan sonra çalınır?",
        "do": "İki vuruş sonra seçeneğinde alttaki mi’nin sağ ucundan yukarı bir çizgi çek.",
        "observe": "Üstteki re ve mi bu çizginin sağında. Alttaki ses sustuktan sonra ikisini tek başına duyarsın.",
        "explain": "Giriş iki vuruş gecikince üst sesin son iki vuruşu yalnız kalır. İkinci çalgı ezgiyi yetiştirmek için hızlanmıyor.",
        "id": "deney-iki-vurus-sonra-karsilastirma"
      },
      {
        "title": "Son sütun",
        "predict": "Bir vuruş ek beklemek bitişi kaç vuruş geciktirir?",
        "do": "Yan yana görünümde iki kaydın son notasının nerede bittiğine bak. Beşinci vuruşu bul.",
        "observe": "İlkinde dört vuruş sonunda sesler kesiliyor. İkincisinde beşinci vuruşta üstteki mi sürüyor.",
        "explain": "İki kaydı aynı cetvelde görmek için uzun olanın süresini kullandık. İlkinde en sağdaki boşluk ek bir nota sayılmaz.",
        "id": "deney-ortusme-suresi-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Altı nota, dört başlangıç",
      "body": "İlk icrada iki çift aynı anda başlıyor. Elinde altı nota olmasına rağmen çalmaya başlanan anları sayarsan yalnız dört ayrı zaman bulursun."
    },
    {
      "title": "Sırayı tersine çevir",
      "body": "Önce üstteki çalgı girse de bir vuruşluk gecikmede ortak süre yine iki vuruş olur. Bu kez ilk eşleşmede re yukarıda, do aşağıda kalır."
    },
    {
      "title": "İki çizgi yeter mi?",
      "body": "Bir çalgıcı notayı erken keserse sesler birlikte başlayabilir ama bütün vuruşu paylaşmaz. Başlangıçların yanı sıra bitişlere de bakmak gerekir."
    }
  ],
  "worked": {
    "title": "Dört notalık bir kanon",
    "prompt": "İki parti dörder vuruş sürüyor. İkinci parti iki vuruş beklerse birlikte geçirilen süre ve toplam süre kaç vuruş?",
    "steps": [
      "İlk parti 1–4, ikincisi 3–6 arasındaki sütunları doldurur.",
      "3 ve 4. sütunlar ortaktır. Başlangıçtan sona altı ayrı sütun bulunur."
    ],
    "result": "Sekiz ayrı nota duyulur. İkili vuruşları bir kez sayınca toplam süre altı vuruştur."
  },
  "misconceptions": [
    {
      "myth": "İkinci ses geç girerse ezgiyi tamamlamak için hızlanmalıdır.",
      "truth": "İkinci çalgıcı aynı tempoyu sürdürüp öncüden sonra bitirebilir. Geç girişte tek başına duyduğun iki nota bunun örneği."
    },
    {
      "myth": "Oktav farkı tek başına iki sesin giriş zamanını belirler.",
      "truth": "İki icrada da izleyen çalgı bir oktav yukarıdan çalıyor. Buna rağmen ilk do birinde re ile, ötekinde mi ile başlıyor."
    }
  ],
  "glossary": [
    {
      "term": "Giriş gecikmesi",
      "definition": "İzleyici sesin başlangıcıyla öncü sesin başlangıcı arasındaki süre."
    },
    {
      "term": "Kanon",
      "definition": "Bir sesin sunduğu ezgiyi başka bir sesin belirli bir gecikmeyle izlediği düzen."
    },
    {
      "term": "Örtüşme süresi",
      "definition": "İki ses çizgisinin aynı zaman aralığında birlikte sürdüğü bölümün uzunluğu."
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
      "Giriş gecikmesi",
      "Kanon",
      "Örtüşme süresi"
    ],
    "body": [
      "Bir koro kaydında önce tek bir sesi, sonra onun izleyicisini mırıldan. Aynı anda duydukları perdeleri her vuruş için bir sütuna yaz. Bu dikey okumayı iki ayrı ezgi çizgisiyle birlikte yürütmek, kontrpuan incelemesine ilk adım olabilir. Seslerden biri susarsa sütununa bir boşluk bırak."
    ]
  },
  "quiz": [
    {
      "question": "Öncü üçüncü vuruşta mi’ye geldiğinde izleyen do’ya başlıyor. Gecikme ne kadar?",
      "options": [
        "Bir vuruş",
        "İki vuruş",
        "Üç vuruş"
      ],
      "answer": 1,
      "explanation": "Öncü ilk vuruşta başladı. Üçüncü vuruşa gelene dek iki vuruş geçti."
    },
    {
      "question": "İki vuruşu paylaşan çalgılar her vuruşu 0,4 saniye tutarsa ortak süre nedir?",
      "options": [
        "0,8 saniye",
        "1,2 saniye",
        "1,6 saniye"
      ],
      "answer": 0,
      "explanation": "İki ortak vuruşun her biri 0,4 saniye sürdüğünden toplam 0,8 saniye eder."
    },
    {
      "question": "Üçer vuruşluk iki cümlede izleyen üç vuruş beklerse ne olur?",
      "options": [
        "Bir vuruşu paylaşırlar",
        "Son nota uzar",
        "Biri susarken öteki başlar"
      ],
      "answer": 2,
      "explanation": "Öncü üçüncü vuruşun sonunda bitirir. İzleyen dördüncü vuruşta başlar."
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
      "title": "Puget Sound Üniversitesi · Müzikal doku",
      "url": "https://musictheory.pugetsound.edu/mt21c/Texture.html",
      "note": "Robert Hutchinson’ın açık ders kitabında müzikal doku bölümündeki gösterim ve müzikal örnekler."
    },
    {
      "title": "Puget Sound Üniversitesi · Motif",
      "url": "https://musictheory.pugetsound.edu/mt21c/MotiveSection.html",
      "note": "Robert Hutchinson’ın açık ders kitabında motif bölümündeki gösterim ve müzikal örnekler."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Bir vuruş sonra": {
      "at": 500,
      "question": "Üstteki re duyulurken aşağıda hangi notayı buluyorsun?",
      "description": "Üçüncü sütunda üstte re, altta mi var. Önceki sütunla birlikte iki bağlantı görünüyor."
    },
    "İki vuruş sonra": {
      "at": 500,
      "question": "Üstteki do ile alttaki mi’den sonra bir bağlantı daha kurulabilir mi?",
      "description": "Üçüncü sütunda üstteki do alttaki mi ile eşleşiyor. Alttaki ezginin son notasına geldik."
    }
  },
  "reading": {
    "question": "Bir ezgiyi geç başlatınca neresi iki sesli kalır?",
    "intro": "Sen do, re, mi söyle. Arkadaşın ilk notanı bir oktav yukarıdan tekrarlasın ama ikinci vuruşu beklesin. Onun ilk do’su hangi sesinle buluşacak?",
    "lens": "İki satırı aynı anda kesen dikey çizgiyi izle. İlk ikiliyi bulduktan sonra dolu iki kutusu olan sütunları say.",
    "takeaway": "Her partinin süresi sabit kalsa bile giriş geciktikçe ortak bölüm kısalır. Girişe kadar tek başına duyduğun seslerle iki partinin birlikte söylediği vuruşları ayır.",
    "practice": "Ortak vuruşların yerini seç"
  }
};
