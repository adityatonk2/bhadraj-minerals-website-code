(function () {
    'use strict';

    var select = document.getElementById('siteLanguage');
    var status = document.getElementById('siteTranslationStatus');
    var mount = document.getElementById('googleTranslateElement');
    if (!select || !status || !mount) return;

    var storageKey = 'siteLanguage';
    var defaultLanguage = 'en';
    var widgetLanguageMap = { 'pt-BR': 'pt' };
    var pendingLanguage = defaultLanguage;
    var activeLanguage = defaultLanguage;
    var widgetReady = false;
    var loadFailed = false;

    function suppressGoogleBanner() {
        document.documentElement.style.setProperty('margin-top', '0px', 'important');
        if (document.body) {
            document.body.style.setProperty('top', '0px', 'important');
            document.body.style.setProperty('margin-top', '0px', 'important');
        }

        document.querySelectorAll(
            'iframe.goog-te-banner-frame, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd, body > .skiptranslate'
        ).forEach(function (banner) {
            banner.style.setProperty('display', 'none', 'important');
            banner.style.setProperty('visibility', 'hidden', 'important');
            banner.setAttribute('aria-hidden', 'true');
        });
    }

    function supportedLanguage(value) {
        return Array.prototype.some.call(select.options, function (option) {
            return option.value === value && !option.disabled;
        });
    }

    function widgetLanguage(value) {
        return widgetLanguageMap[value] || value;
    }

    function readSavedLanguage() {
        try {
            var saved = localStorage.getItem(storageKey) || defaultLanguage;
            return supportedLanguage(saved) ? saved : defaultLanguage;
        } catch (error) {
            return defaultLanguage;
        }
    }

    function saveLanguage(value) {
        try { localStorage.setItem(storageKey, value); } catch (error) {}
    }

    function writeTranslationCookie(value, expires, path, domain) {
        var secure = window.location.protocol === 'https:' ? '; Secure' : '';
        var cookie = 'googtrans=' + value + '; Path=' + path + '; SameSite=Lax; Expires=' + expires + secure;
        if (domain) cookie += '; Domain=' + domain;
        document.cookie = cookie;
    }

    function clearTranslationCookies() {
        var expired = 'Thu, 01 Jan 1970 00:00:00 GMT';
        var hostname = window.location.hostname;
        var pathParts = window.location.pathname.split('/').filter(Boolean);
        var paths = ['/'];
        if (pathParts.length > 1) paths.push('/' + pathParts[0] + '/');

        var domains = [''];
        if (hostname && hostname !== 'localhost' && hostname.indexOf('.') !== -1) {
            domains.push(hostname, '.' + hostname);
            var labels = hostname.split('.');
            if (labels.length > 2) {
                var parentDomain = labels.slice(-2).join('.');
                domains.push(parentDomain, '.' + parentDomain);
            }
        }

        paths.forEach(function (path) {
            domains.forEach(function (domain) {
                writeTranslationCookie('', expired, path, domain);
            });
        });
    }

    function setTranslationCookie(value) {
        writeTranslationCookie(
            '/en/' + widgetLanguage(value),
            'Fri, 31 Dec 2038 23:59:59 GMT',
            '/',
            ''
        );
    }

    function findWidgetSelect() {
        return mount.querySelector('.goog-te-combo') || document.querySelector('.goog-te-combo');
    }

    function applyLanguage(value, reloadIfNeeded) {
        if (!supportedLanguage(value)) value = defaultLanguage;

        var previousLanguage = activeLanguage;
        pendingLanguage = value;
        activeLanguage = value;
        select.value = value;
        saveLanguage(value);
        document.documentElement.lang = value;

        if (value === defaultLanguage) {
            var wasTranslated = previousLanguage !== defaultLanguage ||
                document.documentElement.classList.contains('translated-ltr') ||
                document.documentElement.classList.contains('translated-rtl');
            clearTranslationCookies();
            status.textContent = wasTranslated ? 'Restoring English…' : '';
            if (reloadIfNeeded && wasTranslated) {
                window.location.reload();
            }
            return;
        }

        var combo = findWidgetSelect();
        if (!widgetReady || !combo) {
            status.textContent = loadFailed ? 'Translation is temporarily unavailable.' : 'Loading translation…';
            return;
        }

        var target = widgetLanguage(value);
        setTranslationCookie(value);

        if (combo.value !== target) {
            combo.value = target;
            combo.dispatchEvent(new Event('change', { bubbles: true }));
            window.setTimeout(suppressGoogleBanner, 0);
            window.setTimeout(suppressGoogleBanner, 250);
            window.setTimeout(suppressGoogleBanner, 1000);
        } else if (reloadIfNeeded && !document.documentElement.classList.contains('translated-ltr') && !document.documentElement.classList.contains('translated-rtl')) {
            window.location.reload();
            return;
        }

        status.textContent = '';
    }

    function waitForWidget(attempt) {
        var combo = findWidgetSelect();
        if (combo) {
            widgetReady = true;
            status.textContent = '';
            applyLanguage(pendingLanguage, false);
            return;
        }

        if (attempt >= 60) {
            loadFailed = true;
            status.textContent = 'Translation is temporarily unavailable.';
            return;
        }

        window.setTimeout(function () { waitForWidget(attempt + 1); }, 100);
    }

    window.micronGoogleTranslateInit = function () {
        if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) {
            loadFailed = true;
            status.textContent = 'Translation is temporarily unavailable.';
            return;
        }

        new window.google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'af,ar,zh-CN,fr,gu,hi,ms,pt,ru,es,sw,th,vi',
            autoDisplay: false
        }, 'googleTranslateElement');

        waitForWidget(0);
    };

    select.addEventListener('change', function () {
        applyLanguage(select.value, true);
    });

    suppressGoogleBanner();
    var bannerObserver = new MutationObserver(suppressGoogleBanner);
    bannerObserver.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    pendingLanguage = readSavedLanguage();
    activeLanguage = pendingLanguage;
    select.value = pendingLanguage;
    document.documentElement.lang = pendingLanguage;
    if (pendingLanguage !== defaultLanguage) {
        setTranslationCookie(pendingLanguage);
    } else {
        clearTranslationCookies();
    }
    status.textContent = 'Loading translation…';

    var script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=micronGoogleTranslateInit';
    script.async = true;
    script.onerror = function () {
        loadFailed = true;
        status.textContent = 'Translation is temporarily unavailable.';
    };
    document.head.appendChild(script);
})();
