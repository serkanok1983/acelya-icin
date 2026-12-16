window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["psikopatoloji-ve-psikoterapi-ekolleri"] = {
  "slug": "psikopatoloji-ve-psikoterapi-ekolleri",
  "title": "Psikopatoloji Modelleri ve Psikoterapi Ekolleri",
  "field": "Zihin ve Davranış",
  "level": "Lise–Lisans",
  "minutes": 35,
  "tagline": "Bir araştırmada A grubunun ortalaması dokuz puan arttı. Bu ne kadar büyük bir değişim? Altı kişinin puanlarını incele, karşılaştırma grubunu değiştir.",
  "hook": "Dokuz puanlık ilerlemenin ne kadarını programa bağlayabiliriz? Bir psikoterapi araştırması okuduğunu düşün. Kimlerin neyi, ne zaman ve neye göre ölçtüğünü bul. Bir gruptaki değişimi biliyorsun. Programın katkısını araştırmak için bir karşılaştırma daha gerekiyor.",
  "predict": "B’nin ilerlemesini seçtiğinde ortalamalar arasında kaç puan kalır? Bu, beş puanlık ölçü biriminin ne kadarıdır?",
  "transfer": {
    "prompt": "Bir atölyeye katılanların ortalama değişimi 12, bekleyenlerin 8 puan. Ortak standart sapma 8. “Atölye herkese 12 puan kazandırdı” cümlesini gözleme dayanarak nasıl düzeltirsin?",
    "answer": "Bu örneklemde atölye grubunun ortalama değişimi bekleyenlerden 4 puan daha yüksek. Bu fark ortak standart sapmanın yarısı. Tek tek puanları, gruplara atamayı ve eksik ölçümleri görmeden herkese aynı katkıyı atfedemem."
  },
  "bigIdea": "Psikoterapi araştırmasında bir yaklaşım önce hangi değişimi izleyeceğini belirler. Bir programın katkısını tartışmak için benzer koşullarda başka bir seçeneğe ayrılan grubun değişimini de ölçmek gerekir.",
  "story": [
    "Kurmaca bir tiyatro topluluğu, provalarda herkesin söz almasını istiyor. Yönetmen konuşma sayısını, oyuncular sözlerinin kesilmeden dinlenmesini önemsiyor. Bir provada oyuncu aynı cümleyi üç kez baştan alıyor. Yönetmen üç söz hakkı saymış olabilir. Oyuncu ise cümlesini bir türlü bitiremediğini söylüyor.",
    "Bir güçlüğü tarif etme biçimi, ölçülecek değişimi de etkiler. George Engel 1977’de biyolojik, psikolojik ve toplumsal süreçleri birlikte araştıran bir model önerdi. Oyuncunun ne kadar uyuduğunu, sahneye çıkarken ne beklediğini ve ekipte sözü kimin dağıttığını ayrı ayrı sormak bu bakışa bir örnek. Buradaki öykü bir tanı örneği oluşturmuyor.",
    "NIMH’in Araştırma Alanı Ölçütleri programında (RDoC) araştırmacılar bir işlevi farklı düzeylerde inceleyebiliyor. Bir görevi sürdürme süresiyle o sırada verilen öz bildirim aynı yönde değişmeyebilir. Bu ayrılık, hangi ölçünün hangi soruya yanıt verdiğini yeniden düşünmeye çağırır. RDoC araştırma için geliştirilmiştir, klinik tanı koymak için kullanılmaz."
  ],
  "core": [
    {
      "heading": "Konuşmaya katılmak ne demek?",
      "body": "Rolü değişen bir oyuncu son iki provada tek söz söylemiyor. Psikodinamik bir okuma tekrarlayan ilişki beklentilerini, bilişsel ve davranışsal bir okuma o anki yorumu ve sonrasındaki davranışı sorabilir. Kişi merkezli yaklaşım oyuncunun yaşantısına, sistemik yaklaşım gruptaki karşılıklı tepkilere kulak verir. Bunların her biri ayrı bir kayıt gerektirir."
    },
    {
      "heading": "Karşılaştırmayı kur",
      "body": "Bir programı hemen sunmakla bekleme listesine almak arasındaki fark, o programın düzenli görüşmeler içeren başka bir programdan farkıyla aynı soruyu yanıtlamaz. Önce karşılaştırma grubunun ne aldığını, sonra atamanın rastgele yapılıp yapılmadığını ve iki grupta kimlerin son ölçüme katılmadığını araştır."
    },
    {
      "heading": "Farkın birimini belirt",
      "body": "Önce her katılımcının son puanından ilk puanını çıkar. Bu örnekte artış ilerleme demek. Her grupta değişimlerin ortalamasını bul. İki ortalamayı çıkarınca puan cinsinden fark kalır. Ortak standart sapma, kişilerin kendi grup ortalamaları çevresine ne kadar yayıldığını özetler. Farkı bu ortak birimle de verebilirsin.",
      "formula": "Standartlaştırılmış fark = (A’nın ortalama değişimi − B’nin ortalama değişimi) / ortak standart sapma",
      "formulaNote": "Burada payda, değişim puanlarının gruplar içinde hesaplanan ortak standart sapmasıdır. Ortak sapma sıfırsa bu oran tanımsızdır."
    },
    {
      "heading": "Tek kişiye geçerken dur",
      "body": "A grubunun ortalaması daha yüksek olsa bile B’de daha çok ilerleyen biri bulunabilir. Grup ortalamasının ne kadar kesin tahmin edildiğini tartışmak için örneklem büyüklüğünü ve güven aralığını ara. Kişinin yaşantısındaki anlamı içinse puanın gündelik hayatta neye karşılık geldiğini sor."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Bekleme değişince",
        "predict": "Aynı program bekleme listesiyle ve etkin bir seçenekle karşılaştırılırsa puan farkı nasıl değişir?",
        "do": "Karşılaştırma grubu deneyinde standart sapmayı 5 yap. Bekleme listesi, olağan hizmet ve etkin karşılaştırmayı sırayla seç.",
        "observe": "Kurgusal gruplarda ilerleme 2, 5 ve 6 puan. A ile aradaki fark sırasıyla 7, 4 ve 3 puana düşüyor.",
        "explain": "Dokuz puanlık değişim aynı kaldı. Üç ayrı karşılaştırma grubunun farklı ilerleme göstermesi farkı değiştirdi. Bu sayılardan gerçek programlar arasında bir sıralama çıkaramayız."
      },
      {
        "title": "Değişkenliği artır",
        "predict": "B’nin ortalaması 6 iken B grubunun en yüksek puanı hangi uzaklıkta A’daki en küçük puanı geçer?",
        "do": "Altı puana dön. B’nin ortalamasını 6’da bırak, uzaklığı 1’den 2’ye ve sonra 5’e çıkar.",
        "observe": "İlkinde A’nın en küçük puanı 8, B’nin en yüksek puanı 7. İkincisinde sıraları tersine döner. Beş puan uzaklıkta A’nın en küçük puanı 4, B’nin en yüksek puanı 11 olur.",
        "explain": "Ortalama sırası her kişiye taşınmaz. Bu özel üçlüde ortalamadan sapmalar eksi s, sıfır ve artı s. İki kare toplamını üçten bir eksik olan 2’ye bölüp karekökünü alınca örneklem standart sapması s çıkar."
      },
      {
        "title": "Birimleri ayır",
        "predict": "Bir provada daha sık konuşmak daha iyi dinlendiğini hissetmekle aynı sonucu verir mi?",
        "do": "Rol değişimi örneğinde kişi merkezli ve sistemik yaklaşımları sırayla seç. Oyuncunun yaşantısını ve konuşmaların sırasını iki sütuna yaz.",
        "observe": "Bir sütunda oyuncunun sözleri, öbüründe kimin kime ne zaman karşılık verdiği yer alır.",
        "explain": "Konuşma sayısı artarken söz kesme de artmış olabilir. Kişinin kendi deneyimine dair soruyu açık tutmak, farklı ölçülerin neden ayrıştığını araştırmaya yardım eder."
      }
    ]
  },
  "wow": [
    {
      "title": "Ölçek iki katına çıkarsa",
      "body": "Her puanı ikiyle çarp. Gruplar arası fark da ortak standart sapma da ikiye katlanır. Bu yüzden oran aynı kalır."
    },
    {
      "title": "Bir eksik kayıt",
      "body": "A’da 4, 9 ve 14 puan varken ortalama 9. En düşük puanı kayıttan çıkarınca kalanların ortalaması 11,5 olur. İki kişinin puanı hiç değişmedi."
    },
    {
      "title": "Aynı başlangıç sorusu",
      "body": "Bekleme grubuna da eşit süreli görüşme sunmak, iki grubu görüşme süresi bakımından yakınlaştırabilir. Görüşmelerin içeriğini ve beklentileri ayrıca karşılaştırmak gerekir."
    }
  ],
  "worked": {
    "title": "Aynı üç puan, iki cetvel",
    "prompt": "A grubunda ortalama değişim 9, B’de 6 puan. İlk araştırmada ortak standart sapma 5, ikincisinde 10 puan. İkincisinde hangi fark yarıya iner?",
    "steps": [
      "İki araştırmada da 9’dan 6’yı çıkar. Ham fark 3 puan.",
      "İlkinde 3’ü 5’e böl. Ortalamalar arası uzaklık standart sapmanın 0,60 katı.",
      "İkincisinde 3’ü 10’a böl. Aynı uzaklık bu kez standart sapmanın 0,30 katı."
    ],
    "result": "Yarıya inen standartlaştırılmış fark. Puan farkı 3 olarak kaldı. Kişilerin değişimleri kendi gruplarında daha geniş bir aralığa yayılabildiğinde aynı puan farkı ortak birimin daha küçük bir bölümünü kaplar."
  },
  "misconceptions": [
    {
      "myth": "0,60 fark, katılımcıların yüzde 60’ının ilerlediği anlamına gelir.",
      "truth": "Bu değer ortalamalar arasındaki farkın ortak standart sapmaya oranıdır. İlerleyen kişi sayısını ayrıca saymalısın."
    },
    {
      "myth": "Son ölçüme katılan herkesi saymak yanlılığı önler.",
      "truth": "Ölçüme gelmeyenlerin yaşantısı katılanlarınkinden farklı olabilir. Başlangıçtaki kişi sayısı ve kayıp nedenleri yorumu değiştirebilir."
    }
  ],
  "glossary": [
    {
      "term": "Biyopsikososyal model",
      "definition": "Sağlıkta biyolojik, psikolojik ve toplumsal süreçlerin ilişkisini araştıran çerçeve."
    },
    {
      "term": "Yatkınlık",
      "definition": "Belirli koşullarda güçlük olasılığıyla ilişkilendirilen bireysel veya gelişimsel etken."
    },
    {
      "term": "Etkin karşılaştırma",
      "definition": "Araştırılan uygulamayla karşılaştırılan, önceden tanımlanmış başka bir uygulama."
    },
    {
      "term": "Rastgele atama",
      "definition": "Deney koşullarını katılımcılara şansa dayalı biçimde verme."
    },
    {
      "term": "Standartlaştırılmış fark",
      "definition": "İki ortalama arasındaki farkın ortak yayılım birimiyle ifade edilmesi."
    }
  ],
  "bridge": {
    "body": [
      "Araştırma yöntemlerinde rastgele atamanın başlangıçtaki farkları nasıl etkilediğini incele. Ardından ölçme dersinde aynı kişinin verdiği iki puan arasındaki farkın ne kadarının ölçme hatasından kaynaklanabileceğini sor."
    ],
    "topics": [
      "Klinik araştırma",
      "Ölçme",
      "Etki büyüklüğü"
    ]
  },
  "quiz": [
    {
      "question": "A’da 9, B’de 8 puanlık ortalama artış var. Ortak standart sapma 5 iken fark ne kadardır?",
      "options": [
        "1,80",
        "0,20",
        "0,60"
      ],
      "answer": 1,
      "explanation": "Dokuzdan sekizi çıkar, kalan bir puanı beşe böl. Bir grubun değişimini tek başına bölmek başka bir soruyu yanıtlar."
    },
    {
      "question": "A’nın ortalaması B’den yüksek. Hangi ek veri her A puanının her B puanından yüksek olduğu iddiasını sınar?",
      "options": [
        "İki grubun adı",
        "Yalnız A’nın en büyük puanı",
        "A’nın en küçük ve B’nin en büyük puanı"
      ],
      "answer": 2,
      "explanation": "En düşük A puanı en yüksek B puanından büyükse iki grubun o örneklemdeki bütün puanlarını sıralayabilirsin."
    },
    {
      "question": "Oyuncunun her itirazından sonra sözü kimin aldığını kaydetmek hangi soruya uygundur?",
      "options": [
        "Karşılıklı konuşma düzeni nasıl gelişiyor?",
        "Oyuncu kendini nasıl hissediyor?",
        "Hangi programın etkisi kalıcı?"
      ],
      "answer": 0,
      "explanation": "Kayıt, konuşma sırasındaki etkileşimi gösterir. Diğer sorular için farklı bilgiler gerekir."
    }
  ],
  "next": [
    {
      "href": "epidemiyoloji-ve-klinik-arastirma.html",
      "title": "Epidemiyoloji ve Klinik Araştırma: Risk, Karıştırıcı, Randomizasyon ve Kanıt",
      "why": "Atama ve karşılaştırma yöntemlerinin araştırmadaki etkisini gör"
    },
    {
      "href": "psikiyatri-tarihi-ve-tani-sistemleri.html",
      "title": "Psikiyatri Tarihi ve Tanı Sistemleri: Sınıflama, Güvenilirlik, Taban Oranı",
      "why": "Sınıflamaların tarihsel oluşumunu ve güvenirliğini incele"
    }
  ],
  "sources": [
    {
      "title": "G. L. Engel, The Need for a New Medical Model (1977)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/847460/",
      "note": "Biyopsikososyal modelin ilk metinlerinden biri."
    },
    {
      "title": "NIMH, Araştırma Alanı Ölçütleri",
      "url": "https://www.nimh.nih.gov/research/research-funded-by-nimh/rdoc/about-rdoc",
      "note": "Boyutsal araştırma çerçevesi."
    },
    {
      "title": "P. Cuijpers ve çalışma arkadaşları, Bekleme listesi ile olağan hizmet karşılaştırması (2024)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/39501660/",
      "note": "Karşılaştırma grubunun etki büyüklüğüne etkisi."
    },
    {
      "title": "OpenStax, Psikoterapi Türleri",
      "url": "https://openstax.org/books/psychology-2e/pages/16-2-types-of-treatment",
      "note": "Ekollerin tarihsel ve kavramsal ayrımı."
    },
    {
      "title": "T.C. İçişleri Bakanlığı, 112 Acil Çağrı Merkezi",
      "url": "https://www.icisleri.gov.tr/kurumlar/icisleri.gov.tr/IcSite/strateji/raporlar/performans-programlari/2022_Performans_Programi.pdf",
      "note": "112’nin acil durumlar için resmî çağrı numarası olduğu kaynak."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Dokuz puanlık ilerlemenin ne kadarını programa bağlayabiliriz?",
    "intro": "Bir psikoterapi araştırması okuduğunu düşün. Kimlerin neyi, ne zaman ve neye göre ölçtüğünü bul. Bir gruptaki değişimi biliyorsun. Programın katkısını araştırmak için bir karşılaştırma daha gerekiyor.",
    "lens": "Kurmaca örnekte A grubunu sabit tut. B grubunun ilerlemesini artırınca iki ortalama arasındaki aralığı ve beş puanlık cetveli karşılaştır.",
    "practice": "Ortalamaları aç, tek tek puanlara bak",
    "takeaway": "İki grubun değişimini karşılaştırırken hem puan farkını hem farkı hangi birimle ifade ettiğini yaz. Tek bir kişinin sonucu ve farkın nedeni için hangi bilginin eksik kaldığını da belirt."
  },
  "moments": {
    "6 puan": {
      "at": 990,
      "question": "A ile B arasındaki uzaklığı beş puanlık bir aralıkla karşılaştırırsan yarısından uzun mu, kısa mı?",
      "description": "A dokuz, B altı puan ilerliyor. Ortalamalar arasında üç puan var."
    },
    "8 puan": {
      "at": 990,
      "question": "İki ortalama birbirine yaklaşırken hangi grubun ilerlemesi aynı kaldı?",
      "description": "A yine dokuz puanda. B sekiz puana ulaşınca arada bir puan kalıyor."
    }
  }
};
