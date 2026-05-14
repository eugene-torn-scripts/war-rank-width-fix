// ==UserScript==
// @name         War Rank Width Fix
// @namespace    https://github.com/eugene-torn-scripts/war-rank-width-fix
// @version      1.0.0
// @description  Forces the enemy-faction tab menu container to 370px on the ranked-war page (factions.php?step=your&type=1#/war/rank).
// @author       lannav
// @match        https://www.torn.com/factions.php*
// @grant        none
// @run-at       document-start
// @license      GPL-3.0-or-later
// ==/UserScript==

(function () {
    "use strict";

    const css = `.enemy-faction.left[class*="tabMenuCont"] { width: 370px !important; }`;

    const inject = () => {
        const style = document.createElement("style");
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
    };

    if (document.head || document.documentElement) {
        inject();
    } else {
        document.addEventListener("DOMContentLoaded", inject, { once: true });
    }
})();
