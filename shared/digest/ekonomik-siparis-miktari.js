window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ekonomik-siparis-miktari"] = {
  "slug": "ekonomik-siparis-miktari",
  "title": "Sipariş Sıklığı ile Stok Maliyetini Dengelemek",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Kırtasiyenin bir yıllık dosya stokunu izle. Her teslimatta rafı doldur, dosyaların ne hızla tükendiğini ölç ve sipariş gideriyle stok giderini dengele.",
  "hook": "Kırtasiyeye gelen kamyonun sefer sayısını yarıya indirdin. Yıl sonu gideri yine de arttı. Farkı bulmak için boşalan rafı ne zaman kontrol ederdin?",
  "predict": "Raf her dolduğunda kaç dosya geldiğini biliyorsun. Bir yılda kaç teslimat bekliyorsun ve rafta ortalama kaç dosya olacak?",
  "transfer": {
    "prompt": "Bir kitapçıda her siparişin sabit işlem gideri dört katına çıktı. Yıllık talep ve kitap başına stokta tutma gideri değişmediyse en ekonomik sipariş miktarı da dört katına çıkar mı?",
    "answer": "En ekonomik parti büyüklüğü sipariş başına giderin kareköküyle orantılıdır. Bu yüzden bir seferde alınacak kitap sayısı iki katına çıkar. Daha büyük partiler sipariş sayısını azaltırken rafta bekleyen ortalama kitap sayısını artırır."
  },
  "bigIdea": "Partiyi büyütürsen sipariş sayısı azalır. Ancak dosyalar rafta daha uzun süre kalır. Düzenli talep ve anlık teslim varsayımıyla iki giderin toplamı, yıllık sipariş ve stok giderleri eşitken en küçüktür.",
  "story": [
    "Kırtasiyede her yıl 1.200 dosya satılıyor. Yeni sipariş açmanın bedeli 12 birim. Bir dosyayı bir yıl boyunca rafta tutmak da 2 birim tutuyor. Bir defada 120 dosya alırsan on sipariş yeter. Her teslimatta 240 dosya almaya başlarsan beş siparişten kurtulursun.",
    "Şimdi rafın yanına geç. Son dosya satılır satılmaz yeni parti geliyor. Kırtasiye düzenli satış yapıyor. Teslimatın hemen ardından baktığında gördüğün yığınla iki teslimatın tam ortasındaki yığın aynı büyüklükte mi? Stok giderini hesaplarken yıl boyunca rafta kaç dosya bulunduğunun ortalamasını almalısın."
  ],
  "core": [
    {
      "heading": "Bir çevrimin içi",
      "body": "Yeni partinin geldiği andan son dosyanın satıldığı ana kadar bir çevrim geçer. Sabit hızda tüketilen 120 dosyalık partide ilk yarı boyunca 60’tan çok, ikinci yarı boyunca 60’tan az dosya var. Doğrusal modelde ortalama 60."
    },
    {
      "heading": "Birbirine ters iki gider",
      "body": "Bir kerede Q dosya gelirse yılda ortalama 1.200 / Q sipariş açılır. Her birini 12 ile çarp. Diğer tarafta ortalama Q / 2 dosya var. Her dosyanın yıllık tutma bedeli 2 olduğu için bu gider Q birim olur."
    },
    {
      "heading": "En düşük toplam",
      "body": "İki giderin çarpımı hep 14.400 eder. Çarpımları sabit iki pozitif sayının toplamı, sayılar eşitken en küçüktür. Burada 120 × 120 = 14.400. Böylece 120 dosyalık parti toplam gideri 240 birime indirir."
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Karşılaştırmayı aç</a>. Önce sipariş giderini, sonra stok giderini karşılaştır. İki gideri aynı anda okumak için 120 dosyalık seçimi sabitle ve 240 dosyalık seçime geç.",
    "experiments": [
      {
        "title": "Sipariş başına miktar · 60 birim",
        "predict": "Altmışlık partide hangi gider baskın olacak?",
        "do": "Partiyi 60 dosyaya ayarla. Teslimat sayısını bul ve bu değeri sabitle.",
        "observe": "Yirmi siparişin işlem bedeli 240 birim. Ortalama 30 dosyanın stok gideri 60 birim.",
        "explain": "Az dosya bekletmek stok giderini düşürür. Buna karşılık her yeni sipariş için aynı sabit bedeli ödüyorsun."
      },
      {
        "title": "Sipariş başına miktar · 120 birim",
        "predict": "Partiyi iki katına çıkarmak yıllık toplam gideri ne kadar değiştirir?",
        "do": "120 dosyayı seç. Sipariş ve elde tutma satırlarını 60 dosyalık örnekle karşılaştır.",
        "observe": "Sipariş gideri 120 birim azaldı. Stok gideri 60 birim arttı. Toplam 300’den 240’a indi.",
        "explain": "Siparişlerden sağlanan tasarruf, ek raf giderini 60 birim aşıyor."
      },
      {
        "title": "Sipariş başına miktar · 240 birim",
        "predict": "240 dosyalık partinin gideri neden 60 dosyalık partininkiyle aynı olabilir?",
        "do": "240’ı seç. Sabit örnekte 60’ı tutarak iki giderin yer değiştirişini izle.",
        "observe": "Beş sipariş 60 birim, ortalama 120 dosya 240 birim tutuyor. Toplam yine 300.",
        "explain": "Aynı toplam gider farklı raf alanları ve farklı sayıda sipariş işlemi gerektirebilir."
      }
    ]
  },
  "wow": [
    {
      "title": "Yılın son anı",
      "body": "Son teslimattan gelen dosyalar yılın bitiminde tükeniyor. Sağ uçta yeni bir dik çizgi çizseydik gelecek yılın ilk siparişini bu yılın hesabına katmış olurduk."
    },
    {
      "title": "On dosya ne kadar sürer?",
      "body": "Sabit satış hızında on dosyanın tükenme süresi parti büyüklüğüne bağlı değildir. Büyük parti, bir sonraki kamyon gelene kadar geçen süreyi uzatır."
    },
    {
      "title": "Kesirli sipariş",
      "body": "140 dosyalık partide 1.200 / 140 yaklaşık 8,57 eder. Bu, yıllar boyunca hesaplanan ortalama sıklıktır. Tek bir takvim yılında sipariş sayısı tam sayı olur."
    }
  ],
  "worked": {
    "title": "Dengeyi neden 120’de bulursun?",
    "prompt": "Bir parti için yıllık sipariş gideriyle stok giderinin eşit olduğunu biliyorsun. Partide kaç dosya var?",
    "steps": [
      "Sipariş gideri 1.200 × 12 / Q = 14.400 / Q.",
      "Stok gideri ortalama dosya sayısının iki katı. Bu da 2 × Q / 2 = Q eder.",
      "14.400 / Q = Q eşitliğinde iki tarafı da Q ile çarp. Q² = 14.400.",
      "Dosya sayısı pozitif olmalı. Karekökü alıp 120 bulursun."
    ],
    "result": "On siparişin toplam bedeli 120 birim. Rafta ortalama 60 dosya tutmanın yıllık bedeli de 120 birim."
  },
  "misconceptions": [
    {
      "myth": "En az sipariş sayısı en ucuz sonucu verir.",
      "truth": "Daha büyük parti ortalama stoku yükselttiği için tutma gideri de artar."
    },
    {
      "myth": "Ortalama stok her zaman partinin tamamıdır.",
      "truth": "Anlık teslim ve düzenli tüketimde stok tam partiden sıfıra indiği için ortalaması yarısıdır."
    }
  ],
  "glossary": [
    {
      "term": "Parti",
      "definition": "Tek seferde teslim alınan ürün miktarı."
    },
    {
      "term": "Çevrim stoku",
      "definition": "Bir parti teslim alındıktan sonra tüketilen düzenli stok."
    },
    {
      "term": "Sipariş gideri",
      "definition": "Her sipariş işlemi için ödenen sabit maliyet."
    },
    {
      "term": "Elde tutma gideri",
      "definition": "Ürünü depoda tutmanın birim ve zaman başına maliyeti."
    },
    {
      "term": "Ekonomik sipariş miktarı",
      "definition": "Belirtilen varsayımlarda yıllık ilgili gideri en aza indiren parti."
    }
  ],
  "bridge": {
    "body": "Tedarikçi yalnız yüzerli kutu satıyorsa sürekli optimumu en yakın iki uygulanabilir kutu sayısıyla karşılaştır. Satın alma kısıtı yüzünden en iyi erişilebilir seçenek değişebilir.",
    "topics": [
      "Parti",
      "Çevrim stoku",
      "Sipariş gideri"
    ]
  },
  "quiz": [
    {
      "question": "240 dosya alan kırtasiye bu partinin tam yarısı tüketilince rafta kaç dosya görür?",
      "options": [
        "120",
        "240",
        "60"
      ],
      "answer": 0,
      "explanation": "Düzenli tüketimde çevrimin tam ortasında parti miktarının yarısı kalır."
    },
    {
      "question": "Bir teslimatta 120 dosya almak yılda kaç birim sipariş gideri doğurur?",
      "options": [
        "10",
        "120",
        "240"
      ],
      "answer": 1,
      "explanation": "On sipariş açılır. Her siparişin bedeli 12 birim olduğundan yıllık işlem gideri 120 birime gelir."
    },
    {
      "question": "Kırtasiye 60 dosyalık partiden 240 dosyalık partiye geçtiğinde hangi değer korunur?",
      "options": [
        "Yıllık sipariş sayısı",
        "Ortalama stok",
        "İki giderin toplamı"
      ],
      "answer": 2,
      "explanation": "Giderler 240 ve 60 iken 60 ve 240 olur. İki düzende de yıllık toplam 300 birim."
    }
  ],
  "next": [
    {
      "href": "stok-devir-hizi.html",
      "title": "Stok Devir Hızı ve Stokta Kalma Süresi",
      "why": "Satış hacmi değişmezken depoda daha az ürün tutmak devir oranını hangi yönde değiştirir?"
    },
    {
      "href": "montaj-hatti-dengeleme.html",
      "title": "Sabit İş Sırasında İstasyon Dengeleme",
      "why": "Dört kısa işi iki istasyona yerleştirmek hangi çevrim sürelerinde mümkün olur?"
    }
  ],
  "sources": [
    {
      "title": "MIT · Ekonomik sipariş miktarı",
      "url": "https://ocw.mit.edu/courses/esd-273j-logistics-and-supply-chain-management-fall-2009/resources/mitesd_273jf09_lec02/",
      "note": "Sipariş başına sabit gider ile elde tutma giderinden ekonomik sipariş miktarını türetir."
    },
    {
      "title": "MIT · Çevrim stoku ve sipariş maliyeti",
      "url": "https://ocw.mit.edu/courses/15-760b-introduction-to-operations-management-spring-2004/a6608e17a8ec8957ab797240629d9d6a_lec6_invntry.pdf",
      "note": "Sipariş sıklığı değiştiğinde çevrim stokunun nasıl arttığını örnekler."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "120 birim": {
      "at": 450,
      "question": "Beşinci teslimatın tam ortasında kaç kutu dolu?",
      "description": "Her biri on dosyalık altı dolu kutu var. Nokta, kesikli ortalama çizgisini 60 dosya düzeyinde kesiyor."
    },
    "240 birim": {
      "at": 450,
      "question": "Yılın aynı anında üçüncü partinin ne kadarı kaldı?",
      "description": "Üçüncü partinin dörtte biri satıldı. Rafta 18 kutu, yani 180 dosya kaldı. Bu kez nokta ortalamanın üzerinde."
    }
  }
};
