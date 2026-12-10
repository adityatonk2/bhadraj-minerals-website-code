/* ======================================================================
   PRODUCTS MEGA MENU
   Accessible tab switching kept independent from the global site bundle.
   ====================================================================== */

(function () {
    'use strict';

    function initProductMegaMenu() {
        const tabLists = document.querySelectorAll('.product-mega-tabs');

        tabLists.forEach(tabList => {
            if (tabList.dataset.tabsReady === 'true') return;

            const menu = tabList.closest('.mega-menu-products');
            const tabs = Array.from(tabList.querySelectorAll('[data-product-tab]'));
            const panels = Array.from(menu?.querySelectorAll('[data-product-panel]') || []);
            if (!tabs.length || !panels.length) return;

            tabList.dataset.tabsReady = 'true';

        function activateTab(tab, moveFocus) {
            const target = tab.dataset.productTab;

            tabs.forEach(item => {
                const active = item === tab;
                item.classList.toggle('active', active);
                item.setAttribute('aria-selected', active ? 'true' : 'false');
                item.tabIndex = active ? 0 : -1;
            });

            panels.forEach(panel => {
                const active = panel.dataset.productPanel === target;
                panel.classList.toggle('active', active);
                panel.hidden = !active;
            });

            if (moveFocus) tab.focus();
        }

            tabs.forEach((tab, index) => {
                tab.addEventListener('click', function () {
                    activateTab(tab, false);
                });

                tab.addEventListener('keydown', function (event) {
                    let nextIndex = null;

                    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                        nextIndex = (index + 1) % tabs.length;
                    }
                    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                        nextIndex = (index - 1 + tabs.length) % tabs.length;
                    }
                    if (event.key === 'Home') nextIndex = 0;
                    if (event.key === 'End') nextIndex = tabs.length - 1;
                    if (nextIndex === null) return;

                    event.preventDefault();
                    activateTab(tabs[nextIndex], true);
                });
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initProductMegaMenu, { once: true });
    } else {
        initProductMegaMenu();
    }
})();
