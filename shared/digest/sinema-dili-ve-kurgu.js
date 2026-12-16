window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["sinema-dili-ve-kurgu"] = {
  "slug": "sinema-dili-ve-kurgu",
  "predict": "Sağdaki tekerin ilk karesinde tepede duran çubuğu seç. İkinci kare geldiğinde onu nerede arayacaksın? Hangi işarete güvenirsin?",
  "transfer": {
    "prompt": "Bir dansçı elini başının üstüne kaldırıyor. Geniş planın sonunda eli göz hizasında. Yakın planın başında eli yine omuz hizasında. Bu geçişte bir geri dönüş hissedersen hangi iki kareyi kontrol edersin? Başka bir kurgu amacın olsaydı bu tekrarı korur muydun?",
    "answer": "İlk planın son karesiyle yakın planın ilkini yan yana koyarım. Elin yükselişini kesintisiz göstermek istiyorsam yakın çekimde göz hizasını yeni geçtiği anı ararım. Zor bir hareketi vurgulamak içinse elin omuzdan başlayışını ikinci kez gösterebilirim. Bu kez tekrarın neye dikkat çektiğini açıklarım."
  },
  "title": "Sinema Dili ve Kurgu: Kareden Montaja",
  "field": "Sinema",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "İleri dönen teker neden geriye gidiyor gibi görünür? Bir çubuğu işaretle, iki kameranın çekimlerini birleştir ve kesmede kaybolan kareyi bul.",
  "hook": "Bir bisikletin ön tekerini yakın planda görüyorsun. Bisiklet sağa gidiyor, çubuklarsa geriye akıyor gibi. Arkadaşın filmi tersten oynattığını söylüyor. Tek bir çubuğa renkli bir bant takarak bu iddiayı nasıl sınarsın?",
  "bigIdea": "Filmde tek bir durağan görüntüye <strong>kare</strong> denir. Peş peşe gösterilen karelerde hangi noktanın nereye gittiğini gözün eşleştirir. Benzer çubuklar bu eşleştirmeyi zorlaştırır. Kurgu yaparken de seyircinin bir çekimden ötekine hangi izi taşıyacağına sen karar verirsin.",
  "story": [
    "Bir kâğıda sekiz eş aralıklı çubuğu olan bir teker çiz. Üstüne ince bir kâğıt koyup tekeri kopyala. Kopyayı göbeğinden tutup 40° sağa çevir. İlk çizimde tam yukarıyı gösteren çubuğun iki yanındaki yeni izleri bul. Biri 5° solda, diğeri 40° sağda. Hangisi aynı çubuk?",
    "Şimdi bir çubuğa renkli bant tak. Yeniden çektiğinde bant saat yönünde ilerliyor. Demek ki noktanın az gerisindeki çubuk, önceki karede bir solda duran komşuydu. Çekim sırasında tekerin hızını hiç değiştirmedin. Yalnızca hangi parçayı izlediğini belli eden bir işaret ekledin.",
    "Kurgu masasında da bir eşleştirme sorunu var. Bir kişi bakışını sağa çeviriyor. Sonraki planda bir çocuk sola bakıyor. İki kişiyi hiç aynı planda görmesen de birbirlerine baktıklarını düşünebilirsin. Kamerayı konuşma çizgisinin öbür tarafına al. İki bakış aynı yöne dönerse mekânı nasıl kurarsın?",
    "Bir iskelede yolcunun saatine baktığını düşün. İkinci planda boş bir bank gösterirsen birini beklediğini, kalkan bir vapur gösterirsen geç kaldığını düşünebilirim. Kamerayı hiç kesmeden iskelede tutarsan saat, bank ve vapur arasında kendi bağlantımı kurmak için zamanım olur. Hangi kurguda hangi ayrıntıdan vazgeçtin?"
  ],
  "core": [
    {
      "heading": "İki görüntü arasında ne var?",
      "body": "Kamera saniyede 24 kare kaydederse iki çekim anı arasında yaklaşık 42 milisaniye geçer. Teker bu arada dönmeye devam eder. Projektörde aynı kareyi iki kez göstermek ışığın titreşimini azaltabilir. Aradaki dönüşün kaydını elde etmek için yeni bir kare çekmen gerekir.",
      "more": "Pozlama süresi nasıl hesaplanır?",
      "further": "Kareler arasındaki süre 1/24 saniyedir. Kameranın ışığı kesip açan parçasına obtüratör denir. Açıklığı 180° ise her kare bu sürenin yarısında, yaklaşık 1/48 saniyede ışık alır. Hızlı bir hareket o sürede iz bırakabilir.",
      "advancedFormula": true,
      "formula": "Kare aralığı = 1 / kare hızı<br>Poz süresi = kare aralığı × açıklık açısı / 360°",
      "formulaNote": "24 kare/s hızında her kareyi iki kez aydınlatmak saniyede 48 ışık çakması verir."
    },
    {
      "heading": "En yakın çubuk aynı çubuk mu?",
      "body": "Sekiz çubuk tekeri sekiz eşit parçaya böler. Bir çubuktan komşusuna 45° var. Teker sağa dönerken soldaki komşu tepeye yaklaşır. Onu bir önceki karede tepede olan çubuk sanabilirsin. Tek bir çubuğu boya. Şimdi hangi izi izleyeceğin belli.",
      "more": "Teker hangi hızda duruyormuş gibi görünür?",
      "further": "Her kare arasında tam bir çubuk aralığı kadar, yani 45° dönerse her çubuk komşusunun yerini alır. İşaretsiz desen aynı kalır. Bu örnekleme yanılgısını saniyede 24 kare ve 3 turla deneyebilirsin.",
      "advancedFormula": true,
      "formula": "Kare başına dönüş = 360° × saniyedeki tur sayısı / kare hızı",
      "formulaNote": "En yakın izi bulmak için bu açıdan çubuk aralığının en yakın tam katını çıkar. İki iz eşit uzaklıktaysa tek başına bu yöntem bir yön seçemez."
    },
    {
      "heading": "Bir hareketi iki kamerayla sürdürmek",
      "body": "Geniş planda bisikletliyi, yakın planda yalnız tekeri görüyorsun. Tek kameradan kesintisiz gelen kare dizisine <strong>plan</strong> diyoruz. Bir plandan öbürüne doğrudan geçmek bir <strong>kesme</strong>. Geçişte bandın açısı ve dönüş yönü, iki planı tek bir hareket gibi okumana yardım eder.",
      "more": "Kadrajı koruyup kamerayı geri çekersen ne değişir?",
      "further": [
        "Oyuncu 4 m, arkasındaki ağaç 19 m uzakta olsun. Oyuncuya 50 mm mercekle f/2,8’de netle. Keskin saydığın en büyük bulanıklık dairesi 0,025 mm ise netlik aralığı yaklaşık 3,60–4,50 m olur. Ağaç için bu dairenin çapı 0,178 mm’dir. Diyaframı f/8’e kıssan bile 0,062 mm ile hâlâ sınırı aşar.",
        "Şimdi yeniden f/2,8’i seç. Oyuncudan 8 m uzağa çekilip aynı kadrajı 100 mm mercekle kur. Netlik derinliği 0,90 m’den yaklaşık 0,89 m’ye iner. Ağaç artık kameradan 23 m uzakta. Oyuncuya göre daha büyük görünür ve bulanıklık dairesi 0,295 mm’ye çıkar. Perspektifi değiştiren, kameranın yeni konumudur."
      ],
      "advancedFormula": true,
      "formula": "Görüş açısı = 2 arctan(d / 2f)<br>H = f² / (N × c) + f<br>Yaklaşık netlik derinliği = 2Nc × (s / f)²",
      "formulaNote": "Ölçüleri mm cinsinden yaz. d algılayıcının genişliği, f odak uzaklığı, N diyafram sayısı, c bulanıklık sınırı, s odaklandığın uzaklıktır. Yaklaşım, s odak uzaklığından çok büyük ve hiperfokal uzaklık H’den çok küçükken işe yarar."
    },
    {
      "heading": "Bakışlar nerede buluşuyor?",
      "body": "İki oyuncuyu birleştiren hayalî doğru <strong>eylem çizgisidir</strong>. Kameralar aynı taraftayken karşılıklı konuşan kişilerin biri sağa, diğeri sola bakar. İkinci kamerayı öteki tarafa taşırsan iki kişi aynı yöne bakıyor gibi görünebilir.",
      "more": "180° ile 30° hangi iki soruyu yanıtlar?",
      "further": "180° kuralı yönü izlemene yardım eder. Çizgiyi aşacaksan kameranın geçişini kesintisiz gösterebilirsin. 30° önerisi ise benzer ölçekteki iki çekimde aynı kişiyi neredeyse aynı açıyla gösterdiğinde karşılaşabileceğin sıçrama hissiyle ilgilidir. Bu hissi bilerek de yaratabilirsin.",
      "advancedFormula": true,
      "formula": "taraf = işaret[(B − A) × (K − A)]",
      "formulaNote": "A ve B iki oyuncunun, K kameranın tepeden görünüşteki konumlarıdır. İki kamerada işaret aynıysa ikisi de çizginin aynı tarafındadır. Sıfır, çizginin üzerini gösterir."
    },
    {
      "heading": "Kesme ne zaman geliyor?",
      "body": "İskeledeki saati 6 saniye, bankı 4 saniye, uzaklaşan vapuru 2 saniye göster. Şimdi aynı görüntülere sırayla 2, 4 ve 6 saniye ver. İkisinde de ortalama plan süresi 4 saniye. Peki hangi kurguda saati incelemeye, hangisinde vapurun gidişini izlemeye daha çok vaktin var?",
      "more": "Ortalama plan süresi nasıl okunur?",
      "further": "Toplam 12 saniyeyi üç plana böl. İki kesmenin nerede olduğunu bulmak içinse süreleri sırayla topla. İlk dizide kesmeler 6. ve 10. saniyede, ikincisinde 2. ve 6. saniyede gelir. Planlar arası geçiş sürelerini burada sıfır kabul ediyoruz.",
      "advancedFormula": true,
      "formula": "Ortalama plan süresi = T / n<br>Dakikada kesme sayısı = 60 × (n − 1) / T",
      "formulaNote": "T toplam süreyi saniye olarak, n plan sayısını gösterir. Yan yana n planı birleştirmek için n − 1 kesme gerekir."
    }
  ],
  "lab": {
    "intro": "Önce <a href=\"#kesme-seridi\">iki plan arasındaki geçişi kur</a>. Ardından tekerin hızını, kameranın konumunu ve planların süresini ayrı ayrı değiştir. Hangi seçim gözündeki hareketi değiştirdi?",
    "experiments": [
      {
        "title": "Teker neden durur, neden geri döner?",
        "predict": "Sekiz çubuklu teker 24 kare/s hızında kaydediliyor. 3 tur/s hızından 2 tur/s hızına inerken en yakın çubuğu izlersen dönüş yönü nasıl görünür?",
        "do": "Hareket ve kare hızı bölümünde <strong>Duran teker</strong> seçeneğini aç ve oynat. Tekerin gerçek hızını sırasıyla 3, 2 ve 1 tur/s yap. Her defasında gerçek dönüşle görünen dönüşü birlikte oku.",
        "observe": "Kare başına gerçek adım 45°, 30° ve 15° olur. En yakın izi eşleştirince görünen adımlar sırasıyla 0°, −15° ve +15° çıkar.",
        "explain": "45° bir tam çubuk aralığıdır. 30° ileri gidince komşu çubuk eski konumun 15° gerisine gelir. 15° ileri gidince en yakın çubuk artık başlangıçta izlediğin çubuktur."
      },
      {
        "title": "Aynı kadraj, iki kat uzun mercek",
        "predict": "Oyuncuyu aynı boyda tutarak 50 mm’den 100 mm’ye geç. Arka plandaki ağaç oyuncuya göre nasıl görünecek?",
        "do": "Kadraj, plan, mercek deneyini sıfırla. <strong>Kadrajı koru</strong> seçeneğini açıp odak uzaklığını 100 mm’ye çıkar.",
        "observe": "Kamera 4 m’den 8 m’ye çekilir. Görüş açısı 39,6°’den 20,4°’ye daralır. Ağaç büyür. Netlik derinliği 0,90 m’den 0,89 m’ye iner.",
        "explain": "Oyuncuya olan mesafe iki katına çıktı. Ağaca olan mesafeyse 19 m’den 23 m’ye çıktı. Aralarındaki oran değiştiği için ağacın kapladığı alan da değişir."
      },
      {
        "id": "deney-cizgiyi-asmak-30-nin-altinda-kesmek",
        "title": "Bir çizginin iki yanı",
        "predict": "İkinci kamerayı eylem çizgisinin öbür yanına taşıyınca konuşan iki kişinin bakış yönleri nasıl değişecek?",
        "do": "Süreklilik ve 180° deneyinde <strong>Karşılıklı çekim</strong> ile <strong>Çizgiyi aş</strong> seçeneklerini dene. Sonra 30°’den az seçeneğinde ikinci kameranın yönünü 295° yap.",
        "observe": "Çizgiyi aşınca ikinci çekimde A, B’nin sağına geçer. Son denemede iki kamera arasındaki açı 20°’den 35°’ye çıkar.",
        "explain": "İlk değişiklik kişilerin ekrandaki yönünü etkiler. İkincisinde aynı kişiyi birbirine çok benzeyen açılardan görmenin yarattığı sıçramayı araştırıyorsun."
      },
      {
        "id": "deney-ayni-ops-iki-ayri-tempo",
        "title": "Bir dakikayı on iki plana böl",
        "predict": "Toplam süreyi ve plan sayısını koruyarak kesmeleri sona doğru sıklaştırabilir misin?",
        "do": "Montaj ve ritim deneyinde kurgu masasını sıfırla. <strong>Ritim</strong> menüsündeki Hızlanan ve Metrik 4 : 3 seçeneklerini karşılaştır.",
        "observe": "İki dizide de ortalama 5 saniye. Hızlanan dizinin ilk yarısında bir plan ortalama 7,26 saniye, ikinci yarısında yalnızca 2,74 saniye sürer.",
        "explain": "On iki planın toplamı 60 saniye kaldığı sürece ortalama değişmez. Kesmelerin nerede yoğunlaştığını bulmak için zaman çizgisindeki aralıklara bak."
      }
    ]
  },
  "wow": [
    {
      "title": "Dokuz aralık, on kare",
      "body": "İlk konumu da sayarsan 40°’lik dokuz adımda tam turu kaydetmek için on kare gerekir. İlk ve son kareyi tek başına karşılaştırdığında boyalı çubuk bile aynı yere dönmüştür."
    },
    {
      "title": "Yüz aynı, beklediğin yanıt farklı",
      "body": "Aynı yüzü önce bir çorba kâsesinden, sonra boş bir sandalyeden sonra göster. İlkinde açlık, ikincisinde özlem düşünürsen bu ayrımı yüzün hangi çizgisinden çıkardığını sor. İki görüntüyü üst üste koyduğunda yüzde hiçbir şey değişmediğini görebilirsin."
    },
    {
      "title": "İki saniyeyi nereden alırdın?",
      "body": "İki plan arasında bir saniyeyi aktarmak için 24 kare/s hızında 24 görüntünün yerini yeni görüntüler alır. Saati iki saniye daha uzun göstermek istersen ve toplam süre sabitse başka planlardan toplam 48 kare çıkarman gerekir."
    }
  ],
  "worked": {
    "title": "Bir çubuk sağa, desen sola",
    "prompt": "İlk karede tam tepede bir çubuk var. Sekiz çubuklu teker saat yönünde 40° dönüyor. İkinci karede tepeye en yakın çubuk nereden geldi?",
    "steps": [
      "Tepedeki çubuğa A, solundaki komşusuna B diyelim. Aralarında 360° ÷ 8 = 45° var. Tepeyi 0° alırsan B’nin başlangıç açısı −45° olur.",
      "İki açıya da 40° ekle. A artık sağda, +40°’de. B ise −45° + 40° = −5°’de. Tepeye en yakın iz B’nin.",
      "A’yı sarı bantla işaretlediğini düşün. İlk karede tepedeki bandı ikinci karede 40° sağda bulursun. Tek başına desene baksaydın 5° sola kaydığını da söyleyebilirdin."
    ],
    "result": "En yakın çubuğu izlersen komşuya geçersin. Bandı izlersen aynı parçayı bulursun. Şimdi bu izi iki ayrı çekimi birbirine bağlamak için kullan."
  },
  "misconceptions": [
    {
      "myth": "Sinemadaki hareketi retinanın her kareyi bir an tutması, yani görüntü kalıcılığı açıklar.",
      "truth": "Bir ışık izinin kısa süre kalması, ayrı konumlardaki iki ışığı neden hareket eden tek bir nokta gibi görebildiğini tek başına açıklamaz. İlk deneyde iki ışık arasındaki süreyi değiştir. İki ayrı yanıp sönme ile hareket hissini hangi aralıkta ayırt ediyorsun?"
    },
    {
      "myth": "Her kareyi iki kez aydınlatırsam tekerin kayıp ara konumlarını geri getiririm.",
      "truth": "Işık çakmaları artar. İki çakmada da aynı kareyi gösterdiğin için kameranın kaydetmediği konumu elde etmezsin."
    },
    {
      "myth": "Tele mercek perspektifi sıkıştırır.",
      "truth": "Aynı yerden çekilen geniş açılı bir fotoğrafın ortasını kırp. Görüş alanını daralttın, nesnelerin birbirlerine göre boyları aynı kaldı. Kamerayı geri çekip kadrajı daha uzun bir mercekle koruduğunda ise perspektif değişir."
    },
    {
      "myth": "Aynı yüzün arkasına aynı planı eklersem her seyirci aynı duyguyu okur.",
      "truth": "Komşu plan bir ipucu verir. İki izleyiciden önce yüzü betimlemelerini, sonra duyguya bir ad vermelerini iste. Hangi sözcükleri ortak kullandılar, yorumları nerede ayrıldı?"
    }
  ],
  "glossary": [
    {
      "term": "Plan (çekim)",
      "definition": "İki kesme arasında kesintisiz akan kareler dizisi; ölçeği çerçevenin insan bedenini nerede kestiğiyle adlandırılır."
    },
    {
      "term": "Kare hızı",
      "definition": "Saniyede çekilen veya gösterilen kare sayısı. 24 kare/s sesli sinemada yerleşmiş bir gösterim hızıdır. Çekim ve gösterim hızları değişebilir."
    },
    {
      "term": "Obtüratör açısı",
      "definition": "Kamerada her kare süresinin ne kadarında filmin ışık aldığını gösteren açı; 180°, kare süresinin yarısı demektir."
    },
    {
      "term": "Görünür hareket (beta, phi)",
      "definition": "Ayrı konumlarda sırayla beliren durağan uyarıcıların hareket ediyor gibi algılanması; phi, nesnesiz saf hareket duygusudur."
    },
    {
      "term": "Eylem çizgisi",
      "definition": "Bir sahnedeki iki kişiden ya da hareket yönünden geçen hayalî çizgi; 180° kuralı kameraları onun tek yanında tutar."
    },
    {
      "term": "Atlama kesmesi",
      "definition": "Aynı konunun neredeyse aynı açı ve ölçekteki iki planı arasındaki kesme; kesintisiz zamanda bir sıçrama gibi görünür."
    },
    {
      "term": "Ortalama plan süresi (OPS)",
      "definition": "Bir filmin ya da dizinin toplam süresinin plan sayısına bölümü; kurgu temposunun en yaygın ölçüsü."
    },
    {
      "term": "Netlik alanı",
      "definition": "Kameradan bakınca bulanıklık dairesi kabul edilen sınırın altında kalan, net görünen uzaklık aralığı."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir çubuğun açısını kaydetmekle sekiz özdeş çubuğun oluşturduğu deseni kaydetmek arasındaki farkı <strong>örnekleme kuramı</strong> ile inceleyebilirsin. Çubuk bir tur atarken işaretsiz desen sekiz kez yinelenir. Kameranın saniyede kaç kez ölçüm yaptığı, birbirinden ayıramadığın hareketleri belirler.",
      "<strong>Film çözümlemesinde</strong> seçtiğin bir dakikanın kesme anlarını listele. Her planın süresini bul, ardından aynı planları ters sıraya koy. Ortalama ve ortanca korunur. Hangi bakışın hangi nesneyle eşleştiğini ve bekleme duygusunun nasıl değiştiğini sürelerin yanına yaz."
    ],
    "topics": [
      "Örnekleme kuramı ve örtüşme",
      "İnce mercek optiği",
      "Görünür hareket algısı",
      "Süreklilik kurgusu",
      "Sovyet montaj kuramı",
      "Bazin ve gerçekçi kuram",
      "Plan süresi istatistiği",
      "Telif süreleri"
    ]
  },
  "quiz": [
    {
      "question": "24 kare/s ile çekilen altı özdeş kollu bir tekerin deseni hangi en düşük pozitif hızda her karede aynı yere döner?",
      "options": [
        "2 tur/s",
        "4 tur/s",
        "6 tur/s",
        "24 tur/s"
      ],
      "answer": 1,
      "explanation": "Bir kol aralığı 60° olur. Her kare arasında 60° ilerlemek için 24 × 60° = 1440° yani saniyede 4 tur gerekir."
    },
    {
      "question": "Karşılıklı konuşan iki kişinin yakın planlarında ikisi de sağa bakıyor. Hangi çizim bunun olası nedenini sınamana yardım eder?",
      "options": [
        "Planların sürelerini gösteren bir şerit",
        "İki oyuncuyu ve iki kamerayı tepeden gösteren bir kroki",
        "Oyuncuların yüzlerindeki gölgeler",
        "Tekerin iki karedeki konumu"
      ],
      "answer": 1,
      "explanation": "Krokide iki oyuncuyu birleştir. Kameralar çizginin farklı yanlarındaysa bakışlar aynı yöne dönmüş olabilir. Oyuncuların gerçekten nereye baktığını da kontrol et."
    },
    {
      "question": "Bir top sabit hızla her karede 12 cm ilerliyor. İki kamera aynı yönden eşzamanlı çekim yapıyor. Kesmede top 36 cm ilerlemişse kaç ara kareyi dışarıda bıraktın?",
      "options": [
        "Hiçbirini",
        "Bir kareyi",
        "İki kareyi",
        "Üç kareyi"
      ],
      "answer": 2,
      "explanation": "36 ÷ 12 = 3 aralık var. İlk konumdan sonraki 12 ve 24 cm işaretlerini atlayıp 36 cm’deki görüntüye geçtin."
    }
  ],
  "next": [
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri: Kaçış Noktaları, Duvar Kâğıdı Grupları ve Girih",
      "why": "Kadrajın geometrisi: bir kutuyu çevirip kaçış noktalarını ölç, Alberti'nin döşemesini kur ve anamorfik bir resmi doğru açıdan gör."
    },
    {
      "href": "mercek-isinlari.html",
      "title": "İnce Mercekler: Işın Diyagramı ve Görüntü Oluşumu",
      "why": "Odak uzaklığı, görüntü uzaklığı ve büyütme: netlik alanı formülünün dayandığı ince mercek denklemini ışın diyagramıyla gör."
    },
    {
      "href": "algi-psikolojisi.html",
      "title": "Algı Psikolojisi: Yanılsamalar, Eşikler, Sinyal Saptama ve Tepki Süresi",
      "why": "İki ışık deneyinde ne gördüğünü ölçmenin yöntemi: eşiklerini, karar ölçütünü ve tepki süreni kendin ölç."
    },
    {
      "href": "sinemada-kurgu-ve-zaman.html",
      "title": "Sinemada Kurgu ve Zaman",
      "why": "Kronolojik ve paralel dizimi, geri dönüşü ve elipsi aynı planlar üzerinde karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Wikipedia · Persistence of vision",
      "url": "https://en.wikipedia.org/wiki/Persistence_of_vision",
      "note": "D'Arcy 1768, Roget 1824, Plateau ve Stampfer, Carpenter 1868, Wertheimer 1912 ve Anderson ve Anderson'ın 1993 eleştirisi; kalıcılık ile phi tartışmasının özeti (İngilizce)."
    },
    {
      "title": "Wikipedia · Kuleshov effect",
      "url": "https://en.wikipedia.org/wiki/Kuleshov_effect",
      "note": "Deneyin anlatımı ve belgesizliği, Pudovkin 1929, Prince ve Hensley 1992, Mobbs 2006, Barratt ve arkadaşları 2016 (İngilizce)."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy · Philosophy of Film (T. Wartenberg)",
      "url": "https://plato.stanford.edu/entries/film/",
      "note": "Münsterberg, Arnheim, Bazin'in gerçekçiliği ve kurguyu öne alan kuramlar, bilişselci film kuramı; 2015 gözden geçirmesi (İngilizce)."
    },
    {
      "title": "5846 sayılı Fikir ve Sanat Eserleri Kanunu (mevzuat.gov.tr)",
      "url": "https://www.mevzuat.gov.tr/MevzuatMetin/1.3.5846.pdf",
      "note": "8. madde: sinema eserinde yönetmen, özgün müzik bestecisi, senaryo ve diyalog yazarı birlikte eser sahibidir; 26. madde: süre ölümü izleyen yılın ilk günü başlar; 27. madde: 70 yıl, birden çok sahipte son sağ kalandan."
    },
    {
      "title": "Vikipedi · Ayastefanos'taki Rus Abidesinin Yıkılışı",
      "url": "https://tr.wikipedia.org/wiki/Ayastefanos'taki_Rus_Abidesinin_Yıkılışı",
      "note": "1914 filminin çekimi ve gösterimi, kayıp oluşuna ilişkin birbirini tutmayan tanıklıklar, Burçak Evren'in dört olasılığı, Odabaşı 2018 ve öteki \"ilk film\" adayları."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "Özdeş çubuklar": {
      "at": 167,
      "question": "Sağdaki tekerin tepesinde eski konuma en yakın çubuk hangi yönde ve kaç derece ötede?",
      "description": "İkinci karede üstteki kesik izin 5° solunda bir çubuk var. Aynı desenin bir sonraki çubuğu sağda."
    },
    "Bir çubuğu boya": {
      "at": 167,
      "question": "İkinci karede halkalı çubukla kesik kırmızı iz arasında ne kadar açı var ve hangi yönde?",
      "description": "Halkalı çubuk ilk karedeki tepe konumundan saat yönünde 40° ilerledi. En yakın eski iz başka bir çubuğa ait."
    }
  },
  "reading": {
    "question": "Bisiklet ilerlerken tekeri nasıl geri döner?",
    "intro": "Pedala basıyorsun. Arkadaşın seni filme çekiyor. Kayıtta tekerin çubukları sanki geriye doğru akıyor. Bir kareyi dondur. Sonraki karede aynı çubuğu nasıl tanırsın?",
    "lens": "Solda hareketi kesintisiz, sağda kameranın kaydettiği anları görüyorsun. Önce sağdaki tekerin tepesine bak. Sonra bir çubuğu boyayıp ikinci kareyi yeniden incele.",
    "practice": "İki çekimi hareketin ortasında birleştir",
    "takeaway": "İki kareyi karşılaştırırken önce aynı parçayı izlediğinden emin ol. Sonra iki kare arasında geçen süreye bak. Çekim sıklığı, seçtiğin kesme anı ve kamera açısı, hareketi nasıl okuduğunu birlikte belirler."
  }
};
