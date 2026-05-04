/* 可复用组件渲染函数 / Reusable component render functions */

/* ── 工具函数 / Utilities ── */

/* 格式化价格 / Format price */
function formatPrice(price, currency) {
  if (price === 0) {
    return `<span class="price-inquiry">${t('common.inquire')}</span>`;
  }
  const symbol = currency === 'CNY' ? '¥' : '$';
  return `<span class="price">${symbol}${price.toLocaleString()}</span>`;
}

/* 渲染占位图 / Render placeholder image */
function renderImage(src, alt, className = '') {
  return `<img src="${src}" alt="${alt}" class="${className}" onerror="this.parentElement.classList.add('img-placeholder'); this.style.display='none';">`;
}

/* ── 导航组件 / Navigation component ── */
function renderNav() {
  const currentPath = Router.getCurrentPath();

  const navLinks = [
    { path: '/',           key: 'home' },
    { path: '/collection', key: 'collection' },
    { path: '/about',      key: 'about' },
    { path: '/contact',    key: 'contact' }
  ];

  const linksHtml = navLinks.map(link => {
    const isActive = currentPath === link.path ||
      (link.path === '/collection' && currentPath.startsWith('/item/'));
    return `
      <li>
        <a href="#${link.path}" class="nav-link ${isActive ? 'nav-link--active' : ''}">
          ${t('nav.' + link.key)}
        </a>
      </li>
    `;
  }).join('');

  /* 语言切换器 / Language switcher */
  const langs = [
    { code: 'zh', label: '中' },
    { code: 'en', label: 'EN' },
    { code: 'es', label: 'ES' }
  ];
  const langSwitcher = `
    <div class="lang-switcher" role="group" aria-label="Language">
      ${langs.map(l => `
        <button
          class="lang-btn ${currentLang === l.code ? 'lang-btn--active' : ''}"
          onclick="setLang('${l.code}')"
          aria-pressed="${currentLang === l.code}"
        >${l.label}</button>
      `).join('')}
    </div>
  `;

  return `
    <nav class="nav" id="main-nav">
      <div class="container nav-inner">
        <a href="#/" class="nav-logo">
          <span class="nav-logo-name">Vol Wu</span>
          <span class="nav-logo-sub">Jewelry</span>
        </a>
        <ul class="nav-links">${linksHtml}</ul>
        <div class="nav-right">
          ${langSwitcher}
          <button class="nav-hamburger" id="nav-hamburger" aria-label="${t('common.menu')}">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <!-- 移动端菜单 / Mobile menu -->
      <div class="nav-mobile-overlay" id="nav-mobile-overlay">
        <ul class="nav-mobile-links">
          ${navLinks.map(link => `
            <li>
              <a href="#${link.path}" class="nav-mobile-link">
                ${t('nav.' + link.key)}
              </a>
            </li>
          `).join('')}
        </ul>
        <!-- 移动端语言切换 / Mobile language switcher -->
        <div class="lang-switcher lang-switcher--mobile">
          ${langs.map(l => `
            <button
              class="lang-btn ${currentLang === l.code ? 'lang-btn--active' : ''}"
              onclick="setLang('${l.code}')"
            >${l.label}</button>
          `).join('')}
        </div>
      </div>
    </nav>
  `;
}

/* 初始化导航交互 / Initialize nav interactions */
function initNav() {
  const nav = document.getElementById('main-nav');
  const hamburger = document.getElementById('nav-hamburger');
  const overlay = document.getElementById('nav-mobile-overlay');

  /* 滚动时加背景 / Add background on scroll */
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  });

  /* 汉堡菜单 / Hamburger toggle */
  if (hamburger && overlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('is-open');
      overlay.classList.toggle('is-open');
      document.body.classList.toggle('nav-open');
    });

    /* 点击链接关闭菜单 / Close menu on link click */
    overlay.querySelectorAll('.nav-mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        overlay.classList.remove('is-open');
        document.body.classList.remove('nav-open');
      });
    });
  }
}

/* ── 页脚组件 / Footer component ── */
function renderFooter() {
  return `
    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <span class="footer-logo">Vol Wu Jewelry</span>
          <p class="footer-tagline">${t('common.tagline')}</p>
        </div>
        <div class="footer-links">
          <a href="#/">${t('footer.home')}</a>
          <a href="#/collection">${t('footer.collection')}</a>
          <a href="#/about">${t('footer.about')}</a>
          <a href="#/contact">${t('footer.contact')}</a>
        </div>
        <div class="footer-contact-icons">
          <a href="mailto:${CONTACT_INFO.email.address}" class="footer-icon" title="Email">✉️</a>
          <a href="${CONTACT_INFO.whatsapp.link}" class="footer-icon" target="_blank" rel="noopener" title="WhatsApp">📱</a>
          <a href="${CONTACT_INFO.instagram.link}" class="footer-icon" target="_blank" rel="noopener" title="Instagram">📸</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© ${new Date().getFullYear()} Vol Wu Jewelry · All rights reserved</p>
      </div>
    </footer>
  `;
}

