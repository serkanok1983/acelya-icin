window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["birim-ogrenme-egrisi"] = {
  "slug": "birim-ogrenme-egrisi",
  "title": "Tekil Ürün Süresinde Öğrenme Eğrisi",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Üretim miktarı her iki katına çıktığında bir ürünün yapım süresi kısalıyor. Sekizinci ürünün süresini kaç adımda bulursun?",
  "moments": {
    "%80": {
      "at": 657,
      "question": "Dördüncü üründe 16 saat kazandın. Sekizinci ürün için neden bir kez daha aynı 16 saati çıkaramazsın?",
      "description": "İkinci ürün 80, dördüncü 64 saat sürüyor."
    },
    "%90": {
      "at": 657,
      "question": "Dördüncüden sekizinciye geçerken %10’luk azalmayı hangi süre üzerinden hesaplayacaksın?",
      "description": "İkinci ürün 90, dördüncü 81 saat sürüyor."
    }
  },
  "hook": "Atölyede ilk sandalyeyi yapmak 100 saat, ikinciyi yapmak 80 saat sürdü. Usta, “Dördüncüde de 20 saat kazanırız” diyor. Çırak ise 16 saat kazanacaklarını düşünüyor. Aynı iki ölçümden nasıl iki farklı tahmin çıktı?",
  "predict": "Ürün sırası 2’den 4’e ve 4’ten 8’e çıktığında kaçar saat kazanacaksın? Sekizinci sandalyenin yapımı kaç saat sürecek?",
  "transfer": {
    "prompt": "Bir seramikçinin üçüncü kâseyi yapması 50 dakika sürdü. Her ikiye katlamada sürenin %80’i kalıyorsa on ikinci kâseyi kaç dakikada yapar? Neden önce altıncı kâseye bakarsın?",
    "answer": "Başlangıç sırası 3. Bir kez ikiye katladığında 6’ya, ikinci kez katladığında 12’ye gelirsin. Altıncı kâse 50 × 0,8 = 40 dakika, on ikinci kâse 40 × 0,8 = 32 dakika sürer. Katlama sayısını bulmak için son sırayı başlangıç sırasına bölebilirsin. 12/3 = 4 = 2²."
  },
  "bigIdea": "Öğrenme eğrisinde üretim sırası iki katına çıktığında önceki sürenin belirli bir yüzdesi kalır. %80 eğrisinde ikinci ürünün 80 saatini 0,8 ile çarp. Dördüncü ürün 64 saat sürer. Aradaki 16 saat, 80’in beşte biridir. Bir sonraki kazancı bulmak için bu kez 64’ün beşte birini hesapla.",
  "story": [
    "Ustanın defterinde her sandalye için ayrı bir başlangıç ve bitiş zamanı var. Çırak, aynı işlemi benzer koşullarda tekrarladıkça ne kadar hızlandıklarını merak ediyor. Önce ilk iki satırı okuyor. İkinci sandalyenin süresi birincinin %80’i. Usta ise 100 saatten 80 saate geçerken kazanılan 20 saate bakıyor.",
    "Dördüncü satır iki tahmini sınamak için iyi bir fırsat. Usta 60 saat, çırak 64 saat bekliyor. Çırak kendi gerekçesini şöyle açıklıyor. “İlk iki sandalye arasında her beş saatin birini kazandık. Aynı oranı korursak bu defa 80 saatin 16’sını kazanırız.” Defterde 64 yazması bu tahmini destekler. Sekizinci sandalyede aynı oranın süreceği ise hâlâ bir varsayım."
  ],
  "core": [
    {
      "heading": "Ürün sırasını izle",
      "body": "İlk sandalyeden ikinciye geçerken sıra numarasını ikiye katladın. Aynı ilişkiyi yeniden kurmak için üçüncüyü geçip dördüncü satırı bul. Sonra sekizinci satıra geç. Üçüncü, beşinci, altıncı ve yedinci ürünler de yapıldı. Burada her adımda bir önceki sıra numarasının iki katını seçiyorsun."
    },
    {
      "heading": "Korunan süreyi kazançtan ayır",
      "body": "İkinci ürün 80 saat sürüyor. Dördüncü için bu sürenin %80’ini korursan 64 saat çalışır, 16 saat kazanırsın. Sırayı tekrar ikiye katladığında önceki 64 saati kullan. Sekizinci ürün 51,2 saat sürer. Son geçişte yalnızca 12,8 saat kazandın. Her iki geçişte de süre %20 azaldı.",
      "formula": "Yeni süre = önceki süre × oran<br>Kazanılan süre = önceki süre × (1 − oran)"
    },
    {
      "heading": "Katlama sayısı neden üste yazılır?",
      "body": "İlk üründen başlıyorsan her ikiye katlamada süreyi aynı r sayısıyla çarparsın. Üç katlamada bu çarpanı üç kez kullanırsın. Yüzdeyi önce ondalık sayıya dönüştür. Bu bağıntı doğrudan sıra numarası 1, 2, 4, 8 gibi ikinin kuvveti olan ürünleri verir.",
      "formula": "n = 2ᵏ için T(n) = T(1) × rᵏ"
    },
    {
      "heading": "Bir üründen tüm siparişe geçebilir misin?",
      "body": "Sekizinci satırın 51,2 saat olması ilk sekiz ürünün her birinin bu sürede bittiği anlamına gelmez. Toplam için sekiz süreyi ayrı ayrı toplarsın. Birikimli ortalama için toplamı sekize bölersin. Burada verdiğimiz öğrenme oranı tek bir ürünün süresini anlatıyor. Bu yüzden ortalamaya aynı kuralı doğrudan uygulayamazsın."
    }
  ],
  "lab": {
    "intro": "Her ayarda yalnızca 1, 2, 4 ve 8 numaralı ürünlerin süreleri var. Her geçişte sağdaki süreyi soldakine böl. Seçtiğin oranı hangi satırlarda geri buluyorsun?",
    "experiments": [
      {
        "title": "İki katlamada ne kalır?",
        "predict": "%70 eğrisinde dördüncü ürüne gelince başlangıç süresinin yarısından fazlası mı kalır?",
        "do": "Oranı %70 yap. İlk ve dördüncü ürünün sürelerini karşılaştırıp bu örneği sabitle.",
        "observe": "İkinci ürün 70 saat, dördüncü 49 saat sürer. Yarı sürenin bir saat altına indin.",
        "explain": "Aynı payı iki kez alınca 0,7 × 0,7 = 0,49 bulursun. Dördüncü üründe ilk sürenin %49’u kalır.",
        "id": "deney-her-iki-katina-cikista-kalan-sure-70"
      },
      {
        "title": "Yüzde sabit, saatler değişiyor",
        "predict": "%80 eğrisinde son geçişte de 20 saat kazanabilir misin?",
        "do": "%80’i seç. İkinciyi birinciden, dördüncüyü ikinciden, sekizinciyi dördüncüden çıkar.",
        "observe": "Sırasıyla 20, 16 ve 12,8 saat kazanırsın. Son süre 51,2 saat olur.",
        "explain": "Her defasında önceki sürenin beşte birini kazanıyorsun. Bu oranı uyguladığın süre giderek kısalıyor.",
        "id": "deney-her-iki-katina-cikista-kalan-sure-80"
      },
      {
        "title": "Öğrenme oranı yüzde yüz olursa",
        "predict": "Oranı %100’e getirirsen son ürünün yapımı kaç saat sürer?",
        "do": "%100’ü seç. Dört ürünün sürelerini ilk denemedeki karşılıklarıyla karşılaştır.",
        "observe": "Dört satırda da süre 100 saat. Hiçbir geçişte zaman kazanmadın.",
        "explain": "%100’ü korumak, süreyi her adımda 1 ile çarpmaktır. Bu modelde hızlanma yoktur.",
        "id": "deney-her-iki-katina-cikista-kalan-sure-100"
      }
    ]
  },
  "wow": [
    {
      "title": "Daha küçük yüzde daha hızlı üretim demek",
      "body": "%70 eğrisinde süre daha hızlı azalır. Sekizinci üründe %80 eğrisine göre 51,2 − 34,3 = 16,9 saat daha az çalışırsın."
    },
    {
      "title": "Kesirli saati dakikaya çevir",
      "body": "51,2 saatin sonundaki 0,2 saat, bir saatin beşte biridir. 60 ile çarpınca 12 dakika bulursun. Bu yüzden 51,2 saat, 51 saat 12 dakika sürer."
    },
    {
      "title": "Ölçümü tekrarla",
      "body": "Dördüncü ürün 64 saat sürdüğü hâlde sekizincisi 60 saat sürerse son oran 60/64 = %93,75 çıkar. Aynı ekibin ve aynı tasarımın korunup korunmadığını araştırabilirsin."
    }
  ],
  "worked": {
    "prompt": "Bir başka atölyede ikinci ürün 90, sekizinci ürün 72,9 saat sürdü. İki katlamada da aynı oran geçerliyse dördüncü satırdaki eksik süreyi nasıl tamamlarsın?",
    "steps": [
      "İkinci üründen dördüncüye bir, dördüncüden sekizinciye bir katlama var. Bilinmeyen orana r dersen 90 × r² = 72,9 olur.",
      "İki süreyi böl. 72,9/90 = 0,81 bulursun. Bu sayı iki katlamanın ortak etkisidir. Tek katlamanın oranı için pozitif karekökü al. r = 0,9.",
      "Dördüncü ürünün süresi 90 × 0,9 = 81 saattir. Aynı oranı bir kez daha uygula. 81 × 0,9 = 72,9 olduğundan eksik satır iki ölçüme de uyar."
    ],
    "result": "Dördüncü ürün 81 saat sürer. Aynı çarpanla birbirine bağlanan iki ölçümün ortasındaki süre, bu ölçümlerin geometrik ortalamasıdır."
  },
  "misconceptions": [
    {
      "myth": "Yüzde 80 eğrisi yüzde 80 tasarruf demektir.",
      "truth": "Her ikiye katlamada sürenin %80’i kalır. O geçişte kazanılan zaman, bir önceki sürenin %20’sidir."
    },
    {
      "myth": "Sekizinci ürün sekiz katlama sonra gelir.",
      "truth": "Birden sekize sırasıyla iki, dört ve sekiz üzerinden üç katlama yeterlidir."
    }
  ],
  "glossary": [
    {
      "term": "Üretim sırası",
      "definition": "Ürünün ilk birimden itibaren aldığı sıra numarası."
    },
    {
      "term": "İkiye katlama",
      "definition": "Birikmiş üretim sırasının iki katına çıkması."
    },
    {
      "term": "Öğrenme oranı",
      "definition": "İki kat sıra için yeni sürenin önceki süreye oranı."
    },
    {
      "term": "Birim süresi",
      "definition": "Belirli bir ürünün tek başına gerektirdiği iş süresi."
    },
    {
      "term": "Birikimli ortalama",
      "definition": "İlk üründen seçili sıraya kadar gerçekleşen sürelerin ortalaması."
    }
  ],
  "bridge": {
    "body": "Bir üretim çizelgesinde iki, dört ve sekizinci birim sürelerini ayrı al. Oranlar değişiyorsa tek katsayılı bir eğrinin hangi aralık için savunulabileceğini tartış.",
    "topics": [
      "Üretim sırası",
      "İkiye katlama",
      "Öğrenme oranı"
    ]
  },
  "quiz": [
    {
      "question": "Beşinci üründen başlayınca iki katlama sonra hangi sıraya gelirsin?",
      "options": [
        "20. ürün",
        "10. ürün",
        "15. ürün"
      ],
      "answer": 0,
      "explanation": "Sıra numarası önce 5’ten 10’a, sonra 10’dan 20’ye çıkar."
    },
    {
      "question": "%90 eğrisinde dördüncü ürün 60 saat sürerse sekizincide ne kadar zaman kazanılır?",
      "options": [
        "6 saat",
        "54 saat",
        "10 saat"
      ],
      "answer": 0,
      "explanation": "Sürenin %90’ı kalır. Geriye kalan 54 saatten kazanılan 6 saati ayırmalısın."
    },
    {
      "question": "Tekil öğrenme eğrisinde 8. satırdaki 51,2 saat neyi anlatır?",
      "options": [
        "İlk sekiz ürünün ortalamasını",
        "Yalnızca sekizinci ürünün süresini",
        "İlk sekiz ürünün toplamını"
      ],
      "answer": 1,
      "explanation": "Her satır bir ürüne aittir. Ortalama ve toplam için diğer ürünlerin süreleri de gerekir."
    }
  ],
  "next": [
    {
      "href": "montaj-hatti-dengeleme.html",
      "title": "Sabit İş Sırasında İstasyon Dengeleme",
      "why": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?"
    },
    {
      "href": "ekonomik-siparis-miktari.html",
      "title": "Sipariş Sıklığı ile Stok Maliyetini Dengelemek",
      "why": "Daha seyrek sipariş vermek sipariş giderini düşürürken toplam gideri neden artırabilir?"
    }
  ],
  "sources": [
    {
      "title": "NASA · Maliyet tahmininde öğrenme eğrileri",
      "url": "https://www.nasa.gov/wp-content/uploads/2020/11/ceh_appq.pdf",
      "note": "Tekil ürün ve birikimli ortalama süre modellerini ayırarak öğrenme oranının yorumunu açıklar."
    },
    {
      "title": "GAO · Öğrenme eğrisi modelleri",
      "url": "https://www.energy.gov/sites/default/files/2024-08/gao-20-195g.pdf#page=390",
      "note": "Üretim iki katına çıktığında maliyet veya sürenin hangi varsayımlarla kestirildiğini inceler."
    }
  ],
  "revision": "Aralık 2026"
};
