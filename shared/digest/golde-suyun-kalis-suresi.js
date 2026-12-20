window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["golde-suyun-kalis-suresi"] = {
  "slug": "golde-suyun-kalis-suresi",
  "predict": "Süre dolduğunda iki gölde ilk suyun yaklaşık ne kadarı kalır?",
  "transfer": {
    "prompt": "Tam karışan bir gölde ilk suyun dörtte birinin kalması için kaç yarılanma süresi gerekir?",
    "answer": "İlk aralık sonunda yarısı kalır. İkinci aralıkta kalanın yarısı ayrılır. Böylece iki yarılanma süresi sonunda ilk suyun dörtte biri içeridedir."
  },
  "title": "Gölde Suyun Kalış Süresi",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir göl ortalama on günde yenileniyorsa beş günde eski suyun yarısı çıkar mı? Süreyi 5 güne ayarla. Kalış süresini 5 günden 10 güne çıkar.",
  "hook": "Bir göl ortalama on günde yenileniyorsa beş günde eski suyun yarısı çıkar mı? Başlangıçtaki suyu görünmez bir renkle etiketlediğini düşün. Göle durmadan renksiz su giriyor, aynı hızla su çıkıyor. Birinci gün akan suyla beşinci gün akan suyun renk yoğunluğu neden farklı?",
  "bigIdea": "Tam karışımda her çıkış eski ve yeni sudan oluşur. İlk suyun yarısının kalması için geçen süre, sabit hacim ve debide ortalama kalış süresinin yaklaşık %69,3’üdür.",
  "story": [
    "Hacmi sabit tutulan iki göle her gün aynı miktarda su giriyor ve çıkıyor. Birinin hidrolik kalış süresi 5, diğerinin 10 gün. Başlangıç suyunu görünmez bir etiket taşıyormuş gibi izle ve verilen günün sonunda hangi payın kaldığını hesapla. Başlangıç anında bütün suyu etiketlersek iki göl arasında yüzde farkı olur mu?",
    "Bir göl çalışmasında mevsimlere göre giriş ve çıkış debilerini karşılaştır. Yüzeyden alınan bir numunenin tüm derinliği temsil edip etmediği, özellikle tabakalaşmış göllerde ayrı bir sorudur. Rüzgârın yol açtığı tabakalaşma ve girişten çıkışa kısa yollar tek bir karışım hacmi varsayımını bozabilir. Hacim bölü debi bir zaman ölçeği verir, her damlanın çıkış gününü vermez. Yirmi gün geçmesi başlangıç suyunun tümüyle yenilendiğini kanıtlar mı?"
  ],
  "core": [
    {
      "heading": "Kalış süresi",
      "body": "Göl hacminin birim zamanda çıkan su hacmine oranı. İyi karışan bir gölde çıkış suyu her an içerideki karışımı temsil eder. Başlangıç suyunun kalan oranı doğrusal değil, zamanla üstel biçimde azalır.",
      "formula": "τ = V / Q. t gün sonra başlangıç suyunun kalan yüzdesi = 100 exp(−t/τ)."
    },
    {
      "heading": "Bir ve iki zaman ölçeği",
      "body": "Aynı on gün bir göl için iki, öbürü için bir karakteristik süredir. 10. günde hızlı yenilenen gölde 100 exp(−2) ≈ %13,53, daha yavaşında 100 exp(−1) ≈ %36,79 kalır."
    },
    {
      "heading": "Modelin geçerli olduğu koşullar",
      "body": "Rüzgârın yol açtığı tabakalaşma ve girişten çıkışa kısa yollar tek bir karışım hacmi varsayımını bozabilir. Hacim bölü debi bir zaman ölçeği verir, her damlanın çıkış gününü vermez. Eş zaman aralıklarında o anda kalan miktarın aynı kesrinin eksilmesi."
    },
    {
      "heading": "Yarı düzey nerede?",
      "body": "Kalış süresi τ, geçen süre t ise ilk sudan kalan pay e üzeri −t/τ olur. Payı 1/2’ye eşitleyince t = τ × ln 2 çıkar. Doğal logaritmada ln 2 yaklaşık 0,693’tür. Bu nedenle yarılanma noktası bir kalış süresinin tam ortasına düşmez.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>İki gölde on gün</strong>",
        "Ortalama kalış süreleri 5 ve 10 gün olan iki tam karışımlı gölde onuncu gün ilk sudan ne kadar kalır?",
        "İlk gölde iki ortalama kalış süresi geçer. Kalan pay e⁻² ≈ %13,53 olur.",
        "İkincide bir ortalama kalış süresi geçer ve e⁻¹ ≈ %36,79 kalır."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#golun-yarisi\">İlk suyun yarısını ara</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "İlk suyun yarısını ara",
        "id": "deney-golun-yarisi",
        "predict": "İlk suyun yarısının ayrılması için ortalama kalış süresinin yarısı yeterli mi?",
        "do": "Süreyi 5 güne ayarla. Kalış süresini 5 günden 10 güne çıkar.",
        "observe": "Yeşil nokta yarı çizgisinin altından üstüne geçer. Aynı beş gün artık daha kısa bir yenilenme aralığıdır.",
        "explain": "Sarı kesikli çizgi yarı düzeydir. Eğri tam karışım varsayımına dayanır. Katmanlı bir gölün derin ve sığ bölümleri farklı hızlarda yenilenebilir."
      },
      {
        "title": "Başlangıçtaki pay",
        "predict": "Başlangıç anında bütün suyu etiketlersek iki göl arasında yüzde farkı olur mu?",
        "do": "“Başlangıçtan geçen gün” sürgüsünde 0 gün değerini seç. Kalış süresi 5 gün ile Kalış süresi 10 gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Başlangıçtan geçen gün 0 gün değerinde Kalış süresi 5 gün için 100 %, Kalış süresi 10 gün için 100 % okunur.",
        "explain": "Başlangıç suyunu yüzdeyle göstermek, farklı büyüklükteki iki gölü aynı sıfır anında karşılaştırır.",
        "id": "deney-baslangictaki-pay"
      },
      {
        "title": "Bir ve iki zaman ölçeği",
        "predict": "On gün sonra hangi gölde başlangıç suyunun üçte birinden çoğu bulunur?",
        "do": "“Başlangıçtan geçen gün” sürgüsünde 10 gün değerini seç. Kalış süresi 5 gün ile Kalış süresi 10 gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Başlangıçtan geçen gün 10 gün değerinde Kalış süresi 5 gün için 13,534 %, Kalış süresi 10 gün için 36,788 % okunur.",
        "explain": "Aynı on gün bir göl için iki, öbürü için bir karakteristik süredir.",
        "id": "deney-bir-ve-iki-zaman-olcegi"
      },
      {
        "title": "Uzun kuyruk",
        "predict": "Yirmi gün geçmesi başlangıç suyunun tümüyle yenilendiğini kanıtlar mı?",
        "do": "“Başlangıçtan geçen gün” sürgüsünde 20 gün değerini seç. Kalış süresi 5 gün ile Kalış süresi 10 gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Başlangıçtan geçen gün 20 gün değerinde Kalış süresi 5 gün için 1,832 %, Kalış süresi 10 gün için 13,534 % okunur.",
        "explain": "Daha küçük bir yüzdeyle de olsa etiketli su kalır. Süreyi iki katına çıkarmak kalanı yarıya indirmek anlamına gelmez.",
        "id": "deney-uzun-kuyruk"
      }
    ]
  },
  "wow": [
    {
      "title": "Başlangıçtaki pay",
      "body": "Başlangıç suyunu yüzdeyle göstermek, farklı büyüklükteki iki gölü aynı sıfır anında karşılaştırır. Kalış süresi 5 gün için 100 %, Kalış süresi 10 gün için 100 % okunur."
    },
    {
      "title": "Bir ve iki zaman ölçeği",
      "body": "Aynı on gün bir göl için iki, öbürü için bir karakteristik süredir. Kalış süresi 5 gün için 13,534 %, Kalış süresi 10 gün için 36,788 % okunur."
    },
    {
      "title": "Uzun kuyruk",
      "body": "Daha küçük bir yüzdeyle de olsa etiketli su kalır. Süreyi iki katına çıkarmak kalanı yarıya indirmek anlamına gelmez. Kalış süresi 5 gün için 1,832 %, Kalış süresi 10 gün için 13,534 % okunur."
    }
  ],
  "worked": {
    "title": "Beşinci günün hesabı",
    "prompt": "Kalış süresi on gün olan gölde ilk suyun yarısı ne zaman kalır?",
    "steps": [
      "Beş gün için t/τ = 0,5 olur.",
      "Kalan pay e üzeri −0,5, yani yaklaşık %60,65’tir.",
      "Yarı düzey için 10’u ln 2 ile çarp."
    ],
    "result": "İlk suyun yarısı yaklaşık 6,93 günde kalır. Beşinci günde henüz yarı düzeye inmedik."
  },
  "misconceptions": [
    {
      "myth": "Bir kalış süresinde göl tamamen boşalır.",
      "truth": "Tam karışım altında bir kalış süresinde başlangıç suyunun yaklaşık %37’si hâlâ içeridedir."
    },
    {
      "myth": "Bütün su parçacıkları aynı yolu izler.",
      "truth": "Ortalama süreye rağmen giren suyun bir bölümü hızla çıkabilir, bir bölümü daha uzun süre kalabilir."
    }
  ],
  "glossary": [
    {
      "term": "Kalış süresi",
      "definition": "Göl hacminin birim zamanda çıkan su hacmine oranı."
    },
    {
      "term": "Tam karışım",
      "definition": "Çıkıştaki bileşimin her anda tüm gölün bileşimine eşit sayılması."
    },
    {
      "term": "İzleyici",
      "definition": "Akışla taşınan ve eski suyun payını izlemeye yarayan ayırt edici özellik."
    },
    {
      "term": "Giriş debisi",
      "definition": "Birim zamanda göle giren su hacmi."
    },
    {
      "term": "Üstel azalma",
      "definition": "Eş zaman aralıklarında o anda kalan miktarın aynı kesrinin eksilmesi."
    }
  ],
  "bridge": {
    "heading": "Bir sonraki araştırma sorusu",
    "body": [
      "Bir göl çalışmasında mevsimlere göre giriş ve çıkış debilerini karşılaştır. Yüzeyden alınan bir numunenin tüm derinliği temsil edip etmediği, özellikle tabakalaşmış göllerde ayrı bir sorudur. Rüzgârın yol açtığı tabakalaşma ve girişten çıkışa kısa yollar tek bir karışım hacmi varsayımını bozabilir. Hacim bölü debi bir zaman ölçeği verir, her damlanın çıkış gününü vermez."
    ],
    "topics": [
      "Kalış süresi",
      "İzleyici",
      "Üstel azalma"
    ]
  },
  "quiz": [
    {
      "question": "Ortalama kalış süresi iki katına çıkarsa yarılanma süresi ne olur?",
      "options": [
        "İki katına çıkar",
        "Dört katına çıkar",
        "Yarıya iner"
      ],
      "answer": 0,
      "explanation": "Yarılanma süresi aynı sabit ln 2 ile kalış süresinin çarpımıdır."
    },
    {
      "question": "Ortalama kalış süresi on gün olan gölde başlangıç anında suyun yüzde kaçı ilk sudur?",
      "options": [
        "100 %",
        "150 %",
        "250 %"
      ],
      "answer": 0,
      "explanation": "Henüz su yenilenmedi. Zamanı sıfır alınca e⁰ = 1 olur."
    },
    {
      "question": "Ortalama kalış süresi beş gün olan tam karışımlı gölde 20 gün sonra ilk suyun yüzde kaçı kalır?",
      "options": [
        "1,832 %",
        "2,832 %",
        "4,579 %"
      ],
      "answer": 0,
      "explanation": "Dört ortalama kalış süresi geçer. e⁻⁴ ≈ 0,01832 olduğundan ilk suyun yaklaşık %1,832’si kalır."
    }
  ],
  "next": [
    {
      "href": "akiskanlar-mekanigi.html",
      "title": "Akışkanlar Mekaniği",
      "why": "Akışkanlar Mekaniği dersindeki örneği bu çalışmada kullandığın kalış süresi kavramıyla ilişkilendir."
    },
    {
      "href": "radyoaktif-bozunma.html",
      "title": "Radyoaktif Bozunma",
      "why": "Radyoaktif Bozunma dersindeki örneği bu çalışmada kullandığın kalış süresi kavramıyla ilişkilendir."
    }
  ],
  "sources": [
    {
      "title": "USGS · Göllerde kalış süresi ve su bütçesi",
      "url": "https://pubs.usgs.gov/sir/2008/5168/section4.html",
      "note": "Bir gölün hidrolik kalış süresini giriş ve çıkışlarla ilişkilendirir."
    },
    {
      "title": "USGS · Akarsu debisi ve su döngüsü",
      "url": "https://www.usgs.gov/water-science-school/science/streamflow-and-water-cycle",
      "note": "Akarsu akışının yağış, zaman ve havza yüzeyiyle ilişkisini açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Bir göl ortalama on günde yenileniyorsa beş günde eski suyun yarısı çıkar mı?",
    "intro": "Başlangıçtaki suyu görünmez bir renkle etiketlediğini düşün. Göle durmadan renksiz su giriyor, aynı hızla su çıkıyor. Birinci gün akan suyla beşinci gün akan suyun renk yoğunluğu neden farklı?",
    "lens": "İki gölün altındaki sarı işareti bul. İlk suyun kaldığı pay bu çizgiye hangi gölde daha önce ulaşıyor?",
    "practice": "Yarılanma anını bul",
    "takeaway": "Tam karışımda her çıkış eski ve yeni sudan oluşur. İlk suyun yarısının kalması için geçen süre, sabit hacim ve debide ortalama kalış süresinin yaklaşık %69,3’üdür."
  },
  "moments": {
    "10 gün": {
      "at": 500,
      "question": "Beşinci günde hangi gölün ilk su payı sarı işarete geldi?",
      "description": "Soldaki gölde beş gün bir kalış süresidir. Burada yaklaşık %36,8, sağdakinde yaklaşık %60,7 kaldı."
    },
    "5 gün": {
      "at": 500,
      "question": "İki buçuk gün sonra solda ilk suyun yarısından çoğu hâlâ duruyor mu?",
      "description": "Evet. Solda yarım kalış süresi geçti. Yaklaşık %60,7 kaldı. Sağda geçen süre henüz bir kalış süresinin dörtte biri."
    }
  }
};
