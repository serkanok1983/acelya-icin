window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["regresyon-ve-korelasyon"] = {
  "slug": "regresyon-ve-korelasyon",
  "title": "Regresyon ve Korelasyon: En Küçük Kareler, Artıklar ve Nedensellik",
  "field": "Matematik",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Dört gün üst üste artan satışlar beşinci gün durursa eğim ne olur? Artık karelerini karşılaştır, tek bir noktanın etkisini ölç ve korelasyondan hangi sonuçların çıkarılabileceğini tartış.",
  "hook": "Bir noktada daha çok yanılan doğru nasıl daha iyi olabilir? Bir serginin günlük satışlarını bir doğruyla özetliyorsun. Bir uçtaki ölçüme tam değecek şekilde doğruyu çeviriyorsun. Tam o sırada diğer günlerdeki tahminlerin bozuluyor. Bütün günleri birlikte hesaba katmak için neyi sayardın?",
  "predict": "Halkalı son noktanın yüksekliğini seç. Toplam alan en küçük değerine indiğinde o noktanın kendi karesi de başlangıçtakinden küçük olacak mı?",
  "transfer": {
    "prompt": "Bir sahil kasabasında dondurma satışının yüksek olduğu günlerde plaja gelenlerin sayısı da artıyor. Dondurma satışıyla ziyaretçi sayısı arasındaki doğrunun eğimi pozitif. Bir satış tezgâhı daha açmak ziyaretçileri artırır mı?",
    "answer": "Pozitif eğim iki sayının birlikte arttığını anlatır. Hava sıcaklığı hem ziyaretçi sayısını hem satışı artırıyor olabilir. Ziyaretçilerin gelmesi de satışı artırabilir. Tezgâh açmanın etkisini tartışmak için benzer günlerde tezgâh sayısının ziyaretçi talebinden bağımsız değiştiği bir karşılaştırma ararım."
  },
  "bigIdea": "Bir noktanın gözlenen yüksekliğinden doğrunun o konum için verdiği değeri çıkar. Bulduğun işaretli farka <strong>artık</strong> denir. En küçük kareler yöntemi, bütün artıkların karelerini toplar ve bu toplamı en küçük yapan doğruyu seçer.",
  "story": [
    "Bir sayfaya beş günün satışlarını nokta nokta çiziyorsun. Bir arkadaşın ilk ve son noktayı cetvelle birleştiriyor. Öteki arkadaşın cetveli biraz kaldırıyor. İkisinin de “Benim doğrum daha iyi” demesinin bir anlamı olması için önce neyi iyi saydıklarını sorman gerek.",
    "Birinci arkadaşın serginin ilk gününden kapanışa kadar satışların ne kadar değiştiğini anlatmak istiyor. İkincisi ise her gün için bir tahminde bulunup yanılgıların bütününü küçük tutmaya çalışıyor. Sorular farklı olunca aynı beş noktadan iki farklı çizgi çıkabiliyor.",
    "Son günün satışları sıfır. Deftere bakınca o gün salonun su baskını yüzünden kapandığını öğreniyorsun. Kapalı günün satışlarını çıkarmak, açık bir günde beklediğin satışı hesaplarken anlamlı olabilir. Ama bütün serginin günlük gelir planında kapalı günler de yer tutabilir. Hesap yapmadan önce hangi günleri temsil etmek istediğini açıkla."
  ],
  "core": [
    {
      "heading": "Farkı hangi yönde ölçelim?",
      "body": "Bir günde gerçekte 4 defter satıldı ve doğru o gün için 3 defter öngördü. Artık 4 − 3 = 1. Aynı doğru başka bir günde 5 öngörse ve satış 4 olsa artık −1 olur. İki artık toplandığında sıfır çıkar. İki gün de hatasız mıydı?",
      "more": "Büyük sapmanın bedeli",
      "further": "Kareleri topladığında 1² + (−1)² = 2 elde edersin. Artığın büyüklüğü iki katına çıkınca katkısı dört katına çıkar. Mutlak değerleri toplasaydın katkı iki katına çıkardı. Seçtiğin ölçüt hangi doğruyu tercih edeceğini etkiler.",
      "advancedFormula": false
    },
    {
      "heading": "Eğim neyi anlatır?",
      "body": "Yatay ekseni gün, düşey ekseni satılan defter sayısı olarak oku. Eğim 1,2 ise doğru bir sonraki gün için 1,2 defter daha fazla satış öngörür. Bu sayı ortalama bir değişimi ifade eder. Tek tek satış kayıtların hâlâ tam sayıdır.",
      "more": "Doğru neden ortadaki noktadan geçer?",
      "further": "Serbest bir sabit terimle en küçük kareler doğrusu kurduğunda artıkların toplamı sıfırdır. Bir yöne daha çok hata kalsaydı bütün doğruyu biraz yukarı ya da aşağı kaydırarak toplam kareyi azaltabilirdin. Doğru bu yüzden yatay ve düşey ortalamaların belirlediği noktadan geçer.",
      "formula": "ŷ = a + b x",
      "formulaNote": "b eğim, a ise x = 0 için öngörülen yüksekliktir. Sıfırıncı gün gözlenmediyse a değerini gerçek bir satış kaydı gibi yorumlama.",
      "advancedFormula": true
    },
    {
      "heading": "Uçtaki nokta ve kaldıraç",
      "body": "Bir nokta yatay eksende ötekilerden çok uzaktaysa çizgiyi döndürme potansiyeli yüksektir. Buna kaldıraç denir. Nokta mevcut doğrultuya uyarsa eğim fazla değişmeyebilir. Etkisini görmek için hesabı bir de onsuz yap.",
      "more": "Eğim ne zaman belirlenemez?",
      "further": "Kalan noktaların bütün x değerleri aynıysa farklı eğimler tek bir x konumunda aynı yüksekliği verebilir. Bu durumda eğimi belirleyecek yatay değişim yoktur. Sıfır eğimle eğimin hesaplanamaması arasındaki farkı Anscombe örneklerinde incele.",
      "advancedFormula": false
    },
    {
      "heading": "Aynı yönde değişmek",
      "body": "Pearson korelasyonu, iki değişkenin doğrusal ilişkisinin yönünü ve gücünü birimlerden bağımsız olarak özetler. Satışla ziyaretçi sayısı birlikte artsa bile, her ikisini birden artıran bir hafta sonu etkinliği olabilir.",
      "more": "Bir sayının sakladığı şekil",
      "further": "Solda yüksek, ortada düşük, sağda yine yüksek değerler gösteren simetrik bir eğri düşün. İki yarıdaki eğilimler birbirini dengeleyebilir. Korelasyon sıfıra yakınken bile x’i bilmek y hakkında bilgi verebilir. Önce noktaları, sonra artıkların desenini incele.",
      "advancedFormula": false
    }
  ],
  "lab": {
    "intro": "Önce hangi gözlemi değiştirdiğini yaz. Ardından hem o noktanın artığını hem de bütün doğruda ortaya çıkan değişikliği izle.",
    "experiments": [
      {
        "title": "Cetveli kaydır",
        "id": "deney-kendi-dogrunu-en-iyiye-yaklastir",
        "predict": "Eğimi değiştirmeden yalnız kesişimi değiştirirsen karelerin hepsi birlikte küçülür mü?",
        "do": "En küçük kareler deneyinde kendi doğrunun karelerini göster. Sabit terimi önce yükselt, sonra düşür. Bir noktayı gözünden ayırma.",
        "observe": "Doğru seçtiğin noktadan geçerken o kare kaybolur. Toplamın en küçük olduğu anla bu anı karşılaştır.",
        "explain": "Bir noktanın hatasını sıfırlamak diğer noktalara bir bedel yükleyebilir. En küçük toplamı bulmak için bütün kareleri izlemek gerekir."
      },
      {
        "title": "Artıkların biçimi",
        "id": "deney-huni-ve-yaniltici-95",
        "predict": "Bir eğriye doğru uydurursan artıkların işaretleri nasıl bir sıra izler?",
        "do": "Artıklar ve varsayımlar bölümünde önce sabit gürültülü doğrusal veriyi, sonra ikinci derece eğriyi seç. Sıfır çizgisinin iki yanına bak.",
        "observe": "Eğride orta bölümle uçlar çoğu zaman farklı işaret taşır. Gürültüyü azaltınca deseni görmek kolaylaşır.",
        "explain": "Artıklar sistemli bir desen taşıyorsa doğru ilişkinin bir parçasını kaçırıyor olabilir. Tek bir uyum sayısı bu deseni göstermez."
      },
      {
        "title": "Tek noktayı çıkar",
        "id": "deney-uc-ek-nokta-hangisi-dogruyu-devirir",
        "predict": "Tek bir gözlemi çıkarınca eğim hangi veri kümesinde hesaplanamaz hâle gelecek?",
        "do": "<a href=\"#tek-nokta-atolyesi\">İki nokta bulutunu aç</a>. Halkalı noktaları kapattığını düşün. Tahminini yazıp kalan on noktayı karşılaştır.",
        "observe": "Üçüncü kümede kalan noktaların yatay konumları farklı. Dördüncü kümede bütün noktalar x = 8’de toplanıyor.",
        "explain": "Yalnız bir x değerini gözlediğinde y’nin x boyunca nasıl değiştiğini ölçemezsin. Dördüncü kümede eğimi belirleyen yatay çeşitliliği tek bir nokta sağlıyordu."
      },
      {
        "title": "Birlikte değişen iki sonuç",
        "id": "deney-gizli-ortak-neden-ve-mudahale",
        "predict": "X’in Y’ye doğrudan etkisi sıfırken aralarında pozitif korelasyon görebilir misin?",
        "do": "Korelasyon ve nedensellik içinde gizli ortak neden deneyini aç. γ değerini sıfırda tut. Z’nin iki değişkene de etkisini artır.",
        "observe": "X ve Y birlikte yükselmeye başlar. Oysa modelde X’ten Y’ye giden doğrudan etkinin katsayısı hiç değişmedi.",
        "explain": "İkisini de yükselten ortak etken, gözlenen ilişkiyi açıklayabilir. X’i doğrudan değiştirdiğinde Y’nin nasıl davranacağını bu korelasyondan çıkaramazsın."
      }
    ]
  },
  "wow": [
    {
      "title": "İlk dört gün yanıltabilir",
      "body": "İlk dört satış her gün bir artıyor. Beşinci satış sıfır olduğunda beş güne birden uydurulan doğrunun eğimi tam sıfır çıkar."
    },
    {
      "title": "Bir başka birim",
      "body": "Boyları metreden santimetreye çevirince düşey eksendeki değerler ve eğim yüz katına çıkar. Yatay eksen sabitse Pearson korelasyonu değişmez."
    },
    {
      "title": "Bir nokta eksilince",
      "body": "Bir bulutta on birinci nokta eğimi biraz değiştirir. Bir başkasında o nokta kalkınca eğim hesabı için gereken yatay çeşitlilik bütünüyle kaybolabilir."
    }
  ],
  "worked": {
    "title": "Beşinci gün hiç satış yok",
    "prompt": "İlk dört gün 1, 2, 3 ve 4 defter, beşinci gün 0 defter satıldı. İlk dört günden geçen doğru ile her gün için 2 defter öngören yatay doğrudan hangisi beş günde daha küçük kareler toplamı verir?",
    "steps": [
      "İlk doğru ilk dört günde hatasız. Beşinci gün için 5 öngörüyor. Satış 0 olduğu için artık −5 ve kareler toplamı 25.",
      "Yatay doğru için artıkları sırayla yaz. 1 − 2 = −1, sonra 0, 1, 2 ve son gün −2.",
      "Kareleri topla. 1 + 0 + 1 + 4 + 4 = 10. İlk dört güne 6 birimkare hata ekledin. Son günün karesini ise 25’ten 4’e düşürdün.",
      "Beşinci günün karesinden 21 eksilirken diğerlerine 6 eklendi. Böylece toplam 15 birimkare azaldı."
    ],
    "result": "İki doğru arasında yatay olanı seçeriz. Bu hesap iki adayı karşılaştırdı. Aşağıdaki çizim bütün olası doğrular arasından en küçük kareler doğrusunu buluyor. Beşinci güne 0 verdiğinde çıkan eğime bak."
  },
  "misconceptions": [
    {
      "myth": "Artıklar toplamı sıfırsa bütün tahminler doğrudur.",
      "truth": "Pozitif ve negatif artıklar birbirini götürebilir. Her birinin büyüklüğüne de bakmalısın."
    },
    {
      "myth": "Yüksek kaldıraçlı nokta mutlaka yanlıştır.",
      "truth": "Uzak bir gözlem geçerli olabilir ve mevcut doğrultuya uyabilir. Ölçümün kaynağını inceleyip etkisini ayrı değerlendir."
    },
    {
      "myth": "Korelasyon sıfırsa iki değişken bağımsızdır.",
      "truth": "Simetrik bir eğride iki yarının doğrusal etkileri birbirini götürse bile güçlü bir ilişki bulunabilir."
    }
  ],
  "glossary": [
    {
      "term": "Artık",
      "definition": "Gözlenen değerden modelin o noktada verdiği değer çıkarılınca kalan fark."
    },
    {
      "term": "Eğim",
      "definition": "Doğru üzerinde x bir birim arttığında öngörülen y değişimi."
    },
    {
      "term": "Sabit terim",
      "definition": "Regresyon doğrusunun x sıfırken verdiği değer."
    },
    {
      "term": "Kaldıraç",
      "definition": "Bir gözlemin açıklayıcı değişkenlerin dağılımındaki konumundan gelen etki potansiyeli."
    },
    {
      "term": "Pearson korelasyonu",
      "definition": "İki değişken arasındaki doğrusal ilişkiyi −1 ile 1 arasında özetleyen birimsiz katsayı."
    },
    {
      "term": "Ortak neden",
      "definition": "İncelenen iki değişkeni de etkileyebilen üçüncü değişken."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Basit doğrusal regresyonda eğimi, x ve y’nin ortalamalarından sapmalarının çarpımlarını toplayarak bulursun. Bu toplamı x’in ortalamadan sapmalarının kareleri toplamına bölersin. Bütün x değerleri aynıysa paydanın neden sıfır olduğunu bu ifadeden görebilirsin.",
      "Birden çok açıklayıcı değişkenle çalışırken aynı en küçük kareler fikri sürer. Nedensel bir yorum içinse verilere hangi değişkenin neden dâhil edildiğini ve gözlemlerin nasıl toplandığını da açıklamak gerekir."
    ],
    "topics": [
      "Çoklu regresyon ve şapka matrisi",
      "QR ve SVD ile en küçük kareler",
      "Genelleştirilmiş doğrusal modeller",
      "Sağlam regresyon",
      "Ridge ve lasso",
      "Nedensel çıkarım"
    ]
  },
  "quiz": [
    {
      "question": "Doğru 7 defter öngörüyor, gözlem 5. Artığın işareti ve karesi nedir?",
      "options": [
        "+2 ve 4",
        "−2 ve −4",
        "−2 ve 4"
      ],
      "answer": 2,
      "explanation": "Artık 5 − 7 = −2 olur. Bu farkın karesi 4’tür."
    },
    {
      "question": "Kalan on noktanın hepsi x = 8’deyse eğim hakkında ne söyleyebilirsin?",
      "options": [
        "Bu gözlemlerle tek bir eğim belirlenemez.",
        "Eğim sıfırdır.",
        "Eğim mutlaka pozitiftir."
      ],
      "answer": 0,
      "explanation": "Her nokta aynı yatay konumda. Yatay değişim olmadan değişim başına düşen y farkını hesaplayamazsın."
    },
    {
      "question": "Hava ısındığında hem satış hem ziyaretçi sayısı artıyor. Sıcaklık bu iki değişken için ne olabilir?",
      "options": [
        "Kareler toplamı",
        "Ortak neden",
        "Bir artık"
      ],
      "answer": 1,
      "explanation": "Sıcaklık iki değişkeni de etkiliyorsa aralarında doğrudan bir etki olmadan da ilişki yaratabilir."
    }
  ],
  "next": [
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı: Örnekleme, p-Değeri, Hata Türleri ve Güç",
      "why": "Bilinmeyen bir ortalamaya ilişkin belirsizliği aralıkla ifade etmeyi incele."
    },
    {
      "href": "lineer-cebir-ve-ozdegerler.html",
      "title": "Lineer Cebir ve Özdeğerler: Eleme, Alt Uzaylar ve Spektrum",
      "why": "Artıkların doğrultusu ile en yakın noktaya izdüşüm arasındaki bağı araştır."
    },
    {
      "href": "bilimsel-yontem-olcme-ve-belirsizlik.html",
      "title": "Bilimsel Yöntem, Ölçme ve Belirsizlik: Basamak, Yayılım, Hata ve Uydurma",
      "why": "Gözlemsel ilişkiyi nedensel etkiden ayırmak için karşılaştırmaları nasıl kuracağını tartış."
    },
    {
      "href": "psikometri-ve-olcme.html",
      "title": "Psikometri: Güvenirlik, Geçerlik, Faktör Analizi, Madde Tepki Kuramı, Normlar",
      "why": "Bir ölçme aracının puanlarıyla kurulan ilişkinin hangi yorumu desteklediğine bak."
    }
  ],
  "sources": [
    {
      "title": "NIST · Linear Least Squares Regression",
      "url": "https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm",
      "note": "Kareler toplamının en aza indirilmesi, doğrusal modeller ve aykırı değerlere duyarlılık."
    },
    {
      "title": "Francis J. Anscombe · Graphs in Statistical Analysis (1973)",
      "url": "https://www.sjsu.edu/faculty/gerstman/StatPrimer/anscombe1973.pdf",
      "note": "Dört özgün veri kümesi, özet istatistikleri ve uydurulan doğru birbirine çok yakın olsa da grafiklerin farklı örüntüler gösterdiğini açıklar (İngilizce)."
    },
    {
      "title": "Wikipedia · Least squares",
      "url": "https://en.wikipedia.org/wiki/Least_squares",
      "note": "Yöntemin tarihi: Piazzi ve Ceres (1801), Gauss'un tahmini, Legendre 1805, Gauss 1809 ve öncelik tartışması (İngilizce)."
    },
    {
      "title": "Wikipedia · Theil–Sen estimator",
      "url": "https://en.wikipedia.org/wiki/Theil%E2%80%93Sen_estimator",
      "note": "Theil 1950 ve Sen 1968, çift eğimlerinin ortancası ve 29,3 %'lük kırılma noktası (İngilizce)."
    },
    {
      "title": "Wikipedia · Simpson's paradox",
      "url": "https://en.wikipedia.org/wiki/Simpson%27s_paradox",
      "note": "Pearson 1899, Yule 1903, Simpson 1951 ve adı koyan Blyth 1972; grupların birleşince tersine dönen ilişkisi (İngilizce)."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Gözlenen değer 3,6": {
      "at": 823,
      "question": "Doğru tam halkadan geçerken son kare kayboldu. Toplamı daha da küçültmek için bu noktadan uzaklaşmaya değer mi?",
      "description": "Eğim yaklaşık 0,487. Son karenin alanı iki ondalık basamakta sıfır görünüyor. Diğer noktaların kareleri hâlâ var. Son kare yeniden büyürken toplamın ne olacağını izle."
    },
    "Gözlenen değer 0,6": {
      "at": 500,
      "question": "Son kareyi büyüten dönüş öteki beş noktada toplam ne kadar alan kazandırdı?",
      "description": "Son karenin alanı 1,65’ten 2,21’e çıktı. Buna karşılık toplam 7,33’ten 6,98’e indi. Öteki beş kare birlikte yaklaşık 0,91 birimkare küçüldü."
    }
  },
  "reading": {
    "question": "Bir noktada daha çok yanılan doğru nasıl daha iyi olabilir?",
    "intro": "Bir serginin günlük satışlarını bir doğruyla özetliyorsun. Bir uçtaki ölçüme tam değecek şekilde doğruyu çeviriyorsun. Tam o sırada diğer günlerdeki tahminlerin bozuluyor. Bütün günleri birlikte hesaba katmak için neyi sayardın?",
    "lens": "Halkalı noktadan sarı doğruya kadar olan düşey uzaklık, son karenin bir kenarı. Sağdaki beyaz çizgiler ilk değerleri gösteriyor. Son kare büyürken toplam alanın ne yaptığını izle.",
    "practice": "Beşinci günü ekle, eğimi yeniden ölç",
    "takeaway": "En küçük kareler doğrusu, bütün düşey farkların kareleri toplamını en aza indirir. Tek bir noktanın etkisini anlamak için o noktayla ve o nokta olmadan hesaplanan doğruları karşılaştır. İki değişken birlikte hareket etse bile nedenini açıklamak için ayrıca kanıt gerekir."
  }
};
