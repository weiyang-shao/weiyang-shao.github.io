/* Static publication pages. The public site code is not a dashboard credential. */
(() => {
  'use strict';
  const site = 'https://weiyang-shao.github.io';
  const endpoint = 'https://weiyang-shao.goatcounter.com/count';
  const askFirst = true;
  const pages = {
  "/": [
    "en",
    "home",
    "Publications"
  ],
  "/papers/adaptive-twin.html": [
    "en",
    "adaptive-twin",
    "adaptive-twin · 2025"
  ],
  "/papers/adaptive-twin.zh.html": [
    "zh",
    "adaptive-twin",
    "adaptive-twin · 2025"
  ],
  "/papers/dual-injection.html": [
    "en",
    "dual-injection",
    "dual-injection · 2026"
  ],
  "/papers/dual-injection.zh.html": [
    "zh",
    "dual-injection",
    "dual-injection · 2026"
  ],
  "/papers/stride.html": [
    "en",
    "stride",
    "stride · 2026"
  ],
  "/papers/stride.zh.html": [
    "zh",
    "stride",
    "stride · 2026"
  ],
  "/papers/swirl.html": [
    "en",
    "swirl",
    "swirl · 2026"
  ],
  "/papers/swirl.zh.html": [
    "zh",
    "swirl",
    "swirl · 2026"
  ],
  "/zh.html": [
    "zh",
    "home",
    "Publications"
  ]
};
  const links = {
  "https://doi.org/10.1016/j.enconman.2025.119995": [
    "doi",
    "adaptive-twin"
  ],
  "https://doi.org/10.1016/j.enconman.2026.121589": [
    "doi",
    "stride"
  ],
  "https://doi.org/10.1177/14680874251364576": [
    "doi",
    "swirl"
  ],
  "https://weiyang-shao.github.io/bib/adaptive-twin.bib": [
    "bib",
    "adaptive-twin"
  ],
  "https://weiyang-shao.github.io/bib/adaptive-twin.ris": [
    "ris",
    "adaptive-twin"
  ],
  "https://weiyang-shao.github.io/bib/dual-injection.bib": [
    "bib",
    "dual-injection"
  ],
  "https://weiyang-shao.github.io/bib/dual-injection.ris": [
    "ris",
    "dual-injection"
  ],
  "https://weiyang-shao.github.io/bib/stride.bib": [
    "bib",
    "stride"
  ],
  "https://weiyang-shao.github.io/bib/stride.ris": [
    "ris",
    "stride"
  ],
  "https://weiyang-shao.github.io/bib/swirl.bib": [
    "bib",
    "swirl"
  ],
  "https://weiyang-shao.github.io/bib/swirl.ris": [
    "ris",
    "swirl"
  ],
  "https://weiyang-shao.github.io/bib/weiyang-shao.bib": [
    "bib",
    "library"
  ],
  "https://zenodo.org/records/24920876": [
    "zenodo",
    "swirl"
  ],
  "https://zenodo.org/records/24922925": [
    "zenodo",
    "adaptive-twin"
  ],
  "https://zenodo.org/records/24923019": [
    "zenodo",
    "stride"
  ]
};
  const storageKey = 'publication-metrics-choice-v1';
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  if (!Object.prototype.hasOwnProperty.call(pages, path)) return;
  const [lang, pageKey, pageLabel] = pages[path];
  const inChinese = lang === 'zh';
  const text = (en, zh) => inChinese ? zh : en;
  const settings = document.getElementById('visit-settings');
  if (!settings || settings.dataset.ready) return;
  settings.dataset.ready = 'yes';
  const controls = document.getElementById('visit-controls');
  const status = document.getElementById('visit-choice');
  const toggle = document.getElementById('visit-toggle');
  const banner = document.getElementById('visit-prompt');
  const more = document.getElementById('visit-about');
  if (more) more.addEventListener('click', () => { settings.open = true; });
  const browserOptOut = () => navigator.globalPrivacyControl === true ||
    [navigator.doNotTrack, window.doNotTrack].some(v => v === '1' || v === 'yes');
  // Never report development servers, downloaded HTML, embeds, prerenders or automated QA.
  if (location.origin !== site || window.top !== window.self || navigator.webdriver ||
      /(?:bot\b|crawler|spider|headlesschrome|lighthouse|pagespeed)/i.test(navigator.userAgent || '')) return;
  if (new URLSearchParams(location.search).get('stats') === 'off') {
    status.textContent = text('Counting is off for this page.', '本页统计已关闭。');
    return;
  }
  let choice = null;
  let storageOK = true;
  let sent = false;
  let allowed = false;
  function syncChoice() {
    try { choice = localStorage.getItem(storageKey); } catch { storageOK = false; }
    const blocked = browserOptOut() || !storageOK;
    allowed = !blocked && (choice === 'on' || (!askFirst && choice === null));
    controls.hidden = blocked;
    if (banner) banner.hidden = blocked || choice !== null || !askFirst;
    status.textContent = blocked
      ? text('Off in this browser.', '当前浏览器已停用统计。')
      : allowed ? text('Counting is on in this browser.', '当前浏览器已开启统计。')
      : text('Counting is off in this browser.', '当前浏览器已关闭统计。');
    toggle.textContent = allowed
      ? text('Turn off analytics', '关闭访问统计')
      : text('Allow analytics', '允许访问统计');
  }
  // Reduce the referrer to one of these labels. Unknown origins stay anonymous.
  function source() {
    if (!document.referrer) return 'Direct or unknown';
    try {
      const url = new URL(document.referrer);
      if (url.origin === site) return 'Internal';
      if (!/^https?:$/.test(url.protocol)) return 'Other';
      const hosts = {
        'scholar.google.com':'Google Scholar', 'scholar.google.com.hk':'Google Scholar',
        'scholar.google.co.uk':'Google Scholar', 'scholar.google.de':'Google Scholar',
        'xueshu.baidu.com':'Baidu Scholar', 'baidu.com':'Baidu',
        'google.com':'Google', 'google.co.uk':'Google', 'google.com.hk':'Google',
        'bing.com':'Bing', 'duckduckgo.com':'DuckDuckGo', 'canyam.com':'Canyam',
        'scholarmate.com':'ScholarMate', 'zenodo.org':'Zenodo', 'github.com':'GitHub',
        'orcid.org':'ORCID', 'researchgate.net':'ResearchGate', 'openalex.org':'OpenAlex',
        'semanticscholar.org':'Semantic Scholar', 'chatgpt.com':'ChatGPT',
        'perplexity.ai':'Perplexity', 'sciencedirect.com':'ScienceDirect',
        'sagepub.com':'Sage'
      };
      for (const [domain, label] of Object.entries(hosts)) {
        if (url.hostname === domain || url.hostname.endsWith('.' + domain)) return label;
      }
      return 'Other';
    } catch { return 'Other'; }
  }
  // GoatCounter's browser endpoint. Nothing is read from the clipboard, form inputs,
  // search parameters, fragments or raw event text to build the measurement.
  function hit(name, title, referrer, event = false) {
    if (!allowed || browserOptOut() || typeof window.fetch !== 'function') return;
    const q = new URLSearchParams({p:name, t:title, r:referrer, rnd:Math.random().toString(36).slice(2,9)});
    if (event) { q.set('e','1'); q.set('ns','1'); }
    try {
      void window.fetch(endpoint + '?' + q.toString(), {
        method:'GET', mode:'no-cors', credentials:'omit', referrerPolicy:'no-referrer',
        cache:'no-store', keepalive:true, redirect:'error'
      }).catch(() => {});
    } catch {}
  }
  function visibleVisit() {
    if (sent || !allowed || browserOptOut() || document.prerendering || document.visibilityState !== 'visible') return;
    sent = true;
    const label = pageLabel + ' · ' + lang.toUpperCase();
    // One visit, deduplicated by the service. Loads are separate events, never added to visits.
    hit(path, label, source());
    hit('load/' + pageKey + '/' + lang, 'Page load · ' + label, site + path, true);
  }
  function decide(yes) {
    try { localStorage.setItem(storageKey, yes ? 'on' : 'off'); } catch { storageOK = false; }
    const fromBanner = banner && !banner.hidden;
    syncChoice();
    if (fromBanner && banner.hidden) {
      const main = document.getElementById('main');
      if (main && typeof main.focus === 'function') {
        if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
        main.focus({preventScroll:true});
      }
    }
    visibleVisit();
  }
  toggle.addEventListener('click', () => decide(!allowed));
  if (banner) {
    document.getElementById('visit-yes').addEventListener('click', () => decide(true));
    document.getElementById('visit-no').addEventListener('click', () => decide(false));
  }
  window.addEventListener('storage', e => {
    if (e.key === null || e.key === storageKey) { syncChoice(); visibleVisit(); }
  });
  window.addEventListener('pageshow', () => { syncChoice(); visibleVisit(); });
  document.addEventListener('visibilitychange', visibleVisit);
  document.addEventListener('prerenderingchange', visibleVisit);
  function action(a) {
    // A filter selection is one batch export; it is never attributed to each paper.
    if ((a.id === 'batch-bib' || a.id === 'batch-ris') && a.protocol === 'data:') {
      return [a.id.slice(6), 'selection'];
    }
    if (a.id === 'save' && a.protocol === 'blob:') {
      const match = /^([a-z0-9-]+)\.(bib|ris)$/.exec(a.download);
      if (match && Object.prototype.hasOwnProperty.call(pages, '/papers/' + match[1] + '.html')) {
        return [match[2], match[1]];
      }
      return null;
    }
    if (!a.href || a.protocol !== 'https:') return null;
    const target = new URL(a.href);
    if (target.username || target.password) return null;
    const key = target.origin + target.pathname;
    return Object.prototype.hasOwnProperty.call(links, key) ? links[key] : null;
  }
  function onLink(e) {
    if (!sent || !allowed || !e.isTrusted || e.defaultPrevented ||
        (e.type === 'click' ? e.button !== 0 : e.button !== 1)) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.hidden || a.getAttribute('aria-disabled') === 'true') return;
    const result = action(a);
    if (!result) return;
    const [kind, key] = result;
    // Dimension order remains constant across pages and releases.
    const from = pageKey === 'home' ? 'home' : 'paper';
    const tag = [kind,key,lang,from].join('/');
    hit(tag, kind.toUpperCase() + ' · ' + key + ' · ' + lang.toUpperCase() + ' · ' + from, site + path, true);
  }
  document.addEventListener('click', onLink, {passive:true});
  document.addEventListener('auxclick', onLink, {passive:true});
  syncChoice();
  visibleVisit();
})();
