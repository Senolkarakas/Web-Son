/* ==========================================================================
   Küresel BDS — Ortak Veri Dosyası (index.html ve bds.html tek kaynaktan beslenir)
   ==========================================================================

   KISA BAKIM VE GÜNCELLEME NOTU
   -----------------------------
   Bu sayfa otomatik güncellenmez; tüm kayıtlar resmî kaynaklar
   (https://bdsmovement.net/ ve https://bdsturkiye.org/) kontrol edilerek
   elle güncellenir.

   1) Yeni bir BDS haberi veya kazanım eklemek için:
      - `news` dizisinin EN BAŞINA yeni bir nesne ekleyin (eski haberleri silmeyin).
      - Öne çıkan haber değiştirmek isterseniz yalnızca bir kayıtta `featured: true`
        bırakın; eski öne çıkan haber `featured: false` olarak arşivde kalır.
      - Gerekli alanlar: `id`, `title`, `category`, `summary`, `sourceName`,
        `sourceUrl`, `sourceDate`, `sourceDateISO` (YYYY-MM-DD, sıralama için),
        `lastChecked`, `image` (veya görsel yoksa `""`), `imageAlt`, `imageWidth`,
        `imageHeight`, `imageCredit`, `archived` (eski/kazanım kayıtları için `true`).
      - Yeni görselleri mutlaka `assets/bds/` klasörüne açıklayıcı adlarla kaydedin.

   2) Boykot listesi veya kampanya hedefi güncellemek için:
      - `targets` dizisindeki ilgili kaydı güncelleyin veya yeni kayıt ekleyin.
      - Kategori kodları:
          "oncelikli-tuketici"  -> Öncelikli tüketici boykotları
          "tabandan-organik"    -> BDS'nin desteklediği tabandan boykot kampanyaları
          "baski"               -> Baskı kampanyaları
          "yatirim-dislama"     -> Yatırımların geri çekilmesi ve sözleşmelerden dışlama
          "turkiye-kampanyalari"-> Türkiye'deki kampanyalar
      - Kampanyası başarıyla sona eren bir şirketi aktif hedeflerden çıkarın
        (`archived: true` yapın) ve ilgili kazanım haberini `news` arşivinde tutun.
      - Kaynakta doğrulanmayan hiçbir şirketi eklemeyin.

   3) Kontrol tarihini güncellemek için:
      - `meta.lastChecked` alanını ve güncellediğiniz kayıtların `lastChecked`
        alanını güncel tarihle değiştirin.
   ========================================================================== */

