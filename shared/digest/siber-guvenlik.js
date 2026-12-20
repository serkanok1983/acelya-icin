window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["siber-guvenlik"] = {
  "slug": "siber-guvenlik",
  "title": "Siber Güvenlik: Yedeğe Ne Zaman Güvenirsin?",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 40,
  "tagline": "Konser programının üç belgesi de geri geldi. Kopyayı başka bir tarihin kaydıyla karşılaştır, eksik satırı ve eski sürümü birbirinden ayır.",
  "hook": "Üç dosya da geri geldi. Konser saati neden hâlâ yanlış? Okulun festival arşivini yedekten geri aldın. A, B ve C belgelerinin adları doğru. Ama iki kişide iki farklı program var. Hangisini kapıya asacağını belirlemek için dosya adının yanında neye bakarsın?",
  "predict": "B belgesi geri geldiğinde hangi iki işaretin uyuşmasını bekliyorsun? Sonunda üç belgeden kaçı seçtiğin kayıtla eşleşecek?",
  "transfer": {
    "prompt": "Bir çizim arşivinde bütün dosyalar son onaylı özetlerle eşleşiyor. Afişi açınca bazı harfler boş kutu çıkıyor. Bu gözlem hangi denetimin eksik kaldığını düşündürür? Bir sonraki provayı nasıl kurarsın?",
    "answer": "Dosyaların içeriği doğru görünse de kullanım sınaması tamamlanmamış. Yazı tiplerini ve program sürümünü denetlerim. Temiz bir ortamda afişi açıp bir sayfa dışarı aktarır, onaylı örnekle karşılaştırırım. Gereken ek dosyaları da yedek listesine alırım."
  },
  "bigIdea": "Bir dosyanın adını bulmak, içeriğinin doğru sürümle uyuştuğunu ve dosyanın kullanılabildiğini ayrı ayrı sınamanı gerektirir. Bir önceki günün programı hem eksiksiz hem de bugünkü etkinlik için yanlış olabilir.",
  "story": [
    "Okul orkestrasının prova gününde üç öğrenci aynı işi paylaşır. Ece açılış metnini yazar, Baran konseri programa işler, Can söyleşiyi ekler. Akşam üç belgeyi ayrı bir diske kopyalarlar. Programın o günkü hâlini ve onay saatini de öğretmenleri saklar.",
    "Ertesi sabah büyük salon boşalır. Konserin başlangıcını bir saat ileri alırlar. Baran aynı adlı dosyayı günceller. Öğretmeni ikinci sürümü onaylar. Öğleden sonra ortak klasör yanlışlıkla silinince ilk soru kaç kopya kaldığıdır. İkinci soru daha önemlidir. Son onaydan sonra yedek alınmış mıdır?",
    "Can eski dosyayı açar ve bütün satırları okur. Dünkü kayıtla kopya birebir uyuşur. Ece onay zamanını sorunca kurtarma kararları değişir. Üçü birlikte artık bir kopyaya “hazır” demeden önce hangi provaları yapacaklarını yazabilir."
  ],
  "core": [
    {
      "heading": "Kaybetmeyi göze alamadığın değişikliği bul",
      "body": "Dün akşamki kopyada konser 18.00’de. Bugün onaylanan saat 19.00. Dosya adını hiç değiştirmemiş olsan bile iki ayrı <strong>sürüm</strong> oluştu. Önce hangi değişikliği kurtarmak istediğini söyle. Ardından o değişiklikten sonra alınmış bağımsız bir yedek ara.",
      "more": "Kopya ile eşitleme arasındaki fark",
      "further": [
        "Klasörleri eşitleyen bir hizmet silme işlemini de bütün cihazlara iletebilir. Sürüm geçmişinin ne kadar süre korunduğunu ve gerekirse ayrı bir kopyaya erişebildiğini dene."
      ]
    },
    {
      "heading": "İçeriği neyle karşılaştıracaksın?",
      "body": "Üç satırlık programı gözle okuyabilirsin. Büyük bir dosya için, içeriğinden hesaplanan kısa bir değer olan <strong>kriptografik özeti</strong> karşılaştırabilirsin. Aynı yöntemle hesaplanan iki özet farklıysa içerikler farklıdır. Eşleşme, doğru sürüme ait güvenilir bir kayıtla birlikte anlam kazanır.",
      "more": "Neden bağımsız kayıt gerekir?",
      "further": [
        "Kopyayı ve onun yanındaki özeti aynı yerden aldığında ikisinin de doğru kişiden geldiğini henüz bilmiyorsun. Üzerinde anlaşılmış ayrı bir kanaldan gelen kayıt veya güvenilen anahtarla doğrulanmış imzalı bir liste, karşılaştırma için dayanak sağlar. Çizimdeki şeritler temsili."
      ]
    },
    {
      "heading": "Kim onayladı, kim görebilir?",
      "body": "Konser saati herkesçe okunabilir ama yalnızca program sorumlusu tarafından değiştirilebilmeli. <strong>Bütünlük</strong> yetkisiz değişiklikleri, <strong>gizlilik</strong> yetkisiz okumayı ilgilendirir. Bir sayısal imzayı doğru anahtarla denetlemek, onaydan sonra içeriğin değişip değişmediğini sınamana yardım eder. Bir duyuruyu imzalamak metni gizlemez."
    },
    {
      "heading": "Geri yüklemeyi prova et",
      "body": "Çalışan tek kopyanın üzerine yazmadan ayrı bir alanda dene. Beklenen dosyaları say, uygun tarihli kayıtla karşılaştır ve kullandığın programda aç. Ardından aradığın satırı oku. Erişim izni veya eksik bir yazı tipi bile içeriği doğru bir dosyanın kullanılmasını engelleyebilir.",
      "more": "İki ayrı zaman hedefi",
      "further": [
        "Son geçerli yedek dün 21.00’de, silinme bugün 09.00’da olduysa son 12 saatin değişiklikleri bu kopyada yoktur. Dosyaları yeniden kullanıma açmanın 20 dakika sürmesi başka bir ölçüdür. Biri ne kadar geriye döndüğünü, diğeri ne kadar süre hizmet veremediğini anlatır."
      ]
    }
  ],
  "lab": {
    "intro": "Dört denemede de <a href='#arsiv-provasi'>konser arşivine</a> geri dön. Her seferinde bir koşulu değiştirip neyi doğrulayabildiğini yaz.",
    "experiments": [
      {
        "id": "deney-istatistik-anahtari-bulur-periyot-vigenere-i-ele-verir",
        "title": "Tarihi sabit tut",
        "predict": "Dünkü kaydı değiştirmeden bugünkü kopyayı seçersen hangi satır ayrılır?",
        "do": "<a href='#arsiv-provasi'>Konser programında</a> dünkü kayıtla başla. Kopyayı dünden bugüne değiştir.",
        "observe": "A ve C aynı kalır. B satırında 18.00 ve 19.00 yan yana görünür.",
        "explain": "Uyuşmazlık tek başına hangi tarafın güncel olduğunu göstermez. Tarih ve onay bilgisi gerekir."
      },
      {
        "id": "deney-uzunluk-karakter-cesidi-ve-bir-tahminin-fiyati",
        "title": "Karşılaştırma kaybolursa",
        "predict": "Bağımsız kaydı kaldırmak satırları görmeni mi, sürümü doğrulamanı mı engeller?",
        "do": "Bugünkü kopyayı seç. Karşılaştırmayı “Kayıt yok” yap ve programı aç.",
        "observe": "Üç satır okunur. Kayıt olmadığından üç karşılaştırma da soru işaretiyle gösterilir.",
        "explain": "Kopyayı okuyabiliyorsun. İçeriğin onaylanan sürümle aynı olduğu henüz doğrulanmadı."
      },
      {
        "id": "deney-kolay-yon-zor-yon",
        "title": "Eksik aktarım",
        "predict": "Son satırı eksik gelen bir kopyanın saati doğru olabilir mi?",
        "do": "Bugünkü kaydı seç. Kesilen aktarımı getirip programı aç.",
        "observe": "Saat 19.00 görünüyor. A ve B eşleşiyor ama söyleşi satırı yok.",
        "explain": "Yalnız saati denetlersen eksik aktarımı kaçırırsın. Kapsamı önce tam dosya listesiyle denetle."
      },
      {
        "id": "deney-tek-bit-yarim-ozet-karekok-kadar-deneme",
        "title": "Son prova",
        "predict": "Doğru kayıt ile doğru kopya eşleşince hangi kullanım denemesi kalır?",
        "do": "Bugünkü kayıtla bugünkü kopyayı seç. Açma seçeneğini önce kapat, sonra aç.",
        "observe": "Eşleşme sayısı 3 olarak kalırken okuma denetiminin sonucu eklenir.",
        "explain": "İçerik karşılaştırması ve dosyayı kullanabilme ayrı ölçütlerdir. Gerçek bir provada ikisini de kaydet."
      }
    ]
  },
  "wow": [
    {
      "title": "Dört kopya, tek silme",
      "body": "Dört cihaz aynı klasörü eşitliyorsa birinde sildiğin dosya diğerlerinden de kalkabilir. Kopya sayısının yanında hangi işlemlerin hepsine birden ulaştığını işaretle."
    },
    {
      "title": "Yanlış saat de doğru imzalanabilir",
      "body": "Onaylayan kişi programı eski saatle imzaladıysa imza kusursuz biçimde doğrulanabilir. Onay ile bilginin doğruluğunu iki ayrı sütunda tut."
    },
    {
      "title": "Bir dakika mı, bir gece mi?",
      "body": "Bir dakikada geri yüklediğin klasörün son kopyası dün alınmış olabilir. İşlemin hızını ve geri döndüğün tarihi ayrı ayrı ölç."
    }
  ],
  "worked": {
    "title": "Üç eşleşme nasıl yanıltır?",
    "prompt": "Dünkü ve bugünkü programlar yalnız B satırında ayrılıyor. Dünkü kopyayı geri getirdin. Önce dünkü kaydı, sonra bugünkü kaydı seçersen kaç satır eşleşir?",
    "steps": [
      "Kopyayı sabit tut. Dünkü kayıtta A açılış, B 18.00, C söyleşi. Üç satır da kopyadakilerle aynı.",
      "Bugünkü kayıtta B satırı 19.00. A ve C aynı kalıyor. Bu kez üç satırın ikisi eşleşir.",
      "Şimdi aradığın sürümü söyle. Bugünkü duyuru için bugünkü onayla uyuşan kopyayı seç. Açıp B satırının gerçekten 19.00 olduğunu da oku."
    ],
    "result": "İlk karşılaştırmada üç eşleşme bulman doğruydu. Ama başka bir soruyu yanıtladın. Kopyanın dün eksiksiz olduğunu gösterdin. Bugünkü saati doğrulamak için bugünün onaylı kaydı gerekiyordu."
  },
  "misconceptions": [
    {
      "myth": "Dosya açıldıysa son sürümdür.",
      "truth": "Dünkü kopya da açılır. Hedef sürümün onay zamanını ve içerik kaydını denetle."
    },
    {
      "myth": "Bir içerik farkı, kasıtlı değişikliği kanıtlar.",
      "truth": "Yanlış tarih veya yarım aktarım da fark yaratabilir. Nedenini anlamak için sürüm ve işlem kayıtlarına dön."
    },
    {
      "myth": "Şifreli her kopya hemen kullanılabilir.",
      "truth": "Yetkili kişinin geri yükleme için gereken anahtara ve programa ulaşabildiğini de sınamalısın."
    }
  ],
  "glossary": [
    {
      "term": "Yedek",
      "definition": "Kaybolan veya bozulan içeriği geri almak için saklanan ayrı kopya."
    },
    {
      "term": "Bütünlük",
      "definition": "Bilginin izinsiz değiştirilmesine veya yok edilmesine karşı korunması."
    },
    {
      "term": "Kriptografik özet (hash)",
      "definition": "Bir içeriğin bütünlüğünü denetlerken güvenilir kayıtla karşılaştırılabilen, içerikten hesaplanan değer."
    },
    {
      "term": "Gizlilik",
      "definition": "Bilginin yalnızca yetki verilen kişilerce okunabilmesi."
    },
    {
      "term": "Erişilebilirlik",
      "definition": "Yetkili kullanıcının ihtiyacı olduğunda veriye ve hizmete ulaşabilmesi."
    },
    {
      "term": "Sayısal imza",
      "definition": "İmzalanmış içeriğin kaynağını ve bütünlüğünü güvenilen doğrulama anahtarıyla sınamaya yarayan kayıt."
    },
    {
      "term": "Geri yükleme",
      "definition": "Saklanan kopyadan veriyi hedef ortama getirip yeniden kullanıma açma süreci."
    },
    {
      "term": "Sürüm",
      "definition": "Bir dosyanın belirli bir aşamada saklanmış ve diğerlerinden ayırt edilebilen hâli."
    }
  ],
  "bridge": {
    "heading": "Arşivden yazılım sürümüne",
    "body": "Bir uygulamanın kurulum dosyasını doğrulamakla festival arşivini geri getirmek aynı iki soruyla başlar. Hangi sürümü bekliyordun? Karşılaştırma için kullandığın kayıt nereden geldi? Son adımda uygulamayı gerçekten çalıştırman gerekir.",
    "topics": [
      "Sürüm denetimi",
      "Bütünlük",
      "Geri yükleme"
    ]
  },
  "quiz": [
    {
      "question": "Saat 19.00’a alındı. Dün kaydedilmiş bir program dünün kaydıyla eksiksiz eşleşiyor. Hangi sonuca varabilirsin?",
      "options": [
        "Bugünkü saat kesinlikle doğrudur.",
        "Kopya bugünkü duyuruya hazırdır.",
        "Kopya, dünkü kayıtla uyuşuyor.",
        "Program her cihazda açılır."
      ],
      "answer": 2,
      "explanation": "Karşılaştırma hangi sürümü kapsıyorsa kanıtın da o sürümle sınırlı kalır."
    },
    {
      "question": "Onaylı kayıtla B satırı uyuşmuyor. Bu gözlemden hangisi çıkar?",
      "options": [
        "Dosya kasıtlı değiştirildi.",
        "Seçilen kayıt ve kopyada B farklıdır.",
        "Bugünkü kayıt hatalıdır.",
        "Kopyanın tamamı kayıptır."
      ],
      "answer": 1,
      "explanation": "İçerik farkını gördün. Bu farkın nasıl oluştuğunu anlamak için aktarım ve sürüm kayıtlarına bakmalısın."
    },
    {
      "question": "Her dosya geri geldi ve onaylı sürümle eşleşti. Arşivin kullanılabilirliğini doğrudan hangi adım sınar?",
      "options": [
        "Belgelerin adlarını yeniden saymak",
        "Klasöre yeni bir ad vermek",
        "Kopyayı bir kez daha çoğaltmak",
        "Belgeleri hedef uygulamada açıp beklenen çıktıyı kontrol etmek"
      ],
      "answer": 3,
      "explanation": "Kullanım denemesi, eksik yazı tipi veya izin gibi dosya sayımında görünmeyen sorunları da ortaya çıkarabilir."
    }
  ],
  "next": [
    {
      "href": "yazilim-muhendisligi.html",
      "title": "Yazılım mühendisliği",
      "why": "İki sürümün ayrıldığı yeri bulup doğru davranışı sınamak için bir test seç."
    },
    {
      "href": "isletim-sistemleri-ve-linux.html",
      "title": "İşletim sistemleri",
      "why": "Veriye ulaşmak için işletim sisteminin paylaştırdığı kaynakları incele."
    },
    {
      "href": "internet-ve-ag-teknolojileri.html",
      "title": "İnternet ve ağ teknolojileri",
      "why": "Ağın taşıdığı parçalar eksik geldiğinde teslimin nasıl tamamlandığını izle."
    }
  ],
  "sources": [
    {
      "title": "NIST · Veri bütünlüğü ve kurtarma",
      "url": "https://www.nist.gov/publications/data-integrity-recovering-ransomware-and-other-destructive-events",
      "note": "Geri alınan veriye güvenebilmek için hangi kayıtların ve hangi sınamaların gerekli olduğunu inceler."
    },
    {
      "title": "NIST · Siber güvenlik çerçevesi",
      "url": "https://www.nist.gov/cyberframework",
      "note": "Koruma, olaylara yanıt verme ve kurtarma arasındaki ilişkiyi daha geniş bir çerçevede ele alır."
    },
    {
      "title": "MDN · İçerikten özet hesaplama",
      "url": "https://developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest",
      "note": "Tarayıcıdaki özet işlevinin aldığı veriyi ve ürettiği çıktıyı açıklar."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "Üç dosya da geri geldi. Konser saati neden hâlâ yanlış?",
    "intro": "Okulun festival arşivini yedekten geri aldın. A, B ve C belgelerinin adları doğru. Ama iki kişide iki farklı program var. Hangisini kapıya asacağını belirlemek için dosya adının yanında neye bakarsın?",
    "lens": "Her satırda soldaki bağımsız kayıtla sağdaki kopyayı izle. Dosya gelince hemen bir karar çıkıyor mu? Ortadaki dosyanın doğrulandığı anı bul.",
    "practice": "Yedeği boş bir klasörde dene",
    "takeaway": "Önce hangi sürümü istediğini belirle. Kopyayı bağımsız, güvenilir bir kayıtla karşılaştır ve açıp kullanmayı dene. Dünkü dosyayı kusursuz geri getirmek bugünkü konser saatini doğrulamaya yetmez."
  },
  "moments": {
    "Arşivle aynı içerik": {
      "at": 630,
      "question": "B dosyasını gördüğün an ile B için karar verildiği an arasında hangi kontrol yapılıyor?",
      "description": "Önce kopya çalışma alanına geliyor. Ardından içerik işareti güvenilir kayıtla karşılaştırılıyor. Dosya adının görünmesi bu karşılaştırmanın yerini tutmaz."
    },
    "İçeriği farklı kopya": {
      "at": 670,
      "question": "B satırındaki iki işaret neden farklı? Yalnız bu kareye bakarak değişikliğin sebebini söyleyebilir misin?",
      "description": "B’nin içeriği beklenen kayıttan farklı. Yanlış sürüm seçimi ve eksik aktarım gibi olasılıkları ayırmak için zaman ve işlem kayıtlarını incelemek gerekir."
    }
  }
};
