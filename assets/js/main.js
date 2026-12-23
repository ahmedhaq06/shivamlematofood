/* Shivam Lemato Food — interactions */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  const SF = window.ShivamFoods;
  if (!SF) return;

  const PRODUCTS = SF.PRODUCTS;
  const CATEGORIES = SF.CATEGORIES;
  const WHATSAPP_NUMBER = '919699183535';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function $(selector, context) {
    return (context || document).querySelector(selector);
  }

  function $$(selector, context) {
    return Array.from((context || document).querySelectorAll(selector));
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  /* ---------- Header, mobile nav, scrollspy ---------- */

  function initHeader() {
    const header = $('#site-header');
    const toggle = $('.nav-toggle');
    const mobileMenu = $('#mobile-menu');
    if (!header || !toggle || !mobileMenu) return;

    function setMenu(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mobileMenu.hidden = !open;
      header.classList.toggle('nav-open', open);
    }

    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('click', function (event) {
      if (!mobileMenu.hidden && !header.contains(event.target)) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && !mobileMenu.hidden) setMenu(false);
    });

    const navLinks = $$('.nav__link, .mobile-menu__link');
    const sectionIds = ['home', 'flavours', 'story', 'why', 'wholesale'];
    const sections = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    let ticking = false;

    function onScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);

      const probe = window.scrollY + header.offsetHeight + 120;
      let current = 'home';
      sections.forEach(function (section) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 6) {
        current = 'wholesale';
      }

      navLinks.forEach(function (link) {
        const href = link.getAttribute('href') || '';
        if (href.charAt(0) !== '#') return; // links to other pages keep their own state
        const active = href === '#' + current;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });

      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    }, { passive: true });

    onScroll();
  }

  /* ---------- Hero packet artwork ---------- */

  function initHeroArt() {
    $$('[data-packet]').forEach(function (slot) {
      const product = SF.getProduct(slot.dataset.packet);
      if (!product) return;
      const heroProduct = product.heroPhoto
        ? Object.assign({}, product, { photo: product.heroPhoto, photoW: product.heroPhotoW })
        : product;
      slot.classList.toggle('has-photo', !!heroProduct.photo);
      slot.innerHTML = SF.productArt(heroProduct, { priceBadge: slot.dataset.price !== 'off', eager: true });
    });
  }

  /* ---------- Flavour ticker ---------- */

  function initTicker() {
    const track = $('#ticker-track');
    if (!track) return;
    const items = PRODUCTS.map(function (product) {
      return '<span class="ticker__item"><svg class="icon icon--fill" aria-hidden="true"><use href="#i-spark"/></svg>' + escapeHTML(product.name) + '</span>';
    }).join('');
    track.innerHTML = '<div class="ticker__group">' + items + '</div><div class="ticker__group" aria-hidden="true">' + items + '</div>';
  }

  /* ---------- Product listing: filters + search ---------- */

  function initProducts() {
    const grid = $('#product-grid');
    const filterWrap = $('#product-filters');
    const searchInput = $('#product-search');
    const clearSearchBtn = $('#search-clear');
    const countEl = $('#product-count');
    const emptyState = $('#empty-state');
    const emptyReset = $('#empty-reset');
    if (!grid || !filterWrap || !searchInput) return;

    let activeFilter = 'all';
    let query = '';
    let searchTimer = null;

    grid.innerHTML = PRODUCTS.map(function (product, index) {
      const category = SF.categoryLabel(product.category);
      const haystack = [
        product.name, product.fullName, product.typeLabel, product.description,
        product.colourName, category
      ].join(' ').toLowerCase();
      const sfStamp = product.sf
        ? '<span class="sf-stamp" title="SF range" aria-label="SF range">SF</span>'
        : '';
      const packChip = product.pack
        ? '<span class="meta-chip">' + escapeHTML(product.pack) + ' pack</span>'
        : '<span class="meta-chip meta-chip--ask">Pack size on ask</span>';
      const priceChip = product.price != null
        ? '<span class="meta-chip meta-chip--price">MRP ₹' + escapeHTML(product.price) + '</span>'
        : '<span class="meta-chip meta-chip--ask">MRP on ask</span>';

      return '<article class="product-card reveal' + (product.photo ? ' product-card--photo' : '') + '" data-id="' + product.id + '" data-category="' + product.category + '" data-haystack="' + escapeHTML(haystack) + '" style="--card-bg:' + product.palette.cardBg + ';--card-bg2:' + product.palette.cardBg2 + ';--tag-ink:' + product.palette.tagInk + ';--delay:' + (Math.min(index, 5) * 55) + 'ms">'
        + '<div class="product-card__art">'
        + '<span class="product-card__tag">' + escapeHTML(category) + '</span>'
        + '<button class="product-card__art-btn" type="button" data-open-product="' + product.id + '" aria-label="View details for ' + escapeHTML(product.fullName) + '">'
        + SF.productArt(product)
        + '</button>'
        + '</div>'
        + '<div class="product-card__body">'
        + '<div class="product-card__title-row"><h3>' + escapeHTML(product.name) + '</h3>' + sfStamp + '</div>'
        + '<p class="product-card__type">' + escapeHTML(product.typeLabel) + '</p>'
        + '<p class="product-card__desc">' + escapeHTML(product.description) + '</p>'
        + '<div class="product-card__meta">' + packChip + priceChip + '</div>'
        + '<button class="product-card__cta" type="button" data-open-product="' + product.id + '" aria-label="View details for ' + escapeHTML(product.fullName) + '"><span>View details</span><span class="product-card__cta-icon"><svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg></span></button>'
        + '</div>'
        + '</article>';
    }).join('');

    filterWrap.innerHTML = CATEGORIES.map(function (category) {
      const count = category.id === 'all'
        ? PRODUCTS.length
        : PRODUCTS.filter(function (product) { return product.category === category.id; }).length;
      const active = category.id === 'all';
      return '<button class="filter' + (active ? ' is-active' : '') + '" type="button" data-filter="' + category.id + '" aria-pressed="' + active + '" aria-label="' + escapeHTML(category.label) + ', ' + count + ' flavours">'
        + escapeHTML(category.label) + ' <span aria-hidden="true">' + count + '</span></button>';
    }).join('');

    const cards = $$('.product-card', grid);

    function updateCount(visibleCount) {
      const trimmed = searchInput.value.trim();
      const category = SF.categoryLabel(activeFilter);
      let text;

      if (activeFilter === 'all' && !trimmed) {
        text = 'Showing all ' + PRODUCTS.length + ' flavours';
      } else if (activeFilter === 'all') {
        text = 'Showing ' + visibleCount + ' of ' + PRODUCTS.length + ' flavours for “' + trimmed + '”';
      } else if (trimmed) {
        text = 'Showing ' + visibleCount + ' in ' + category + ' for “' + trimmed + '”';
      } else {
        text = 'Showing ' + visibleCount + ' flavour' + (visibleCount === 1 ? '' : 's') + ' in ' + category;
      }
      countEl.textContent = text;
    }

    function applyFilters() {
      let visibleCount = 0;
      cards.forEach(function (card) {
        const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
        const matchesQuery = !query || card.dataset.haystack.indexOf(query) !== -1;
        const show = matchesCategory && matchesQuery;
        card.hidden = !show;
        if (show) {
          card.classList.add('is-visible');
          visibleCount += 1;
        }
      });

      updateCount(visibleCount);
      grid.hidden = visibleCount === 0;
      emptyState.hidden = visibleCount !== 0;
      clearSearchBtn.hidden = searchInput.value.length === 0;
    }

    filterWrap.addEventListener('click', function (event) {
      const button = event.target.closest('.filter');
      if (!button) return;
      activeFilter = button.dataset.filter;
      $$('.filter', filterWrap).forEach(function (item) {
        const on = item === button;
        item.classList.toggle('is-active', on);
        item.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
    });

    searchInput.addEventListener('input', function () {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(function () {
        query = searchInput.value.trim().toLowerCase();
        applyFilters();
      }, 100);
    });

    searchInput.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && searchInput.value) {
        searchInput.value = '';
        query = '';
        applyFilters();
      }
    });

    clearSearchBtn.addEventListener('click', function () {
      searchInput.value = '';
      query = '';
      applyFilters();
      searchInput.focus();
    });

    emptyReset.addEventListener('click', function () {
      activeFilter = 'all';
      searchInput.value = '';
      query = '';
      $$('.filter', filterWrap).forEach(function (item) {
        const on = item.dataset.filter === 'all';
        item.classList.toggle('is-active', on);
        item.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
      const firstCardButton = $('.product-card__art-btn', grid);
      if (firstCardButton) firstCardButton.focus();
    });
  }

  /* ---------- Scroll reveal ---------- */

  let revealObserver = null;

  function initReveal() {
    const elements = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      elements.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    elements.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- Product detail modal ---------- */

  function initModal() {
    const modal = $('#product-modal');
    const dialog = $('.modal__dialog', modal);
    const grid = $('#product-grid');
    if (!modal || !dialog || !grid) return;

    const art = $('#modal-art');
    const categoryEl = $('#modal-category');
    const titleEl = $('#modal-title');
    const typeEl = $('#modal-type');
    const descEl = $('#modal-desc');
    const specsEl = $('#modal-specs');
    const whatsappLink = $('#modal-whatsapp');
    const whatsappLabel = $('#modal-whatsapp-label');
    const closeBtn = $('.modal__close', modal);

    let lastFocused = null;
    let closeTimer = null;
    let footerOpenTimer = null;

    function openModal(id) {
      const product = SF.getProduct(id);
      if (!product) return;
      window.clearTimeout(closeTimer);

      const fullName = product.fullName || product.name;
      categoryEl.textContent = SF.categoryLabel(product.category) + (product.sf ? ' • SF range' : '');
      titleEl.textContent = fullName;
      typeEl.textContent = product.typeLabel;
      descEl.textContent = product.description;

      const specs = [
        ['Pack size', product.pack || 'On enquiry'],
        ['MRP', product.price != null ? '₹' + product.price : 'On enquiry'],
        ['Shelf life', '5 months from packaging'],
        ['Pack colour', product.colourName],
        ['Shape / format', product.shape || 'On enquiry'],
        ['Ingredients / base', product.ingredients || 'On enquiry']
      ];
      specsEl.innerHTML = specs.map(function (spec) {
        const muted = spec[1] === 'On enquiry' ? ' class="is-muted"' : '';
        return '<div class="spec"><dt>' + escapeHTML(spec[0]) + '</dt><dd' + muted + '>' + escapeHTML(spec[1]) + '</dd></div>';
      }).join('');

      const message = 'Namaste Shivam Lemato Food! I\'d like to know more about ' + fullName
        + (product.pack ? ' (' + product.pack + ' pack)' : '')
        + '. Could you share the details and wholesale rates?';
      whatsappLink.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
      whatsappLabel.textContent = 'Ask about ' + product.name;

      art.style.setProperty('--modal-bg', product.palette.cardBg);
      art.style.setProperty('--modal-bg2', product.palette.cardBg2);
      art.innerHTML = SF.productArt(product);

      lastFocused = document.activeElement;
      modal.hidden = false;
      document.body.classList.add('modal-open');
      window.requestAnimationFrame(function () {
        modal.classList.add('is-open');
        if (closeBtn) closeBtn.focus({ preventScroll: true });
      });
    }

    function closeModal() {
      if (modal.hidden) return;
      window.clearTimeout(closeTimer);
      modal.classList.remove('is-open');
      closeTimer = window.setTimeout(function () {
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        if (lastFocused && document.contains(lastFocused)) {
          lastFocused.focus({ preventScroll: true });
        }
      }, reduceMotion.matches ? 0 : 160);
    }

    grid.addEventListener('click', function (event) {
      const trigger = event.target.closest('[data-open-product]');
      if (!trigger) return;
      openModal(trigger.dataset.openProduct);
    });

    $$('[data-close-modal]', modal).forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (event) {
      if (modal.hidden) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusable = $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    // Footer "Popular flavours" links jump to the shelf and open that flavour.
    $$('[data-footer-product]').forEach(function (link) {
      link.addEventListener('click', function (event) {
        event.preventDefault();
        const id = link.dataset.footerProduct;
        const shelf = $('#flavours');
        if (shelf) shelf.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
        window.clearTimeout(footerOpenTimer);
        footerOpenTimer = window.setTimeout(function () { openModal(id); }, reduceMotion.matches ? 0 : 520);
      });
    });
  }

  /* ---------- Wholesale enquiry form (opens WhatsApp) ---------- */

  function initForm() {
    const form = $('#enquiry-form');
    if (!form) return;

    const nameField = $('#eq-name');
    const cityField = $('#eq-city');
    const phoneField = $('#eq-phone');
    const businessField = $('#eq-business');
    const interestField = $('#eq-interest');
    const messageField = $('#eq-message');
    const honeypot = $('#eq-website');
    const status = $('#form-status');

    function errorFor(field) {
      return document.getElementById(field.id + '-error');
    }

    function setError(field, message) {
      const error = errorFor(field);
      field.setAttribute('aria-invalid', 'true');
      const wrapper = field.closest('.field');
      if (wrapper) wrapper.classList.add('has-error');
      if (error) {
        error.textContent = message;
        error.hidden = false;
      }
    }

    function clearError(field) {
      const error = errorFor(field);
      field.removeAttribute('aria-invalid');
      const wrapper = field.closest('.field');
      if (wrapper) wrapper.classList.remove('has-error');
      if (error) error.hidden = true;
    }

    function normalisePhone(raw) {
      let digits = String(raw).replace(/\D/g, '');
      if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
      if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
      return digits;
    }

    [nameField, cityField, phoneField].forEach(function (field) {
      field.addEventListener('input', function () { clearError(field); });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.hidden = true;
      status.replaceChildren();
      if (honeypot && honeypot.value) return;

      let firstInvalid = null;

      const name = nameField.value.trim();
      if (name.length < 2) {
        setError(nameField, 'Please tell us your name.');
        firstInvalid = firstInvalid || nameField;
      } else {
        clearError(nameField);
      }

      const city = cityField.value.trim();
      if (city.length < 2) {
        setError(cityField, 'Please tell us your city or district.');
        firstInvalid = firstInvalid || cityField;
      } else {
        clearError(cityField);
      }

      const phone = normalisePhone(phoneField.value);
      if (!/^[6-9]\d{9}$/.test(phone)) {
        setError(phoneField, 'Enter a valid 10-digit Indian mobile number.');
        firstInvalid = firstInvalid || phoneField;
      } else {
        clearError(phoneField);
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const lines = [
        'Namaste Shivam Lemato Food! I would like to make a wholesale enquiry.',
        '',
        'Name: ' + name,
        businessField.value.trim() ? 'Shop / Business: ' + businessField.value.trim() : null,
        'City / District: ' + city,
        'Phone: +91 ' + phone,
        'Interested in: ' + interestField.value,
        messageField.value.trim() ? 'Message: ' + messageField.value.trim() : null
      ].filter(Boolean);

      const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

      const lead = document.createElement('span');
      lead.textContent = 'Opening WhatsApp with your message ready to send. ';
      const fallback = document.createElement('a');
      fallback.href = url;
      fallback.target = '_blank';
      fallback.rel = 'noopener';
      fallback.textContent = 'If WhatsApp does not open, tap here.';
      status.append(lead, fallback);
      status.hidden = false;

      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- Footer year ---------- */

  function initFooter() {
    const year = $('#year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initHeader();
  initHeroArt();
  initTicker();
  initProducts();
  initModal();
  initForm();
  initFooter();
  initReveal();
})();
