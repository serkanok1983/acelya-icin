window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["arsiv-fonu-ve-koken"] = {
  "slug": "arsiv-fonu-ve-koken",
  "title": "Arşiv Fonunda Belgenin Kökeni",
  "field": "Tarih ve Toplum",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir yazının kurumlar arasında bıraktığı kayıtları dosyalarına göre ayırıyor.",
  "hook": "Aynı mektup iki ayrı haber sayılır mı? Bir taşkının izini sürerken bir belediye dosyasında ve bir değirmencinin defterinde aynı cümleye rastladın. İki belge bulduğundan eminsin. Peki kaç kişi sana taşkını anlatıyor?",
  "predict": "Sağdaki kayıtta hangi sözcük ya da numara onun hangi işlem için tutulduğunu ele veriyor?",
  "transfer": {
    "prompt": "Bir yerel haber üç gazetede sözcüğü sözcüğüne aynı. Üç bağımsız haber olduğu sonucunu nasıl sınarsın?",
    "answer": "İmzaları, ajans bilgisini ve yayımlanma zamanlarını karşılaştırırım. Üçü de aynı ajans metnini almış olabilir. Bağımsızlık için haberin nasıl toplandığını araştırırım."
  },
  "bigIdea": "Bir arşiv belgesini onu üreten ya da iş yaparken biriktiren kişi ve kurumla birlikte oku. Farklı fonlarda karşılaştığın kayıtlar aynı mektubun gönderilişini ve teslim alınışını anlatabilir.",
  "story": [
    "Bir kasabada derenin taşmasına ilişkin dosya hazırlıyorsun. Evrakların hepsi aynı konuya değiniyor ama her evrakın üreticisi, muhatabı ve saklanma yolu farklı. Konu bakımından kullanışlı bir seçki yapmak ile üretici kurumun dosya düzenini yeniden kurmak birbirinden farklı araştırma kararlarıdır.",
    "“14 Mart / Değirmenci belediyeye yazdı: “Su taşları örttü.” / Gelen 18” “14 Mart / Belediye başkanına gönderilen mektubun sureti / Giden 5” Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
  ],
  "core": [
    {
      "heading": "Bir mektubun yolculuğu",
      "body": "Değirmenci yazdığı mektubun bir örneğini saklıyor. Belediye eline ulaşan aslına bir sıra numarası veriyor. Dosyalara tarih sırasıyla bakarsan tek bir yazışmayı görürsün. Dosyaları kurumlarına göre ayırırsan kimin gönderdiğini, kimin teslim aldığını da görürsün."
    },
    {
      "heading": "Arşiv fonu",
      "body": "Bir kurum veya kişinin etkinliği sırasında oluşan ve biriken belgelerin bütünü. Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir. Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır."
    },
    {
      "heading": "Provenans",
      "body": "Belgenin hangi üreticinin faaliyetlerinden kaynaklandığına ilişkin bağ. Suretin dayandığı ileti ile gelen evraktaki ileti aynı olabilir. İki dosyada bulunması iki ayrı taşkın ihbarı anlamına gelmez. Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar."
    },
    {
      "heading": "Suret",
      "body": "Bir belgenin içeriğini yeniden aktaran kopya. Aynı işlem doğrulanırsa kopyalar ayrı arşiv bağlamlarında yaşamaya devam eder. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    }
  ],
  "lab": {
    "intro": "Dar bir su yolundan taşkın ihbarı gelmiş. Gelen ve giden evrakı ayır, ardından sayıların neyin sırasını verdiğini açıkla.",
    "experiments": [
      {
        "title": "Mektup kimin dosyasında?",
        "predict": "Mektubu yazanla ona gelen numarası veren aynı kişi mi?",
        "do": "Belediyenin gelen evrakını aç. Yazar ile kayıt sahibini iki ayrı satıra yaz.",
        "observe": "Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir.",
        "explain": "Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır.",
        "id": "deney-belediyenin-gelen-evraki-ilk-okuma"
      },
      {
        "title": "Gönderende kalan iz",
        "predict": "Değirmende saklanan suret ikinci bir ihbar olduğunu gösterir mi?",
        "do": "Değirmenin giden evrakını aç. Tarih ile konuyu belediyedeki kayıtla karşılaştır.",
        "observe": "Suretin dayandığı ileti ile gelen evraktaki ileti aynı olabilir. İki dosyada bulunması iki ayrı taşkın ihbarı anlamına gelmez.",
        "explain": "Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar.",
        "id": "deney-degirmenin-giden-evraki-karsilastirma"
      },
      {
        "title": "İki defterin sayacı",
        "predict": "Gelen 18 ile Giden 5 arasındaki fark kaç yazının eksik olduğunu söyler mi?",
        "do": "Numaraları veren iki kurumun işlemlerini yaz. Metindeki tarih ve muhatabı bu numaralardan ayrı karşılaştır.",
        "observe": "Gelen ve giden sıraları ayrı dizilerdir. Bir mektubun karşılıklı kayıtları farklı sıra numaraları alabilir.",
        "explain": "Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir.",
        "id": "deney-suret-sinir"
      }
    ]
  },
  "wow": [
    {
      "title": "Belediyenin gelen evrakı",
      "body": "Mektubu değirmenci yazmış, belediye gelen evrak dizisine almıştır. İki rol aynı kişiye ait değildir. Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır."
    },
    {
      "title": "Değirmenin giden evrakı",
      "body": "Suretin dayandığı ileti ile gelen evraktaki ileti aynı olabilir. İki dosyada bulunması iki ayrı taşkın ihbarı anlamına gelmez. Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar."
    },
    {
      "title": "Sonucun sınırı",
      "body": "Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    }
  ],
  "worked": {
    "title": "Üç izden bir iletiye",
    "prompt": "Bir okulun giden yazılarında 7, ilçenin gelen evrakında 41, ilçenin fihristinde de 41 numara var. Neyi sayarsın?",
    "steps": [
      "Fihristteki 41, ilçenin gelen kaydına gönderir. İkisini aynı işlemle ilişkilendir.",
      "Okulun suretindeki alıcıyı, tarihi ve metni ilçedeki mektupla karşılaştır."
    ],
    "result": "Üç kayıt tek bir iletiye ait olabilir. İletinin içeriğini doğrulayan ikinci bir tanık arıyorsan bu kayıtların dışına çıkmalısın."
  },
  "misconceptions": [
    {
      "myth": "Saklayan kurumun bütün belgeleri yazdığını varsaymak.",
      "truth": "Gelen sıra numarası bu belgenin belediyedeki işleme girişini izlemeye yarar. Dosyanın saklandığı yerden yazarı çıkarmak yanıltır. Belge sayısını iki, doğrulanmış ödeme olayını bir olarak kaydet."
    },
    {
      "myth": "İki dosyada geçen her olayın iki kez gerçekleştiğini söylemek.",
      "truth": "Aynı iletişim olayı iki ayrı kurumun çalışma izini bırakabilir. Fonları koruyup belgeler arasında bağlantı kurmak bu iki bilgiyi birlikte saklar. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    }
  ],
  "glossary": [
    {
      "term": "Fon",
      "definition": "Bir kurum veya kişinin etkinliği sırasında oluşan ve biriken belgelerin bütünü."
    },
    {
      "term": "Provenans",
      "definition": "Belgenin hangi üreticinin faaliyetlerinden kaynaklandığına ilişkin bağ."
    },
    {
      "term": "Suret",
      "definition": "Bir belgenin içeriğini yeniden aktaran kopya."
    },
    {
      "term": "Kaynak bağlamı",
      "definition": "Bir kaydın üretildiği zaman, yer, amaç ve kullanım ilişkileri."
    },
    {
      "term": "Doğrulama",
      "definition": "Bir iddiayı ondan bağımsız olabilecek başka bir kayıt üzerinden sınama."
    }
  ],
  "bridge": {
    "heading": "Üniversiteye köprü",
    "topics": [
      "Fon",
      "Provenans",
      "Suret"
    ],
    "body": [
      "“Arşiv Fonunda Belgenin Kökeni” üzerine bir incelemede şu soruyu yeni bir örneğe taşı: İki kurumdan gelen birer kopya aynı fatura numarasını ve bedeli taşıyor. Bunları gelir toplamında nasıl sayarsın? Aynı işlem doğrulanırsa kopyalar ayrı arşiv bağlamlarında yaşamaya devam eder. Suret ile asıl arasında sözcük farkı bulunabilir. Tarih ve muhatap eşleşse bile metni, kayıt numarasını ve dosya ilişkisini inceleyerek eşlemeyi güçlendir."
    ]
  },
  "quiz": [
    {
      "question": "İlçenin fihristindeki “Gelen 41” seni nereye yönlendirir?",
      "answer": 1,
      "options": [
        "Okulun giden yazılarına",
        "Aynı ilçenin gelen evrak dizisine",
        "41. tanığın ifadesine"
      ],
      "explanation": "Numara verildiği dizi içinde anlam kazanır. Okulun ayrı bir giden yazılar dizisi vardır."
    },
    {
      "question": "“Taşkın” başlığı altında toplanan mektupların kökenini araştırıyorsun. İlk sorun hangisi?",
      "answer": 2,
      "options": [
        "Kaç kez su sözcüğü geçiyor?",
        "Hangi yazı daha uzun?",
        "Bunları hangi kurum hangi işi yaparken biriktirdi?"
      ],
      "explanation": "Arşiv fonunu kuran ilişki, konu benzerliğinin ötesinde belgeleri biriktiren kişi ya da kurumun faaliyetidir."
    },
    {
      "question": "İki kurumdan gelen birer kopya aynı fatura numarasını ve bedeli taşıyor. Bunları gelir toplamında nasıl sayarsın?",
      "options": [
        "Belge sayısını iki, doğrulanmış ödeme olayını bir olarak kaydet.",
        "İki dosyada geçen her olayın iki kez gerçekleştiğini söylemek.",
        "Saklayan kurumun bütün belgeleri yazdığını varsaymak."
      ],
      "answer": 0,
      "explanation": "Numara, bedel ve tarafları birlikte karşılaştırarak iki parçanın aynı işleme ait olup olmadığını denetle. Aynı işlem doğrulanırsa kopyalar ayrı arşiv bağlamlarında yaşamaya devam eder."
    }
  ],
  "next": [
    {
      "href": "tarihsel-veri-ve-haritalar.html",
      "title": "Tarihsel Veri ve Haritalar",
      "why": "Bir tarihsel kaydın ölçüm ve yer seçimiyle ilişkisini araştır."
    },
    {
      "href": "arkeoloji-ve-tarihleme.html",
      "title": "Arkeoloji ve Tarihleme",
      "why": "Belgenin tarihlendirilmesini maddi buluntunun bağlamıyla karşılaştır."
    }
  ],
  "sources": [
    {
      "title": "Society of American Archivists · Provenance",
      "url": "https://dictionary.archivists.org/entry/provenance.html",
      "note": "Üretici ve aidiyet bağını arşivcilik terimleri üzerinden incele."
    },
    {
      "title": "Society of American Archivists · Original order",
      "url": "https://dictionary.archivists.org/entry/original-order.html",
      "note": "Belgelerin üretim sürecindeki sırasının neyi koruduğunu araştır."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Aynı mektup iki ayrı haber sayılır mı?",
    "intro": "Bir taşkının izini sürerken bir belediye dosyasında ve bir değirmencinin defterinde aynı cümleye rastladın. İki belge bulduğundan eminsin. Peki kaç kişi sana taşkını anlatıyor?",
    "lens": "Sağ kartta yazan numarayı oku. Bu numarayı sol karttaki kurum mu vermiş, yoksa değirmenin kendi defterinden mi alınmış?",
    "takeaway": "Yazarın kimliği, kaydı tutan kurum ve bilginin ilk kaynağı ayrı ayrı araştırılır. Aynı ileti yol boyunca birden çok iz bırakabilir.",
    "practice": "İki belgeyi tutan kurumları ayır"
  },
  "moments": {
    "Gönderenin sureti": {
      "at": 880,
      "question": "Giden numarasını hangi taraf vermiş?",
      "description": "Değirmendeki sureti belediyeye ulaşan yazıyla karşılaştır."
    },
    "Alıcının ikinci fişi": {
      "at": 880,
      "question": "Gelen 18 numarası neden iki kez görünüyor?",
      "description": "Fihristin bağlı olduğu diziyi iki kayıttaki numaradan bul."
    }
  }
};
