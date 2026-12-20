window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["metin-zemin-karsitligi"] = {
  "predict": "Büyük metin koşuluna geçince aynı iki gri kodundan hangileri eşiğin üzerinde kalır?",
  "transfer": {
    "prompt": "Yazı ile zeminin rengini yer değiştirirsen ölçülen oran değişir mi?",
    "answer": "Hayır. Açık olan rengi yine paya, koyu olanı paydaya koyarsın. 4,2 aynı kalır. Okuma deneyimi değişse de bu hesap aynı iki renge aynı oranı verir."
  },
  "slug": "metin-zemin-karsitligi",
  "title": "Beyaz Zeminde Gri Metnin Karşıtlığı",
  "field": "Bilgisayar Bilimi",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir griyi tek kod aç. Karşıtlık oranını üç ondalıkla gör. Aynı iki renk için metin boyutunun hangi kararı değiştirdiğini bul.",
  "moments": {
    "Normal metin": {
      "at": 500,
      "question": "İkisi de tek ondalıkta 4,5 görünüyor. Karar vermek için hangi basamaklara bakman gerekti?",
      "description": "118 ve 119 kodlarının oranları yaklaşık 4,542 ile 4,478. Eşik 4,5."
    },
    "Büyük metin": {
      "at": 500,
      "question": "Metni büyütünce ölçülen iki sayıdan hangisi değişti? Kararı değiştiren ölçütü nasıl buldun?",
      "description": "Oranlar yaklaşık 4,542 ile 4,478. Büyük metin eşiği 3."
    }
  },
  "hook": "İkisi de 4,5 görünen iki oran nasıl farklı kararlar verebilir? Bir sergi afişinin açıklamasını beyaz zeminde gri yazıyorsun. Tasarım programında birbirine çok yakın iki tonun karşıtlık değeri tek ondalıkla gösteriliyor. Ekranda aynı sayıyı görmek ikisini de seçebileceğin anlamına gelir mi?",
  "bigIdea": "Beyaz zemin üzerinde gri açıldıkça yazının <strong>karşıtlık oranı</strong> düşer. Eşikle karşılaştırırken yuvarlamadan önceki değeri kullan. Gösterimde kaybolan küçük bir fark kararı değiştirebilir.",
  "story": [
    "Bir müze levhasının başlığını ve açıklamasını aynı griyle basmak istiyorsun. Önce beyaz zemine iki örnek yerleştiriyorsun. Birinde kırmızı, yeşil ve mavi kanalların üçü de 118. Diğerinde üçü de 119. Gözle seçmesi zor olan bu fark, sayısal bir sınırın iki yanına düşebilir.",
    "Ölçümde renk çiftiyle yazı boyutunu ayrı tut. Yazıyı büyütürsen kodlar ve bu kodlardan hesaplanan oran yerinde kalır. Değişen, o metin için kullanacağın alt sınırdır. Animasyondaki yazılar karşılaştırma için büyütülmüş örnekler. Gerçek bir sayfada metnin boyutunu ve kalınlığını kendi tasarımında kontrol et."
  ],
  "core": [
    {
      "heading": "Kodu ışığa çevir",
      "body": "Gri bir pikselin kırmızı, yeşil ve mavi kanalları eşittir. sRGB kodu 0’dan 255’e gider ama kodun iki katına çıkması ışığın iki katına çıktığını göstermez. Ölçüm için önce doğrusal bağıl ışıklılığı hesaplarız.",
      "more": "Kod değerinden ışıklılığa geç",
      "further": [
        "<strong>Kod değerinden ışıklılığa geç</strong> Gri 119 için üç kanal da 119. Her birini 255’e bölünce s ≈ 0,46667 olur. Bir sRGB kanalının kodu ışık miktarıyla doğrusal değişmez. Bu yüzden önce aşağıdaki dönüşümü uygula. Üç kanal eşit olduğu için dönüştürdüğün tek kanal değeri bu grinin bağıl ışıklılığı L’dir. Gri 119 için yaklaşık 0,184475 bulursun.",
        "s ≤ 0,04045 ise L = s / 12,92<br>s &gt; 0,04045 ise L = ((s + 0,055) / 1,055)<sup>2,4</sup>",
        "<strong>Pay ve payda hangi renge ait?</strong> İki ışıklılığa da 0,05 ekle. Büyük olanı küçük olana böl. Beyazın ışıklılığı 1 olduğu için pay hep 1,05’tir. Gri kodunu 118’den 119’a çıkarırsan yazı biraz daha açılır. Payda büyürken pay sabit kaldığından karşıtlık oranı küçülür.",
        "Beyaz zemin için oran = 1,05 / (L + 0,05)"
      ]
    },
    {
      "heading": "Açığı koyuya böl",
      "body": "Beyazın bağıl ışıklılığı 1, siyahınki 0’dır. Açık renkle koyu rengin ışıklılıklarına ayrı ayrı 0,05 ekle. Açık rengin değerini koyu renginkine böldüğünde aynı iki rengin oranı 1, siyahla beyazınki 21 çıkar.",
      "more": "Hangi eşiği kullanmalısın?",
      "further": [
        "<strong>Hangi eşiği kullanmalısın?</strong> WCAG 2.2’nin AA düzeyindeki en düşük karşıtlık ölçütü normal metinde en az 4,5’e 1, büyük metinde en az 3’e 1 oranını arar. Büyük metin için genel boyut sınırı 18 punto, kalın yazıda 14 puntodur. Oran tam eşikteyse ölçüt karşılanır. Eşiğin hemen altındaki bir sayıyı üste yuvarlamak ise kararı değiştirmez."
      ]
    },
    {
      "heading": "Sınırı doğru tarafta tut",
      "body": "WCAG AA kapsamında burada incelenen normal metin için en az 4,5, büyük metin için en az 3 gerekir. Renk ölçümünü geçmek tek başına rahat okuma garantisi vermez. Harf biçimi, incelik ve satır aralığı da okumayı etkiler.",
      "more": "Ayrıntıları ve ikinci örneği incele",
      "further": [
        "<strong>Ölçümün sınırını bil</strong> Bu hesap opak bir griyle düz beyaz zemini karşılaştırıyor. Saydam yazıda alttaki renk de görünen tonu etkiler. Fotoğraf üzerindeki metinde arka plan sözcük boyunca değişebilir. Böyle bir durumda tek bir beyaz zemin hesabından tüm yazı için sonuç çıkaramazsın.",
        "Normal boydaki metin beyaz zemine yazılacak. Uygun bir gri için bağıl ışıklılık en fazla kaç olabilir? 118 ve 119 arasında karar vermek için bu sınırı kullan.",
        "Karşıtlık oranı 1,05 / (L + 0,05). Bu oranın en az 4,5 olmasını istiyorsun. Payda pozitif olduğu için iki tarafı L + 0,05 ile çarpabilirsin.",
        "1,05 ≥ 4,5 × (L + 0,05) elde edersin. Her iki tarafı 4,5’e böl ve 0,05 çıkar. Üst sınır L ≤ 11/60 ≈ 0,183333 olur.",
        "Gri 118’in ışıklılığı yaklaşık 0,181164. Gri 119’unki yaklaşık 0,184475. Biri üst sınırın altında, diğeri üstünde.",
        "Beyaz üstünde bu iki tondan yalnız gri 118 normal metin eşiğini karşılar. Işıklılık için üst sınır, karşıtlık oranı için alt sınır kullandın."
      ]
    }
  ],
  "lab": {
    "intro": "Siyah ile başla. Ardından ölçümü 118 ile 119 arasındaki dar aralığa taşı.",
    "experiments": [
      {
        "title": "İki uç renk",
        "predict": "Siyah yazı ile beyaz zemin arasındaki ölçüm kaç çıkmalı?",
        "do": "Metnin gri kodunu 0 yap. Pay ve paydayı ayrı ayrı hesaplayıp ölçülen oranı kontrol et.",
        "observe": "Siyahın ışıklılığı 0, beyazınki 1. Ölçülen oran 21’e 1.",
        "explain": "Her iki değere de 0,05 eklediğin için işlem 1,05 / 0,05 olur. Bu iki uç renk en yüksek oranı verir.",
        "id": "deney-metnin-gri-kodu-0-gri-kodu"
      },
      {
        "title": "İlk komşu",
        "predict": "118 kodu normal metin eşiğinin ne kadar üstünde kalır?",
        "do": "118’i seç ve örneği sabitle. Ölçülen orandan normal metin eşiğini çıkar.",
        "observe": "Yaklaşık 4,542225’ten 4,5 çıkarınca 0,042225 kalır.",
        "explain": "Fark pozitif. Bu renk çifti normal metin için aranan en düşük karşıtlığı sağlıyor.",
        "id": "deney-metnin-gri-kodu-118-gri-kodu"
      },
      {
        "title": "Bir ton aç",
        "predict": "119’a geçince yuvarlanmış oran aynı görünse bile iki metin türü için sonuç aynı mı?",
        "do": "Sabit örneği 118’de tut ve diğerini 119 yap. İki değeri önce 4,5 ile, ardından 3 ile karşılaştır.",
        "observe": "Yeni oran yaklaşık 4,478089. Normal metinde eşik altına iniyor, büyük metinde hâlâ eşiği geçiyor.",
        "explain": "4,478089’u bir ondalık basamakla 4,5 görürsün. Tam değerle yapılan karşılaştırmada oran 4,5’ten küçüktür.",
        "id": "deney-metnin-gri-kodu-119-gri-kodu"
      }
    ]
  },
  "wow": [
    {
      "title": "İki karar, tek gösterge",
      "body": "4,542 ve 4,478 bir ondalığa yuvarlanınca aynı görünür. Bu yüzden bir ölçüm aracında yalnızca gösterilen basamakları kullanarak uygunluk kararı vermek risklidir."
    },
    {
      "title": "Açık ve koyu yer değiştirirse",
      "body": "Gri zemin üstündeki beyaz yazı için açık renk yine beyazdır. Pay ve payda aynı kalır. Renkleri yer değiştirmek ölçülen oranı korur."
    },
    {
      "title": "Kodun yarısı ışığın yarısı mı?",
      "body": "Gri 128, kod aralığının yaklaşık ortasında. Dönüşümü yapınca ışıklılığı yaklaşık 0,216 bulursun. Bir ekran kodu ile doğrusal ışık değerini birbirine karıştırma."
    }
  ],
  "worked": {
    "title": "Bir afişte iki satır",
    "prompt": "Beyaz üzerindeki yazının bağıl ışıklılığı 0,20. Aynı rengi hem büyük başlıkta hem normal açıklamada kullanabilir misin?",
    "result": "4,2 büyük metnin 3 sınırını geçer. Normal metinde 4,5 gerektiği için açıklamayı koyulaştırmak gerekir.",
    "steps": [
      "Beyaz için 1 + 0,05 = 1,05. Yazı için 0,20 + 0,05 = 0,25.",
      "Oran 1,05/0,25 = 4,2 olur."
    ]
  },
  "misconceptions": [
    {
      "myth": "4,478’i 4,5’e yuvarlamak yeterlidir.",
      "truth": "Erişilebilirlik eşiği yuvarlanmamış değerle karşılaştırılır ve bu gri sınırın altında kalır."
    },
    {
      "myth": "Eşik her metin boyunda aynıdır.",
      "truth": "Bu ölçütte normal metin ile büyük metnin alt sınırları ayrı tanımlanır."
    }
  ],
  "glossary": [
    {
      "term": "Bağıl ışıklılık",
      "definition": "Bir rengin referans beyaza göre doğrusal ışık değeri."
    },
    {
      "term": "Karşıtlık oranı",
      "definition": "İki rengin düzeltilmiş ışıklılıkları arasındaki oran."
    },
    {
      "term": "Gri kodu",
      "definition": "Üç sRGB kanalına aynı sayının yazıldığı değer."
    },
    {
      "term": "AA eşiği",
      "definition": "Bu karşılaştırmada kullanılan WCAG uygunluk düzeyinin alt sınırı."
    },
    {
      "term": "Opaklık",
      "definition": "Bir nesnenin arkasındakini örtme derecesi."
    }
  ],
  "bridge": {
    "body": "Bir tasarım sisteminde gövde ve büyük başlık renklerini değerlendirirken metnin hangi büyüklük ve kalınlık sınıfına girdiğini kaydet. Yalnız ekran görüntüsünün izlenimine dayanmak yerine bağıl ışıklılıkları hesapla.",
    "topics": [
      "Bağıl ışıklılık",
      "Karşıtlık oranı",
      "Gri kodu"
    ]
  },
  "quiz": [
    {
      "question": "Hesaplanan oran 4,498. Normal metindeki 4,5 eşiği için karar nedir?",
      "answer": 0,
      "options": [
        "Eşiğin altında",
        "Tam sınırda",
        "Eşiğin üstünde",
        "Ölçüm geçersiz"
      ],
      "explanation": "4,498 değeri 4,5’ten küçüktür. Gösterimdeki yuvarlama karara taşınmaz."
    },
    {
      "question": "Beyaz üstünde normal metin için hangi oran yeterlidir?",
      "options": [
        "4,500",
        "4,499",
        "4,490"
      ],
      "answer": 0,
      "explanation": "4,5 alt sınırdır. Eşitlik geçerlidir, hemen altındaki oranlar yeterli olmaz."
    },
    {
      "question": "Zemin beyazken gri metnin kodunu yükseltmek oranı nasıl değiştirir?",
      "options": [
        "Artırır",
        "Azaltır",
        "Aynı bırakır"
      ],
      "answer": 1,
      "explanation": "Metin beyaza yaklaşır, payda büyür. Pay değişmediği için sonuç küçülür."
    }
  ],
  "next": [
    {
      "href": "dogrusal-isik-karisimi.html",
      "title": "Griyi Işıkta ve sRGB Kodunda Karıştırmak",
      "why": "Siyahla beyazın tam ortasını isteyen iki tasarımcı neden 128 ve 188 gibi farklı gri kodları bulur?"
    },
    {
      "href": "goruntu-satir-hizasi.html",
      "title": "Bir Piksel Satırında Hizalama ve Dolgu",
      "why": "Her pikseli üç bayt olan bir resimde bir sonraki satırın adresi neden her zaman üç çarpı genişlik kadar ilerlemez?"
    }
  ],
  "sources": [
    {
      "title": "W3C · Asgari karşıtlık ölçütünün yorumu",
      "url": "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
      "note": "Normal ve büyük metnin farklı AA eşiklerini örnekler ve kararın yuvarlanmadan verileceğini açıklar."
    },
    {
      "title": "W3C · Bağıl ışıklılığın tanımı",
      "url": "https://www.w3.org/TR/WCAG22/#dfn-relative-luminance",
      "note": "sRGB kanallarından doğrusal bağıl ışıklılığa geçişteki formülü verir."
    }
  ],
  "revision": "Aralık 2026",
  "reading": {
    "question": "İkisi de 4,5 görünen iki oran nasıl farklı kararlar verebilir?",
    "intro": "Bir sergi afişinin açıklamasını beyaz zeminde gri yazıyorsun. Tasarım programında birbirine çok yakın iki tonun karşıtlık değeri tek ondalıkla gösteriliyor. Ekranda aynı sayıyı görmek ikisini de seçebileceğin anlamına gelir mi?",
    "lens": "118 ve 119 işaretlerini ayrı ayrı izle. Metin boyu değiştiğinde hareket eden çizgi ölçüm mü, karar eşiği mi?",
    "practice": "İki komşu tonu sınırda dene",
    "takeaway": "Gri kodunu ışıklılığa çevir. Ölçtüğün oranı metin türüne uygun eşikle karşılaştır. Aynı oran bir başlık için yeterli olsa da normal boydaki açıklama için yetersiz kalabilir."
  }
};
