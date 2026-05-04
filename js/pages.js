/* 各页面渲染逻辑 / Page render functions */

const app = document.getElementById('app');

/* 渲染页面框架（导航 + 内容 + 页脚）/ Render page shell */
function renderPage(contentHtml, { noTopPad = false } = {}) {
  app.innerHTML = `
    ${renderNav()}
    <main class="main-content ${noTopPad ? '' : 'main-content--padded'} page-enter">
      ${contentHtml}
    </main>
    ${renderFooter()}
  `;
  initNav();
}

/* ══════════════════════════════════════════
   首页 / Home Page
══════════════════════════════════════════ */
function renderHome() {
  const featuredItems = JEWELRY_DATA.filter(item => item.featured).slice(0, 6);
  const featuredHtml = featuredItems.map(item => renderJewelryCard(item)).join('');

  renderPage(`
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-bg">
        <img src="images/placeholder/hero.jpg" alt="Vol Wu Jewelry" class="hero-bg-image"
          onerror="this.style.display='none'">
      </div>
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <p class="hero-label">${t('hero.label')}</p>
        <h1 class="hero-title">Vol Wu<br><em>Jewelry</em></h1>
        <p class="hero-subtitle">${t('hero.subtitle')}</p>
        <div class="hero-actions">
          <a href="#/collection" class="btn btn-primary">${t('hero.btnBrowse')}</a>
          <a href="#/about" class="btn btn-outline hero-btn-outline">${t('hero.btnAbout')}</a>
        </div>
      </div>
      <div class="hero-scroll-hint">
        <span>${t('hero.scrollHint')}</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- 品牌故事 / Brand Story -->
    <section class="section story-section">
      <div class="container story-inner">
        <div class="story-image-wrap">
          <img src="images/placeholder/avatar.jpg" alt="Vol Wu" class="story-image"
            onerror="this.parentElement.classList.add('img-placeholder'); this.style.display='none';">
          <div class="story-image-fallback img-placeholder">🌸</div>
          <div class="story-cert-badge">
            <span class="cert-icon">✦</span>
            <span>FDI Certified</span>
          </div>
        </div>
        <div class="story-text">
          <p class="section-label">${t('home.storyLabel')}</p>
          <h2 class="section-title">${t('home.storyTitle')}</h2>
          <div class="divider divider-left"></div>
          <p class="story-bio">${getField(PERSONAL_INFO, 'bio')}</p>
          <a href="#/about" class="btn btn-outline" style="margin-top: var(--space-8)">${t('home.storyBtn')}</a>
        </div>
      </div>
    </section>

    <!-- 精选珠宝 / Featured Collection -->
    <section class="section featured-section">
      <div class="container">
        <div class="section-header">
          <p class="section-label">${t('home.featuredLabel')}</p>
          <h2 class="section-title">${t('home.featuredTitle')}</h2>
          <div class="divider"></div>
        </div>
        <div class="jewelry-grid">
          ${featuredHtml}
        </div>
        <div class="section-cta">
          <a href="#/collection" class="btn btn-outline">${t('home.featuredBtn')}</a>
        </div>
      </div>
    </section>

    <!-- 联系入口 / Contact CTA -->
    <section class="section contact-cta-section">
      <div class="container contact-cta-inner">
        <p class="section-label">${t('home.contactLabel')}</p>
        <h2 class="section-title">${t('home.contactTitle')}</h2>
        <p class="contact-cta-desc">${t('home.contactDesc')}</p>
        <div class="contact-cta-channels">
          <a href="mailto:${CONTACT_INFO.email.address}" class="cta-channel">
            <span class="cta-channel-icon">✉️</span>
            <span>Email</span>
          </a>
          <a href="${CONTACT_INFO.whatsapp.link}" target="_blank" rel="noopener" class="cta-channel">
            <span class="cta-channel-icon">📱</span>
            <span>WhatsApp</span>
          </a>
          <a href="${CONTACT_INFO.instagram.link}" target="_blank" rel="noopener" class="cta-channel">
            <span class="cta-channel-icon">📸</span>
            <span>Instagram</span>
          </a>
        </div>
        <a href="#/contact" class="btn btn-primary" style="margin-top: var(--space-8)">${t('home.contactBtn')}</a>
      </div>
    </section>
  `, { noTopPad: true });
}

/* ══════════════════════════════════════════
   珠宝列表页 / Collection Page
══════════════════════════════════════════ */
function renderCollection(activeCategory = 'all') {
  const filtered = activeCategory === 'all'
    ? JEWELRY_DATA
    : JEWELRY_DATA.filter(item => item.category === activeCategory);

  const gridHtml = filtered.length > 0
    ? filtered.map(item => renderJewelryCard(item)).join('')
    : `<div class="empty-state">
        <p class="empty-icon">💎</p>
        <p>${t('collection.empty')}</p>
      </div>`;

  const subtitle = t('collection.subtitle').replace('{count}', JEWELRY_DATA.length);

  renderPage(`
    <div class="page-header">
      <div class="container">
        <p class="section-label">${t('collection.label')}</p>
        <h1 class="page-title">${t('collection.title')}</h1>
        <p class="page-subtitle">${subtitle}</p>
      </div>
    </div>

    <div class="container collection-body">
      ${renderCategoryFilter(activeCategory)}
      <div class="jewelry-grid" id="jewelry-grid">
        ${gridHtml}
      </div>
    </div>
  `);

  /* 初始化筛选交互 / Initialize filter interactions */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.category;
      renderCollection(category);
    });
  });
}

