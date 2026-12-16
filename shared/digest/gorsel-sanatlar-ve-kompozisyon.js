window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["gorsel-sanatlar-ve-kompozisyon"] = {
  "slug": "gorsel-sanatlar-ve-kompozisyon",
  "predict": "Kareyi sağa kaydırırsan artı işareti aynı miktarda mı ilerler? Kareyle daire arasında hangisine yakın kalır?",
  "transfer": {
    "prompt": "Bir tiyatro afişinde oyuncunun yüzü soldan %30, oyun adı %70 uzaklıkta. İkisine de aynı ağırlığı verdin. Sonra başlığın harflerini beyaza boyadın. Denge işaretinin ve ilk bakışının nerede olmasını beklersin? Bunu bir arkadaşınla nasıl sınarsın?",
    "answer": "Eşit ağırlıklarla ortalama %50. Harfleri beyaza boyamak, ağırlığı ben değiştirene kadar hesabı etkilemez. Koyu bir fonda beyaz başlığı daha erken görebilirim. Afişin iki sürümünü iki arkadaşıma ayrı ayrı gösterip ilk okudukları ya da gördükleri şeyi sorarım. Başlık öne çıkıyorsa ona daha büyük ağırlık vermeyi denerim."
  },
  "title": "Görsel Sanatlar ve Kompozisyon: Işık, Bakış ve Geometri",
  "field": "Sanat ve Müzik",
  "level": "Lise–Lisans",
  "minutes": 32,
  "tagline": "Deniz fenerini yak. Gözünle fark ettiğin değişimi hesaba nasıl katarsın? Işığa bir ağırlık verip tekneyi kaydırarak dengeyi yeniden kur.",
  "hook": "Akşam vakti bir koy resmine bakıyorsun. Teknenin yelkeni hâlâ aydınlık. Karşı kıyıdaki feneri yakarsan gözün ilk nereye gider?",
  "bigIdea": "Kadrajın ortasını cetvelle bulabilirsin. <strong>Görsel ağırlık</strong> içinse bir seçim yaparsın. Hangi öğenin dikkati daha çok çektiğini düşünüyor, ona ne kadar pay veriyorsun? Artı işareti bu seçimin sonucunu gösteriyor. İlk bakışının nereye gittiğini ayrıca gözlemle.",
  "story": [
    "Koyun iki resmini yan yana koy. Fenerin karanlık olduğu resimde teknenin beyaz yelkeni gökyüzünden ayrılıyor. Öteki resimde kulenin tepesinden çıkan ışık suya kadar uzanıyor. Yelkenin yeri ve büyüklüğü aynı. Şimdi iki resmi de birer saniye görüp kapattığını hayal et. Hangisinden aklında daha çok ayrıntı kaldı?",
    "Bir ressamın gözünden ikinci kez bak. Yelkenin kıvrımını göstermek için beyazın yanına soluk bir gri koy. Uzaktan bakınca ikisini tek bir leke gibi görebilirsin. Aynı griyi giderek koyulaştır. Yelkenin kenarında bir gölge, ortasında bir şişkinlik belirmeye başlar. Hacim duygusunu hangi açık ve koyu alanlar birlikte kurdu?",
    "Şimdi tekneye bir yolcu ekle. Yolcu önce fenere, sonra çerçevenin dışına baksın. İlkinde iki öğeyi bakışla birleştirdin. İkincisinde seyirciyi görünmeyen bir şeyi düşünmeye çağırdın. İki sahneye de aynı sayısal ağırlıkları verseydin bu farkı hangi cümleyle anlatırdın?"
  ],
  "core": [
    {
      "heading": "İki nokta arasında dengeyi bul",
      "body": "Bir çubuğun iki ucuna farklı sayıda eş pul astığını düşün. Çubuğu dengede tutmak için parmağını ağır uca yaklaştırırsın. Resimde de her öğeye bir ağırlık verir, konumların <strong>ağırlıklı ortalamasını</strong> bir işaretle gösterirsin.",
      "more": "Bir öğe 10 birim giderse işaret ne kadar ilerler?",
      "further": "Dairenin payı beşte iki, karenin payı beşte üç. Yalnızca kareyi 10 birim sağa kaydırırsan işaret 6 birim gider. İki ağırlığı da ikiye katlarsan paylar değişmez.",
      "advancedFormula": true,
      "formula": "x = (w₁x₁ + w₂x₂) / (w₁ + w₂)",
      "formulaNote": "w ağırlığı, x yatay konumu gösterir. Düşey konumu da aynı yolla hesaplarsın."
    },
    {
      "heading": "Ortayı ve üçler kavşağını ayır",
      "body": "Kadrajı yatay ve düşey yönde üçer eşit parçaya ayır. İç çizgilerin kesiştiği dört noktaya <strong>kavşak</strong> diyelim. Yolcuyu sağdaki kavşağa koyarsan solunda geniş bir boşluk kalır. Yolcu oraya bakarsa o boşluğu nasıl okursun?",
      "more": "Kavşağa yakınlık puanı neyi karşılaştırır?",
      "further": "Denge işaretinden çerçevenin ortasına uzaklığı ve en yakın kavşağa uzaklığı ölç. İşaret ortadaysa puan 0, kavşaktaysa 1 olur. İki uzaklık eşitse 0,5 bulursun. Konuların kendisi kavşaklarda olsa da ortak ağırlık merkezleri ortada kalabilir.",
      "advancedFormula": true,
      "formula": "Puan = dₘ / (dₘ + d₃)",
      "formulaNote": "dₘ çerçeve ortasına, d₃ en yakın kavşağa uzaklıktır."
    },
    {
      "heading": "Işığın yönü hacmi nasıl gösterir?",
      "body": "Bir portakalı pencerenin önünde çevir. Pencereye dönük yüz açık, öteki yan daha koyu görünür. Gölge tarafına beyaz bir kâğıt yaklaştırınca oraya da ışık yansır. Bu ikinci katkıyı atölyede <strong>dolgu ışığıyla</strong> deneyeceksin.",
      "more": "Lambert modeli hangi açıyı kullanır?",
      "further": "Yüzeye dik bir ok çiz. Işık bu oka yakın bir doğrultudan geliyorsa yüzey daha çok aydınlanır. Kürede ok her noktada farklı yöne bakar. Bloğun düz ön yüzünde hep aynı yöndedir. Bu modelde yansıtıcı bir parlamayı ya da gölgenin başka bir nesneye düşüşünü hesaplamıyoruz.",
      "advancedFormula": true,
      "formula": "I = Iₐ + Iₖ max(0, cos θₖ) + I<sub>f</sub> max(0, cos θ<sub>f</sub>)",
      "formulaNote": "Ortam, ana ışık ve dolgu katkılarını topla. θ yüzeyin dik doğrultusu ile ışığın geldiği yön arasındaki açıdır."
    },
    {
      "heading": "Bir çizgi nereye çağırıyor?",
      "body": "Yelkenin kenarını gözünle yukarı doğru izle. Hayalinde çizgiyi uzatınca fenere varıyor musun? Resimdeki bir kişinin bakışı da iki öğeyi böyle bağlayabilir. Atölyede okun yönünü ve yolun uzunluğunu ayrı ayrı değiştireceksin.",
      "more": "Kıvrımlı yol niçin daha yüksek puan alabiliyor?",
      "further": "Model açının katkısıyla çizginin uzunluğunu birleştiriyor. Bir çizgiye kıvrım ekleyince uçları aynı kaldığı hâlde yol uzar. Bu, puanı yükseltebilir. Peki kişinin gözü aynı yolu izliyor mu? Bunu anlamak için ayrıca gözlem gerekir.",
      "advancedFormula": true,
      "formula": "0,55 × max(0, cos Δα) + 0,45 × min(1, L / L₀)",
      "formulaNote": "Δα bakışla konu arasındaki açı, L çizgi uzunluğu, L₀ çerçeve köşegeninin yarısıdır."
    }
  ],
  "lab": {
    "intro": "Tekneyle fenerde kurduğun dengeyi bir portreye taşı. <a href=\"#kompozisyon-denge-atolyesi\">Portredeki yüz için seçimini kaydet</a>. Aşağıdaki deneylerde puanı değiştiren her ayarı ayrı ayrı incele.",
    "experiments": [
      {
        "title": "İki kavşakta duran konular",
        "predict": "İki konuyu ayrı kavşaklara taşırsan ortak ağırlık merkezi de bir kavşağa yaklaşır mı?",
        "do": "Üçler kuralında ilk ayarlara dön. İkinci konunun iki konumunu da 0,50 yap. Sonra “Kavşaklara oturt” düğmesine bas. Turuncu işaretin ve iki dairenin yerlerini ayrı ayrı izle.",
        "observe": "Başlangıçta ağırlık merkezi yatayda 448, düşeyde yaklaşık 222 pikselde. Ortaya uzaklığı 129,3, en yakın kavşağa uzaklığı 65,3 piksel. Puan 0,664. İkinci konuyu ortalayınca puan 0,408’e, iki konuyu karşılıklı kavşaklara alınca yaklaşık 0,20’ye düşüyor.",
        "explain": "İlk puanı 129,3 / (129,3 + 65,3) ile denetle. Son yerleşimde daireler karşılıklı köşelere yakın. Turuncu işaret ikisinin arasında, çerçevenin ortasına çok daha yakın kalıyor.",
        "id": "deney-agirlik-merkezi-saga-yigilinca-denge-skoru-ne-olur"
      },
      {
        "title": "Dolgu ışığını kapat",
        "predict": "Işığı sabit tutup yalnızca dolguyu kapatırsan kürenin en açık ve en koyu noktaları arasındaki fark nasıl değişir?",
        "do": "Işık ve gölgede küreyi seç. Dolgu oranını 0,35’ten sıfıra indir. Ardından bloğun ön yüzüne geç. En yüksek ve en düşük parlaklığı karşılaştır.",
        "observe": "Kürede en koyu örnek 0,108’den 0,080’e düşüyor. En parlak örnek yaklaşık 0,930 kalıyor. Karşıtlık oranı 8,58’den 11,62’ye çıkıyor. Düz yüzde oran 1.",
        "explain": "Parlaklığın en büyük değerini en küçüğüne böldük. Dolguyu kaldırınca gölge koyulaştı. Düz yüzde ışığın geliş açısı her noktada aynı olduğu için örnekler eşit çıktı.",
        "id": "deney-dolgu-orani-kontrasti-nasil-yumusatir"
      },
      {
        "title": "Bakışı hizala, sonra çizgiyi bük",
        "predict": "Ok konuya daha iyi yöneldiğinde puan neden düşebilir?",
        "do": "Bakış ve çizgilerde “Bakışı konuya hizala” düğmesine bas. Önce açıya, sonra çizginin uzunluğuna bak. Bükümü −0,40 yapıp aynı iki sayıyı yeniden oku.",
        "observe": "Açı yaklaşık 1,4°’den 0,1°’ye iniyor. Çizgi de 283 pikselden 249 piksele kısalıyor. Puan 0,869’dan 0,830’a düşüyor. Bükümü değiştirince çizgi 443 piksele uzuyor ve puan 1’e yaklaşıyor.",
        "explain": "Başlangıçta yön zaten konuya çok yakın. Hizalamanın küçük kazancını çizginin kısalması aşıyor. Bükümle çizgi yarım köşegeni, yani 400 pikseli geçince uzunluk payı en yüksek değerine ulaşıyor.",
        "id": "deney-mukemmel-hizalanma-her-zaman-en-yuksek-rehberlik-degil-mi"
      },
      {
        "title": "Ağırlık merkezini ortaya mı, kavşağa mı taşımalı?",
        "predict": "Yüzü sol üst kavşağa taşımak mı, solda ikinci bir odak oluşturmak mı puanı daha çok yükseltir?",
        "do": "Kompozisyon denge atölyesinde bir müdahale seç. Hangi uzaklığın azalacağını yaz ve kaydet. Her seçeneğin birleşik puanını oku.",
        "observe": "Kavşağa taşıma 0,817, karşı ağırlık 0,587, kırpma 0,422 puan getiriyor. Karşı ağırlıkta ortak konum yatayda %48’e geliyor.",
        "explain": "Kavşağa taşıma ilk ölçüden tam pay alır. İkinci ölçü, yani yatayda ortaya yakınlık da yaklaşık üçte iki olur. Toplam 0,45 × 1 + 0,55 × 2/3 ≈ 0,817. Kırpmada kullanılan indirim modelin bir varsayımı. Gerçek bir fotoğrafı kestiğinde konumları yeni çerçevede yeniden ölçmen gerekir.",
        "id": "deney-atolyede-hangi-mudahale-modeli-kazanir"
      }
    ]
  },
  "wow": [
    {
      "title": "Ortada hiç kimse yok",
      "body": "İki kişi çerçevenin zıt uçlarındayken ağırlık merkezi aralarındaki boş duvara düşebilir. İkisi de duvara bakıyorsa o boşluk sahnenin asıl konusu olabilir."
    },
    {
      "title": "Küre mi, disk mi?",
      "body": "Bir madeni paranın düz yüzüyle mat bir topun dış çizgileri aynı daire olabilir. Topta açık tondan koyuya geçişi tek renge boyarsan hangisinin öne çıktığını anlamak zorlaşır."
    },
    {
      "title": "Aynı puan, başka kadraj",
      "body": "Çerçevenin enini ve boyunu bütün konumlarla birlikte ikiye katla. İki uzaklık da iki katına çıkar. Puanı veren bölümde ölçekler birbirini götürür. Yalnız eni uzatırsan bunu bekleyemezsin."
    }
  ],
  "worked": {
    "title": "Tekne koyun neresinde durmalı?",
    "prompt": "Tekne soldan %20, fener %70 uzaklıkta. Tekneye 2, fenere 3 birim ağırlık ver. Fenerin ağırlığı 4 olursa denge noktasını yine ortada tutmak için tekne nereye gitmeli?",
    "steps": [
      "Önce ortayı işaretle. Çerçeve 100 birim enindeyse ortası 50’de. Tekne ortanın 30 birim solunda, fener 20 birim sağında.",
      "Teknenin soldaki etkisi 2 × 30 = 60. Fenerin sağdaki etkisi 3 × 20 = 60. İki etki dengede. Ağırlıklı ortalamayla da (2 × 20 + 3 × 70) / 5 = 50 bulursun.",
      "Fenerin ağırlığını 4 yap. Sağdaki etki 4 × 20 = 80 oldu. Tekne aynı yerde kalırsa ortalama (2 × 20 + 4 × 70) / 6 ≈ 53,3 olur.",
      "Solu dengelemek için 2 × uzaklık = 80 olmalı. Tekne ortanın 40 birim soluna gider. Sol kenardan ölçünce 50 − 40 = 10 kalır."
    ],
    "result": "Tekneyi %20’den %10’a taşı. Modelde denge noktası yeniden tam ortada. Şimdi kendi gözünle dene. Fenerin ışığı iki biçimin birbirine göre ağırlığını sence ne kadar değiştirdi?"
  },
  "misconceptions": [
    {
      "myth": "Ağırlık merkezi gözümün ilk gittiği yerdir.",
      "truth": "Model yalnız işaretlediğin öğelerin yerleriyle verdiğin ağırlıkları kullanır. Gözün parlak bir kenara giderken işaret boşlukta durabilir."
    },
    {
      "myth": "Yüksek karşıtlık her ayrıntıyı belirginleştirir.",
      "truth": "Karşıtlık oranı iki uç değeri karşılaştırıyor. Karanlıkta birbirine yakın iki ayrıntı bu oran büyüdüğünde de seçilemeyebilir."
    },
    {
      "myth": "İki kavşağa koyduğum iki nesne tam puan alır.",
      "truth": "Puan tek tek nesnelerin kavşağa uzaklığını ölçmüyor. İkisinin ortak merkezini bulup kavşağa ne kadar yakın olduğunu soruyor."
    }
  ],
  "glossary": [
    {
      "term": "Üçler kuralı",
      "definition": "Kadrajı yatayda ve düşeyde üçer eşit bölüme ayıran yerleşim önerisi."
    },
    {
      "term": "Ağırlık merkezi (centroid)",
      "definition": "Öğelerin konumlarını ağırlıklarıyla çarparak topladıktan sonra toplam ağırlığa bölerek bulduğun nokta."
    },
    {
      "term": "Kavşağa yakınlık puanı",
      "definition": "Ağırlık merkezinin çerçevenin ortasına ve en yakın kavşağa uzaklıklarından elde edilen puan."
    },
    {
      "term": "Chiaroscuro",
      "definition": "Açık ve koyu tonları karşı karşıya getirerek hacim ya da vurgu oluşturan ışık ve gölge kullanımı."
    },
    {
      "term": "Lambert yansıması",
      "definition": "Mat bir yüzeyin bir kaynaktan aldığı ışığın geliş açısının kosinüsüne göre değiştiği model."
    },
    {
      "term": "Yönlendirme puanı",
      "definition": "Bakışın yönünü ve çizginin uzunluğunu birlikte değerlendiren örnek ölçüt."
    },
    {
      "term": "Bakış hattı",
      "definition": "Bir kişinin baktığı yöne doğru uzandığını düşündüğümüz çizgi."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Bir ressamın koyu ve açık lekelerden kurduğu dengeyi istatistikteki <strong>ağırlıklı ortalama</strong> ile sınayabilirsin. Deniz fenerini ayrı bir öğe saymakla kule ve ışığı iki farklı yere yerleştirmek aynı sonucu verir mi? Fotoğrafta ilk bakışın düştüğü yerleri ölçüp iki modelin tahminleriyle karşılaştır.",
      "Bilgisayar grafiklerinde mat bir yüzeyi aydınlatmak için ışık yönüyle yüzeyin dik doğrultusunu birer birim vektörle gösterirsin. İki vektörün skaler çarpımı aralarındaki açının kosinüsüdür. Kürenin her noktasına aynı hesabı uygularsan hacim duygusunun nereden geldiğini görebilirsin."
    ],
    "topics": [
      "Ağırlıklı ortalama",
      "Uzayda mesafe ve norm",
      "Difüz aydınlatma modeli",
      "Kontrast ölçümü",
      "Vektör hizası ve skaler çarpım",
      "Kompozisyon metrikleri"
    ]
  },
  "quiz": [
    {
      "question": "Bir resimde ağaç soldan %20, pencere %80 uzaklıkta. Ağaç 2, pencere 1 birim ağırlığında. Denge noktası soldan ne kadar uzakta?",
      "options": [
        "%20",
        "%30",
        "%40",
        "%50"
      ],
      "answer": 2,
      "explanation": "Ağırlıklı ortalama (2 × 20 + 1 × 80) / 3 = 40. Nokta daha ağır olan ağaca yakın."
    },
    {
      "question": "Bir kürede dolgu ışığını kaldırınca en parlak nokta aynı kalıyor, en koyu nokta biraz daha kararıyor. Karşıtlık oranı ne olur?",
      "options": [
        "Büyür",
        "Küçülür",
        "Aynı kalır",
        "Yarıya iner"
      ],
      "answer": 0,
      "explanation": "Oran, en büyük parlaklığın en küçüğe bölümüdür. Pay sabitken pozitif payda küçülürse oran büyür."
    },
    {
      "question": "Yolun iki ucunu sabit tutarak düz bir çizgiyi büktün. Bu deneyde hangi ölçü kesinlikle değişir?",
      "options": [
        "Yüzün sağ kenara uzaklığı",
        "Okun yönü",
        "Çizginin uzunluğu",
        "Kadrajın eni"
      ],
      "answer": 2,
      "explanation": "İki farklı noktayı birleştiren düz çizgi en kısa yoldur. Kıvrım eklemek yolu uzatır. Okun iki ucu sabit kaldığı için yönü korunur."
    }
  ],
  "next": [
    {
      "href": "perspektif-ve-simetri.html",
      "title": "Perspektif ve Simetri: Kaçış Noktaları, Duvar Kâğıdı Grupları ve Girih",
      "why": "Avludaki bir karoyu iki uzaklıktan incele. Bir fotoğrafta uzunluklar değişirken hangi çizgilerin aynı noktaya yöneldiğini bul."
    },
    {
      "href": "renk-teorisi.html",
      "title": "Renk: Kod, Işık ve Karışım",
      "why": "Bir rengi ışıklarla karıştırmakla ekrandaki kodları ortalamayı karşılaştır."
    },
    {
      "href": "muzik-kurami-ve-akort.html",
      "title": "Müzik Kuramı ve Akort: Harmonikler, Komalar ve Makam Perdeleri",
      "why": "İki sesin birlikte nasıl duyulduğunu frekans oranlarıyla incele."
    },
    {
      "href": "sinema-dili-ve-kurgu.html",
      "title": "Sinema Dili ve Kurgu: Kare Hızı, Kadraj, 180° Kuralı ve Montaj",
      "why": "Karakterin baktığı yöne bir sonraki planda ne yerleştireceğine karar ver."
    }
  ],
  "sources": [
    {
      "title": "Met Museum · composition",
      "url": "https://www.metmuseum.org/art/collection/search?q=composition+painting",
      "note": "Bir resimde iki odak seçip dengeyi incelemek için koleksiyonda gezin."
    },
    {
      "title": "Smithsonian · arts spotlight",
      "url": "https://www.si.edu/spotlight/arts",
      "note": "Görsel sanatlar koleksiyonlarında farklı kompozisyonlar ara."
    },
    {
      "title": "Wikipedia · Rule of thirds",
      "url": "https://en.wikipedia.org/wiki/Rule_of_thirds",
      "note": "Fotoğraf ve resimde üçler kuralının kullanımına ilişkin örnekler."
    },
    {
      "title": "Wikipedia · Chiaroscuro",
      "url": "https://en.wikipedia.org/wiki/Chiaroscuro",
      "note": "Işık ve gölgeyle hacim oluşturma üzerine örnekler."
    },
    {
      "title": "Project Gutenberg · Ruskin, The Elements of Drawing",
      "url": "https://www.gutenberg.org/ebooks/16500",
      "note": "Açık ve koyu tonlarla çizim çalışmaları için İngilizce metin."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir ışık yanınca resmin dengesi değişir mi?",
    "intro": "Bir koy düşün. Solda beyaz bir yelken, sağda bir deniz feneri var. Hangisi gözünü daha çok çekiyor? Önce iki basit biçime farklı ağırlıklar verip denge noktasını bulalım.",
    "lens": "Daireye iki, kareye üç birim ağırlık verdik. Kare sağa kayarken artı işaretinin hangi biçime yakın kaldığını izle. Sonra kılavuzları açıp yerinden oynamayan çizgileri bul.",
    "practice": "Koydaki iki odağı dengele",
    "takeaway": "Önce gözünü çeken ayrıntıyı tarif et. Ardından modelde o ayrıntıyı hangi ağırlıkla temsil ettiğini söyle. Işığı, konumu ve bakış yönünü birer birer değiştirirsen yorumunu hangi gözleme dayandırdığını gösterebilirsin."
  },
  "moments": {
    "Yalnız çizim": {
      "at": 500,
      "question": "Kare ile daire arasındaki çizgiyi artı işareti iki eşit parçaya mı bölüyor?",
      "description": "Artı işareti aradaki çizginin kareye yakın tarafında. Karenin üç birimlik ağırlığı, dairenin iki birimlik ağırlığından fazla."
    },
    "Kılavuzları göster": {
      "at": 500,
      "question": "Kare yatayda tam ortaya geldi. Denge işareti de çerçevenin ortasında mı?",
      "description": "Daire sağ üst kavşağın yakınında. Kare ortaya gelse de dairenin etkisiyle denge noktası sağ yarıda kalıyor."
    }
  }
};
