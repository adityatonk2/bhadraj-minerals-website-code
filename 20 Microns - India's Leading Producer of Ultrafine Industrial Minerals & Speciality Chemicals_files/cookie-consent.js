(function () {
    'use strict';

    var storageKey = 'micron_cookie_consent_v1';
    var cookieName = 'micron_cookie_consent';
    var root;
    var preferencesButton;

    function readConsent() {
        try {
            var saved = window.localStorage.getItem(storageKey);
            return saved ? JSON.parse(saved) : null;
        } catch (error) {
            return null;
        }
    }

    function persistConsent(preferences) {
        var value = JSON.stringify({
            essential: true,
            analytics: Boolean(preferences.analytics),
            marketing: Boolean(preferences.marketing),
            updatedAt: new Date().toISOString()
        });
        try { window.localStorage.setItem(storageKey, value); } catch (error) {}
        document.cookie = cookieName + '=set; Path=/; Max-Age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
        document.documentElement.dataset.cookieConsent = preferences.analytics || preferences.marketing ? 'custom' : 'essential';
        window.dispatchEvent(new CustomEvent('micron:cookie-consent', { detail: JSON.parse(value) }));
        hidePanel();
    }

    function showPanel(customize) {
        root.classList.toggle('is-customizing', Boolean(customize));
        root.classList.add('is-visible');
        root.setAttribute('aria-hidden', 'false');
        preferencesButton.classList.remove('is-visible');
        window.setTimeout(function () {
            var focusTarget = root.querySelector(customize ? '#cookieAnalytics' : '.cookie-consent__accept');
            if (focusTarget) focusTarget.focus({ preventScroll: true });
        }, 40);
    }

    function hidePanel() {
        root.classList.remove('is-visible', 'is-customizing');
        root.setAttribute('aria-hidden', 'true');
        preferencesButton.classList.add('is-visible');
    }

    function buildUi() {
        root = document.createElement('section');
        root.className = 'cookie-consent';
        root.id = 'cookieConsent';
        root.setAttribute('role', 'dialog');
        root.setAttribute('aria-modal', 'false');
        root.setAttribute('aria-labelledby', 'cookieConsentTitle');
        root.setAttribute('aria-hidden', 'true');
        root.innerHTML = '<div class="cookie-consent__panel">' +
            '<div class="cookie-consent__head"><span class="cookie-consent__icon" aria-hidden="true"><i class="fas fa-cookie-bite"></i></span>' +
            '<div><h2 id="cookieConsentTitle">Your privacy, your choice</h2><p>We use essential cookies to keep this website working. With your permission, optional cookies help us understand usage and improve your experience. <a href="privacy-policy.php">Privacy policy</a></p></div></div>' +
            '<div class="cookie-consent__choices" id="cookieChoices">' +
            '<div class="cookie-consent__choice"><div><strong>Essential</strong><small>Required for security and core site functions</small></div><label class="cookie-consent__switch"><input type="checkbox" checked disabled aria-label="Essential cookies always enabled"><span></span></label></div>' +
            '<div class="cookie-consent__choice"><div><strong>Analytics</strong><small>Helps us improve pages and navigation</small></div><label class="cookie-consent__switch"><input id="cookieAnalytics" type="checkbox"><span></span></label></div>' +
            '<div class="cookie-consent__choice"><div><strong>Marketing</strong><small>Allows relevant campaign measurement</small></div><label class="cookie-consent__switch"><input id="cookieMarketing" type="checkbox"><span></span></label></div>' +
            '</div><div class="cookie-consent__actions">' +
            '<button type="button" class="cookie-consent__button cookie-consent__reject">Essential only</button>' +
            '<button type="button" class="cookie-consent__button cookie-consent__customize">Customize</button>' +
            '<button type="button" class="cookie-consent__button cookie-consent__button--primary cookie-consent__accept">Accept all cookies</button>' +
            '<button type="button" class="cookie-consent__button cookie-consent__button--primary cookie-consent__save">Save preferences</button>' +
            '</div></div>';
        // Fixed UI belongs in the body. Appending it directly to <html> can
        // make Chromium calculate the bottom edge against the document rather
        // than the visible viewport on long pages.
        document.body.appendChild(root);

        preferencesButton = document.createElement('button');
        preferencesButton.type = 'button';
        preferencesButton.className = 'cookie-preferences-button';
        preferencesButton.setAttribute('aria-label', 'Open cookie preferences');
        preferencesButton.innerHTML = '<i class="fas fa-cookie-bite" aria-hidden="true"></i>';
        document.body.appendChild(preferencesButton);

        root.querySelector('.cookie-consent__accept').addEventListener('click', function () { persistConsent({ analytics: true, marketing: true }); });
        root.querySelector('.cookie-consent__reject').addEventListener('click', function () { persistConsent({ analytics: false, marketing: false }); });
        root.querySelector('.cookie-consent__customize').addEventListener('click', function () { showPanel(true); });
        root.querySelector('.cookie-consent__save').addEventListener('click', function () {
            persistConsent({ analytics: document.getElementById('cookieAnalytics').checked, marketing: document.getElementById('cookieMarketing').checked });
        });
        preferencesButton.addEventListener('click', function () {
            var saved = readConsent() || {};
            document.getElementById('cookieAnalytics').checked = Boolean(saved.analytics);
            document.getElementById('cookieMarketing').checked = Boolean(saved.marketing);
            showPanel(true);
        });

        var saved = readConsent();
        if (saved) {
            document.documentElement.dataset.cookieConsent = saved.analytics || saved.marketing ? 'custom' : 'essential';
            preferencesButton.classList.add('is-visible');
        } else {
            window.setTimeout(function () { showPanel(false); }, 450);
        }

    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildUi, { once: true });
    else buildUi();
})();