/* ══════════════════════════════════════════
   珠宝详情页 / Item Detail Page
══════════════════════════════════════════ */
function renderItemDetail({ id }) {
  const item = JEWELRY_DATA.find(i => i.id === id);

  if (!item) {
    renderPage(`
      <div class="container" style="padding-top: var(--space-24); text-align: center;">
        <p style="font-size: 3rem;">💎</p>
        <h2>${t('item.notFound')}</h2>
        <a href="#/collection" class="btn btn-outline" style="margin-top: var(--space-8)">${t('item.backToList')}</a>
      </div>
    `);
    return;
  }

  /* 根据语言获取材质列表 / Get materials in current language */
  const materials = getField(item, 'materials');
  const materialsHtml = (Array.isArray(materials) ? materials : [materials])
    .map(m => `<li>${m}</li>`).join('');

  const size = getField(item, 'size');
  const displayName = getField(item, 'name');
  const description = getField(item, 'description');

  const stockStatus = item.inStock
    ? `<span class="stock-badge stock-badge--in">${t('item.inStock')}</span>`
    : `<span class="stock-badge stock-badge--out">${t('item.soldOut')}</span>`;

  /* 邮件主题 / Email subject */
  const emailSubject = t('item.emailSubject') + encodeURIComponent(displayName);

  /* 微信备注 / WeChat note */
  const wechatNote = t('item.contactWechat').replace('{id}', `<strong>${CONTACT_INFO.wechat.id}</strong>`);

  renderPage(`
    <!-- 面包屑 / Breadcrumb -->
    <div class="breadcrumb-bar">
      <div class="container">
        <nav class="breadcrumb" aria-label="breadcrumb">
          <a href="#/">${t('item.breadHome')}</a>
          <span class="breadcrumb-sep">›</span>
          <a href="#/collection">${t('item.breadCollection')}</a>
          <span class="breadcrumb-sep">›</span>
          <span>${displayName}</span>
        </nav>
      </div>
    </div>

    <!-- 详情主体 / Detail body -->
    <div class="container item-detail">
      <!-- 左：图片 / Left: Images -->
      <div class="item-images">
        ${renderCarousel(item.images, displayName)}
      </div>

      <!-- 右：信息 / Right: Info -->
      <div class="item-info">
        <div class="item-info-top">
          <h1 class="item-name">${displayName}</h1>
          <p class="item-name-en">${item.nameEn}</p>
          <div class="item-price-row">
            ${formatPrice(item.price, item.currency)}
            ${stockStatus}
          </div>
        </div>

        <div class="item-divider"></div>

        <div class="item-meta">
          <div class="meta-row">
            <span class="meta-label">${t('item.materials')}</span>
            <ul class="meta-materials">${materialsHtml}</ul>
          </div>
          ${size ? `
          <div class="meta-row">
            <span class="meta-label">${t('item.size')}</span>
            <span class="meta-value">${size}</span>
          </div>` : ''}
        </div>

        <div class="item-divider"></div>

        <div class="item-description">
          <p>${description}</p>
        </div>

        <div class="item-divider"></div>

        <!-- 联系购买 / Contact to purchase -->
        <div class="item-contact">
          <p class="item-contact-label">${t('item.contactLabel')}</p>
          <div class="item-contact-btns">
            <a href="${CONTACT_INFO.whatsapp.link}" target="_blank" rel="noopener"
               class="btn btn-primary item-contact-btn">
              ${t('item.contactWA')}
            </a>
            <a href="mailto:${CONTACT_INFO.email.address}?subject=${emailSubject}"
               class="btn btn-outline item-contact-btn">
              ${t('item.contactEmail')}
            </a>
          </div>
          <p class="item-contact-note">${wechatNote}</p>
        </div>
      </div>
    </div>

    <!-- 相关推荐 / Related items -->
    <div class="related-section">
      <div class="container">
        <p class="section-label">${t('item.relatedLabel')}</p>
        <h2 class="section-title" style="font-size: var(--text-2xl)">${t('item.relatedTitle')}</h2>
        <div class="jewelry-grid related-grid">
          ${JEWELRY_DATA
            .filter(i => i.category === item.category && i.id !== item.id)
            .slice(0, 4)
            .map(i => renderJewelryCard(i))
            .join('') || `<p style="color: var(--color-text-muted)">${t('item.relatedEmpty')}</p>`}
        </div>
      </div>
    </div>

    <!-- 移动端底部联系栏 / Mobile sticky contact bar -->
    <div class="mobile-contact-bar">
      <a href="${CONTACT_INFO.whatsapp.link}" target="_blank" rel="noopener"
         class="btn btn-primary">
        ${t('item.contactWA')}
      </a>
      <a href="mailto:${CONTACT_INFO.email.address}?subject=${emailSubject}"
         class="btn btn-outline">
        ${t('item.contactEmail')}
      </a>
    </div>
  `);

  initCarousel(item.images);
}

