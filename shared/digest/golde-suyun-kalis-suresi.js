window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["golde-suyun-kalis-suresi"] = {
  "slug": "golde-suyun-kalis-suresi",
  "predict": "Süre dolduğunda iki gölde ilk suyun yaklaşık ne kadarı kalır?",
  "transfer": {
    "prompt": "İyice karışan bir süs havuzuna her gün temiz su geliyor ve aynı hacimde su çıkıyor. Bir haftada havuzdaki eski suyun yarısı kalmışsa, aynı koşullarda iki haftanın sonunda ne kadarı kalır?",
    "answer": "İkinci hafta çıkışta hem eski hem yeni su vardır. Başlangıçtaki suyun ilk haftadan kalan yarısı bir kez daha yarıya iner. Böylece iki hafta sonunda ilk suyun dörtte biri havuzdadır."
  },
  "title": "Gölde Suyun Kalış Süresi",
  "field": "Yer ve Çevre Bilimleri",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir gölün hacmi kadar yeni su girince başlangıç suyunun tamamı gölü terk etmiş olur mu? İyi karışan bir gölde çıkış suyu her an içerideki karışımı temsil eder.",
  "hook": "İçindeki su kadar yeni su alan bir gölde ilk sudan ne kadar kalır? Çıkışa doğru sırayla ilerleyen bir su kütlesi hayal edersen yanıtın sıfır olabilir. Şimdi gelen suyun göle hemen karıştığını düşün.",
  "bigIdea": "Göllerin hacmi sabit, giren ve çıkan debiler eşit. Tam karışımda çıkıştaki su, o anda göldeki karışımın küçük bir örneğidir. İlk suyun payı azaldıkça her gün ondan daha azı çıkar. Böylece ilk suyun payı <strong>üstel</strong> olarak azalır.",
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
    }
  ],
  "lab": {
    "intro": "<a href=\"#karsilastirma\">Gölde Suyun Kalış Süresi grafiğine dön</a>. Yatay eksen başlangıçtan geçen gün (gün), düşey eksen %. Kesikli çizgi Kalış süresi 10 gün durumunu gösterir.",
    "experiments": [
      {
        "title": "Başlangıçtaki pay",
        "predict": "Başlangıç anında bütün suyu etiketlersek iki göl arasında yüzde farkı olur mu?",
        "do": "“Başlangıçtan geçen gün” sürgüsünde 0 gün değerini seç. Kalış süresi 5 gün ile Kalış süresi 10 gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Başlangıçtan geçen gün 0 gün değerinde Kalış süresi 5 gün için 100 %, Kalış süresi 10 gün için 100 % okunur.",
        "explain": "Başlangıç suyunu yüzdeyle göstermek, farklı büyüklükteki iki gölü aynı sıfır anında karşılaştırır."
      },
      {
        "title": "Bir ve iki zaman ölçeği",
        "predict": "On gün sonra hangi gölde başlangıç suyunun üçte birinden çoğu bulunur?",
        "do": "“Başlangıçtan geçen gün” sürgüsünde 10 gün değerini seç. Kalış süresi 5 gün ile Kalış süresi 10 gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Başlangıçtan geçen gün 10 gün değerinde Kalış süresi 5 gün için 13,534 %, Kalış süresi 10 gün için 36,788 % okunur.",
        "explain": "Aynı on gün bir göl için iki, öbürü için bir karakteristik süredir."
      },
      {
        "title": "Uzun kuyruk",
        "predict": "Yirmi gün geçmesi başlangıç suyunun tümüyle yenilendiğini kanıtlar mı?",
        "do": "“Başlangıçtan geçen gün” sürgüsünde 20 gün değerini seç. Kalış süresi 5 gün ile Kalış süresi 10 gün satırlarını ya da grafikteki işaretleri karşılaştır.",
        "observe": "Başlangıçtan geçen gün 20 gün değerinde Kalış süresi 5 gün için 1,832 %, Kalış süresi 10 gün için 13,534 % okunur.",
        "explain": "Daha küçük bir yüzdeyle de olsa etiketli su kalır. Süreyi iki katına çıkarmak kalanı yarıya indirmek anlamına gelmez."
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
    "title": "Bir ve iki zaman ölçeği",
    "prompt": "Hacmi sabit tutulan iki göle her gün aynı miktarda su giriyor ve çıkıyor. Birinin hidrolik kalış süresi 5, diğerinin 10 gün. Başlangıç suyunu görünmez bir etiket taşıyormuş gibi izle ve verilen günün sonunda hangi payın kaldığını hesapla. Başlangıçtan geçen gün 10 gün için Kalış süresi 5 gün ve Kalış süresi 10 gün değerlerini hesaplayıp aradaki farkı açıkla.",
    "steps": [
      "Başlangıçtan geçen gün 10 gün için iki durumu aynı birimle yaz. τ = V / Q. t gün sonra başlangıç suyunun kalan yüzdesi = 100 exp(−t/τ).",
      "10. günde hızlı yenilenen gölde 100 exp(−2) ≈ %13,53, daha yavaşında 100 exp(−1) ≈ %36,79 kalır.",
      "Çizelgenin 10 gün satırında hesabı denetle. Kalış süresi 5 gün için 13,534 %, Kalış süresi 10 gün için 36,788 % okunur."
    ],
    "result": "Kalış süresi 5 gün için 13,534 %, Kalış süresi 10 gün için 36,788 % okunur. Aynı on gün bir göl için iki, öbürü için bir karakteristik süredir."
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
      "question": "Bir kalış süresi sonra eski suyun kalmasının temel nedeni nedir?",
      "options": [
        "Çıkan suyun her an eski ve yeni suyun karışımı olması",
        "Göl hacminin her gün ikiye katlanması",
        "Eski suyun çıkış kesitinden geçememesi"
      ],
      "answer": 0,
      "explanation": "İyi karışan bir gölde çıkış suyu her an içerideki karışımı temsil eder. Başlangıç suyunun kalan oranı doğrusal değil, zamanla üstel biçimde azalır. Aynı on gün bir göl için iki, öbürü için bir karakteristik süredir."
    },
    {
      "question": "Gölde Suyun Kalış Süresi örneğinde Başlangıçtan geçen gün 0 gün iken “Kalış süresi 10 gün” için hangi değer elde edilir?",
      "options": [
        "100 %",
        "150 %",
        "250 %"
      ],
      "answer": 0,
      "explanation": "τ = V / Q. t gün sonra başlangıç suyunun kalan yüzdesi = 100 exp(−t/τ). Kalış süresi 5 gün için 100 %, Kalış süresi 10 gün için 100 % okunur."
    },
    {
      "question": "Gölde Suyun Kalış Süresi örneğinde Başlangıçtan geçen gün 20 gün iken “Kalış süresi 5 gün” için hangi değer elde edilir?",
      "options": [
        "1,832 %",
        "2,832 %",
        "4,579 %"
      ],
      "answer": 0,
      "explanation": "τ = V / Q. t gün sonra başlangıç suyunun kalan yüzdesi = 100 exp(−t/τ). Kalış süresi 5 gün için 1,832 %, Kalış süresi 10 gün için 13,534 % okunur."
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
  "revision": "Aralık 2026"
};
