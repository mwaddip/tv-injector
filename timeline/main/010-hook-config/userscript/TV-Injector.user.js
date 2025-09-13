// ==UserScript==
// @name         TV Injector (PoC)
// @namespace    https://example.local/
// @version      0.0.010
// @description  Auto-inject default indicators into TradingView widgets (Proof of Concept).
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  const tag = '[TVI] v010';
  const log = (...a) => console.log(tag, ...a);

  function hook(ctx) {
    if (!ctx.TradingView || !ctx.TradingView.widget) return false;
    if (ctx.TradingView.__tviHooked) return true;
    const Original = ctx.TradingView.widget;
    ctx.TradingView.widget = function(config) {
      const before = Object.assign({}, config);
      const cfg = Object.assign({}, config);
      cfg.theme = cfg.theme || 'dark';
      cfg.interval = cfg.interval || '60';
      log('enhanced config', { before, after: { theme: cfg.theme, interval: cfg.interval } });
      const w = new Original(cfg);
      return w;
    };
    ctx.TradingView.__tviHooked = true;
    log('TradingView.widget hooked');
    return true;
  }

  const tryHook = () => hook(window);
  new MutationObserver(tryHook).observe(document, { subtree: true, childList: true });
  tryHook();
})();
