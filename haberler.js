/*
  HAFTALIK İK VE AI GÜNDEMİ — HABER DOSYASI
  Her hafta sadece bu dosya değişir. Yayın düzeni: her sayı Pazartesi–Pazar haftasını kapsar
  ve o haftanın pazar günü yayımlanır (CHRO ile pazartesi paylaşılır).

  ARŞİV NASIL ÇALIŞIR?
  - Tüm sayılar aşağıdaki "sayilar" listesinde durur. Yeni sayıyı listenin EN ÜSTÜNE ekle,
    eski sayıları SİLME. Site açılınca en üstteki (en yeni) sayıyı gösterir.
  - Eski sayılar sayfanın altındaki "Arşiv" bölümünde başlıklarıyla listelenir; arama ve
    konu filtresi tüm sayılarda çalışır. Her sayının kendi adresi vardır: …/#sayi-1, …/#sayi-2
  - "siradaki": henüz yayımlanmamış sayının bilgisi; arşivde "Hazırlanıyor" olarak görünür.
    Yeni sayıyı ekleyince bunu bir sonraki sayıya göre güncelle.

  Bir sayının bölümleri (bu sırayla görünür):
    ana          Haftanın ana gelişmesi: tek konu, büyük görsel, 1 dakikalık özet  (HABER)
    haberler     Haftalık gündem: 5–7 önemli gelişme                              (HABER)
                 gecenHafta: true → bir önceki haftadan dikkat çeken gelişme etiketi
    sinyal       Sektörel gözlem: haberlerin birlikte gösterdiği eğilim            (YORUM)
    veri         Sayılarla gündem: tek önemli araştırma sonucu                     (VERİ)
    sektorden    "Perakende Vitrini" bölümü: perakende ve iç giyim şirketlerinin herkese açık İK,     (HABER)
                 işveren markası, ödül ve teknoloji gelişmeleri; 0–4 madde, yorum YOK.
                 Biçim: { tarih: "YIL-AY-GÜN", sirket, tur, baslik, metin, konular: [...],
                          kazananlar?: [{ sirket, derece: "Altın"|"Gümüş"|"Bronz"|"Finalist", kategori, proje? }],
                          kaynaklar: [{ ad, url, tip }] }
                 tur: "Ödül" | "Eğitim" | "İşveren markası" | "İK teknolojisi" (kart rengi ve ikonu buna göre).
                 Ödül haberlerinde kazananları metin yerine "kazananlar" listesine yaz; aynı kategorideki kazananlar
                 sitede tek satırda, madalya renginde noktalarla görünür. Proje adı varsa "proje" alanına yaz.
                 Kural: "rakip", kıyaslama, öneri ve kendi şirketimizin adı yazılmaz.
                 Haftada haber yoksa liste boş bırakılır; o sayıda bölüm görünmez.
    etkinlikler  Yaklaşan etkinlikler: İK, eğitim, çalışan deneyimi, yapay zekâ  (TAKVİM)
                 Her etkinliğe "konular" eklenir (aşağıdaki konu anahtarlarından); sitede bu
                 etiketlerle süzülebilir. Örnek: konular: ["egitim", "ai"]

  Konu anahtarları: "ai-hr" AI in HR · "ta" Talent Acquisition · "pa" People Analytics
                    "ex" Employee Experience · "fow" Future of Work · "rapor" Rapor
  Kaynak tipi (tip): "resmi" = şirketin / kurumun kendi duyurusu, "ikinci" = bağımsız haber kaynağı
  Etkinlikler: Öncelik Türkiye'deki İK etkinliklerinde. Dünyadan yalnızca çok önemli bir etkinlik eklenir
    (tur alanı "Dünyadan · …" ile başlar).
  Etkinlik ve ödül konu anahtarları (konular): "ik" İK ve İK teknolojisi · "egitim" Eğitim ve gelişim
    "tce" Çalışan deneyimi ve bağlılık · "ai" Yapay zekâ · "liderlik" Liderlik ve kültür
    "isveren" İşveren markası · "genel" Genel iş ödülleri
  ÖDÜL TAKVİMİ (oduller): Sayılardan bağımsız, sayfanın en altındaki ayrı liste; her hafta güncellenir.
    Her ödül: ad, kurum, kapsam, bolge ("tr" = Türkiye'de düzenlenen, "dunya" = uluslararası; sitede iki sekme), aciklama, url, konular, tarihler: [{ etiket, tarih: "YIL-AY-GÜN", sonTarih: true }]
    sonTarih: true → başvuru son tarihi; en son "sonTarih" geçince ödül listeden kendiliğinden düşer.
    Tarihi açıklanmamış ödülde tarihler boş bırakılır, "durum" alanına kısa not yazılır.
    Tarihleri yalnızca ödülün resmî sayfasından yaz; açıklanmamış tarihi tahmin etme.
  Tarihler (baslangic, bitis): YIL-AY-GÜN biçiminde; sitede kalan gün buna göre hesaplanır,
    tarihi geçen etkinlik kendiliğinden gizlenir.
  kapak.gorsel: Görsel dosyasının adı; dosyayı index.html ile aynı yere yükle (her sayıya ayrı ad: kapak-sayi2.jpg …).

  yeni: İki sayı arasında çıkan gerçekten büyük bir gelişme için kullan ("Yeni" şeridi).
        Örnek: { tarih: "14 Ekim", baslik: "…", kaynak: "…", url: "https://…" }
        Liste boşsa şerit görünmez.
*/
window.BULTEN = {
  ad: "Haftalık İK ve AI Gündemi",
  aciklama: "İK teknolojileri ve yapay zekâ dünyasında bu haftanın öne çıkan gelişmeleri.",
  altBaslik: "Haftalık İK ve AI Gelişmeleri",
  hazirlayan: "Serkan Can Duman",

  kategoriler: {
    "ai-hr": { ad: "AI in HR",            ikon: "ik-ai",     renk: "mor" },
    "ta":    { ad: "Talent Acquisition",  ikon: "ta",        renk: "mavi" },
    "pa":    { ad: "People Analytics",    ikon: "analytics", renk: "yesil" },
    "ex":    { ad: "Employee Experience", ikon: "ex",        renk: "pembe" },
    "fow":   { ad: "Future of Work",      ikon: "fow",       renk: "turuncu" },
    "rapor": { ad: "Rapor",               ikon: "report",    renk: "gri" }
  },

  konular: {
    "ik":        { ad: "İK ve İK teknolojisi" },
    "egitim":    { ad: "Eğitim ve gelişim" },
    "tce":       { ad: "Çalışan deneyimi" },
    "ai":        { ad: "Yapay zekâ" },
    "liderlik":  { ad: "Liderlik ve kültür" },
    "isveren":   { ad: "İşveren markası" },
    "genel":     { ad: "Genel iş ödülleri" }
  },

  yeni: [],

  /* ÖDÜL BAŞVURU TAKVİMİ (sayılardan bağımsız; her hafta resmî sayfalardan güncellenir) */
  oduller: [
    { ad: "PERYÖN İnsana Değer Ödülleri", kurum: "PERYÖN", kapsam: "Türkiye", bolge: "tr",
      aciklama: "Türkiye İnsan Yönetimi Derneği'nin İK uygulamalarını ödüllendiren programı. Önce ön başvuru, ardından kesin başvuru dosyası teslim ediliyor; \"Değer Yaratan Uygulamalar\" kategorilerinde (Yetenek Yönetimi, Çalışan Deneyimi, Teknoloji ve İnsan, Gelişim ve Öğrenme Yönetimi gibi) jüri sunumu yapılıyor. Başvuru ücreti üyeliğe ve şirket ölçeğine göre değişiyor (ör. Değer Yaratan Uygulamalar kategorilerinde büyük şirketler için üye ücreti 84.500 TL + KDV; ayrıntılar PERYÖN'ün ödül kategorileri sayfasında). Ön başvurular 15 Aralık'a, kesin başvuru dosyası teslimi 15 Ocak 2027'ye kadar sürüyor; tören Mart 2027'de.",
      url: "https://peryon.org.tr/en_US/odul-takvimi", konular: ["ik", "tce"],
      tarihler: [
        { etiket: "Ön başvuru son tarihi", tarih: "2026-12-15" },
        { etiket: "Kesin başvuru dosyası teslimi", tarih: "2027-01-15", sonTarih: true },
        { etiket: "Jüri sunumları başlıyor (22 Mart'a kadar sürüyor)", tarih: "2027-02-15" }
      ] },
    { ad: "Orta Doğu ve Kuzey Afrika Stevie Ödülleri 2027", kurum: "Stevie Awards", bolge: "dunya", kapsam: "Bölgesel · Türkiye dahil 17 ülke",
      aciklama: "Orta Doğu ve Kuzey Afrika'daki kurumlar için Stevie programı; Türkiye başvurabilen ülkeler arasında. Başvuru ücreti alınmıyor; kazananlar ücret ödüyor (29 Ekim'den sonra yapılan başvurularda 595 dolar). Son başvuru 26 Kasım.",
      url: "https://mena.stevieawards.com/About/faq", konular: ["genel"],
      tarihler: [
        { etiket: "İndirimli ilk son tarih (geçti)", tarih: "2026-10-29" },
        { etiket: "Son başvuru", tarih: "2026-11-26", sonTarih: true },
        { etiket: "Kazananlar açıklanıyor", tarih: "2027-02-18" }
      ] },
    { ad: "Brandon Hall HCM Excellence Awards 2027", kurum: "Brandon Hall Group", bolge: "dunya", kapsam: "Dünya",
      aciklama: "2027 programının kategorileri yayımlandı; sekiz alanda toplanıyor: öğrenme ve gelişim, yetenek yönetimi, işe alım, liderlik gelişimi, İK, satış performansı, çeşitlilik, eşitlik ve kapsayıcılık, işin geleceği. Yeni kategoriler arasında \"Best Leadership Development for AI Transformation\" (yapay zekâ dönüşümü için en iyi liderlik gelişimi) var. Başvuru başına ücret 575 dolar.",
      url: "https://excellenceawards.brandonhall.com/hcm/", konular: ["egitim", "ik", "liderlik"],
      tarihler: [
        { etiket: "Başvurular açılıyor", tarih: "2027-01-04" },
        { etiket: "Son başvuru", tarih: "2027-04-09", sonTarih: true },
        { etiket: "Kazananlar açıklanıyor", tarih: "2027-08-12" }
      ] },
    { ad: "Stevie International Business Awards 2027", kurum: "Stevie Awards", bolge: "dunya", kapsam: "Dünya",
      aciklama: "Birçok alanda kategorisi olan uluslararası Stevie programı.",
      url: "https://stevieawards.com/About/Calendar", konular: ["genel"],
      tarihler: [
        { etiket: "Başvurular açılıyor", tarih: "2027-02-09" },
        { etiket: "Erken başvuru (indirimli)", tarih: "2027-04-07" },
        { etiket: "Ana son tarih (sonrası gecikme ücretli)", tarih: "2027-05-05" },
        { etiket: "Son başvuru", tarih: "2027-06-16", sonTarih: true },
        { etiket: "Kazananlar açıklanıyor", tarih: "2027-09-01" }
      ] },
    { ad: "Stevie Awards for Great Employers 2027", kurum: "Stevie Awards", bolge: "dunya", kapsam: "Dünya",
      aciklama: "İşveren olarak öne çıkan kurumları, İK ekiplerini ve uygulamalarını ödüllendiren Stevie programı.",
      url: "https://stevieawards.com/About/Calendar", konular: ["ik", "tce", "isveren"],
      tarihler: [
        { etiket: "Başvurular açılıyor", tarih: "2027-02-24" },
        { etiket: "Erken başvuru (indirimli)", tarih: "2027-04-08" },
        { etiket: "Ana son tarih (sonrası gecikme ücretli)", tarih: "2027-05-06" },
        { etiket: "Son başvuru", tarih: "2027-06-09", sonTarih: true },
        { etiket: "Kazananlar açıklanıyor", tarih: "2027-07-15" }
      ] },
    { ad: "7. Uluslararası Kadın Dostu Markalar Farkındalık Ödülleri", kurum: "Kadın Dostu Markalar Platformu", kapsam: "Türkiye", bolge: "tr",
      aciklama: "İK açısından en ilgili kategori \"Kadın İstihdamı ve İş Yaşamında Fırsat Eşitliği\"; \"Çeşitlilik, Kapsayıcılık ve İyilik Hali Uygulamaları\" kategorisi de var. Resmî sitede son başvuru günü 30 Kasım olarak duyuruluyor. Başvuru ücreti özel sektör için 45.000 TL + KDV. Ödül töreni 17 Mart 2027'de.",
      url: "https://www.kadindostumarkalar.org/organizasyonlar/farkindalik-odulleri/hakkinda", konular: ["ik", "tce"],
      tarihler: [
        { etiket: "Son başvuru", tarih: "2026-11-30", sonTarih: true },
        { etiket: "Ödül töreni", tarih: "2027-03-17" }
      ] },
    { ad: "Youth Awards (Youthall)", kurum: "Youthall", kapsam: "Türkiye", bolge: "tr",
      aciklama: "Şirketler aday olmak için başvuruyor, kazananları 18–35 yaş arası gençler oyluyor. Kategoriler arasında Perakende, Çalışan Değer Önermesi (EVP), Eğitim ve Gelişim, İşe Alım Programı, Staj programları ve İK Lideri var.",
      durum: "2027 takvimi henüz açıklanmadı. 2026'da şirket başvuruları 6 Mayıs–12 Haziran arasındaydı, tören 16 Eylül'de yapıldı.",
      url: "https://www.youthall.com/en/youth-awards/", konular: ["isveren", "egitim"], tarihler: [] },
    { ad: "TEGEP Kurumsal Akademi Ödülleri", kurum: "TEGEP", kapsam: "Türkiye", bolge: "tr",
      aciklama: "Kategoriler: En İyi Kurumsal Akademi (çalışan sayısına göre üç grup) ve En İyi Yeni Kurumsal Akademi. 2025 döneminde başvuru ücreti TEGEP üyeleri için 13.000 TL + KDV idi.",
      durum: "Yeni dönemin başvuru tarihleri henüz açıklanmadı.",
      url: "https://tegep.org/tegep-kurumsal-akademi-odulleri", konular: ["egitim"], tarihler: [] },
    { ad: "The Hammers Awards", kurum: "Pazarlamasyon", kapsam: "Türkiye", bolge: "tr",
      aciklama: "Reklamveren tarafındaki pazarlama ve iletişim ekiplerini ödüllendiren program; 2026'da altı ana grupta 103 alt kategori vardı. 2026 kategori gruplarında (sosyal sorumluluk ve sürdürülebilirlik, teknoloji ve veri, marka deneyimi, yapay zekâ ve trendler, strateji gibi) ayrı bir İK kategorisi yoktu; işveren markası projeleri için yeni dönem kategori listesi kontrol edilmeli.",
      durum: "2027 takvimi henüz açıklanmadı. 2026 töreni 13 Ekim'de yapıldı.",
      url: "https://thehammersawards.com/", konular: ["isveren"], tarihler: [] }
  ],

  siradaki: { no: 9, donem: "14–20 Aralık 2026", yayin: "20 Aralık Pazar" },

  sayilar: [
    {
      no: 8,
      donem: "7–13 Aralık 2026",
      yayin: "13 Aralık 2026",
      sonraki: "20 Aralık Pazar",
      okuma: 4,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "fow", tarih: "9 Aralık", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "EY: Çalışanların %95'i işte yapay zekâ kullanıyor, ama işin yapay zekâya göre yeniden düzenlendiğini görenler %35",
        ozet: "EY'nin 9 Aralık'ta yayımladığı 2026 Work Reimagined (İşi Yeniden Düşünmek) araştırmasına göre 70'ten fazla ülkede ve 19 sektörde ankete katılan 21.500 çalışanın %95'i işte yapay zekâ kullanıyor; her gün kullananların oranı %68'e çıktı. Buna karşın iş akışlarının yapay zekâyla birlikte yeniden tasarlandığını gören çalışanlar %35'te kalıyor. Çalışanların %58'i, yapay zekâ ajanlarının yaptığı işi kontrol etmenin, işi kendilerinin yapmasından daha fazla çaba gerektirdiğini düşünüyor.",
        bolumler: [
          { baslik: "Neler açıklandı?", maddeler: [
            "İşte yapay zekâ kullananların oranı 2024'te %75'ti; her gün kullananlar aynı dönemde %23'ten %68'e çıktı.",
            "Çalışanların %63'ü, yapay zekânın tam değerini görebilmek için kurumlarının iş yapış biçimini hâlâ yeniden tasarlaması gerektiğini söylüyor. Kurumunun yapay zekâ vizyonunu ve stratejisini anladığını söyleyenler %46.",
            "Çalışanların %69'u yapay zekâ kullanımında kota ya da maliyet sınırlarıyla karşılaşıyor. %68'i sürekli yapay zekâ eğitimine ihtiyaç olduğunu kabul ediyor, ancak buna düzenli olarak yeterli zaman bulabilenler %50.",
            "Mevcut becerilerinin üç yıl sonra da geçerli olacağına güvenenlerin oranı 2025'teki %76'dan %70'e indi."
          ]},
          { baslik: "Destek alanla almayan arasındaki fark", maddeler: [
            "EY, kurumundan en çok destek aldığını söyleyen çalışanları (en üstteki %18) en az destek alanlarla (en alttaki %19) karşılaştırdı. Yapay zekânın etkinliğini artırdığını söyleyenler ilk grupta %90, ikinci grupta %45.",
            "En çok destek alan grubun %85'i de son 12 ayda en az bir riskli yapay zekâ davranışında bulunduğunu söylüyor (ör. iş için kişisel yapay zekâ hesabı kullanmak)."
          ]},
          { baslik: "Önceki sayılarla bağlantı", maddeler: [
            "Bu bültenin 7. sayısında PERYÖN ve CBOT'un Türkiye araştırmasında çalışanların kurumlarında en çok net yapay zekâ politikalarının, eğitimin ve yapay zekâya uygun iş tasarımının eksikliğini hissettiğini yazmıştık. EY'nin 70'ten fazla ülkeyi kapsayan verisi de aynı yöne işaret ediyor: kullanım neredeyse herkese yayılmış, ama işin kendisini yeniden düzenlenmiş görenler üçte birin biraz üzerinde."
          ]},
          { baslik: "Dikkat edilecek noktalar", maddeler: [
            "Rakamlar çalışanların kendi beyanına dayanıyor; ölçülmüş verimlilik değil.",
            "Araştırmayı danışmanlık hizmeti veren EY yaptı. The Register, iş akışlarını yeniden tasarlama işinin danışmanlık şirketleri için yeni bir gelir kaynağı olabileceğine dikkat çekiyor.",
            "Basın bülteninde ülke ya da sektör kırılımı yer almıyor."
          ]}
        ],
        not: "Yapay zekâ ajanı: Kendisine verilen bir görevi birkaç adımda, kısmen kendi başına yürüten yapay zekâ yazılımı. İş akışını yeniden tasarlamak: Yapay zekâyı mevcut işin üstüne eklemek yerine işin adımlarını, rolleri ve kimin neyi kontrol edeceğini yapay zekâya göre baştan düzenlemek.",
        kapak: { gorsel: "kapak-sayi8.jpg", gorselAciklama: "Mercan rengi bir başlangıç kutusundan çıkan, kesikli ve kıvrımlı bir çizgiyle birbirine bağlanmış dört beyaz iş kartı; her kartın köşesinde mor bir yapay zekâ yıldızı. Kartların üstünde büyüteç tutan sade bir insan figürü bir kartı kontrol ediyor; son karttan çıkan düz yeşil bir ok, onay işaretli mavi bir kutuya uzanıyor" },
        kaynaklar: [
          { ad: "EY · Basın bülteni", url: "https://www.ey.com/en_gl/newsroom/2026/12/ey-study-finds-ai-is-everywhere-but-value-is-lost-where-work-hasnt-been-redesigned", tip: "resmi" },
          { ad: "EY · Work Reimagined araştırma sayfası", url: "https://www.ey.com/en_gl/insights/workforce/work-reimagined-survey", tip: "resmi" },
          { ad: "The Register · Haber", url: "https://www.theregister.com/ai-and-ml/2026/12/09/most-workers-say-babysitting-ai-agents-is-more-hassle-than-just-doing-the-job/5315621", tip: "ikinci" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM */
      haberler: [
        {
          id: "h1", kategori: "fow", tarih: "9 Aralık", tur: "Düzenleme · Türkiye",
          baslik: "Asgari Ücret Tespit Komisyonu ilk toplantısını TÜRK-İŞ katılmadan yaptı; ikinci toplantı 15 Aralık'ta",
          ozet: "2027'de uygulanacak asgari ücreti belirleyecek komisyon, ilk toplantısını 9 Aralık'ta Çalışma ve Sosyal Güvenlik Bakanlığı'nda hükümet ve işveren temsilcileriyle yaptı. İşçi tarafını temsil eden TÜRK-İŞ, komisyonun yapısına itiraz ederek toplantıya katılmadı; TÜRK-İŞ Genel Başkanı 2027 için net 46 bin liralık talebini açıkladı. Komisyonun ikinci toplantısı 15 Aralık Salı günü Bakanlıkta yapılacak.",
          ek: "Milliyet Uzmanpara'nın haberine göre TÜRK-İŞ, işçi tarafı karşı çıksa bile asgari ücretin hükümet ve işveren temsilcilerinin oylarıyla belirlenebilmesine itiraz ediyor ve bu yapı değişmedikçe toplantılara katılmayacağını söylüyor; temmuzda altı aylık enflasyon kadar ara zam da talep ediyor. Çalışma ve Sosyal Güvenlik Bakanı, 46 bin lira sorulduğunda \"Rakam yok\" yanıtını verdi. Medyascope'un haberine göre Bakan hedefin, çalışanların beklentilerini ve işverenlerin koşullarını gözeten \"optimal nokta\" olduğunu söyledi; karara kadar yaklaşık dört toplantı yapılması, yeni asgari ücretin 31 Aralık'a kadar belirlenip 1 Ocak 2027'de yürürlüğe girmesi bekleniyor.",
          kaynaklar: [
            { ad: "Medyascope · Haber", url: "https://medyascope.tv/2026/12/09/asgari-ucret-tespit-komisyonunun-ilk-toplantisi-tamamlandi-ikincisi-15-aralikta/", tip: "ikinci" },
            { ad: "Milliyet Uzmanpara · Haber", url: "https://uzmanpara.milliyet.com.tr/uzmanpara/asgari-ucret-icin-isciden-46-bin-tl-ve-ara-zam-talebi-7718345", tip: "ikinci" },
            { ad: "Ekonomi Gazetesi · Haber (AA)", url: "https://www.ekonomigazetesi.com/ekonomi/asgari-ucret-tespit-komisyonunun-2-toplantisi-15-aralikta-94134", tip: "ikinci" }
          ]
        },
        {
          id: "h2", kategori: "ta", tarih: "10 Aralık", tur: "Düzenleme · Türkiye",
          baslik: "Kadın, genç ve mesleki yeterlilik belgeli çalışanlar için istihdam teşviki 31 Aralık 2028'e uzatıldı",
          ozet: "TBMM'de 3 Aralık'ta kabul edilen ve 10 Aralık'ta Resmî Gazete'de yayımlanan 7599 sayılı Kanun'la, İşsizlik Sigortası Kanunu'ndaki istihdam teşvikinin süresi 31 Aralık 2025'ten 31 Aralık 2028'e uzatıldı. Teşvik, kadınları, gençleri ve mesleki yeterlilik belgesi olanları işe alan işverenlerin sigorta priminin işveren payını, çalışanın durumuna göre 6 ila 54 ay boyunca İşsizlik Sigortası Fonu'ndan karşılıyor. Çalışma ve Sosyal Güvenlik Bakanı, 2027–2029 dönemi için yaklaşık 220,5 milyar lira kaynak ayrıldığını açıkladı.",
          ek: "Cumhurbaşkanına tanınan süre uzatma yetkisinin son tarihi de 31 Aralık 2026'dan 31 Aralık 2029'a çıkarıldı; böylece teşvik gerekirse 2029 sonuna kadar uzatılabilecek.",
          kaynaklar: [
            { ad: "Para Ajansı · Haber", url: "https://paraajansi.com.tr/haber/kadin-ve-genc-istihdamina-2205-milyar-liralik-tesvik-sure-2028-sonuna-uzatildi-22232526h", tip: "ikinci" },
            { ad: "Ekonomist · Haber", url: "https://www.ekonomist.com.tr/calisma-hayati-ve-sosyal-guvenlik/istihdam-tesvikleri-2028-sonuna-kadar-uzatildi-220-5-milyar-lira-kaynak-ayrildi-81806", tip: "ikinci" }
          ]
        },
        {
          id: "h3", kategori: "rapor", tarih: "7 Aralık", tur: "Araştırma · Türkiye",
          baslik: "Yenibiriş araştırması: Çalışanlar 2027 için ortalama %42,4 zam istiyor, %30,2 bekliyor; %82,4'ü 2026'da ara zam almadı",
          ozet: "İş ilanı platformu Yenibiriş'in 7 Aralık'ta paylaşılan Maaş ve Zam Beklentileri Araştırması'na göre çalışanlar 2027'de maaşlarına ortalama %42,4 zam yapılmasını istiyor, ancak gerçekleşmesini bekledikleri artış %30,2'de kalıyor. Katılımcıların %82,4'ü 2026'da ara zam almadığını söylüyor. Maaşından memnun olmadığında %54'ü daha yüksek maaş sunan bir işe geçmeyi, %25,6'sı ikinci bir iş ya da serbest çalışma aramayı düşünebileceğini belirtiyor.",
          ek: "İkinci iş arayabileceğini söyleyenlerin oranı asgari ücretle çalışanlarda %32,4'e çıkıyor.",
          not: "Araştırmayı bir iş ilanı platformu yaptı. Haberlerde katılımcı sayısı, anketin yapıldığı tarih ve yöntem yer almıyor.",
          kaynaklar: [
            { ad: "Ticaret Gazetesi · Haber", url: "https://ticaretgazetesi.com.tr/2026/12/07/her-dort-calisandan-biri-ikinci-is-arayisina-girebilir/", tip: "ikinci" },
            { ad: "Foreks · Haber", url: "https://www.foreks.com/haber/detay/6b16819942c4cc79df1c6a85/PICNEWS/tr/calisanlarin-zam-beklentisi-12-puan-dustu-her-dort-calisandan-biri-ikinci-is-arayabilir-07-12-26/", tip: "ikinci" }
          ]
        },
        {
          id: "h4", kategori: "ai-hr", tarih: "8 Aralık", tur: "Araştırma",
          baslik: "McLean & Company: Yapay zekâ İK'nın iş yükünü azaltmadan önce artıracak; İK'nın 2027'deki ilk önceliği yine lider geliştirme",
          ozet: "Araştırma ve danışmanlık şirketi McLean & Company'nin 8 Aralık'ta yayımladığı 2027 İK Trendleri Raporu'na göre yapay zekânın İK'nın operasyonel yükünü hafifletmesi beklense de, fonksiyon genelinde uygulandıkça iş yükü önce artacak; süreçleri gözden geçirmek, veriyi hazırlamak ve kuralları kurmak gibi ön hazırlıklar ayrı zaman ve kaynak gerektiriyor. 1.002 katılımcılı ankette lider geliştirme üst üste üçüncü yıl İK'nın ilk önceliği oldu; işe alım ve kurum kültürünü şekillendirme ikinci ve üçüncü sıraya yükseldi.",
          not: "Rapor, McLean'in kendi İK Trendleri Anketi'ne dayanıyor; tam metni üyelik gerektiriyor. Öncelik sıralaması ve ön hazırlıklarla ilgili ayrıntılar HR Dive'ın haberinden.",
          kaynaklar: [
            { ad: "McLean & Company · Rapor sayfası", url: "https://hr.mcleanco.com/research/ss/hr-trends-report-2027", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://hrdive.com/news/hr-should-expect-capacity-to-dip-as-it-implements-ai-research-says/877018", tip: "ikinci" }
          ]
        },
        {
          id: "h5", kategori: "ta", tarih: "8 Aralık", tur: "Araştırma",
          baslik: "Cielo: Büyük şirketlerin İK liderlerinin %35'i işe alımda yapay zekâyı nasıl kullandığını adaya ancak sorulursa anlatıyor",
          ozet: "İşe alım hizmetleri şirketi Cielo'nun ABD, İngiltere ve Hindistan'da 2.500 ve daha fazla çalışanı olan kurumlardan 396 İK lideriyle yaptığı ankete göre kurumların %57'si işe alımda yapay zekâyı nasıl kullandığını adaylara tam olarak açıklıyor, %35'i ise ayrıntıyı yalnızca aday sorarsa veriyor. Adayın yapay zekâ kullanımının nerede kabul edilemez bir yanıltmaya dönüştüğü konusunda ortak bir çizgi yok; en sık verilen yanıt %32 ile mülakat sırasında anlık yapay zekâ desteği. Yapay zekâ destekli aday sahtekârlığına karşı kimlik doğrulama araçlarıyla önlem aldığını söyleyenler %39.",
          not: "Anketi işe alım hizmeti satan bir şirket, Researchscape International ile birlikte 14 Temmuz–1 Eylül 2026'da yaptı. Katılımcılar rastgele seçilmediği için hata payı verilmiyor; sonuçlar sahtekârlığın gerçek yaygınlığını değil, liderlerin görüşlerini yansıtıyor.",
          kaynaklar: [
            { ad: "Cielo · Araştırma", url: "https://www.cielotalent.com/resources/research/talent-benchmark-4-signals-of-the-trust-gap/", tip: "resmi" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Ocak'a girerken ücret masası",
        ingilizce: "Pay Pressure Heading into January",
        metin: "Bu haftanın üç Türkiye haberi aynı takvime bakıyor: Ocak 2027. Asgari ücret görüşmeleri işçi tarafı masada olmadan başladı ve kararın ay sonuna kadar çıkması bekleniyor. Aynı hafta yayımlanan zam beklentisi araştırmasında çalışanların istediği ile bekledikleri arasında belirgin bir fark var; bu yıl ara zam almayanlar çoğunlukta ve maaşından memnun olmayan çalışanların önemli bir kısmı iş değiştirmeyi ya da ek gelir aramayı düşünebileceğini söylüyor. Ek gelir arayışı asgari ücretle çalışanlarda daha belirgin. Maliyet tarafında ise kadın ve genç çalışan istihdamına verilen prim desteğinin üç yıl daha sürecek olması, işe alımın işverene maliyetini etkileyen ve önceden bilinen bir kalem hâline geldi. Birlikte okunduğunda bu haberler, ocakta yürürlüğe girecek ücretin yalnızca bordro tutarını değil, aynı dönemde çalışanın kalma ya da ayrılma kararını da etkileyebileceğini gösteriyor.",
        once: { ad: "Aralık", metin: "Asgari ücret görüşülüyor; çalışanlar istedikleri ile bekledikleri zam arasındaki farkı ölçüyor." },
        sonra: { ad: "Ocak", metin: "Yeni ücret, prim desteği ve çalışanların kalma ya da ayrılma kararı aynı ayda buluşuyor." },
        dayanak: ["h1", "h2", "h3"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "pa", tarih: "8 Aralık", tur: "Araştırma",
        deger: "%54",
        baslik: "SurveyMonkey: ABD'li çalışanların %54'ü, kimliği anlaşılır endişesiyle işyeri anketlerinde yanıtlarını geri tutuyor ya da yumuşatıyor",
        metin: "Anket platformu SurveyMonkey'nin son bir yılda işyerinde anket yanıtlamış 862 ABD'li çalışanla yaptığı araştırmaya göre çalışanların %54'ü, kimliklerinin anlaşılmasından endişe ettikleri için anket yanıtlarını geri tutuyor ya da yumuşatıyor. \"Anonim\" diye etiketlenen bir işyeri anketinin gerçekten anonim olduğuna tamamen inananlar yalnızca %29. Ayrı bir soruda çalışanlar, anketin türüne göre ne kadar dürüst yanıt verdiklerini değerlendirdi (aşağıdaki karşılaştırma).",
        karsilastirma: [
          { etiket: "Anonim ankette tamamen dürüst olduğunu söyleyenler (%73)", deger: 73 },
          { etiket: "İK'nın bireysel yanıtları, yöneticinin yalnızca ekip sonucunu gördüğü ankette (%63)", deger: 63 },
          { etiket: "Anonim olmayan ankette (%57)", deger: 57 }
        ],
        orneklem: "Son bir yılda işyerinde anket yanıtlamış 862 tam ya da yarı zamanlı ABD'li çalışan (5–9 Kasım 2026; katılımcılar rastgele seçilmeyen bir çevrim içi panelden; şirketin istatistiksel modelle hesapladığı hata payı ±3,5 puan)",
        ozet: "Araştırmada öne çıkanlar:",
        maddeler: [
          "Yanıtlarını geri tutanların kimliklerinin anlaşılmasıyla ilgili en sık endişeleri: yanlış anlaşılmak (%44), yöneticinin misillemesi (%40) ve terfi ya da ücretin etkilenmesi (%32).",
          "Anonimliğin en önemli olduğu konular: uygunsuz davranış ya da haksız muamele bildirmek (%62), yönetici hakkında geri bildirim (%58) ve üst yönetim hakkındaki görüşler (%56).",
          "Çalışanlara göre kimliği en çok ele veren şeyler belirli bir sorundan ya da şikâyetten söz etmek (%49) ve rol ya da iş geçmişi (%46). Güveni artıracak adımlar arasında giriş (login) zorunluluğunun kaldırılması %50 ile ilk sırada.",
          "Çalışanların %74'ü, geri bildirimleri üzerine daha doğrudan aksiyon alınacaksa anonimliğin bir kısmından vazgeçebileceğini söylüyor.",
          "Araştırmayı anket yazılımı satan bir şirket yaptı."
        ],
        kaynaklar: [
          { ad: "SurveyMonkey · Basın bülteni", url: "https://www.surveymonkey.com/newsroom/new-surveymonkey-study-on-survey-anonymity/", tip: "resmi" },
          { ad: "HR Dive · Haber", url: "https://hrdive.com/news/employees-dont-trust-the-anonymity-of-workplace-surveys/876995", tip: "ikinci" }
        ]
      },

      /* 4b · SEKTÖRDEN (perakende ve iç giyim; herkese açık bilgi, yorum yok) */
      sektorden: [
        { tarih: "2026-11-26", sirket: "LC Waikiki", tur: "Ödül",
          baslik: "TEGEP 12. Öğrenme ve Gelişim Ödülleri'nde LC Waikiki'ye ödüller",
          metin: "TEGEP'in 26 Kasım'da sahiplerini bulan ödüllerinde LC Waikiki Kurumsal Akademi'nin PBL Gelişim Programı, kategorisindeki altın ödülün yanında \"En İyi Program\" ödülünü de aldı. Resmî listede LC Waikiki'nin Satış Gelişim Programı kategorisinde bir gümüş ödülü daha yer alıyor. (Terimler: RPA, tekrar eden iş adımlarının yazılım robotlarıyla otomatikleştirilmesi; \"citizen developer\", yazılımcı olmayan çalışanların bu tür araçlarla kendi çözümlerini geliştirmesi.)",
          kazananlar: [
            { sirket: "LC Waikiki Kurumsal Akademi", derece: "Altın", kategori: "Yetenek Gelişim Programı", proje: "PBL Gelişim Programı" },
            { sirket: "LC Waikiki Öğrenme ve Gelişim Direktörlüğü", derece: "Altın", kategori: "İç Eğitmen, Mentör ve Koç Gelişim Programı", proje: "LC Wise Lider Mentorluğu Programı" },
            { sirket: "LC Waikiki Kurumsal Akademi", derece: "Gümüş", kategori: "Kültür Dönüşümünü ve İşin Geleceğini Destekleyen Gelişim Programı", proje: "RPA Citizen Developer Gelişim Programı" }
          ],
          konular: ["egitim"],
          kaynaklar: [{ ad: "TEGEP · 12. Öğrenme ve Gelişim Ödülleri kazananları", url: "https://www.tegep.org/tegep-ogrenme-ve-gelisim-odulleri?tab=gecmis-yillar-odullu-kurumlar", tip: "resmi" }] }
      ],

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "Secretcv HR Summit · İK'nın Yıldızları Ödül Töreni", tur: "Zirve", baslangic: "2027-01-14", bitis: "2027-01-14", yer: "İstanbul · QNB Türkiye Kristal Kule",
          aciklama: "Secretcv Group'un İK zirvesi ve \"İK'nın Yıldızları\" ödül töreni. Bu yılın programı henüz açıklanmadı.",
          url: "https://secretcvhrsummit.com/", konular: ["ik"] },
        { ad: "Digi HR Summit", tur: "Zirve", baslangic: "2027-02-04", bitis: "2027-02-04", yer: "İstanbul · Istanbul Marriott Hotel Asia Ataşehir",
          aciklama: "İK gündemini ve İK analitiğini, yani İK'nın veriyi doğru kullanıp yorumlayarak yönetim gündemine girmesini öne çıkaran zirve.",
          url: "https://www.digihrsummit.org/en/", konular: ["ik"] },
        { ad: "9. Çalışan Deneyimi Zirvesi", tur: "Zirve", baslangic: "2027-03-24", bitis: "2027-03-24", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; kişiselleştirilmiş çalışan deneyiminin şirketlerde nasıl somutlaştığı, yeni nesil yaklaşımlar ve 2027'nin öne çıkan İK trendleri konuşulacak.",
          url: "https://hrdergi.com/9-calisan-deneyimi-zirvesi", konular: ["tce", "ik"] },
        { ad: "The Age of Longevity Zirvesi", tur: "Zirve", baslangic: "2027-04-15", bitis: "2027-04-15", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin \"Uzun Yaşam, Uzun Kariyer\" temalı zirvesi; 40–60 yıla uzayan kariyerler, EYT sonrası işgücü, yaş çeşitliliği, yaşam boyu öğrenme ve aynı işyerinde beş kuşağı yönetmek konuşulacak.",
          url: "https://hrdergi.com/the-age-of-longevity-zirvesi", konular: ["ik", "egitim"] },
        { ad: "Global HR Summit 2027", tur: "Zirve", baslangic: "2027-05-04", bitis: "2027-05-05", yer: "İstanbul · Mandarin Oriental Bosphorus",
          aciklama: "\"İnsan, Teknoloji ve İşin Yeni Dönemi\" temalı zirvenin yedinci buluşması; liderlik, işin geleceği ve dijital, çalışan bağlılığı, kurum kültürü ve işveren markası ile sürdürülebilirlik ve kurumsal iyi oluş başlıklarında oturumlar var.",
          url: "https://globalhrsummit.org/en", konular: ["ik", "liderlik", "tce", "isveren"] },
        { ad: "New HR Summit 2027", tur: "Zirve", baslangic: "2027-09-22", bitis: "2027-09-22", yer: "İstanbul · Wyndham Grand İstanbul Levent",
          aciklama: "Crenvo İK'nın düzenlediği İK konferansı (Webrazzi'nin etkinlik sayfasında duyuruluyor); 2027 programı henüz açıklanmadı.",
          url: "https://webrazzi.com/etkinlik/2027/new-hr-summit/", konular: ["ik"] }
      ]
    },
    {
      no: 7,
      donem: "30 Kasım – 6 Aralık 2026",
      yayin: "6 Aralık 2026",
      sonraki: "13 Aralık Pazar",
      okuma: 4,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "fow", tarih: "3 Aralık", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "Dünya Ekonomik Forumu: 2032'ye kadar çalışanların temel becerilerinin %40'ı değişecek; her 100 çalışandan 14'ünün ihtiyaç duyduğu eğitime ulaşamaması bekleniyor",
        ozet: "Dünya Ekonomik Forumu (WEF), 3 Aralık'ta yayımladığı İşlerin Geleceği Raporu 2027'de (Future of Jobs Report 2027) 1.500'den fazla işverenin 2027–2032 dönemine ilişkin beklentilerini derledi. İşverenler, çalışanların temel becerilerinin yaklaşık %40'ının 2032'ye kadar değişmesini bekliyor. Rapora göre bu dönemde her 100 çalışandan 64'ünün eğitime ihtiyacı olacak; ancak 14'ünün ihtiyaç duyduğu eğitime ulaşamaması bekleniyor. İşverenler aynı dönemde dünyada net 89 milyon iş artışı öngörüyor.",
        bolumler: [
          { baslik: "Neler açıklandı?", maddeler: [
            "Rapor, 28 sektörde ve 55 ekonomide 24 milyondan fazla çalışanı temsil eden işverenlerle yapılan Future of Jobs Survey 2026'ya dayanıyor. 2027–2032 döneminde 217 milyon iş yaratılması ve 128 milyon işin ortadan kalkması bekleniyor.",
            "Eğitime ihtiyaç duyacak 64 çalışandan 31'inin mevcut rolünde beceri geliştirmesi, 19'unun yeni bir role yönlendirilmesi bekleniyor. İhtiyaç duyduğu eğitime ulaşamaması beklenenlerin sayısı 2025 raporunda 100'de 11'di.",
            "Rapora göre bugünün temel becerileri arasında yapay zekâ okuryazarlığı ilk sırada; ilk 10 temel becerinin 7'si teknik olmayan beceriler. Azalan rollerden büyüyen rollere geçişi en çok merak ve yaşam boyu öğrenme, yaratıcı düşünme ve analitik düşünme kolaylaştırıyor.",
            "İşverenlerin yaklaşık 10'da 6'sı işleri yeniden tasarlamayı, yarısı çalışanları azalan rollerden büyüyen rollere geçirmeyi planlıyor. Yaklaşık yarısı kariyerinin başındaki çalışanları giderek daha önemli görüyor."
          ]},
          { baslik: "Perakendeyi doğrudan ilgilendiren bulgular", maddeler: [
            "Sayı olarak en büyük düşüş kasiyerlerde bekleniyor (11 milyon); onları stok kayıt elemanları ve idari asistanlar (5'er milyon) izliyor.",
            "Rapora göre kasiyerlere en çok benzeyen roller arasında işverenlerin büyümesini beklediği bir rol yok. Genel olarak, azalan bir rolden büyüyen bir role geçiş yollarının yaklaşık 10'da 6'sı tamamen farklı bir alana geçmeyi gerektiriyor."
          ]},
          { baslik: "Önceki sayılarla bağlantı", maddeler: [
            "Bu bültenin 6. sayısında Gartner'ın yapay zekânın 2030'a kadar dünyada net 1,7 milyon iş ekleyeceği tahminini yazmıştık. WEF de yapay zekânın iş sayısına etkisini sınırlı ama olumlu görüyor: yaklaşık 19 milyon iş yaratması, 18 milyon işi ortadan kaldırması bekleniyor. Raporda çalışma çağındaki nüfusun artması (net 11 milyon) ve enerjiyle ilgili eğilimler (net 10 milyon) daha fazla iş ekliyor.",
            "5. sayıda ABD'de yapay zekâ gerekçesiyle açıklanan işten çıkarmaların Ekim'de yılın en düşük aylık düzeyine (1.265) indiğini yazmıştık; Challenger, Gray & Christmas'ın 3 Aralık'ta yayımladığı rapora göre bu rakam Kasım'da 20.992'ye çıktı ve ayın toplam işten çıkarmalarının %28'ini oluşturdu."
          ]},
          { baslik: "Dikkat edilecek noktalar", maddeler: [
            "Rakamlar işverenlerin beklentilerine dayanan bir tahmin; gerçekleşmiş değişimi göstermiyor.",
            "Toplamlar dünya genelini yansıtıyor; raporda 55 ekonomi için ayrı ekonomi profilleri de yer alıyor.",
            "Challenger rakamları şirketlerin kamuya açıkladığı işten çıkarma planlarına ve şirketlerin kendi belirttiği gerekçelere dayanıyor."
          ]}
        ],
        not: "Beceri geliştirme (upskilling): Çalışanın mevcut rolünde yeni beceriler kazanması. Yeniden beceri kazandırma (reskilling): Çalışanın farklı bir role geçebilmesi için eğitilmesi.",
        kapak: { gorsel: "kapak-sayi7.jpg", gorselAciklama: "Alçak, mercan rengi bir platformdan yüksek, mavi bir platforma doğru yükselen yeşil kare basamaklar; basamaklardan biri kesikli çizgiyle boş bırakılmış. Alçak platformda, basamaklardan birinde ve yüksek platformda birer sade insan figürü; üstte beyaz bir kartta açık bir kitap simgesi" },
        kaynaklar: [
          { ad: "Dünya Ekonomik Forumu · Basın bülteni", url: "https://www.weforum.org/media/future-of-jobs-report-2027-89-million-net-new-jobs-2032", tip: "resmi" },
          { ad: "Dünya Ekonomik Forumu · Rapor sayfası", url: "https://www.weforum.org/publications/the-future-of-jobs-report-2027", tip: "resmi" },
          { ad: "People Matters · Haber", url: "https://me.peoplemattersglobal.com/news/ai-and-emerging-tech/89-million-net-new-jobs-expected-by-2032-but-skills-gap-threatens-workforce-transition-wef-53745", tip: "ikinci" },
          { ad: "Challenger, Gray & Christmas · Kasım 2026 raporu", url: "https://www.challengergray.com/blog/challenger-report-november-2026-job-cut-plans-rise-71/", tip: "resmi" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM */
      haberler: [
        {
          id: "h1", kategori: "fow", tarih: "2 Aralık", tur: "Düzenleme · Türkiye",
          baslik: "2027 asgari ücreti için Asgari Ücret Tespit Komisyonu ilk toplantısını 9 Aralık'ta yapıyor",
          ozet: "Çalışma ve Sosyal Güvenlik Bakanlığı, 2027'de uygulanacak asgari ücreti belirleyecek Asgari Ücret Tespit Komisyonu'nun ilk toplantısının 9 Aralık Çarşamba günü saat 11.00'de Bakanlıkta yapılacağını duyurdu. Toplantıya işçi tarafını temsilen TÜRK-İŞ, işveren tarafını temsilen TİSK davet edildi.",
          ek: "Ekonomi Gazetesi'nin haberine göre komisyon hükümet, işveren ve işçi taraflarından beşer üyeyle toplam 15 üyeden oluşuyor ve 10 üyeyle toplanıp karar alabiliyor; asgari ücretin yasal olarak 31 Aralık'a kadar belirlenmesi gerekiyor. NTV'nin haberine göre TÜRK-İŞ, komisyona katılıp katılmama kararını 9 Aralık'ta toplayacağı Başkanlar Kurulu'nda değerlendirecek.",
          kaynaklar: [
            { ad: "Bloomberg HT · Haber", url: "https://www.bloomberght.com/asgari-ucret-toplantisinin-ilk-tarihi-belli-oldu-3796295", tip: "ikinci" },
            { ad: "Ekonomi Gazetesi · Haber", url: "https://www.ekonomigazetesi.com/ekonomi/asgari-ucret-tespit-komisyonu-9-aralikta-toplanacak-93582", tip: "ikinci" },
            { ad: "NTV · Haber", url: "https://www.ntv.com.tr/ntvpara/turk-is-asgari-ucret-komisyonu-icin-kararini-verecek-1753773", tip: "ikinci" }
          ]
        },
        {
          id: "h2", kategori: "ai-hr", tarih: "24 Kasım", tur: "Araştırma · Türkiye", gecenHafta: true,
          baslik: "PERYÖN ve CBOT: Türkiye'de çalışanların %13'ü yapay zekâ yüzünden işini kaybetmekten rahatsız; %47'si performans beklentilerinin belirgin biçimde yükseldiğini söylüyor",
          ozet: "PERYÖN (Türkiye İnsan Yönetimi Derneği) ile yapay zekâ şirketi CBOT'un Nisan–Ağustos 2026'da dokuz sektörden ve farklı yönetim kademelerinden profesyonellerle yaptığı YAPES (Yapay Zekâ Algı ve Psikolojik Etki Skoru) araştırmasına göre katılımcıların %13'ü yapay zekâ nedeniyle işini kaybetme ihtimalinden psikolojik rahatsızlık duyuyor. Buna karşılık %47'si performans beklentilerinin belirgin şekilde yükseldiğini, %42'si daha hızlı ve yoğun çalışmak zorunda kaldığını, %37'si zihinsel yorgunluğunun arttığını söylüyor.",
          ek: "Katılımcıların %78'i yapay zekâyı yetkinliklerini güçlendiren bir araç olarak görüyor. Kaygıyı baskın duygu olarak tanımlayanlar uzmanlarda %34, üst düzey yöneticilerde %23, C-Level'da %3. Yapay zekâ destekli performans ölçümlerini adil ve şeffaf bulanlar %23; son altı ayda hiç yapay zekâ eğitimi almayanlar %46. Kurumlarında en çok eksikliğini hissettikleri konular net yapay zekâ politikaları (%43), eğitim (%41) ve yapay zekâya uygun iş tasarımı (%39). PERYÖN Yönetim Kurulu Başkanı: \"Yapay zekâ dönüşümünün başarısını yalnızca verimlilikle ölçemeyiz.\"",
          not: "Araştırmanın ölçüm modeli ve yöntemi CBOT'a ait. Haberlerde katılımcı sayısı ve dokuz sektörün hangileri olduğu yer almıyor.",
          kaynaklar: [
            { ad: "Ticaret Gazetesi · Haber", url: "https://ticaretgazetesi.com.tr/2026/11/24/calisanlar-yapay-zekadan-islerini-kaybetmekten-degil-artan-is-yukunden-endise-ediyor/", tip: "ikinci" },
            { ad: "Karar · Haber", url: "https://www.karar.com/teknoloji-haberleri/yapay-zeka-issizlik-yaratir-mi-yapay-zeka-is-sektorlerini-nasil-2087236", tip: "ikinci" }
          ]
        },
        {
          id: "h3", kategori: "rapor", tarih: "30 Kasım", tur: "Veri · Türkiye",
          baslik: "TÜİK: Türkiye'de işsizlik Ekim'de %8,3'e indi; atıl işgücü oranı %31,6'ya yükseldi",
          ozet: "TÜİK'in 30 Kasım'da açıkladığı Ekim 2026 işgücü istatistiklerine göre mevsim etkilerinden arındırılmış işsizlik oranı bir önceki aya göre 0,1 puan düşerek %8,3'e indi; istihdam edilenlerin sayısı 131 bin kişi artarak 32 milyon 582 bine, istihdam oranı %48,5'e çıktı. Buna karşın işsizlerin yanında eksik çalışanları ve çalışmaya hazır olup iş aramayanları da kapsayan atıl işgücü oranı 0,4 puan artarak %31,6 oldu.",
          ek: "15–24 yaş grubunda işsizlik oranı 0,5 puan düşerek %14,4 oldu; bu oran genç kadınlarda %22,3, genç erkeklerde %10,5. İşgücüne katılım oranı kadınlarda %35,5, erkeklerde %70,6. Mevsim ve takvim etkilerinden arındırılmış ortalama haftalık fiili çalışma süresi 0,5 saat azalarak 41,8 saat oldu.",
          not: "Atıl işgücü: İşsizlerin yanında, daha fazla çalışmak isteyip yeterli saat çalışamayanları ve iş aramadığı hâlde çalışmaya hazır olanları da kapsayan geniş ölçü.",
          kaynaklar: [
            { ad: "Strateji ve Bütçe Başkanlığı · Ekim 2026 işgücü değerlendirmesi", url: "https://www.sbb.gov.tr/2026-yili-ekim-ayi-isgucu-piyasasi-gelismeleri-aciklandi/", tip: "resmi" },
            { ad: "Forbes Türkiye · Haber", url: "https://www.forbes.com.tr/ekonomi/issizlik-gerilerken-atil-is-gucu-orani-yukseliyor-tuik-ekim-ayi-isszilik-oranlari", tip: "ikinci" }
          ]
        },
        {
          id: "h4", kategori: "ai-hr", tarih: "3 Aralık", tur: "Araştırma",
          baslik: "Paychex: İK işlerinde yapay zekâ kullanan ABD'li yöneticilerin üçte birinden fazlasının yapay zekâ için bir yönetişim uygulaması yok",
          ozet: "Bordro ve İK hizmetleri şirketi Paychex'in 600 ABD'li iş ve İK yöneticisiyle yaptığı ankete göre İK işlerinde yapay zekâ kullanan yöneticilerin üçte birinden fazlası, yapay zekâ kullanımına yönelik bir yönetişim uygulamasına (kurallar, sorumluluklar ve denetim) sahip değil ve bunu değerlendirmiyor da. Bu yöneticilerin %51'i yönetişimin gerekli olmadığını ya da kendileri için geçerli olmadığını, %22'si bu konudan kimsenin sorumlu olmadığını söylüyor.",
          ek: "100–1.000 çalışanlı orta ölçekli şirketlerin %70'i İK işlerinde yapay zekâ kullanıyor. Yapay zekâ kullanan yöneticilerin %57'si yapay zekânın en çok bordro, vergi ve ücret mevzuatına uyumda yardımcı olduğunu söylüyor.",
          not: "Anketi bordro ve İK hizmetleri satan bir şirket yaptı. 4–23 Eylül 2026'da 5–1.000 çalışanlı ABD şirketlerinden 600 iş ve İK yöneticisiyle çevrim içi yapıldı; sonuçlar şirket büyüklüğüne göre ağırlıklandırıldı.",
          kaynaklar: [
            { ad: "Paychex · Basın bülteni", url: "https://www.paychex.com/newsroom/news-releases/paychex-study-human-expertise-matters-in-ai-driven-hr", tip: "resmi" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Kullanım hızlı, kural yavaş",
        ingilizce: "AI Use Outpaces AI Rules",
        metin: "Bu haftanın iki araştırması aynı boşluğu gösteriyor. PERYÖN ve CBOT'un Türkiye araştırmasında çalışanlar, kurumlarında en çok net yapay zekâ politikalarının ve eğitimin eksikliğini hissettiklerini söylüyor; yapay zekâ destekli performans ölçümlerini adil ve şeffaf bulanlar da azınlıkta. Paychex'in ABD'li işletme yöneticileriyle yaptığı ankette ise İK işlerinde yapay zekâ kullanan yöneticilerin önemli bir kısmının bu kullanımı yönetecek bir kuralı ya da sorumlusu yok; bir kısmı buna gerek de görmüyor. Biri çalışanların, diğeri yöneticilerin gözünden yapılan bu iki araştırma birlikte okunduğunda, yapay zekânın işe girişinin onu düzenleyen kurallardan önde gittiği görülüyor. Türkiye araştırmasında baskının iş kaybı korkusundan çok artan iş yükü ve performans beklentisinden geldiğinin söylenmesi, bu kuralların yalnızca veri ve güvenliği değil, iş yükünü ve performansın nasıl ölçüleceğini de kapsaması gerekebileceğini düşündürüyor.",
        once: { ad: "Önce araç", metin: "Yapay zekâ araçları ekiplerin ve yöneticilerin kendi tercihiyle işe girer; kullanım hızla yayılır." },
        sonra: { ad: "Sonra kural", metin: "Kimin sorumlu olduğu, performansın nasıl ölçüleceği ve hangi eğitimin verileceği sonradan sorulur." },
        dayanak: ["h2", "h4"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "ta", tarih: "1 Aralık", tur: "Araştırma",
        deger: "%30",
        baslik: "Lumina Foundation ve Gallup: ABD'li işverenlerin yalnızca %30'u, giriş seviyesindeki adaylarda yapay zekâ araçlarını etkili kullanmayı \"çok önemli\" buluyor",
        metin: "Lumina Foundation ve Gallup'un işe alım kararı veren 2.500 ABD'li işverenle yaptığı araştırmada, giriş seviyesindeki adaylarda aranan sekiz beceri arasında yapay zekâ araçlarını etkili kullanma %30'la son sırada çıktı; iletişim %83'le ilk sırada. İşverenlerin üçte ikisi yapay zekânın giriş seviyesinde aradıkları becerileri değiştirdiğini söylüyor.",
        karsilastirma: [
          { etiket: "İletişimi \"çok önemli\" bulanlar (%83)", deger: 83 },
          { etiket: "Eleştirel düşünmeyi \"çok önemli\" bulanlar (%68, 3. sırada)", deger: 68 },
          { etiket: "Yapay zekâ araçlarını etkili kullanmayı \"çok önemli\" bulanlar (%30)", deger: 30 }
        ],
        orneklem: "İşe alım kararı veren 2.500 ABD'li işveren (5–18 Ağustos 2026, gönüllü katılımlı çevrim içi panel)",
        ozet: "Araştırmada öne çıkanlar:",
        maddeler: [
          "İşverenlerin %48'i eleştirel düşünmede güçlü giriş seviyesi adayları bulmanın zor olduğunu söylüyor; bulunması en zor beceri bu.",
          "İşverenlerin %34'ü yapay zekânın giriş seviyesi işe alımlarını artırdığını, %23'ü azalttığını söylüyor; %42'sine göre bir etkisi yok.",
          "İşverenlerin %48'i yapay zekâ nedeniyle üniversite diplomasının önümüzdeki beş yılda daha önemli, %26'sı daha önemsiz hâle geleceğini düşünüyor.",
          "Örneklem gönüllü katılımlı bir panelden alındığı için Gallup hata payı hesaplamadı."
        ],
        kaynaklar: [
          { ad: "Gallup · Araştırma", url: "https://news.gallup.com/poll/716915/changing-hiring-human-skills-valued.aspx", tip: "resmi" },
          { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/what-do-companies-need-from-new-hires-now/876029/", tip: "ikinci" }
        ]
      },

      /* 4b · SEKTÖRDEN (perakende ve iç giyim; herkese açık bilgi, yorum yok) */
      sektorden: [],

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "5. Dijital İK Çağı Zirvesi", tur: "Zirve", baslangic: "2026-12-09", bitis: "2026-12-09", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; algoritmik kararlarda İK'nın rolü, insan verisi, beceri dönüşümü ve dijital çalışan deneyimi konuşulacak.",
          url: "https://hrdergi.com/5-dijital-ik-cagi-zirvesi", konular: ["ik", "ai", "tce", "egitim"] },
        { ad: "People Make the Brand 2026", tur: "Etkinlik", baslangic: "2026-12-10", bitis: "2026-12-10", yer: "Yer açıklanmadı · saat 09.30, kayıt çevrim içi",
          aciklama: "HBR Türkiye'nin etkinliği; programda yapay zekâ ve kurumlar, CHRO rolünün dönüşümü, değişen değerler ve çalışan değer önermesinin (EVP) bugün nasıl anlatılacağı gibi oturumlar var.",
          url: "https://event.hbrturkiye.com/register/people-make-the-brand-2026", konular: ["liderlik", "ai", "tce"] },
        { ad: "Secretcv HR Summit · İK'nın Yıldızları Ödül Töreni", tur: "Zirve", baslangic: "2027-01-14", bitis: "2027-01-14", yer: "İstanbul · QNB Türkiye Kristal Kule",
          aciklama: "Secretcv Group'un İK zirvesi ve \"İK'nın Yıldızları\" ödül töreni. Bu yılın programı henüz açıklanmadı.",
          url: "https://secretcvhrsummit.com/", konular: ["ik"] },
        { ad: "9. Çalışan Deneyimi Zirvesi", tur: "Zirve", baslangic: "2027-03-24", bitis: "2027-03-24", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; kişiselleştirilmiş çalışan deneyiminin şirketlerde nasıl somutlaştığı, yeni nesil yaklaşımlar ve 2027'nin öne çıkan İK trendleri konuşulacak.",
          url: "https://hrdergi.com/9-calisan-deneyimi-zirvesi", konular: ["tce", "ik"] },
        { ad: "Global HR Summit 2027", tur: "Zirve", baslangic: "2027-05-04", bitis: "2027-05-05", yer: "İstanbul · Mandarin Oriental Bosphorus",
          aciklama: "\"İnsan, Teknoloji ve İşin Yeni Dönemi\" temalı zirvenin yedinci buluşması; liderlik, işin geleceği ve dijital, çalışan bağlılığı, kurum kültürü ve işveren markası ile sürdürülebilirlik ve kurumsal iyi oluş başlıklarında oturumlar var.",
          url: "https://globalhrsummit.org/en", konular: ["ik", "liderlik", "tce", "isveren"] }
      ]
    },
    {
      no: 6,
      donem: "9–15 Kasım 2026",
      yayin: "15 Kasım 2026",
      sonraki: "22 Kasım Pazar",
      okuma: 5,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "fow", tarih: "10 Kasım", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "Gartner: Yapay zekâ 2030'a kadar dünyada net 1,7 milyon iş ekleyecek; 2026'da 1,3 milyon pozisyonun açılması ertelendi",
        ozet: "Gartner, 10 Kasım'da Barselona'daki IT Symposium/Xpo konferansında açıkladığı tahminde yapay zekânın 2030'a kadar dünyada 10,6 milyon yeni iş yaratacağını ve 8,9 milyon işi ortadan kaldıracağını, net etkinin 1,7 milyon iş artışı olacağını öngördü. Gartner'a göre 2026'da yapay zekânın iş piyasasındaki en önemli etkilerinden biri, yöneticilerin 1,3 milyon pozisyonun açılmasını ve bu pozisyonlara işe alımı ertelemesi oldu. Gartner, 2030'a kadar çalışanların %20'sinden biraz fazlasının işini yapma biçimini değiştirmek zorunda kalacağını tahmin ediyor.",
        bolumler: [
          { baslik: "Neler açıklandı?", maddeler: [
            "Sektörlere göre tablo farklı: Teknoloji sektöründe 1,9 milyon iş yaratılıp 0,4 milyon iş kaybedilmesi bekleniyor; ITPro'ya göre net artışın yaklaşık %89'u teknoloji sektöründen geliyor. Varlık yoğun sektörlerde 6,4 milyon yeni işe karşılık 6 milyon kayıp öngörülüyor; net kayıp beklenen tek sektör kamu (0,4 milyon yeni işe karşılık 0,9 milyon kayıp). Gartner'a göre yapay zekânın doğrudan yol açacağı iş kaybı çalışanların %0,4'ü ile %1,8'i arasında; buna karşın yaklaşık 435,5 milyon çalışanın işini yapma biçimini değiştirmesi gerekecek.",
            "Gartner, 2026'da yapay zekâ kaynaklı 2,2 milyon iş kaybı ve 1,6 milyon yeni iş olduğunu hesaplıyor ve 2030'a kadar 5 milyon kişinin ertelenen işe alımlardan etkilenmesini bekliyor. ITPro'ya göre yapay zekânın iş piyasasındaki ilk sürtünmesi en çok giriş seviyesindeki çalışanlara yansıyor."
          ]},
          { baslik: "Gartner analistleri ne dedi?", maddeler: [
            "Gartner'ın araştırma şefi ve başkan yardımcısı analisti John Lovelock: \"Ertelenen işler, kaybedilen işlerle aynı şey değil. Onlar sadece hiç oluşturulmuyor.\"",
            "Gartner'dan başkan yardımcısı analist Helen Poitevin: \"Bir iş ve BT yöneticisinin yapabileceği en kötü hata, bir sektörden ya da rolden çıkarılan dersleri bir başkasına uygulamaktır.\" Poitevin'e göre yapay zekâyı en ileri düzeyde uygulayan kurumlar onu emeğin yerine geçen bir araç olarak görmüyor.",
            "Bu bültenin 2. sayısında Fed'in, ABD'nin 12 bölgesinden 5'inde bazı firmaların yapay zekâ yatırımı sonrası daha az işe aldığını bildirdiğini; 5. sayısında ise ABD'de yapay zekâ gerekçeli işten çıkarmaların Ekim'de yılın en düşük düzeyine indiğini yazmıştık. Gartner'ın ertelenen işe alım rakamı, işten çıkarmadan çok \"hiç açılmayan pozisyon\" üzerinden işleyen bu etkiye bir büyüklük veriyor."
          ]},
          { baslik: "Dikkat edilecek noktalar", maddeler: [
            "Rakamlar dünya geneline ait bir tahmin; haberlerde tahminin yöntemi açıklanmıyor.",
            "2026'ya ait rakamlar (2,2 milyon kayıp, 1,6 milyon yeni iş, 1,3 milyon ertelenen pozisyon) ile 2030 tahminleri farklı dönemlere ait; birbirine eklenmemeli."
          ]}
        ],
        not: "Ertelenen iş (job deferral): Şirketin yapay zekâ nedeniyle açmayı planladığı bir pozisyonu açmaması. Kimse işten çıkarılmıyor; ama o iş ve o işe girecek kişi için işe alım hiç gerçekleşmiyor.",
        kapak: { gorsel: "kapak-sayi6.jpg", gorselAciklama: "Alttaki iki basamağı kesikli çizgiyle boş bırakılmış mavi bir merdiven; merdivenin dibinde bekleyen ve tepesinde duran iki sade insan figürü, üstte bir yapay zekâ çipi simgesi, sağda yukarı oklu yeşil bir çubuk ve ondan biraz kısa mercan rengi bir çubuk" },
        kaynaklar: [
          { ad: "Gartner · Basın bülteni", url: "https://www.gartner.com/en/newsroom/press-releases/2026-11-10-gartner-forecasts-artificial-intelligence-will-drive-a-net-increase-of-1-7-million-jobs-by-2030", tip: "resmi" },
          { ad: "ITPro · Haber", url: "https://www.itpro.com/business/careers-and-training/gartner-says-ai-will-create-more-jobs-than-it-destroys-but-programmers-could-feel-the-pinch", tip: "ikinci" },
          { ad: "HRD (HCA Mag) · Haber", url: "https://www.hcamag.com/au/news/general/ai-to-create-more-jobs-than-it-eliminates-by-2030-gartner/596921", tip: "ikinci" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM */
      haberler: [
        {
          id: "h1", kategori: "ai-hr", tarih: "26 Ekim", tur: "Araştırma · Türkiye", gecenHafta: true,
          baslik: "PwC Türkiye: Türkiye'de çalışanların %75'i önümüzdeki 12 ayda işte yapay zekâ kullanımının artmasını bekliyor; küreselde bu oran %60",
          ozet: "PwC'nin dünya genelinde yaklaşık 50.000 çalışanla yaptığı \"Geleceğin Çalışma Hayatına Dair Umutlar ve Endişeler Araştırması 2026\"nın Türkiye sonuçlarına göre Türkiye'deki çalışanların %75'i önümüzdeki 12 ayda işte yapay zekâ kullanımının artmasını bekliyor (küresel %60). Kullanımın önemli ölçüde artacağını düşünenler Türkiye'de %19, küreselde %14. Yapay zekâ kullanımındaki artışın kendisini enerjik hissettirdiğini söyleyenler Türkiye'de %60, küreselde %46.",
          ek: "Son 12 ayda yapay zekânın becerilerini geliştirdiğini söyleyenler Türkiye'de %42 (küresel %38), iş kalitesine olumlu katkı yaptığını söyleyenler %47 (küresel %43). Türkiye'de çalışanların %35'i yapay zekânın iş yükünü azalttığını, %21'i artırdığını söylüyor. Önümüzdeki üç yılda rolünün ortadan kalkacağını düşünenler Türkiye'de %5 (küresel %3); yapay zekânın rolüne hiçbir etkisi olmayacağını düşünenler %21 (küresel %19). Araştırmaya göre dünya genelinde çalışanların üst yönetime güveni bir önceki yıla göre 7 puan geriledi.",
          not: "PwC Türkiye'nin yayımladığı sayfada Türkiye örnekleminin büyüklüğü ve anketin yapıldığı tarihler yer almıyor.",
          kaynaklar: [
            { ad: "PwC Türkiye · Araştırma sayfası", url: "https://www.pwc.com.tr/tr/hizmetlerimiz/insan-yonetimi-ve-organizasyon-danismanligi/yayinlar/umutlar-endiseler-arastirmasi-2026.html", tip: "resmi" }
          ]
        },
        {
          id: "h2", kategori: "ai-hr", tarih: "9 Kasım", tur: "Araştırma",
          baslik: "PA Consulting: Üst düzey yöneticilerin %70'i yapay zekâyla önceden yapamadıklarını yapabildiğini söylüyor; giriş ve alt kademede bu oran %38",
          ozet: "Danışmanlık şirketi PA Consulting'in İngiltere'de 2.000 çalışanla yaptığı ankete göre üst düzey yöneticilerin %70'i yapay zekânın daha önce yapamadıkları şeyleri başarmalarına yardımcı olduğunu söylüyor; giriş ve alt kademe çalışanlarda bu oran %38. Üst düzey yöneticiler yapay zekâyı günde ortalama 6,9 kez, yani giriş ve alt kademedeki çalışanların üç katından fazla kullanıyor.",
          ek: "Yapay zekâyla daha kaliteli iş çıkardığını söyleyenler üst düzey yöneticilerde %72, giriş ve alt kademede %43. Çalışanların %32'si yapay zekâdan henüz anlamlı bir fayda görmediğini söylüyor. PA Consulting'den Kate Spencer: \"Yapay zekâ çoğu zaman uzmanlığı herkesin erişimine sunan büyük bir eşitleyici olarak görülüyor. Ancak araştırmamız şu anda bunun tersinin yaşanıyor olabileceğini gösteriyor.\"",
          not: "Anket yalnızca İngiltere'deki çalışanlarla yapıldı; anketin yapıldığı tarihler basın bülteninde yer almıyor.",
          kaynaklar: [
            { ad: "PA Consulting · Basın bülteni", url: "https://www.paconsulting.com/newsroom/ai-risks-widening-the-workplace-divide-new-report-finds-9-november-2026", tip: "resmi" },
            { ad: "People Management · Haber", url: "https://www.peoplemanagement.co.uk/article/1975078/ai-benefits-senior-leaders-junior-staff-survey-finds", tip: "ikinci" }
          ]
        },
        {
          id: "h3", kategori: "pa", tarih: "12 Kasım", tur: "Araştırma",
          baslik: "HiBob: Kişi kararlarını yapay zekâyla gözden geçiren İK profesyonellerinin %57'si, terfide atlanan çalışanları yeniden değerlendirmiş",
          ozet: "İK yazılımı şirketi HiBob'un açıkladığı ankete göre ücret, terfi, performans ve işe alım kararlarını yapay zekâyla gözden geçiren İK profesyonellerinin %57'si, terfi için ilk aşamada atlanan çalışanları yeniden değerlendirdi. Katılımcıların %73'ü, bir yöneticiyi önerdiği kararı yeniden düşünmeye teşvik etmek için yapay zekâdan gelen bilgiyi kullandığını söylüyor.",
          ek: "Yapay zekâ destekli bir gözden geçirmenin ardından kararın çalışan lehine sonuçlandığını söyleyenler ücret artışında %43, terfide %40, performans notunda %42. Katılımcıların %59'u yapay zekâdan gelen bilginin doğruluk ve ilgililik açısından kontrol edildiğini, %45'i önerilen kararların adil olmayan ya da tutarsız muamele açısından incelendiğini söylüyor.",
          not: "Anketi bir İK yazılımı şirketi yaptı; basın bülteninde katılımcı sayısı, ülkeler ve anket tarihleri yer almıyor.",
          kaynaklar: [
            { ad: "HiBob · Basın bülteni (GlobeNewswire)", url: "https://www.globenewswire.com/news-release/2026/11/12/3402059/0/en/study-suggests-overlooked-talent-reconsidered-for-promotion-after-ai-review.html", tip: "ikinci" },
            { ad: "HR Dive · Haftalık değerlendirme", url: "https://www.hrdive.com/news/can-ai-root-out-manager-bias/874657/", tip: "ikinci" }
          ]
        },
        {
          id: "h4", kategori: "fow", tarih: "10 Kasım", tur: "Araştırma",
          baslik: "Payscale: Yapay zekâ becerisine daha fazla ödediğini ya da ödeyeceğini söyleyen yöneticiler %83, İK profesyonelleri %54; yapay zekâ eğitimiyle ücreti artan çalışanlar %16",
          ozet: "Ücret verisi şirketi Payscale'in 10 Kasım'da yayımladığı rapora göre kurumlarının yapay zekâ becerisine daha fazla ödediğini ya da ödemeyi planladığını söyleyenler üst yöneticilerde %83, İK'da %54, işe alım ekiplerinde %34. Çalışanların %16'sı yapay zekâyla ilgili beceri gelişimi nedeniyle ücretinin arttığını söylerken %70'i ücretinde bir değişiklik olmadığını belirtiyor.",
          ek: "Çalışanların %43'ü yapay zekâ sayesinde haftada üç saat ya da daha fazla zaman kazandığını söylüyor; ancak kazanılan zamanı daha stratejik ya da daha değerli işlere ayırdığını söyleyenler %19. İşverenlerin %74'ü yapay zekânın önümüzdeki 12 ayda kadro ya da işe alım planlarını etkilemesini bekliyor. İşverenlerin gelişimlerine açık bir yatırım yaptığını söyleyen çalışanlar %29. Payscale'den Ruth Thomas: \"Yapay zekâ, çalışanların rollerine kattığı değeri değiştiriyor; ancak ücretlendirme uygulamaları buna ayak uyduramadı.\"",
          not: "Araştırma, ücret verisi ve yazılımı satan bir şirkete ait. Ağustos 2026'da, 100'den fazla çalışanı olan kurumlarda 500 işveren temsilcisi (İK, ücret ve işe alım uzmanları) ve 1.000 tam zamanlı çalışanla yapıldı. Şirket raporun ön sonuçlarını Eylül'de paylaşmıştı; burada yer alan rakamlar 10 Kasım'daki tam raporla açıklananlar.",
          kaynaklar: [
            { ad: "Payscale · Basın bülteni", url: "https://www.payscale.com/press-releases/payscales-ai-workforce-impact-report", tip: "resmi" },
            { ad: "Payscale · Rapor ve yöntem", url: "https://www.payscale.com/featured-content/ai-workforce-impact-report", tip: "resmi" },
            { ad: "GlobeNewswire · Basın bülteni yayını", url: "https://www.globenewswire.com/news-release/2026/11/10/3399638/0/en/payscale-s-ai-workforce-impact-report-ai-is-boosting-productivity-but-employers-struggle-to-put-a-price-on-it.html", tip: "ikinci" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Ücret ve terfi masasında yapay zekâ",
        ingilizce: "AI at the Pay and Promotion Table",
        metin: "Bu haftanın iki araştırması, yapay zekânın ücret ve terfi kararlarına iki ayrı yoldan girdiğini gösteriyor. HiBob'un anketinde İK profesyonelleri, yöneticilerin ücret, terfi ve performans önerilerini yapay zekâyla gözden geçirdiklerini ve bu gözden geçirmelerin bir kısmında kararın çalışan lehine değiştiğini söylüyor. Payscale'in raporunda ise yapay zekâ becerisi, ücretlendirilmesi gereken bir yetkinlik olarak öne çıkıyor; ancak üst yöneticilerle İK'nın bu konudaki yanıtları birbirinden uzak ve beceri geliştirdiği için ücreti artan çalışan az. İki araştırma da yazılım şirketlerine ait ve HiBob anketinin yöntemi açıklanmadı; yine de birlikte okunduğunda yapay zekânın hem kararı gözden geçiren bir araç olarak kullanıldığı hem de kararın ölçütlerinden biri olarak tartışılmaya başladığı görülüyor. Bu da ücret ve terfi kararlarının hangi veriye ve hangi kurala dayandığının yazılı olmasını daha önemli kılabilir.",
        once: { ad: "Yöneticinin önerisi", metin: "Ücret ve terfi önerisi yöneticiden gelir; yapay zekâ becerisi ayrı bir ölçüt değildir." },
        sonra: { ad: "Yapay zekâyla gözden geçirme", metin: "Öneri yapay zekâyla yeniden incelenir; yapay zekâ becerisi de ücretlendirilecek bir yetkinlik olarak tartışılır." },
        dayanak: ["h3", "h4"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "ex", tarih: "11 Kasım", tur: "Araştırma",
        deger: "%20",
        baslik: "Unily ve Gallup: ABD'de çalışanların yalnızca %20'si iyi bir dijital çalışma deneyimine sahip",
        metin: "Çalışan deneyimi platformu Unily'nin Gallup ile yaptığı araştırmaya göre ABD'li çalışanların yalnızca %20'si, raporun \"dijital olanaklar\" (Digital Enablement) ve \"dijital kültür\" (Digital Culture) adını verdiği iki boyutun ikisinde de güçlü bir deneyime sahip. İyi bir dijital çalışma deneyimi olan çalışanlarda işe bağlılık oranı %46, kötü deneyimi olanlarda %15.",
        karsilastirma: [
          { etiket: "İşine bağlı çalışanlar: iyi dijital deneyim (%46)", deger: 46 },
          { etiket: "İşine bağlı çalışanlar: kötü dijital deneyim (%15)", deger: 15 }
        ],
        orneklem: "Gallup Paneli'nden 2.305 ABD'li çalışan (6–10 Temmuz 2026)",
        ozet: "Araştırmada öne çıkanlar:",
        maddeler: [
          "Tükenmişlik yaşadığını söyleyenler iyi dijital deneyimi olanlarda %11, kötü deneyimi olanlarda %38.",
          "Çalışanların %72'si son altı ayda işvereninin sağladığı herhangi bir yapay zekâ eğitimine katılmadığını söylüyor.",
          "Araştırma tek bir zamanda yapılan bir anket; dijital deneyim ile bağlılık arasındaki ilişkiyi gösteriyor, birinin diğerine yol açtığını göstermiyor."
        ],
        kaynaklar: [
          { ad: "Unily ve Gallup · Basın bülteni", url: "https://www.prnewswire.com/news-releases/only-one-in-five-us-employees-has-a-good-digital-workplace-experience-new-unily-and-gallup-research-finds-302936487.html", tip: "resmi" }
        ]
      },

      /* 4b · SEKTÖRDEN (perakende ve iç giyim; herkese açık bilgi, yorum yok) */
      sektorden: [],

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "Alışılagelmişin Dışında Networking HR Summit İstanbul'26", tur: "Zirve", baslangic: "2026-11-25", bitis: "2026-11-25", yer: "İstanbul · Marriott Hotel Pendik",
          aciklama: "İnsan Kaynakları Dayanışma Derneği'nin (İKDAY) ücretsiz etkinliği; atölyeler ve tanışma oturumlarının yanında derneğin \"2027 İnsan Kaynakları Beklentileri ve Trendleri Geri Bildirimi\" oturumu yapılacak. Katılım kayıtla ve kontenjanla sınırlı.",
          url: "https://www.ikday.org.tr/etkinlikler/alisilagelmisin-disinda-networking-hr-summit-istanbul-26", konular: ["ik"] },
        { ad: "5. Dijital İK Çağı Zirvesi", tur: "Zirve", baslangic: "2026-12-09", bitis: "2026-12-09", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; algoritmik kararlarda İK'nın rolü, insan verisi ve analitiği, beceri dönüşümü ve dijital çalışan deneyimi konuşulacak.",
          url: "https://hrdergi.com/5-dijital-ik-cagi-zirvesi", konular: ["ik", "ai", "tce", "egitim"] },
        { ad: "People Make the Brand 2026", tur: "Etkinlik", baslangic: "2026-12-10", bitis: "2026-12-10", yer: "Yer açıklanmadı · çevrim içi kayıt",
          aciklama: "HBR Türkiye'nin etkinliği; yapay zekânın işi yeniden tanımlaması, demografik değişim, değişen çalışan beklentileri, güven ve kurum kültürünün geleceği ele alınacak.",
          url: "https://event.hbrturkiye.com/register/people-make-the-brand-2026", konular: ["liderlik", "ai", "tce"] },
        { ad: "Global HR Summit 2027", tur: "Zirve", baslangic: "2027-05-04", bitis: "2027-05-05", yer: "İstanbul · Mandarin Oriental Bosphorus",
          aciklama: "\"İnsan, Teknoloji ve İşin Yeni Dönemi\" temalı zirvenin yedinci buluşması; liderlik, işin geleceği ve dijital, çalışan bağlılığı, kurum kültürü ve işveren markası ile sürdürülebilirlik ve kurumsal iyi oluş başlıklarında oturumlar var.",
          url: "https://globalhrsummit.org/en", konular: ["ik", "liderlik", "tce", "isveren"] }
      ]
    },
    {
      no: 5,
      donem: "2–8 Kasım 2026",
      yayin: "8 Kasım 2026",
      sonraki: "15 Kasım Pazar",
      okuma: 5,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "rapor", tarih: "5 Kasım", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "Challenger: ABD'de Ekim'de açıklanan işten çıkarmalar üç yılın en düşük düzeyinde; yapay zekâ gerekçeli kesintiler yılın en düşük aylık seviyesine indi",
        ozet: "ABD'li kariyer geçiş danışmanlığı şirketi Challenger, Gray & Christmas'ın 5 Kasım'da yayımladığı rapora göre ABD'li işverenler Ekim'de 43.994 işten çıkarma açıkladı; bu, 2023'ten bu yana en düşük Ekim rakamı. Yapay zekâ gerekçesiyle açıklanan kesinti Ekim'de 1.265'te kalarak bu yılın en düşük aylık düzeyine indi. Yılın ilk 10 ayında yapay zekâ hâlâ kesintilerin yaklaşık beşte birinin gerekçesi; ancak \"piyasa ve ekonomik koşullar\" yapay zekâyı geçerek 2026'nın en sık gerekçesi oldu. İşverenler aynı ay yılbaşı dönemi için yüksek sezonluk işe alım planları açıkladı.",
        bolumler: [
          { baslik: "Neler açıklandı?", maddeler: [
            "Ekim 2025'te açıklanan kesinti 153.074'tü; düşüş %71. Ocak–Ekim 2026 toplamı 617.189, geçen yılın aynı döneminin %44 altında.",
            "Yapay zekâ gerekçeli kesintiler yılbaşından bu yana 121.401 (toplamın yaklaşık %20'si); piyasa ve ekonomik koşullar 130.531. Bu bültenin 1. sayısında yapay zekânın 2026'da işten çıkarmaların en sık gerekçesi olduğunu yazmıştık; Ekim verisiyle sıralama değişti.",
            "Ekim'de açıklanan işe alım planları 444.692; rapora göre en az 2009'dan bu yana en yüksek Ekim rakamı.",
            "Sezonluk işe alım planları yılbaşına kadar 470.400'e ulaştı; geçen yılın aynı dönemine göre %26 fazla. Amazon'un açıkladığı 300.000 sezonluk işe alım, Challenger'ın kaydettiği en büyük tek sezonluk duyuru.",
            "Challenger'dan Andy Challenger: \"Bu, işten çıkarmanın az olduğu bir ortam. İşverenler yılbaşı dönemine girerken mevcut çalışanlarını tutuyor.\" Challenger'a göre işe alımın büyük kısmı, kalıcı kadro eklemeden yılbaşı talebini karşılamaya yönelik kısa süreli sezonluk işler."
          ]},
          { baslik: "Aynı hafta: ABD istihdam verisi", maddeler: [
            "HR Dive'ın aktardığı ABD Çalışma İstatistikleri Bürosu verisine göre tarım dışı istihdam Ekim'de 165.000 arttı ve ekonomistlerin beklentisini aştı; işsizlik oranı hafifçe düşerek %4,1 oldu."
          ]},
          { baslik: "Dikkat edilecek noktalar", maddeler: [
            "Challenger, şirketlerin kamuya açıkladığı işten çıkarma planlarını derliyor; rakamlar gerçekleşen işten çıkarmaların tamamını göstermiyor. Gerekçeler de şirketlerin kendi açıkladığı gerekçeler.",
            "Rapora göre Microsoft'un Ekim'de 60.000 çalışana yaptığı gönüllü ayrılma teklifi Ekim toplamına dahil edilmedi."
          ]}
        ],
        not: "Sezonluk işe alım: Yılbaşı gibi yoğun dönemlerde mağaza, depo ve dağıtım işleri için yapılan kısa süreli işe alım. Challenger'ın bu rakamları, şirketlerin açıkladığı planlara dayanıyor.",
        kapak: { gorsel: "kapak-sayi5.jpg", gorselAciklama: "Beyaz bir kartta, üzerinde soluk bir yapay zekâ çipi simgesi bulunan ve soldan sağa kısalan mercan rengi çubuklar ile yükselen bir ok eşliğinde uzayan yeşil çubuklar; kartın iki yanında sade insan figürleri" },
        kaynaklar: [
          { ad: "Challenger, Gray & Christmas · Ekim 2026 raporu", url: "https://www.challengergray.com/blog/october-layoffs-at-three-year-low-seasonal-hiring-plans-up-26/", tip: "resmi" },
          { ad: "Yahoo Finance · Haber", url: "https://finance.yahoo.com/economy/article/layoffs-are-muted-and-companies-are-expanding-seasonal-hiring-plans-challenger-103000956.html", tip: "ikinci" },
          { ad: "HR Dive · Haftalık değerlendirme (istihdam verisi)", url: "https://www.hrdive.com/news/employment-growth-hits-unexpected-high-october-2026/874020/", tip: "ikinci" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM (5–7 haber) */
      haberler: [
        {
          id: "h1", kategori: "ta", tarih: "27 Ekim", tur: "Araştırma · Türkiye", gecenHafta: true,
          baslik: "Kariyer.net: Türkiye'de İK profesyonellerinin %92'si işinde yapay zekâ kullanıyor; %90'ı son işe alım kararının insanda kalmasını istiyor",
          ozet: "Kariyer.net'in 318 işveren temsilcisi ve İK profesyoneliyle yaptığı araştırmaya göre İK profesyonellerinin %92'si işinde yapay zekâdan yararlanıyor; ancak şirketlerin İK süreçlerinde yapay zekâ kullanım oranı %50 düzeyinde kalıyor. Bu oran geçen yıla göre 9 puan arttı. Yapay zekâ en çok işe alım ve aday taramasında, ardından eğitim ve gelişimde kullanılıyor.",
          ek: "Yapay zekâ kullanan her 8 şirketten 7'si İK'nın çalışma biçiminde en az bir değişiklik olduğunu söylüyor: %61'i veri ve analiz kullanımının arttığını, %60'ı tekrarlayan operasyonel işlerin azaldığını, %45'i daha stratejik işlere zaman ayırabildiğini belirtiyor. Katılımcıların %61'i başvuru tarama ve kısa listede, %60'ı veri analizi ve raporlamada, %56'sı ilan yazımında yapay zekânın öne çıkmasını istiyor; %90'ı ise son işe alım kararının ağırlıklı olarak insanda kalması gerektiğini düşünüyor. Kariyer.net CEO'su Fatih Uysal: \"Bir teknolojiyi kullanmaya başlamak, onu gerçekten benimsediğimiz anlamına gelmiyor.\"",
          not: "Araştırmayı bir işe alım platformu yaptı; katılımcıların nasıl seçildiği açıklanmadığı için sonuçlar Türkiye'deki tüm şirketleri temsil etmeyebilir.",
          kaynaklar: [
            { ad: "Kariyer.net · Araştırma duyurusu", url: "https://www.kariyer.net/ik-blog/insan-kaynaklarinda-yapay-zeka-kullanimi/", tip: "resmi" },
            { ad: "Pazarlama Türkiye · Haber", url: "https://pazarlamaturkiye.com/insan-kaynaklarinda-yapay-zeka-kullanimiik-profesyonellerinin-%92si-isinde-yapay-zekadan-yararlaniyor/", tip: "ikinci" }
          ]
        },
        {
          id: "h2", kategori: "ai-hr", tarih: "4 Kasım", tur: "Araştırma",
          baslik: "Workhuman: Takdir mesajlarında yapay zekâyla ilgili ifadelerin payı bir buçuk yılda iki katından fazla arttı",
          ozet: "Çalışan takdir platformu Workhuman, müşterilerinin 2,6 milyon takdir mesajını doğal dil işleme (metinleri otomatik çözümleyen yapay zekâ yöntemi) ile inceledi. Şirketin açıklamasına göre yapay zekâ ve dijital konulara değinen mesajların payı Ocak 2025'teki yaklaşık %1,6'dan Haziran 2026'da %3,8'e çıktı. Psikolojik güvenlikle ilgili ifadelerin payı %9,8'den %11,1'e yükseldi; iş yükü ve zorlanmaya işaret eden ifadeler Haziran 2026'da mesajların yaklaşık %17,2'sinde görüldü.",
          ek: "Workhuman'ın blog yazısına göre veri, yedi sektörden 35 müşterinin Ocak 2025–Haziran 2026 dönemindeki mesajlarından oluşuyor. Şirket, bu analizlerin teşhis değil sinyal sunduğunu belirtiyor.",
          not: "Veri, şirketin kendi platformundan ve kendi müşterilerinden geliyor; bağımsız bir araştırma değil.",
          kaynaklar: [
            { ad: "Workhuman · Basın bülteni (Yahoo Finance yayını)", url: "https://finance.yahoo.com/small-business/articles/workhuman-research-finds-employee-recognition-073400824.html", tip: "ikinci" },
            { ad: "Workhuman · Rapordan 10 bulgu", url: "https://www.workhuman.com/blog/10-stats-you-should-know-from-the-recognition-intelligence-report", tip: "resmi" }
          ]
        },
        {
          id: "h3", kategori: "ex", tarih: "28 Ekim", tur: "Araştırma", gecenHafta: true,
          baslik: "Gallup: ABD'de çalışan bağlılığı 15 yılın en düşük düzeyinde; en sert düşüş yapay zekâyı benimseyen kurumlardaki uzaktan ve hibrit çalışanlarda",
          ozet: "Gallup'un 28 Ekim'de yayımladığı veriye göre ABD'de işine bağlı çalışanların oranı 2026'nın üçüncü çeyreğinde 2 puan düşerek %29'a indi; bu, 2011'den bu yana en düşük oran. İşinden aktif olarak kopmuş çalışanların oranı %18'e çıktı. Gallup'a göre düşüş en çok yapay zekâyı iş süreçlerine entegre eden kurumlardaki tamamen uzaktan çalışanlarda (%38'den %33'e) ve hibrit çalışanlarda (%37'den %33'e) görüldü; bu kurumlardaki ofisten çalışanlarda değişim 1 puanla sınırlı kaldı.",
          ek: "Kendisinden ne beklendiğini kesinlikle bildiğini söyleyenlerin oranı %49'dan %46'ya, işte kendisini bir insan olarak önemseyen biri olduğunu kesinlikle söyleyenlerin oranı %40'tan %37'ye geriledi. Gallup, bulguların iletişimin ve yönetici desteğinin yapay zekâ entegrasyonuna ayak uydurup uydurmadığı sorusunu gündeme getirdiğini yazıyor. Araştırma, 5–19 Ağustos 2026'da 21.648 çalışanla yapıldı.",
          kaynaklar: [
            { ad: "Gallup · Araştırma", url: "https://www.gallup.com/workplace/716117/employee-engagement-below-30-first-time-years.aspx", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/employee-engagement-falls-to-lowest-level-in-15-years-gallup/873459/", tip: "ikinci" }
          ]
        },
        {
          id: "h4", kategori: "fow", tarih: "4 Kasım", tur: "Şirket açıklaması",
          baslik: "Canva, çalışanlarının %22'sini etkileyen yeniden yapılanma açıkladı",
          ozet: "Tasarım platformu Canva'nın açıkladığı yeniden yapılanma, TNW'nin haberine göre değişiklik 1.271 kişiyi, yani çalışanların %22'sini etkiliyor; bu kişiler işini kaybedecek, rol değiştirecek ya da Sidney'e taşınmaları istenecek. Şirket kaç kişinin işini kaybedeceğini açıklamadı. Kurucu ortak ve CEO Melanie Perkins çalışanlara yazdığı notta bunun \"13 yıllık tarihimizin kuşkusuz en zor anı\" olduğunu yazdı.",
          ek: "TNW'ye göre yönetim katmanları azaltılıyor ve Ocak'tan itibaren hibrit çalışanların çoğunun haftada iki-üç gün ofiste olması bekleniyor; ayrılanlara en az altı aylık maaş veriliyor. ACS Information Age'e göre Perkins notunda \"yeni teknoloji\"den söz etti ancak üretken yapay zekâya doğrudan değinmedi.",
          kaynaklar: [
            { ad: "TNW · Haber", url: "https://thenextweb.com/news/canva-restructure-1271-jobs-22-percent-layoffs", tip: "ikinci" },
            { ad: "ACS Information Age · Haber", url: "https://ia.acs.org.au/article/2026/canva-cuts-jobs-in-major-restructure-affecting-1-200-staff.html", tip: "ikinci" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Soru artık yapay zekâya gidiyor",
        ingilizce: "From Asking a Colleague → Asking AI",
        metin: "Bu haftanın iki verisi aynı noktaya işaret ediyor. Gallup'a göre çalışanların kendisinden ne beklendiğini bildiğini ve işte önemsendiğini hissetme oranları geriliyor; düşüş en çok yapay zekâyı benimseyen kurumların uzaktan ve hibrit çalışanlarında görülüyor. Clutch'ın anketi (Sayılarla gündem) ise çalışanların eskiden iş arkadaşına sorduğu soruları giderek yapay zekâya yönelttiğini ve yeni çalışanlara verilen mentorluğun azaldığını gösteriyor. İki veri birlikte okunduğunda, yapay zekâ yaygınlaştıkça beklentilerin netleşmesi ve deneyimli çalışandan öğrenme gibi eskiden gündelik temasla kendiliğinden gerçekleşen şeylerin ayrıca takip edilmesi gerekebileceği görülüyor.",
        once: { ad: "Gündelik temas", metin: "Çalışan sorusunu iş arkadaşına ya da yöneticisine sorar; beklentiler ve iş bilgisi bu temasla aktarılır." },
        sonra: { ad: "Yapay zekâ ile soru", metin: "Hızlı sorular yapay zekâya gider; yönetici teması ve mentorluk ayrıca planlanmazsa azalabilir." },
        dayanak: ["h3"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "ex", tarih: "4 Kasım", tur: "Araştırma",
        deger: "%76",
        baslik: "Clutch: Yapay zekâ kullanan çalışanların %76'sı iş arkadaşına sormaya utandığı bir soruyu yapay zekâya sormuş",
        metin: "İş hizmetleri platformu Clutch'ın anketine göre yapay zekâyı düzenli kullanan ABD'li çalışanların %76'sı, bir iş arkadaşına sormaktan utandığı bir iş sorusunu yapay zekâya sorduğunu söylüyor. Sorusu olduğunda ilk olarak yapay zekâya başvuranlar %45, önce bir iş arkadaşına soranlar ise %16.",
        karsilastirma: [
          { etiket: "Bir soruda ilk olarak yapay zekâya başvuranlar (%45)", deger: 45 },
          { etiket: "Bir soruda ilk olarak iş arkadaşına başvuranlar (%16)", deger: 16 }
        ],
        orneklem: "Yapay zekâyı düzenli kullanan 669 tam zamanlı ABD'li çalışan (Ekim 2026)",
        ozet: "Ankette öne çıkanlar:",
        maddeler: [
          "Çalışanların %76'sı, yeni çalışanların iş arkadaşlarından öğrenme fırsatını kaçırmasından endişe ediyor; %33'ü yeni çalışanlara verilen mentorluğun azaldığını fark ediyor.",
          "%51'i ekip arkadaşlarının kendisine daha az durum sorduğunu, %57'si yapay zekânın ekibinde silolar (ekip içi bölünme) yarattığını söylüyor.",
          "Yazım işlerinde çalışanların %64'ü yapay zekâya iş arkadaşından çok güveniyor; şirkete özgü bilgide ise %67'si iş arkadaşına daha çok güveniyor.",
          "Clutch analisti Hannah Hicklen: \"Şirketler mentorluk konusunda bilinçli davranmalı; yoksa yapay zekânın kazandırdığı zaman, hâlâ öğrenmekte olanların aleyhine işler.\""
        ],
        kaynaklar: [
          { ad: "Clutch · Basın bülteni", url: "https://clutch.co/press-releases/ai-coworker-questions", tip: "resmi" },
          { ad: "Clutch · Rapor", url: "https://clutch.co/resources/ai-coworker-questions", tip: "resmi" }
        ]
      },

      /* 4b · SEKTÖRDEN (perakende ve iç giyim; herkese açık bilgi, yorum yok) */
      sektorden: [],

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "25. Performans Yönetimi Zirvesi", tur: "Zirve", baslangic: "2026-11-11", bitis: "2026-11-11", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; performans yönetiminin 25 yılda geçirdiği değişim, yöneticilerin dönüşümü, yapay zekâ ve analitikle desteklenen uygulamalar ve çalışan bağlılığı konuşulacak.",
          url: "https://hrdergi.com/25-performans-yonetimi-zirvesi", konular: ["ik", "liderlik", "ai", "tce"] },
        { ad: "Türkiye Yapay Zekâ Zirvesi 2026", tur: "Zirve", baslangic: "2026-11-11", bitis: "2026-11-12", yer: "İstanbul · Wyndham Grand Levent (12 Kasım çevrim içi)",
          aciklama: "Türkiye Yapay Zekâ İnisiyatifi'nin zirvesi; kurumsal dönüşümde yapay zekâ ajanları, yapay zekâ güvenliği ve yönetişimi oturumları ve uygulamalı eğitimler var. 12 Kasım çevrim içi yayın ve eğitim günü.",
          url: "https://zirve.turkiye.ai/", konular: ["ai", "egitim"] },
        { ad: "5. Dijital İK Çağı Zirvesi", tur: "Zirve", baslangic: "2026-12-09", bitis: "2026-12-09", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; algoritmik kararlarda İK'nın rolü, insan verisi, beceri dönüşümü ve dijital çalışan deneyimi konuşulacak.",
          url: "https://hrdergi.com/5-dijital-ik-cagi-zirvesi", konular: ["ik", "ai", "tce", "egitim"] },
        { ad: "HBR Türkiye Business Summit 2026", tur: "Zirve", baslangic: "2026-12-03", bitis: "2026-12-03", yer: "İstanbul · Four Seasons Hotel at the Bosphorus",
          aciklama: "Harvard Business Review Türkiye'nin zirvesi; dijitalleşme, değişen organizasyon yapıları, yeni liderlik modelleri ve değişen çalışan beklentilerinin şirketlerin stratejik önceliklerine etkisi konuşulacak.",
          url: "https://event.hbrturkiye.com/register/hbr-turkiye-business-summit-2026", konular: ["liderlik"] },
        { ad: "People Make the Brand 2026", tur: "Etkinlik", baslangic: "2026-12-10", bitis: "2026-12-10", yer: "Yer açıklanmadı · çevrim içi kayıt",
          aciklama: "HBR Türkiye'nin etkinliği; liderlerin belirsizlik altında nasıl hareket ettiği, yapay zekânın işi yeniden şekillendirmesi, değişen çalışan beklentileri ve kurum kültürü ele alınacak.",
          url: "https://event.hbrturkiye.com/register/people-make-the-brand-2026", konular: ["liderlik", "ai", "tce"] }
      ]
    },
    {
      no: 4,
      donem: "26 Ekim – 1 Kasım 2026",
      yayin: "1 Kasım 2026",
      sonraki: "8 Kasım Pazar",
      okuma: 5,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "rapor", tarih: "26 Ekim", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "Gartner: Yönetim kurullarının dörtte üçü yapay zekâdan verim ve tasarruf bekliyor; hedefi verimlilikle aşan kurumlar yalnızca %3",
        ozet: "Gartner, 26 Ekim'de HR Symposium konferansında paylaştığı İK araştırmasında, yönetim kurulu üyelerinin dörtte üçünün yapay zekâdan verimlilik ve maliyet tasarrufu beklediğini açıkladı. Buna karşın kurumların yalnızca %3'ü maliyet tasarrufu hedeflerini verimlilik artışı yoluyla aşabiliyor. Gartner'dan CV Viverito'ya göre kurumların %38'i yapay zekâda bütçeyi aşmış durumda ve %85'i gelecek yıl daha fazla harcama yapmayı planlıyor. Gartner'ın 1.800'den fazla çalışanla yaptığı başka bir ankete göre yapay zekânın kazandırdığı zamanın yalnızca %21'i daha yenilikçi işlere yönlendiriliyor.",
        bolumler: [
          { baslik: "Neler açıklandı?", maddeler: [
            "Gartner İK biriminden kıdemli direktör analist CV Viverito: \"Kurumlar şu aşamada yapay zekâdan maliyet tasarrufu elde etmeyecek.\" Viverito'ya göre asıl fırsat, yapay zekâyı daha önce mümkün olmayan işler için kullanmak; örneğin çalışan zamanını yeni yetkinliklere, sonuçlara ve büyüme kaynaklarına kaydırmak.",
            "Viverito'ya göre kurumlar işi yeniden tasarladıkça kapasite zaten oluşuyor; zorlandıkları nokta bu kapasiteyi kullanılabilir hâle getirmek ve değerli olan işe yönlendirmek.",
            "Gartner'dan başkan yardımcısı analist Arj Bagga'ya göre yapay zekânın kurum için en çok nerede önemli olduğuna dair ortak bir bakış yoksa, işgücünün nasıl konumlanacağı ve yapay zekâ yatırımlarından nasıl değer alınacağı konusunda kopukluk oluşuyor. ITPro'nun aktardığına göre Gartner'ın Temmuz 2026 anketinde yöneticilerin %78'i yapay zekânın nerede değer yarattığı konusunda net bir uzlaşıya sahip değil."
          ]},
          { baslik: "Aynı konferanstan: İşe alım", maddeler: [
            "Gartner'dan kıdemli direktör analist Jamie Kohn'a göre başvuru sayıları son iki yılda iki katından fazla arttı; Kohn'a göre yapay zekâyı aday tarama ve değerlendirmenin dışında sonsuza dek tutmak sürdürülebilir değil. HR Dive'ın aktardığına göre Gartner, 2029'a kadar her dört adaydan birinin bir yapay zekâ aracı tarafından temsil edilebileceğini öngörüyor."
          ]},
          { baslik: "Dikkat edilecek noktalar", maddeler: [
            "Bu sayıda kullanılan haberler (HR Dive, The Register, ITPro), %3 ve %85 rakamlarının dayandığı anketin örneklem büyüklüğünü ve tarihini vermiyor.",
            "%21'lik oran, 1.800'den fazla çalışanla yapılan ayrı bir Gartner anketinden geliyor; yönetim kurulu beklentisiyle aynı ankete ait değil."
          ]}
        ],
        not: "Kapasite: Yapay zekânın işleri hızlandırmasıyla çalışanların elinde kalan zaman. Gartner'ın vurgusu, bu zamanın kendiliğinden ne maliyet tasarrufuna ne de yeni işe dönüştüğü; nereye gideceğinin ayrıca planlanması gerektiği.",
        kapak: { gorsel: "kapak-sayi4.jpg", gorselAciklama: "Yapay zekâ simgeli bir saatten çıkan kesikli akış çizgilerinin çoğunun yolda dağılıp söndüğü, yalnızca tek bir yeşil çizginin sağdaki çubuk grafikli karta ulaştığı illüstrasyon" },
        kaynaklar: [
          { ad: "Gartner · Basın bülteni", url: "https://www.gartner.com/en/newsroom/press-releases/2026-10-26-gartner-hr-research-finds-77-percent-of-board-members-expect-ai-to-deliver-productivity-and-cost-savings-yet-just-3-percent-of-organizations-exceed-cost-savings-goals-via-productivity", tip: "resmi" },
          { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/companies-are-not-saving-money-with-ai/873110/", tip: "ikinci" },
          { ad: "The Register · Haber", url: "https://www.theregister.com/ai-and-ml/2026/10/27/a-whopping-3-of-boardroom-execs-spy-productivity-and-costs-savings-from-ai/5305675", tip: "ikinci" },
          { ad: "ITPro · Haber", url: "https://www.itpro.com/business/business-strategy/organizations-will-not-generate-cost-savings-from-ai-at-this-point-just-3-percent-of-companies-have-recorded-cost-savings-with-ai-but-that-isnt-stopping-them-from-investing-more", tip: "ikinci" },
          { ad: "HR Dive · İşe alım oturumu", url: "https://www.hrdive.com/news/4-trends-explaining-why-recruiters-are-struggling-right-now/873036/", tip: "ikinci" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM (5–7 haber) */
      haberler: [
        {
          id: "h1", kategori: "ai-hr", tarih: "27 Ekim", tur: "Şirket duyurusu",
          baslik: "Dayforce, İK yazılımını yapay zekâ ajanları etrafında yeniden kurdu; yapay zekâ mülakat şirketi Ribbon'u satın alıyor",
          ozet: "İK ve bordro yazılımı Dayforce, kendi konferansı Dayforce Discover'da yapay zekâ ajanlarını merkeze alan yeni platformunu tanıttı. Şirketin açıklamasına göre ajanlar işe alımda aday bulma, ön eleme, mülakat planlama ve adayla iletişim işlerini üstlenecek; öğrenme ve performans yönetimi de yapay zekâ destekli hâle gelecek.",
          ek: "Dayforce, sesli ve görüntülü yapay zekâ mülakatları yapan Ribbon AI'ı satın almak için anlaşma imzaladı. Şirkete göre bazı ajanlar şimdiden kullanımda, diğer özellikler 2027 boyunca gelecek; fiyat rakamı açıklanmadı.",
          kaynaklar: [
            { ad: "Dayforce · Platform duyurusu", url: "https://www.globenewswire.com/news-release/2026/10/27/3389574/0/en/dayforce-unveils-the-agentic-hcm-platform.html", tip: "resmi" },
            { ad: "Dayforce · İşe alım ve gelişim duyurusu", url: "https://www.globenewswire.com/news-release/2026/10/27/3389571/0/en/dayforce-introduces-agentic-talent-experiences-to-transform-how-organizations-hire-and-develop-talent.html", tip: "resmi" },
            { ad: "IT Brief · Ribbon haberi", url: "https://itbrief.co.uk/story/dayforce-to-buy-ribbon-ai-for-recruiting-technology", tip: "ikinci" }
          ]
        },
        {
          id: "h2", kategori: "ai-hr", tarih: "27 Ekim", tur: "Analiz",
          baslik: "İşyeri şikâyetlerini yapay zekâ ajanı almalı mı? İK ajanı geliştiren şirketler bile ikiye bölünmüş durumda",
          ozet: "HR Brew, İK'ya özel yapay zekâ ajanı geliştiren beş şirketle, avukatlarla ve analistlerle görüşerek ajanların taciz ve benzeri işyeri suistimali bildirimlerini almasını inceledi. Wisq'ten ürün sorumlusu Clayton Holz'a göre yapay zekânın tutarlılığı ve her şeyin kayıt altında olması faydalı olabilir; şirketin ajanı, bir vakayı kaçırmaktansa fazla vaka işaretlemeye ayarlı. Lattice'ten Barbra Gago'ya göre ise asıl zorluk, hassas durumlarda gereken yönetişim, yetki, denetlenebilirlik ve insan gözetimini kurmak.",
          ek: "ABD'li hukuk bürosu Fisher Phillips'ten Dave Walton, suistimal ajana bildirildiğinde mahkemelerin bunu tüm şirkete yapılmış bildirim sayacağını düşünüyor: \"Şirket 'ajan bana söylemedi, bilmiyordum' diyemez.\" Synthesia'nın İK yöneticisi Laura Gonzalez'e göre ciddi bir endişesi olan kişi İK ekibinden biriyle konuşmak ister.",
          not: "Haberdeki hukuki değerlendirmeler ABD'deki avukatlara ait.",
          kaynaklar: [
            { ad: "HR Brew · Haber", url: "https://www.hr-brew.com/stories/workplace-misconduct-agentic-ai", tip: "ikinci" }
          ]
        },
        {
          id: "h3", kategori: "ta", tarih: "23 Ekim", tur: "Şirket duyurusu", gecenHafta: true,
          baslik: "Gap Inc., yılbaşı sezonu işe alımında yapay zekâ asistanı \"Bridgette\"i kullanıyor",
          ozet: "Gap Inc., mağaza ve dağıtım merkezlerindeki sezonluk işe alımda Paradox üzerine kurulu ve Workday Recruiting'e bağlı yapay zekâ asistanı Bridgette'i kullanıyor. Asistan adayların sorularını 7/24 yanıtlıyor, mülakatları planlıyor, hatırlatma gönderiyor ve adayı süreç boyunca bilgilendiriyor. Şirketin açıklamasına göre Haziran'dan bu yana 100'den fazla mağaza ve altı bölgesel dağıtım merkezini kapsayan pilotta yaklaşık 45.000 aday asistanı kullandı ve asistan 7.000'den fazla mülakat planladı.",
          ek: "Gap, sezon boyunca yaklaşık 200.000 başvuru bekliyor. HR Dive'ın aktardığına göre Gap, kaç kişiyi işe almayı hedeflediğine ilişkin soruya hemen yanıt vermedi.",
          kaynaklar: [
            { ad: "Gap Inc. · Resmî duyuru", url: "https://www.gapinc.com/en-us/articles/2026/10/gap-inc-reimagines-holiday-hiring-with-ai-tools-to", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/gap-ai-hiring-tool-bridgette/873179/", tip: "ikinci" }
          ]
        },
        {
          id: "h4", kategori: "ex", tarih: "27 Ekim", tur: "Araştırma",
          baslik: "TalentLMS: Eğitim alan çalışanların yarısından azı yeni çalışma yöntemini kalıcı olarak kullanıyor",
          ozet: "Kurumsal eğitim platformu TalentLMS'in ABD'de 1.500 çalışanla yaptığı araştırmaya göre çalışanların yarısından azı, eğitimini aldıkları yeni çalışma yöntemlerini tutarlı biçimde kullanıyor; üçte birinden fazlası zaman zaman eski yöntemlere dönüyor. Çalışanların %73'ü işi bitirmek için eski ve yeni yöntemleri karıştırıyor.",
          ek: "Yöneticisi de yeni yöntemi kullanan çalışanların %49'u yeni yöntemi tutarlı biçimde benimsiyor; yöneticisi kullanmayanlarda bu oran %22.",
          kaynaklar: [
            { ad: "TalentLMS · Basın bülteni", url: "https://www.prnewswire.com/news-releases/new-talentlms-research-reveals-the-habit-hugging-effect-in-the-us-workplace-302920717.html", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/workers-are-habit-hugging-despite-new-training/873252/", tip: "ikinci" }
          ]
        },
        {
          id: "h5", kategori: "fow", tarih: "26 Ekim", tur: "Şirket açıklaması",
          baslik: "Microsoft, küresel işgücünün yaklaşık %27'sine, 60.000 çalışana gönüllü ayrılma teklif etti",
          ozet: "AP'nin haberine göre Microsoft, yapay zekâya yoğun yatırım yaptığı bir dönemde 60.000 çalışanına, yani küresel işgücünün yaklaşık %27'sine gönüllü ayrılma teklif etti. Şirketin İK yöneticisi Amy Coleman'ın blog yazısına göre teklif Kanada, Hindistan, İngiltere ve ABD'deki uygun çalışanlara açık. Microsoft'un Haziran sonunda yaklaşık 223.000 tam zamanlı çalışanı vardı.",
          ek: "Coleman'ın yazısına göre program süreli, belirli kıdem seviyesinin altındaki çalışanları kapsıyor ve her birim teklifi sunmuyor; ayrılanlara mali destek ve kariyer planlama desteği veriliyor. Şirket Temmuz'da da yaklaşık 4.800 kadroyu azaltmıştı. Coleman: \"Gönüllü Ayrılma Teklifi bizim için yeni. Bundan öğreneceğiz. Aynı zamanda insanların en önemli işe odaklanmasına, yeni beceriler edinmesine ve uygun olduğunda Microsoft içinde yeni fırsatlar bulmasına yardım etmeyi sürdüreceğiz.\"",
          kaynaklar: [
            { ad: "Microsoft · Resmî blog yazısı", url: "https://blogs.microsoft.com/blog/2026/10/26/introducing-a-voluntary-exit-offer/", tip: "resmi" },
            { ad: "AP · Haber (Dakota News Now yayını)", url: "https://www.dakotanewsnow.com/2026/10/26/microsoft-offers-60000-employees-voluntary-buyouts-ai-spending-accelerates/?outputType=amp", tip: "ikinci" },
            { ad: "FOX Business · Haber", url: "https://www.fox29.com/news/microsoft-offers-voluntary-buyouts-60000-employees-tech-giant-reshapes-its-workforce", tip: "ikinci" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Tasarruf beklentisi, yeni ayrılık araçları",
        ingilizce: "From Productivity Promise → Workforce Decisions",
        metin: "Bu hafta iki gelişme aynı gerilimi farklı uçlardan gösteriyor. Gartner'ın verisi (ana gelişme), yapay zekâ harcaması artarken verimlilikten gelen tasarrufun henüz gerçekleşmediğini söylüyor. Microsoft ise yapay zekâya yoğun yatırım yaptığı bir dönemde, bu yılın başındaki daha dar kapsamlı teklifin ardından çok daha geniş bir gönüllü ayrılma programı başlatıyor. TalentLMS'in verisi de üçüncü bir halkayı ekliyor: Yeni çalışma biçimi, yönetici kendisi kullanmadıkça kalıcı olmuyor. İK için bunun anlamı, yapay zekâ gündeminin teknoloji seçiminden çok işgücü kararlarına taşınması: kadro planı, ayrılma seçenekleri ve yöneticilerin yeni çalışma biçimini benimsemesi aynı masada konuşulmaya başlıyor.",
        once: { ad: "Teknoloji gündemi", metin: "Yapay zekâ bir araç yatırımıdır; verim artışının kendiliğinden geleceği varsayılır." },
        sonra: { ad: "İşgücü gündemi", metin: "Kadro planı, ayrılma seçenekleri ve yönetici davranışı birlikte ele alınır." },
        dayanak: ["h4", "h5"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "ex", tarih: "26 Ekim", tur: "Araştırma",
        deger: "%52,6",
        baslik: "ZipRecruiter: Çalışanların %52,6'sı yapay zekânın işini daha keyifli hâle getirdiğini söylüyor; yeterli eğitim aldığını söyleyenler %28,9",
        metin: "ZipRecruiter'ın 2026 AI Worker Report'una göre ABD'li çalışanların %52,6'sı yapay zekânın işini daha keyifli hâle getirdiğini, %5,5'i ise tersini söylüyor. Ancak fark kademeler arasında belirgin: Üst düzey yöneticilerin %76,5'i yapay zekânın iş memnuniyetini artırdığını söylerken giriş seviyesindeki çalışanlarda bu oran %39,8.",
        karsilastirma: [
          { etiket: "Yapay zekâ iş memnuniyetimi artırdı diyen üst düzey yöneticiler (%76,5)", deger: 77 },
          { etiket: "Yapay zekâ iş memnuniyetimi artırdı diyen giriş seviyesi çalışanlar (%39,8)", deger: 40 }
        ],
        orneklem: "1.500'den fazla ABD'li çalışan (8–21 Eylül 2026)",
        ozet: "Raporda öne çıkanlar:",
        maddeler: [
          "Çalışanların %39,3'ü işverenin yapay zekâ kullanımını teşvik ettiğini söylüyor; yeterli eğitim aldığını söyleyenler %28,9, araçları tamamen kendi kendine öğrenenler %37,2.",
          "Yapay zekâ eğitimi almış olanların oranı üst düzey yöneticilerde %83,5, giriş seviyesindeki çalışanlarda %45,3."
        ],
        kaynaklar: [
          { ad: "ZipRecruiter · Rapor", url: "https://www.ziprecruiter-research.org/economic-insights-research/2026-ai-worker-report", tip: "resmi" },
          { ad: "Canadian HR Reporter · Haber", url: "https://www.hrreporter.com/focus-areas/culture-and-engagement/does-ai-make-work-more-enjoyable/395080", tip: "ikinci" }
        ]
      },

      /* 4b · SEKTÖRDEN (perakende ve iç giyim; herkese açık bilgi, yorum yok) */
      sektorden: [],

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "İstanbul Workplace Conference 2026", tur: "Konferans", baslangic: "2026-11-03", bitis: "2026-11-03", yer: "İstanbul · Point Hotel Barbaros",
          aciklama: "İnsan performansı, çalışma alanı stratejisi ve işin geleceği konuşulacak.",
          url: "https://www.istanbulworkplace.com/", konular: ["tce"] },
        { ad: "25. Performans Yönetimi Zirvesi", tur: "Zirve", baslangic: "2026-11-11", bitis: "2026-11-11", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; tema \"Çeyrek Asırlık Güvenle: Geleceğin Performans Kodları!\"",
          url: "https://hrdergi.com/25-performans-yonetimi-zirvesi", konular: ["ik"] },
        { ad: "Türkiye Yapay Zekâ Zirvesi 2026", tur: "Zirve", baslangic: "2026-11-11", bitis: "2026-11-12", yer: "İstanbul · Wyndham Grand Levent (12 Kasım çevrim içi)",
          aciklama: "Türkiye Yapay Zekâ İnisiyatifi'nin zirvesi; programda yapay zekâ ajanları oturumları da var. 12 Kasım'daki çevrim içi gün ücretsiz.",
          url: "https://zirve.turkiye.ai/", konular: ["ai"] },
        { ad: "5. Dijital İK Çağı Zirvesi", tur: "Zirve", baslangic: "2026-12-09", bitis: "2026-12-09", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; tema \"İK'nın Dijital Geleceğinin Tasarımında Geride Kalmayın!\"",
          url: "https://hrdergi.com/5-dijital-ik-cagi-zirvesi", konular: ["ik"] }
      ]
    },
    {
      no: 3,
      donem: "19–25 Ekim 2026",
      yayin: "25 Ekim 2026",
      sonraki: "1 Kasım Pazar",
      okuma: 6,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "ai-hr", tarih: "21 Ekim", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "Oracle, işgücü planlama, işe alım, ücret ve bordro için yedi yapay zekâ ajanı uygulaması tanıttı",
        ozet: "Oracle, 21 Ekim'de Las Vegas'taki HR Tech konferansında İK yazılımı Fusion Cloud HCM'in içinde çalışan yedi yeni yapay zekâ ajanı uygulamasını duyurdu. Uygulamalar üç alanı kapsıyor: işgücü planlama ve kadro yönetimi; aday bulma ve işe alım takibi; ücret planlaması ve bordro kontrolü. Şirketin açıklamasına göre uygulamalar hazırladıkları önerileri ve işlemleri kurumun mevcut inceleme ve onay süreçlerinden geçiriyor. Uygulamalar, Oracle'ın uzun süren ve çok adımlı işler için geliştirdiği Fusion Claw adlı altyapıda çalışıyor. Oracle kullanıma açılış tarihi ve fiyat açıklamadı.",
        bolumler: [
          { baslik: "Neler duyuruldu?", maddeler: [
            "İşgücü planlama: Workforce Orchestration, talepteki değişimi, maliyeti ve iş sürekliliğini birlikte gözeterek işgücü planı hazırlıyor; çalışanı geliştirme, başka role kaydırma, dışarıdan işe alma ve dış kaynak seçeneklerini tartıyor. Positions Command Center ise kadro, çalışan, işe alım, maliyet ve onay verisini birleştirip çakışmaları ve ileride doğabilecek riskleri gösteriyor.",
            "İşe alım: Candidate Sourcing, adayları gruplayıp iletişim ve takip adımlarını mevcut işe alım süreçleri ve onaylar içinde yürütüyor. Recruiting Command Center; ilan, aday, mülakat, geri bildirim ve teklif verisini tek yerde topluyor, ilerlemeye hazır adayları işaretliyor ve sonraki adımları onaya hazırlıyor.",
            "Ücret: Workforce Compensation, işverenin belirlediği bütçe, ücret kuralları ve hakkaniyet kriterlerine göre ücret önerileri hazırlıyor; öneriler insan incelemesi ve onayı için sunuluyor.",
            "Bordro: Payroll Command Center; çalışan verisi, puantaj, geriye dönük değişiklikler ve geçmiş örüntüleri inceleyerek olası bordro sorunlarını ve muhtemel nedenlerini buluyor. Payroll Activity Workspace ise bu dönemin ücret, bakiye ve maliyetlerini önceki dönemlerle karşılaştırıp önemli farkları gösteriyor."
          ]},
          { baslik: "Dikkat edilecek noktalar", maddeler: [
            "Oracle'dan Lew Thompson'a göre iş ve İK liderlerinin daha hızlı ve emin karar verebilmek için işgücünü bütünüyle görebilmesi gerekiyor. Duyuruda müşteri sayısı, verim artışı ya da tasarruf gibi bir rakam yer almıyor.",
            "HR Tech Edge, Oracle'ın bağımsız performans ölçümü ya da sayısal verim kazancı paylaşmadığını not ediyor.",
            "ERP Today'e göre ajanların ne kadar kendi başına çalışacağı her kurumda ayarlanabiliyor; istihdam kararlarının ve denetimin sorumluluğu müşteride kalıyor. Yayın, kurumlara onay kurallarını yazılı hâle getirmelerini, ücret ve işe alım önerilerini kimin inceleyeceğini belirlemelerini öneriyor.",
            "Aynı hafta iCIMS de Microsoft Teams içinde çalışan bir işe alım ajanı duyurdu: Ajan, ilgilenilmesi gereken adayları hatırlatıyor; yöneticiler adayı Teams'ten inceleyip geri bildirim ve onay verebiliyor. Şirkete göre son kararları insanlar veriyor; müşterilere açılması 26 Ekim'de başlıyor."
          ]}
        ],
        not: "Yapay zekâ ajanı uygulaması (agentic application): Soru yanıtlamakla kalmayıp bir işi adım adım yürüten, örneğin veriyi tarayıp sorun bulan ve düzeltme önerisini onaya sunan yazılım. \"Command center\" (komuta merkezi) ise ilgili tüm veriyi tek ekranda toplayıp neyin dikkat istediğini gösteren paneldir.",
        kapak: { gorsel: "kapak-sayi3.jpg", gorselAciklama: "İşgücü planı, işe alım, ücret ve bordro kartlarının ortadaki bir onay noktasında birleştiğini anlatan illüstrasyon" },
        kaynaklar: [
          { ad: "Oracle · Resmî duyuru", url: "https://www.oracle.com/news/announcement/oracle-introduces-claw-powered-fusion-agentic-applications-for-hr-2026-10-20/", tip: "resmi" },
          { ad: "iCIMS · Hiring Agent duyurusu", url: "https://www.icims.com/company/newsroom/fallrelease2026/", tip: "resmi" },
          { ad: "ERP Today · Haber", url: "https://erp.today/oracle-brings-claw-powered-agentic-applications-to-hr-and-payroll", tip: "ikinci" },
          { ad: "HR Tech Edge · Haber", url: "https://hrtechedge.com/talent-acquisition/oracle-launches-agentic-ai-applications-for-hr-teams/", tip: "ikinci" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM (5–7 haber) */
      haberler: [
        {
          id: "h1", kategori: "ai-hr", tarih: "21 Ekim", tur: "Şirket duyurusu",
          baslik: "Deel'in testi: En iyi yapay zekâ modeli gerçek bordro görevlerinin yalnızca %49'unu tam çözebiliyor",
          ozet: "Küresel bordro ve İK platformu Deel, yapay zekâ modellerini gerçek iş görevleriyle test eden Emet adlı bir laboratuvar kurdu. 8 ülkede 29 yerel bordro uzmanıyla hazırlanan 295 görevlik bordro testinde en iyi model, uzmanların kriterlerinin %90'ını karşılasa da görevlerin yalnızca %49'unu eksiksiz çözebildi. Şirket ayrıca bordro ve uluslararası istihdam sorularına odaklanan kendi model ailesi Pangaea'yı kullanıma almaya başladı.",
          ek: "Deel'e göre 601 soruluk uluslararası istihdam testinde en iyi model, internette arama yaparak bile bilgilerin %75'ini doğru verdi. Şirketin açıklamasına göre bordro modeli P1, en zor 110 görevde kriter karşılama oranını %55'ten %61'e çıkardı ve en iyi modelden yaklaşık 40 kat daha ucuz çalışıyor. Deel, modellerin kişisel ya da müşteri verisiyle eğitilmediğini belirtiyor.",
          not: "Bu sonuçlar Deel'in kendi hazırladığı testlere dayanıyor; şirket test sonuçlarını herkese açık sıralama tablolarında yayımladığını söylüyor.",
          kaynaklar: [
            { ad: "Deel · Resmî duyuru", url: "https://www.deel.com/blog/pangaea-emet-launch/", tip: "resmi" },
            { ad: "CPA Practice Advisor · Haber", url: "https://cpapracticeadvisor.com/2026/10/22/deel-launches-ai-lab-and-llms/192250", tip: "ikinci" }
          ]
        },
        {
          id: "h2", kategori: "ai-hr", tarih: "19 Ekim", tur: "Şirket duyurusu",
          baslik: "UKG, bordro hatalarını maaş gününden önce yakalamayı hedefleyen yapay zekâ özellikleri duyurdu",
          ozet: "İK, bordro ve vardiya yönetimi yazılımı UKG, sahada çalışan (frontline) işgücüne yönelik yeni yapay zekâ özelliklerini tanıttı. Şirketin açıklamasına göre sistem olağandışı bordro sonuçlarını belirleyip olası sorunu açıklıyor ve düzeltmeyi bordro uzmanının incelemesine hazırlıyor. Ayrıca personel açıklarını daha erken fark edip işe alma, başka role kaydırma ya da yeniden eğitme seçeneklerini değerlendirmeye yardım ediyor.",
          ek: "UKG, bu yetenekleri çalışanların ve yöneticilerin zaten kullandığı yapay zekâ araçlarına taşımak için de çalıştığını söylüyor. Duyuruda genel kullanım tarihi ve fiyat yer almıyor. MarketScale'in değerlendirmesine göre duyuruda uyarıların ne sıklıkla doğru çıktığına ya da ne kadar zaman kazandırdığına dair veri yok.",
          kaynaklar: [
            { ad: "UKG · Resmî duyuru", url: "https://www.ukg.com/company/newsroom/ukg-turns-workforce-intelligence-action-new-ai-frontline", tip: "resmi" },
            { ad: "MarketScale · Değerlendirme", url: "https://www.marketscale.com/industries/software-and-technology/ukgs-new-frontline-ai-aims-to-catch-payroll-problems-before-payday", tip: "ikinci" }
          ]
        },
        {
          id: "h3", kategori: "ta", tarih: "20 Ekim", tur: "Araştırma",
          baslik: "Greenhouse: ABD'li adayların %81'i hiç kimseyle görüşmeden reddedildiğini söylüyor",
          ozet: "İşe alım yazılımı Greenhouse'un beş ülkede 2.800'den fazla iş arayanla yaptığı araştırmanın ABD sonuçlarına göre adayların %81'i son bir yılda şirketten kimseyle konuşmadan reddedildi. Adayların %77'si iş ararken yapay zekâ kullanıyor; %60'ı ise başvurusu yapay zekâ yazmış gibi görünmesin diye yazım biçimini değiştirdiğini ya da değiştirmeyi düşündüğünü söylüyor.",
          ek: "Mülakata kadar gelenlerin %96'sının en az bir şikâyeti var; en sık şikâyet (%45) işverenden bir daha haber alamamak. Son bir yılda adayların %48'i yapay zekânın yürüttüğü bir mülakata girdi; yapay zekâ mülakatını kesinlikle reddedeceğini söyleyenler %7. Adayların %88'i, işverenlerin mülakatta yapay zekâ kullanımı konusunda şeffaf olmasını gerektiren en az bir yasal kural istiyor. Greenhouse'un İK yöneticisi Sharawn Tipton, \"Hatırlayabildiğim kadarıyla ilk kez iki taraf da işe alımın işlediğini düşünmüyor\" dedi.",
          kaynaklar: [
            { ad: "Greenhouse · Basın bülteni", url: "https://www.greenhouse.com/newsroom/6-in-10-job-seekers-are-rethinking-how-they-write-to-avoid-sounding-like-ai-even-as-most-use-it-in-their-search", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/job-seekers-say-theyre-still-being-ghosted-even-as-theyre-trying-harder/833774/", tip: "ikinci" }
          ]
        },
        {
          id: "h4", kategori: "pa", tarih: "20 Ekim", tur: "Şirket duyurusu",
          baslik: "Visier'in yapay zekâ asistanı, İK metriklerinin neden değiştiğini istatistiksel olarak açıklamaya başlıyor",
          ozet: "İşgücü analitiği şirketi Visier, yapay zekâ asistanı Vee'ye \"Diagnostics\" özelliğini ekledi. Şirketin açıklamasına göre özellik, istifaların artması ya da pozisyon doldurma süresinin uzaması gibi bir değişimin arkasındaki etkenleri istatistiksel modellerle buluyor, değerlendirdiği etkenleri sıralıyor, güven düzeyini belirtiyor ve yapılan analizin kaydını tutuyor.",
          ek: "Visier'e göre araç, belirli bir etken değiştirildiğinde sonucun nasıl etkileneceğini de modelleyip öneri sunuyor. Özellik şimdilik seçili müşterilere erken erişimde; genel kullanım 2027 kışı için yol haritasında ve Vee'ye ek ücret olmadan dahil. Duyuruda hangi istatistiksel yöntemlerin kullanıldığı belirtilmiyor.",
          kaynaklar: [
            { ad: "Visier · Basın bülteni", url: "https://www.prnewswire.com/news-releases/visier-launches-vee-diagnostics-capabilities-at-hrtech-2026-bringing-data-science-rigor-to-everyday-talent-decisions-302914244.html", tip: "resmi" },
            { ad: "HR Tech Edge · Haber", url: "https://hrtechedge.com/workplace-experience/visier-launches-ai-diagnostics-to-explain-workforce-trends/", tip: "ikinci" }
          ]
        },
        {
          id: "h5", kategori: "ex", tarih: "22 Ekim", tur: "Araştırma",
          baslik: "Gallup: ABD'de çalışanların yalnızca %41'i \"kaliteli iş\" ölçütlerini karşılayan bir işte",
          ozet: "Gallup, Jobs for the Future ve Families & Workers Fund'ın ikinci Amerikan İş Kalitesi Araştırması'na göre ABD'li çalışanların %41'i kaliteli bir işte çalışıyor; oran geçen yılla aynı. Kaliteli iş; adil ücret ve yan haklar, güvenli ve saygılı bir işyeri, gelişim fırsatı, kararlarda söz hakkı ve sürdürülebilir çalışma saatleri gibi asgari ölçütlerle tanımlanıyor.",
          ek: "Kaliteli işte çalışanlar hastalık ya da yaralanma nedeniyle %15 daha az iş günü kaçırıyor. Her dört çalışandan biri ayrımcılık ya da haksız muamele gördüğünü söylüyor. Axios'un aktardığına göre düşük kaliteli işlerde çalışanların bir yıl sonra başka bir işverende olma ihtimali yaklaşık iki kat. Axios'a göre anket 26 Ocak–24 Mart 2026 arasında 18–75 yaş arası 17.874 çalışanla yapıldı.",
          kaynaklar: [
            { ad: "Gallup · Araştırma sayfası", url: "https://www.gallup.com/analytics/691241/american-job-quality-study.aspx", tip: "resmi" },
            { ad: "Axios (Yahoo Finance) · Haber", url: "https://finance.yahoo.com/economy/articles/majority-americans-low-quality-jobs-040105964.html", tip: "ikinci" }
          ]
        },
        {
          id: "h6", kategori: "fow", tarih: "22 Ekim", tur: "Şirket açıklaması",
          baslik: "Barclays bu yıl yaklaşık 5.000 kişilik kadro azaltacak; kesintilerin %60'ı destek birimlerinde",
          ozet: "İngiliz bankası Barclays, 22 Ekim'deki üçüncü çeyrek sonuçları toplantısında bu yıl yaklaşık 5.000 tam zamanlı kadroyu azaltmayı beklediğini açıkladı; Reuters'a göre bu, çalışanlarının yaklaşık %5'i. Finans direktörü Anna Cross'a göre azaltmaların yaklaşık %60'ı, \"yapay zekâ çalışanlarımızı daha verimli kıldığı için daha az geliştirici\" de dahil olmak üzere destek birimlerinde olacak.",
          ek: "Cross'un Reuters'a aktarılan açıklamasına göre şimdiye kadar yaklaşık 1.000 kadro azaltıldı, kalanı yıl sonuna kadar azaltılacak. Banka, maliyetleri teknoloji yardımıyla kalıcı olarak düşürmek için yılın ikinci yarısında 300 milyon sterlin ek harcama yapıyor. CEO C.S. Venkatakrishnan ise yapay zekâyı büyük ölçekte kullanacaklarını söylerken \"Yapay zekâ pastanın kreması, pastanın kendisi değil\" dedi.",
          kaynaklar: [
            { ad: "Investing.com · Barclays çeyrek sonuçları toplantısı dökümü", url: "https://uk.investing.com/news/stock-market-news/earnings-call-transcript-barclays-posts-mixed-q3-2026-results-as-revenue-misses-93CH-4924843", tip: "ikinci" },
            { ad: "Reuters (Business Standard) · Haber", url: "https://www.business-standard.com/amp/companies/news/barclays-to-cut-5-000-jobs-in-ai-led-cost-drive-as-q3-profit-rises-12-126102201741_1.html", tip: "ikinci" },
            { ad: "TechRepublic · Haber", url: "https://www.techrepublic.com/article/news-barclays-job-cuts-ai-productivity-emea-uk/", tip: "ikinci" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Ajanların yeni adresi: bordro",
        ingilizce: "From Answering → Checking",
        metin: "Bu hafta HR Tech'te Oracle (ana gelişme) ve UKG, yapay zekâyı çalışan sorularını yanıtlamanın ötesine taşıyıp bordro çalışmadan önce veriyi tarayan, farkı açıklayan ve düzeltme öneren bir kontrol katmanı olarak konumladı; ikisinde de son onay bordro uzmanında kalıyor. Deel'in aynı hafta yayımladığı testler de bunun nedenine işaret ediyor: Modeller kuralları büyük ölçüde biliyor ama bir görevi baştan sona eksiksiz bitirmekte hâlâ zorlanıyor. İK açısından bu, bordro ekibinin rolünün hesap yapmaktan, yapay zekânın işaretlediği istisnaları incelemeye ve onaylamaya kayabileceği anlamına geliyor. Hangi farkın kimin onayına gideceğini önceden yazılı kurala bağlamak, bu araçlardan değer almanın ön koşulu olabilir.",
        once: { ad: "Soru yanıtlayan asistan", metin: "Çalışanın bordro sorusunu yanıtlar; hesap ve kontrol insanda kalır." },
        sonra: { ad: "Kontrol eden ajan", metin: "Bordro çalışmadan hatayı arar, düzeltme önerir; onay insanda kalır." },
        dayanak: ["h1", "h2"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "fow", tarih: "19 Ekim", tur: "Araştırma",
        deger: "%4",
        baslik: "Gartner CIO anketi: Rolleri insan–ajan iş birliğine göre yeniden tasarlama planı olan CIO'lar yalnızca %4",
        metin: "Gartner'ın 2.002 CIO ve teknoloji yöneticisiyle yaptığı ankete göre rolleri insanların ve yapay zekâ ajanlarının birlikte çalışacağı bir yapıya göre yeniden tasarlamak için açık planı olan CIO'ların oranı yalnızca %4. Gartner'a göre böyle bir planı olan kurumların, iş sonuçlarında daha iyi performans gösteren ve CEO'larının yapay zekâdan yüksek değer gördüğünü söylediği \"öncü\" kurumlar arasında olma ihtimali 2,4 kat daha yüksek.",
        karsilastirma: [
          { etiket: "Yapay zekâdan önemli ya da dönüştürücü değer elde ettiğini söyleyen CIO'lar", deger: 13 },
          { etiket: "Rolleri insan–ajan iş birliğine göre yeniden tasarlama planı olan CIO'lar", deger: 4 }
        ],
        orneklem: "2.002 CIO ve teknoloji yöneticisi (Mayıs–Temmuz 2026)",
        ozet: "Gartner'ın 2027 CIO ve Teknoloji Yöneticisi Gündemi anketinden öne çıkanlar:",
        maddeler: [
          "CIO'ların yalnızca %13'ü kurumlarının yapay zekâdan önemli ya da dönüştürücü değer elde ettiğini söylüyor; yapay zekâ kullanım senaryolarının başarı oranı yaklaşık beşte bir.",
          "CIO'ların %58'i yapay zekâdan maliyet iyileştirmesi sağlama baskısının arttığını söylüyor; %51'i yapay zekânın teknoloji çözümlerinin toplam sahip olma maliyetini artırmasını bekliyor.",
          "Bir yapay zekâ pilotunun ne zaman canlıya alınmayacağına dair kuralı olan CIO'lar %31; canlıdaki düşük değerli yapay zekâ uygulamalarını ne zaman durduracaklarına dair kuralı olanlar ise %17.",
          "Katılımcıların %40'ı 2027'de BT çalışan sayısının artmasını bekliyor; artışın özellikle siber güvenlik ile veri ve analitik alanlarında olması bekleniyor.",
          "Gartner'dan Alicia Mullery'ye göre öncü kurumları asıl farklılaştıran şey işgücünün yeniden tasarımı; Mullery'ye göre teknoloji işlerinde daha az sayıda farklı rol türü olacak, her rolün sorumluluk alanı ise genişleyecek."
        ],
        kaynaklar: [
          { ad: "Gartner · Basın bülteni", url: "https://www.gartner.com/en/newsroom/press-releases/2026-10-19-gartner-survey-finds-only-13-percent-of-cios-say-their-enterprise-has-realized-significant-or-transformational-value-from-ai", tip: "resmi" },
          { ad: "CIO Dive · Haber", url: "https://www.ciodive.com/news/gartner-survey-CIOs-workforce-revamp/833405/", tip: "ikinci" }
        ]
      },

      /* 4b · SEKTÖRDEN (perakende ve iç giyim; herkese açık bilgi, yorum yok) */
      sektorden: [
        { tarih: "2026-09-16", sirket: "Mavi · LC Waikiki", tur: "Ödül",
          baslik: "Youth Awards 2026'da perakendeden iki işveren markası ödülü",
          metin: "Youthall'un düzenlediği ödüllerde kazananlar gençlerin oylarıyla belirlendi.",
          kazananlar: [
            { sirket: "Migros", derece: "Altın", kategori: "Perakende Şirketi" },
            { sirket: "Mavi", derece: "Gümüş", kategori: "Perakende Şirketi" },
            { sirket: "Starbucks Alshaya", derece: "Bronz", kategori: "Perakende Şirketi" },
            { sirket: "LC Waikiki", derece: "Bronz", kategori: "Çalışan Değer Önermesi (EVP)", proje: "Büyük Kalplerle, Büyük Hedeflere" }
          ],
          konular: ["isveren"],
          kaynaklar: [{ ad: "Youthall · Youth Awards 2026 kazananları", url: "https://www.youthall.com/en/youth-awards/winners/2026/?hl=tr+", tip: "resmi" }] },
        { tarih: "2026-09-02", sirket: "LC Waikiki", tur: "Eğitim",
          baslik: "LC Waikiki çalışanları için \"Dijital Teknolojiler ve Yapay Zekâ Okulu\" açtı",
          metin: "Kurumsal Akademi çatısı altında, Yıldız Teknik Üniversitesi Teknoloji Transfer Ofisi işbirliğiyle yürütülen program 8 modül ve 27 oturumdan oluşuyor; farklı birimlerden 450 çalışan katılıyor. Şirket, programın ileride üniversite öğrencileri ve çalışanların çocukları gibi farklı gruplara da genişletilmesini hedefliyor.",
          konular: ["egitim", "ai"],
          kaynaklar: [{ ad: "İnternet Haber · Haber", url: "https://www.internethaber.com/lc-waikiki-calisanlari-icin-dijital-teknolojiler-ve-yapay-zeka-okulunu-hayata-gecirdi-2457701h.htm", tip: "ikinci" }] },
        { tarih: "2026-07-16", sirket: "Dagi · Rossmann Türkiye", tur: "Ödül",
          baslik: "Stevie Great Employers 2026'da perakende ve iç giyimden üç ödül",
          kazananlar: [
            { sirket: "Rossmann Türkiye", derece: "Altın", kategori: "Esnek ve Hibrit Çalışma Modelleri" },
            { sirket: "Dagi", derece: "Gümüş", kategori: "En İyi Liderlik Gelişim Programı" },
            { sirket: "Dagi", derece: "Bronz", kategori: "Yeni Çalışan Oryantasyonu" }
          ],
          konular: ["egitim", "liderlik", "tce"],
          kaynaklar: [{ ad: "Stevie Awards · 2026 kazananları", url: "https://hr.stevieawards.com/awards/sage-winners/2026/hr-achievement-category-winners/", tip: "resmi" }, { ad: "Stevie Blog · Kazananlar duyurusu", url: "https://blog.stevieawards.com/blog/winners-in-2026-stevie-awards-for-great-employers-announced", tip: "resmi" }] }
      ],

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "İstanbul Workplace Conference 2026", tur: "Konferans", baslangic: "2026-11-03", bitis: "2026-11-03", yer: "İstanbul · Point Hotel Barbaros",
          aciklama: "İnsan performansı, çalışma alanı stratejisi, işin geleceği, ofis tasarımı ve iş hayatında uzun ömürlülük konuşulacak.",
          url: "https://www.istanbulworkplace.com/", konular: ["tce"] },
        { ad: "25. Performans Yönetimi Zirvesi", tur: "Zirve", baslangic: "2026-11-11", bitis: "2026-11-11", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; performans yönetiminin geleceği, yapay zekâ ve veri odaklı yaklaşımlar gündemde.",
          url: "https://hrdergi.com/25-performans-yonetimi-zirvesi", konular: ["ik", "ai"] },
        { ad: "Türkiye Yapay Zekâ Zirvesi 2026", tur: "Zirve", baslangic: "2026-11-11", bitis: "2026-11-12", yer: "İstanbul · Wyndham Grand Levent (12 Kasım çevrim içi)",
          aciklama: "Türkiye Yapay Zekâ İnisiyatifi'nin zirvesi; programda yapay zekâ ajanları ve kurum kültürünün bu dönüşüme hazır olup olmadığı üzerine bir oturum da var.",
          url: "https://zirve.turkiye.ai/", konular: ["ai", "liderlik"] },
        { ad: "5. Dijital İK Çağı Zirvesi", tur: "Zirve", baslangic: "2026-12-09", bitis: "2026-12-09", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; yapay zekâ çağında İK'nın rolü, yapay zekâ etiği, veri gizliliği ve people analytics konuşulacak.",
          url: "https://hrdergi.com/5-dijital-ik-cagi-zirvesi", konular: ["ik", "ai", "tce"] }
      ]
    },
    {
      no: 2,
      donem: "12–18 Ekim 2026",
      yayin: "18 Ekim 2026",
      sonraki: "25 Ekim Pazar",
      okuma: 6,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "ai-hr", tarih: "13 Ekim", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "Workday, İK işlerini arka planda yürüten \"otomatik pilot\" yapay zekâ ajanlarını tanıttı",
        ozet: "Workday, 13 Ekim'de Las Vegas'taki Workday Rising etkinliğinde işe alım, bordro, muhasebe ve BT için arka planda çalışan yapay zekâ ajanlarını duyurdu. Şirketin açıklamasına göre ajanlar her müşterinin mevcut politika, yetki ve onay kurallarına uyuyor; hangi işin otomatik yapılacağına, hangisinin insan onayı gerektireceğine müşteri karar veriyor ve ajanların her işlemi kayda geçiyor. İşe alım ajanı şimdilik yalnızca erken kullanıcılara açık; genel kullanım 2027 başında planlanıyor. Workday aynı gün, insanların ve yapay zekâ ajanlarının sistemlere erişimini yöneten C1.ai'yi satın alacağını açıkladı.",
        bolumler: [
          { baslik: "Neler duyuruldu?", maddeler: [
            "İşe alım ajanı: Açık pozisyonları izliyor, hedef tarihte dolmama riski olan rolleri işaretliyor, aday buluyor, adayın güçlü ve eksik yanlarını işe alım uzmanına sunuyor ve mülakatları planlıyor. Adaylara gidecek mesajlar uzmanın onayı olmadan gönderilmiyor.",
            "Bordro ajanı: Bordro çalıştırılmadan önce verideki eksikleri ve olası sorunları yakalayacak. Erken kullanıcılara 2027 başında açılması planlanıyor.",
            "Decision Intelligence: İK ekiplerinin dışarıdan işe alım, şirket içinde yetiştirme ve geçici çalışan gibi seçenekleri maliyet, süre ve risk açısından karşılaştırmasını sağlıyor. Workday'e göre İK ve finans müşterilerinin kullanımına açık.",
            "Work Intelligence: Yapay zekânın her roldeki görevleri nasıl değiştirdiğini gösteriyor ve bu görevleri gereken becerilerle eşleştiriyor. Şimdilik erken erişimde.",
            "Aday profili: Workday ile işe alım yapan şirketlere başvuran adaylar bilgilerini bir kez kaydedip sonraki başvurularda yeniden kullanabilecek. 2027 başında bekleniyor."
          ]},
          { baslik: "Dikkat edilecek noktalar", maddeler: [
            "Workday'e göre işe alım süresi \"haftalardan günlere\" inebilir; bu bir ölçüm sonucu değil, şirketin beklentisi.",
            "C1.ai satın alımının, Workday'in 31 Ocak 2027'de biten mali yılının son çeyreğinde tamamlanması bekleniyor; bedel açıklanmadı.",
            "UC Today'in değerlendirmesine göre öne çıkan ürünlerin bir kısmı hâlâ erken erişimde. Yazının diginomica'dan aktardığına göre Dow'dan Sarah Jo Rowley, ajanları henüz devreye almadıklarını; bunun bir nedeninin, faturayı İK'nın değil BT'nin ödemesinden doğan bütçe tartışması olduğunu söylüyor."
          ]}
        ],
        not: "Otomatik pilot (autopilot): Workday'in, kullanıcı bir şey sormadan arka planda çalışıp işi tamamlayan ajanlar için kullandığı ad. Workday'in yapay zekâ yöneticisi Joel Hellermark'ın deyişiyle eski yaklaşımda yapay zekâ bir \"yardımcı pilot\" gibiydi: yalnızca bir şey sorulduğunda devreye giriyordu.",
        kapak: { gorsel: "kapak-sayi2.jpg", gorselAciklama: "Arka planda kendi başına ilerleyen İK süreçlerini ve onay noktasında bekleyen insanı anlatan illüstrasyon" },
        kaynaklar: [
          { ad: "Workday · Otomatik pilot ajanlar duyurusu", url: "https://newsroom.workday.com/2026-10-13-Workday-Launches-Autopilot-Agents-That-Get-Real-Work-Done-Across-HR,-Finance,-and-IT", tip: "resmi" },
          { ad: "Workday · Decision Intelligence duyurusu", url: "https://newsroom.workday.com/2026-10-13-Workday-Brings-Decision-Intelligence-to-HR-and-Finance,-Helping-Teams-Weigh-Workforce-and-Financial-Decisions-Together", tip: "resmi" },
          { ad: "Workday · C1.ai satın alma duyurusu", url: "https://newsroom.workday.com/2026-10-13-Workday-to-Acquire-C1-ai,-a-Leading-Agentic-Identity-Platform-for-People-and-Agents", tip: "resmi" },
          { ad: "Workday · Work Intelligence duyurusu", url: "https://newsroom.workday.com/2026-10-13-Workday-Introduces-Work-Intelligence-to-Help-Customers-Design-Work-for-AI", tip: "resmi" },
          { ad: "Workday · Aday profili duyurusu", url: "https://newsroom.workday.com/2026-10-13-New-Workday-Candidate-Profile-Lets-Job-Seekers-Save-Their-Information-Once-and-Use-It-Every-Time-They-Apply-Through-Workday", tip: "resmi" },
          { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/workday-brings-autopilots-finance-autonomous-ai-bet/832890/", tip: "ikinci" },
          { ad: "UC Today · Değerlendirme", url: "https://uctoday.com/workday-rising-verdict-the-latest-promises-tested", tip: "ikinci" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM (5–7 haber) */
      haberler: [
        {
          id: "h1", kategori: "ai-hr", tarih: "13 Ekim", tur: "Şirket duyurusu",
          baslik: "Workday, insanların ve yapay zekâ ajanlarının sistem erişimini yöneten C1.ai'yi satın alıyor",
          ozet: "Workday, insanlara ve yapay zekâ ajanlarına e-posta, müşteri yönetimi, finans ve bulut sistemlerine ihtiyaç anında erişim veren, ihtiyaç bitince bu erişimi kaldıran C1.ai'yi satın almak için anlaşma imzaladı. Satışın Workday'in 31 Ocak 2027'de biten mali yılının son çeyreğinde tamamlanması bekleniyor; bedel açıklanmadı.",
          ek: "Workday'den Gerrit Kazmaier, bugünün şirketlerinin insanlardan ve yapay zekâ ajanlarından oluşan karma bir işgücüyle çalıştığını söyledi. C1.ai'nin kurucusu Alex Bovee'ye göre şirketler yapay zekâ dönemini eski usul BT talepleriyle güvene alamaz. Duyuruda, C1.ai'nin kendi araştırmasına göre büyük ABD şirketlerinin %95'inin otonom ajan kullandığı belirtiliyor.",
          kaynaklar: [
            { ad: "Workday · Resmî duyuru", url: "https://newsroom.workday.com/2026-10-13-Workday-to-Acquire-C1-ai,-a-Leading-Agentic-Identity-Platform-for-People-and-Agents", tip: "resmi" },
            { ad: "UC Today · Değerlendirme", url: "https://uctoday.com/workday-rising-verdict-the-latest-promises-tested", tip: "ikinci" }
          ]
        },
        {
          id: "h2", kategori: "ai-hr", tarih: "8 Ekim", tur: "Araştırma", gecenHafta: true,
          baslik: "Gartner: Yapay zekâ kullanması beklenen çalışanların %47'si benimsemeye direniyor",
          ozet: "Gartner'ın 2026'nın ilk çeyreğinde 11.838 çalışanla yaptığı ankete göre çalışanların %35'ten azı genel iyi oluşunun iyi düzeyde olduğunu söylüyor. İşte yapay zekâ kullanması beklenen çalışanların %47'si ise bu araçları benimsemeye direnç gösteriyor.",
          ek: "Gartner'dan Nicole Paripurana'ya göre işte yapay zekânın geleceği yalnızca verimlilikle ilgili değil; kurumlar yapay zekâyı sağlıksız çalışma kalıplarını fark etmek, sürtünmeyi azaltmak ve desteği kişiselleştirmek için de kullanabilir. HR Dive araştırmayı 14 Ekim'de haberleştirdi.",
          kaynaklar: [
            { ad: "Gartner · Basın bülteni", url: "https://www.gartner.com/en/newsroom/press-releases/2026-10-8-gartner-hr-research-reveals-fewer-than-35-percent-of-employees-report-good-levels-of-overall-wellness", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/hr-leaders-may-be-able-to-use-ai-to-improve-employee-wellness/832960/", tip: "ikinci" }
          ]
        },
        {
          id: "h3", kategori: "ta", tarih: "14 Ekim", tur: "Araştırma",
          baslik: "İşe alım uzmanlarının en büyük stres kaynağı yapay zekâyla parlatılmış özgeçmişler",
          ozet: "Employ'un ABD'de 1.200'den fazla işe alım uzmanı ve yöneticiyle yaptığı Recruiter Nation 2026 araştırmasına göre katılımcıların %33'ü en büyük stres kaynağı olarak yapay zekâyla parlatılmış özgeçmişleri gösteriyor. Yapay zekâ kaynaklı aday sahteciliğini doğrulanmış olarak yaşadığını söyleyenlerin oranı bir yılda %23'ten %27'ye çıktı.",
          ek: "Katılımcıların %66'sı yapay zekânın işini kolaylaştırdığını söylüyor. Kullandıkları ana işe alım sisteminden memnun olanların oranı ise %82'den %69'a düştü; %64'ü önümüzdeki 1–2 yılda sistem değiştirmeye en azından biraz yatkın. Anket Ağustos 2026'da Zogby Analytics tarafından yapıldı.",
          kaynaklar: [
            { ad: "Employ · Basın bülteni", url: "https://www.prnewswire.com/news-releases/ai-polished-resumes-are-top-stressor-for-recruiters-employ-report-finds-302908070.html", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/ai-is-the-root-of-recruiters-biggest-stressors-survey-says/833223/", tip: "ikinci" }
          ]
        },
        {
          id: "h4", kategori: "pa", tarih: "13 Ekim", tur: "Veri analizi",
          baslik: "Revelio Labs: ABD bankalarında kariyerin başındaki çalışan sayısı geriliyor",
          ozet: "İşgücü verisi şirketi Revelio Labs'ın analizine göre ABD bankalarında kariyerinin başındaki (kıdemsiz) çalışan sayısı Ekim 2022'ye göre %4,7 daha düşük; kıdemli rollerde ise artış sürüyor. Araştırmacılara göre düşüş, yapay zekâya en açık rollerde yoğunlaşmıyor; bankalar yapay zekâ tarafından otomatikleştirilmekten çok onun etrafında yeniden yapılanıyor.",
          ek: "Düşüş işten ayrılmalardan değil, daha az işe alımdan kaynaklanıyor; araştırmacılar 2022'deki faiz döngüsünün de muhtemelen etkili olduğunu belirtiyor. Kıdemli rollerin yaklaşık dörtte üçü şirket içinden dolduruluyor; yazarlar daha az kıdemsiz işe alımın ileride kıdemli rollerin ihtiyaç duyduğu deneyimi azaltabileceği uyarısını yapıyor.",
          kaynaklar: [
            { ad: "Revelio Labs · Analiz", url: "https://www.reveliolabs.com/news/ai-and-work/ai-junior-bankers-hiring-data", tip: "resmi" }
          ]
        },
        {
          id: "h5", kategori: "ex", tarih: "13 Ekim", tur: "Araştırma",
          baslik: "Jabra: Yöneticisi yapay zekâda yetkin olan çalışan, yapay zekâyı çok daha sık kullanıyor",
          ozet: "Jabra'nın altı ülkede 6.000'den fazla bilgi çalışanıyla yaptığı WorkLife araştırmasına göre yöneticisini yapay zekâ konusunda yetkin gören çalışanların %65'i yapay zekâyı her gün kullanıyor; bu oran diğerlerinde %27. Kariyer iyimserliği de yetkin yöneticisi olanlarda 10 üzerinden 8,3, olmayanlarda 5,5.",
          ek: "Üst yöneticilerin %30'u yapay zekâyı yoğun kullanırken yönetici olmayan çalışanlarda bu oran %8. Yönetici olmayanların %64'ü hiç eğitim almadığını ya da yalnızca kısa bir tanıtım aldığını söylüyor; üst yöneticilerde bu oran %26. Anket Mayıs 2026'da Toluna tarafından yapıldı.",
          kaynaklar: [
            { ad: "Jabra · Basın bülteni", url: "https://www.globenewswire.com/news-release/2026/10/13/3379475/0/en/jabra-worklife-report-unveils-a-productivity-paradox-ai-is-giving-workers-time-back-but-they-re-not-working-any-less.html", tip: "resmi" },
            { ad: "IT Brief UK · Haber", url: "https://itbrief.co.uk/story/jabra-study-finds-ai-adds-work-boosts-collaboration", tip: "ikinci" }
          ]
        },
        {
          id: "h6", kategori: "fow", tarih: "14 Ekim", tur: "Resmî rapor",
          baslik: "Fed: 12 bölgeden 5'inde bazı firmalar yapay zekâ yatırımı sonrası daha az işe alıyor",
          ozet: "ABD Merkez Bankası'nın (Fed) 14 Ekim'de yayımladığı Bej Kitap'a (Beige Book) göre 12 bölgeden 5'i, bazı firmaların yapay zekâya yatırım yapıp verimliliği artırdıktan sonra ayrılanların yerini doldurmayarak kadroyu küçülttüğünü, işe alımı ertelediğini ya da daha az yeni iş yaratmayı beklediğini bildirdi. Bölgelerin çoğu ise toplam istihdamda çok az değişiklik olduğunu ya da hiç değişiklik olmadığını aktardı.",
          ek: "Rapora göre uzmanlık gerektiren teknik işlerde ve vasıflı zanaat işlerinde eleman sıkıntısı sürüyor. Fed hangi beş bölgeden söz ettiğini bu özet bölümünde belirtmedi.",
          not: "Bej Kitap, Fed'in 12 bölgesindeki iş dünyası temsilcileriyle yapılan görüşmelere dayanan bir özet; resmî istatistik değil, erken gözlem niteliğinde.",
          kaynaklar: [
            { ad: "Federal Reserve · Bej Kitap özeti", url: "https://www.federalreserve.gov/monetarypolicy/beigebook202610-summary.htm", tip: "resmi" },
            { ad: "24/7 Wall St. · Haber", url: "https://247wallst.com/investing/2026/10/15/the-fed-just-found-ai-is-starting-to-cost-jobs-in-5-of-its-12-districts/", tip: "ikinci" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Çıkarmadan çok, almamak",
        ingilizce: "From Layoffs → Fewer Hires",
        metin: "Bu haftanın verileri, yapay zekânın istihdama etkisinin büyük işten çıkarma duyurularından çok sessiz bir yoldan geldiğini düşündürüyor: boşalan kadroların doldurulmaması, ertelenen işe alımlar ve kariyerin ilk basamaklarında daralma (ABD bankalarında; Revelio'ya göre bunda faiz döngüsü de etkili). Bu tür bir değişim işten çıkarma istatistiklerinde pek görünmez; İK açısından izlenmesi gereken göstergeler işe alım, iç terfi ve kıdemsiz kadro akışları olabilir. Kadroda kalanlar tarafında ise yapay zekâ kullanımının, yöneticinin yapay zekâ yetkinliğiyle güçlü biçimde ilişkili olduğu görülüyor.",
        once: { ad: "İşten çıkarma", metin: "Etki, duyurulan kadro azaltmalarıyla ölçülür." },
        sonra: { ad: "Daha az işe alım", metin: "Etki, doldurulmayan kadrolarda ve daralan giriş seviyesinde ortaya çıkar." },
        dayanak: ["h4", "h5", "h6"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "ta", tarih: "14 Ekim", tur: "Araştırma",
        deger: "%15",
        baslik: "Oyster: Yapay zekâ becerisi isteyen ilanların payı 2022'den bu yana üç katına çıktı",
        metin: "Oyster üzerinden işe alım yapılan pozisyonlarda yapay zekâ becerisi isteyenlerin payı 2022'de yaklaşık %5'ken 2026'nın ilk yarısında %15'e ulaştı. Rakamlar yalnızca Oyster platformundaki ilanları yansıtıyor, tüm piyasayı değil.",
        karsilastirma: [
          { etiket: "2022", deger: 5 },
          { etiket: "2025", deger: 10 },
          { etiket: "2026 ilk yarı", deger: 15 }
        ],
        orneklem: "Yaklaşık 15 bin iş tanımı (2022–Haziran 2026) ve ABD, İngiltere, Kanada ve Avrupa'dan 1.000'den fazla İK yöneticisiyle anket (Ağustos 2026)",
        ozet: "Küresel istihdam platformu Oyster'ın kendi ilan verisine ve İK yöneticileriyle yaptığı ankete dayanan rapordan öne çıkanlar:",
        maddeler: [
          "Yapay zekâ becerisi eksik olduğunda şirketlerin %53'ü mevcut çalışanları eğitmeyi, %31'i eğitimle dışarıdan işe alımı birlikte kullanmayı, %14'ü ağırlıklı olarak dışarıdan işe almayı tercih ediyor.",
          "Son 12 ayda mevcut rollere yapay zekâ beklentisi ekleyen şirketlerin %62'sinde ne unvan ne de ücret değişti.",
          "Teknik olmayan rollere yapay zekâ beklentisi ekleyen şirketlerin %46'sı bu değişikliği resmî olarak duyurmadı.",
          "Adaylara yapay zekâyla ne geliştirdiklerini soran şirketlerin %53'ünde bu yanıt işe alım ya da ücret kararını etkilemiyor.",
          "Platform verisinde yapay zekâ becerisi istenen pozisyonların payı pazarlama koordinatörlerinde %17, işe alım uzmanlarında %15."
        ],
        kaynaklar: [
          { ad: "Oyster · Rapor sayfası", url: "https://www.oysterhr.com/ai-talent-report-2026", tip: "resmi" },
          { ad: "Oyster · Basın bülteni (Yahoo Finance)", url: "https://finance.yahoo.com/technology/ai/articles/oyster-2026-global-ai-talent-130000414.html", tip: "resmi" },
          { ad: "Unite.AI · Haber", url: "https://unite.ai/oyster-2026-global-ai-talent-report-skills-job-definitions", tip: "ikinci" }
        ]
      },

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "34. PERYÖN İnsan Odağında Yönetim Kongresi", tur: "Kongre", baslangic: "2026-10-20", bitis: "2026-10-21", yer: "İstanbul · Haliç Kongre Merkezi",
          aciklama: "Türkiye İnsan Yönetimi Derneği'nin (PERYÖN) yıllık kongresi; teknoloji ve yapay zekânın işi, liderliği ve öğrenme modellerini nasıl dönüştürdüğü ele alınacak.",
          url: "https://www.peryonkongre.com/" },
        { ad: "25. Performans Yönetimi Zirvesi", tur: "Zirve", baslangic: "2026-11-11", bitis: "2026-11-11", yer: "İstanbul · Sheraton Grand Ataşehir",
          aciklama: "HRdergi'nin zirvesi; performans yönetiminin geleceği, yapay zekâ ve veri odaklı yaklaşımlar gündemde.",
          url: "https://hrdergi.com/25-performans-yonetimi-zirvesi" },
        { ad: "5. Dijital İK Çağı Zirvesi", tur: "Zirve", baslangic: "2026-12-09", bitis: "2026-12-09", yer: "İstanbul",
          aciklama: "HRdergi'nin zirvesi; yapay zekâ çağında İK'nın rolü, yapay zekâ etiği, veri gizliliği ve people analytics konuşulacak.",
          url: "https://hrdergi.com/5-dijital-ik-cagi-zirvesi" },
        { ad: "HR Tech 2026", tur: "Dünyadan · Konferans ve fuar", baslangic: "2026-10-20", bitis: "2026-10-22", yer: "Las Vegas",
          aciklama: "Dünyanın en büyük İK teknolojisi fuarı; yeni İK yazılımları ve yapay zekâ ürünleri genellikle burada tanıtılıyor.",
          url: "https://www.hrtechnologyconference.com/press-releases/built-hr-designed-action-hr-tech-2026-set-october-20-22-las-vegas" }
      ]
    },
    {
      no: 1,
      donem: "5–11 Ekim 2026",
      yayin: "11 Ekim 2026",
      sonraki: "18 Ekim Pazar",
      okuma: 6,

      /* 1 · HAFTANIN ANA GELİŞMESİ */
      ana: {
        id: "ana", kategori: "ai-hr", tarih: "1–8 Ekim", tur: "Haftanın konusu", okumaSuresi: 3,
        baslik: "Yapay zekâ ajanları işe alım ve İK yazılımlarında yeni aşamaya geçiyor",
        ozet: "LinkedIn, işe alım uzmanları için geliştirdiği yapay zekâ asistanının yeni sürümünü duyurdu; asistan uzmanın tercihlerini hatırlıyor ve adayların doğrulama bilgilerini öne çıkarıyor. SAP, bordrodan işe başlamaya kadar birçok İK süreci için yapay zekâ asistanlarını bu ay kullanıma açtı ve beceri verisi şirketi TechWolf'u satın alacağını açıkladı. Aynı hafta Gartner, İK'daki yapay zekâ ajanı projelerinin yalnızca %14'ünün tam ya da yüksek düzeyde başarılı olduğunu paylaştı.",
        bolumler: [
          { baslik: "Neler duyuruldu?", maddeler: [
            "LinkedIn (1 Ekim): Hiring Assistant 2, işe alım uzmanının geçmiş tercihlerini hatırlayarak aday öneriyor, adayın pozisyona ne kadar açık olabileceğini tahmin ediyor ve ön eleme için sesli yanıt alabiliyor. LinkedIn'e göre 20 binden fazla şirket bu çözümleri kullanıyor.",
            "SAP (6–7 Ekim): Bordro, İK hizmetleri, eğitim, işe alım, işe başlama ve kariyer gelişimi için yapay zekâ asistanları bu ay kullanıma açıldı. SAP ayrıca çalışanların iş ve beceri verisini çıkaran TechWolf'u satın alacağını duyurdu; satışın yılın son çeyreğinde tamamlanması bekleniyor."
          ]},
          { baslik: "Şirketlerdeki tablo", maddeler: [
            "Gartner (8 Ekim): İK'daki yapay zekâ ajanı projelerinin yalnızca %14'ü tam ya da yüksek düzeyde başarılı. İK liderlerinin %56'sı en büyük engel olarak düşük veri kalitesini gösteriyor.",
            "Gartner (7 Ekim): CHRO ve CIO'ların yalnızca %38'i, yapay zekânın işin geleceğini nasıl etkileyeceği konusunda ortak bir anlayışa sahip."
          ]}
        ],
        not: "Yapay zekâ ajanı: verilen bir işi, örneğin mülakat planlamayı, adım adım kendi başına yürüten yazılım. Asistan ise soruyu yanıtlar ya da öneri sunar; işi insan tamamlar.",
        kapak: { gorsel: "kapak-sayi1.jpg", gorselAciklama: "İşe alım panosunda görevleri taşıyan yapay zekâ ajanlarını anlatan illüstrasyon" },
        kaynaklar: [
          { ad: "LinkedIn · Hiring Assistant 2 duyurusu", url: "https://www.linkedin.com/pulse/introducing-hiring-assistant-2-more-advanced-ffdyf/", tip: "resmi" },
          { ad: "SAP · TechWolf satın alma duyurusu", url: "https://news.sap.com/?p=247980", tip: "resmi" },
          { ad: "Gartner · Londra İK zirvesi, 3. gün", url: "https://www.gartner.com/en/newsroom/press-releases/2026-10-8-gartner-hr-symposium-xpo-london-day-3-highlights", tip: "resmi" },
          { ad: "HR Dive · LinkedIn haberi", url: "https://www.hrdive.com/news/sociable-linkedin-updates-its-ai-powered-hiring-bot/831873/", tip: "ikinci" },
          { ad: "Reuters (The Star) · SAP–TechWolf haberi", url: "https://www.thestar.com.my/tech/tech-news/2026/10/06/sap-to-acquire-workforce-data-firm-techwolf", tip: "ikinci" }
        ]
      },

      /* 2 · HAFTALIK GÜNDEM (5–7 haber) */
      haberler: [
        {
          id: "h1", kategori: "ta", tarih: "1 Ekim", tur: "Şirket duyurusu", gecenHafta: true,
          baslik: "LinkedIn, işe alım asistanının yeni sürümünü duyurdu",
          ozet: "Hiring Assistant 2, işe alım uzmanının geçmiş tercihlerini hatırlayarak aday öneriyor, adayın pozisyona ne kadar açık olabileceğini tahmin ediyor ve kimlik ile beceri doğrulamalarını gösteriyor. LinkedIn'e göre asistanın bulduğu adaylarla iletişime geçilme olasılığı geleneksel yöntemlere göre 4 kat daha yüksek.",
          ek: "Yetenek kazanımı uzmanlarının %39'u en büyük sorunlarının, adayın ya da becerilerinin gerçek olup olmadığını bilememek olduğunu söylüyor. Yeni özellikler, asistanı İngilizce kullanan mevcut müşterilere Kasım'dan itibaren ücretsiz olarak açılacak.",
          kaynaklar: [
            { ad: "LinkedIn · Resmî duyuru", url: "https://www.linkedin.com/pulse/introducing-hiring-assistant-2-more-advanced-ffdyf/", tip: "resmi" },
            { ad: "HR Dive · Haber", url: "https://www.hrdive.com/news/sociable-linkedin-updates-its-ai-powered-hiring-bot/831873/", tip: "ikinci" }
          ]
        },
        {
          id: "h2", kategori: "ai-hr", tarih: "6–7 Ekim", tur: "Şirket duyurusu",
          baslik: "SAP, beceri verisi şirketi TechWolf'u satın alıyor ve İK asistanlarını kullanıma açtı",
          ozet: "SAP, şirketlerin mevcut sistemlerinden çalışanların hangi işleri yaptığını ve hangi becerilere sahip olduğunu çıkaran Belçikalı TechWolf'u satın alacağını açıkladı; satışın yılın son çeyreğinde tamamlanması bekleniyor. Bordro, İK hizmetleri, eğitim, işe alım ve işe başlama süreçleri için yapay zekâ asistanları da bu ay kullanıma açıldı.",
          ek: "TechWolf'un müşterileri arasında HSBC, GSK ve Ericsson var. SAP'nin araştırmasına göre yöneticilerin %72'si, yapay zekâ ile dönüşüm yaptığını söyleyen şirketlerin çoğunlukla eski süreçleri otomatikleştirdiğini düşünüyor.",
          kaynaklar: [
            { ad: "SAP · TechWolf satın alma duyurusu", url: "https://news.sap.com/?p=247980", tip: "resmi" },
            { ad: "SAP · İK ürün duyurusu", url: "https://news.sap.com/2026/10/sap-accelerates-autonomous-hcm/", tip: "resmi" },
            { ad: "Reuters (The Star) · Haber", url: "https://www.thestar.com.my/tech/tech-news/2026/10/06/sap-to-acquire-workforce-data-firm-techwolf", tip: "ikinci" }
          ]
        },
        {
          id: "h3", kategori: "ai-hr", tarih: "7–8 Ekim", tur: "Araştırma",
          baslik: "Gartner: İK'daki yapay zekâ ajanı projelerinin yalnızca %14'ü tam başarılı",
          ozet: "Gartner'ın Londra İK zirvesinde paylaştığı verilere göre İK'daki yapay zekâ ajanı projelerinin yalnızca %14'ü tam ya da yüksek düzeyde başarılı. İK liderlerinin %56'sı en büyük engel olarak düşük veri kalitesini gösteriyor.",
          ek: "Gartner'ın 7 Ekim'de açıkladığı ayrı bir ankete göre CHRO ve CIO'ların yalnızca %38'i, yapay zekânın işin geleceğini nasıl etkileyeceği konusunda ortak bir anlayışa sahip.",
          kaynaklar: [
            { ad: "Gartner · Londra İK zirvesi, 3. gün", url: "https://www.gartner.com/en/newsroom/press-releases/2026-10-8-gartner-hr-symposium-xpo-london-day-3-highlights", tip: "resmi" },
            { ad: "Gartner · CHRO ve CIO anketi", url: "https://www.gartner.com/en/newsroom/press-releases/2026-10-7-gartner-survey-finds-only-38-percent-of-chros-and-cios-share-an-understanding-of-how-ai-impacts-the-future-of-work", tip: "resmi" }
          ]
        },
        {
          id: "h4", kategori: "pa", tarih: "6 Ekim", tur: "Araştırma",
          baslik: "Gallup: Yapay zekânın faydası çalışanlar arasında eşit dağılmıyor",
          ozet: "Gallup'un ABD'de 15.482 çalışanla yaptığı araştırmaya göre çalışanların %28'i yapay zekâyı en az haftada bir kullanıyor, %54'ü hiç kullanmıyor. Düzenli kullanım üniversite mezunlarında %40, diploması olmayanlarda %17; yöneticilerde %37, diğer çalışanlarda %25.",
          ek: "Kullananların %63'ü işini daha hızlı yaptığını söylüyor; %31'i ise işverenin kendisinden daha fazla sorumluluk almasını istediğini belirtiyor. Çalışanların %52'si, yeni teknolojilerin seçiminde istediğinden daha az söz hakkı olduğunu düşünüyor.",
          kaynaklar: [
            { ad: "Gallup · Araştırma", url: "https://news.gallup.com/poll/714602/benefits-work-unevenly-distributed.aspx", tip: "resmi" },
            { ad: "Fox Business · Haber", url: "https://foxbusiness.com/economy/workers-using-ai-seeing-major-benefits-gap-emerging", tip: "ikinci" }
          ]
        },
        {
          id: "h5", kategori: "ex", tarih: "8 Ekim", tur: "Akademik çalışma",
          baslik: "Çalışan memnuniyetinde yöneticiyle ilişki, uzaktan çalışmaktan daha belirleyici",
          ozet: "Araştırmacılar ABD'de 73 binden fazla şirketten yaklaşık 165 bin çalışanın 2020–2023 verisini inceledi. Diğer etkenler hesaba katıldığında uzaktan çalışanların memnuniyet avantajı büyük ölçüde ortadan kalkıyor; memnuniyeti daha çok takdir görmek, yönetime güven, iyi iletişim ve adil ücret belirliyor.",
          ek: "Yöneticiyle iyi ilişki her çalışma modelinde daha yüksek memnuniyetle bağlantılı; bu bağ işyerinde çalışanlarda daha da güçlü. Çalışma Management Science dergisinde yayımlandı; araştırmacılardan Christos Makridis bulguları bu hafta The Conversation'da paylaştı.",
          kaynaklar: [
            { ad: "INFORMS · Çalışmanın duyurusu", url: "https://www.informs.org/News-Room/INFORMS-Releases/News-Releases/Remote-Work-May-Not-Be-What-Makes-Employees-Happy-New-Study-Finds", tip: "resmi" },
            { ad: "The Conversation · Araştırmacının yazısı", url: "https://theconversation.com/why-your-boss-matters-more-than-remote-or-hybrid-work-when-it-comes-to-burnout-and-job-satisfaction-293319", tip: "ikinci" }
          ]
        },
        {
          id: "h6", kategori: "fow", tarih: "1 Ekim", tur: "Şirket verisi", gecenHafta: true,
          baslik: "ABD'de 2026'da işten çıkarmaların en sık gerekçesi yapay zekâ oldu",
          ozet: "Challenger, Gray & Christmas'ın verisine göre ABD'li şirketlerin Ocak–Eylül döneminde açıkladığı 573.195 işten çıkarmanın 120.136'sı yapay zekâ gerekçesiyle yapıldı; bu, yılın en sık gösterilen nedeni. Toplam işten çıkarmalar ise geçen yılın aynı dönemine göre %39 daha az.",
          ek: "Eylül'de açıklanan 43.281 işten çıkarmanın 3.961'i yapay zekâya bağlandı. Şirketlerin yıl başından bu yana açıkladığı işe alım planları %3 artışla 210.612'ye ulaştı.",
          not: "Bu rakamlar şirketlerin açıkladığı planları gösterir; gerçekleşen işten çıkarma sayısı farklı olabilir.",
          kaynaklar: [
            { ad: "Challenger · Eylül raporu (PDF)", url: "https://www.challengergray.com/wp-content/uploads/2026/10/Challenger-Report-September-2026.pdf", tip: "resmi" },
            { ad: "Fast Company · Haber", url: "https://www.fastcompany.com/91616653/tech-layoffs-165925-jobs-slashed-2026-september-cuts-rise", tip: "ikinci" }
          ]
        }
      ],

      /* 3 · SEKTÖREL GÖZLEM (editoryal yorum, haber değil) */
      sinyal: {
        baslik: "Asistandan ajana",
        ingilizce: "From Assist → Act",
        metin: "İK yazılımlarında yapay zekânın rolü, soruları yanıtlayan bir asistan olmaktan işi adım adım tamamlayan bir ajana doğru kayıyor. Son iki haftada LinkedIn işe alımda, SAP bordrodan işe başlamaya kadar birçok süreçte bu yönde ürünler duyurdu. Gartner'ın verisi ise şirketlerdeki uygulamaların duyuruların gerisinde kaldığını ve sonucu en çok veri kalitesinin belirlediğini gösteriyor.",
        once: { ad: "Asistan", metin: "Soruyu yanıtlar, öneri sunar; işi insan tamamlar." },
        sonra: { ad: "Ajan", metin: "İşi başlatır, adımları yürütür; gerektiğinde insana danışır." },
        dayanak: ["h1", "h2", "h3"]
      },

      /* 4 · SAYILARLA GÜNDEM */
      veri: {
        id: "veri", kategori: "pa", tarih: "5 Ekim", tur: "Araştırma",
        deger: "%40",
        baslik: "Workday Küresel İşgücü Raporu: Yapay zekâ işleri azaltmaktan çok değiştiriyor",
        metin: "İş liderlerinin %40'ı yapay zekâdan mevcut çalışanlarla daha fazla verim almayı bekliyor; çalışan sayısını azaltmayı bekleyenler %28.",
        karsilastirma: [
          { etiket: "Mevcut çalışanlarla daha fazla verim bekleyen liderler", deger: 40 },
          { etiket: "Çalışan sayısını azaltmayı bekleyen liderler", deger: 28 }
        ],
        orneklem: "6.001 çalışan ve yöneticiyle yapılan küresel anket",
        ozet: "Workday'in yazılımını kullanan şirketlerin anonim verisine ve 6.001 çalışan ile yöneticiyle yapılan ankete dayanan rapordan öne çıkanlar:",
        maddeler: [
          "İş liderlerinin %40'ı yapay zekâdan mevcut çalışanlarla daha fazla verim almayı bekliyor; çalışan sayısını azaltmayı bekleyenler %28.",
          "İşverenlerin %57'sinde şirket içi pozisyon değişiklikleri geçen yıla göre azaldı; terfi oranları yerinde saydı.",
          "Çalışanların %79'u hangi becerilere ihtiyaç duyduğunu biliyor, ama yalnızca %66'sı şirketinin bu becerileri geliştirmesine destek olduğunu söylüyor.",
          "Doldurulan her pozisyona başvuran kişi sayısı bir yılda 58'den 69'a çıktı; iş arayanların %84'ü başvururken yapay zekâ kullanıyor.",
          "Temel yapay zekâ becerilerine talep Ocak'taki zirveden sonra %25 düştü; yapay zekâ aracı geliştirme ve iş akışı otomasyonu gibi uygulamalı becerilere talep %51 arttı."
        ],
        kaynaklar: [
          { ad: "Workday · Basın bülteni", url: "https://newsroom.workday.com/2026-10-05-Workday-Global-Workforce-Report-AI-Is-Rewriting-Jobs-More-Than-Its-Cutting-Them", tip: "resmi" },
          { ad: "Vision Monday · Haber", url: "https://visionmonday.com/business/research-and-stats/article/ai-is-reshaping-jobs-but-workers-say-support-is-lacking-according-to-new-report", tip: "ikinci" }
        ]
      },

      /* 5 · YAKLAŞAN İK ETKİNLİKLERİ (tarihi geçenler sitede kendiliğinden gizlenir) */
      etkinlikler: [
        { ad: "Workday Rising", tur: "Konferans", baslangic: "2026-10-12", bitis: "2026-10-15", yer: "Las Vegas",
          aciklama: "Workday'in duyurusuna göre programın odağında İK ve finans için yapay zekâ ajanları var.",
          url: "https://newsroom.workday.com/2026-07-21-Workday-Announces-Rising-2026-Where-Agentic-HR-and-Agentic-Finance-Take-Center-Stage-October-12-15-in-Las-Vegas" },
        { ad: "HR Tech 2026", tur: "Konferans ve fuar", baslangic: "2026-10-20", bitis: "2026-10-22", yer: "Las Vegas",
          aciklama: "Sektörün en büyük İK teknolojisi fuarı.",
          url: "https://www.hrtechnologyconference.com/press-releases/built-hr-designed-action-hr-tech-2026-set-october-20-22-las-vegas" },
        { ad: "UNLEASH World", tur: "Konferans", baslangic: "2026-10-20", bitis: "2026-10-22", yer: "Paris",
          aciklama: "Avrupa'nın büyük İK etkinliklerinden; 140 ülkeden yaklaşık 8.500 katılımcı bekleniyor.",
          url: "https://www.unleash.ai/events/unleash-paris" }
      ]
    }
  ]
};
