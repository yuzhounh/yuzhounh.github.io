/* English is the source in index.html. Keep individual translations next to
   their content (data-zh) and shared interface strings here. */
(function () {
  const STORAGE_KEY = 'academic_homepage_lang';
  const labels = {
    'Jing Wang': '王敬',
    'Home': '首页',
    'Homepage': '个人主页',
    'Publications': '发表论文',
    'Vibes': '软件作品',
    'Basic Information': '基本信息',
    'Research Interests:': '研究方向：',
    'Email:': '邮箱：',
    'XYNU': '校内主页',
    'Google Scholar': '谷歌学术',
    'Education and Work Experience': '教育与工作经历',
    'Students': '学生',
    'Patents': '专利',
    'Published:': '正式发表：',
    'Online:': '在线发表：',
    'Posted:': '预印本发布：',
    'Code': '源代码',
    'Supplementary materials': '补充材料',
    'Supplementary Materials': '补充材料',
    'Web Apps': '网页应用',
    'Tools & Extensions': '工具与扩展',
    'Developer Utilities': '开发工具',
    'Site': '网站',
    'Release': '发布版本',
    'Extension': '浏览器扩展',
    'Toggle menu': '切换菜单',
    'Toggle navigation menu': '切换导航菜单',
    'Homepage sections': '主页栏目',
    'Mobile Navigation': '移动端导航',
    'Close menu': '关闭菜单',
    'Theme': '外观主题',
    'Language': '语言'
  };

  // Only bind interface text, leaving citations, product names and icons intact.
  const translations = [];
  const buttons = document.querySelectorAll('.lang-toggle-btn');
  const shared = [
    'h1', 'h2', '.tab-link', '.profile-info strong', '.social-links a',
    '.publication-dates span', '.resource-link-inline', '.vibe-category',
    '.drawer-brand span', '.drawer-nav-item span', '.drawer-theme-label'
  ];
  document.querySelectorAll(shared.join(',')).forEach(element => {
    element.childNodes.forEach(node => {
      if (node.nodeType !== Node.TEXT_NODE) return;
      const en = node.nodeValue;
      const key = en.trim();
      if (Object.hasOwn(labels, key)) {
        translations.push({ node, property: 'nodeValue', en, zh: en.replace(key, labels[key]) });
      }
    });
  });
  document.querySelectorAll('[data-zh]').forEach(node => {
    const property = node.tagName === 'META' ? 'content' : 'textContent';
    translations.push({ node, property, en: node[property], zh: node.dataset.zh });
  });
  document.querySelectorAll('[title], [aria-label]').forEach(element => {
    for (const name of ['title', 'aria-label']) {
      const node = element.getAttributeNode(name);
      if (node && Object.hasOwn(labels, node.value)) {
        translations.push({ node, property: 'value', en: node.value, zh: labels[node.value] });
      }
    }
  });

  let language;
  function applyLanguage(value) {
    const next = value === 'zh' ? 'zh' : 'en';
    if (language === next) return;
    const zh = next === 'zh';
    language = next;
    document.documentElement.lang = zh ? 'zh-CN' : 'en';
    for (const entry of translations) {
      if (entry.node[entry.property] !== entry[next]) entry.node[entry.property] = entry[next];
    }
    document.querySelectorAll('.vibe-item').forEach(card => {
      const project = card.querySelector('.vibe-title').textContent.trim();
      card.querySelectorAll('.vibe-links a').forEach(link => {
        link.setAttribute('aria-label', link.textContent.trim() + ' · ' + project);
      });
    });
    buttons.forEach(button => {
      button.lang = zh ? 'en' : 'zh-CN';
      button.title = zh ? 'Switch to English (EN)' : '切换为简体中文';
      button.setAttribute('aria-label', button.title);
    });
    document.dispatchEvent(new CustomEvent('ah:lang-changed', { detail: next }));
  }

  function setLang(value) {
    applyLanguage(value);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The current page still works when storage is disabled.
    }
  }

  function toggleLang() {
    setLang(language === 'zh' ? 'en' : 'zh');
  }

  buttons.forEach(button => button.addEventListener('click', toggleLang));
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY) applyLanguage(event.newValue);
  });
  window.AcademicHomepageI18N = {
    getLang: () => language, isZh: () => language === 'zh', setLang, toggleLang
  };
  let saved;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch { /* Default to English. */ }
  applyLanguage(saved);
})();
