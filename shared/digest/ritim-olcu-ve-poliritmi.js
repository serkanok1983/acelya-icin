window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ritim-olcu-ve-poliritmi"] = {
  "slug": "ritim-olcu-ve-poliritmi",
  "title": "Ritim, Ölçü ve Poliritmi: Vuruş ve Döngü",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "Bir elin iki, öteki üç kez vuruyor. Birlikte başladığın ritmi tek adım kaydır. Buluşma yerinin nasıl değiştiğini, bazen neden hiç buluşamadığını gör.",
  "hook": "Ellerinin hızını değiştirmeden ortak vuruşları yok edebilir misin? Sol elinle masaya iki kez vur. Sağ elinle aynı süreye eşit aralıklı üç vuruş sığdır. Önce birlikte başla, sonra sağ elinin ilk vuruşunu biraz geciktir.",
  "predict": "İlk vuruşu sıfır sayarsan altıncı adımda hangi eli ya da elleri duyacaksın? Bir sonraki tur başlayana kadar kaç kez buluşacaklar?",
  "transfer": {
    "prompt": "Bir davulcu 12 eşit zaman diliminde üç, diğeri dört eşit aralıklı vuruş yapıyor. İlk vuruşları birlikteyse aynı döngü içinde bir daha buluşurlar mı?",
    "answer": "Başlangıca sıfır dersen ilk davulcu 0, 4 ve 8’de, ikincisi 0, 3, 6 ve 9’da vurur. Üçle dördün en küçük ortak katı 12’dir. Yeniden buluştukları an bir sonraki döngünün başlangıcıdır."
  },
  "bigIdea": "On iki eşit adımı bir tur say. Sol el iki kez vuruyorsa her vuruştan sonra altı adım bekler. Sağ el üç kez vuruyorsa dört adım bekler. İkisini aynı çizgiye yazarsan adım numaraları kesiştiğinde ellerinin birlikte vurduğunu görürsün.",
  "story": [
    "Bir kâğıda saat kadranı çiz. Tepeye 12 yerine sıfır yaz. Sol elin yalnız tepede ve altıda masaya vursun. Sağ elin sıfır, dört ve sekizde vursun. Şimdi bütün vuruşları sıraya diz. İki elin birden vurduğu ilk anı, sağ elin tek vuruşu, solun cevabı ve sağın bir vuruşu daha izler. İki ses bir daha ne zaman birleşir?",
    "Aynı kadranda bu kez sağ elinle çeyrekleri işaretle. Sıfırdan üçe, oradan altıya vardığında sol elin de masaya değer. Sol el başından beri aynı işi yaptı. Birlikte duyduğun seslerin sayısını değiştiren, öteki elin aynı süreyi nasıl böldüğü oldu.",
    "Birden fazla ritmi aynı anda çalmakla tek bir dizinin içinde vurgu grupları kurmayı ayırmak için bu kez tek elini kullan. Dokuz eşit sekizliği önce üçer üçer, sonra iki, iki, iki ve üç diye grupla. Toplam süre değişmez. Fakat güçlü vuruşu bir daha beklediğin an değişir. 9/8 yazısı tek başına bu iki düzen arasında karar vermene yetmez.",
    "Film ve pop müziğinde ölçü duygusu kesimlere ve döngülere de taşınır; ama temel soru hep aynıdır: bir döngü kaç saniye ve alt birimler nasıl paylaşılır. Bu sayfa melodi ve telifli örnek kullanmaz; yalnız süre ve vurgu mantığını kutu çizimleri, sayılar ve isteğe bağlı kısa tık sesleriyle gösterir."
  ],
  "core": [
    {
      "heading": "Bir turu ortak birimlere böl",
      "body": "İki vuruşla üç vuruşu aynı süreye nasıl sığdırırsın? Turu altı eşit parçaya böl. Bir el her üç adımda, öteki her iki adımda bir vursun. Bu iki ayrı düzeni üst üste duyduğunda bir poliritim kurmuş olursun.",
      "formula": "İlk yeniden buluşma = EKOK(a, b)",
      "formulaNote": "Sıfırda başlayan tur altıncı adımda biter. Cetvel iki sınırı da gösteriyor. Sağ sınır yeni turun ilk vuruşu olduğu için ilk turun sayımına yalnız sol sınırı al.",
      "further": [
        "Animasyonda bir tura sığan vuruşları saydın. Atölyedeki a ve b ise vuruşlar arasındaki adım sayısını gösteriyor. Bir el her üç, öteki her iki adımda bir vurursa ilk ortak pozitif adım altıdır. İkisini de tam bölen bir sayı aramıyoruz. Hem üçün hem ikinin katı olan en küçük pozitif sayıyı, yani EKOK’u arıyoruz."
      ],
      "more": "Vuruş sayısından adım aralığına geç",
      "advancedFormula": true
    },
    {
      "heading": "Başlangıç çizgisini bir kez say",
      "body": "İlk vuruş sıfırda. Bir el 0 ve 6’da, öteki 0, 4 ve 8’de vuruyor. İkisi 12’de yeniden buluşsa da bu nokta artık ikinci turun başı. Her buluşmayı yalnızca girdiği turda say.",
      "formula": "EKOK(a, b) = a × b / EBOB(a, b)",
      "formulaNote": "En büyük ortak bölen EBOB ile gösterilir. Bu örnekte EBOB(4, 6) = 2 olduğu için 24’ü ikiye bölüyoruz.",
      "further": [
        "Her dört ve her altı adımda bir vuran iki eli düşün. Dördün katları 4, 8, 12 diye, altının katları 6, 12 diye gider. İlk ortak değer 12. İki aralığı çarptığında 24 bulman, paylaştıkları 2 çarpanını iki kez hesaba katmandan kaynaklanıyor."
      ],
      "more": "Ortak katları kullanarak tekrar süresini bul",
      "advancedFormula": true
    },
    {
      "heading": "Bir adım kaç saniye?",
      "body": "Temponun hangi notayı saydığını öğren. Dakikada 120 dörtlük varsa bir dörtlük yarım saniye sürer. 4/4’lük bir ölçüde dört dörtlük vardır. Aynı tempoda bu ölçüyü iki saniyede tamamlarsın.",
      "formula": "t<sub>birim</sub> = (60 / BPM) · (4 / payda), t<sub>ölçü</sub> = pay · t<sub>birim</sub>",
      "formulaNote": "BPM burada bir dakikadaki dörtlük nota sayısıdır. t saniye cinsinden süreyi gösterir.",
      "further": [
        "Payda nota değerini, pay da ölçünün bu değerden kaç tane içerdiğini verir. Dörtlük = 120 temposunda bir dörtlük yarım saniye, bir sekizlik çeyrek saniyedir. 6/8 altı sekizlikten oluşur. Yaygın 3 + 3 gruplamasında her ana vuruş üç sekizlik, yani 0,75 saniye sürer. Ölçü aynı kaldığı hâlde alt bölümle ana vuruş farklı süreler taşır.",
        "<strong>Metronomdaki 120 hangi notayı sayıyor?</strong> Metronomun dörtlük notaya dakikada 120 vuruş verdiğini düşün. 4/4’lük ve 6/8’lik birer ölçü kaç saniye sürer? 6/8’i sayarken sekizlik alt bölümlerin süresiyle üç sekizlikten oluşan ana vuruşun süresini ayır.",
        "Dörtlük 60/120 = 0,5 saniye sürer. 4/4’lük ölçüde dört tane var. Bir ölçü iki saniye eder.",
        "Bir sekizlik dörtlüğün yarısı kadar, yani 0,25 saniye sürer. 6/8’lik ölçüde altı sekizlik toplam 1,5 saniyedir.",
        "Metronomun referansı dörtlük olarak kalır. 6/8’i yaygın 3 + 3 gruplamasıyla sayarsan her ana vuruş üç sekizlik, yani 0,75 s sürer. İki ana vuruş da altı sekizlik de aynı ölçü süresini verir.",
        "Metronomdaki her tık noktalı dörtlük olsaydı üç sekizliği tek tıkta çalardın. Aynı 120 sayısıyla iki tık bir saniye ederdi.",
        "Dörtlük nota dakikada 120 kez vuruluyorsa dörtlük 0,50 s, sekizlik 0,25 s sürer. 4/4 ölçüsünde dört dörtlük 2 s, 6/8 ölçüsünde altı sekizlik 1,50 s eder. Ancak bir müzisyen “120” ile noktalı dörtlüğü kastediyorsa 6/8’in iki ana vuruşu toplam 1 s sürer. Bu yüzden tempo sayısının yanında nota birimini de okumak gerekir."
      ],
      "more": "Metronomda saydığın notayı değiştir",
      "advancedFormula": true
    },
    {
      "heading": "Vurgunun yerini değiştir",
      "body": "Dokuz eşit sekizlik say. Önce her üçüncü adımda başa dönüyormuş gibi 3 + 3 + 3 say. Sonra 3 + 2 + 2 + 2’yi dene. Toplam süreyi koruduğun hâlde vurguların arasındaki süreler değişiyor.",
      "formula": "gruplar → toplam 9 ; 3+3+3 → düz ; en az bir 3 ve düzen ≠ 3+3+3 → aksak",
      "formulaNote": "Gerçek icrada hafif rubato ve süsleme vurguyu kaydırır; model sekizlikleri eşit uzunlukta çizer.",
      "further": [
        "Dokuz sekizlik toplamı sabit kalır; değişen şey kalın aksan çizgilerinin yere düşmesidir. 3+3+3 üç eşit grubu vurgular ve bu sayfada düz 9/8 sayılır. 3+2+2+2 gibi dizilimlerde üçlü grup var ama düzen 3+3+3 olmadığı için aksak etiketi gelir. 2+2+2+3'te de üçlü son gruptadır; yine aksaktır. Grupların toplamı dokuz değilse sınıflandırma geçersiz döner."
      ],
      "more": "Aksak ölçüde uzun ve kısa grupları oku",
      "advancedFormula": true
    }
  ],
  "lab": {
    "intro": "Önce <a href='#aksak-grup-atolyesi'>9/8 atölyesinde</a> güçlü vuruşların yerini seç. Sonra Poliritmi bölümünde iki elin vuruşları arasında kaç adım bekleyeceğini değiştir. Dilersen kısa tıklamaları dinleyebilir, Sesi durdur düğmesiyle veya Esc tuşuyla kesebilirsin.",
    "experiments": [
      {
        "title": "Varsayılan 4/4'te süreler",
        "predict": "Dakikada 96 dörtlük sayıyorsan 4/4’lük bir ölçüyü kaç saniyede tamamlarsın? Her kutuya düşen süreyi de tahmin et.",
        "do": "Ölçü bölümünde Sıfırla’ya bas. Önce dört dörtlüğün toplam süresini kendin hesapla. Sonra birim nota süresiyle ölçü süresini karşılaştır.",
        "observe": "Dört eşit kutudan ilki vurgulu. Her dörtlük yaklaşık 0,63 saniye, bütün ölçü 2,50 saniye sürüyor.",
        "explain": "Bir dörtlük tam olarak 60 / 96 = 0,625 saniye. Gösterge bunu iki basamağa yuvarlıyor. Dörtle çarpmadan önce yuvarlarsan toplamı 2,52 saniye bulursun. Aradaki 0,02 saniyelik fark bundan doğar."
      },
      {
        "title": "Payda 8 olunca kutunun süresi nasıl değişir?",
        "predict": "Dörtlük = 96 ve pay 4 olarak kalsın. Paydayı 4’ten 8’e getirirsen tek kutunun süresi ve ölçünün toplam süresi nasıl değişir?",
        "do": "Ölçü bölümünde payı dörtte tut, nota değerini sekizliğe getir. Kutu sayısının ve her kutuya düşen sürenin nasıl değiştiğini izle.",
        "observe": "Vuruş süresi yaklaşık 0,31 s olur; ölçü süresi yaklaşık 1,25 s. Zaman imzası 4/8 görünür; kutu sayısı değişmez, kutular aynı genişlikte kalır çünkü tuvale pay kadar vuruş çizilir.",
        "explain": "Payda iki katına çıkınca (4→8) çarpan 4/payda yarıya iner: vuruş 0,625 s'den 0,3125 s'ye düşer. Ölçü hâlâ dört vuruş taşır ama her vuruş sekizlik değerinde sayıldığı için toplam ölçü süresi yarılanır."
      },
      {
        "title": "Düz ile aksak 9/8",
        "predict": "Aynı dokuz sekizliği 3 + 3 + 3 ve 3 + 2 + 2 + 2 diye gruplarsan ikinci vurgu ve son vurgu nerelere gelir?",
        "do": "Aksak bölümünde 3 + 3 + 3 ile 3 + 2 + 2 + 2’yi sırayla seç. İlk sekizliği bir say. Her grup başının kaçıncı sekizliğe denk geldiğini yaz.",
        "observe": "3+3+3'te sınıf düz 9/8 yazar; durum satırı üç eşit grup olduğunu ve aksak sayılmadığını söyler. 3+2+2+2'de sınıf aksak 9/8 olur; aksan çizgileri ilk sekizlikte kalın, sonraki gruplarda grup başlarında tekrar kalınlaşır.",
        "explain": "Grubun başına vurgu koyarsan 3 + 3 + 3 düzeninde vurguların arası hep üç sekizlik sürer. 3 + 2 + 2 + 2 düzeninde ilk aralık daha uzundur. İki ölçünün de bitiş anı aynı kalır."
      },
      {
        "title": "Aynı ritmi daha ince böl",
        "predict": "On iki adımlık çizimdeki ikiye karşı üç vuruşu altı adımda da gösterebilir misin?",
        "do": "Poliritmi bölümünde üst aralığı 3, alt aralığı 2 seç. Her satırda sıfırdan başla. En sağdaki noktayı sonraki tura bırak.",
        "observe": "Üstte 0 ve 3, altta 0, 2 ve 4 var. İki satır 6’da tekrar buluşuyor. Bir turun içinde tek ortak vuruş saydın.",
        "explain": "Her konumu ikiyle çarparsan on iki adımlık çizime dönersin. Turun aynı süreyi kaplaması için her yeni adım yarı süreli olmalı.",
        "id": "deney-poliritmde-lcm-degistirmek"
      }
    ]
  },
  "wow": [
    {
      "title": "Tek imza, dört aksan dünyası",
      "body": "9/8 yazılı bir parça notada tek satırda durur; ancak aynı dokuz sekizlik 2+2+2+3, 3+2+2+2 veya 3+3+3 diye yorumlandığında vurgu tamamen değişir. Bu yüzden ölçü sayısı tek başına ritmi anlatmaz; grup bilgisi şarttır."
    },
    {
      "title": "Metronom tartışması hâlâ sürüyor",
      "body": "19. yüzyıl metronomları tempo diye somut bir sayı verdi; yine de bestecilerin işaretleri çoğu zaman yorum rehberidir. Akademik tartışmalar, dönemin çalgıları ve salon alışkanlıkları yüzünden bugünkü BPM ile birebir örtüşmeyebileceğini hatırlatır; sayfa bu yüzden formülü ölçülebilir kılıp yorumu sana bırakır."
    },
    {
      "title": "Sessiz bir adım da ritmi taşır",
      "body": "Altı adımlık sayımda iki elin 0, 2, 3 ve 4’te ses çıkarır. Birinci ve beşinci adımlar sessiz. Bu iki boşluğu atlayarak çalarsan dört ses aynı sırada kalır ama aralarındaki zaman değişir."
    }
  ],
  "worked": {
    "title": "Üç vuruşu iki adım geciktir",
    "prompt": "Sol el 0 ve 6’da, sağ el 0, 4 ve 8’de vuruyor. Sağ elin bütün vuruşlarını iki adım ileri al. İki el bu turda nerede buluşur?",
    "steps": [
      "Sol elin işaretlerine dokunma. Sağ elin ilk vuruşunu 0’dan 2’ye getir.",
      "Sıradaki iki vuruşu da ikişer adım ileri taşı. 4’ten 6’ya, 8’den 10’a geç. Sağ el yine her dört adımda bir vuruyor.",
      "Sol elin 0 ve 6’sı ile sağ elin 2, 6 ve 10’unu karşılaştır. Ortak adım 6."
    ],
    "result": "İki el bu kez turun tam ortasında buluşuyor. Turdaki ortak vuruş sayısı aynı kaldı. Buluşma anı değişti."
  },
  "misconceptions": [
    {
      "myth": "BPM her zaman sekizlik veya her zaman dörtlük demektir.",
      "truth": "Atölyede metronom işareti dörtlük notaya bağlıdır. Payda 8 olduğunda kutularda dörtlüğün yarısı kadar süren sekizlikler görülür. Ana vuruşun süresi bu alt bölümlerin nasıl gruplandığına bağlıdır."
    },
    {
      "myth": "9/8 yazıldıysa parça zaten aksaktır.",
      "truth": "3+3+3 düzeni bu öğretim modelinde düz 9/8'dir ve aksak etiketi almaz. Aksak, en az bir üçlü grup olduğu ve düzenin 3+3+3 olmadığı durumlara ayrılır. Notada imza tek olsa da vurgu dizilimi etiketi değiştirir."
    },
    {
      "myth": "Poliritm, iki farklı zaman imzasını aynı anda çalmaktır.",
      "truth": "Buradaki model iki nabızı aynı vuruş ızgarasında karşılaştırır; LCM ortak vuruş numarasını arar. Farklı ölçü imzaları (örneğin 4/4 ile 3/4) ayrı bir yazım ve yorum konusudur; sayfa bunu bilinçli olarak dışarıda bırakır."
    }
  ],
  "glossary": [
    {
      "term": "Zaman imzası",
      "definition": "Bir ölçünün hangi nota değeriyle ve kaç birimle yazıldığını gösterir. 6/8 altı sekizlik süre içerir ve iki ana vuruşta sayılabilir."
    },
    {
      "term": "BPM",
      "definition": "Dakikadaki vuruş sayısı. Tempo işaretinin yanındaki nota, sayılan vuruşun süresini belirtir. Atölyede bu nota dörtlüktür."
    },
    {
      "term": "Vuruş",
      "definition": "Müzikte düzenli olarak hissedilen zaman adımı. Bileşik ölçüde bir ana vuruş birden çok alt bölüm içerebilir."
    },
    {
      "term": "Aksak 9/8",
      "definition": "Dokuz sekizlik toplamında en az bir 3'lü grup olan ve 3+3+3 düzeni olmayan gruplama."
    },
    {
      "term": "Düz 9/8",
      "definition": "3+3+3 eşit gruplarıyla okunan dokuz sekizlik; bu sayfada aksak sayılmaz."
    },
    {
      "term": "Poliritmi",
      "definition": "Aynı vuruş ızgarasında farklı periyotlarla tekrarlanan iki nabız katmanı."
    },
    {
      "term": "En küçük ortak kat (LCM)",
      "definition": "İki sayının da tam katı olan en küçük pozitif tam sayı. Örneğin 4 ve 6 için bu sayı 12’dir."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Ölçü hesabı <strong>müzik kuramı</strong> ve <strong>akustik</strong> derslerinde tempo işaretleri, bileşik ölçü ve hemiolia ile derinleşir; buradaki eşit vuruş modeli giriş seviyesidir. <strong>Sayılar kuramı</strong> ve <strong>modüler aritmetik</strong> derslerinde LCM ve EBOB, periyodik olayların kesişimini tanımlar; poliritm tuvali bu kavramın somut bir zaman çizelgesidir. <strong>Etno-müzikoloji</strong> ve Türk halk müziği araştırmalarında 9/8 gruplamaları bölge ve usle göre listelenir; sayfadaki etiket öğretim amaçlıdır, tek otorite değildir.",
      "<strong>Film ve medya</strong> bölümlerinde montaj ritmi ve müzik döngüsü birlikte okunur; kesim süreleri de bir tür ölçü gibi modellenebilir. <strong>Bilgisayar müziği</strong> ve <strong>ses programlama</strong> derslerinde BPM doğrudan örnekleme saatine çevrilir: vuruş süresi saniyeden örnek sayısına ölçeklenir; Web Audio ile tıklama zamanlaması aynı matematiği kullanır."
    ],
    "topics": [
      "Müzik kuramında tempo ve ölçü",
      "Modüler aritmetik ve periyot",
      "Türk müziğinde 9/8 yorumları",
      "Film montajı ve ritim",
      "Zamanlamada örnek saati"
    ]
  },
  "quiz": [
    {
      "question": "4/4 ölçüsünde tempo 96 iken tempo 192'ye çıkarılırsa bir ölçünün süresi ne olur?",
      "options": [
        "Aynı kalır, 2,50 s",
        "Yarıya iner, yaklaşık 1,25 s",
        "İkiye katlanır, yaklaşık 5,00 s",
        "Yalnız vuruş süresi değişir, ölçü değişmez"
      ],
      "answer": 1,
      "explanation": "t<sub>vuruş</sub> BPM ile ters orantılıdır: 96→192 iken vuruş süresi 0,625 s'den 0,3125 s'ye iner. Dört vuruş taşındığı için ölçü de yarılanır: 2,50 s → 1,25 s."
    },
    {
      "question": "3+2+2+2 gruplaması bu sayfanın tanımına göre hangi etiketi alır?",
      "options": [
        "Düz 9/8 (3+3+3)",
        "Aksak 9/8",
        "4/4'e aktarılmış ölçü",
        "Geçersiz: toplam 9 değil"
      ],
      "answer": 1,
      "explanation": "Toplam dokuz sekizliktir; bir üçlü grup vardır ve düzen 3+3+3 değildir. Atölyede doğru seçenek aksak etiketidir."
    },
    {
      "question": "Üst nabız 5, alt nabız 4 için birlikte vuruş periyodu kaç vuruştur?",
      "options": [
        "9 vuruş",
        "10 vuruş",
        "20 vuruş",
        "1 vuruş"
      ],
      "answer": 2,
      "explanation": "EBOB(5,4)=1, LCM=5·4=20. Vuruş 0 ve 20'de her iki nabız birlikte; arada yalnızca tek katmanlar vurur."
    }
  ],
  "next": [
    {
      "href": "muzik-kurami-ve-akort.html",
      "title": "Müzik Kuramı ve Akort: Harmonikler, Komalar ve Makam Perdeleri",
      "why": "Ritmin yanında perde oranları: harmonikler, komalar ve makamda sürenin frekansla nasıl ölçüldüğünü dene."
    },
    {
      "href": "fourier-ses.html",
      "title": "Fourier: Sesten Örneklere",
      "why": "Bir tık sesinin zaman ve frekans eksenindeki karşılığını gör; periyodikliğin ölçüyle aynı sayı dilini paylaştığını karşılaştır."
    },
    {
      "href": "aruz-ve-hece-olcusu.html",
      "title": "Aruz ve Hece Ölçüsü: Türk Şiirinde Vezin ve Taktî",
      "why": "Şiirde hece ve aruz vezni farklı bir ölçü mantığı kurar; vurgu ve uzun-kısa hecelerin sayımını yan yana oku."
    },
    {
      "href": "sinemada-ses-ve-film-muzigi.html",
      "title": "Sinemada Ses ve Film Müziği",
      "why": "Görüntü kesim ritmi ile müzik ölçüsünün sahne yapısında nasıl kilitlendiğini incele."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Time signature",
      "url": "https://en.wikipedia.org/wiki/Time_signature",
      "note": "Zaman imzası, pay ve paydanın anlamı ve yaygın ölçü türleri (İngilizce)."
    },
    {
      "title": "Wikipedia · Polyrhythm",
      "url": "https://en.wikipedia.org/wiki/Polyrhythm",
      "note": "Poliritm tanımı, 3:2 örneği ve kültürel bağlam özeti (İngilizce)."
    },
    {
      "title": "Britannica · Metre (music)",
      "url": "https://www.britannica.com/art/meter-music",
      "note": "Ölçü ve vurgu kavramlarının genel müzik kuramı çerçevesi (İngilizce)."
    },
    {
      "title": "Met Museum · Metronome koleksiyonu",
      "url": "https://www.metmuseum.org/art/collection/search?q=metronome",
      "note": "Tarihsel metronom örnekleri ve tempo ölçümünün çalgı kültürüyle ilişkisi (İngilizce)."
    },
    {
      "title": "W. S. B. Mathews · How to Understand Music (1881)",
      "url": "https://archive.org/details/howtounderstandm00math",
      "note": "19. yüzyıl öğretim dilinde ölçü ve tempo anlatımı; kamu malı metin (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Üç vuruş": {
      "at": 500,
      "question": "İç halkadaki altıncı adım dıştaki hangi iki vuruşun arasına düşüyor?",
      "description": "Altıncı adımda yalnız iç halka yanıyor. İnce ses dördüncü adımda duyuldu, bir sonraki sekizinci adımda."
    },
    "Dört vuruş": {
      "at": 500,
      "question": "Dış halkadaki kaçıncı vuruş sol eline denk geldi?",
      "description": "Dıştaki ilk üç işaret 0, 3 ve 6’da. Üçüncüsü iç halkanın ikinci vuruşuyla çakışıyor."
    }
  },
  "reading": {
    "question": "Ellerinin hızını değiştirmeden ortak vuruşları yok edebilir misin?",
    "intro": "Sol elinle masaya iki kez vur. Sağ elinle aynı süreye eşit aralıklı üç vuruş sığdır. Önce birlikte başla, sonra sağ elinin ilk vuruşunu biraz geciktir.",
    "lens": "Halkanın tepesini sıfır say. İbre altıya vardığında hangi elin vurduğunu izle. Sağdaki çizelgede iki noktanın üst üste geldiği sütunları bul.",
    "practice": "Bir elin ritmini kaydır",
    "takeaway": "Birlikte vurmak için iki elin aynı anda aynı adıma gelmesi gerekir. Her el için vuruş aralığını ve ilk vuruşun yerini ayrı ayrı söyle. Birini değiştirip ötekini sabit tutarak ritmin nasıl değiştiğini gösterebilirsin."
  }
};
