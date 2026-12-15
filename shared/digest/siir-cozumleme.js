window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["siir-cozumleme"] = {
  "slug": "siir-cozumleme",
  "predict": "İkinci dizede seçtiğin sözcük kaç hece sürecek? İlk dizedeki “dilimde” sözüyle nasıl bir bağ kuracak?",
  "transfer": {
    "prompt": "“Sazlıkta su sustu” dizesini “Sazlıkta su durdu” diye değiştir. İlk dizedeki hangi ses ve anlam ilişkisi zayıfladı?",
    "answer": "“Sustu” sözcüğündeki iki s sesi, “sazlıkta” ve “su” ile başlayan hışırtıyı sürdürür. Dize sessizliği anlatırken o hışırtıyı sana duyurur. “Durdu” ise dikkatini sudan gelen sesten suyun hareketine çeker."
  },
  "title": "Şiir Çözümleme",
  "field": "Dil ve Edebiyat",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "“Camı yalayan rüzgâr” dizesinde bir sözcüğü değiştir. Diline gelen tuzla camdaki hareket arasındaki bağı, ses tekrarını ve ritmi birlikte dinle.",
  "hook": "“Dilimde bir tuz kıyısı” dizesini yavaşça söyle. Sonraki dizede rüzgâr camı yalarsa bu kez kimin dili varmış gibi gelir? Ya rüzgâr camı sarsarsa?",
  "bigIdea": "Bir sözcüğün şiirdeki işini anlamak için komşu dizelere kulak ver. Aynı sözcük başka bir dizedeki imgeyi sürdürebilir, ritmi uzatabilir ve bir sesi geri getirebilir.",
  "story": [
    "Bir kıyının diline sığması zor. Ama denizden çıkınca dudaklarında kalan tuzu düşün. “Dilimde bir tuz kıyısı” dizesi, uzaktan baktığın bir yeri ağzında hissedebileceğin kadar yaklaştırıyor. Şimdi o tadı aklında tutarak ikinci dizeye geç.",
    "“Camı yalayan rüzgâr.” İlk dizede diliyle duyumsayan kişi, ikinci dizede sanki rüzgâra bir dil ödünç vermiş. Yalamak fiilini sesli söylerken dilinin hareketine dikkat et. Bu okuma için iki dizeden birer sözcük seçmen yeterli olabilir.",
    "Şimdi “Camı sarsan rüzgâr” de. Rüzgâr yine orada, cam da öyle. Bu kez camın çıkardığı sesi hayal etmiş olabilirsin. Söz de bir hece kısaldı. Duyduğun etkinin ne kadarını anlama, ne kadarını söylenişe bağladığını sınamak için üçüncü bir sözcük dene."
  ],
  "core": [
    {
      "heading": "İmge iki dizeye yayılınca",
      "body": "İlk dizede tuz tat duyusunu, kıyı geniş bir manzarayı çağırıyor. İkinci dizedeki “yalayan” sözü ilk dizeye geri baktırır. Dil artık tadın duyulduğu yer olmanın yanında bir hareketi hayal etmemize de yardım ediyor."
    },
    {
      "heading": "Ünsüzü ve ünlüyü ayrı dinle",
      "body": "“Sis saçak altına sindi” dizesindeki dört s sesini bul. Ünsüz yinelemesine aliterasyon denir. “Dar taşlar ağır ağır ısındı” dizesinde tekrarlanan a ünlülerini dinle. Bu da asonanstır. Tek bir sese sabit bir duygu yüklemeden önce onu çevreleyen sözcükleri değiştir."
    },
    {
      "heading": "Ölçü ve ritim",
      "body": "“Kıyıda taş, avucumda” dizesi sekiz hece. Virgül dört heceden sonra soluk almayı önerir. “Rüzgâr eser, ağır ağır” da aynı bölünmeye izin verir. İkinci dizedeki tekrarı uzatarak oku. Hece sayısı eşitken okuma süreleri değişebilir.",
      "formula": "Kı-yı-da taş / a-vu-cum-da",
      "formulaNote": "İki bölümde de dört hece var. Durağı sesinle nasıl belirginleştirdiğini dinle."
    },
    {
      "heading": "Ekin önündeki sesi bul",
      "body": "“Bir taş kaldı dalda / Günün izi yolda” dizelerinde sonda aynı görevle gelen -da bulunma eki rediftir. Eki ayır. Geriye dal ve yol kalır. Köklerin sonundaki ortak l sesi bu örnekte yarım uyak kurar."
    },
    {
      "heading": "Dize biter, cümle sürer",
      "body": "“Camın karanlığından gelen” sözünden sonra dur. Gelen ne? Bir sonraki dizenin ilk sözcüğü “ışık” olunca sorunun yanıtı gecikir. Cümle kuruluşunun dize sonunu aşmasına dize taşması denir. Duraksamanın süresini değiştirerek aynı taşmayı farklı duyurabilirsin."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Dize nerede bitsin?",
        "predict": "“Gelen” sözcüğünde durunca neyin gelmesini bekliyorsun?",
        "do": "<a href=\"#dize-sonu-atolyesi\">İki dizilişi oku ve yorumunu kaydet</a>. İkisinde de dize sonundaki sözcüğü bul.",
        "observe": "Işık ilk dizenin sonuna ya da sonraki dizenin başına yerleşiyor.",
        "explain": "Sözcükler aynı. “Gelen ne?” sorusunu ne kadar süre taşıdığını iki okumada karşılaştır."
      },
      {
        "title": "İmge · Duyusal iz",
        "predict": "Tuzun tadı ile camdaki hareket nerede buluşur?",
        "do": "İmge seçeneğini aç. İlk dizedeki beden parçasını ve ikinci dizede ona bir iş veren sözcüğü bul.",
        "observe": "“Dilimde” ile “yalayan” sözleri iki ayrı dizede yer alıyor.",
        "explain": "Yalama hareketi ilk dizedeki tat organını hatırlatır. “Sarsan” ile okuduğunda bu bağı hâlâ duyup duymadığını yaz."
      },
      {
        "title": "Ses yinelemesi · Aliterasyon ve asonans",
        "predict": "“Sis” yerine “duman” koyarsan kaç s sesi eksilir?",
        "do": "Ses yinelemesi seçeneğinde işaretli harfleri say. Yalnız ilk sözcüğü değiştirip dizeyi tekrarla.",
        "observe": "“Sis” iki s taşır. “Saçak” ve “sindi” sözcüklerindeki birer s yerinde kalır.",
        "explain": "Dört s ikiye indi. Duman ayrıca iki hecelidir. Okuma hızındaki değişimi yalnız ünsüzlere bağlamadan bu farkı da hesaba kat."
      },
      {
        "title": "Hece ve durak",
        "predict": "İki sekiz heceli dizeyi aynı sürede mi bitirirsin?",
        "do": "Hece ve durak seçeneğinde virgüllere kadar dört vuruş say. İkinci okumada “ağır ağır” sözünü uzat.",
        "observe": "İki dize de dörder heceli iki bölüme ayrılıyor. İkinci okuma daha uzun sürebiliyor.",
        "explain": "Hece sayısını sayarak, ritmi ise tekrarı ve duruşu dinleyerek tarif et. İkisi farklı gözlemlere dayanıyor."
      }
    ],
    "intro": "Önce “İmge” okumasında iki dizeyi seslendir. Ardından aynı sözcükleri yerinden oynatmadan yalnız dize sonunu değiştiren iki dizilişi dene."
  },
  "wow": [
    {
      "title": "Üç hecelik bir karşı deney",
      "body": "“Camı döverek” yerine “Camı döven” diye kısaltınca ritim de değişiyor. Şimdi “Camı titreten rüzgâr” de. “Titreten” ile “yalayan” üçer hece. Hareketi bu kez hece sayısını koruyarak değiştirdin."
    },
    {
      "title": "Sessizliği s ile söylemek",
      "body": "“Su sustu” derken ağzından üç kez s sesi çıkar. Sessizliği anlatmak için kullandığın söz, kendi içinde küçük bir hışırtı taşıyabilir."
    },
    {
      "title": "Tekrarın süresi",
      "body": "“Ağır ağır” ile “usul usul” dörder hece. İkisini de acele ederek ve uzatarak oku. Yavaşlığı sözcüğün anlamından mı, seslendirmenden mi aldığını tart."
    }
  ],
  "worked": {
    "title": "Hangi sözcük dizeyi kısalttı?",
    "prompt": "“Camı yalayan rüzgâr” ile “Camı sarsan rüzgâr” dizelerinin ikincisini daha sert duydun. Bu etkiyi yalnız uzunluğa bağlayabilir misin?",
    "steps": [
      "Ortak bölümleri ayır. “Ca-mı” iki, “rüz-gâr” iki hece. Her iki dizede dört hece aynı kaldı.",
      "Ya-la-yan üç, sar-san iki hece sürüyor. Toplamlar yedi ve altı.",
      "Bir de “Camı titreten rüzgâr” diye oku. Tit-re-ten üç hece. İlk dizenin uzunluğu geri geldi. Yalama çağrışımı geri geldi mi?"
    ],
    "result": "Üçüncü denemede aynı uzunlukta başka bir hareket duyabilirsin. Sertlik yorumunu yazarken fiilin anlamı, sesleri ve dize uzunluğu için ayrı birer dayanak göster."
  },
  "misconceptions": [
    {
      "myth": "Ölçü ve uyak aynı şeydir.",
      "truth": "Ölçü dize örgüsüyle, uyak ise ses benzerliğinin dize sonundaki kullanımıyla ilgilidir."
    },
    {
      "myth": "Serbest şiirde ritim bulunmaz.",
      "truth": "Tekrar, vurgu, nefes ve dize sınırı serbest şiirde de ritim kurabilir."
    }
  ],
  "glossary": [
    {
      "term": "Aliterasyon",
      "definition": "Ünsüz ses yinelemesi."
    },
    {
      "term": "Asonans",
      "definition": "Ünlü ses yinelemesi."
    },
    {
      "term": "Durak",
      "definition": "Dize okunurken ritmik bölünme."
    },
    {
      "term": "Redif",
      "definition": "Dize sonundaki aynı işlevli ek veya anlamı ve işlevi ortak sözcük yinelemesi."
    },
    {
      "term": "Uyak",
      "definition": "Dize sonundaki ses benzerliği."
    },
    {
      "term": "Dize taşması",
      "definition": "Söz diziminin dize bitimine rağmen sonraki dizeye açılması."
    }
  ],
  "bridge": {
    "body": "Hece ve aruz dersinde açık ve kapalı hecelerin şiir okumasına etkisini daha yakından dene. İmge dersindeki tuz ve fener örneğine dönerek şiirde tek kelimenin duyusal, yapısal ve sesle ilgili işlerini aynı anda gösterebilirsin.",
    "topics": [
      "Aruz",
      "Söz sanatları",
      "Ses bilgisi"
    ]
  },
  "quiz": [
    {
      "question": "‘Kı-yı-da taş, a-vu-cum-da’ kaç hece verir?",
      "options": [
        "Sekiz, 4+4",
        "Yedi, 4+3",
        "Dokuz, 5+4"
      ],
      "answer": 0,
      "explanation": "Kıyıda üç, taş bir, avucumda dört hecedir."
    },
    {
      "question": "Dal-da ve yol-da içindeki ortak bulunma eki ne olur?",
      "options": [
        "Tek başına aruz kalıbı",
        "Bu örnekte redif",
        "Dize taşması"
      ],
      "answer": 1,
      "explanation": "İki ek aynı sesi ve dilbilgisel görevi taşır. Önceki l sesi yarım uyaktır."
    },
    {
      "question": "Dize taşması hangi durumda görünür?",
      "options": [
        "Sözdizimi dize sonunu aştığında",
        "Yalnız uyak yinelendiğinde",
        "İki dize aynı uzunluktaysa"
      ],
      "answer": 0,
      "explanation": "Bir sözü tamamlayan öğe sonraki dizeye geçince dize ve cümle sınırları ayrılır."
    }
  ],
  "reasoning": [
    {
      "title": "Kilit sesinin izi",
      "example": "Özgün iki dize. “Sığ suda su sesi”<br>“Kilit kuru bir klikle kapandı”",
      "prompt": "Her dizede yinelenen bir ünsüzü sözcüklerle göster. İkinci dizede «klikle» sözcüğünü «usulca» ile değiştirince hangi duyusal etkinin zayıflayacağını gerekçelendir.",
      "model": "«Sığ», «suda», «su» ve «sesi» sözcükleri s sesini yineler. İkinci dizede «kilit», «kuru», «klikle» ve «kapandı» k sesini yineler. «Klikle» kilidin sesini adlandırır ve iki k içerir. «Usulca» bu iki vurguyu kaldırıp hareketin yapılışına dikkat çeker. İlk dizede hangi etkinin duyulduğu okuma hızına ve kişinin vurgusuna da bağlıdır."
    }
  ],
  "next": [
    {
      "href": "aruz-ve-hece-olcusu.html",
      "title": "Aruz ve Hece Ölçüsü: Türk Şiirinde Vezin ve Taktî",
      "why": "Hece sayısı ve aruz düzeni için ritim örneklerini aç."
    },
    {
      "href": "edebiyatta-imge-ve-soz-sanatlari.html",
      "title": "Edebiyatta İmge ve Söz Sanatları",
      "why": "Duyusal imge ile sembolün farklı işlerini ayır."
    }
  ],
  "sources": [
    {
      "title": "Poetry Foundation, Imagery",
      "url": "https://www.poetryfoundation.org/education/glossary/imagery",
      "note": "Duyum ve şiir dili."
    },
    {
      "title": "Poetry Foundation, Alliteration",
      "url": "https://www.poetryfoundation.org/education/glossary/alliteration",
      "note": "Ünsüz yinelemesi terimi."
    },
    {
      "title": "Poetry Foundation, Meter",
      "url": "https://www.poetryfoundation.org/education/glossary/meter",
      "note": "Ölçü ile ilgili temel terim."
    },
    {
      "title": "MEB OGM Materyal, Edebî Akımlar",
      "url": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/11/edebiyat/files/basic-html/page11.html",
      "note": "Akım kavramı ve temel okul adları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Yalayan": {
      "at": 702,
      "question": "Altın renkli kaç hece yandı? Bu hareket ilk dizedeki hangi organa ait olabilir?",
      "description": "Camın üstünden geçen çizgilerin altında ya, la ve yan heceleri aydınlanmış."
    },
    "Sarsan": {
      "at": 664,
      "question": "Sarı heceler bittiğinde cam nasıl hareket ediyor? “Dilimde” sözüyle bağ kurmak şimdi nasıl değişti?",
      "description": "Rüzgâr camın kenarına yaklaşıyor. Sar ve san heceleri aydınlanmış."
    }
  }
};
