window.ACELYA_DIGEST = window.ACELYA_DIGEST || {};
window.ACELYA_DIGEST["banzhaf-oy-gucu"] = {
  "slug": "banzhaf-oy-gucu",
  "title": "Ağırlıklı Oylamada Banzhaf Gücü",
  "field": "Mühendislik",
  "level": "Lise–Lisans",
  "minutes": 25,
  "tagline": "Bir kurulda oy kullanıp hiçbir oylamada belirleyici olamamak mümkün mü? Eşiği 6’ya getir. C’nin ağırlığını ikiden bire düşürürken alt sıradaki yeşil kutuları izle.",
  "hook": "Bir kurulda oy kullanıp hiçbir oylamada belirleyici olamamak mümkün mü? Üç temsilcinin dört, üç ve bir oyu var. Kararın geçmesi için altı oy gerekiyor. Son temsilcinin desteğini çekip vermeyi dene. Bir oyu sonucu değiştirecek kadar yakına gelebilen bir grup var mı?",
  "predict": "A, B ile C’nin oluşturduğu gruba katıldığında sonucu değiştirecek mi? A’nın toplam kaç kritik katılımı olacak?",
  "transfer": {
    "prompt": "A 4, B 3, C 1 oy taşırken eşik 5’e inerse C hangi grupta sonucu değiştirir?",
    "answer": "A tek başına dörtte kalır. C katılırsa beşe ulaşılır. B ile toplam dörtte kalır, A ile B ise zaten kazanır. Yalnız A’nın olduğu grup kritiktir."
  },
  "bigIdea": "Normalleştirilmiş Banzhaf payı, bir üyenin ret kararını kabule çevirdiği grupların sayısını bütün üyelerin kritik katılım sayıları toplamına böler. Oy sayısı tek başına bu payı belirlemez.",
  "story": [
    "Mahallede boş bir dükkânın kütüphaneye dönüşmesi oylanıyor. A dört, B üç, C iki oy taşıyor. B ile C anlaştı. Öneri için beş oy gerekiyorsa A’nın desteğini almadan karar verebiliyorlar. Kuralı bir anlığına değiştir. Kabul için artık altı oy gereksin. B ve C’nin önünde nasıl bir engel doğdu?",
    "Önce A’yı dışarıda bırak. Geriye dört olasılık kalır. Kimse desteklemiyor, yalnız B destekliyor, yalnız C destekliyor ya da B ile C birlikte destekliyor. A her gruba dört oy getiriyor. Bazı gruplarda yetmiyor, bazılarında kararı değiştiriyor, bazılarında karar zaten çıkmış oluyor. Şimdi aynı sayımı B ve C ile tekrarla."
  ],
  "core": [
    {
      "heading": "Kritik katılımın iki koşulu",
      "body": "Önce grubun üye gelmeden önceki oy sayısını yaz. Sayı eşikten küçük olmalı. Sonra yeni üyenin oylarını ekle. Eşiğe tam ulaşmak da geçerlidir. Altı oy gereken bir kurulda iki oydan altı oya çıkmak sonucu değiştirir."
    },
    {
      "heading": "Olası grupları saymak",
      "body": "A için B ve C’nin katılma olasılıklarını ayrı ayrı düşün. İki üyenin her biri var ya da yok. Dört kutu böyle oluşur. A bu kutuların kaçında sonucu değiştiriyorsa ham Banzhaf sayısı odur."
    },
    {
      "heading": "Güç payı nasıl elde edilir?",
      "body": "A üç, B bir ve C bir grupta kritikse toplam beş kritik katılım var. A’nın güç payı 3 / 5 = %60. Bu sayım her olası gruba eşit ağırlık verir. Gerçek bir toplantıda kimin kiminle oy kullanacağını ayrıca araştırman gerekir."
    },
    {
      "heading": "İki sayının arasına bak",
      "body": "Her satırdaki üye önce boş gruba, sonra diğer iki üyenin her birine, en sonunda ikisine birlikte katılıyor. Kutunun solunda önceki, sağında sonraki toplam var. Sola yazılan sayı eşiğin altındaysa ve sağdaki sayıyla eşik yakalanmış veya aşılmışsa kutu yeşile döner.",
      "more": "Bir örnek daha çöz",
      "further": [
        "<strong>Eşik altıya çıkarsa</strong>",
        "A’nın dört oyuyla kararı değiştirdiği grupları bul. B ve C’nin de kritik olduğu grupları sayarak A’nın güç payını hesapla.",
        "A tek başına dörtte kalır. B’ye katılırsa yedi, C’ye katılırsa altı, ikisine katılırsa dokuz oy olur. Üçünde de önceki toplam altının altındadır.",
        "B yalnız A’ya katıldığında karar değişir. C’nin iki oyu B ile beşe çıkar. A ile C zaten altı oydadır.",
        "C için de yalnız A’nın bulunduğu grup kritiktir. A ile B zaten yedi oy taşır.",
        "Üç sayıyı topla. 3 + 1 + 1 = 5 kritik katılım var.",
        "A’nın payı 3 / 5 = %60. B ve C’nin payı ayrı ayrı %20."
      ]
    }
  ],
  "lab": {
    "intro": "İlk denemede <a href=\"#karar-kutulari\">Hangi oy kararı çevirir?</a> alıştırmasına dön. Ardından bulduğun ilişkiyi ikinci uygulamada sına.",
    "experiments": [
      {
        "title": "Hangi oy kararı çevirir?",
        "id": "deney-karar-kutulari",
        "predict": "Bir üyenin oy hakkı olduğu hâlde ölçülen güç payı sıfır olabilir mi?",
        "do": "Eşiği 6’ya getir. C’nin ağırlığını ikiden bire düşürürken alt sıradaki yeşil kutuları izle.",
        "observe": "İki oyla C, A’nın dört oyunu altıya tamamlar. Bir oya inince son yeşil kutusu da söner.",
        "explain": "Bu hesap tüm olası grupları tarar. Kurul üyelerinin hangi sıklıkla birlikte hareket ettiğini ölçmez."
      },
      {
        "title": "Kabul için gereken oy · 4 oy",
        "predict": "Dört oy gereken kurulda A tek başına karar çıkarabilir mi?",
        "do": "Eşiği 4 yapıp bu durumu sabitle. A’nın katılabileceği dört grubu sırayla yaz.",
        "observe": "A boş grupta, yalnız B’nin ve yalnız C’nin bulunduğu gruplarda kritik. B ile C birlikte zaten beş oy taşıyor.",
        "explain": "A’nın üç kritik katılımı var. B ve C’nin birer katılımıyla birlikte beş ediyor. A’nın güç payı %60.",
        "id": "deney-kabul-icin-gereken-oy-4-oy"
      },
      {
        "title": "Kabul için gereken oy · 5 oy",
        "predict": "Kabul için beş oy gerekince üyelerin farklı oy ağırlıkları sonuçta nasıl görünür?",
        "do": "Eşiği 5’e getir. Herhangi iki üyenin toplamını ve tek tek ağırlıklarını kontrol et.",
        "observe": "Kimse tek başına beş oya ulaşamıyor. Üç olası ikilinin tamamı ise yeterli oya sahip.",
        "explain": "Bir kişi destek verirken ikinci olarak katılan herkes kararı değiştirir. Üç üyenin de iki kritik katılımı var.",
        "id": "deney-kabul-icin-gereken-oy-5-oy"
      },
      {
        "title": "Kabul için gereken oy · 8 oy",
        "predict": "Sekiz oy için üyelerden herhangi ikisi yeterli mi?",
        "do": "Eşiği 8’e çıkar. Önce en çok oyu olan ikiliyi, sonra üçlü grubu karşılaştır.",
        "observe": "En güçlü ikili yedi oyda kalıyor. Üç üye birlikte dokuz oya ulaşıyor.",
        "explain": "Her üye ancak diğer ikisi birden destekliyorsa sonucu değiştiriyor. Kritik sayılar üçü için de bir.",
        "id": "deney-kabul-icin-gereken-oy-8-oy"
      }
    ]
  },
  "wow": [
    {
      "title": "Eşitliğin iki yolu",
      "body": "Eşik 5’te her üye iki grupta, eşik 8’de bir grupta kritik. Güç payı iki durumda da üçte bir çıkıyor. Aynı paya farklı sayımlarla ulaşabilirsin."
    },
    {
      "title": "Tek oy değişince",
      "body": "B ve C destekliyorsa A’nın gelmesi toplamı beşten dokuza çıkarıyor. Bu geçiş eşik 5 iken kararı değiştirmez. Eşik 6 olduğunda aynı dört oy belirleyicidir."
    },
    {
      "title": "Boş grubun yeri",
      "body": "Henüz kimse evet dememişken A’nın gelmesiyle öneri dört oy toplar. Karar eşiği dörde indiğinde boş grubu listeden çıkarmak A’nın kritik katılımlarından birini siler."
    }
  ],
  "worked": {
    "title": "Bir oy nerede işe yarar?",
    "prompt": "A 4, B 3, C 1 oy taşıyor. Altı oy gerekiyorsa C hangi grubu kazandırır?",
    "steps": [
      "C olmadan toplam 0, 4, 3 veya 7 olabilir.",
      "Tek oyun kararı değiştirebilmesi için önce 5 oy gerekir.",
      "Bu dört toplam arasında 5 yoktur."
    ],
    "result": "C’nin kritik katılımı sıfırdır. A ve B ikişer grupta sonucu değiştirir. C’nin güç payı 0/4 olur."
  },
  "misconceptions": [
    {
      "myth": "Dört oy her eşikte üç oydan daha yüksek güç verir.",
      "truth": "Beş kotasında herhangi iki üye yeterlidir ve üç farklı ağırlık aynı kritik sayıya sahip olur."
    },
    {
      "myth": "Katılan her üye kritik sayılır.",
      "truth": "Koalisyon zaten kazanıyorsa o katılım geçiş yaratmaz."
    }
  ],
  "glossary": [
    {
      "term": "Koalisyon",
      "definition": "Bir öneriyi birlikte destekleyen katılımcılar kümesi."
    },
    {
      "term": "Kota",
      "definition": "Kararın kabul edilmesi için gereken en düşük ağırlık."
    },
    {
      "term": "Kritik katılım",
      "definition": "Kaybeden bir kümeyi kazanana dönüştüren üye eklenmesi."
    },
    {
      "term": "Normalize güç",
      "definition": "Üyenin kritik sayısının tüm kritik sayıların toplamına oranı."
    },
    {
      "term": "Ağırlıklı oy",
      "definition": "Üyelere farklı oy ağırlıkları tanıyan karar kuralı."
    }
  ],
  "bridge": {
    "body": "Bir kurulun karar eşiğini artırmadan önce küçük üyelerin kritik olduğu koalisyonları yaz. Üye sayısı ve oy payı sabitken güçteki değişimi göster.",
    "topics": [
      "Koalisyon",
      "Kota",
      "Kritik katılım"
    ]
  },
  "quiz": [
    {
      "question": "Bir üye gelmeden önce grup eşiğe tam ulaşmışsa yeni katılım nasıl sayılır?",
      "options": [
        "Kritik sayılmaz",
        "İki kez sayılır",
        "Üyenin oy sayısı kadar sayılır"
      ],
      "answer": 0,
      "explanation": "Öneri zaten kabul edilecektir. Yeni üyenin katılması kararın yönünü değiştirmez."
    },
    {
      "question": "A, B ve C’nin sırasıyla dört, üç ve iki oyu var. Eşik beş iken A’nın B ve C’ye birlikte katılmasını nasıl değerlendirirsin?",
      "options": [
        "A tek başına kazanır.",
        "A’nın katılımı kritiktir.",
        "Karar A gelmeden de kabul edilir."
      ],
      "answer": 2,
      "explanation": "B ve C’nin toplamı beş. A geldiğinde oylar artar ama karar aynı kalır."
    },
    {
      "question": "Kritik katılım sayıları 3, 1, 1 iken ilk üyenin güç payı nedir?",
      "options": [
        "%75",
        "%60",
        "%33,3"
      ],
      "answer": 1,
      "explanation": "Beş kritik katılımdan üçü ilk üyeye ait. 3 / 5 = 0,60."
    }
  ],
  "next": [
    {
      "href": "en-buyuk-kalan-yontemi.html",
      "title": "Tam Sayılı Temsilde En Büyük Kalan",
      "why": "Kotalar kesirli, sandalyeler tam sayılı olduğunda temsil toplamını nasıl korursun?"
    },
    {
      "href": "shapley-ile-maliyet-paylasimi.html",
      "title": "Ortak Maliyeti Shapley Değeriyle Paylaşmak",
      "why": "İki kütüphane tek bir depo kurarken ortak maliyeti katılma sırasından bağımsız nasıl paylaşabilir?"
    }
  ],
  "sources": [
    {
      "title": "Nebraska Üniversitesi · Banzhaf güç endeksi",
      "url": "https://mathbooks.unl.edu/Contemporary/sec-8-1-banzhaf.html",
      "note": "Kabul edilmeyen bir koalisyonu kabul sınırına taşıyan kritik seçmeni tanımlar."
    },
    {
      "title": "Princeton · Ağırlıklı oylama deneyi",
      "url": "https://web.math.princeton.edu/math_alive/Voting/Lab2/Weighted.html",
      "note": "Oy ağırlığını ve koalisyon içindeki kritik rolü değişen örneklerle karşılaştırır."
    }
  ],
  "revision": "Aralık 2026",
  "moments": {
    "5 oy": {
      "at": 350,
      "question": "A satırının son kutusunda toplam beşten dokuza çıkınca renk neden değişmedi?",
      "description": "B ve C’nin toplamı beş. A katılmadan önce eşik tutuyor. A satırında yalnızca iki kutu sarı."
    },
    "6 oy": {
      "at": 350,
      "question": "A satırının en sağındaki kutu neden bu kez belirleyici?",
      "description": "B ve C’nin beş oyu yeni eşikten küçük. A ile dokuz oya çıkınca üçüncü sarı kutu beliriyor."
    }
  },
  "reading": {
    "question": "Bir kurulda oy kullanıp hiçbir oylamada belirleyici olamamak mümkün mü?",
    "intro": "Üç temsilcinin dört, üç ve bir oyu var. Kararın geçmesi için altı oy gerekiyor. Son temsilcinin desteğini çekip vermeyi dene. Bir oyu sonucu değiştirecek kadar yakına gelebilen bir grup var mı?",
    "lens": "A’nın dört gruba sırayla katılmasını izle. A gelmeden önce eşiğe ulaşmış grupları işaretli kutularla karşılaştır.",
    "practice": "Kritik katılımları say",
    "takeaway": "Normalleştirilmiş Banzhaf payı, bir üyenin ret kararını kabule çevirdiği grupların sayısını bütün üyelerin kritik katılım sayıları toplamına böler. Oy sayısı tek başına bu payı belirlemez."
  }
};
