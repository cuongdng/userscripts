// ==UserScript==
// @name         Prevent Video Auto-Pause on Tab Outfocus
// @namespace    https://github.com/cuongdng/userscripts
// @version      1.0.0
// @description  Prevents websites from pausing videos when switching tabs or unfocusing the window
// @author       cuongdng
// @homepageURL  https://github.com/cuongdng/userscripts
// @downloadURL  https://raw.githubusercontent.com/cuongdng/userscripts/main/scripts/prevent-video-auto-pause.user.js
// @updateURL    https://raw.githubusercontent.com/cuongdng/userscripts/main/scripts/prevent-video-auto-pause.user.js
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // 1. Always report the tab as visible
    Object.defineProperty(Document.prototype, 'hidden', {
        get: () => false,
        configurable: true
    });

    Object.defineProperty(Document.prototype, 'visibilityState', {
        get: () => 'visible',
        configurable: true
    });

    // 2. Always report the document as focused
    Document.prototype.hasFocus = () => true;

    // 3. Block visibilitychange events in the capture phase
    for (const eventName of ['visibilitychange', 'webkitvisibilitychange']) {
        window.addEventListener(eventName, (e) => {
            e.stopImmediatePropagation();
        }, true);
    }

    // 4. Block blur only for window/document (keeps form inputs working normally)
    window.addEventListener('blur', (e) => {
        if (e.target === window || e.target === document) {
            e.stopImmediatePropagation();
        }
    }, true);
})();
