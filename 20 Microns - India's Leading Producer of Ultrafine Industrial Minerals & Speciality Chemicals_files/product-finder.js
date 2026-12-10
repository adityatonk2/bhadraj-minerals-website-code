(function () {
    'use strict';

    function initProductFinder() {
        var dataNode = document.getElementById('productFinderData');
        var form = document.getElementById('productFinderForm');
        if (!dataNode || !form) return;

        var fallbackCatalog = {};
        try { fallbackCatalog = JSON.parse(dataNode.textContent || '{}'); } catch (error) { fallbackCatalog = {}; }

        var endpoint = 'api/product-finder.php';
        var industrySelect = document.getElementById('finderIndustry');
        var applicationSelect = document.getElementById('finderApplication');
        var productSelect = document.getElementById('finderProduct');
        var results = document.getElementById('fpResults');
        var loading = document.getElementById('fpLoading');
        var empty = document.getElementById('fpEmpty');
        var title = document.getElementById('fpResultsTitle');
        var count = document.getElementById('fpResultCount');
        var message = document.getElementById('fpFormMessage');
        var scrollPrev = document.getElementById('fpScrollPrev');
        var scrollNext = document.getElementById('fpScrollNext');
        var optionsRequestSequence = 0;
        var solutionsRequestSequence = 0;
        var customSelects = new Map();
        var initialResultsMarkup = results.innerHTML;
        var initialResultsTitle = title.textContent;
        var initialResultCount = count.textContent;

        function normalizeText(value) {
            return String(value || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase();
        }

        function closeCustomSelect(except) {
            customSelects.forEach(function (control) {
                if (control === except) return;
                control.root.classList.remove('is-open');
                control.root.classList.remove('opens-up');
                control.button.setAttribute('aria-expanded', 'false');
            });
        }

        function positionCustomSelect(control) {
            var triggerRect = control.button.getBoundingClientRect();
            var viewportHeight = window.innerHeight || document.documentElement.clientHeight;
            var spaceBelow = Math.max(110, viewportHeight - triggerRect.bottom - 14);
            var spaceAbove = Math.max(110, triggerRect.top - 14);
            var openUp = spaceBelow < 260 && spaceAbove > spaceBelow;
            control.root.classList.toggle('opens-up', openUp);
            control.menu.style.setProperty('--fp-menu-max-height', Math.min(320, openUp ? spaceAbove : spaceBelow) + 'px');
        }

        function filterCustomOptions(control, query) {
            var needle = normalizeText(query);
            var visible = 0;
            Array.from(control.options.children).forEach(function (item) {
                var matches = !needle || normalizeText(item.textContent).indexOf(needle) !== -1;
                item.hidden = !matches;
                if (matches) visible += 1;
            });
            control.noResults.hidden = visible !== 0;
        }

        function refreshCustomSelect(select) {
            var control = customSelects.get(select);
            if (!control) return;
            var selected = select.options[select.selectedIndex] || select.options[0];
            control.label.textContent = selected ? selected.textContent : '';
            control.button.disabled = select.disabled;
            control.root.classList.toggle('is-disabled', select.disabled);
            control.root.classList.toggle('has-value', Boolean(select.value));
            control.options.replaceChildren();
            control.search.value = '';
            control.noResults.hidden = true;

            Array.from(select.options).forEach(function (option, index) {
                var item = document.createElement('button');
                item.type = 'button';
                item.className = 'fp-custom-option';
                item.setAttribute('role', 'option');
                item.dataset.value = option.value;
                item.textContent = option.textContent;
                item.disabled = option.disabled;
                item.setAttribute('aria-selected', option.selected ? 'true' : 'false');
                if (index === 0 && option.value === '') item.classList.add('is-placeholder');
                if (option.selected) item.classList.add('is-selected');
                item.addEventListener('click', function () {
                    select.value = option.value;
                    select.dispatchEvent(new Event('change', { bubbles: true }));
                    refreshCustomSelect(select);
                    closeCustomSelect();
                    control.button.focus();
                });
                control.options.appendChild(item);
            });
            var searchableOptions = Array.from(select.options).filter(function (option) { return option.value; }).length;
            control.searchWrap.hidden = searchableOptions < 5;
        }

        function enhanceSelect(select) {
            if (!select || customSelects.has(select)) return;
            var root = document.createElement('div');
            root.className = 'fp-custom-select';
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'fp-custom-select__trigger';
            button.setAttribute('aria-haspopup', 'listbox');
            button.setAttribute('aria-expanded', 'false');
            var label = document.createElement('span');
            label.className = 'fp-custom-select__label';
            var caret = document.createElement('i');
            caret.className = 'fas fa-chevron-down';
            caret.setAttribute('aria-hidden', 'true');
            button.append(label, caret);
            var menu = document.createElement('div');
            menu.className = 'fp-custom-select__menu';
            var searchWrap = document.createElement('div');
            searchWrap.className = 'fp-custom-select__search-wrap';
            var searchIcon = document.createElement('i');
            searchIcon.className = 'fas fa-search';
            searchIcon.setAttribute('aria-hidden', 'true');
            var search = document.createElement('input');
            search.className = 'fp-custom-select__search';
            search.type = 'search';
            search.autocomplete = 'off';
            search.spellcheck = false;
            search.placeholder = 'Search options...';
            search.setAttribute('aria-label', 'Search ' + (select.getAttribute('aria-label') || 'options'));
            searchWrap.append(searchIcon, search);
            var options = document.createElement('div');
            options.className = 'fp-custom-select__options';
            options.setAttribute('role', 'listbox');
            options.setAttribute('aria-label', select.getAttribute('aria-label') || 'Select option');
            var noResults = document.createElement('p');
            noResults.className = 'fp-custom-select__empty';
            noResults.textContent = 'No matching options';
            noResults.hidden = true;
            menu.append(searchWrap, options, noResults);
            root.append(button, menu);
            select.classList.add('fp-native-select');
            select.insertAdjacentElement('afterend', root);
            var control = { root: root, button: button, label: label, menu: menu, searchWrap: searchWrap, search: search, options: options, noResults: noResults };
            customSelects.set(select, control);

            button.addEventListener('click', function () {
                if (button.disabled) return;
                var willOpen = !root.classList.contains('is-open');
                closeCustomSelect(control);
                root.classList.toggle('is-open', willOpen);
                button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
                if (willOpen) {
                    positionCustomSelect(control);
                    search.value = '';
                    filterCustomOptions(control, '');
                    if (!searchWrap.hidden) window.setTimeout(function () { search.focus(); }, 0);
                }
            });
            button.addEventListener('keydown', function (event) {
                if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
                event.preventDefault();
                root.classList.add('is-open');
                button.setAttribute('aria-expanded', 'true');
                positionCustomSelect(control);
                var available = Array.from(options.querySelectorAll('.fp-custom-option:not(:disabled):not([hidden])'));
                var target = event.key === 'ArrowUp' ? available[available.length - 1] : available[0];
                if (target) target.focus();
            });
            menu.addEventListener('keydown', function (event) {
                var available = Array.from(options.querySelectorAll('.fp-custom-option:not(:disabled):not([hidden])'));
                var index = available.indexOf(document.activeElement);
                if (event.key === 'Escape') {
                    event.preventDefault();
                    closeCustomSelect();
                    button.focus();
                } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    event.preventDefault();
                    if (!available.length) return;
                    var direction = event.key === 'ArrowDown' ? 1 : -1;
                    var next = index < 0
                        ? (direction > 0 ? 0 : available.length - 1)
                        : (index + direction + available.length) % available.length;
                    if (available[next]) available[next].focus();
                }
            });
            search.addEventListener('input', function () { filterCustomOptions(control, search.value); });
            refreshCustomSelect(select);
        }

        function replaceOptions(select, placeholder, options, includeAllLabel) {
            select.replaceChildren();
            var first = document.createElement('option');
            first.value = '';
            first.textContent = placeholder;
            select.appendChild(first);
            if (includeAllLabel && options.length > 0) {
                var all = document.createElement('option');
                all.value = '__all__';
                all.textContent = includeAllLabel;
                select.appendChild(all);
            }
            options.forEach(function (item) {
                var option = document.createElement('option');
                option.value = item.value;
                option.textContent = item.label;
                select.appendChild(option);
            });
            refreshCustomSelect(select);
        }

        function setSelectLoading(select, label) {
            replaceOptions(select, label, []);
            select.disabled = true;
            select.setAttribute('aria-busy', 'true');
            refreshCustomSelect(select);
        }

        function finishSelect(select, placeholder, items, allLabel) {
            replaceOptions(select, placeholder, items, allLabel);
            select.disabled = items.length === 0;
            select.removeAttribute('aria-busy');
            refreshCustomSelect(select);
        }

        function fetchStage(action, params) {
            var search = new URLSearchParams(Object.assign({ action: action }, params || {}));
            return fetch(endpoint + '?' + search.toString(), {
                method: 'GET',
                headers: { 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
                credentials: 'same-origin'
            }).then(function (response) {
                return response.json().then(function (payload) {
                    if (!response.ok || !payload.success) throw new Error(payload.message || 'Unable to load product finder data.');
                    return payload;
                });
            });
        }

        function fallbackIndustries() {
            return Object.keys(fallbackCatalog).map(function (slug) {
                return { value: slug, label: fallbackCatalog[slug].label };
            }).sort(function (a, b) { return a.label.localeCompare(b.label); });
        }

        function fallbackProducts(industrySlug) {
            var industry = fallbackCatalog[industrySlug];
            return industry && Array.isArray(industry.products) ? industry.products : [];
        }

        function fallbackSubApplications(industrySlug) {
            var industry = fallbackCatalog[industrySlug];
            if (industry && Array.isArray(industry.applications) && industry.applications.length) {
                return industry.applications.map(function (item) { return { value: item, label: item }; });
            }
            var seen = {};
            fallbackProducts(industrySlug).forEach(function (product) {
                (product.subApplications || []).forEach(function (item) { if (item) seen[item] = true; });
            });
            return Object.keys(seen).sort().map(function (item) { return { value: item, label: item }; });
        }

        function fallbackMatchingProducts(industrySlug, application) {
            return fallbackProducts(industrySlug).filter(function (product) {
                var requested = normalizeText(application);
                return application === '__all__' || (product.subApplications || []).some(function (item) {
                    return normalizeText(item) === requested;
                });
            });
        }

        function makeElement(tag, className, text) {
            var element = document.createElement(tag);
            if (className) element.className = className;
            if (typeof text === 'string') element.textContent = text;
            return element;
        }

        function createProductCard(product, index) {
            var card = makeElement('article', 'fp-product-card');
            card.style.setProperty('--fp-delay', (index * 0.055).toFixed(3) + 's');
            card.setAttribute('data-result-card', '');

            var link = makeElement('a', 'fp-product-link');
            link.href = product.url || 'products.php';
            var visual = makeElement('div', 'fp-product-visual');
            if (product.image) {
                var image = document.createElement('img');
                image.src = product.image;
                image.alt = (product.name || 'Mineral solution') + ' product solution';
                image.loading = 'lazy';
                image.decoding = 'async';
                visual.appendChild(image);
            } else {
                visual.setAttribute('data-no-image', '');
            }
            visual.appendChild(makeElement('span', 'fp-image-shade'));
            visual.appendChild(makeElement('span', 'fp-card-index', String(index + 1).padStart(2, '0')));
            var chip = makeElement('span', 'fp-featured-chip');
            chip.appendChild(makeElement('i', product.featured ? 'fas fa-star' : 'fas fa-flask'));
            chip.appendChild(document.createTextNode(product.featured ? ' Featured' : ' Recommended'));
            visual.appendChild(chip);

            var body = makeElement('div', 'fp-product-body');
            body.appendChild(makeElement('span', 'fp-product-family', product.family || 'Mineral Solution'));
            body.appendChild(makeElement('h4', '', product.name || 'Product Solution'));
            body.appendChild(makeElement('p', '', product.description || 'Performance-focused solution for demanding applications.'));
            var view = makeElement('span', 'fp-view-product', 'View Product ');
            view.appendChild(makeElement('i', 'fas fa-arrow-right'));
            body.appendChild(view);
            link.appendChild(visual);
            link.appendChild(body);
            card.appendChild(link);
            return card;
        }

        function updateScrollButtons() {
            if (!scrollPrev || !scrollNext) return;
            var hasOverflow = results.scrollWidth > results.clientWidth + 2;
            scrollPrev.disabled = !hasOverflow || results.scrollLeft <= 2;
            scrollNext.disabled = !hasOverflow || results.scrollLeft + results.clientWidth >= results.scrollWidth - 2;
            document.querySelector('.fp-scroll-controls').hidden = !hasOverflow;
        }

        function renderProducts(products, heading) {
            results.replaceChildren();
            products.forEach(function (product, index) { results.appendChild(createProductCard(product, index)); });
            title.textContent = heading || 'Recommended Solutions';
            count.textContent = products.length + (products.length === 1 ? ' Match' : ' Matches');
            results.hidden = products.length === 0;
            empty.hidden = products.length !== 0;
            results.scrollLeft = 0;
            window.requestAnimationFrame(updateScrollButtons);
        }

        function restoreInitialResults() {
            results.innerHTML = initialResultsMarkup;
            results.hidden = false;
            loading.hidden = true;
            empty.hidden = true;
            title.textContent = initialResultsTitle;
            count.textContent = initialResultCount;
            results.scrollLeft = 0;
            window.requestAnimationFrame(updateScrollButtons);
        }

        function showSearchingState() {
            results.hidden = true;
            empty.hidden = true;
            loading.hidden = false;
            title.textContent = 'Analysing Compatibility';
            count.textContent = 'Searching';
        }

        function loadSolutions(options) {
            options = options || {};
            if (!industrySelect.value) {
                restoreInitialResults();
                return Promise.resolve();
            }

            var sequence = ++solutionsRequestSequence;
            var application = applicationSelect.value || '__all__';
            var product = productSelect.value || '__all__';
            message.textContent = '';
            showSearchingState();

            return fetchStage('solutions', {
                industry: industrySelect.value,
                application: application,
                product: product
            }).then(function (payload) {
                if (sequence !== solutionsRequestSequence) return;
                var appOption = applicationSelect.options[applicationSelect.selectedIndex];
                var heading = appOption && appOption.value && appOption.value !== '__all__'
                    ? appOption.textContent + ' Solutions'
                    : (payload.industryLabel || 'Industry') + ' Solutions';
                loading.hidden = true;
                renderProducts(payload.items || [], heading);
                if (options.focusTitle) title.focus({ preventScroll: true });
            }).catch(function () {
                if (sequence !== solutionsRequestSequence) return;
                var products = fallbackMatchingProducts(industrySelect.value, application);
                if (product !== '__all__') products = products.filter(function (item) { return item.id === product; });
                loading.hidden = true;
                renderProducts(products, 'Recommended Solutions');
                message.textContent = 'Live search unavailable. Showing maintained matching solutions.';
            });
        }

        function loadIndustries() {
            setSelectLoading(industrySelect, 'Loading Industries...');
            fetchStage('industries').then(function (payload) {
                finishSelect(industrySelect, 'Select Industry', payload.items || []);
            }).catch(function () {
                finishSelect(industrySelect, 'Select Industry', fallbackIndustries());
                message.textContent = 'Live catalogue unavailable. Showing maintained product data.';
            });
        }

        industrySelect.addEventListener('change', function () {
            var sequence = ++optionsRequestSequence;
            solutionsRequestSequence += 1;
            message.textContent = '';
            setSelectLoading(applicationSelect, industrySelect.value ? 'Loading Sub Applications...' : 'Select Sub Application');
            setSelectLoading(productSelect, 'Select Product');
            if (!industrySelect.value) {
                restoreInitialResults();
                return;
            }

            loadSolutions();

            fetchStage('subapplications', { industry: industrySelect.value }).then(function (payload) {
                if (sequence !== optionsRequestSequence) return;
                finishSelect(applicationSelect, 'Select Sub Application', payload.items || []);
            }).catch(function () {
                if (sequence !== optionsRequestSequence) return;
                finishSelect(applicationSelect, 'Select Sub Application', fallbackSubApplications(industrySelect.value));
                message.textContent = 'Using maintained application data.';
            });
        });

        applicationSelect.addEventListener('change', function () {
            var sequence = ++optionsRequestSequence;
            message.textContent = '';
            setSelectLoading(productSelect, applicationSelect.value ? 'Loading Products...' : 'Select Product');
            loadSolutions();
            if (!applicationSelect.value) return;

            fetchStage('products', { industry: industrySelect.value, application: applicationSelect.value }).then(function (payload) {
                if (sequence !== optionsRequestSequence) return;
                finishSelect(productSelect, 'Select Product', payload.items || [], 'All Matching Products');
            }).catch(function () {
                if (sequence !== optionsRequestSequence) return;
                var products = fallbackMatchingProducts(industrySelect.value, applicationSelect.value).map(function (product) {
                    return { value: product.id, label: product.name };
                });
                finishSelect(productSelect, 'Select Product', products, 'All Matching Products');
                message.textContent = 'Using maintained product data.';
            });
        });

        productSelect.addEventListener('change', function () {
            message.textContent = '';
            loadSolutions();
        });

        [industrySelect, applicationSelect, productSelect].forEach(enhanceSelect);
        document.addEventListener('click', function (event) {
            if (!event.target.closest('.fp-custom-select')) closeCustomSelect();
        });
        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape') closeCustomSelect();
        });
        window.addEventListener('scroll', function () {
            customSelects.forEach(function (control) {
                if (control.root.classList.contains('is-open')) positionCustomSelect(control);
            });
        }, { passive: true });

        form.addEventListener('submit', function (event) {
            event.preventDefault();
            if (!industrySelect.value) {
                message.textContent = 'Please select an industry to find matching solutions.';
                industrySelect.focus();
                return;
            }
            loadSolutions({ focusTitle: true });
        });

        if (scrollPrev && scrollNext) {
            scrollPrev.addEventListener('click', function () { results.scrollBy({ left: -Math.max(260, results.clientWidth * 0.72), behavior: 'smooth' }); });
            scrollNext.addEventListener('click', function () { results.scrollBy({ left: Math.max(260, results.clientWidth * 0.72), behavior: 'smooth' }); });
            results.addEventListener('scroll', updateScrollButtons, { passive: true });
            window.addEventListener('resize', function () {
                updateScrollButtons();
                customSelects.forEach(function (control) {
                    if (control.root.classList.contains('is-open')) positionCustomSelect(control);
                });
            }, { passive: true });
        }

        title.setAttribute('tabindex', '-1');
        window.requestAnimationFrame(updateScrollButtons);
        loadIndustries();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initProductFinder, { once: true });
    else initProductFinder();
})();
