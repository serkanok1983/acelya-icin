window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["yaya-gecidinde-dolambac"] = {
  "predict": "Geçidin seçtiğin konumunda iki kaldırım boyunca toplam kaç metre yürürsün? Karşıya geçişi de ekleyince yolun kaç metre olur?",
  "transfer": {
    "prompt": "İki kapı da 20 metre hizasındayken toplam 40 metre yürüdün. Geçit nerede olabilir?",
    "answer": "20 metreyi karşıya geçmeye ayırırım. Kalan 20 metrenin yarısı her kaldırıma düşer. Geçit 10 ya da 30 metre işaretinde olabilir."
  },
  "slug": "yaya-gecidinde-dolambac",
  "title": "Yaya Geçidinin Konumu ve Dolambaç",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı kısa yolu veren kaç geçit yeri bulabilirsin? Hedefi 70’te tut. Geçidi 20’den 70’e, ardından 75’e taşı.",
  "hook": "Aynı kısa yolu veren kaç geçit yeri bulabilirsin? Yolun bu tarafında 20 metre işaretinden çıkıyorsun. Hedefin karşı kaldırımda, 70 metre işaretinde. Geçidi sağa kaydırdığında bir kaldırımda kazandığın mesafeyi öbüründe nasıl harcıyorsun?",
  "bigIdea": "İki kapının hizaları arasında kaldığında bir kaldırıma eklediğin mesafe diğerinden eksilir. Aralığı aşınca her ek metreyi gidiş ve dönüşte iki kez yürürsün.",
  "story": [
    "Bir kurdele al. Bir ucunu kâğıda çizdiğin alt kapıya koy. Diğerini önce sağa, geçidin başladığı yere kadar götür. Sonra yukarı, karşı kaldırıma ulaş. Arkadaşın hâlâ solunda duruyor. Kurdeleyi onun kapısına kadar uzatmadan yolu tamamlayamazsın.",
    "Şimdi kurdeleyi düz bir çizgi hâlinde masaya yatır. İlk ve son bölümleri aynı renge boya. Ortada kalan başka renkli kısım, sokağın genişliği kadar. Geçidi iki kapının hizasına yaklaştırdıkça ortadaki parça yerinde durur, iki uç aynı miktarda kısalır.",
    "Aynı oyunu hedef kapıyı da kaydırarak dene. Arkadaşın bu kez ilk kapının 40 metre sağında olsun. Geçidi 15 metre sağa koyduğunda karşı kaldırımda sola dönmen gerekir mi? İki eş parçayı toplama kuralının hangi varsayıma dayandığını o anda fark edebilirsin."
  ],
  "core": [
    {
      "heading": "Yolu üç parçaya ayır",
      "body": "İlk kapıdan geçide kadar x metre sağa gidiyorsun. Karşıya geçmek için 20 metre yürüyor, üst kaldırımda x metre sola dönüyorsun. Dik geçitte yürüdüğün mesafe sabit. Her iki yandaki x değerleri, kapılar birbirinin tam karşısında olduğu için eşit.",
      "formula": "Toplam yol (m) = x + 20 + x = 20 + 2x"
    },
    {
      "heading": "Yol ile yer değiştirme",
      "body": "Geçit 30 metre sağdaysa iki yatay hareketin işaretleri +30 ve −30 olur. Sağda ya da solda bitirmediğin için yatay yer değiştirmen sıfır. Fakat her adımını sayan bir sayaç bu iki bölümde toplam 60 metre kaydeder."
    },
    {
      "heading": "Kapıyı da yerinden oynat",
      "body": "İkinci kapı ilkinden d metre sağda olsun. Geçidin x metre sağda olduğu düzende üst kaldırımda |d − x| metre yürürsün. Mutlak değer kalan yolun hangi yönde olursa olsun uzunluğunu verir. Geçit iki kapının hizaları arasında kaldıkça iki kaldırımın toplamı d olur.",
      "formula": "Toplam yol (m) = x + 20 + |d − x|"
    },
    {
      "heading": "Yönü ne zaman geri çevirirsin?",
      "body": "İki kapının caddedeki konumlarını aynı başlangıçtan ölç. Geçidi seçtikten sonra her kapı ile geçit arasındaki farkın mutlak değerini al. Böylece sola yürüdüğün parçalar da sağa yürüdüklerin kadar pozitif katkı verir. Karşıya geçerken 20 metre daha yürüyeceksin.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Hedef kapı da kayarsa</strong>",
        "Karşı kapı ilk kapının 40 metre sağında. Geçit ilk kapının 60 metre sağına konmuş. İlk kapıdan geçide ve oradan hedefe kaç metre yürürsün? Geçit hedef kapının hizasına alınırsa ne kadar kazanırsın?",
        "İlk kaldırımda 60 metre yürü ve 20 metrelik geçidi kullan. Şimdi hedefin 20 metre sağındasın.",
        "Üst kaldırımda 60 − 40 = 20 metre geri dön. Toplam 60 + 20 + 20 = 100 metre oldu.",
        "Geçit 40 metredeyken alt kaldırımda 40, geçitte 20 metre yürürsün. Üstte tam kapının önündesin.",
        "Geçit 20 metre yaklaştığında yol 100 metreden 60 metreye indi. Hedefin hizasını aştığın 20 metreyi iki kez yürümekten kurtuldun."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#iki-kapi-gecit\">Geçidi iki kapı arasında kaydır</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Geçidi iki kapı arasında kaydır",
        "id": "deney-iki-kapi-gecit",
        "predict": "Geçidi başka bir noktaya alıp toplam yürüyüşü sabit tutabilir misin?",
        "do": "Hedefi 70’te tut. Geçidi 20’den 70’e, ardından 75’e taşı.",
        "observe": "İlk aralıkta toplam hep 70 metredir. Aralığı geçince beş metrelik kayma yürüyüşü on metre uzatır.",
        "explain": "Karşıya yalnız çizili geçitten dik olarak geçtiğini varsayıyoruz. Hedefin konumunu değiştirirsen en kısa toplam da değişir."
      },
      {
        "title": "İki yolu üst üste getir",
        "predict": "Geçidin kayması sıfır olunca hangi renkli bölümün uzunluğu kalır?",
        "do": "Kaymayı 0 m seç. İki kapı arasındaki yolu izle, ardından iki uzunluğu karşılaştır.",
        "observe": "Yatay parçaların uzunluğu sıfır. İki güzergâhta da sokağın genişliği kadar, yani 20 metre yürürsün.",
        "explain": "Geçidin konumundan bağımsız olan sabit kısmı buldun. Sonraki hesaplarda önce bu 20 metreyi ayırabilirsin.",
        "id": "deney-kapilarin-hizasindan-gecis"
      },
      {
        "title": "Bir adımın iki karşılığı",
        "predict": "Geçidi 25 metreden 50 metreye kaydırmak toplam yola kaç metre ekler?",
        "do": "Sürgüyü 25 m’ye getirip ikinci güzergâhı kaydet. Sonra 50 m’yi seç ve ilk sonucu ikinciden çıkar.",
        "observe": "Yol 70 metreden 120 metreye çıkar. Aradaki fark 50 metre.",
        "explain": "Geçit 25 metre daha uzağa gitti. İki kaldırımın her birine 25 metre daha eklendi.",
        "id": "deney-gecide-gidip-hizaya-donmek"
      },
      {
        "title": "Geçidi hesaptan geri bul",
        "predict": "Bir yaya 220 metre yürüdüğünü söylese geçit kapıların hizasından kaç metre uzakta olmalı?",
        "do": "Önce 220 metreden sokağın 20 metrelik genişliğini çıkar. Kalanı ikiye böl, sonra bulduğun konumu sürgüde dene.",
        "observe": "100 metre ayarında kaydırılmış güzergâh 220 metre. Kapı hizasındaki geçidin yolu hâlâ 20 metre.",
        "explain": "Kalan 200 metreyi ikiye bölebilmenin nedeni iki kapının karşılıklı durması. Üst kapının hizası değişseydi bu çıkarım geçerli olmayabilirdi.",
        "id": "deney-uzak-baglantinin-mesafesi"
      }
    ]
  },
  "wow": [
    {
      "title": "Aynı son noktaya dört kat yol",
      "body": "Geçit 30 metre kayınca toplam yol 80 metre olur. Başlangıç ve bitiş arası hâlâ 20 metre. Birini ötekine böldüğünde dört katlık bir dolambaç bulursun."
    },
    {
      "title": "Metreler birbirini silebilir mi?",
      "body": "Adımlarının yönünü kaydeden bir ok yatayda başa döner. Kurdeleyi açıp ölçersen hem gidişin hem de dönüşün izini görürsün."
    },
    {
      "title": "Yolun tamamını bilmeden kısalt",
      "body": "Kapılar karşılıklıysa geçidi 5 metre yaklaştırmanın kazancını bulmak için sokağın genişliğine ihtiyacın yok. İki yatay bölüm de 5 metre kısalır."
    }
  ],
  "worked": {
    "title": "Köşeyi beş metre geçmek",
    "prompt": "Kapılar 20 ve 70 metrede. Geçit 30 yerine 75 metrede olsaydı hangi parçalar değişirdi?",
    "steps": [
      "Geçit 30’dayken alt yol 10, üst yol 40 metredir.",
      "Geçit 75’teyken alt yol 55, üst yol 5 metre olur.",
      "Sabit 20 metreyi ekle. İlk toplam 70, ikinci 80 metre eder."
    ],
    "result": "Hedef hizasını beş metre aştığın için beş ileri ve beş geri olmak üzere on metre ek yol yürüdün."
  },
  "misconceptions": [
    {
      "myth": "Geçidin ötelenmesi yalnız bir yönde ek yol yaratır.",
      "truth": "Hedef ilk kapının tam karşısındaysa karşı kaldırımda başlangıç hizasına dönmek gerekir."
    },
    {
      "myth": "Kısa yol her durumda hızlı yoldur.",
      "truth": "Sinyal beklemesi ile eğim ve hareket koşulları süreyi ayrıca değiştirebilir."
    }
  ],
  "glossary": [
    {
      "term": "Yürüme güzergâhı",
      "definition": "Yayanın sokak ağı üzerinde izleyebildiği bağlantılı yol."
    },
    {
      "term": "Geçit konumu",
      "definition": "Yolun iki yanı arasında geçişin sağlandığı nokta."
    },
    {
      "term": "Yanal sapma",
      "definition": "Kapı hizasından geçide kadar kaldırım boyunca gidilen mesafe."
    },
    {
      "term": "Dolambaç",
      "definition": "Güzergâha bağlantıların konumu yüzünden eklenen yol."
    },
    {
      "term": "Sokak genişliği",
      "definition": "Bu örnekte karşılıklı iki kaldırım arasındaki enine mesafe."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir mahalle planında karşılıklı iki kapı seç. Sonra bunlardan birini kaldırım boyunca ilerlet. Geçit hangi aralıkta yer değiştirirken yolun uzunluğu sabit kalıyor? Bu aralığın iki ucunu grafiğinde işaretle. Süre de ölçülseydi hangi ek bilgiler gerekirdi?"
    ],
    "topics": [
      "Yürüme güzergâhı",
      "Yanal sapma",
      "Sokak genişliği"
    ]
  },
  "quiz": [
    {
      "question": "Hedef hizasını on metre aşmak toplam yolu ne kadar uzatır?",
      "options": [
        "On metre",
        "Yirmi metre",
        "Beş metre"
      ],
      "answer": 1,
      "explanation": "İlk kaldırımda on metre fazladan yürür, ötekinde aynı mesafeyi geri dönersin."
    },
    {
      "question": "Birbirine bakan kapılar arasında 20 m var. Geçidi 25 m kaydırınca bütün yol kaç metre olur?",
      "options": [
        "70 m",
        "45 m",
        "50 m"
      ],
      "answer": 0,
      "explanation": "İki yatay bölüm 25 + 25 = 50 metredir. Geçit de 20 metre ekler."
    },
    {
      "question": "Geçit yer değiştirdi, kapılar aynı kaldı. Hangisi kesinlikle değişmedi?",
      "options": [
        "Yürüyüş süresi",
        "İki kaldırımdaki toplam yol",
        "Başlangıçla hedef arasındaki uzaklık"
      ],
      "answer": 2,
      "explanation": "Kapılar sabit olduğu için aralarındaki uzaklık aynı. Geçide uğrayarak aldığın yol ise değişebilir."
    }
  ],
  "next": [
    {
      "href": "kent-planlama.html",
      "title": "Bir Şehirde Kim Nereye Ulaşır?",
      "why": "Eşit uzaklıktaki iki binaya farklı uzunlukta yürümek gerektiğinde yaya erişimini nasıl ölçerdin?"
    },
    {
      "href": "geometrinin-temelleri.html",
      "title": "Geometrinin Temelleri",
      "why": "Bir nokta ile bir doğru arasındaki dik uzaklığı çiz. Yolun hangi parçasının sokak genişliğini verdiğine dikkat et."
    }
  ],
  "sources": [
    {
      "title": "Global Designing Cities Initiative · Yaya geçişleri",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-crossings/",
      "note": "Geçitlerin konumunu, sürekliliğini ve yayaların izlediği güzergâhı tartışır."
    },
    {
      "title": "Global Designing Cities Initiative · Yaya araç kutusu",
      "url": "https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/pedestrian-toolbox/",
      "note": "Kesintisiz geçiş, kaldırım, kavşak ve bekleme alanlarının birlikte değerlendirilmesini önerir."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "30 m": {
      "at": 560,
      "question": "Karşıya geçişin tam ortasında ilk 40 metreyi hangi iki parçadan yürüdün?",
      "description": "İlk kaldırımda 30 metre, geçitte 10 metre yürüdün. Sayaç 40 metre gösteriyor. Hedef önünde ve solunda."
    },
    "10 m": {
      "at": 560,
      "question": "İlk 20 metrenin ne kadarını kaldırımda, ne kadarını geçitte yürüdün?",
      "description": "İlk kaldırımda 10 metre ilerledin, geçidin 10 metresini katettin. Karşı kaldırıma 10 metre var."
    }
  },
  "reading": {
    "question": "Aynı kısa yolu veren kaç geçit yeri bulabilirsin?",
    "intro": "Yolun bu tarafında 20 metre işaretinden çıkıyorsun. Hedefin karşı kaldırımda, 70 metre işaretinde. Geçidi sağa kaydırdığında bir kaldırımda kazandığın mesafeyi öbüründe nasıl harcıyorsun?",
    "lens": "İki kapı karşı karşıyayken aralarındaki geçidi yana taşı. Yol çizgisinde aynı uzaklığı iki kez yürüdüğün parçaları bul.",
    "practice": "Fazladan yolu bul",
    "takeaway": "İki kapının hizaları arasında kaldığında bir kaldırıma eklediğin mesafe diğerinden eksilir. Aralığı aşınca her ek metreyi gidiş ve dönüşte iki kez yürürsün."
  }
};