/* ══════════════════════════════════════════
   关于页 / About Page
══════════════════════════════════════════ */
function renderAbout() {
  renderPage(`
    <div class="page-header">
      <div class="container">
        <p class="section-label">${t('about.label')}</p>
        <h1 class="page-title">${t('about.title')}</h1>
      </div>
    </div>

    <div class="container about-body">
      <!-- 个人介绍 / Personal intro -->
      <div class="about-intro">
        <div class="about-avatar-wrap">
          <img src="${PERSONAL_INFO.avatar}" alt="${PERSONAL_INFO.name}" class="about-avatar"
            onerror="this.parentElement.classList.add('img-placeholder'); this.style.display='none';">
          <div class="about-avatar-fallback img-placeholder">🌸</div>
        </div>
        <div class="about-intro-text">
          <h2 class="about-name">${PERSONAL_INFO.name}</h2>
          <p class="about-title">${getField(PERSONAL_INFO, 'title')}</p>
          <div class="divider divider-left"></div>
          <p class="about-bio">${getField(PERSONAL_INFO, 'bio')}</p>
        </div>
      </div>

      <!-- 证书 / Certificate -->
      <div class="cert-section">
        <div class="cert-card">
          <div class="cert-icon-wrap">✦</div>
          <div class="cert-content">
            <h3 class="cert-title">${getField(PERSONAL_INFO, 'certificate')}</h3>
            <p class="cert-desc">${t('about.certDesc')}</p>
          </div>
        </div>
      </div>

      <!-- 品牌故事 / Brand story -->
      <div class="story-full-section">
        <p class="section-label">${t('about.storyLabel')}</p>
        <h2 class="section-title">${t('about.storyTitle')}</h2>
        <div class="divider divider-left"></div>
        <div class="story-full-text">
          <p>${getField(PERSONAL_INFO, 'story')}</p>
        </div>
      </div>

      <!-- 设计理念 / Design philosophy -->
      <div class="philosophy-section">
        <p class="section-label">${t('about.philLabel')}</p>
        <h2 class="section-title">${t('about.philTitle')}</h2>
        <div class="philosophy-grid">
          <div class="philosophy-card">
            <span class="philosophy-icon">🌿</span>
            <h3>${t('about.p1Title')}</h3>
            <p>${t('about.p1Text')}</p>
          </div>
          <div class="philosophy-card">
            <span class="philosophy-icon">✋</span>
            <h3>${t('about.p2Title')}</h3>
            <p>${t('about.p2Text')}</p>
          </div>
          <div class="philosophy-card">
            <span class="philosophy-icon">💎</span>
            <h3>${t('about.p3Title')}</h3>
            <p>${t('about.p3Text')}</p>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="about-cta">
        <p>${t('about.ctaText')}</p>
        <div style="display: flex; gap: var(--space-4); justify-content: center; flex-wrap: wrap; margin-top: var(--space-6)">
          <a href="#/collection" class="btn btn-primary">${t('about.btnCollection')}</a>
          <a href="#/contact" class="btn btn-outline">${t('about.btnContact')}</a>
        </div>
      </div>
    </div>
  `);
}

/* ══════════════════════════════════════════
   联系页 / Contact Page
══════════════════════════════════════════ */
function renderContact() {
  renderPage(`
    <div class="page-header">
      <div class="container">
        <p class="section-label">${t('contact.label')}</p>
        <h1 class="page-title">${t('contact.title')}</h1>
        <p class="page-subtitle">${t('contact.subtitle')}</p>
      </div>
    </div>

    <div class="container contact-body">
      <div class="contact-grid">
        ${renderContactCard('wechat', CONTACT_INFO.wechat)}
        ${renderContactCard('email', CONTACT_INFO.email)}
        ${renderContactCard('whatsapp', CONTACT_INFO.whatsapp)}
        ${renderContactCard('instagram', CONTACT_INFO.instagram)}
      </div>

      <div class="contact-note-section">
        <div class="contact-note-card">
          <h3>${t('contact.purchaseTitle')}</h3>
          <ol class="purchase-steps">
            <li>${t('contact.step1')}</li>
            <li>${t('contact.step2')}</li>
            <li>${t('contact.step3')}</li>
            <li>${t('contact.step4')}</li>
          </ol>
        </div>
      </div>
    </div>
  `);
}
