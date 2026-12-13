window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["ikinin-tumleyeni"] = {
  "slug": "ikinin-tumleyeni",
  "predict": "Sağdaki üç bitin toplamından başlayınca en soldaki bit seni iki okumada hangi noktalara götürür?",
  "transfer": {
    "prompt": "Dört bitlik bir sayacı 0111 konumundan bir adım ilerletiyorsun. Aynı ışık dizisi bir ekranda 8, diğerinde −8 görünüyor. İkisi de doğru okuyabilir mi?",
    "answer": "Yeni desen 1000 olur. İşaretsiz okumada en soldaki bitin ağırlığı 8, ikinin tümleyeninde ise −8’dir. İkinci gösterimde dört bitin taşıyabildiği en büyük pozitif sayıyı aşmış olursun."
  },
  "title": "Dört Bitte İkinin Tümleyeni",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Aynı dört bit nasıl hem 13 hem −3 gösterebilir? En soldaki bitin değeri değişince sayı doğrusundaki okun ucunu izle.",
  "hook": "Dört lamba yan yana dizilmiş. Soldan birinci, ikinci ve dördüncü lambalar yanıyor. Aynı 1101 dizisini okuyan iki ekrandan biri 13, diğeri −3 gösteriyor. Lambaların hiçbirine dokunmadan bu farkı nasıl açıklarsın?",
  "bigIdea": "İlk önce sağdaki üç basamağı topla. Bu toplam her iki okumada da aynıdır. Soldaki bit 1 ise işaretsiz okumada 8 ekle, ikinin tümleyeninde 8 çıkar. Sonuçlar bu yüzden 16 birim ayrılır. Soldaki bit 0 ise iki okuma aynı sayıyı verir.",
  "story": [
    "Bir ekranda 1101 görüyorsun. Sağdan sola ilerle. Birler basamağı 1, ikiler basamağı 0, dörtler basamağı 4 katkı yapıyor. Şu ana kadar toplam 5. Bir an için soldaki lambayı kapatıp sağdaki üçünü yeniden oku.",
    "En soldaki lambayı geri aç. İşaretsiz yorumda 5’e 8 ekleyip 13 bulursun. Dört bitlik ikinin tümleyeninde aynı noktadan sekiz birim sola gidersin. Sıfıra ulaşmak için beş adım harcadıysan geriye kaç adım kaldı?"
  ],
  "core": [
    {
      "heading": "Aynı bit, ayrı ağırlık",
      "body": "Bitin değeri 0 veya 1’dir. Sayıya yaptığı katkı ise bu değerle bulunduğu basamağın ağırlığının çarpımıdır. 0100 dizisindeki tek 1’in katkısı 4, 0001 dizisindekinin katkısı 1’dir."
    },
    {
      "heading": "Dört bit hangi aralığı kapsar?",
      "body": "Dört lambayla 16 farklı desen kurabilirsin. İşaretsiz yorumda 0’dan 15’e kadar sayarsın. İkinin tümleyeninde sağdaki üç basamak 0 ile 7 arasında kalır. Soldaki bit açıksa bu aralıktan 8 çıkarırsın. Böylece −8’den −1’e kadar olan sekiz değeri de gösterebilirsin."
    },
    {
      "heading": "En büyük sayıdan sonra",
      "body": "0111’e bir ekleyince 1000 olur. İşaretsiz sayımda 7’den 8’e geçtin. Dört bitlik ikinin tümleyeninde ise 8 için yer yok. Aynı dört biti saklarsan sonuç −8 görünür. Bu, gösterim aralığını aşan toplama işlemine örnektir."
    }
  ],
  "lab": {
    "intro": "İşaretsiz değeri 7’den 8’e getir. Dört basamağın katkılarını izleyerek işaretli toplamın bir anda neden küçüldüğünü açıkla.",
    "experiments": [
      {
        "id": "deney-bit-deseninin-isaretsiz-degeri-7-isaretsiz-deger",
        "title": "Soldaki lamba kapalı",
        "predict": "0111’in iki okumada da aynı değeri vermesini bekler misin?",
        "do": "İşaretsiz değeri 7 seç. Yalnızca açık lambaların katkılarını topla.",
        "observe": "Sağdaki üç bitin katkıları 4, 2 ve 1. İki okuma da 7 verir.",
        "explain": "En soldaki bit 0. Ağırlığı +8 ya da −8 olsa da bu basamaktan gelen katkı sıfır."
      },
      {
        "id": "deney-bit-deseninin-isaretsiz-degeri-8-isaretsiz-deger",
        "title": "Yalnız sol lamba açık",
        "predict": "1000 dizisinin iki okuması arasında kaç birim vardır?",
        "do": "İşaretsiz değeri 8’e çıkar. Bir önceki denemede açık olan lambalara bak.",
        "observe": "Önceki üç lamba söner. Sol lamba yanar. İşaretsiz değer 8, ikinin tümleyenindeki değer −8 olur.",
        "explain": "0’ın sağında ve solunda sekizer birim sayarsan iki sonuç arasındaki uzaklığın 16 olduğunu görürsün."
      },
      {
        "id": "deney-bit-deseninin-isaretsiz-degeri-15-isaretsiz-deger",
        "title": "Dört lamba da açık",
        "predict": "1111’i ikinin tümleyeni olarak okuyunca neden −7 bulmazsın?",
        "do": "İşaretsiz değeri 15’e getir. Soldaki basamağın katkısıyla kalan üçünün toplamını birleştir.",
        "observe": "Sağdaki üçü 7 verir. İşaretsiz toplam 8 + 7 = 15, işaretli toplam −8 + 7 = −1 olur.",
        "explain": "Yalnızca işaret ve büyüklüğü ayrı tutan gösterimde soldaki 1 eksi işaretine, kalan üç bit 7’ye karşılık gelir. İkinin tümleyeninde sol basamağın kendi ağırlığı vardır."
      }
    ]
  },
  "wow": [
    {
      "title": "Neden artı sekiz yok?",
      "body": "Soldaki bit sıfırken toplam en çok 4 + 2 + 1 = 7 olur. Birken en küçük değer −8’dir. On altı yerden birini sıfıra ayırdığın için sekiz negatif sayıya karşılık yedi pozitif sayı vardır."
    },
    {
      "title": "Bir lamba daha ekle",
      "body": "1101’in başına 0 eklersen beş bitlik 01101’i elde edersin. Bu kez sonuç 13 olur. −3’ü korumak için soldaki 1’i kopyala. 11101’in basamakları −16 + 8 + 4 + 1 = −3 verir."
    },
    {
      "title": "Eksiyi kendin kur",
      "body": "3’ün dört bitlik karşılığı 0011. Bütün bitleri ters çevirince 1100, bir ekleyince 1101 bulursun. İki deseni topla. 0011 + 1101 = 10000 sonucunun sağdaki dört biti sıfırdır."
    }
  ],
  "worked": {
    "prompt": "İkinin tümleyeninde 1111’in değerini iki yoldan hesapla.",
    "steps": [
      "İlk yol basamakları toplamaktır. −8 + 4 + 2 + 1 = −1 elde edersin.",
      "İkinci yol işaretsiz okumadan başlar. 1111 için 15 bulursun. Sol basamak açık olduğu için 16 çıkar. 15 − 16 = −1."
    ],
    "result": "İki işlem de −1 verir. Basamak ağırlığını +8’den −8’e çevirmek, toplamdan 16 çıkarmakla aynı etkiyi yapar."
  },
  "misconceptions": [
    {
      "myth": "En soldaki bir her zaman eksi bir anlamına gelir.",
      "truth": "Bu bitte taşınan ağırlık sözcük genişliğine bağlıdır ve dört bitte eksi sekizdir."
    },
    {
      "myth": "Dört bitle artı sekiz ve eksi sekiz birlikte saklanır.",
      "truth": "Dört bit ikinin tümleyeni aralığı eksi sekizden artı yediye kadardır."
    }
  ],
  "glossary": [
    {
      "term": "Bit",
      "definition": "İki değerden birini taşıyan ikili basamak."
    },
    {
      "term": "Sözcük genişliği",
      "definition": "Bir değere ayrılan bit konumlarının sayısı."
    },
    {
      "term": "İşaretsiz yorum",
      "definition": "Bütün basamak ağırlıklarının pozitif olduğu okuma."
    },
    {
      "term": "İkinin tümleyeni",
      "definition": "En üst basamağa negatif ağırlık veren işaretli tamsayı gösterimi."
    },
    {
      "term": "Basamak ağırlığı",
      "definition": "Bir konumdaki bir bitinin toplama yaptığı katkı."
    }
  ],
  "bridge": {
    "body": "Bir dosya biçiminde dört bitlik sıcaklık farkları saklanıyorsa alıcının hangi yorumu kullanacağını belirt. En küçük ve en büyük değerleri seçerek iki okuyucunun çıktısını karşılaştır.",
    "topics": [
      "Bit",
      "Sözcük genişliği",
      "İşaretsiz yorum"
    ]
  },
  "quiz": [
    {
      "question": "Bit deseninin işaretsiz değeri → 7 işaretsiz değer. “En soldaki bit” satırında hangi değeri bulursun?",
      "options": [
        "0 birim",
        "-8 birim",
        "4 birim"
      ],
      "answer": 0,
      "explanation": "En soldaki bit sıfır olduğundan iki yorumun basamak toplamı eşittir. 0111 dizisinin işaretsiz değeri 7, dört bit ikinin tümleyeni değeri 7."
    },
    {
      "question": "Dört Bitte İkinin Tümleyeni örneğinden hangi yorum çıkarılabilir?",
      "options": [
        "Bu bitte taşınan ağırlık sözcük genişliğine bağlıdır ve dört bitte eksi sekizdir.",
        "En soldaki bir her zaman eksi bir anlamına gelir.",
        "Dört bitle artı sekiz ve eksi sekiz birlikte saklanır."
      ],
      "answer": 0,
      "explanation": "Bu bitte taşınan ağırlık sözcük genişliğine bağlıdır ve dört bitte eksi sekizdir. Burada sözcük genişliği dört bitle sabittir. Başına sıfır ya da işaret biti eklemek farklı genişlikte bir kayıt oluşturur. Taşmada programlama dilinin nasıl davrandığı bu temsil kuralından ayrıca belirlenir."
    },
    {
      "question": "Bit deseninin işaretsiz değeri → 15 işaretsiz değer. “En soldaki bit” satırında hangi değeri bulursun?",
      "options": [
        "0 birim",
        "-8 birim",
        "4 birim"
      ],
      "answer": 1,
      "explanation": "İşaret ve büyüklük gösteriminde soldaki bit işareti, kalan üç bit yediyi verir. İkinin tümleyeninde ise aynı dizinin değeri eksi birdir. 1111 dizisinin işaretsiz değeri 15, dört bit ikinin tümleyeni değeri -1."
    }
  ],
  "next": [
    {
      "href": "ikili-sabit-nokta.html",
      "title": "İkili Sabit Noktada Onda Üç",
      "why": "Ondalık sistemde tek basamakla yazılan 0,3 değerini ikili sabit noktada neden tam tutturamayız?"
    },
    {
      "href": "gray-kodu.html",
      "title": "Gray Kodunda Komşu Sayaç Durumları",
      "why": "Bir sayaç 7'den 8'e geçerken dört işaret birden değişiyor. Aynı sayıları tek bitlik geçişlerle sıralayabilir misin?"
    }
  ],
  "sources": [
    {
      "title": "Cornell · İkinin tümleyenine giriş",
      "url": "https://www.cs.cornell.edu/~tomf/notes/cps104/twoscomp.html",
      "note": "Aynı bit dizisinin işaretsiz değerini ve ikinin tümleyeni karşılığını örneklerle ayırır."
    },
    {
      "title": "Cornell · Sayı temsilleri",
      "url": "https://www.cs.cornell.edu/courses/cs3410/2026sp/notes/numbers.html",
      "note": "Sözcük genişliğine göre ikili basamakların ve işaret bitinin yorumunu verir."
    }
  ],
  "revision": "Aralık 2026"
};
