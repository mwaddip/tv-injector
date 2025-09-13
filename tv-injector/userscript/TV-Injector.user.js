// ==UserScript==
// @name         TV Injector (PoC)
// @namespace    https://example.local/
// @version      0.0.020
// @description  Auto-inject default indicators into TradingView widgets (Proof of Concept).
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  const tag = '[TVI] v020';
  const log = (...a) => console.log(tag, ...a);

  const DEFAULTS = {
    interval: '60',
    theme: 'dark',
    studies: [
      { type: 'Relative Strength Index', inputs: { length: 14 } },
      { type: 'Moving Average Exponential', inputs: { length: 21 } },
      { type: 'Moving Average Exponential', inputs: { length: 55 } },
      { type: 'Moving Average Exponential', inputs: { length: 89 } },
      { type: 'Moving Average Exponential', inputs: { length: 200 } },
    ],
  };

  function attachPostInit(widget) {
    try {
      widget.onChartReady(() => {
        const chart = widget.activeChart && widget.activeChart();
        if (!chart) return;
        log('chart ready, adding defaults…');
        DEFAULTS.studies.forEach(s => {
          try {
            chart.createStudy(s.type, false, false, s.inputs || {});
            log('study requested', s.type, s.inputs || {});
          } catch (e) {
            console.warn(tag, 'createStudy failed for', s.type, e);
          }
        });
      });
    } catch (e) {
      console.warn(tag, 'attachPostInit failed', e);
    }
  }

  function hook(ctx) {
    if (!ctx.TradingView || !ctx.TradingView.widget) return false;
    if (ctx.TradingView.__tviHookedV020) return true;
    const Original = ctx.TradingView.widget;
    ctx.TradingView.widget = function(config) {
      const before = Object.assign({}, config);
      const cfg = Object.assign({}, config);
      cfg.theme = cfg.theme || DEFAULTS.theme;
      cfg.interval = cfg.interval || DEFAULTS.interval;
      const w = new Original(cfg);
      attachPostInit(w);
      log('constructed widget; config', { before, after: { theme: cfg.theme, interval: cfg.interval } });
      return w;
    };
    ctx.TradingView.__tviHookedV020 = true;
    log('TradingView.widget hooked');
    return true;
  }

  const tryHook = () => hook(window);
  new MutationObserver(tryHook).observe(document, { subtree: true, childList: true });
  tryHook();
})();
