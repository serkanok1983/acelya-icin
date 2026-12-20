window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["kume-ici-benzerlik-ve-etkin-buyukluk"] = {
  "predict": "Bir öğrencinin dört sınıf arkadaşıyla benzerliği artarken 100 yanıtın ortalaması kaç bağımsız yanıtın ortalaması kadar bilgi taşıyacak?",
  "transfer": {
    "prompt": "On sınıfta onar kişi var. Her sınıfta yanıtlar özdeşse iki kat öğrenciye aynı sınıflarda ulaşmak ne sağlar?",
    "answer": "Sınıf içi korelasyon 1 iken etkin büyüklük sınıf sayısıdır. Sınıf başına 20 kişiyle 200/20 = 10 çıkar. Yeni bir bağımsız sınıf eklenmemiştir."
  },
  "slug": "kume-ici-benzerlik-ve-etkin-buyukluk",
  "title": "Küme İçi Benzerlik ve Etkin Büyüklük",
  "field": "Matematik",
  "level": "Lisans",
  "minutes": 25,
  "tagline": "Yüz öğrenciye aynı soruyu sormanın kaç ayrı sınıfa girdiğinle ne ilgisi var? Korelasyonu 0,5’te tut. Her sınıftan önce bir, sonra beş kişi seç.",
  "moments": {
    "Tam benzerlik": {
      "at": 500,
      "question": "Ortadaki öğrencinin neden dört bağlantısı var? Bu dört bağın etkisini nasıl hesapladın?",
      "description": "Korelasyon 0,5. Tasarım etkisi 3 ve etkin büyüklük yaklaşık 33,33."
    },
    "Orta benzerlik": {
      "at": 500,
      "question": "Yüz nokta da yerinde. Dört çeyrek katkının etkin büyüklüğü neden yarıya indirdiğini nasıl açıklarsın?",
      "description": "Korelasyon 0,25. Tasarım etkisi 2 ve etkin büyüklük 50."
    }
  },
  "hook": "Yüz öğrenciye aynı soruyu sormanın kaç ayrı sınıfa girdiğinle ne ilgisi var? Dersliklerin sıcaklığını öğrencilerden öğreniyorsun. Aynı odadaki beş kişinin termometreleri farklı olabilir. Yine de o odanın açık penceresi beş ölçümü birden etkiler. Peki yüz termometreyi nereye dağıtırsın?",
  "bigIdea": "Sınıflar arası bağımsızlık ve eşit sınıf büyüklüğü varsayımıyla aynı sınıftaki yanıtların pozitif korelasyonu arttıkça ortalama için etkin örneklem küçülür.",
  "story": [
    "İki okulda aynı soruyu soruyorsun. Birinde derslikler farklı bahçelere açılıyor. Diğerinde her öğrencinin duyduğu ses sınıftaki yerine göre değişiyor. Gürültüye ilişkin yanıtlarda ortak koşulların payını anlamak için yalnızca görüşme sayısını bilmek yetmez. Kimlerin birlikte bulunduğunu da kaydetmen gerekir.",
    "Modeli sadeleştirelim. Yirmi sınıf birbirinden bağımsız olsun. Her sınıftan beş öğrenci seçelim. Her yanıtın varyansı aynı, aynı sınıftaki her iki farklı yanıtın korelasyonu da aynı ρ değeri olsun. Böylece sınıf içindeki benzerliği değiştirirken öğrenci sayısını sabit tutabiliriz."
  ],
  "core": [
    {
      "heading": "Dört nereden geliyor?",
      "body": "Sınıftaki bir öğrenciyi seç. Kendi yanıtının varyansını bir birim say. Öteki dört öğrenciyle paylaştığı değişim her biri için bu birimin ρ katı. Bu nedenle beşli grupta tek öğrencinin hesaba kattığı toplam pay 1 + 4ρ olur. Sınıfta beş kişi var ama öğrenci kendisinin arkadaşı olamaz.",
      "formula": "Tasarım etkisi = 1 + (m − 1)ρ",
      "formulaNote": "m her kümeden seçilen kişi sayısıdır."
    },
    {
      "heading": "Çiftleri iki kez mi saydık?",
      "body": "Beş kişinin oluşturduğu on farklı ikili vardır. Bir toplamın varyansını açtığında her ikili için iki kovaryans terimi yer alır. Bir sınıfın toplamı için beş kişisel ve yirmi ortak terim elde edersin. Bağımsız düzende yalnız beş kişisel terim kalır. İki ifadeyi oranla.",
      "formula": "(5 + 20ρ) / 5 = 1 + 4ρ"
    },
    {
      "heading": "Kesirli öğrenci olur mu?",
      "body": "ρ = 0,4 olduğunda tasarım etkisi 2,6’dır. Karşılaştırdığın büyüklük ortalamanın varyansı. Aynı hassasiyeti veren bağımsız örneklemin büyüklüğü yaklaşık 38,46 çıkar. Bu bir eşdeğerlik ölçüsüdür. Anket defterinde hâlâ yüz ayrı yanıt var.",
      "formula": "n<sub>etkin</sub> = n / tasarım etkisi"
    },
    {
      "heading": "Hesabın sınırı",
      "body": "Bu kısa formül eşit büyüklükteki kümelere, eşit ağırlıklara ve sınıflar arası bağımsızlığa dayanıyor. Sınıf büyüklükleri ya da seçim olasılıkları farklıysa örnekleme düzenini doğrudan hesaba katmak gerekir. Temsil sorunu da sırf kişi sayısını artırınca çözülmez."
    },
    {
      "heading": "Bir ölçümün komşuları",
      "body": "Sınıf başına m öğrenci düştüğünde her öğrencinin aynı sınıfta m − 1 arkadaşı vardır. Her bir ikilinin korelasyonu ρ ise ortalamanın varyansı bağımsız örneğe göre 1 + (m − 1)ρ katına çıkar. Bu çarpana desen etkisi diyoruz.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Hangi düzende daha çok bilgi var?</strong>",
        "Aynı yüz öğrenci ve ρ = 0,2 için yirmi sınıftan beşer kişiyle on sınıftan onar kişiyi karşılaştır. Hangi ortalamanın varyansı daha küçük?",
        "Yirmi sınıftan beşer kişi seçildiğinde etki 1 + 4 × 0,2 = 1,8 olur.",
        "On sınıftan onar kişi seçildiğinde etki 1 + 9 × 0,2 = 2,8 olur.",
        "Etkin büyüklükleri 100 / 1,8 ≈ 55,56 ve 100 / 2,8 ≈ 35,71 olarak bulursun.",
        "Yirmi ayrı sınıfa ulaşan düzen daha küçük varyans verir."
      ]
    }
  ],
  "lab": {
    "intro": "İlk soruda <a href=\"#sinif-dagilimi\">Yüz öğrenciye kaç sınıftan ulaştın?</a> alıştırmasına dön. Ardından ikinci uygulamadaki gözlemlerinle karşılaştır.",
    "experiments": [
      {
        "title": "Yüz öğrenciye kaç sınıftan ulaştın?",
        "id": "deney-sinif-dagilimi",
        "predict": "Yirmi sınıftan beşer yanıt topladın. Her sınıfta yanıtlar özdeşse kaç bağımsız yanıtın olur?",
        "do": "Korelasyonu 0,5’te tut. Her sınıftan önce bir, sonra beş kişi seç.",
        "observe": "Sınıf sayısı 100’den 20’ye düşer. Etkin büyüklük yaklaşık üçte bire iner.",
        "explain": "Çizimde çerçeveler sınıfları gösteriyor. Korelasyonu sıfıra aldığında sınıflar aynı kalsa da ortak etkinin hesaptaki payı kaybolur."
      },
      {
        "id": "deney-bagimsiz-sinif-arkadaslari",
        "title": "Bağlar yokken",
        "predict": "Korelasyon sıfırsa aynı sınıftan seçmek bu modelde varyansı ne kadar artırır?",
        "do": "Korelasyonu sıfıra al ve iki satırdaki sayıları oku.",
        "observe": "Yüz yanıt, ortalamanın varyansı bakımından yüz bağımsız yanıta denk gelir.",
        "explain": "Dört bağlantının her biri sıfır katkı yapar. Kişinin kendi payı 1 olduğu için tasarım etkisi de 1 kalır."
      },
      {
        "id": "deney-yuz-gozlemin-bilgi-karsiligi",
        "title": "Dört küçük katkı",
        "predict": "Korelasyon 0,2 olduğunda etkin büyüklük 50’nin üzerinde mi kalır?",
        "do": "Sürgüyü 0,2’ye taşı. Dört arkadaşın paylarını topla, sonra 1 ekle.",
        "observe": "Tasarım etkisi 1,8 olur. Etkin büyüklük yaklaşık 55,56’dır.",
        "explain": "Yüzü ikiye bölersen 50 bulursun. Gerçek bölen 2’den küçük olduğu için sonuç 50’nin üstünde kaldı."
      },
      {
        "id": "deney-ayni-yaniti-veren-besli",
        "title": "Her sınıftan tek ses",
        "predict": "Korelasyon 1’e çıkarsa yüz yanıttan kaçı ortalama için bağımsız bilgi sağlar?",
        "do": "Korelasyonu en yüksek ayara getir. Dört bağlantının doluluğuna ve etkin büyüklüğe bak.",
        "observe": "Yüz yanıt yerinde durur. Etkin büyüklük 20’ye düşer.",
        "explain": "Küme içindeki beş yanıt tam birlikte değişir. Bu yüzden ortalamayı sınıf başına tek değerle hesaplamak aynı varyansı verir."
      }
    ]
  },
  "wow": [
    {
      "title": "Küçük bir korelasyon",
      "body": "Her sınıftan 21 kişi dinlersen ρ = 0,05 bile tasarım etkisini 2’ye çıkarır. Bir öğrenci yirmi sınıf arkadaşıyla küçük bir ortaklık paylaşır."
    },
    {
      "title": "Hangi sayı ikiye katlandı?",
      "body": "Tasarım etkisi 4 olduğunda ortalamanın varyansı dört katına çıkar. Standart hata varyansın karekökü olduğu için yalnız iki katına çıkar."
    },
    {
      "title": "Daha çok sınıf",
      "body": "Her sınıftan bir kişi seçildiğinde m − 1 sıfır olur. Aynı sınıftan ikinci bir yanıt olmadığı için sınıf içindeki ortaklık bu hesapta yer almaz."
    }
  ],
  "worked": {
    "title": "Açık pencerenin payı",
    "prompt": "Yirmi sınıftan beşer öğrenci seçildi. Sınıf içi korelasyon 0,5 ise ortalama kaç bağımsız yanıt kadar bilgi taşır?",
    "steps": [
      "Her öğrencinin örnekte dört sınıf arkadaşı var.",
      "Desen etkisi 1 + 4 × 0,5 = 3 olur.",
      "Yüzü üçe bölerek etkin büyüklüğü bul."
    ],
    "result": "Yaklaşık 33,33 elde edersin. Bu sayı ortalamanın varyansını karşılaştırıyor. Yüz yanıtın hepsini kullandın."
  },
  "misconceptions": [
    {
      "myth": "Etkin büyüklük azalınca bazı öğrenciler çıkarılmış olur.",
      "truth": "Hesapta bütün öğrencilerin yanıtlarını kullanıyorsun. Değişen, elde ettiğin ortalamanın belirsizliğidir."
    },
    {
      "myth": "0,4 korelasyon, öğrencilerin %40’ı aynı yanıtı verdi demektir.",
      "truth": "Korelasyon iki yanıtın birlikte nasıl değiştiğini ölçer. Eşleşen yanıtların yüzdesi farklı bir ölçüdür."
    }
  ],
  "glossary": [
    {
      "term": "Küme",
      "definition": "Aynı seçim biriminde veya ortamda bir araya gelen gözlemler."
    },
    {
      "term": "Sınıf içi korelasyon",
      "definition": "Aynı kümedeki iki farklı gözlemin modeldeki korelasyonu."
    },
    {
      "term": "Tasarım etkisi",
      "definition": "İki örnekleme düzenindeki kestirim varyanslarının oranı."
    },
    {
      "term": "Örneklem",
      "definition": "Hedef topluluk hakkında bilgi edinmek için incelenen birimler."
    },
    {
      "term": "Kestirici",
      "definition": "Örneklem verisinden hedef niceliği hesaplamak için tanımlanan kural."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "body": [
      "Aynı yüz görüşmeyi daha az sayıda büyük sınıfa ya da daha çok sayıda küçük sınıfa yay. Pozitif küme içi korelasyonda her öğrencinin paylaştığı sınıf arkadaşlarının sayısı azaldıkça tasarım etkisi de azalır. Seyahat maliyeti bu istatistiksel kazancın karşısına çıkabilir."
    ],
    "topics": [
      "Küme",
      "Sınıf içi korelasyon",
      "Tasarım etkisi"
    ]
  },
  "quiz": [
    {
      "question": "Hangi durumda bu modelde desen etkisi her sınıf büyüklüğünde 1 olur?",
      "options": [
        "Yüz öğrencinin hepsi tek sınıftaysa",
        "Sınıf içi korelasyon sıfırsa",
        "Her sınıfta beş öğrenci varsa"
      ],
      "answer": 1,
      "explanation": "Korelasyon sıfırken sınıf arkadaşlarının sayısı ne olursa olsun ek terim sıfır kalır."
    },
    {
      "question": "Korelasyon sıfır iken tasarım etkisi nedir?",
      "options": [
        "Beş kat",
        "Sıfır kat",
        "Bir kat"
      ],
      "answer": 2,
      "explanation": "Sınıf içi ortak değişim sıfırda iken 1 + 4ρ değeri bire iner."
    },
    {
      "question": "Etkin büyüklüğün azalması neyi değiştirir?",
      "options": [
        "Ortalamanın belirsizliğini",
        "Görüşülen gerçek kişi sayısını",
        "Sınıf başına seçilen kişiyi"
      ],
      "answer": 0,
      "explanation": "Kişi sayısı sabittir. Aynı bilgiyi paylaşmak ortalamanın varyansını değiştirir."
    }
  ],
  "next": [
    {
      "href": "veri-ve-ornekleme.html",
      "title": "Veri ve Örnekleme",
      "why": "Sınıfları nasıl seçtiğinin örneklemin temsil gücünü nasıl etkilediğine bak."
    },
    {
      "href": "hipotez-testi-ve-guven-araligi.html",
      "title": "Hipotez Testi ve Güven Aralığı",
      "why": "Standart hatadaki artışın güven aralığına nasıl yansıdığını incele."
    }
  ],
  "sources": [
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson07",
      "title": "Penn State · Cluster sampling",
      "note": "Aynı küme içindeki birimler ve küme örneklemesi için tasarım denklemlerini sunar."
    },
    {
      "url": "https://online.stat.psu.edu/stat506/Lesson01",
      "title": "Penn State · Estimating population mean and total",
      "note": "Sonlu bir evrenden seçim ve ortalamanın örnekleme varyansını ele alır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Yüz öğrenciye aynı soruyu sormanın kaç ayrı sınıfa girdiğinle ne ilgisi var?",
    "intro": "Dersliklerin sıcaklığını öğrencilerden öğreniyorsun. Aynı odadaki beş kişinin termometreleri farklı olabilir. Yine de o odanın açık penceresi beş ölçümü birden etkiler. Peki yüz termometreyi nereye dağıtırsın?",
    "lens": "Sınıf içindeki noktalar birbirine yaklaştıkça dışarıdaki bağımsız sınıf sayısını ve etkin büyüklüğü karşılaştır.",
    "practice": "Yüz yanıtı sınıflara dağıt",
    "takeaway": "Sınıflar arası bağımsızlık ve eşit sınıf büyüklüğü varsayımıyla aynı sınıftaki yanıtların pozitif korelasyonu arttıkça ortalama için etkin örneklem küçülür."
  }
};
