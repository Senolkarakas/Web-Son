/* ==========================================================================
   Filistin'e Özgürlük Platformu - Main Interactivity JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Theme Toggle (Dark / Light Mode)
       -------------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElem = document.documentElement;

    const savedTheme = localStorage.getItem('fo_theme') || 'dark';
    htmlElem.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElem.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlElem.setAttribute('data-theme', newTheme);
            localStorage.setItem('fo_theme', newTheme);
            updateThemeIcon(newTheme);
            showToast(`Tema ${newTheme === 'dark' ? 'Karanlık' : 'Aydınlık'} moda değiştirildi.`);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'light') {
            icon.className = 'fa-solid fa-sun';
            themeToggleBtn.title = 'Karanlık Moda Geç';
        } else {
            icon.className = 'fa-solid fa-moon';
            themeToggleBtn.title = 'Aydınlık Moda Geç';
        }
    }

    /* --------------------------------------------------------------------------
       2. Scroll Progress & Back to Top
       -------------------------------------------------------------------------- */
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (scrollTop / docHeight) * 100;

        if (scrollProgress) scrollProgress.style.width = `${scrolled}%`;

        if (backToTopBtn) {
            if (scrollTop > 400) backToTopBtn.classList.add('visible');
            else backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* --------------------------------------------------------------------------
       3. Mobile Drawer Navigation
       -------------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const drawerClose = document.getElementById('drawer-close');
    const drawerBackdrop = document.getElementById('drawer-backdrop');

    function openDrawer() {
        mobileDrawer?.classList.add('active');
        drawerBackdrop?.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        mobileDrawer?.classList.remove('active');
        drawerBackdrop?.classList.remove('active');
        document.body.style.overflow = '';
    }

    mobileToggle?.addEventListener('click', openDrawer);
    drawerClose?.addEventListener('click', closeDrawer);
    drawerBackdrop?.addEventListener('click', closeDrawer);

    document.querySelectorAll('.drawer-link').forEach(link => {
        link.addEventListener('click', closeDrawer);
    });

    /* --------------------------------------------------------------------------
       4. Animated Impact Counters
       -------------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animatedStats) {
                animatedStats = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target') || '0', 10);
                    animateCounter(stat, target);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) statsObserver.observe(statsSection);

    function animateCounter(elem, target) {
        let current = 0;
        const duration = 2000;
        const stepTime = 30;
        const steps = duration / stepTime;
        const increment = target / steps;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            elem.innerText = Math.floor(current).toLocaleString('tr-TR');
        }, stepTime);
    }

    /* --------------------------------------------------------------------------
       5. Filistin Güncesi Category Filter
       -------------------------------------------------------------------------- */
    const newsFilterBtns = document.querySelectorAll('.filter-bar .filter-btn');
    const newsCards = document.querySelectorAll('#news-grid .news-card');

    newsFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            newsFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            newsCards.forEach(card => {
                const categories = (card.getAttribute('data-category') || '').split(/\s+/);
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = card.classList.contains('feature-card') ? 'grid' : 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* --------------------------------------------------------------------------
       6. Timeline Interactive Data Switcher
       -------------------------------------------------------------------------- */
    const timelineData = {
        '1917': {
            title: "Balfour Deklarasyonu ve Mandat Dönemi",
            desc: "İngiltere Dışişleri Bakanı Arthur Balfour'un deklarasyonu ile Filistin coğrafyasında yerli halkın mülkiyet haklarını görmezden gelen sürecin başlangıcı yaşandı.",
            tags: ["Tarihsel Belgeler", "Uluslararası Politika"]
        },
        '1948': {
            title: "Nakba (Büyük Felaket)",
            desc: "750 binin üzerinde Filistinli yurtlarından sürüldü, yüzlerce köy boşaltıldı ve uluslararası mülteci krizi doğdu.",
            tags: ["Nakba", "Mülteci Hakları", "1948"]
        },
        '1967': {
            title: "Naksa ve İşgalin Genişlemesi",
            desc: "6 Gün Savaşı ile Batı Şeria, Doğu Kudüs ve Gazze işgal altına girdi. BM 242 sayılı karar ile çekilme çağrısı yaptı.",
            tags: ["BM 242", "Kudüs", "1967"]
        },
        '1987': {
            title: "Birinci İntifada (Taşların Direnişi)",
            desc: "Halkın sivil itaatsizlik ve kitle eylemleriyle başlayan barışçıl direniş hareketi uluslararası farkındalığı zirveye taşıdı.",
            tags: ["Sivil Direniş", "İntifada"]
        },
        '2005': {
            title: "BDS (Boykot, Tecrit ve Yaptırımlar) Çağrısı",
            desc: "170'ten fazla Filistinli sivil toplum örgütünün çağrısıyla küresel boykot ve akademik/kültürel yaptırım hareketi başladı.",
            tags: ["BDS", "Küresel Boykot"]
        },
        '2024': {
            title: "UAD Soykırım Davası ve Küresel Adalet Adımları",
            desc: "Güney Afrika'nın başvurusuyla Uluslararası Adalet Divanı geçici tedbir kararları aldı ve Lahey süreçleri tarihi ivme kazandı.",
            tags: ["Lahey", "UAD", "Uluslararası Hukuk"]
        }
    };

    const timelineTabBtns = document.querySelectorAll('.timeline-tab-btn');
    const tlBadge = document.getElementById('tl-badge');
    const tlTitle = document.getElementById('tl-title');
    const tlDesc = document.getElementById('tl-desc');
    const tlTags = document.getElementById('tl-tags');

    timelineTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            timelineTabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const year = btn.getAttribute('data-year');
            const data = timelineData[year];

            if (data) {
                if (tlBadge) tlBadge.innerText = year;
                if (tlTitle) tlTitle.innerText = data.title;
                if (tlDesc) tlDesc.innerText = data.desc;
                if (tlTags) {
                    tlTags.innerHTML = data.tags.map(t => `<span class="tag-item">${t}</span>`).join('');
                }
            }
        });
    });

    /* --------------------------------------------------------------------------
       7. Article Reader Modal
       -------------------------------------------------------------------------- */
    const articleModal = document.getElementById('article-modal');
    const articleModalBody = document.getElementById('article-modal-body');
    const closeArticleModalBtn = document.getElementById('close-article-modal');

    const authorArticles = {
        'un-guterres-statement': {
            author: "Filistin Güncesi • Haberler",
            title: "30 Ekim’de Liman Eylemleri",
            content: `
                <p class='lead-text' style='font-size: 1.12rem; font-weight: 600; color: var(--text-primary); line-height: 1.8; margin-bottom: 1.1rem;'>
                    Küresel Sumud Filosu da 30 Ekim’de Filistin Ulusal BDS Komitesi (BNC) ve Filistinli sendikaların çağrıcısı olduğu yapılması planlanan uluslararası liman işçileri grevini desteklediğini açıkladı.
                </p>
                <div style='display: flex; flex-direction: column; gap: 0.65rem; margin: 1.1rem 0; padding: 1rem 1.25rem; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border-color); border-radius: var(--radius-md);'>
                    <a href='https://x.com/gbsumudflotilla/status/2113191353442058615?s=20' target='_blank' rel='noopener noreferrer' style='color: var(--palestine-gold); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; display: inline-flex; align-items: center; gap: 0.45rem; width: fit-content; overflow-wrap: anywhere;'>
                        <i class='fa-solid fa-up-right-from-square' style='font-size: 0.82rem; flex-shrink: 0;'></i> Küresel Sumud Filosu’nun açıklaması
                    </a>
                    <a href='https://bdsmovement.net/news/PTUC-Endorse-Dockworkers-Unions-Call-30-Oct' target='_blank' rel='noopener noreferrer' style='color: var(--palestine-gold); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; display: inline-flex; align-items: center; gap: 0.45rem; width: fit-content; overflow-wrap: anywhere;'>
                        <i class='fa-solid fa-up-right-from-square' style='font-size: 0.82rem; flex-shrink: 0;'></i> BDS Hareketi — 30 Ekim liman işçileri çağrısı
                    </a>
                </div>
                <p style='font-size: 1.05rem; line-height: 1.8; color: var(--text-primary); font-weight: 600; margin-top: 1rem;'>
                    Türkiye'de de çeşitli illerde eylemlere destek olmalıyız.
                </p>
            `
        },
        'gazze-sel-2026': {
            author: "Saha Raporu • 3 Aralık 2026",
            title: "Gazze'de sel: Yüzbinlerce Filistinlinin kaldığı çadır kentler sular altında kaldı",
            image: "assets/gazze-sel.jpg",
            imageAlt: "Gazze'de sel: Yüzbinlerce Filistinlinin kaldığı çadır kentler sular altında kaldı",
            content: `
                <p>İsrail'in Gazze Şeridi'ndeki saldırıları nedeniyle yerinden edilen yüz binlerce Filistinlinin yaşadığı çadırları su bastı.</p>
                <p>Hafta boyunca şiddetli yağışların sürmesinin beklendiği Gazze'nin bazı bölgelerinde su göğüs seviyesine kadar yükseldi.</p>
                <p>Bölgenin güneyindeki en büyük sağlık merkezi olan Nasır Hastanesi'nin büyük bölümü de sular altında kaldı.</p>
                <p>Hamas, yerinden edilen Gazzelilerin barındığı 20 binden fazla çadırın su altında kaldığını açıkladı.</p>
                <p>Örgüt, İsrail'i yerinden edilen sivillerin barınmasını sağlamak için gereken yardım malzemelerini ve bu konuda atılan adımları engellemekle suçladı.</p>
                <p>Gazze'nin sınır kapılarını İsrail kontrol ediyor.</p>
                <p>AFP haber ajansına konuşan bir İsrailli yetkili ise konuya dair "Çadırlar kış için en ideal [çözüm] değil" dedi. Reuters haber ajansına konuşan İbraim El-Kassas, "Yatacak yerimiz yok, çocuklarımız ve bebeklerimiz için yatacak yer bulamıyoruz" dedi.</p>
                <p>38 yaşındaki ampüte Filistinli, "Böyle hayat mı olur, nereye gideceğiz?" diye duruma isyan etti.</p>
                <p>Reuters'a yaşananları anlatan El-Kassas, fırtınadan önce çadırını güçlendirmek için üstüne bir kat daha muşamba serdiğini ancak hafta boyu süren yağış yüzünden çadırının yine de su aldığını söyledi.</p>
                <p>Filistinli, savaş sebebiyle Gazze'nin altyapısının yerle bir olmasından ve sürekli göçe zorlanmaktan şikayet etti:</p>
                <p>"Şimdiye kadar 15 kere yerimden edildim. [Gazze'nin] kuzeyinden güneyine, güneyden merkeze, merkezden kuzeye.</p>
                <p>"Çadırlarımız bile defalarca söküp takmaktan hasar gördü. Şimdi de kış geldi, biz yaklaşık üç yıldır bu çadırlarla taşınıyoruz." AFP haber ajansına konuşan Muhammed Jneid ise çadır kentlerdeki durumu şöyle anlattı:</p>
                <p>"İnsanlar ızdırap çekiyor, çocuklar sırılsıklam, sakladığımız erzakı bozuldu. Tüm kıyafetler ve yataklar su içinde."</p>
                <p>Birleşmiş Milletler (BM) verisine göre Gazze'de yaşadığı tahmin edilen 2.1 milyon Filistinliden yaklaşık 1.4 milyonu çadır ya da derme çatma barakalarda yaşıyor.</p>
                <p>Kasım'daki yağışlarda Han Yunus'ta dokuz aylık bir bebek hipotermiden yaşamını yitirdi. BM, hipotermiden kaynaklı kayıpların artabileceği konusunda uyardı.</p>
                <p>Üçü çocuk beş Filistinli de sağanak sebebiyle hayatını kaybetti.</p>
                <div class="article-related-box">
                    <span class="article-related-label"><i class="fa-solid fa-box-archive"></i> Önceki Saha Raporu</span>
                    <a href="#saha-raporu-zeytin-hasadi" class="article-related-link" data-open-article="2">
                        <span>Batı Şeria'da Zeytin Hasadı ve Yerel Çiftçilerin Direnişi</span>
                        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </a>
                    <span class="article-related-meta"><i class="fa-regular fa-calendar"></i> 25 Temmuz 2026 • Saha Raporu</span>
                </div>
            `
        },
        '2': {
            author: "Saha Raporu • 25 Temmuz 2026",
            title: "Batı Şeria'da Zeytin Hasadı ve Yerel Çiftçilerin Direnişi",
            image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80",
            imageAlt: "Batı Şeria Raporu",
            content: `
                <p class="lead-text">Topraklarına sahip çıkan Filistinli köylüler, uluslararası dayanışma gönüllüleriyle birlikte zeytin ağaçlarını korumaya devam ediyor.</p>
                <p>Bu saha raporu Filistin'e Özgürlük Platformu arşivinde korunmaktadır.</p>
                <div class="article-related-box">
                    <span class="article-related-label"><i class="fa-solid fa-newspaper"></i> Güncel Saha Raporu</span>
                    <a href="#saha-raporu-gazze-sel" class="article-related-link" data-open-article="gazze-sel-2026">
                        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                        <span>Gazze'de sel: Yüzbinlerce Filistinlinin kaldığı çadır kentler sular altında kaldı</span>
                    </a>
                    <span class="article-related-meta"><i class="fa-regular fa-calendar"></i> 3 Aralık 2026 • Saha Raporu</span>
                </div>
            `
        },
        'hollanda-filistin-eylemi': {
            author: "Avrupa & Dünya • Küresel İntifada",
            tagClass: "red-tag",
            tagIcon: "fa-earth-americas",
            title: "Hollanda'da 200 bin kişi Filistin İçin Sokaktaydı!",
            image: "assets/hollanda-filistin-eylemi.webp",
            imageAlt: "Hollanda'da 200 bin kişi Filistin İçin Sokaktaydı!",
            imageClass: "article-modal-media--portrait",
            content: `
                <p>Amsterdam'da en az 200 bin kişi, hükûmetin İsrail politikasını protesto etti. Göstericiler, Filistin'deki saldırıların durdurulmasını ve İsrail'e yönelik yaptırımların artırılmasını istedi.</p>
                <p>Hollanda'nın başkenti Amsterdam'da yüz binlerce kişi, hükûmetin İsrail politikasını protesto etmek için sokaklara çıktı. 'Kırmızı Çizgi' (Rode Lijn) adı verilen gösteriye organizatörlere göre en az 200 bin kişi katıldı. Göstericiler, Hollanda hükûmetinden İsrail'e yönelik siyasi, ekonomik ve diplomatik baskıyı artırmasını istedi.</p>
                <p><a href="https://nos.nl/artikel/2638553-zeker-200-000-mensen-bij-rode-lijn-demonstratie-in-amsterdam-zegt-organisatie" target="_blank" rel="noopener noreferrer" class="article-inline-link">NOS</a>'un haberine göre protestocuların büyük bölümü kırmızı kıyafetler giydi. Gösteride Filistin bayraklarının yanı sıra 'Siyonizm ırkçılıktır', 'Apartheid rejimine Hollanda desteğine hayır' ve 'Özgür Filistin' yazılı pankartlar taşındı.</p>
                <p>Göstericiler, Museumplein Meydanı'nda toplanarak Vondelpark çevresinde yürüdü. Yürüyüş yine aynı meydanda sona erdi.</p>
                <h3 class="article-modal-subheading">13 kuruluş ortak çağrı yaptı</h3>
                <p>Gösteri, aralarında Uluslararası Af Örgütü (Amnesty International), Oxfam Novib ve Save the Children'ın da bulunduğu 13 kuruluş tarafından düzenlendi.</p>
                <p>Organizatörler, Başbakan Rob Jetten liderliğindeki hükûmetten Filistin topraklarındaki yasa dışı işgalin sona erdirilmesi için İsrail'e mümkün olan en güçlü baskıyı uygulamasını talep etti.</p>
                <p>Gösteride eski bakan Lilianne Ploumen, Gazze'den gazeteci Amal Helles ve Filistinli aktivist Omar Barghouti konuşma yaptı. Eski siyasetçiler Job Cohen ve Jozias van Aartsen de yürüyüşe katıldı.</p>
                <p>Bu, Hollanda'da düzenlenen dördüncü 'Kırmızı Çizgi' gösterisi oldu. Geçen yıl ekim ayında gerçekleştirilen bir önceki protestoya organizatörlerin tahminine göre 250 bin kişi katılmıştı.</p>
                <h3 class="article-modal-subheading">Başbakan Jetten gösteriye katılmadı</h3>
                <p>Hollanda Başbakanı Rob Jetten, geçen yıl D66 lideriyken düzenlenen protestoya katılmıştı. Ancak bu kez başbakanlık görevi nedeniyle gösteriye katılmadı.</p>
                <p>Jetten, artık farklı bir konumda bulunduğunu belirterek katılmama kararını savundu.</p>
                <p>D66 lideriyken Gazze'de yaşananları 'soykırım' olarak nitelendiren Jetten'in başbakan olduktan sonra bu ifadeyi kullanmaması da eleştirilerin hedefinde.</p>
                <p>Başbakan, bu konudaki sorulara verdiği yanıtta hükûmetin öncelikli görevinin daha fazla şiddeti ve gerilimi önlemek olduğunu söyledi.</p>
                <div class="article-related-box article-related-box--red">
                    <span class="article-related-label article-related-label--red"><i class="fa-solid fa-box-archive"></i> Önceki Haberler</span>
                    <button type="button" class="article-archive-btn" data-open-article="dunya-limanlarinda-eylemler-30-ekim">
                        <span>30 Ekim'de Dünya Limanlarında Eylemler</span>
                        <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                    </button>
                </div>
            `
        },
        'dunya-limanlarinda-eylemler-30-ekim': {
            author: "Avrupa & Dünya • Önceki Haberler",
            tagClass: "red-tag",
            tagIcon: "fa-box-archive",
            title: "30 Ekim'de Dünya Limanlarında Eylemler",
            image: "assets/kuresel_intifada_crowd.jpg",
            imageAlt: "Küresel Mitingler",
            content: `
                <p>Yarın Rıhtım İşçilerinin Uluslararası Filistin Dayanışma Eylemi var. Büyük olacak diyorlar. 40'tan fazla limandaki işçiler Gazze için grevde. “Soykırıma liman yok!” talebiyle düzenlenen Uluslararası Eylem Günü’nde liman işçilerinin yanındayız!</p>
                <div class="article-archive-links-box">
                    <div class="article-archive-links-header">
                        <span class="article-related-label article-related-label--red"><i class="fa-solid fa-earth-americas"></i> İlgili Bağlantılar</span>
                        <button type="button" class="article-world-voices-btn" data-open-world-voices>
                            <i class="fa-solid fa-earth-americas"></i> Tüm Dünya Ayakta <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </button>
                    </div>
                    <div class="article-archive-links-list" data-world-voices-inline-links></div>
                </div>
                <div class="article-related-box article-related-box--red">
                    <span class="article-related-label article-related-label--red"><i class="fa-solid fa-newspaper"></i> Güncel Haber</span>
                    <a href="#avrupa-dunya-hollanda-filistin-eylemi" class="article-related-link" data-open-article="hollanda-filistin-eylemi">
                        <i class="fa-solid fa-arrow-left" aria-hidden="true"></i>
                        <span>Hollanda'da 200 bin kişi Filistin İçin Sokaktaydı!</span>
                    </a>
                </div>
            `
        }
    };

    function resetArticleModalScroll() {
        if (articleModal) articleModal.scrollTop = 0;
        const modalContentEl = articleModal?.querySelector('.modal-content');
        if (modalContentEl) modalContentEl.scrollTop = 0;
    }

    function openArticleModal(articleId) {
        const data = authorArticles[articleId] || {
            author: "Filistin'e Özgürlük Platformu",
            title: "Analiz Makalesi",
            content: "<p class='lead-text'>Bu makale Filistin'e Özgürlük Platformu kütüphanesinde yer almaktadır.</p>"
        };

        if (articleModalBody) {
            const tagClass = data.tagClass || 'green-tag';
            const tagIcon = data.tagIcon || 'fa-pen-nib';
            const mediaClass = data.imageClass ? ` ${data.imageClass}` : '';
            const mediaHtml = data.image
                ? `<div class="article-modal-media${mediaClass}"><img src="${data.image}" alt="${data.imageAlt || data.title}"></div>`
                : '';
            articleModalBody.innerHTML = `
                <span class="section-tag ${tagClass}"><i class="fa-solid ${tagIcon}"></i> ${data.author}</span>
                <h2 class="section-title article-modal-title">${data.title}</h2>
                ${mediaHtml}
                <div class="article-modal-prose">${data.content}</div>
            `;

            const inlineLinksContainer = articleModalBody.querySelector('[data-world-voices-inline-links]');
            if (inlineLinksContainer && typeof getOrderedWorldVoicesLinks === 'function') {
                inlineLinksContainer.innerHTML = getOrderedWorldVoicesLinks().map(item => `
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="article-source-link">
                        <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        <span>${item.title}</span>
                    </a>
                `).join('');
            }
        }

        if (articleModal) {
            const wasOpen = articleModal.open;
            if (!wasOpen) {
                articleModal.showModal();
            } else {
                closeArticleModalBtn?.focus({ preventScroll: true });
            }
            resetArticleModalScroll();
            requestAnimationFrame(resetArticleModalScroll);
        }
    }

    document.querySelectorAll('.btn-read-more').forEach(btn => {
        if (btn.classList.contains('open-world-voices-trigger') || btn.classList.contains('external-read-more-link') || btn.tagName === 'A') return;
        btn.addEventListener('click', () => {
            const articleId = btn.getAttribute('data-writer') || btn.getAttribute('data-article');
            openArticleModal(articleId);
        });
    });

    articleModalBody?.addEventListener('click', (e) => {
        const worldVoicesTrigger = e.target.closest('[data-open-world-voices]');
        if (worldVoicesTrigger) {
            e.preventDefault();
            openWorldVoicesModal();
            return;
        }
        const trigger = e.target.closest('[data-open-article]');
        if (!trigger) return;
        e.preventDefault();
        openArticleModal(trigger.getAttribute('data-open-article'));
    });

    closeArticleModalBtn?.addEventListener('click', () => articleModal?.close());
    articleModal?.addEventListener('click', (e) => {
        if (e.target === articleModal) articleModal.close();
    });

    /* --------------------------------------------------------------------------
       9. Custom Audio Player
       -------------------------------------------------------------------------- */
    const audioElem = document.getElementById('main-audio-element');
    const playPauseBtn = document.getElementById('audio-play-pause');

    if (playPauseBtn && audioElem) {
        playPauseBtn.addEventListener('click', () => {
            if (audioElem.paused) {
                audioElem.play().catch(() => showToast('Ses oynatma simülasyonu başlatıldı.'));
                playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                showToast('Podcast oynatılıyor...');
            } else {
                audioElem.pause();
                playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            }
        });
    }

    /* --------------------------------------------------------------------------
       12. UN Report Download Modal Controls
       -------------------------------------------------------------------------- */
    const unReportModal = document.getElementById('un-report-modal');
    const closeUnReportModalBtn = document.getElementById('close-un-report-modal');

    closeUnReportModalBtn?.addEventListener('click', () => unReportModal?.close());
    unReportModal?.addEventListener('click', (e) => {
        if (e.target === unReportModal) unReportModal.close();
    });

    /* --------------------------------------------------------------------------
       13. Vicdan Mahkemesi Files Link List Modal Controls
       -------------------------------------------------------------------------- */
    const vicdanFilesModal = document.getElementById('vicdan-files-modal');
    const openVicdanFilesBtn = document.getElementById('open-vicdan-files-btn');
    const closeVicdanFilesModalBtn = document.getElementById('close-vicdan-files-modal');

    openVicdanFilesBtn?.addEventListener('click', () => {
        if (vicdanFilesModal && !vicdanFilesModal.open) vicdanFilesModal.showModal();
    });

    closeVicdanFilesModalBtn?.addEventListener('click', () => vicdanFilesModal?.close());
    vicdanFilesModal?.addEventListener('click', (e) => {
        if (e.target === vicdanFilesModal) vicdanFilesModal.close();
    });

    /* --------------------------------------------------------------------------
       14. FÖP Actions & Events Document Modal Controls
       -------------------------------------------------------------------------- */
    const fopActionsModal = document.getElementById('fop-actions-modal');
    const openFopActionsBtn = document.getElementById('open-fop-actions-btn');
    const closeFopActionsModalBtn = document.getElementById('close-fop-actions-modal');

    openFopActionsBtn?.addEventListener('click', () => {
        if (fopActionsModal && !fopActionsModal.open) fopActionsModal.showModal();
    });

    closeFopActionsModalBtn?.addEventListener('click', () => fopActionsModal?.close());
    fopActionsModal?.addEventListener('click', (e) => {
        if (e.target === fopActionsModal) fopActionsModal.close();
    });

    /* --------------------------------------------------------------------------
       15. Yemen Tezkeresi Basın Açıklaması Modal Controls
       -------------------------------------------------------------------------- */
    const yemenStatementModal = document.getElementById('yemen-statement-modal');
    const openYemenStatementBtn = document.getElementById('open-yemen-statement-btn');
    const closeYemenStatementModalBtn = document.getElementById('close-yemen-statement-modal');

    openYemenStatementBtn?.addEventListener('click', () => {
        if (yemenStatementModal && !yemenStatementModal.open) yemenStatementModal.showModal();
    });

    closeYemenStatementModalBtn?.addEventListener('click', () => yemenStatementModal?.close());
    yemenStatementModal?.addEventListener('click', (e) => {
        if (e.target === yemenStatementModal) yemenStatementModal.close();
    });

    /* --------------------------------------------------------------------------
       16. Books & Articles Modal Controls
       -------------------------------------------------------------------------- */
    const booksArticlesModal = document.getElementById('books-articles-modal');
    const openBooksArticlesBtn = document.getElementById('open-books-articles-btn');
    const closeBooksArticlesModalBtn = document.getElementById('close-books-articles-modal');

    openBooksArticlesBtn?.addEventListener('click', () => {
        if (booksArticlesModal && !booksArticlesModal.open) booksArticlesModal.showModal();
    });

    closeBooksArticlesModalBtn?.addEventListener('click', () => booksArticlesModal?.close());
    booksArticlesModal?.addEventListener('click', (e) => {
        if (e.target === booksArticlesModal) booksArticlesModal.close();
    });

    /* --------------------------------------------------------------------------
       17. World Voices (Dünyadan Sesler) Shared Link Archive & Modal Controls
       -------------------------------------------------------------------------- */
    // ORTAK BAĞLANTI LİSTESİ (ARŞİV):
    // Yeni bağlantı eklemek için yalnızca bu listeye { title: "Başlık", url: "https://..." } eklemeniz yeterlidir.
    // Yeni eklenen bağlantılar pencerede otomatik olarak en üstte görünür, eski bağlantılar silinmeden aşağıya kayar.
    const worldVoicesLinks = [
        {
            title: "Filistin’e Özgürlük — Instagram",
            url: "https://www.instagram.com/filistin.ozgurluk/"
        },
        {
            title: "Eye on Palestine — Instagram",
            url: "https://www.instagram.com/eye.on.palestine/"
        },
        {
            title: "Socialist Worker — Filistin",
            url: "https://socialistworker.co.uk/palestine-2023/"
        },
        {
            title: "Küresel Sumud Filosu — Vikipedi",
            url: "https://tr.wikipedia.org/wiki/K%C3%BCresel_Sumud_Filosu"
        }
    ];

    const worldVoicesModal = document.getElementById('world-voices-modal');
    const worldVoicesListEl = document.getElementById('world-voices-list');
    const openWorldVoicesBtn = document.getElementById('open-world-voices-btn');
    const closeWorldVoicesModalBtn = document.getElementById('close-world-voices-modal');

    function getWorldVoiceIconHtml(url) {
        const lower = (url || '').toLowerCase();
        if (lower.includes('instagram.com')) {
            return '<i class="fa-brands fa-instagram" style="font-size: 1.7rem; color: #E1306C; flex-shrink: 0;"></i>';
        }
        if (lower.includes('wikipedia.org')) {
            return '<i class="fa-brands fa-wikipedia-w" style="font-size: 1.7rem; color: #10B981; flex-shrink: 0;"></i>';
        }
        if (lower.includes('socialistworker')) {
            return '<i class="fa-regular fa-newspaper" style="font-size: 1.7rem; color: var(--palestine-red); flex-shrink: 0;"></i>';
        }
        return '<i class="fa-solid fa-link" style="font-size: 1.6rem; color: var(--palestine-red); flex-shrink: 0;"></i>';
    }

    function getOrderedWorldVoicesLinks() {
        const baseArchiveLastUrl = "https://tr.wikipedia.org/wiki/K%C3%BCresel_Sumud_Filosu";
        const baseEndIndex = worldVoicesLinks.findIndex(item => item && item.url === baseArchiveLastUrl);
        if (baseEndIndex !== -1 && baseEndIndex < worldVoicesLinks.length - 1) {
            const initialAndPrepended = worldVoicesLinks.slice(0, baseEndIndex + 1);
            const appendedNewLinks = worldVoicesLinks.slice(baseEndIndex + 1).reverse();
            return [...appendedNewLinks, ...initialAndPrepended];
        }
        return [...worldVoicesLinks];
    }

    function renderWorldVoicesList() {
        if (!worldVoicesListEl) return;
        const orderedLinks = getOrderedWorldVoicesLinks();
        worldVoicesListEl.innerHTML = orderedLinks.map(item => `
            <div class="glass-card vicdan-modal-item">
                <div class="vicdan-modal-item-info">
                    ${getWorldVoiceIconHtml(item.url)}
                    <div style="min-width: 0; flex: 1;">
                        <h4 class="vicdan-modal-item-title">
                            <a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.title}</a>
                        </h4>
                        <p class="vicdan-modal-item-desc">${item.url}</p>
                    </div>
                </div>
                <div class="vicdan-modal-item-actions">
                    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-primary"><i class="fa-solid fa-up-right-from-square"></i> Bağlantıyı Aç</a>
                </div>
            </div>
        `).join('');
    }

    function openWorldVoicesModal() {
        renderWorldVoicesList();
        if (worldVoicesModal && !worldVoicesModal.open) {
            worldVoicesModal.showModal();
        }
    }

    window.worldVoicesLinks = worldVoicesLinks;
    window.renderWorldVoicesList = renderWorldVoicesList;
    window.openWorldVoicesModal = openWorldVoicesModal;

    renderWorldVoicesList();

    openWorldVoicesBtn?.addEventListener('click', openWorldVoicesModal);

    document.querySelectorAll('.open-world-voices-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openWorldVoicesModal();
        });
    });

    closeWorldVoicesModalBtn?.addEventListener('click', () => worldVoicesModal?.close());
    worldVoicesModal?.addEventListener('click', (e) => {
        if (e.target === worldVoicesModal) worldVoicesModal.close();
    });

    /* --------------------------------------------------------------------------
       18. Sokağın ve Sahanın Sesi & Öne Çıkan Kitlesel Eylem Modals
       -------------------------------------------------------------------------- */
    const sokaginSesiModal = document.getElementById('sokagin-sesi-modal');
    const openSokaginSesiBtn = document.getElementById('open-sokagin-sesi-btn');
    const closeSokaginSesiModalBtn = document.getElementById('close-sokagin-sesi-modal');

    openSokaginSesiBtn?.addEventListener('click', () => {
        if (sokaginSesiModal && !sokaginSesiModal.open) sokaginSesiModal.showModal();
    });
    closeSokaginSesiModalBtn?.addEventListener('click', () => sokaginSesiModal?.close());
    sokaginSesiModal?.addEventListener('click', (e) => {
        if (e.target === sokaginSesiModal) sokaginSesiModal.close();
    });

    const featuredActionModal = document.getElementById('featured-action-modal');
    const openFeaturedActionBtn = document.getElementById('open-featured-action-btn');
    const closeFeaturedActionModalBtn = document.getElementById('close-featured-action-modal');

    openFeaturedActionBtn?.addEventListener('click', () => {
        if (featuredActionModal && !featuredActionModal.open) featuredActionModal.showModal();
    });
    closeFeaturedActionModalBtn?.addEventListener('click', () => featuredActionModal?.close());
    featuredActionModal?.addEventListener('click', (e) => {
        if (e.target === featuredActionModal) featuredActionModal.close();
    });

    /* --------------------------------------------------------------------------
       19. Eyleme Katıl & Etkinlik ve Stantlara Katıl Modal Controls
       -------------------------------------------------------------------------- */
    const eylemeKatilModal = document.getElementById('eyleme-katil-modal');
    const eylemeKatilModalBody = eylemeKatilModal?.querySelector('.eyleme-katil-modal-body');
    const closeEylemeKatilModalBtn = document.getElementById('close-eyleme-katil-modal');

    function resetEylemeKatilModalScroll() {
        if (eylemeKatilModal) eylemeKatilModal.scrollTop = 0;
        if (eylemeKatilModalBody) eylemeKatilModalBody.scrollTop = 0;
    }

    function openEylemeKatilModal() {
        closeDrawer();
        if (eylemeKatilModal) {
            if (!eylemeKatilModal.open) {
                eylemeKatilModal.showModal();
            }
            resetEylemeKatilModalScroll();
            requestAnimationFrame(resetEylemeKatilModalScroll);
        }
    }

    document.querySelectorAll('.open-eyleme-katil-trigger, .rsvp-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openEylemeKatilModal();
        });
    });

    closeEylemeKatilModalBtn?.addEventListener('click', () => eylemeKatilModal?.close());
    eylemeKatilModal?.addEventListener('click', (e) => {
        if (e.target === eylemeKatilModal) eylemeKatilModal.close();
    });

    /* --------------------------------------------------------------------------
       20. Duyurular-Tanıtımlar Archive Modal Controls
       -------------------------------------------------------------------------- */
    // DUYURULAR-TANITIMLAR ARŞİV LİSTESİ:
    // Yeni bir yazı eklendiğinde eski kayıtları silmeden listenin en başına ekleyin.
    const announcementsArchiveItems = [
        {
            title: "Bir Apartheid Devleti: İsrail — Nimet Yallıaltın",
            url: "https://www.enternasyonalsosyalizm.org/bir-apartheid-devleti-israil.html",
            image: "assets/bir_apartheid_devleti_israil.jpg",
            imageAlt: "İşgal Altında İklim Adaleti Olmaz pankartı — Bir Apartheid Devleti: İsrail",
            lead: "Nimet Yallıaltın yazdı:",
            excerpt: "Bu kurumsallaşmış ırk ayrımcılığı sistemi- apartheid, her ne kadar Güney Afrika Cumhuriyeti’ne özgü bir olgu olarak ortaya çıkmış olsa da, bugün Uluslararası Ceza Hukukuna göre her toplum için kapsayıcı, evrensel bir suç niteliğinde. Tıpkı, uluslararası sözleşmelerle tanımlanması yaklaşık aynı dönemlere tekabül eden ‘soykırım’ kavramında olduğu gibi ‘apartheid’ kavramı da; ilk örneği bağlamından ayrı ele alınması gereken bir kavram. Günümüzde bu suçları, karakteristik kaynaklarıyla ilişkilendirmenin doğru bir yaklaşım olmadığına vurgu yapan Taner Akçam şöyle demektedir."
        },
        {
            title: "NAZA filminin ardından — Gülayşe Koçak",
            url: "https://medyascope.tv/2026/10/27/naza-filminin-ardindan-gulayse-kocak-yazdi/",
            image: "assets/naza.png",
            imageAlt: "NAZA Belgeseli",
            lead: "Gülayşe Koçak yazdı:",
            excerpt: "NAZA belgeselini izlemeye çok çekinerek gitmiştim. Endişem meğer yersizmiş. Belgeselde Gazzeli çocukların dayanılmaz görüntüleriyle karşılaşmaktan korkuyordum. Filistin’e Özgürlük Platformu’nun (FÖP) bir üyesi olarak, Filistinlilerin acılarıyla ve acı görüntüleriyle öyle hemhâl olmuş durumdayım ki, filmi ne kadar merak etsem de içimde güçlü bir direnç hissediyordum."
        }
    ];

    const announcementsArchiveModal = document.getElementById('announcements-archive-modal');
    const announcementsArchiveListEl = document.getElementById('announcements-archive-list');
    const openAnnouncementsArchiveBtn = document.getElementById('open-announcements-archive-btn');
    const closeAnnouncementsArchiveModalBtn = document.getElementById('close-announcements-archive-modal');

    function escapeAnnouncementHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderAnnouncementsArchiveList() {
        if (!announcementsArchiveListEl) return;
        announcementsArchiveListEl.innerHTML = announcementsArchiveItems.map(item => `
            <article class="glass-card announcement-archive-item">
                ${item.image ? `
                    <div class="announcement-archive-media">
                        <a href="${escapeAnnouncementHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                            <img src="${escapeAnnouncementHtml(item.image)}" alt="${escapeAnnouncementHtml(item.imageAlt || item.title)}" class="announcement-archive-img">
                        </a>
                    </div>
                ` : ''}
                <div class="announcement-archive-body">
                    <h4 class="announcement-archive-title">
                        <a href="${escapeAnnouncementHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeAnnouncementHtml(item.title)}</a>
                    </h4>
                    ${(item.lead || item.excerpt) ? `
                        <p class="announcement-archive-excerpt">
                            ${item.lead ? `<strong>${escapeAnnouncementHtml(item.lead)}</strong> ` : ''}${escapeAnnouncementHtml(item.excerpt || '')}
                        </p>
                    ` : ''}
                    <a href="${escapeAnnouncementHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-primary announcement-archive-link">
                        Yazının tamamını oku →
                    </a>
                </div>
            </article>
        `).join('');
    }

    function openAnnouncementsArchiveModal() {
        renderAnnouncementsArchiveList();
        if (announcementsArchiveModal && !announcementsArchiveModal.open) {
            announcementsArchiveModal.showModal();
        }
    }

    window.announcementsArchiveItems = announcementsArchiveItems;
    window.renderAnnouncementsArchiveList = renderAnnouncementsArchiveList;
    window.openAnnouncementsArchiveModal = openAnnouncementsArchiveModal;

    renderAnnouncementsArchiveList();

    openAnnouncementsArchiveBtn?.addEventListener('click', openAnnouncementsArchiveModal);

    closeAnnouncementsArchiveModalBtn?.addEventListener('click', () => announcementsArchiveModal?.close());
    announcementsArchiveModal?.addEventListener('click', (e) => {
        if (e.target === announcementsArchiveModal) announcementsArchiveModal.close();
    });

    /* --------------------------------------------------------------------------
       21. Nimet Yallıaltan — Mavi Mikrofon Röportajları Modal Controls
       -------------------------------------------------------------------------- */
    const nimetInterviewsModal = document.getElementById('nimet-interviews-modal');
    const openNimetInterviewsBtn = document.getElementById('open-nimet-interviews-btn');
    const closeNimetInterviewsModalBtn = document.getElementById('close-nimet-interviews-modal');

    if (!('commandForElement' in HTMLButtonElement.prototype)) {
        openNimetInterviewsBtn?.addEventListener('click', () => {
            if (nimetInterviewsModal && !nimetInterviewsModal.open) {
                nimetInterviewsModal.showModal();
            }
        });
        closeNimetInterviewsModalBtn?.addEventListener('click', () => {
            nimetInterviewsModal?.close();
        });
    }

    if (nimetInterviewsModal && !('closedBy' in HTMLDialogElement.prototype)) {
        const isOutsideDialog = (event, dialog) => {
            const rect = dialog.getBoundingClientRect();
            return (
                event.clientX < rect.left ||
                event.clientX > rect.right ||
                event.clientY < rect.top ||
                event.clientY > rect.bottom
            );
        };
        let pressedOutside = false;
        nimetInterviewsModal.addEventListener('pointerdown', (event) => {
            pressedOutside = isOutsideDialog(event, nimetInterviewsModal);
        });
        nimetInterviewsModal.addEventListener('pointerup', (event) => {
            if (pressedOutside && isOutsideDialog(event, nimetInterviewsModal)) {
                nimetInterviewsModal.close();
            }
            pressedOutside = false;
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (worldVoicesModal?.open) {
                worldVoicesModal.close();
                return;
            }
            if (articleModal?.open) articleModal.close();
            if (vicdanFilesModal?.open) vicdanFilesModal.close();
            if (fopActionsModal?.open) fopActionsModal.close();
            if (yemenStatementModal?.open) yemenStatementModal.close();
            if (booksArticlesModal?.open) booksArticlesModal.close();
            if (sokaginSesiModal?.open) sokaginSesiModal.close();
            if (featuredActionModal?.open) featuredActionModal.close();
            if (eylemeKatilModal?.open) eylemeKatilModal.close();
            if (announcementsArchiveModal?.open) announcementsArchiveModal.close();
        }
    });

    // Helper Toast
    function showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check green-text"></i> <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(50px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }
});
