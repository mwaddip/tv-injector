// ==UserScript==
// @name         TV Injector (PoC)
// @namespace    https://example.local/
// @version      0.0.000
// @description  Auto-inject default indicators into TradingView widgets (Proof of Concept).
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  const tag = '[TVI] v000';
  const log = (...a) => console.log(tag, ...a);
  log('stub loaded');
  const hasTV = () => !!(window.TradingView && window.TradingView.widget);
  const ping = () => log('TradingView present?', hasTV());
  document.addEventListener('DOMContentLoaded', ping);
  setTimeout(ping, 1000);
})();
