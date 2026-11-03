// Shell-only bilingual runtime for the Academic Homepage. The site is
// English-first, so this adds a Simplified Chinese shell: when language is
// "zh" it translates the navigation / section headings / theme & drawer labels
// to Chinese; content (publications, patents, profile text) is left untouched.
// Default English; choice stored in localStorage, switched from the header or
// the mobile drawer.
(function () {
  var STORAGE_KEY = 'academic_homepage_lang';

  // English (source) -> Chinese (translation)
  var DICT = {
    'Associate Professor · Xinyang Normal University': '副教授 · 信阳师范学院',
    'Toggle dark mode': '切换深色模式',
    'Toggle theme': '切换外观主题',
    'Switch to light mode': '切换浅色模式',
    'Switch to dark mode': '切换深色模式',
    'Toggle menu': '打开菜单',
    'Toggle navigation menu': '打开导航菜单',
    'Homepage sections': '首页分区',
    'Home': '首页',
    'Publications': '发表论文',
    'Vibes': '生活随笔',
    'Basic Information': '基本信息',
    'Education and Work Experience': '教育与工作经历',
    'Students': '学生',
    'Patents': '专利',
    'Mobile Navigation': '移动导航',
    'Homepage': '主页',
    'Close menu': '关闭菜单',
    'Theme': '外观主题',
    'Research Interests:': '研究方向：',
    'Email:': '邮箱：',
    '语言 / Language': '语言 / Language',
    'Language': '界面语言',
    'Toggle language': '切换界面语言',
    'Toggle language (L)': '切换界面语言 (L)',
    'Switch to English (L)': '切换为 English (L)',
    'Switch to Chinese (L)': '切换为简体中文 (L)',
  };

  var origText = new WeakMap();
  var origAttr = new WeakMap();

  function normalize(lang) {
    return lang === 'zh' ? 'zh' : 'en';
  }
  function getLang() {
    try {
      return normalize(localStorage.getItem(STORAGE_KEY) || 'en');
    } catch (e) {
      return 'en';
    }
  }
  function isZh() {
    return getLang() === 'zh';
  }
  function pad(original, replacement) {
    var lead = (original.match(/^\s*/) || [''])[0];
    var trail = (original.match(/\s*$/) || [''])[0];
    return lead + replacement + trail;
  }
  // translate=false (English) restores original; translate=true maps EN->ZH.
  function processText(node, translate) {
    var parent = node.parentNode;
    if (parent) {
      var tag = parent.nodeName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return;
    }
    if (origText.has(node)) {
      var original = origText.get(node);
      if (translate) {
        var key = original.trim();
        if (Object.prototype.hasOwnProperty.call(DICT, key)) node.nodeValue = pad(original, DICT[key]);
      } else {
        node.nodeValue = original;
        origText.delete(node);
      }
      return;
    }
    if (!translate) return;
    var current = node.nodeValue;
    var k = current ? current.trim() : '';
    if (!k || !Object.prototype.hasOwnProperty.call(DICT, k)) return;
    origText.set(node, current);
    node.nodeValue = pad(current, DICT[k]);
  }
  function processAttr(el, translate) {
    ['placeholder', 'title', 'aria-label', 'alt'].forEach(function (attr) {
      if (!el.hasAttribute(attr)) return;
      var map = origAttr.get(el);
      if (!map) {
        map = new Map();
        origAttr.set(el, map);
      }
      if (!map.has(attr)) map.set(attr, el.getAttribute(attr) || '');
      var original = map.get(attr) || '';
      var key = original.trim();
      if (translate && Object.prototype.hasOwnProperty.call(DICT, key)) el.setAttribute(attr, DICT[key]);
      else el.setAttribute(attr, original);
    });
  }
  function walk(root, translate) {
    if (!root) return;
    if (root.nodeType === 3) {
      processText(root, translate);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 11) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n;
    while ((n = walker.nextNode())) processText(n, translate);
    if (root.nodeType === 1) processAttr(root, translate);
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label],[alt]') : [];
    els.forEach(function (el) { processAttr(el, translate); });
  }
  function applyAll() {
    if (typeof document === 'undefined' || !document.body) return;
    walk(document.body, isZh());
  }
  function syncToggles() {
    var zh = isZh();
    var label = zh ? 'EN' : '中';
    var title = zh ? 'Switch to English (L)' : '切换为简体中文 (L)';
    ['lang-toggle', 'drawer-lang-toggle'].forEach(function(id) {
      var btn = document.getElementById(id);
      if (!btn) return;
      btn.title = title;
      btn.setAttribute('aria-label', title);
      var textEl = btn.querySelector('.lang-toggle-text');
      if (textEl) textEl.textContent = label;
      else btn.textContent = label;
    });
    var a = document.getElementById('lang-select');
    var b = document.getElementById('lang-select-drawer');
    if (a) a.value = getLang();
    if (b) b.value = getLang();
  }
  function toggleLang() {
    setLang(isZh() ? 'en' : 'zh');
  }
  function setLang(lang) {
    var next = normalize(lang);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      /* ignore */
    }
    if (typeof document !== 'undefined') document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
    applyAll();
    syncToggles();
    document.dispatchEvent(new CustomEvent('ah:lang-changed', { detail: next }));
  }
  function init() {
    applyAll();
    syncToggles();
    var a = document.getElementById('lang-select');
    var b = document.getElementById('lang-select-drawer');
    if (a) a.addEventListener('change', function (e) { setLang(e.target.value); });
    if (b) b.addEventListener('change', function (e) { setLang(e.target.value); });
    var observer = new MutationObserver(function (mutations) {
      var translate = isZh();
      if (!translate) return;
      mutations.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(function (node) { walk(node, true); });
        else if (m.type === 'characterData') processText(m.target, true);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  
    window.addEventListener('storage', function (e) {
      if (e.key === STORAGE_KEY && (e.newValue === 'zh' || e.newValue === 'en')) {
        setLang(e.newValue);
      }
    });

  window.AcademicHomepageI18N = { getLang: getLang, setLang: setLang, isZh: isZh, toggleLang: toggleLang };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