window.BDS_DATA = {
    meta: {
        lastChecked: "10 Aralık 2026",
        lastCheckedISO: "2026-12-10",
        officialGuideUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
        officialGuideDate: "6 Aralık 2024 (Eylül 2025 görsel rehber güncellemesi)",
        bdsTurkiyeUrl: "https://bdsturkiye.org/",
        bdsMovementUrl: "https://bdsmovement.net/",
        bdsTurkiyeGuideUrl: "https://bdsturkiye.org/bds-haberler/tuketim-boykotu-neden-ve-nasil/",
        bdsStrategicGuideUrl: "https://www.bdsmovement.net/BDS-Guide-Strategic-Campaigning",
        disclaimer: "Bu bölüm, Filistin’e Özgürlük Platformu (FÖP) tarafından BDS Hareketi (bdsmovement.net) ve BDS Türkiye (bdsturkiye.org) resmî kaynakları esas alınarak hazırlanmış bir bilgilendirme ve dayanışma rehberidir; BDS hareketinin resmî web sitesi değildir."
    },

    homeIntro: {
        tag: "BOYKOT • YATIRIMLARI GERİ ÇEKME • YAPTIRIM",
        title: "Küresel BDS: Boykot, Yatırımların Geri Çekilmesi ve Yaptırımlar",
        description: "Filistin halkıyla dayanışmayı kolektif eyleme dönüştürelim. Tüketim boykotundan akademik ve kültürel boykota, yatırımların geri çekilmesinden yaptırım çağrılarına kadar BDS kampanyalarını, hedeflerini ve kazanımlarını takip edin.",
        campaignVisual: {
            src: "assets/bds/bds-2026-ilk-yari-manset.jpg",
            alt: "Filistin bayrakları ve büyük kırmızı BDS harfleriyle düzenlenen dayanışma eylemi",
            width: 1598,
            height: 1064,
            caption: "“BDS’nin gücü: 2026’nın ilk yarısında yarattığımız etki” kampanya görseli",
            credit: "Kaynak: BDS Türkiye / BDS Movement",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/bdsnin-gucu-2026nin-ilk-yarisinda-yarattigimiz-etki/"
        },
        quickLinks: [
            {
                title: "BDS Nedir?",
                desc: "2005 Filistin sivil toplum çağrısı, üç temel hak talebi ve kolektif mücadelenin ilkeleri.",
                href: "bds.html#bds-nedir",
                icon: "fa-circle-info",
                accent: "green"
            },
            {
                title: "Boykot Listesi ve Kampanya Hedefleri",
                desc: "Resmî BDS rehberine göre kategorilere ayrılmış, aranabilir şirket ve kampanya hedefleri.",
                href: "bds.html#boykot-listesi",
                icon: "fa-bullseye",
                accent: "red"
            },
            {
                title: "Öne Çıkan BDS Haberleri",
                desc: "2026 ilk yarı etki raporu, uluslararası kazanımlar ve tarihe göre BDS haber arşivi.",
                href: "bds.html#bds-haberler",
                icon: "fa-newspaper",
                accent: "gold"
            },
            {
                title: "Nasıl Katılabilirim?",
                desc: "İşyerinde, sendikada, üniversitede, kültür alanında ve Türkiye’de pratik katılım adımları.",
                href: "bds.html#nasil-katilabilirim",
                icon: "fa-hands-holding-circle",
                accent: "green"
            }
        ]
    },

    categories: [
        {
            id: "all",
            label: "Tüm Kategoriler",
            shortLabel: "Tümü"
        },
        {
            id: "oncelikli-tuketici",
            label: "Öncelikli tüketici boykotları",
            shortLabel: "Öncelikli Tüketici",
            badgeClass: "red"
        },
        {
            id: "tabandan-organik",
            label: "BDS’nin desteklediği tabandan boykot kampanyaları",
            shortLabel: "Tabandan Boykot",
            badgeClass: "gold"
        },
        {
            id: "baski",
            label: "Baskı kampanyaları",
            shortLabel: "Baskı Kampanyaları",
            badgeClass: "dark"
        },
        {
            id: "yatirim-dislama",
            label: "Yatırımların geri çekilmesi ve sözleşmelerden dışlama",
            shortLabel: "Yatırım Çekme & Dışlama",
            badgeClass: "green"
        },
        {
            id: "turkiye-kampanyalari",
            label: "Türkiye’deki kampanyalar",
            shortLabel: "Türkiye Kampanyaları",
            badgeClass: "red"
        }
    ],

    /* ----------------------------------------------------------------------
       BOYKOT LİSTESİ VE KAMPANYA HEDEFLERİ
       Tüm kayıtlar bdsmovement.net ve bdsturkiye.org resmî sayfalarından
       doğrulanmıştır. Kampanyası sona eren (Puma, Veolia, G4S, Eni, Dana
       Petroleum vb.) şirketler burada aktif hedef olarak yer almaz; ilgili
       kazanımlar haber arşivinde tutulur.
       ---------------------------------------------------------------------- */
    targets: [
        // 1. ÖNCELİKLİ TÜKETİCİ BOYKOTLARI
        {
            id: "chevron",
            name: "Chevron (Caltex ve Texaco dâhil)",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre ABD merkezli fosil yakıt şirketi Chevron, Doğu Akdeniz’de İsrail’in hak iddia ettiği doğal gazı çıkaran başlıca çokuluslu şirkettir; milyarlarca dolarlık gelirle İsrail’in savaş bütçesini ve apartheid sistemini beslemekte, Gazze ablukasını ve iklim krizini derinleştirmektedir.",
            demand: "Chevron, Caltex ve Texaco akaryakıt istasyonlarının ve ürünlerinin tam boykot edilmesi; şirketin İsrail’le enerji ortaklıklarına son vermesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "hp",
            name: "Hewlett Packard (HP Inc. ve HPE)",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre HPE, İsrail’in apartheid sisteminin temel sütunlarından Nüfus ve Göç İdaresi’nin veri tabanları ve bilişim altyapısına teknoloji sağlamakta; HP Inc. ise İsrail Başbakanı Netanyahu ve Maliye Bakanı Smotrich’in ofislerine hizmet vermekte, İsrail ordusu, polis ve cezaevleriyle işbirliği yürütmektedir.",
            demand: "HP markalı bilgisayar, yazıcı ve sarf malzemelerinin boykot edilmesi; kurumların, belediyelerin ve okulların HP tedarik sözleşmelerini sonlandırması.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/boycott-hp",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "carrefour",
            name: "Carrefour",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre Fransa merkezli perakende grubu, yasa dışı İsrail yerleşimlerinde faaliyet yürüten Electra Consumer Products ve Yenot Bitan ile franchise ortaklığı kurmuş; Carrefour-İsrail, Gazze’deki soykırıma katılan İsrail askerlerine hediye paketleri göndermiştir. İşgal altındaki topraklarda Carrefour şubesi bulunduğu ve BM veri tabanındaki Hapoalim bankasıyla bağlantılar kurulduğu belgelenmiştir.",
            demand: "Carrefour mağazalarının ve markalı ürünlerinin tam boykot edilmesi; şirketin Electra Consumer Products ile franchise anlaşmasını feshetmesi.",
            sourceName: "BDS Movement — Boycott Carrefour",
            sourceUrl: "https://bdsmovement.net/boycott-carrefour",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "microsoft-xbox",
            name: "Microsoft Xbox (Oyun Hizmetleri)",
            category: "oncelikli-tuketici",
            reason: "BDS Movement ve No Azure for Apartheid tarafından derlenen belgelere ve Eylül 2025 resmî BDS boykot rehberine göre Microsoft, İsrail ordusuna Gazze’deki saldırıları hızlandıran Azure bulut ve yapay zekâ hizmetleri sağlamaktadır. BDS, tüketici düzeyinde öncelikli boykot hedefi olarak Microsoft’un Xbox ve oyun ekosistemini belirlemiştir.",
            demand: "Xbox donanım, Game Pass abonelikleri ve Microsoft oyun ürünlerinin boykot edilmesi; Microsoft’un İsrail ordusuyla tüm Azure ve yapay zekâ sözleşmelerini sonlandırması.",
            sourceName: "BDS Movement — Microsoft Kampanyası",
            sourceUrl: "https://bdsmovement.net/microsoft",
            sourceDate: "Eylül 2025 (Resmî BDS Görsel Rehberi)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "intel",
            name: "Intel",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre Intel, on yıllardır İsrail’deki en büyük uluslararası yatırımcıdır; Kiryat Gat’taki tesisi 1948’de etnik temizlikle yıkılan Filistin köyü Irak el-Manşiya toprakları üzerinde kuruludur. 25 milyar dolarlık yeni yatırım projesini Haziran 2024’te askıya alsa da mevcut faaliyetleriyle İsrail’in savaş ekonomisini beslemeyi sürdürmektedir.",
            demand: "Intel işlemcili ürünlerin ve Intel yatırımlarının boykot edilmesi; şirketin İsrail’deki işgal ve apartheid ekonomisine desteğini sonlandırması.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "dell",
            name: "Dell Technologies",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre Dell Technologies, 2023 tarihli 150 milyon dolarlık sözleşme kapsamında İsrail ordusuna sunucu, bakım ve donanım sağlamakta; Negev’de Filistinli Bedevi toplulukları yerinden eden yasa dışı politikalarla bağlantılı Ulusal Siber Park’ta Ar-Ge yürütmektedir.",
            demand: "Dell bilgisayar ve donanımlarının boykot edilmesi; şirketin İsrail ordusuyla tüm tedarik ve bakım sözleşmelerini sonlandırması.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "axa",
            name: "AXA",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine ve AXA Divest kampanyasına göre Fransız sigorta devi AXA, Gazze’deki soykırım sırasında İsrail’i silahlandıran 11 şirkette (Boeing ve General Dynamics dâhil) toplam 150,43 milyon dolarlık hisse ve tahvil yatırımı bulundurmaktadır.",
            demand: "AXA sigorta ürünlerinin boykot edilmesi ve AXA’nın İsrail’e silah tedarik eden tüm şirketlerden yatırımlarını çekmesi.",
            sourceName: "BDS Movement — AXA Divest",
            sourceUrl: "https://bdsmovement.net/axa-divest",
            sourceDate: "Ekim 2024 / Eylül 2025 görsel rehber",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "reebok",
            name: "Reebok",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre Reebok, 2025 başlarında işgal altındaki Filistin topraklarındaki yasa dışı İsrail yerleşimlerinde yer alan takımları resmî liglerine dâhil eden İsrail Futbol Federasyonu (IFA) ile sponsorluk sözleşmesi imzalamıştır.",
            demand: "Reebok ürünlerinin tam boykot edilmesi; şirketin İsrail Futbol Federasyonu ile sponsorluk anlaşmasını derhal feshetmesi.",
            sourceName: "BDS Movement — Boycott Reebok",
            sourceUrl: "https://bdsmovement.net/boycott-reebok",
            sourceDate: "2025 / Eylül 2025 görsel rehber",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "disney-plus",
            name: "Disney+",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre Disney ve iştiraki Marvel, İsrail propagandası yürüten içerik ve karakterlerle Filistinlilerin insanlıktan çıkarılmasına ve İsrail’in soykırım ile apartheid rejiminin meşrulaştırılmasına ortak olmaktadır.",
            demand: "Disney+ aboneliklerinin iptal edilmesi ve yeni abonelik açılmaması.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "teva",
            name: "Teva Pharmaceutical Industries",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre dünyanın en büyük jenerik ilaç üreticilerinden İsrail merkezli Teva, Ekim 2023’ten bu yana İsrail’in saldırılarına destek vermiş ve on yıllardır yasa dışı işgal nedeniyle tutsak edilen Filistin pazarından haksız kazanç sağlamıştır.",
            demand: "Eşdeğer tıbbi alternatifler mevcut olduğunda Teva ürünlerinin tercih edilmemesi ve boykot edilmesi (sağlık ihtiyaçlarında hekim/eczacı görüşü gözetilerek).",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "sodastream",
            name: "SodaStream",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre İsrail merkezli SodaStream, Negev’deki yerli Bedevi-Filistinli yurttaşların zorla yerinden edilmesine yönelik politikalara aktif olarak ortak olmakta ve Filistinli işçilere yönelik ırkçı ayrımcılık geçmişi taşımaktadır.",
            demand: "SodaStream cihaz ve ürünlerinin tam boykot edilmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "remax",
            name: "RE/MAX",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre ABD merkezli emlak ağı RE/MAX, işgal altındaki Batı Şeria ve Doğu Kudüs’te gasp edilen Filistin toprakları üzerindeki yasa dışı İsrail yerleşimlerinde mülk pazarlaması ve satışı yapmaktadır.",
            demand: "RE/MAX hizmetlerinin boykot edilmesi; şirketin yasa dışı yerleşimlerdeki tüm emlak aracılığı faaliyetlerini sonlandırması.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "israil-urunleri",
            name: "İsrail Menşeli Süpermarket Ürünleri",
            category: "oncelikli-tuketici",
            reason: "BDS resmî rehberine göre “İsrail Ürünü” etiketiyle satılan meyve, sebze ve şaraplar sıklıkla işgal altındaki Filistin topraklarındaki yasa dışı yerleşimlerden gelmekte ve ihracatçı İsrail şirketleri işgal ekonomisinin doğrudan parçası olmaktadır.",
            demand: "Süpermarketlerdeki İsrail menşeli gıda ve tarım ürünlerinin boykot edilmesi ve raflardan kaldırılmasının talep edilmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },

        // 2. BDS'NİN DESTEKLEDİĞİ TABANDAN BOYKOT KAMPANYALARI
        {
            id: "mcdonalds",
            name: "McDonald’s",
            category: "tabandan-organik",
            reason: "BDS hareketi tarafından başlatılmamış ancak desteklenen tabandan boykot hedeflerindendir. Resmî BDS rehberine göre markanın İsrail’deki bayisi Gazze’deki soykırım sırasında İsrail askerlerine ücretsiz yemek dağıtarak açık destek vermiştir.",
            demand: "Ana şirketin İsrail’deki suç ortaklığını sonlandırmasına kadar McDonald’s ürün ve şubelerinin boykot edilmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "coca-cola",
            name: "Coca-Cola",
            category: "tabandan-organik",
            reason: "BDS resmî rehberinde tabandan organik boykot kampanyaları kapsamında desteklenen markalar arasında yer almaktadır; İsrail’deki operasyonları ve yerleşim bağlantıları nedeniyle çeşitli ülkelerde taban boykotlarının hedefindedir.",
            demand: "Tabandan yürütülen boykot çağrılarına destek verilmesi ve şirketin işgal ekonomisiyle bağlarını kesmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "burger-king",
            name: "Burger King",
            category: "tabandan-organik",
            reason: "BDS resmî rehberine göre şirket veya İsrail’deki şube/franchise ağı, Gazze’deki soykırım sürecinde İsrail ordusuna açık destek ve ayni yardımlar sunduğu için tabandan boykotların hedefi olmuş ve BDS tarafından desteklenmiştir.",
            demand: "Şirket suç ortaklığına son verene kadar tabandan yürütülen boykotun sürdürülmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "dominos",
            name: "Domino’s Pizza",
            category: "tabandan-organik",
            reason: "BDS resmî rehberine göre İsrail’deki franchise/şube faaliyetlerinin soykırım sırasında İsrail ordusuna destek vermesi sebebiyle BDS’nin desteklediği tabandan organik boykot hedefleri arasındadır.",
            demand: "Markanın İsrail’deki suç ortaklığını sonlandırmasına yönelik taban boykotunun desteklenmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "pizza-hut",
            name: "Pizza Hut",
            category: "tabandan-organik",
            reason: "BDS resmî rehberine göre İsrail’deki franchise/şubelerinin İsrail ordusuna ayni destek sağlaması nedeniyle BDS tarafından desteklenen tabandan organik boykot hedeflerindendir.",
            demand: "Şirketin İsrail’deki suç ortaklığına son vermesi talebiyle taban boykotunun desteklenmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "papa-johns",
            name: "Papa John’s",
            category: "tabandan-organik",
            reason: "BDS resmî rehberine göre İsrail’deki şube/franchise ağı aracılığıyla İsrail ordusuna verilen destek nedeniyle BDS’nin desteklediği tabandan organik boykot hedefleri arasında yer almaktadır.",
            demand: "Tabandan boykot kampanyasına destek verilmesi ve markanın suç ortaklığına son vermesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "wix",
            name: "WIX",
            category: "tabandan-organik",
            reason: "BDS resmî rehberine göre İsrail merkezli web platformu WIX, soykırım ve apartheid politikalarına açık desteği nedeniyle BDS tarafından desteklenen tabandan organik boykot hedeflerinde yer almaktadır.",
            demand: "Web sitesi ve dijital hizmetlerde WIX yerine alternatif platformların tercih edilmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "zara",
            name: "Zara",
            category: "tabandan-organik",
            reason: "BDS Movement’ın resmî rehber sayfasında yayımlanan Eylül 2025 tarihli güncel hedef grafiğinde “Organic boycotts supported by the BDS movement” (BDS’nin desteklediği tabandan boykotlar) bölümünde yer almaktadır.",
            demand: "Markaya yönelik tabandan yürütülen boykot çağrılarının takip edilmesi ve suç ortaklığının sona erdirilmesi talebi.",
            sourceName: "BDS Movement — Eylül 2025 Resmî Görsel Rehberi",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "Eylül 2025 (Resmî BDS Görsel Rehberi)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },

        // 3. BASKI KAMPANYALARI
        {
            id: "microsoft-corporate",
            name: "Microsoft (Azure ve Kurumsal Sözleşmeler)",
            category: "baski",
            reason: "BDS resmî rehberine ve The Guardian / +972 Magazine araştırmalarına atıfla, Microsoft İsrail ordusuna Gazze’deki saldırıları hızlandıran Azure bulut ve yapay zekâ altyapısı sağlamakta, İsrail bakanlıkları ve cezaevi sistemiyle işbirliği yürütmektedir. Eylül 2025 grafiğinde kurumsal Microsoft baskı hedefleri arasında gösterilmektedir.",
            demand: "Kurumların, üniversitelerin ve belediyelerin Microsoft sözleşmelerini sonlandırması, makul alternatifler varsa tüketici/kurumsal baskı uygulanması ve yatırımların çekilmesi.",
            sourceName: "BDS Movement — Microsoft Kampanyası",
            sourceUrl: "https://bdsmovement.net/microsoft",
            sourceDate: "Eylül 2025 (Resmî BDS Görsel Rehberi)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "google-amazon",
            name: "Google ve Amazon (Project Nimbus)",
            category: "baski",
            reason: "BDS resmî rehberine göre Google ve Amazon’un 2021’de imzaladığı 1,22 milyar dolarlık ortak Project Nimbus sözleşmesi, İsrail hükümetine ve ordusuna bulut bilişim ve yapay zekâ altyapısı sunmaktadır. Google ayrıca Nisan 2024’te İsrail ordusuyla yeni sözleşme imzalamıştır.",
            demand: "Project Nimbus’un iptal edilmesi; Amazon ve Ring ürünleri için makul alternatiflerin kullanılması, lobi, barışçıl eylem ve kurumsal baskı kampanyalarının büyütülmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott / No Tech for Apartheid",
            sourceUrl: "https://bdsmovement.net/no-tech-apartheid",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "siemens",
            name: "Siemens",
            category: "baski",
            reason: "BDS resmî rehberine göre Almanya merkezli Siemens, işgal altındaki Filistin topraklarındaki yasa dışı İsrail yerleşimlerini Avrupa’ya bağlamayı hedefleyen Euro-Asia Interconnector denizaltı elektrik kablosu projesinin ana yüklenicisidir. Eylül 2025 görsel rehberinde baskı hedefleri arasında sınıflandırılmaktadır.",
            demand: "Siemens’in Euro-Asia Interconnector projesinden çekilmesi; makul alternatifler olduğunda elektrikli ev aletlerinin boykot edilmesi ve kamu/kurumsal baskı uygulanması.",
            sourceName: "BDS Movement — Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "booking-airbnb-expedia",
            name: "Booking.com / Airbnb / Expedia",
            category: "baski",
            reason: "BDS resmî rehberine göre üç seyahat platformu da BM’nin yasa dışı İsrail yerleşimlerinde faaliyet yürüten şirketler veri tabanında yer almakta ve gasp edilen Filistin topraklarındaki yasa dışı yerleşimlerde konaklama ilanı sunmaktadır.",
            demand: "Üç platformun yasa dışı yerleşimlerdeki tüm ilanları kalıcı olarak kaldırması; etik turizm taahhütleri ve baskı kampanyalarıyla alternatiflerin tercih edilmesi.",
            sourceName: "BDS Movement — Booking.com & Guide to BDS Boycott",
            sourceUrl: "https://bdsmovement.net/bookingcom-stop-profiting-war-crimes",
            sourceDate: "6 Aralık 2024 (Eylül 2025 görsel rehber)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "cisco",
            name: "Cisco",
            category: "baski",
            reason: "BDS Movement’ın küresel Cisco kampanyasına göre şirket, İsrail ordusuyla uzun süreli ortaklığı kapsamında işgal altındaki topraklarda apartheid rejimini otomatikleştiren gözetim altyapısına teknoloji sağlamakta ve yasa dışı yerleşimlerdeki teknoloji merkezleriyle işbirliği yürütmektedir.",
            demand: "Cisco’nun İsrail ordusu ve yasa dışı yerleşimlerle tüm sözleşmelerini sonlandırması; üniversite, belediye ve kurumsal tedarik süreçlerinde baskı uygulanması.",
            sourceName: "BDS Movement — Cisco Kampanyası",
            sourceUrl: "https://bdsmovement.net/cisco",
            sourceDate: "Eylül 2025 (Resmî BDS Görsel Rehberi)",
            lastChecked: "10 Aralık 2026",
            archived: false
        },

        // 4. YATIRIMLARIN GERİ ÇEKİLMESİ VE SÖZLEŞMELERDEN DIŞLAMA
        {
            id: "elbit-systems",
            name: "Elbit Systems",
            category: "yatirim-dislama",
            reason: "BDS Movement ve BDS Türkiye kaynaklarına göre İsrail’in en büyük silah üreticisi olan Elbit Systems, insansız hava araçları, mühimmat ve apartheid duvarı/kontrol noktaları için gözetim sistemleri üretmekte; silahlarını Filistinliler üzerinde “saha testi” olarak pazarlamaktadır.",
            demand: "Devletlerin, belediyelerin, üniversitelerin ve emeklilik fonlarının Elbit Systems’ten yatırımlarını çekmesi ve tüm tedarik/ihale sözleşmelerinden dışlaması.",
            sourceName: "BDS Movement — Military Embargo / BDS Türkiye",
            sourceUrl: "https://bdsmovement.net/military-embargo",
            sourceDate: "13 Ağustos 2025 / 2026 Küresel Eylem Haftası",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "caf",
            name: "CAF (Construcciones y Auxiliar de Ferrocarriles)",
            category: "yatirim-dislama",
            reason: "BDS Movement kampanya sayfasına göre Bask merkezli raylı sistem üreticisi CAF, işgal altındaki Doğu Kudüs’teki yasa dışı İsrail yerleşimlerini Batı Kudüs’e bağlayan Kudüs Hafif Raylı Sistemi’nin (JLR) Kırmızı Hat işletmesini ve yeni Yeşil Hat inşasını yürütmektedir.",
            demand: "CAF’ın Kudüs Hafif Raylı Sistemi projesinden çekilmesi; belediyelerin ve kamu kurumlarının CAF’ı ulaşım ihalelerinden dışlaması.",
            sourceName: "BDS Movement — CAF Get Off Israel's Apartheid Train",
            sourceUrl: "https://bdsmovement.net/boycott-caf",
            sourceDate: "2025–2026 Küresel Kampanya",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "barclays",
            name: "Barclays Bankası",
            category: "yatirim-dislama",
            reason: "BDS Movement’ın partner kampanyası verilerine göre Birleşik Krallık merkezli Barclays Bankası, İsrail’in saldırılarında kullanılan silah ve askerî teknolojileri üreten 9 şirkette 2 milyar sterlini aşkın hisseye ve 6,1 milyar sterlinlik kredi/aracılık finansmanına sahiptir. Ocak 2024’ten bu yana İsrail tahvil aracılığını durdursa da tahvil alımları ve silah finansmanı sürmektedir.",
            demand: "Barclays’in İsrail’i silahlandıran şirketlerden ve İsrail devlet tahvillerinden tüm yatırımlarını çekmesi; bireylerin ve kurumların hesaplarını kapatması.",
            sourceName: "BDS Movement — Boycott Barclays",
            sourceUrl: "https://bdsmovement.net/boycott-barclays",
            sourceDate: "2025 / 28 Eylül 2026 etki raporu",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "fanuc",
            name: "FANUC",
            category: "yatirim-dislama",
            reason: "BDS Movement’ın Stop FANUC kampanyasına göre Japonya merkezli FANUC, İsrail’in en büyük silah üreticisi Elbit Systems’in Gazze’de yoğun biçimde kullanılan 155 mm top mermilerinin üretiminde kritik rol oynayan endüstriyel robotlarını tedarik etmektedir.",
            demand: "FANUC’un Elbit Systems’e robot tedarikini ve bakım desteğini derhal sonlandırması; yatırımcıların ve kurumların şirketten çekilmesi.",
            sourceName: "BDS Movement — Stop FANUC",
            sourceUrl: "https://bdsmovement.net/stop-fanuc",
            sourceDate: "Aralık 2025 / 2026 Küresel Eylem Günü",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "palantir",
            name: "Palantir Technologies",
            category: "yatirim-dislama",
            reason: "BDS Movement’ın 2026 araç seti ve etki raporuna göre Palantir, İsrail’in işgal, apartheid ve soykırım rejimi için özelleştirilmiş yapay zekâ ve hedefleme/gözetim teknolojileri satmakta ve bunları “saha testinden geçmiş” olarak küresel pazara ihraç etmektedir.",
            demand: "Kamu kurumlarının, hastanelerin, polis teşkilatlarının, üniversitelerin ve fonların Palantir sözleşmelerini iptal etmesi ve yatırımlarını çekmesi.",
            sourceName: "BDS Movement — Guide to BDS Boycott (Palantir Toolkit)",
            sourceUrl: "https://bdsmovement.net/Guide-to-BDS-Boycott",
            sourceDate: "Eylül 2026",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "maersk",
            name: "Maersk",
            category: "yatirim-dislama",
            reason: "BDS Movement’ın Mask off Maersk partner kampanyasına göre deniz taşımacılığı şirketi Maersk, ABD’den İsrail’e askerî kargo taşımasının yanı sıra İsrail’e gönderilen silahları üreten ABD merkezli silah şirketlerine bileşen sevkiyatı da gerçekleştirmektedir.",
            demand: "Maersk’in İsrail’e ve İsrail’i silahlandıran şirketlere yönelik tüm askerî malzeme ve silah taşımacılığını derhal durdurması.",
            sourceName: "BDS Movement — Mask off Maersk",
            sourceUrl: "https://bdsmovement.net/MaskOfMaersk",
            sourceDate: "2025–2026 Küresel Kampanya",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "cat-hyundai-volvo-jcb",
            name: "Caterpillar (CAT) / HD Hyundai / Volvo / JCB",
            category: "yatirim-dislama",
            reason: "BDS Türkiye’nin yayımladığı BNC yatırım çekme listesine göre bu şirketlerin ürettiği ağır iş makineleri, Filistinlilerin evlerinin, tarım arazilerinin ve iş yerlerinin yıkılmasında, zorla yerinden edilmede ve yasa dışı yerleşimlerin inşasında kullanılmaktadır.",
            demand: "Belediyelerin, sendikaların, emeklilik ve kamu fonlarının bu şirketlerden yatırımlarını çekmesi ve kamu ihalelerinden dışlaması.",
            sourceName: "BDS Türkiye — BNC Rehberi",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/filistin-halkinin-ugradigi-soykirimdan-kar-elde-eden-sirketlere-karsi-hemen-harekete-gecin/",
            sourceDate: "13 Ağustos 2025",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "hikvision-tkh",
            name: "HikVision ve TKH Security",
            category: "yatirim-dislama",
            reason: "BDS Türkiye’nin aktardığı BNC kılavuzu ve Uluslararası Af Örgütü bulgularına göre Çin merkezli HikVision ve Hollanda merkezli TKH Security tarafından üretilen gözetim kameraları, işgal altındaki topraklarda Filistinlilerin kitlesel gözetlenmesi amacıyla İsrail polis ve askerî altyapısına kurulmuştur.",
            demand: "Kurumların ve yerel yönetimlerin bu gözetim şirketlerini tedarik süreçlerinden dışlaması ve yatırımlarını çekmesi.",
            sourceName: "BDS Türkiye — BNC Rehberi",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/filistin-halkinin-ugradigi-soykirimdan-kar-elde-eden-sirketlere-karsi-hemen-harekete-gecin/",
            sourceDate: "13 Ağustos 2025",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "murphy-oil",
            name: "Murphy Offshore Oil (ve Ratio Energies Konsorsiyumu)",
            category: "yatirim-dislama",
            reason: "BDS Movement’ın 11 Kasım 2026 tarihli açıklamasına göre Eni ve Dana Petroleum’un çekilmesinin ardından ABD merkezli Murphy Offshore Oil, Filistin karasularındaki doğal gaz kaynaklarını yasa dışı biçimde çıkarmayı amaçlayan İsrail’in Ratio Energies ortaklığındaki konsorsiyumda %50 hisse ve işletmeci rolünü üstlenmiştir.",
            demand: "Murphy Offshore Oil’in bu yasa dışı doğal gaz konsorsiyumundan derhal çekilmesi; yatırımcı, banka ve sigorta şirketlerinin konsorsiyuma destek vermemesi.",
            sourceName: "BDS Movement — Enerji Ambargosu Açıklaması",
            sourceUrl: "https://bdsmovement.net/news/Dana-Petroleum-Pulls-Out-Of-Israeli-Consortium-Formed-To-Illegally-Extract-Palestinian-Gas-Resources",
            sourceDate: "11 Kasım 2026",
            lastChecked: "10 Aralık 2026",
            archived: false
        },

        // 5. TÜRKİYE'DEKİ KAMPANYALAR
        {
            id: "zorlu-holding",
            name: "Zorlu Holding (Devam Eden Kampanya)",
            category: "turkiye-kampanyalari",
            reason: "BDS Türkiye’nin 21 Ağustos 2025 ve 21 Eylül 2025 açıklamalarına göre Zorlu Enerji, boykot baskısı sonucu Dorad Santrali’nden çekilerek önemli bir BDS kazanımına yol açsa da; Zador Israel Ltd., ZES Israel Ltd. ve Zorlu O/M iştirakleri, İsrail-Türkiye İş Konseyi sponsorluğu ve F-35 parçaları üreten AYESAŞ’taki %60 ortaklığı (L3 Harris ile) nedeniyle suç ortaklığı sürmektedir.",
            demand: "Zorlu Holding’in İsrail sermayesiyle tüm doğrudan ve dolaylı ortaklıklarına, savunma sanayii bağlantılarına ve kurumsal ilişkilerine tamamen son vermesi; bu gerçekleşene dek Zorlu ve bağlı markalarına yönelik boykotun sürdürülmesi.",
            sourceName: "BDS Türkiye — Zorlu Açıklaması & Tüketim Boykotu Rehberi",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/yeni-bir-bds-kazanimi-zorlu-enerji-dorad-santralinden-de-cekildi/",
            sourceDate: "21 Ağustos 2025 / 21 Eylül 2025",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "btc-enerji-ambargosu",
            name: "BTC Boru Hattı ve İsrail’e Enerji Sevkiyatı (SOCAR, BP, Vitol)",
            category: "turkiye-kampanyalari",
            reason: "BDS Türkiye’nin 9 Kasım 2026 tarihli COP31 açıklamasında, çoğunluk hisseleri SOCAR ve BP’ye ait olan Bakü-Tiflis-Ceyhan (BTC) boru hattı üzerinden gelen petrolün Ceyhan Limanı aracılığıyla İsrail’e ulaşmaya devam ettiği ve Vitol ile Heritage Petroleum FZCO gibi şirketlerin bu tedarik zincirinde rol aldığı vurgulanmaktadır.",
            demand: "Türkiye toprakları ve limanları üzerinden üçüncü ülkeler dâhil İsrail’e giden tüm petrol ve enerji sevkiyatlarının derhal durdurulması ve bağımsız biçimde doğrulanabilir denetim bilgisinin paylaşılması.",
            sourceName: "BDS Türkiye — Filistinli Taban Hareketlerinin COP31 Açıklaması",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/filistinli-taban-hareketlerinin-cop31-aciklamasi-filistin-ozgurlesmeden-iklim-adaleti-saglanamaz/",
            sourceDate: "9 Kasım 2026",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "kardes-kent-protokolleri",
            name: "İşgal Devleti ile Kardeş Kent Protokollerinin Feshi",
            category: "turkiye-kampanyalari",
            reason: "BDS Türkiye’nin belediyelere yönelik kampanyası, Türkiye’deki yerel yönetimlerin İsrail belediyeleriyle sürdürdüğü “kardeş kent” protokollerinin işgal ve apartheid rejimini meşrulaştırdığını vurgulamaktadır.",
            demand: "Türkiye’deki tüm belediyelerin İsrail belediyeleriyle imzalanmış kardeş kent protokollerini resmen feshetmesi ve etik tedarik ilkelerini benimsemesi.",
            sourceName: "BDS Türkiye — Belediye Açıklaması",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/bds-turkiye-belediye-aciklamasi/",
            sourceDate: "8 Eylül 2024",
            lastChecked: "10 Aralık 2026",
            archived: false
        },
        {
            id: "turkiye-tam-ticari-ambargo",
            name: "Türkiye–İsrail Serbest Ticaret Anlaşması’nın Feshi ve Tam Ambargo",
            category: "turkiye-kampanyalari",
            reason: "BDS Türkiye, kısmi kısıtlamaların üçüncü ülkeler üzerinden dolaylı ticaretle aşılabildiğine dikkat çekerek Türkiye ile İsrail arasındaki tüm doğrudan ve dolaylı ticari, askerî, diplomatik ve akademik ilişkilerin kesilmesini kampanyalarının merkezine koymaktadır.",
            demand: "Türkiye–İsrail Serbest Ticaret Anlaşması’nın feshedilmesi ve soykırımcı İsrail’e tam, süresiz ve şeffaf bir ticari ve askerî ambargo uygulanması.",
            sourceName: "BDS Türkiye — Tam Ticari Ambargo Çağrısı",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/serbest-ticaret-anlasmasi-turkiye-tarafindan-feshedilsin-soykirimci-israile-tam-ve-suresiz-ticari-ambargo-ve-boykot/",
            sourceDate: "26 Mayıs 2024 / 21 Eylül 2025",
            lastChecked: "10 Aralık 2026",
            archived: false
        }
    ],

    /* ----------------------------------------------------------------------
       KAMPANYA ALANLARI (6 Temel Alan)
       ---------------------------------------------------------------------- */
    campaignAreas: [
        {
            id: "tuketim-boykotu",
            title: "Tüketim Boykotu",
            icon: "fa-cart-shopping",
            accent: "red",
            summary: "Dağınık ve doğrulanmamış uzun listeler yerine, işgal ve soykırım ekonomisiyle açık suç ortaklığı belgelenmiş az sayıda stratejik markaya odaklanarak yüksek ekonomik ve kamusal etki yaratmayı hedefler.",
            primaryCta: {
                label: "Ekonomik Boykot Çağrısı (BDS Movement)",
                url: "https://bdsmovement.net/economic-boycott"
            },
            secondaryCta: {
                label: "Tüketim Boykotu Rehberi (BDS Türkiye)",
                url: "https://bdsturkiye.org/bds-haberler/tuketim-boykotu-neden-ve-nasil/"
            }
        },
        {
            id: "akademik-boykot",
            title: "Akademik Boykot",
            icon: "fa-graduation-cap",
            accent: "gold",
            summary: "PACBI ilkeleri doğrultusunda bireyleri değil, İsrail’in askerî işgali, apartheid rejimi ve silah teknolojilerinin geliştirilmesinde kurumsal suç ortaklığı bulunan İsrail üniversitelerini ve ortak araştırma programlarını (Horizon vb.) hedef alır.",
            primaryCta: {
                label: "Akademik Boykot Çağrısı (PACBI)",
                url: "https://bdsmovement.net/academic-boycott"
            },
            secondaryCta: {
                label: "Akademik Boykot Arşivi (BDS Türkiye)",
                url: "https://bdsturkiye.org/category/bds-nedir/akademik-boykot/"
            }
        },
        {
            id: "kulturel-sportif-boykot",
            title: "Kültürel ve Sportif Boykot",
            icon: "fa-masks-theater",
            accent: "red",
            summary: "İsrail’in sanat, sinema, müzik ve uluslararası spor organizasyonlarını işgal ve soykırımı aklamak (“artwashing” / “sportswashing”) için kullanmasına karşı; suç ortağı kurum, festival ve lig sponsorluklarının boykot edilmesini savunur.",
            primaryCta: {
                label: "Kültürel Boykot Çağrısı (PACBI)",
                url: "https://bdsmovement.net/cultural-boycott"
            },
            secondaryCta: {
                label: "Sportif Boykot Çağrısı (BDS Movement)",
                url: "https://bdsmovement.net/ban-apartheid-israel-from-sports"
            }
        },
        {
            id: "yatirimlarin-geri-cekilmesi",
            title: "Yatırımların Geri Çekilmesi",
            icon: "fa-building-columns",
            accent: "green",
            summary: "Bankaların, emeklilik fonlarının, üniversitelerin, belediyelerin ve kamu kurumlarının İsrail devlet tahvillerinden, silah üreticilerinden ve yasa dışı yerleşimlerden kâr sağlayan şirketlerden yatırımlarını çekmesini ve etik tedarik politikaları benimsemesini amaçlar.",
            primaryCta: {
                label: "Etik Yatırım Politikası Rehberi",
                url: "https://bdsmovement.net/resources/ethical-investment-policy"
            },
            secondaryCta: {
                label: "Kurumsal Hedefleme Kılavuzu",
                url: "https://bdsmovement.net/Guide-to-BDS-Boycott"
            }
        },
        {
            id: "askeri-ambargo-yaptirimlar",
            title: "Askerî Ambargo ve Yaptırımlar",
            icon: "fa-shield-halved",
            accent: "red",
            summary: "Uluslararası Adalet Divanı kararları ve uluslararası hukuk yükümlülükleri gereğince devletlerin İsrail’e iki yönlü kapsamlı silah ve enerji ambargosu uygulaması, serbest ticaret anlaşmalarını askıya alması ve yaptırım kararı alması için baskı kurar.",
            primaryCta: {
                label: "Askerî Ambargo Kampanyası",
                url: "https://bdsmovement.net/military-embargo"
            },
            secondaryCta: {
                label: "BDS’de Yaptırımlar (“S” in BDS)",
                url: "https://bdsmovement.net/S-in-BDS"
            }
        },
        {
            id: "sendikal-kurumsal-dayanisma",
            title: "Sendikal Dayanışma ve Kurumsal Kampanyalar",
            icon: "fa-people-group",
            accent: "green",
            summary: "Filistinli sendikaların (PTUC-BDS) çağrısıyla dünya genelindeki liman, ulaşım, eğitim ve kamu emekçilerinin silah sevkiyatlarını reddetmesini, işyerlerinin ve belediyelerin “Apartheid’dan Arındırılmış Bölge” ilan edilmesini örgütler.",
            primaryCta: {
                label: "Sendikal Dayanışma Çağrısı",
                url: "https://bdsmovement.net/trade-union-solidarity"
            },
            secondaryCta: {
                label: "Yerel Yönetimler Kampanyası",
                url: "https://bdsmovement.net/local-governments"
            }
        }
    ],

    /* ----------------------------------------------------------------------
       ÖNE ÇIKAN BDS HABERİ VE HABER ARŞİVİ
       Yeni haberler dizinin başına eklenir; eskiler silinmez, arşivde kalır.
       ---------------------------------------------------------------------- */
    news: [
        {
            id: "bds-gucu-2026-ilk-yari",
            featured: true,
            archived: false,
            category: "Etki Raporu & Kazanımlar",
            title: "BDS’nin gücü: 2026’nın ilk yarısında yarattığımız etki",
            sourceDate: "28 Eylül 2026",
            sourceDateISO: "2026-09-28",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Türkiye (BNC 9 Temmuz 2026 çevirisi)",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/bdsnin-gucu-2026nin-ilk-yarisinda-yarattigimiz-etki/",
            image: "assets/bds/bds-2026-ilk-yari-manset.jpg",
            imageAlt: "Filistin bayrakları ve kırmızı BDS harfleriyle gerçekleştirilen küresel dayanışma gösterisi",
            imageWidth: 1598,
            imageHeight: 1064,
            imageCredit: "Kaynak: BDS Türkiye / BDS Movement",
            posterImage: "assets/bds/bds-2026-ilk-yari-afis.jpg",
            posterAlt: "BDS hareketinin 21. yılı ve 2026 ilk yarı etki özeti kampanya afişi",
            posterWidth: 387,
            posterHeight: 516,
            summary: "Yaklaşık 130 ülkede yürütülen BDS kampanyalarının 2026’nın ilk yarısında ulaştığı somut sonuçları derleyen rapor; Belçika’nın kısmi askerî ticaret ambargosu, Washington Eyaleti’nin 53 milyon dolarlık Caterpillar tahvilinden çekilmesi, İtalyan enerji devi Eni’nin İsrail’in yasa dışı açık deniz gaz projesinden ayrılması, İtalyan limanlarında 27 konteyner askerî çeliğin durdurulması, UAW sendikasının İsrail tahvillerinden çekilmesi ve Eurovision ile Venedik Bienali’ndeki kültürel boykot etkilerini belgeliyor.",
            highlights: [
                "Devletler ve yerel yönetimler: Belçika’nın kısmi askerî ticaret yaptırımları, Hollanda’nın yasa dışı yerleşim ürünlerini yasaklama kararı, Washington Eyaleti’nin Caterpillar tahvillerini satması ve Avrupa belediyelerinde Etik Tedarik Politikaları.",
                "Şirketler ve finans: İtalyan enerji devi Eni’nin açık deniz konsorsiyumundan çekilmesi, NYC Health and Hospitals’ın Palantir sözleşmesini yenilememe taahhüdü ve Belçika’da Argenta Bankası’nın Palantir’den tamamen çekilmesi.",
                "Kültür, akademi, spor ve sendikalar: Eurovision’da 35 milyon izleyici kaybı, Venedik Bienali’nde İsrail pavyonunun kapanması, Gent Üniversitesi’nin Tel Aviv Üniversitesi ile ortak projeden çıkması, UAW’nin İsrail tahvillerinden çekilmesi ve Kanada Emek Kongresi’nin (CLC) Histadrut ile ilişkilerini kesmesi."
            ]
        },
        {
            id: "filistinli-ogrenciler-kasim-2026",
            featured: false,
            archived: false,
            category: "Sendikal ve Öğrenci Dayanışması",
            title: "Filistinli Öğrencilerden Soykırıma Karşı Küresel Öğrenci ve Gençlik Eylemi Çağrısı",
            sourceDate: "20 Kasım 2026",
            sourceDateISO: "2026-11-20",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Movement (BNC Açıklaması)",
            sourceUrl: "https://bdsmovement.net/news/palestinian-students-call-global-student-and-youth-action-against-genocide-november",
            image: "assets/bds/bds-filistin-ogrenci-sendika-cagrisi-2026.jpg",
            imageAlt: "Workers for a Free Palestine pankartı taşıyan işçi ve dayanışma eylemcileri",
            imageWidth: 1200,
            imageHeight: 630,
            imageCredit: "Kaynak: BDS Movement / PTUC Küresel Çağrı",
            summary: "Filistinli öğrenci ve gençlik örgütleri, Filistinli sendikaların 20–29 Kasım 2026 tarihli küresel işçi eylemi çağrısına katılarak dünya genelindeki öğrencileri, öğrenci birliklerini ve eğitim emekçilerini üniversitelerde ortak eylemler örgütlemeye davet etti."
        },
        {
            id: "dana-petroleum-kazanim-2026",
            featured: false,
            archived: true,
            category: "Kazanım • Enerji Ambargosu",
            title: "Büyük BDS Kazanımı: Dana Petroleum Filistin Gazını Hedefleyen İsrail Konsorsiyumundan Çekildi",
            sourceDate: "11 Kasım 2026",
            sourceDateISO: "2026-11-11",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Movement",
            sourceUrl: "https://bdsmovement.net/news/Dana-Petroleum-Pulls-Out-Of-Israeli-Consortium-Formed-To-Illegally-Extract-Palestinian-Gas-Resources",
            image: "",
            imageAlt: "",
            imageCredit: "",
            summary: "İtalyan Eni’nin Mart 2026’daki çekilmesinin ardından Kore-İskoç enerji şirketi Dana Petroleum da Filistin karasularındaki gazı yasa dışı çıkarmayı hedefleyen İsrail konsorsiyumundan ayrıldı. BNC, iki uluslararası ortağın çekilmesini büyük bir BDS zaferi olarak duyururken yerlerine giren Murphy Offshore Oil’e karşı acil baskı çağrısı yaptı."
        },
        {
            id: "cop31-iklim-adaleti-2026",
            featured: false,
            archived: false,
            category: "İklim Adaleti • Enerji Ambargosu",
            title: "Filistinli Taban Hareketlerinin COP31 Açıklaması: “Filistin Özgürleşmeden İklim Adaleti Sağlanamaz”",
            sourceDate: "9 Kasım 2026",
            sourceDateISO: "2026-11-09",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Türkiye (BNC 4 Kasım 2026 çevirisi)",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/filistinli-taban-hareketlerinin-cop31-aciklamasi-filistin-ozgurlesmeden-iklim-adaleti-saglanamaz/",
            image: "assets/bds/bds-cop31-iklim-adaleti.webp",
            imageAlt: "Palestine is a Climate Issue yazılı dövizi havaya kaldıran iklim adaleti eylemcisi",
            imageWidth: 520,
            imageHeight: 475,
            imageCredit: "Kaynak: BDS Türkiye",
            summary: "Antalya’da düzenlenen COP31 vesilesiyle yayımlanan ortak Filistinli çağrı; İsrail’in UNFCCC’den çıkarılmasını, BTC boru hattı dâhil Türkiye toprakları ve limanları üzerinden İsrail’e giden enerji sevkiyatlarının durdurulmasını ve askerî emisyonların iklim gündemine alınmasını talep etti."
        },
        {
            id: "horizon-hibeleri-kazanim-2026",
            featured: false,
            archived: true,
            category: "Kazanım • Akademik Boykot",
            title: "BDS Etkisi: İsrail’in AB Horizon Araştırma Hibelerindeki Payı Yarıdan Fazla Düştü",
            sourceDate: "6 Kasım 2026",
            sourceDateISO: "2026-11-06",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Movement (PACBI Açıklaması)",
            sourceUrl: "https://bdsmovement.net/news/bds-impact-israels-share-horizon-grants-plunges-more-half",
            image: "assets/bds/bds-horizon-akademik-boykot-2026.jpg",
            imageAlt: "Bulgaristan Sofya’daki öğrenci protestosunda Israel Out of Horizon yazılı pankart",
            imageWidth: 1200,
            imageHeight: 630,
            imageCredit: "Fotoğraf: Martin Chavdarov / Kaynak: BDS Movement",
            summary: "PACBI’nin açıkladığı verilere göre Avrupa genelinde büyüyen akademik boykot ve üniversitelerin “aşağıdan dışlama” adımları sonucu İsrail’in onaylanan AB Horizon hibelerindeki payı %5,4’ten %2,5’e geriledi; yaklaşık 55 üniversite AB–İsrail Ortaklık Anlaşması’nın askıya alınması çağrısı yaptı."
        },
        {
            id: "ab-israil-tahvilleri-2026",
            featured: false,
            archived: true,
            category: "Kazanım • Finansal Baskı",
            title: "Soykırımın Finansmanına Darbe: 1 Eylül 2026’dan Bu Yana AB’de İsrail Tahvili Satılmadı",
            sourceDate: "5 Kasım 2026",
            sourceDateISO: "2026-11-05",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Movement (BNC Analizi)",
            sourceUrl: "https://bdsmovement.net/news/No-Sale-of-Israel-Bonds-in-EU-Since-Sep1",
            image: "assets/bds/bds-ab-israil-tahvilleri-2026.jpg",
            imageAlt: "Dublin’de köprüye asılan Central Bank: Stop Funding Israel’s Genocide in Gaza pankartı",
            imageWidth: 1200,
            imageHeight: 630,
            imageCredit: "Kaynak: IPSC / BDS Movement",
            summary: "İrlanda ve Lüksemburg’daki dayanışma kampanyaları, sendikalar ve sivil toplumun kararlı baskısı sonucunda her iki ülke de İsrail devlet tahvillerinin AB’de satışına aracılık etmeyi durdurdu; 1 Eylül 2026’dan itibaren AB içinde yeni İsrail tahvili satışı gerçekleşmedi."
        },
        {
            id: "bnc-kirmizi-cizgiler-2026",
            featured: false,
            archived: false,
            category: "BNC Açıklaması",
            title: "Filistin BDS Ulusal Komitesi: “ABD–İsrail Soykırımcı Eksenine Karşı Net Kırmızı Çizgiler Dayatılmalı”",
            sourceDate: "30 Ocak 2026",
            sourceDateISO: "2026-01-30",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Türkiye (BNC 20 Ocak 2026 çevirisi)",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/filistin-bds-ulusal-komitesi-abd-israil-soykirimci-eksenine-karsi-net-kirmizi-cizgiler-dayatilmali/",
            image: "assets/bds/bds-bnc-kirmizi-cizgiler-2026.webp",
            imageAlt: "Gazze’deki yıkım üzerinde BM ve ABD simgelerini içeren BNC açıklaması görseli",
            imageWidth: 1264,
            imageHeight: 718,
            imageCredit: "Kaynak: BDS Türkiye",
            summary: "Filistin BDS Ulusal Komitesi, Gazze için tek taraflı ilan edilen sözde “Barış Kurulu” girişimini reddederek devletleri uluslararası hukukun bağlayıcılığını savunmaya, İsrail ile askerî, ekonomik ve diplomatik ilişkileri kesmeye ve yaptırım uygulamaya çağırdı."
        },
        {
            id: "tuketim-boykotu-neden-nasil-2025",
            featured: false,
            archived: true,
            category: "Rehber • BDS Türkiye",
            title: "Tüketim Boykotu: Neden ve Nasıl?",
            sourceDate: "21 Eylül 2025",
            sourceDateISO: "2025-09-21",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Türkiye",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/tuketim-boykotu-neden-ve-nasil/",
            image: "assets/bds/bds-turkiye-tuketim-boykotu.webp",
            imageAlt: "Filistin’e özgürlük İsrail’e boykot pankartı ve BDS harfleriyle Türkiye’de düzenlenen eylem",
            imageWidth: 520,
            imageHeight: 475,
            imageCredit: "Kaynak: BDS Türkiye",
            summary: "BDS Türkiye, sosyal medyadaki doğrulanmamış uzun listeler yerine suç ortaklığı kanıtlanmış, sonuç alıcı ve geniş tabana yayılabilir hedeflere odaklanmanın önemini; Boycat uygulamasının kullanımını ve Türkiye’ye özgü boykot önceliklerini açıkladı."
        },
        {
            id: "zorlu-dorad-kazanimi-2025",
            featured: false,
            archived: true,
            category: "Kazanım • Türkiye",
            title: "Yeni Bir BDS Kazanımı: Zorlu Enerji Dorad Santrali’nden de Çekildi",
            sourceDate: "21 Ağustos 2025",
            sourceDateISO: "2025-08-21",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Türkiye",
            sourceUrl: "https://bdsturkiye.org/bds-haberler/yeni-bir-bds-kazanimi-zorlu-enerji-dorad-santralinden-de-cekildi/",
            image: "assets/bds/bds-zorlu-dorad-kazanimi-2025.webp",
            imageAlt: "İşgal ve Soykırım Ortaklığı Sonlanıncaya Dek Zorlu’ya Boykot pankartıyla düzenlenen protesto",
            imageWidth: 520,
            imageHeight: 475,
            imageCredit: "Kaynak: BDS Türkiye",
            summary: "BDS Türkiye ve Filistin dayanışma hareketinin uzun süreli teşhir ve boykot baskısı sonucu Zorlu Enerji, İsrail’deki Dorad Doğal Gaz Çevrim Santrali’ndeki kalan tüm hisselerini satarak elektrik üretiminden çekildi. BDS Türkiye, Holding’in süren diğer ortaklıkları nedeniyle boykotun devam ettiğini duyurdu."
        },
        {
            id: "puma-veolia-arsiv-kazanimlari",
            featured: false,
            archived: true,
            category: "Kazanım Arşivi • Sona Eren Kampanyalar",
            title: "Tarihsel BDS Kazanımları: PUMA, Veolia ve G4S Kampanyaları",
            sourceDate: "Arşiv Kaydı",
            sourceDateISO: "2024-12-06",
            lastChecked: "10 Aralık 2026",
            sourceName: "BDS Movement (Geçmiş Kampanyalar Arşivi)",
            sourceUrl: "https://bdsmovement.net/campaigns#5",
            image: "",
            imageAlt: "",
            imageCredit: "",
            summary: "Beş yıllık küresel boykot kampanyası sonucunda PUMA, İsrail Futbol Federasyonu (IFA) ile sponsorluk sözleşmesini yenilemedi; Veolia İsrail’deki tüm faaliyetlerini sattı. Kampanyası başarıyla sona eren bu şirketler güncel boykot hedefleri listesinde yer almaz; kazanımları BDS tarihinde arşivlenir."
        }
    ],

    /* ----------------------------------------------------------------------
       NASIL KATILABİLİRİM? (6 Pratik Katılım Kartı)
       ---------------------------------------------------------------------- */
    howToJoin: [
        {
            id: "hedefleri-takip-et",
            number: "01",
            icon: "fa-bullseye",
            title: "Öncelikli boykot hedeflerini takip et",
            summary: "Sosyal medyadaki doğrulanmamış yüzlerce markalık listeler yerine, BNC ve BDS Türkiye’nin yayımladığı odaklanmış ve kanıta dayalı hedefleri izle; ürün tarama ve güncel duyurular için BDS’nin resmî ortağı Boycat uygulamasından yararlan.",
            links: [
                { label: "Resmî Boykot Rehberi", url: "https://bdsmovement.net/Guide-to-BDS-Boycott", external: true },
                { label: "Tüketim Boykotu: Neden ve Nasıl?", url: "https://bdsturkiye.org/bds-haberler/tuketim-boykotu-neden-ve-nasil/", external: true }
            ]
        },
        {
            id: "isyeri-sendika",
            number: "02",
            icon: "fa-helmet-safety",
            title: "İşyerinde veya sendikanda kampanya örgütle",
            summary: "Bireysel tercihleri kolektif güce dönüştür: sendikanın yatırım ve tedarik politikalarının insan hakları kriterleriyle gözden geçirilmesini, işyerinde suç ortağı tedarikçilerin değiştirilmesini ve Filistinli sendikaların dayanışma çağrılarının desteklenmesini gündeme taşı.",
            links: [
                { label: "Stratejik Kampanya Rehberi", url: "https://www.bdsmovement.net/BDS-Guide-Strategic-Campaigning", external: true },
                { label: "Sendikal Dayanışma", url: "https://bdsmovement.net/trade-union-solidarity", external: true }
            ]
        },
        {
            id: "universite-kurumsal",
            number: "03",
            icon: "fa-building-columns",
            title: "Üniversitende kurumsal ilişkilerin ve yatırımların incelenmesini talep et",
            summary: "Öğrenci toplulukları, akademisyenler ve üniversite emekçileriyle birlikte okulunun İsrail üniversiteleriyle kurumsal ortaklıklarını, araştırma projelerini ve tedarik/yatırım ilişkilerini şeffaf biçimde açıklamasını ve sonlandırmasını talep et.",
            links: [
                { label: "Akademik Boykot İlkeleri", url: "https://bdsmovement.net/academic-boycott", external: true },
                { label: "Öğrenci Dayanışması", url: "https://bdsmovement.net/student-solidarity", external: true }
            ]
        },
        {
            id: "kultur-sanat",
            number: "04",
            icon: "fa-palette",
            title: "Kültür ve sanat alanındaki boykot çağrılarını takip et",
            summary: "İsrail devlet kurumları ya da suç ortağı sponsorlarca desteklenen festival, sergi ve sahnelere yönelik PACBI ve BDS Türkiye çağrılarını takip et; sanatçıları, mekanları ve kültür emekçilerini boykot ilkelerini benimsemeye davet et.",
            links: [
                { label: "Kültürel Boykot (PACBI)", url: "https://bdsmovement.net/cultural-boycott", external: true },
                { label: "BDS Türkiye Kültürel Boykot", url: "https://bdsturkiye.org/category/bds-nedir/kulturel-boykot/", external: true }
            ]
        },
        {
            id: "materyal-paylas",
            number: "05",
            icon: "fa-share-nodes",
            title: "Kampanya materyallerini paylaş",
            summary: "Resmî BDS infografiklerini, stratejik kampanya araç setlerini, “Apartheid’dan Arındırılmış Bölge” rehberlerini ve kazanım haberlerini çevrende, yerel topluluklarda ve dijital kanallarda kaynak göstererek yaygınlaştır.",
            links: [
                { label: "Stratejik Kampanya Kılavuzu", url: "https://www.bdsmovement.net/BDS-Guide-Strategic-Campaigning", external: true },
                { label: "Apartheid’dan Arındırılmış Bölgeler", url: "https://bdsmovement.net/apartheid-free-zones", external: true }
            ]
        },
        {
            id: "turkiye-cagrilari",
            number: "06",
            icon: "fa-bullhorn",
            title: "Türkiye’deki BDS çağrılarını takip et",
            summary: "BDS Türkiye’nin güncel açıklamalarını, Zorlu Holding boykotu, enerji ambargosu, belediyelerin kardeş kent protokolleri ve İsrail’e tam ticari ambargo taleplerine dair yerel eylem ve imza çağrılarını yakından izle.",
            links: [
                { label: "BDS Türkiye Ana Sayfa", url: "https://bdsturkiye.org/", external: true },
                { label: "BDS Türkiye Kampanyaları", url: "https://bdsturkiye.org/category/bds-haberler/bds-turkiye/", external: true }
            ]
        }
    ]
};
