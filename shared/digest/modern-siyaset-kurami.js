window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["modern-siyaset-kurami"] = {
  "predict": "Kazanan düzende daha az alan kişinin payı sekiz birimi geçecek mi?",
  "transfer": {
    "prompt": "Bir belediye bütün mahallelere eşit sayıda toplantı hakkı tanıyor. Toplantıların hepsi mesai saatinde ve tek binada yapılıyor. Katılımda eşitliği değerlendirmek için hangi bilgiyi toplarsın?",
    "answer": "Kimlerin toplantıya gelebildiğine, kimlerin söz alabildiğine ve hangi önerilerin karara yansıdığına bakabilirsin. Çalışma saatleri, bakım yükü ve ulaşım süresi, kâğıt üzerinde aynı olan katılım hakkının kullanımını farklılaştırabilir."
  },
  "slug": "modern-siyaset-kurami",
  "title": "Modern Siyaset Kuramı",
  "field": "Toplum ve Ekonomi",
  "level": "Lise–Lisans",
  "minutes": 55,
  "tagline": "Kamusal eylem, özgürlük, hak sahipliği ve bakım nasıl farklı adalet soruları doğurur? Dokuz düşünürün ölçütlerini bir örnek üzerinden sınamayı dene.",
  "hook": "Bir belediye iki mahalleye çalışma alanı açacak. Bir plan en az hizmet alan mahalleye daha çok yer ayırıyor. Öteki plan toplamda daha çok kişiye yer sağlıyor. Hangi planın daha adil olduğunu söylemek için önce hangi soruyu yanıtlamalısın?",
  "bigIdea": "Bir dağılımı değerlendirirken toplamı ve en az pay alanın durumunu ayrı ayrı hesaplayabilirsin. Hangi sayının kararı belirleyeceği, savunduğun adalet anlayışına bağlıdır. Bu küçük model, siyasal kuramların dayandığı ölçütlerden yalnızca ikisini karşılaştırır.",
  "story": [
    "Arendt İnsanlık Durumu’nda (1958) çoğulluk içinde konuşma ve birlikte eyleme ağırlık verir. Schmitt Siyasal Kavramı’nın 1932 baskısında siyasal ayrımın dost ve düşman üzerinden belirebileceğini savunur. Bu görüş, Schmitt’in Nazi rejimiyle ilişkisi ve dışlama sorunlarıyla tarihsel bağlamda ele alınır. Berlin’in 1958 tarihli İki Özgürlük Kavramı, dış müdahalenin yokluğu ile kişinin kendi yaşamını yönlendirmesi arasında ayrım yapar.",
    "Rawls Bir Adalet Teorisi’nde (1971) temel özgürlükler, adil fırsat eşitliği ve en az avantajlıların konumunu birlikte ele alır. Nozick Anarşi, Devlet ve Ütopya’da (1974) hak sahipliğinin tarihini tartışır. MacIntyre (1981) pratiklerin içsel iyilerine, Taylor (1992) tanınmaya odaklanır. Okin (1989) aile içi bakım yükünü, Young (1990) ise katılımı sınırlayan kurumsal ilişkileri adalet tartışmasına taşır.",
    "Rawls’ın cehalet peçesi düşünce deneyi, toplumsal konumlarını bilmeyen tarafların adalet ilkelerini nasıl seçeceğini sorar. Taraflar toplum hakkında genel bilgilere sahiptir. Soru belirli bir kişinin gelirini gizli tutmakla sınırlı değildir. Kurumlar için hangi ilkelere tarafsız koşullarda razı olunabileceğini sınar."
  ],
  "core": [
    {
      "heading": "Kamusal eylem ve çatışma",
      "body": "Arendt, farklı kişilerin söz ve eylem yoluyla ortak bir dünyada görünür olmasına bakar. Schmitt siyasi çatışmanın hangi durumda kolektif dışlama sınırına ulaştığını sorgular. İki yaklaşımın kamusal çoğulluk için sonuçları ayrıca tartışılır."
    },
    {
      "heading": "Özgürlük ve özne",
      "body": "Berlin, başka kişilerin müdahalesine maruz kalmama ile kişinin kendisine yön verebilmesi arasındaki farkı ele alır. İki özgürlük iddiasına dayanan kurumların koşulları ve zorlamayı nasıl gerekçelendirdiği ayrı sınanabilir."
    },
    {
      "heading": "Dağıtım ve geçmiş",
      "body": "Rawls, temel hak ve fırsat koşullarının önceliğini koruyarak en az avantajlıların konumunu karşılaştırır. Nozick edinim, devir ve telafi geçmişinin önemini vurgular. Aynı sayıların iki kuram için hangi bilgiyi taşıdığı değişir."
    },
    {
      "heading": "Tanınma ve pratik",
      "body": "Taylor kamusal olarak tanınmanın eşitlik ve farkla ilişkisini, MacIntyre ortak pratiklere katılarak edinilen içsel iyileri tartışır. Kurumun insanlara hangi kimlik ve hangi eylem olanağını verdiğine farklı sorular yönelir."
    },
    {
      "heading": "Bakım ve karar hakkı",
      "body": "Okin aile içi iş bölümünün kamusal fırsatlarla bağlantısına, Young ise tahakküm ve dışlamanın karar süreçlerindeki işleyişine bakar. Dağıtılan miktar kadar bakım zamanı, ilerleme olanağı ve söz hakkı araştırılabilir."
    }
  ],
  "lab": {
    "experiments": [
      {
        "title": "Arendt ve kamusal eylem",
        "predict": "Merkez açık olduğunda herkes ortak bir öneri başlatabiliyor mu?",
        "do": "Argüman haritasında “Arendt ve kamusal eylem” seç. Bir duyuruyu okumayı, söz almayı ve ortak iş başlatmayı birbirinden ayır.",
        "observe": "Kamusal eylem, kural hakkında bilgi almaktan daha geniş bir katılım alanı içerir.",
        "explain": "Arendtçi bir değerlendirme, farklı seslerin görülebildiği ve yeni bir şey başlayabildiği koşullara bakar."
      },
      {
        "title": "Rawls ve fark ilkesi",
        "predict": "En yüksek toplamı veren düzen en düşük payı da en çok artırıyor mu?",
        "do": "Argüman haritasında “Rawls ve fark ilkesi” seç. Her çiftte en düşük sayıyı bul. Ardından toplamlarla karşılaştır.",
        "observe": "Toplamı en yüksek üçüncü düzenin en düşük payı 5. İkinci düzende bu pay 10.",
        "explain": "Fark ilkesinin ölçütü toplamı en çok artırmakla aynı sıralamayı vermeyebilir."
      },
      {
        "title": "Nozick ve hak sahipliği",
        "predict": "Aynı son dağılım, iki farklı işlem geçmişinde aynı şekilde değerlendirilir mi?",
        "do": "Argüman haritasında “Nozick ve hak sahipliği” seç. İki eş kaynak çiftine farklı edinim ve devir geçmişleri ata.",
        "observe": "Paylar aynı kalırken önceki işlemlerin gerekçesi ve düzeltme ihtiyacı değişebilir.",
        "explain": "Tarihsel hak sahipliği, sonuçtaki düzene tek başına bakmaz."
      },
      {
        "title": "Young ve kurumsal dışlanma",
        "predict": "Eşit kaynak verilen kişiler karar sürecine farklı ölçüde katılabiliyor mu?",
        "do": "Argüman haritasında “Young ve kurumsal dışlanma” seç. Paylaşım miktarını, konuşma hakkını ve alınan yanıtları ayrı kaydet.",
        "observe": "Dağıtım eşit görünürken katılım koşulları ve etkisi farklı olabilir.",
        "explain": "Adalet değerlendirmesine kurumun kimin karar verebildiğine ilişkin kuralları da eklenir."
      }
    ]
  },
  "wow": [
    {
      "title": "Toplam her şeyi göstermez",
      "body": "Toplam geliri en yüksek olan dağılım, en az avantajlı konumu başka bir dağılımdan daha düşük bırakabilir."
    },
    {
      "title": "Bir sonucun geçmişi",
      "body": "Aynı payların hangi işlemler ve kurumlar üzerinden oluştuğu, bir hak sahipliği değerlendirmesini değiştirebilir."
    },
    {
      "title": "Bakım zamanı bir koşuldur",
      "body": "Bir merkezin herkese açık sayılması, bakım yükü olan birinin aynı saatlerde gelebileceğini garanti etmez."
    }
  ],
  "worked": {
    "title": "Üç kurum tasarımı",
    "prompt": "Temel özgürlük ve adil fırsat koşulları aynı olan üç kurgusal düzenin kaynak çiftleri (8, 8), (10, 20) ve (5, 30). Ölçütleri ayır.",
    "steps": [
      "En düşük payları 8, 10 ve 5 olarak sırala.",
      "Toplamları 16, 30 ve 35 olarak karşılaştır.",
      "Sonucun nasıl oluştuğunu da sorarsan hangi kaydın eksik kaldığını belirle."
    ],
    "result": "İkinci düzenin en düşük payı 10, üçüncünün 5’tir. Buna karşılık ikinci düzende toplam 30, üçüncüde 35 çıkar. En az pay alanın durumuna mı yoksa toplama mı baktığımız sıralamayı değiştirir. Kaynakların meşru aktarılıp aktarılmadığını değerlendirmek için bu sayıların yanına edinim ve devir geçmişi gerekir."
  },
  "misconceptions": [
    {
      "myth": "Rawls’ın fark ilkesi her eşitsizliği ayrımsız kabul eder.",
      "truth": "Temel özgürlük ve adil fırsat öncelikli kalır. Eşitsizlik, en az avantajlıların konumuna etkisiyle sınanır."
    },
    {
      "myth": "Feminist siyaset kuramı tek bir dağıtım formülü önerir.",
      "truth": "Feminist yaklaşımlar bakım, güç, temsil ve kurum ilişkilerine farklı düzeylerde bakar."
    }
  ],
  "glossary": [
    {
      "term": "Çoğulluk",
      "definition": "Farklı kişilerin bir arada olup kendi konumlarından konuşabilmesi."
    },
    {
      "term": "Negatif özgürlük",
      "definition": "Başkalarının müdahalesinden serbest kalınan alanla ilgili özgürlük kavramı."
    },
    {
      "term": "Fark ilkesi",
      "definition": "Rawls’ta eşitsizlikleri en az avantajlıların yararı bakımından sınayan ilke."
    },
    {
      "term": "Hak sahipliği",
      "definition": "Nozick’te bir payı meşrulaştıran edinim, devir ve düzeltme ilişkisi."
    },
    {
      "term": "Tanınma",
      "definition": "Kişilerin eşit değeri ve farklı kimliklerinin kamusal ilişki içindeki kabulü."
    },
    {
      "term": "Kurumsal dışlanma",
      "definition": "Kurallar ve pratiklerin belli kişilerin karar ve fırsatlara erişimini sınırlaması."
    }
  ],
  "bridge": {
    "body": [
      "Toplum sözleşmesi dersinde yönetimin hangi nedenle yetkilendirildiğini karşılaştır. Buradaki kuramlarla yetkiyi kullanırken kimin katılabildiğini, nasıl bir hakka dayandığını ve hangi sonuçların ortaya çıktığını sor."
    ],
    "topics": [
      "Özgürlük",
      "Adalet",
      "Katılım"
    ]
  },
  "quiz": [
    {
      "question": "Üç düzenin en düşük payları 8, 10 ve 5 ise diğer öncelikli koşullar eşitken fark ilkesi hangi seçeneği öne çıkarır?",
      "options": [
        "İkinci düzen",
        "Üçüncü düzen",
        "Her üçü aynı"
      ],
      "answer": 0,
      "explanation": "En düşük payı 10 olan ikinci düzen, bu koşullarda en az avantajlıların konumuna göre öne çıkar."
    },
    {
      "question": "Aynı paylar birinde gönüllü takasla, ötekinde el koymayla oluştuysa hangi ek kanıt önemlidir?",
      "options": [
        "Sayıların yazım sırası",
        "Edinim ve devir geçmişi",
        "Kurumun kapı rengi"
      ],
      "answer": 1,
      "explanation": "Nozick’in hak sahipliği anlayışı, son durumun hangi işlemlerle oluştuğuna da bakar."
    },
    {
      "question": "Herkese aynı giriş hakkı var. Bakım yükü bazı kişilerin gelmesini engelliyorsa hangi ayrım gerekir?",
      "options": [
        "Miktar ile yazım",
        "Yönetim adı ile adres",
        "Biçimsel hak ile fiilî erişim"
      ],
      "answer": 2,
      "explanation": "Okin ve Young’ın soruları, biçimsel kuralların arkasındaki uygulama ve kaynak koşullarını incelemeyi gerektirir."
    }
  ],
  "next": [
    {
      "href": "toplum-sozlesmesi-ve-siyaset-felsefesi.html",
      "title": "Toplum Sözleşmesi ve Siyaset Felsefesi",
      "why": "Erken modern rıza, meşruiyet ve kurum sorularını karşılaştır"
    },
    {
      "href": "frankfurt-okulu-ve-habermas.html",
      "title": "Frankfurt Okulu ve Habermas",
      "why": "Katılım ve kamusal gerekçenin nasıl araştırılabileceğine bak"
    },
    {
      "href": "hukuk-felsefesi.html",
      "title": "Hukuk Felsefesi: Doğal Hukuk, Pozitivizm, Adalet ve Hukukun Otoritesi",
      "why": "Adalet ve hukuk otoritesinin başka tartışmalarını izle"
    }
  ],
  "sources": [
    {
      "title": "Stanford Encyclopedia of Philosophy, Hannah Arendt",
      "url": "https://plato.stanford.edu/entries/arendt/",
      "note": "Çoğulluk ve kamusal eylem."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, John Rawls",
      "url": "https://plato.stanford.edu/entries/rawls/",
      "note": "Temel özgürlükler, adil fırsat ve fark ilkesi."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Robert Nozick’s Political Philosophy",
      "url": "https://plato.stanford.edu/entries/nozick-political/",
      "note": "Hak sahipliği ve düzeltme."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Communitarianism",
      "url": "https://plato.stanford.edu/entries/communitarianism/",
      "note": "Taylor ve MacIntyre’ın ortaklık ve siyaset soruları."
    },
    {
      "title": "Stanford Encyclopedia of Philosophy, Feminist Political Philosophy",
      "url": "https://plato.stanford.edu/entries/feminism-political/",
      "note": "Bakım, tahakküm ve politik temsil."
    }
  ],
  "revision": "Aralık 2026"
};
