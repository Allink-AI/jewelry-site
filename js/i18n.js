/* 多语言支持 / Internationalization (i18n)
   支持语言 / Supported: zh (中文), en (English), es (Español)
*/

const LANG_KEY = 'vw_lang';

/* 三语言字典 / Three-language dictionary */
const I18N = {
  zh: {
    common: {
      inquire:    '联系询价',
      inquiry:    '询价',
      soldOut:    '已售出',
      inStock:    '现货',
      viewDetail: '查看详情 →',
      menu:       '菜单',
      wechatId:   '微信号：',
      sendMsg:    '发送消息',
      viewPage:   '查看主页',
      tagline:    'FDI Certified · 手工精制珠宝'
    },
    nav: {
      home:       '首页',
      collection: '珠宝',
      about:      '关于',
      contact:    '联系'
    },
    footer: {
      home:       '首页',
      collection: '珠宝',
      about:      '关于',
      contact:    '联系'
    },
    hero: {
      label:      'FDI Certified Jewelry Designer',
      subtitle:   '每一件珠宝，都是一个关于美的故事',
      btnBrowse:  '浏览珠宝',
      btnAbout:   '了解我',
      scrollHint: '向下滚动'
    },
    home: {
      storyLabel:    'About Vol Wu',
      storyTitle:    '用珠宝<br>讲述美的故事',
      storyBtn:      '了解更多',
      featuredLabel: 'Featured Pieces',
      featuredTitle: '精选珍藏',
      featuredBtn:   '查看全部珠宝',
      contactLabel:  'Get in Touch',
      contactTitle:  '有意向？欢迎联系',
      contactDesc:   '每一件珠宝都可以定制，也欢迎咨询任何问题。',
      contactBtn:    '查看所有联系方式'
    },
    collection: {
      label:    'Collection',
      title:    '珠宝珍藏',
      subtitle: '共 {count} 件珍藏，每一件都独一无二',
      empty:    '该分类暂无珠宝',
      ariaFilter: '珠宝分类'
    },
    item: {
      notFound:       '找不到该珠宝',
      backToList:     '返回珠宝列表',
      materials:      '材质',
      size:           '尺寸',
      inStock:        '现货',
      soldOut:        '已售出',
      contactLabel:   '有意向？请通过以下方式联系我',
      contactWA:      '📱 WhatsApp 咨询',
      contactEmail:   '✉️ 发送邮件',
      contactWechat:  '也可微信搜索 {id} 联系我',
      relatedLabel:   'You May Also Like',
      relatedTitle:   '相关珠宝',
      relatedEmpty:   '暂无相关珠宝',
      breadHome:      '首页',
      breadCollection:'珠宝',
      emailSubject:   '询价：'
    },
    about: {
      label:       'About',
      title:       '关于我',
      certDesc:    'FDI（Fédération Dentaire Internationale）珠宝设计认证是国际权威的珠宝设计资质认证，代表着对珠宝工艺与设计的专业承诺。',
      storyLabel:  'My Story',
      storyTitle:  '与珠宝的缘分',
      philLabel:   'Design Philosophy',
      philTitle:   '设计理念',
      p1Title:     '自然之美',
      p1Text:      '从自然界汲取灵感，将花草、星辰、水流的形态转化为珠宝的语言。',
      p2Title:     '手工精制',
      p2Text:      '每一件作品都经过工匠的双手精心打磨，细节处理一丝不苟。',
      p3Title:     '品质至上',
      p3Text:      '严格筛选每一颗宝石和每一克金属，只为呈现最好的作品。',
      ctaText:     '想了解更多，或有意向购买？',
      btnCollection: '浏览珠宝',
      btnContact:    '联系我'
    },
    contact: {
      label:    'Contact',
      title:    '联系我',
      subtitle: '无论是询价、定制还是任何问题，都欢迎随时联系',
      purchaseTitle: '购买流程',
      step1: '通过以上任意方式联系我，告知您感兴趣的珠宝',
      step2: '我会为您提供详细信息，包括尺寸、材质、定制选项',
      step3: '确认订单后，我会告知付款方式',
      step4: '制作完成后，安排快递发货（支持全国及海外）'
    }
  },

  en: {
    common: {
      inquire:    'Inquire',
      inquiry:    'Inquiry',
      soldOut:    'Sold Out',
      inStock:    'In Stock',
      viewDetail: 'View Details →',
      menu:       'Menu',
      wechatId:   'WeChat ID: ',
      sendMsg:    'Send Message',
      viewPage:   'View Profile',
      tagline:    'FDI Certified · Handcrafted Fine Jewelry'
    },
    nav: {
      home:       'Home',
      collection: 'Collection',
      about:      'About',
      contact:    'Contact'
    },
    footer: {
      home:       'Home',
      collection: 'Collection',
      about:      'About',
      contact:    'Contact'
    },
    hero: {
      label:      'FDI Certified Jewelry Designer',
      subtitle:   'Every piece of jewelry tells a story of beauty',
      btnBrowse:  'Browse Collection',
      btnAbout:   'About Me',
      scrollHint: 'Scroll Down'
    },
    home: {
      storyLabel:    'About Vol Wu',
      storyTitle:    'Telling Stories<br>Through Jewelry',
      storyBtn:      'Learn More',
      featuredLabel: 'Featured Pieces',
      featuredTitle: 'Featured Collection',
      featuredBtn:   'View All Pieces',
      contactLabel:  'Get in Touch',
      contactTitle:  'Interested? Let\'s Connect',
      contactDesc:   'Every piece can be customized. Feel free to reach out with any questions.',
      contactBtn:    'View All Contact Methods'
    },
    collection: {
      label:    'Collection',
      title:    'Jewelry Collection',
      subtitle: '{count} unique pieces, each one of a kind',
      empty:    'No pieces in this category',
      ariaFilter: 'Jewelry categories'
    },
    item: {
      notFound:       'Piece Not Found',
      backToList:     'Back to Collection',
      materials:      'Materials',
      size:           'Size',
      inStock:        'In Stock',
      soldOut:        'Sold Out',
      contactLabel:   'Interested? Contact me through any of these channels',
      contactWA:      '📱 WhatsApp Inquiry',
      contactEmail:   '✉️ Send Email',
      contactWechat:  'Or search WeChat ID {id}',
      relatedLabel:   'You May Also Like',
      relatedTitle:   'Related Pieces',
      relatedEmpty:   'No related pieces',
      breadHome:      'Home',
      breadCollection:'Collection',
      emailSubject:   'Inquiry: '
    },
    about: {
      label:       'About',
      title:       'About Me',
      certDesc:    'The FDI (Fédération Dentaire Internationale) Jewelry Design Certificate is an internationally recognized credential representing a professional commitment to jewelry craftsmanship and design.',
      storyLabel:  'My Story',
      storyTitle:  'My Journey with Jewelry',
      philLabel:   'Design Philosophy',
      philTitle:   'Design Philosophy',
      p1Title:     'Beauty of Nature',
      p1Text:      'Drawing inspiration from the natural world — transforming flowers, stars, and flowing water into the language of jewelry.',
      p2Title:     'Handcrafted',
      p2Text:      'Every piece is carefully crafted by hand, with meticulous attention to every detail.',
      p3Title:     'Quality First',
      p3Text:      'Rigorously selecting every gemstone and every gram of metal to present only the finest work.',
      ctaText:     'Want to learn more or make a purchase?',
      btnCollection: 'Browse Collection',
      btnContact:    'Contact Me'
    },
    contact: {
      label:    'Contact',
      title:    'Contact Me',
      subtitle: 'Whether it\'s an inquiry, customization, or any question — feel free to reach out anytime',
      purchaseTitle: 'How to Purchase',
      step1: 'Contact me through any of the channels above and let me know which piece you\'re interested in',
      step2: 'I\'ll provide detailed information including size, materials, and customization options',
      step3: 'Once the order is confirmed, I\'ll share payment details',
      step4: 'After completion, I\'ll arrange shipping (domestic and international)'
    }
  },

  es: {
    common: {
      inquire:    'Consultar Precio',
      inquiry:    'Consulta',
      soldOut:    'Agotado',
      inStock:    'En Stock',
      viewDetail: 'Ver Detalles →',
      menu:       'Menú',
      wechatId:   'ID de WeChat: ',
      sendMsg:    'Enviar Mensaje',
      viewPage:   'Ver Perfil',
      tagline:    'Certificada FDI · Joyería Artesanal'
    },
    nav: {
      home:       'Inicio',
      collection: 'Colección',
      about:      'Sobre Mí',
      contact:    'Contacto'
    },
    footer: {
      home:       'Inicio',
      collection: 'Colección',
      about:      'Sobre Mí',
      contact:    'Contacto'
    },
    hero: {
      label:      'Diseñadora de Joyas Certificada FDI',
      subtitle:   'Cada joya cuenta una historia de belleza',
      btnBrowse:  'Ver Colección',
      btnAbout:   'Sobre Mí',
      scrollHint: 'Desplazar'
    },
    home: {
      storyLabel:    'Sobre Vol Wu',
      storyTitle:    'Contando Historias<br>a Través de las Joyas',
      storyBtn:      'Saber Más',
      featuredLabel: 'Piezas Destacadas',
      featuredTitle: 'Colección Destacada',
      featuredBtn:   'Ver Todas las Piezas',
      contactLabel:  'Ponte en Contacto',
      contactTitle:  '¿Interesada? Hablemos',
      contactDesc:   'Cada pieza puede personalizarse. No dudes en contactarme con cualquier pregunta.',
      contactBtn:    'Ver Todos los Contactos'
    },
    collection: {
      label:    'Colección',
      title:    'Colección de Joyas',
      subtitle: '{count} piezas únicas, cada una irrepetible',
      empty:    'No hay piezas en esta categoría',
      ariaFilter: 'Categorías de joyas'
    },
    item: {
      notFound:       'Pieza No Encontrada',
      backToList:     'Volver a la Colección',
      materials:      'Materiales',
      size:           'Talla',
      inStock:        'En Stock',
      soldOut:        'Agotado',
      contactLabel:   '¿Interesada? Contáctame por cualquiera de estos canales',
      contactWA:      '📱 Consulta por WhatsApp',
      contactEmail:   '✉️ Enviar Email',
      contactWechat:  'O busca el ID de WeChat {id}',
      relatedLabel:   'También Te Puede Gustar',
      relatedTitle:   'Piezas Relacionadas',
      relatedEmpty:   'No hay piezas relacionadas',
      breadHome:      'Inicio',
      breadCollection:'Colección',
      emailSubject:   'Consulta: '
    },
    about: {
      label:       'Sobre Mí',
      title:       'Sobre Mí',
      certDesc:    'El Certificado de Diseño de Joyería FDI (Fédération Dentaire Internationale) es una credencial reconocida internacionalmente que representa un compromiso profesional con la artesanía y el diseño de joyas.',
      storyLabel:  'Mi Historia',
      storyTitle:  'Mi Camino con las Joyas',
      philLabel:   'Filosofía de Diseño',
      philTitle:   'Filosofía de Diseño',
      p1Title:     'Belleza Natural',
      p1Text:      'Inspirándome en el mundo natural — transformando flores, estrellas y agua en movimiento en el lenguaje de las joyas.',
      p2Title:     'Artesanía',
      p2Text:      'Cada pieza es elaborada cuidadosamente a mano, con atención meticulosa a cada detalle.',
      p3Title:     'Calidad Primero',
      p3Text:      'Seleccionando rigurosamente cada piedra preciosa y cada gramo de metal para presentar solo el trabajo más fino.',
      ctaText:     '¿Quieres saber más o hacer una compra?',
      btnCollection: 'Ver Colección',
      btnContact:    'Contáctame'
    },
    contact: {
      label:    'Contacto',
      title:    'Contáctame',
      subtitle: 'Ya sea una consulta, personalización o cualquier pregunta — no dudes en contactarme',
      purchaseTitle: 'Cómo Comprar',
      step1: 'Contáctame por cualquiera de los canales anteriores e indícame qué pieza te interesa',
      step2: 'Te proporcionaré información detallada sobre talla, materiales y opciones de personalización',
      step3: 'Una vez confirmado el pedido, compartiré los detalles de pago',
      step4: 'Tras la finalización, organizaré el envío (nacional e internacional)'
    }
  }
};

