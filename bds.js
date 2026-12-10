/* ==========================================================================
   Küresel BDS — Ortak Görünüm ve Etkileşim Modülü (index.html & bds.html)
   Tek veri kaynağı: window.BDS_DATA (bds-data.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.BDS_DATA;
    if (!data) return;

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function normalizeTr(text) {
        return String(text ?? '')
            .toLocaleLowerCase('tr-TR')
            .normalize('NFC')
            .trim();
    }

    function getCategoryMeta(catId) {
        return data.categories.find((c) => c.id === catId) || {
            id: catId,
            label: catId,
            shortLabel: catId,
            badgeClass: 'dark'
        };
    }

    /* ----------------------------------------------------------------------
       1. ANA SAYFA (#kuresel-bds) — Ortak veriden beslenen tanıtım alanı
       ---------------------------------------------------------------------- */
    const homeRoot = document.getElementById('kuresel-bds-dynamic');
    if (homeRoot) {
        const featuredNews = data.news.find((item) => item.featured) || data.news[0];
        const visual = data.homeIntro.campaignVisual;
        const activeTargetCount = data.targets.filter((t) => !t.archived).length;
        const totalNewsCount = data.news.length;

        homeRoot.innerHTML = `
            <div class="bds-home-grid">
                <article class="glass-panel bds-home-featured">
                    <figure class="bds-home-media">
                        <img
                            src="${escapeHtml(visual.src)}"
                            alt="${escapeHtml(visual.alt)}"
                            width="${Number(visual.width) || 1200}"
                            height="${Number(visual.height) || 800}"
                            loading="lazy"
                            class="bds-contain-img"
                        >
                        <figcaption class="bds-media-credit">
                            <span>${escapeHtml(visual.caption)}</span>
                            <a href="${escapeHtml(visual.sourceUrl)}" target="_blank" rel="noopener noreferrer">
                                ${escapeHtml(visual.credit)} <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                            </a>
                        </figcaption>
                    </figure>

                    <div class="bds-home-featured-body">
                        <div class="bds-meta-row">
                            <span class="bds-pill red"><i class="fa-solid fa-star" aria-hidden="true"></i> Öne Çıkan BDS Haberi</span>
                            <span class="bds-date-chip"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${escapeHtml(featuredNews.sourceDate)}</span>
                        </div>
                        <h3 class="bds-home-news-title">${escapeHtml(featuredNews.title)}</h3>
                        <p class="bds-home-news-excerpt">${escapeHtml(featuredNews.summary)}</p>
                        <p class="bds-source-meta">
                            <span><strong>Kaynak:</strong> ${escapeHtml(featuredNews.sourceName)}</span>
                            <span><strong>Son kontrol:</strong> ${escapeHtml(data.meta.lastChecked)}</span>
                        </p>
                        <div class="bds-home-actions">
                            <a href="${escapeHtml(featuredNews.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                                Haberin tamamını oku <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                            </a>
                            <a href="bds.html#bds-haberler" class="btn btn-outline-light">
                                Tüm BDS Haberleri (${totalNewsCount}) <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </article>

                <div class="bds-home-sidebar">
                    <div class="bds-home-links-grid">
                        ${data.homeIntro.quickLinks.map((link) => `
                            <a href="${escapeHtml(link.href)}" class="glass-card bds-quick-link-card accent-${escapeHtml(link.accent)}">
                                <div class="bds-quick-link-icon" aria-hidden="true">
                                    <i class="fa-solid ${escapeHtml(link.icon)}"></i>
                                </div>
                                <div class="bds-quick-link-content">
                                    <h3 class="bds-quick-link-title">${escapeHtml(link.title)}</h3>
                                    <p class="bds-quick-link-desc">${escapeHtml(link.desc)}</p>
                                </div>
                                <span class="bds-quick-link-arrow" aria-hidden="true">
                                    <i class="fa-solid fa-arrow-right"></i>
                                </span>
                            </a>
                        `).join('')}
                    </div>

                    <div class="glass-panel bds-home-note">
                        <div class="bds-home-note-top">
                            <span class="bds-pill green"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> FÖP Bilgilendirme Rehberi</span>
                            <span class="bds-date-chip">Son kontrol tarihi: ${escapeHtml(data.meta.lastChecked)}</span>
                        </div>
                        <p>${escapeHtml(data.meta.disclaimer)}</p>
                        <div class="bds-home-note-links">
                            <a href="bds.html" class="btn btn-secondary btn-sm">
                                <i class="fa-solid fa-book-open" aria-hidden="true"></i> Ayrıntılı BDS Sayfasını Aç (${activeTargetCount} Doğrulanmış Hedef)
                            </a>
                            <a href="${escapeHtml(data.meta.officialGuideUrl)}" target="_blank" rel="noopener noreferrer" class="bds-inline-source-link">
                                Resmî BDS Rehberi <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                            </a>
                            <a href="${escapeHtml(data.meta.bdsTurkiyeUrl)}" target="_blank" rel="noopener noreferrer" class="bds-inline-source-link">
                                BDS Türkiye <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /* ----------------------------------------------------------------------
       2. AYRINTILI BDS SAYFASI (bds.html) — Ortak veriden beslenen bölümler
       ---------------------------------------------------------------------- */
    const isBdsPage = Boolean(document.getElementById('bds-detail-page'));
    if (!isBdsPage) return;

    // 2a. Kontrol tarihi alanlarını doldur
    document.querySelectorAll('[data-bds-last-checked]').forEach((el) => {
        el.textContent = data.meta.lastChecked;
    });
    document.querySelectorAll('[data-bds-guide-date]').forEach((el) => {
        el.textContent = data.meta.officialGuideDate;
    });

    // 2b. Boykot Listesi ve Kampanya Hedefleri (Arama + Kategori Filtresi)
    const activeTargets = data.targets.filter((item) => !item.archived);
    const targetsGrid = document.getElementById('bds-targets-grid');
    const filterBar = document.getElementById('bds-category-filters');
    const searchInput = document.getElementById('bds-target-search');
    const clearSearchBtn = document.getElementById('bds-clear-search');
    const resultsStatus = document.getElementById('bds-targets-status');

    let selectedCategory = 'all';
    let searchQuery = '';

    function buildCategoryFilters() {
        if (!filterBar) return;
        filterBar.innerHTML = data.categories.map((cat) => {
            const count = cat.id === 'all'
                ? activeTargets.length
                : activeTargets.filter((t) => t.category === cat.id).length;
            const isActive = cat.id === selectedCategory;
            return `
                <button
                    type="button"
                    class="filter-btn bds-cat-btn${isActive ? ' active' : ''}"
                    data-category="${escapeHtml(cat.id)}"
                    aria-pressed="${isActive ? 'true' : 'false'}"
                >
                    <span>${escapeHtml(cat.label)}</span>
                    <span class="bds-filter-count">${count}</span>
                </button>
            `;
        }).join('');

        filterBar.querySelectorAll('.bds-cat-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                selectedCategory = btn.getAttribute('data-category') || 'all';
                filterBar.querySelectorAll('.bds-cat-btn').forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-pressed', active ? 'true' : 'false');
                });
                renderTargets();
            });
        });
    }

    function renderTargets() {
        if (!targetsGrid) return;
        const q = normalizeTr(searchQuery);

        const filtered = activeTargets.filter((item) => {
            const catMatch = selectedCategory === 'all' || item.category === selectedCategory;
            if (!catMatch) return false;
            if (!q) return true;
            const catMeta = getCategoryMeta(item.category);
            const haystack = normalizeTr(`${item.name} ${catMeta.label} ${item.reason} ${item.demand}`);
            return haystack.includes(q);
        });

        if (clearSearchBtn) {
            clearSearchBtn.hidden = searchQuery.length === 0;
        }

        if (resultsStatus) {
            const catMeta = getCategoryMeta(selectedCategory);
            if (q) {
                resultsStatus.textContent = `“${searchQuery}” araması ve “${catMeta.label}” filtresi için ${filtered.length} kayıt gösteriliyor (toplam ${activeTargets.length} doğrulanmış hedef).`;
            } else {
                resultsStatus.textContent = `“${catMeta.label}” altında ${filtered.length} doğrulanmış hedef listeleniyor.`;
            }
        }

        if (filtered.length === 0) {
            targetsGrid.innerHTML = `
                <div class="glass-panel bds-empty-state">
                    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                    <h3>Aramanızla eşleşen doğrulanmış kayıt bulunamadı</h3>
                    <p>Bu listede yalnızca <strong>bdsmovement.net</strong> ve <strong>bdsturkiye.org</strong> kaynaklarında doğrulanan aktif hedefler yer alır. Aramayı temizleyebilir veya doğrudan resmî BDS rehberini inceleyebilirsiniz.</p>
                    <div class="bds-empty-actions">
                        <button type="button" class="btn btn-secondary btn-sm" id="bds-reset-filters-btn">Filtreleri Sıfırla</button>
                        <a href="${escapeHtml(data.meta.officialGuideUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm">
                            Resmî BDS Rehberini Aç <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </a>
                    </div>
                </div>
            `;
            document.getElementById('bds-reset-filters-btn')?.addEventListener('click', () => {
                selectedCategory = 'all';
                searchQuery = '';
                if (searchInput) searchInput.value = '';
                buildCategoryFilters();
                renderTargets();
            });
            return;
        }

        targetsGrid.innerHTML = filtered.map((item) => {
            const catMeta = getCategoryMeta(item.category);
            return `
                <article class="glass-card bds-target-card" data-category="${escapeHtml(item.category)}">
                    <div class="bds-target-card-top">
                        <span class="bds-pill ${escapeHtml(catMeta.badgeClass || 'dark')}">${escapeHtml(catMeta.label)}</span>
                        <h3 class="bds-target-name">${escapeHtml(item.name)}</h3>
                    </div>

                    <div class="bds-target-body">
                        <div class="bds-target-block">
                            <span class="bds-field-label"><i class="fa-solid fa-file-lines" aria-hidden="true"></i> Hedef Gösterme Gerekçesi</span>
                            <p>${escapeHtml(item.reason)}</p>
                        </div>
                        <div class="bds-target-demand">
                            <span class="bds-field-label green-text"><i class="fa-solid fa-bullhorn" aria-hidden="true"></i> Somut Talep</span>
                            <p>${escapeHtml(item.demand)}</p>
                        </div>
                    </div>

                    <footer class="bds-target-footer">
                        <div class="bds-target-dates">
                            <span><strong>Kaynak tarihi:</strong> ${escapeHtml(item.sourceDate)}</span>
                            <span><strong>Son kontrol:</strong> ${escapeHtml(item.lastChecked)}</span>
                        </div>
                        <a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-primary bds-source-btn">
                            <span>${escapeHtml(item.sourceName)}</span>
                            <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </a>
                    </footer>
                </article>
            `;
        }).join('');
    }

    buildCategoryFilters();
    renderTargets();

    let searchTimer = null;
    searchInput?.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        clearTimeout(searchTimer);
        searchTimer = setTimeout(renderTargets, 80);
    });

    clearSearchBtn?.addEventListener('click', () => {
        searchQuery = '';
        if (searchInput) {
            searchInput.value = '';
            searchInput.focus();
        }
        renderTargets();
    });

    // 2c. Kampanya Alanları (6 Alan)
    const areasGrid = document.getElementById('bds-campaign-areas-grid');
    if (areasGrid) {
        areasGrid.innerHTML = data.campaignAreas.map((area) => `
            <article class="glass-card bds-area-card accent-${escapeHtml(area.accent)}">
                <div class="bds-area-icon" aria-hidden="true">
                    <i class="fa-solid ${escapeHtml(area.icon)}"></i>
                </div>
                <h3 class="bds-area-title">${escapeHtml(area.title)}</h3>
                <p class="bds-area-summary">${escapeHtml(area.summary)}</p>
                <div class="bds-area-actions">
                    <a href="${escapeHtml(area.primaryCta.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                        ${escapeHtml(area.primaryCta.label)} <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                    </a>
                    ${area.secondaryCta ? `
                        <a href="${escapeHtml(area.secondaryCta.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-light">
                            ${escapeHtml(area.secondaryCta.label)} <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </a>
                    ` : ''}
                </div>
            </article>
        `).join('');
    }

    // 2d. Öne Çıkan BDS Haberi
    const featuredNewsBox = document.getElementById('bds-featured-news');
    const featuredItem = data.news.find((n) => n.featured) || data.news[0];
    if (featuredNewsBox && featuredItem) {
        featuredNewsBox.innerHTML = `
            <div class="bds-featured-layout">
                <div class="bds-featured-visuals">
                    <figure class="bds-featured-figure">
                        <img
                            src="${escapeHtml(featuredItem.image)}"
                            alt="${escapeHtml(featuredItem.imageAlt)}"
                            width="${Number(featuredItem.imageWidth) || 1200}"
                            height="${Number(featuredItem.imageHeight) || 800}"
                            class="bds-contain-img"
                        >
                        <figcaption class="bds-media-credit">
                            <span>${escapeHtml(featuredItem.imageCredit)}</span>
                        </figcaption>
                    </figure>
                    ${featuredItem.posterImage ? `
                        <figure class="bds-featured-poster">
                            <img
                                src="${escapeHtml(featuredItem.posterImage)}"
                                alt="${escapeHtml(featuredItem.posterAlt)}"
                                width="${Number(featuredItem.posterWidth) || 387}"
                                height="${Number(featuredItem.posterHeight) || 516}"
                                loading="lazy"
                                class="bds-contain-img"
                            >
                            <figcaption class="bds-media-credit">
                                <span>Resmî kampanya afişi (BDS Movement / BDS Türkiye)</span>
                            </figcaption>
                        </figure>
                    ` : ''}
                </div>

                <div class="bds-featured-content">
                    <div class="bds-meta-row">
                        <span class="bds-pill red"><i class="fa-solid fa-star" aria-hidden="true"></i> Öne Çıkan İçerik</span>
                        <span class="bds-pill gold">${escapeHtml(featuredItem.category)}</span>
                        <span class="bds-date-chip"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${escapeHtml(featuredItem.sourceDate)}</span>
                    </div>

                    <h3 class="bds-featured-title">${escapeHtml(featuredItem.title)}</h3>
                    <p class="bds-featured-summary">${escapeHtml(featuredItem.summary)}</p>

                    ${Array.isArray(featuredItem.highlights) && featuredItem.highlights.length ? `
                        <ul class="bds-highlights-list">
                            ${featuredItem.highlights.map((point) => `
                                <li><i class="fa-solid fa-check-double green-text" aria-hidden="true"></i> <span>${escapeHtml(point)}</span></li>
                            `).join('')}
                        </ul>
                    ` : ''}

                    <div class="bds-featured-footer">
                        <div class="bds-source-meta">
                            <span><strong>Kaynak:</strong> ${escapeHtml(featuredItem.sourceName)}</span>
                            <span><strong>Yayın tarihi:</strong> ${escapeHtml(featuredItem.sourceDate)}</span>
                            <span><strong>Son kontrol:</strong> ${escapeHtml(featuredItem.lastChecked)}</span>
                        </div>
                        <a href="${escapeHtml(featuredItem.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-lg">
                            Haberin tamamını oku <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    // 2e. Tüm BDS Haberleri ve Kazanım Arşivi (Tarihe göre sıralı, eskiler silinmez)
    const archiveGrid = document.getElementById('bds-news-archive-grid');
    const archiveFilterBtns = document.querySelectorAll('.bds-news-filter-btn');
    const archiveStatus = document.getElementById('bds-news-status');
    let currentNewsFilter = 'all';

    const sortedNews = [...data.news].sort((a, b) =>
        String(b.sourceDateISO || '').localeCompare(String(a.sourceDateISO || ''))
    );

    function renderNewsArchive() {
        if (!archiveGrid) return;
        const list = sortedNews.filter((item) => {
            if (currentNewsFilter === 'recent') return !item.archived;
            if (currentNewsFilter === 'archive') return item.archived;
            return true;
        });

        if (archiveStatus) {
            archiveStatus.textContent = `${list.length} doğrulanmış BDS haberi ve arşiv kaydı tarihe göre listeleniyor.`;
        }

        archiveGrid.innerHTML = list.map((item) => {
            const hasImage = Boolean(item.image);
            return `
                <article class="glass-card bds-news-card${hasImage ? '' : ' bds-news-card--no-media'}">
                    ${hasImage ? `
                        <figure class="bds-news-media">
                            <img
                                src="${escapeHtml(item.image)}"
                                alt="${escapeHtml(item.imageAlt || item.title)}"
                                width="${Number(item.imageWidth) || 800}"
                                height="${Number(item.imageHeight) || 500}"
                                loading="lazy"
                                class="bds-contain-img"
                            >
                            ${item.imageCredit ? `<figcaption class="bds-media-credit">${escapeHtml(item.imageCredit)}</figcaption>` : ''}
                        </figure>
                    ` : ''}
                    <div class="bds-news-card-body">
                        <div class="bds-meta-row">
                            <span class="bds-pill ${item.archived ? 'green' : 'red'}">${escapeHtml(item.category)}</span>
                            <span class="bds-date-chip"><i class="fa-regular fa-calendar" aria-hidden="true"></i> ${escapeHtml(item.sourceDate)}</span>
                        </div>
                        <h4 class="bds-news-card-title">${escapeHtml(item.title)}</h4>
                        <p class="bds-news-card-excerpt">${escapeHtml(item.summary)}</p>
                        <div class="bds-news-card-footer">
                            <span class="bds-news-source-name"><strong>Kaynak:</strong> ${escapeHtml(item.sourceName)}</span>
                            <a href="${escapeHtml(item.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline-primary">
                                Kaynağa Git <i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                            </a>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    archiveFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            currentNewsFilter = btn.getAttribute('data-news-filter') || 'all';
            archiveFilterBtns.forEach((b) => {
                const active = b === btn;
                b.classList.toggle('active', active);
                b.setAttribute('aria-pressed', active ? 'true' : 'false');
            });
            renderNewsArchive();
        });
    });

    renderNewsArchive();

    // 2f. Nasıl Katılabilirim? (6 Kart)
    const joinGrid = document.getElementById('bds-join-grid');
    if (joinGrid) {
        joinGrid.innerHTML = data.howToJoin.map((step) => `
            <article class="glass-card bds-join-card">
                <div class="bds-join-card-top">
                    <span class="bds-join-num" aria-hidden="true">${escapeHtml(step.number)}</span>
                    <div class="bds-join-icon" aria-hidden="true">
                        <i class="fa-solid ${escapeHtml(step.icon)}"></i>
                    </div>
                </div>
                <h3 class="bds-join-title">${escapeHtml(step.title)}</h3>
                <p class="bds-join-summary">${escapeHtml(step.summary)}</p>
                <div class="bds-join-links">
                    ${step.links.map((lnk) => `
                        <a href="${escapeHtml(lnk.url)}"${lnk.external ? ' target="_blank" rel="noopener noreferrer"' : ''} class="bds-inline-source-link">
                            ${escapeHtml(lnk.label)} ${lnk.external ? '<i class="fa-solid fa-up-right-from-square" aria-hidden="true"></i>' : '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>'}
                        </a>
                    `).join('')}
                </div>
            </article>
        `).join('');
    }

    /* ----------------------------------------------------------------------
       3. BDS SAYFASI GENEL ETKİLEŞİMLER (Tema, Mobil Menü, Scroll Progress)
       ---------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElem = document.documentElement;
    const savedTheme = localStorage.getItem('fo_theme') || 'dark';
    htmlElem.setAttribute('data-theme', savedTheme);

    function updateThemeIcon(theme) {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        if (!icon) return;
        if (theme === 'light') {
            icon.className = 'fa-solid fa-sun';
            themeToggleBtn.title = 'Karanlık Moda Geç';
        } else {
            icon.className = 'fa-solid fa-moon';
            themeToggleBtn.title = 'Aydınlık Moda Geç';
        }
    }
    updateThemeIcon(savedTheme);

    themeToggleBtn?.addEventListener('click', () => {
        const currentTheme = htmlElem.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElem.setAttribute('data-theme', newTheme);
        localStorage.setItem('fo_theme', newTheme);
        updateThemeIcon(newTheme);
    });

    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) scrollProgress.style.width = `${scrolled}%`;
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', scrollTop > 400);
        }
    });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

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
    document.querySelectorAll('.drawer-link').forEach((link) => {
        link.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer?.classList.contains('active')) {
            closeDrawer();
        }
    });

    // Dinamik içerik yüklendikten sonra URL hash hedefini sabit üst menüye göre hizala
    if (window.location.hash) {
        const hashTarget = document.getElementById(window.location.hash.slice(1));
        if (hashTarget) {
            requestAnimationFrame(() => {
                hashTarget.scrollIntoView({ behavior: 'auto', block: 'start' });
            });
        }
    }
});