/* ── 珠宝卡片组件 / Jewelry card component ── */
function renderJewelryCard(item) {
  const stockBadge = !item.inStock
    ? `<span class="card-badge card-badge--sold">${t('common.soldOut')}</span>`
    : item.price === 0
    ? `<span class="card-badge card-badge--inquiry">${t('common.inquiry')}</span>`
    : '';

  /* 根据当前语言显示名称 / Show name in current language */
  const displayName = getField(item, 'name');

  return `
    <article class="jewelry-card" onclick="Router.navigate('/item/${item.id}')">
      <div class="card-image-wrap">
        ${renderImage(item.images[0], displayName, 'card-image')}
        <div class="card-image-fallback img-placeholder">💎</div>
        ${stockBadge}
      </div>
      <div class="card-body">
        <h3 class="card-name">${displayName}</h3>
        <p class="card-name-en">${item.nameEn}</p>
        <div class="card-footer">
          ${formatPrice(item.price, item.currency)}
          <span class="card-cta">${t('common.viewDetail')}</span>
        </div>
      </div>
    </article>
  `;
}

/* ── 分类筛选组件 / Category filter component ── */
function renderCategoryFilter(activeCategory = 'all') {
  return `
    <div class="category-filter" role="tablist" aria-label="${t('collection.ariaFilter')}">
      ${CATEGORIES.map(cat => {
        const label = getField(cat, 'label');
        return `
          <button
            class="filter-btn ${cat.id === activeCategory ? 'filter-btn--active' : ''}"
            data-category="${cat.id}"
            role="tab"
            aria-selected="${cat.id === activeCategory}"
          >
            ${label}
          </button>
        `;
      }).join('')}
    </div>
  `;
}

/* ── 联系方式卡片 / Contact card ── */
function renderContactCard(key, info) {
  /* 根据当前语言获取标签和备注 / Get label and note in current language */
  const label = getField(info, 'label');
  const note  = getField(info, 'note');

  if (key === 'wechat') {
    return `
      <div class="contact-card contact-card--wechat">
        <div class="contact-card-header">
          <span class="contact-icon">${info.icon}</span>
          <div>
            <h3 class="contact-name">${label}</h3>
          </div>
        </div>
        <div class="contact-wechat-body">
          <div class="contact-qr">
            ${renderImage(info.qrcode, label, 'qr-image')}
            <div class="qr-fallback img-placeholder">📱</div>
          </div>
          <div class="contact-wechat-info">
            <p class="contact-id">${t('common.wechatId')}<strong>${info.id}</strong></p>
            <p class="contact-note">${note}</p>
          </div>
        </div>
      </div>
    `;
  }

  if (key === 'email') {
    return `
      <div class="contact-card">
        <div class="contact-card-header">
          <span class="contact-icon">${info.icon}</span>
          <div>
            <h3 class="contact-name">${label}</h3>
          </div>
        </div>
        <a href="mailto:${info.address}" class="contact-value">${info.address}</a>
        <p class="contact-note">${note}</p>
      </div>
    `;
  }

  if (key === 'whatsapp') {
    return `
      <div class="contact-card">
        <div class="contact-card-header">
          <span class="contact-icon">${info.icon}</span>
          <div>
            <h3 class="contact-name">${label}</h3>
          </div>
        </div>
        <p class="contact-value">${info.number}</p>
        <p class="contact-note">${note}</p>
        <a href="${info.link}" target="_blank" rel="noopener" class="btn btn-outline contact-btn">
          ${t('common.sendMsg')}
        </a>
      </div>
    `;
  }

  if (key === 'instagram') {
    return `
      <div class="contact-card">
        <div class="contact-card-header">
          <span class="contact-icon">${info.icon}</span>
          <div>
            <h3 class="contact-name">${label}</h3>
          </div>
        </div>
        <p class="contact-value">${info.handle}</p>
        <p class="contact-note">${note}</p>
        <a href="${info.link}" target="_blank" rel="noopener" class="btn btn-outline contact-btn">
          ${t('common.viewPage')}
        </a>
      </div>
    `;
  }

  return '';
}

/* ── 图片轮播组件 / Image carousel component ── */
function renderCarousel(images, name) {
  if (!images || images.length === 0) {
    return `<div class="carousel"><div class="carousel-main img-placeholder">💎</div></div>`;
  }

  const thumbsHtml = images.length > 1
    ? `<div class="carousel-thumbs">
        ${images.map((src, i) => `
          <button class="carousel-thumb ${i === 0 ? 'is-active' : ''}" data-index="${i}">
            ${renderImage(src, `${name} ${i + 1}`, 'thumb-image')}
            <div class="thumb-fallback img-placeholder">💎</div>
          </button>
        `).join('')}
      </div>`
    : '';

  return `
    <div class="carousel" id="item-carousel">
      <div class="carousel-main-wrap">
        ${renderImage(images[0], name, 'carousel-main-image')}
        <div class="carousel-main-fallback img-placeholder">💎</div>
      </div>
      ${thumbsHtml}
    </div>
  `;
}

/* 初始化轮播交互 / Initialize carousel interactions */
function initCarousel(images) {
  const carousel = document.getElementById('item-carousel');
  if (!carousel || !images || images.length <= 1) return;

  const mainImage = carousel.querySelector('.carousel-main-image');
  const thumbs = carousel.querySelectorAll('.carousel-thumb');

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
      if (mainImage) {
        mainImage.style.opacity = '0';
        setTimeout(() => {
          mainImage.src = images[i];
          mainImage.style.opacity = '1';
        }, 150);
      }
    });
  });
}