/* ── 语言状态管理 / Language state management ── */

/* 当前语言，默认中文 / Current language, default Chinese */
let currentLang = localStorage.getItem(LANG_KEY) || 'zh';

/* 翻译函数 / Translation function: t('nav.home') */
function t(key) {
  const parts = key.split('.');
  let node = I18N[currentLang];
  for (const part of parts) {
    if (node == null) break;
    node = node[part];
  }
  /* 降级到英文，再降级到 key / Fallback to English, then key */
  if (node == null) {
    node = I18N['en'];
    for (const part of parts) {
      if (node == null) break;
      node = node[part];
    }
  }
  return node != null ? node : key;
}

/* 获取数据对象的多语言字段 / Get localized field from data object
   getField(item, 'name') → item.name (zh) | item.nameEn (en) | item.nameEs (es)
   降级顺序：目标语言 → 英文 → 中文原始字段 */
function getField(obj, field) {
  const suffix = { zh: '', en: 'En', es: 'Es' }[currentLang] ?? '';
  const key = suffix ? field + suffix.charAt(0).toUpperCase() + suffix.slice(1) : field;
  /* 修正：suffix 已经是 'En'/'Es'，直接拼接 */
  const localKey = field + suffix;
  return obj[localKey] !== undefined ? obj[localKey]
       : obj[field + 'En'] !== undefined ? obj[field + 'En']
       : obj[field];
}

/* 切换语言 / Switch language */
function setLang(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem(LANG_KEY, lang);
  /* 更新 html lang 属性 / Update html lang attribute */
  const langMap = { zh: 'zh-CN', en: 'en', es: 'es' };
  document.documentElement.lang = langMap[lang];
  /* 重渲染当前页 / Re-render current page */
  Router.handleRoute();
}

/* 初始化 html lang / Initialize html lang on load */
(function initLang() {
  const langMap = { zh: 'zh-CN', en: 'en', es: 'es' };
  document.documentElement.lang = langMap[currentLang] || 'zh-CN';
})();
