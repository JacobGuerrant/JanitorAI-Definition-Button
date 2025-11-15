// ==UserScript==
// @name         JanitorAI API Button
// @namespace    http://tampermonkey.net/
// @version      2025-11-15
// @description  JannyAI API button
// @author       J
// @match        https://janitorai.com/characters/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=janitorai.com
// @grant        GM_openInTab
// ==/UserScript==

(function() {
    'use strict';

    const targetDiv = ('.css-3f016y')
    const observer = new MutationObserver(() => {
        const target = document.querySelector(targetDiv)
        if (target) insertButton(target);
    })
    observer.observe(document.body, { childList: true, subtree: true})

    function insertButton(target) {
        if (target.querySelector('#tm-added-button')) return
        const charBtn = document.createElement('button')
        charBtn.id = 'tm-added-button'
        charBtn.textContent = 'Open JannyAI Page'

        charBtn.style.backgroundColor = '#3a3f47'
        charBtn.style.color = '#ffffff'
        charBtn.style.border = '1px solid #4a4f57'
        charBtn.style.borderRadius = '6px'
        charBtn.style.padding = '4px 12px'
        charBtn.style.fontWeight = '500'
        charBtn.style.marginLeft = '8px'
        charBtn.style.cursor = 'pointer'
        charBtn.style.display = 'inline-flex'
        charBtn.style.alignItems = 'center'
        charBtn.style.justifyContent = 'center'
        charBtn.style.height = '28px'
        charBtn.style.transition = 'background-color 0.15s ease'

        charBtn.addEventListener('mouseenter', () => {
            charBtn.style.backgroundColor = '#32363c'
        })

        charBtn.addEventListener('mouseleave', () => {
            charBtn.style.backgroundColor = '#3a3f47';
        })

        charBtn.addEventListener('click', () => {
            getURL()
        })

        target.appendChild(charBtn)
    }

    function getURL() {
        const dbURL = "https://jannyai.com/characters/"
        const charIDGet = location.href
        const charID = charIDGet.slice(33)
        const dbCharURL = dbURL.concat(charID)
        GM_openInTab(dbCharURL, { active: true })
    }
})();

