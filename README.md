# Userscripts

A personal collection of Tampermonkey / Violentmonkey userscripts.

## Prerequisites

Install a userscript manager browser extension:

- [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Edge, Firefox, Safari)
- [Violentmonkey](https://violentmonkey.github.io/) (Chrome, Edge, Firefox)

## Scripts

| Script | Description | Install |
| --- | --- | --- |
| [prevent-video-auto-pause.user.js](scripts/prevent-video-auto-pause.user.js) | Prevents websites from auto-pausing videos when switching tabs or unfocusing the window. | [Install](https://raw.githubusercontent.com/cuongdng/userscripts/main/scripts/prevent-video-auto-pause.user.js) |

---

## Script Details

### Prevent Video Auto-Pause on Tab Outfocus

- **File:** [`scripts/prevent-video-auto-pause.user.js`](scripts/prevent-video-auto-pause.user.js)
- **What it does:**
  - Overrides `Document.prototype.hidden` (`false`) and `Document.prototype.visibilityState` (`'visible'`).
  - Overrides `Document.prototype.hasFocus` to always return `true`.
  - Stops `visibilitychange` and `webkitvisibilitychange` events in the capture phase.
  - Stops `blur` events targeting `window` or `document` (while leaving form inputs unaffected).

#### Running on Specific Websites Only

By default, the script matches all websites (`// @match *://*/*`). To restrict it to specific sites:

1. **Edit `@match` in the script metadata:**
   ```javascript
   // @match        *://*.youtube.com/*
   // @match        *://*.twitch.tv/*
   ```
2. **Or configure in Tampermonkey UI:**
   Open **Tampermonkey Dashboard** → select the script → **Settings** tab → **Includes/Excludes** → add your domains under **User matches** (and uncheck **Original matches**).

> **Note:** Some browsers (e.g., Chrome/Edge) also apply built-in background-tab throttling or power-saving features that may pause background media independently of JavaScript.
