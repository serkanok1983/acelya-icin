window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["klasik-iktisat"] = {
  "predict": "B bir top kumaşı kendisi dokursa kaç ölçü tahıldan vazgeçer? Bir çuval 12 ölçüyse A’ya 9 ölçü vermek B’ye kazandırır mı?",
  "transfer": {
    "prompt": "Bir saatte Ece 6 afiş ya da 3 çizim, Can 4 afiş ya da 1 çizim hazırlıyor. Ece bir çizim karşılığında Can’dan 3 afiş istiyor. İşi tek başına yapmaya göre kim ne kazanır?",
    "answer": "Ece bir çizime ayırdığı sürede 2 afiş hazırlayabilirdi. 3 afiş alınca 1 afiş kazanır. Can bir çizim yaparsa 4 afişten vazgeçecekti. 3 afiş verince o da 1 afiş kazanır. Pazarlık 4 afişte bitse Can’ın kazancı sıfıra inerdi."
  },
  "slug": "klasik-iktisat",
  "title": "Klasik İktisat: Üretim, Ticaret ve Bölüşüm",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 45,
  "tagline": "Bir top kumaş için tahıl teklif et. Smith’in iş bölümünden Ricardo’nun göreli maliyetine, Malthus’un nüfus varsayımından Mill’in bölüşüm sorusuna geç.",
  "hook": "A hem kumaşı hem tahılı daha hızlı üretiyor. Neden B’den tahıl alsın? Pazara bir top kumaş getirdin. B karşılığında bir çuvalın dörtte üçü kadar tahıl öneriyor. Kumaşı dokuduğun sürede kendin ne kadar tahıl üretebilirdin?",
  "bigIdea": "Bir top kumaşı dokumak için ayırdığın saati tarlada da kullanabilirdin. O sürede yetiştirebileceğin tahıl, kumaşın fırsat maliyetidir. Bir alışverişi değerlendirmek için hesabı tezgâhın iki yanında ayrı ayrı yap.",
  "story": [
    "Pazar kapanırken A’nın çuvalında dokuz ölçü var. “Dokuz ölçü kazandım” diyor. Bir an dur. A o sabah tezgâha oturmasa ne olacaktı? Altı ölçüyü kendi yetiştirebilirdi. Kazancı hesaplarken gerçekleşen takasın yanına defterde yazmayan bu ikinci olasılığı da koymak gerekiyor.",
    "B’nin eline bir top kumaş geçti. Onun kazancını görmek için bu kez kumaşı kendisinin dokuduğu bir sabah düşün. Eski tezgâhta altı, yeni tezgâhta dört saat geçirecekti. Aynı pazarlık ilk sabah B’ye zaman kazandırırken ikincisinde zaman kaybettiriyor. Teklif değişmedi. Değişen, B’nin kendi başına yapabildiği iş.",
    "İki tarafın masrafsızca takas edebildiğini varsaydık. Şimdi A’nın tahılı taşımak için bir saat daha harcadığını düşün. O saatte tarlada üç ölçü yetiştirebilirdi. Başlangıçta kazandığı üç ölçüyü taşımanın maliyetine sayınca anlaşmanın A açısından çekiciliği nasıl değişti?"
  ],
  "core": [
    {
      "heading": "İki saatini nereye ayırırsın?",
      "body": "A, bir topu iki saatte dokuyor. Bir çuval tahıl için dört saat gerekiyor. Süreyi iki işe de bölebildiğini düşün. A iki saatini tezgâhta geçirirse yarım çuval tahıldan vazgeçer.",
      "more": "Smith atölyede neyi izlerdi?",
      "further": "İpliği hazırlayanla mekiği kullanan farklı kişiler olursa bir işten ötekine geçerken kaybedilen zaman azalabilir. Smith, iş bölümünün sağladığı alıştırmayı ve araç kullanımını da inceler. Bu kadar kumaşı satacak bir pazar bulabilir misin? Uzmanlaşmanın sınırlarından biri budur."
    },
    {
      "heading": "B hangi işte daha az şeyden vazgeçiyor?",
      "body": "B, bir topu da bir çuvalı da altı saatte üretiyor. Bir çuval için bir toptan vazgeçer. A ise dört saatte iki top dokuyabilirdi. B tahılda daha yavaş olsa da tahılın kumaş cinsinden maliyeti B’de daha düşük.",
      "more": "Ricardo’nun ticaret sorusu",
      "further": "A’nın iki işte de daha az saate ihtiyacı var. Buna mutlak üstünlük diyoruz. Karşılaştırmalı üstünlük ise daha az vazgeçtiğin işte. Burada Ricardo’nun düşüncesini kurgusal sayılarla, sabit üretim hızları ve taşıma gideri olmayan iki üretici için inceliyoruz."
    },
    {
      "heading": "Fazladan tahılı kim alır?",
      "body": "Takas sayesinde kooperatifin ambarında üç ölçü fazla tahıl kaldı. Ortaklar bunu eşit paylaşabilir ya da çalışma süresine göre dağıtabilir. Mill’in bölüşüm sorusunu yanıtlamak için ambarın yanına karar defterini de koy.",
      "more": "Malthus aynı ambara baksa ne sorardı?",
      "further": "Çuval sayısı artarken kaç kişinin o tahılla geçindiğine de bak. Malthus’un ilk denemesinde nüfus, büyümesini sınırlayan etkenler yoksa geçim araçlarından daha hızlı artabilir. Bu varsayımı sınamak için yıllara göre nüfusu, verimi ve dışarıdan gelen tahılı ayrı izle."
    }
  ],
  "lab": {
    "intro": "<a href='#iki-dokumaci'>İki dokumacının zaman hesabını</a> yaptıktan sonra aynı alışverişi bir de tahıl cinsinden değerlendir.",
    "experiments": [
      {
        "id": "deney-iki-maliyeti-hesapla",
        "title": "Bir çuvalın kumaş karşılığı",
        "predict": "Bir çuval tahılı A daha hızlı yetiştiriyorsa B hangi anlamda avantajlı olabilir?",
        "do": "<a href='#firsat-maliyeti'>Üretim sürelerini</a> başlangıca döndür. Her üreticinin bir çuval için ayırdığı sürede kaç top dokuyabileceğini bul.",
        "observe": "A dört saatte iki top, B altı saatte bir top dokuyabilir. Tahıla ayrılan süre B’ye bir top daha az kumaşa mal olur.",
        "explain": "Ekran bir topun tahıl maliyetini veriyor. Bir çuvalın kumaş maliyeti için aynı iki süreyi ters sırada böl."
      },
      {
        "id": "deney-esitligin-iki-yani",
        "title": "Fiyat aralığını kapat",
        "predict": "A’nın maliyeti yarım çuval. B kaç saatte dokursa A ile B’nin maliyetleri eşit olur?",
        "do": "<a href='#firsat-maliyeti'>Saatleri</a> sıfırla. B’nin bir top için harcadığı süreyi önce 3, sonra 1 saat yap. Diğer üç süreyi koru.",
        "observe": "Üç saatte B de 3/6 çuvaldan vazgeçer. Bir saatte maliyeti 1/6 çuvala düşer. Bu kez kumaşta B öne geçer.",
        "explain": "İki maliyet çakışırsa aralarında fiyat seçemezsin. B’nin maliyeti A’nın altına indiğinde iki tarafın da kazanması için kumaşı B vermeli."
      },
      {
        "id": "deney-bolusum-olcutu",
        "title": "Fazla tahılı bölüştür",
        "predict": "İki ortak bir ve üç gün çalıştı. Sekiz ölçü ek tahılı eşit paylaşmakla gün sayısına göre paylaşmak arasında kimin payı değişir?",
        "do": "<a href='#argumanlar'>Mill ve bölüşüm kurumlarını</a> seç. İtirazı oku. İki kuralda da toplamı sekiz tutarak payları yaz.",
        "observe": "Eşit paylaşımda ikisi de dört ölçü alır. Gün başına iki ölçü dağıtılırsa paylar iki ve altı olur.",
        "explain": "Toplam değişmese de iki ortağın da payı değişti. Bir sonraki dönem çalışma sürelerinin nasıl değişeceğini ayrıca araştırmak gerekir."
      }
    ]
  },
  "wow": [
    {
      "title": "Daha hızlı olmak yetmez",
      "body": "Bir üretici iki malı da daha hızlı yapabilir. Oranlar farklıysa öteki üreticinin karşılaştırmalı üstünlüğü olabilir."
    },
    {
      "title": "Uçta kazanç sıfır",
      "body": "Değişim oranı tam fırsat maliyetine eşitse, ilgili taraf kendi üretimine göre bir kazanç elde etmez."
    },
    {
      "title": "Üretkenliğin iki ölçüsü",
      "body": "Saat başına mal miktarı ile bir mal için vazgeçilen diğer malın miktarı farklı hesapları gerektirir."
    }
  ],
  "worked": {
    "title": "Teklifin iki tarafı",
    "prompt": "Bir çuval 12 ölçü alıyor. A bir topu 2, bir çuvalı 4 saatte üretiyor. B’de bu süreler 6 ve 6 saat. B bir top için 9 ölçü verirse her biri kaç ölçü kazanır?",
    "steps": [
      "A’nın bir saatlik tahılı 12 ÷ 4 = 3 ölçü. A, tezgâhta geçirdiği 2 saatte tarladan 6 ölçü alabilirdi.",
      "B saatte 12 ÷ 6 = 2 ölçü yetiştiriyor. Kumaşı kendi dokursa 6 × 2 = 12 ölçüden vazgeçer.",
      "A’nın aldığından vazgeçtiğini çıkar. B içinse kendi maliyetinden verdiğini çıkar. İki hesapta da birimi ölçü olarak tut."
    ],
    "result": "A, 9 − 6 = 3 ölçü fazla alır. B, 12 − 9 = 3 ölçüyü elinde tutar. Teklifi 10’a çıkarırsan ilk kazanç 4, ikincisi 2 ölçü olur. Toplam kazancı değiştirmeden nasıl paylaşıldığını değiştirdin."
  },
  "misconceptions": [
    {
      "myth": "Mutlak üstünlük, bütün mallarda karşılaştırmalı üstünlüktür.",
      "truth": "Üretimde daha az saat kullanma ile göreli fırsat maliyeti ayrı sonuç verebilir."
    },
    {
      "myth": "Toplam kazanç her çalışanın gelir artışını ölçer.",
      "truth": "Bölüşüm, geçiş maliyeti ve üreticiler içindeki farklı etkiler için ek bilgi gerekir."
    }
  ],
  "glossary": [
    {
      "term": "İş bölümü",
      "definition": "Bir üretim sürecinin farklı görevler arasında paylaşılması."
    },
    {
      "term": "Fırsat maliyeti",
      "definition": "Bir seçenek seçilirken vazgeçilen en iyi alternatifin değeri."
    },
    {
      "term": "Mutlak üstünlük",
      "definition": "Aynı çıktıyı daha az girdiyle üretme olanağı."
    },
    {
      "term": "Karşılaştırmalı üstünlük",
      "definition": "Bir malı daha düşük fırsat maliyetiyle üretebilme."
    },
    {
      "term": "Bölüşüm",
      "definition": "Üretimin getirdiği gelir ve ürünün kimler arasında nasıl paylaşıldığı."
    }
  ],
  "bridge": {
    "body": [
      "Sabit hız varsayımını bırak. Tarlada en verimli alanı önce kullanıyorsan bir saat daha çalışmanın getirdiği tahıl azalabilir. Böyle bir durumda toplam ürünü saate bölmekle son saatin ürününü ölçmek farklı sonuçlar verir. Mikro iktisatta bir sonraki topun maliyetini araştırırken hangisini kullanırsın?"
    ],
    "topics": [
      "Üretkenlik",
      "Ticaret",
      "Bölüşüm"
    ]
  },
  "quiz": [
    {
      "question": "B’de bir top 4 saat, 12 ölçü tahıl 6 saat sürüyor. B bir top için kaç ölçüden vazgeçer?",
      "options": [
        "6 ölçü",
        "8 ölçü",
        "18 ölçü"
      ],
      "answer": 1,
      "explanation": "Saatte 12 ÷ 6 = 2 ölçü yetiştirir. Dört saat tarladan uzak kalınca 8 ölçüden vazgeçer."
    },
    {
      "question": "A’nın maliyeti 6, B’ninki 8 ölçü. A bir top veriyor. B karşılığında 8 ölçü getirirse ne olur?",
      "options": [
        "A kazanır, B başa baş kalır.",
        "B kazanır, A başa baş kalır.",
        "İkisi de birer ölçü kazanır."
      ],
      "answer": 0,
      "explanation": "A maliyetinin iki ölçü üzerine çıkar. B kendi maliyeti kadar tahıl verdiği için zaman kazanmaz."
    },
    {
      "question": "Kooperatif aynı miktar tahılı bu kez kıdeme göre paylaştırdı. Mill’in sorusuna en doğrudan hangi kayıt yanıt verir?",
      "options": [
        "Hasat başına çalışma süresi",
        "Yıllara göre nüfus sayımı",
        "Üyelere tahıl dağıtım çizelgesi"
      ],
      "answer": 2,
      "explanation": "Dağıtım çizelgesi ürünün kimlere ne miktarda gittiğini gösterir. Üretim hızı ve nüfus farklı sorulara yanıt verir."
    }
  ],
  "next": [
    {
      "href": "marx-ve-marksist-gelenek.html",
      "title": "Marx ve Marksist Gelenek",
      "why": "Ücret ve artı-değer ayrımını başka bir teorik çerçevede incele"
    },
    {
      "href": "mikro-ekonomi-ve-uretim-faktorleri.html",
      "title": "Mikro Ekonomi: Piyasa Dengesi, Tüketici ve Firma",
      "why": "Üretim ve piyasa dengesini mikro iktisat örnekleriyle karşılaştır"
    }
  ],
  "sources": [
    {
      "title": "Adam Smith, Milletlerin Zenginliği",
      "url": "https://www.gutenberg.org/ebooks/3300",
      "note": "İş bölümü, pazar ve işin etkileri."
    },
    {
      "title": "David Ricardo, Siyasal İktisadın ve Vergilendirmenin İlkeleri",
      "url": "https://www.gutenberg.org/ebooks/33310",
      "note": "VII. bölüm ve dış ticaret örneği."
    },
    {
      "title": "T. R. Malthus, Nüfus İlkesi Üzerine Bir Deneme",
      "url": "https://www.gutenberg.org/ebooks/4239",
      "note": "1798 baskısının nüfus varsayımları."
    },
    {
      "title": "John Stuart Mill, Siyasal İktisadın İlkeleri",
      "url": "https://www.gutenberg.org/ebooks/30107",
      "note": "Üretim ve bölüşüm ayrımı."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "A hem kumaşı hem tahılı daha hızlı üretiyor. Neden B’den tahıl alsın?",
    "intro": "Pazara bir top kumaş getirdin. B karşılığında bir çuvalın dörtte üçü kadar tahıl öneriyor. Kumaşı dokuduğun sürede kendin ne kadar tahıl üretebilirdin?",
    "lens": "Bir çuvalı 12 ölçüye böl. İki sırada kaç ölçüden vazgeçildiğini say. B daha hızlı dokuduğunda 9 ölçülük teklif hangi sınırı aşıyor?",
    "practice": "Pazarda teklifi değiştir",
    "takeaway": "Bir topu dokurken A 6, B 12 ölçü tahıldan vazgeçiyorsa 9 ölçü iki tarafa da kazandırır. B’nin maliyeti 8’e düşünce aynı anlaşma B’ye kaybettirir. Kazancı bulmak için her tarafın kendi seçeneğine, kazancın kime kaldığını anlamak için paylaşım kuralına bak."
  },
  "moments": {
    "6 saat": {
      "at": 770,
      "question": "Teklif çizgisinden A’nın ve B’nin sıralarının uçlarına kaç ölçü var? Bu iki fark kimlerin kazancı?",
      "description": "A’nın 6, B’nin 12 dolu kabı var. Teklif 9 ölçüde duruyor. İki uç da çizgiye üçer ölçü uzaklıkta."
    },
    "4 saat": {
      "at": 770,
      "question": "Teklif çizgisi B’nin son kabını geçti. B kumaşı almak için kendi maliyetinin kaç ölçü üzerine çıkıyor?",
      "description": "A’nın sırasında 6, B’nin sırasında 8 kap dolu. 9 ölçülük teklif B’nin ucundan bir kap ileride."
    }
  }
};
