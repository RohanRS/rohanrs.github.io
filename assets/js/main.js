(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919422432707';
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function trackWhatsAppClick(location) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'whatsapp_click', {
        event_category: 'engagement',
        event_label: location
      });
    }
  }

  // Smooth fade-in on page load & graceful fade-out on cross-page navigation
  function initPageTransitions() {
    if (prefersReducedMotion) return;

    // Modern browsers handle cross-document transitions natively via @view-transition
    if ('onpagereveal' in window) return;

    document.body.classList.add('page-entering');
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        document.body.classList.remove('page-entering');
      });
    });

    // Reset if restored from browser back/forward cache
    window.addEventListener('pageshow', function () {
      document.body.classList.remove('page-leaving', 'page-entering');
    });

    // Intercept internal HTML page links (e.g. index.html <-> gallery.html)
    document.addEventListener('click', function (event) {
      var link = event.target.closest('a[href]');
      if (!link) return;
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        link.target === '_blank' ||
        link.hasAttribute('download')
      ) {
        return;
      }

      var rawHref = link.getAttribute('href') || '';
      if (
        rawHref.indexOf('#') === 0 ||
        rawHref.indexOf('mailto:') === 0 ||
        rawHref.indexOf('tel:') === 0 ||
        rawHref.indexOf('javascript:') === 0
      ) {
        return;
      }

      var dest;
      try {
        dest = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }

      if (dest.origin !== window.location.origin) return;
      if (
        dest.pathname === window.location.pathname &&
        dest.search === window.location.search
      ) {
        return;
      }

      event.preventDefault();
      document.body.classList.add('page-leaving');
      window.setTimeout(function () {
        window.location.href = dest.href;
      }, 220);
    });
  }

  // Top scroll progress bar + sticky navbar polish
  function initScrollChrome() {
    var progressBar = document.getElementById('scrollProgress');
    var navbar = document.querySelector('.site-navbar');

    function update() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollTop > 40);
      }
      if (progressBar) {
        var docHeight =
          document.documentElement.scrollHeight -
          document.documentElement.clientHeight;
        var pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = pct.toFixed(2) + '%';
      }
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
  }

  // Seasonal announcement banner + matching Hero CTA wording
  function updateSeasonBanner() {
    var banner = document.getElementById('seasonBanner');
    var month = new Date().getMonth(); // 0 = Jan, 11 = Dec
    var ctaText = 'Order on WhatsApp';

    if (month >= 2 && month <= 5) {
      if (banner) banner.textContent = 'Mango Season LIVE \u2022 Limited Stock';
      ctaText = 'Order on WhatsApp';
    } else if (month === 0 || month === 1) {
      if (banner) banner.textContent = 'Season Starting Soon \u2022 Pre-Book Now';
      ctaText = 'Pre-Book Next Harvest';
    } else {
      if (banner) banner.textContent = 'Off-Season \u2022 Enquire for Mar\u2013Jun Harvest';
      ctaText = 'Enquire for Next Season';
    }

    var seasonCtas = document.querySelectorAll('[data-season-cta]');
    seasonCtas.forEach(function (el) {
      el.textContent = ctaText;
    });
  }

  // Dynamic copyright year
  function updateFooterYear() {
    var yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  // Track WhatsApp link clicks without inline onclick handlers
  function bindWhatsAppTracking() {
    var links = document.querySelectorAll('[data-wa-location]');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        trackWhatsAppClick(link.getAttribute('data-wa-location') || 'unknown');
      });
    });
  }

  // Contact form validation & properly encoded WhatsApp redirect
  function bindContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var nameInput = document.getElementById('cname');
    var phoneInput = document.getElementById('cphone');
    var msgInput = document.getElementById('cmsg');
    var statusEl = document.getElementById('formStatus');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = nameInput.value.trim();
      var phone = phoneInput.value.trim();
      var msg = msgInput.value.trim();

      var valid = true;

      if (!name) {
        nameInput.classList.add('is-invalid');
        valid = false;
      } else {
        nameInput.classList.remove('is-invalid');
      }

      var phoneDigits = phone.replace(/\D/g, '');
      if (phone && phoneDigits.length < 7) {
        phoneInput.classList.add('is-invalid');
        valid = false;
      } else {
        phoneInput.classList.remove('is-invalid');
      }

      if (!valid) {
        if (statusEl) {
          statusEl.textContent = 'Please check the highlighted fields before sending.';
          statusEl.className = 'small text-danger mt-2 mb-0';
        }
        return;
      }

      var messageText = [
        'Hi, I want to enquire about Alphonso mangoes.',
        '',
        'Name: ' + name,
        'Phone: ' + (phone || 'Not provided'),
        'Message: ' + (msg || 'Enquiry about Alphonso mangoes')
      ].join('\n');

      var url =
        'https://wa.me/' +
        WHATSAPP_NUMBER +
        '?text=' +
        encodeURIComponent(messageText);

      trackWhatsAppClick('contact_form');
      if (statusEl) {
        statusEl.textContent = 'Opening WhatsApp with your enquiry\u2026';
        statusEl.className = 'small text-success mt-2 mb-0';
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });

    [nameInput, phoneInput].forEach(function (input) {
      input.addEventListener('input', function () {
        input.classList.remove('is-invalid');
      });
    });
  }

  // Staggered scroll-triggered fade-up animation
  function initScrollReveal() {
    var items = document.querySelectorAll('.fade-up');
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    // Automatically stagger sibling cards inside the same row
    items.forEach(function (el) {
      var parent = el.parentElement;
      if (parent && (parent.classList.contains('row') || parent.classList.contains('trust-grid'))) {
        var siblings = Array.prototype.slice.call(parent.children);
        var idx = siblings.indexOf(el);
        if (idx > 0 && idx < 6) {
          el.style.setProperty('--reveal-delay', (idx * 0.08).toFixed(2) + 's');
        }
      }
    });

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Collapse mobile navbar menu after tapping a link; wait before scrolling to same-page anchors
  function bindMobileNavClose() {
    var menuEl = document.getElementById('menu');
    if (!menuEl || !window.bootstrap) return;

    var navbar = document.querySelector('.site-navbar');
    var navLinks = menuEl.querySelectorAll('.nav-link');

    navLinks.forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (!menuEl.classList.contains('show')) return;

        var href = link.getAttribute('href') || '';
        var isSamePageHash = href.indexOf('#') === 0 && href.length > 1;
        var target = isSamePageHash ? document.querySelector(href) : null;
        var instance = window.bootstrap.Collapse.getOrCreateInstance(menuEl);

        if (target) {
          event.preventDefault();
          menuEl.addEventListener(
            'hidden.bs.collapse',
            function () {
              var offset = (navbar ? navbar.getBoundingClientRect().height : 64) + 12;
              var top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
              window.scrollTo({
                top: top,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
              });
              if (window.history && window.history.replaceState) {
                window.history.replaceState(null, '', href);
              }
            },
            { once: true }
          );
        }

        instance.hide();
      });
    });
  }

  // Subtle active nav link tracking on home page scroll
  function initSectionSpy() {
    var sections = document.querySelectorAll('main section[id]');
    if (!sections.length || !('IntersectionObserver' in window)) return;

    var navLinks = document.querySelectorAll('.site-navbar .nav-link[href^="#"]');
    if (!navLinks.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            var href = link.getAttribute('href');
            link.classList.toggle('active', href === '#' + id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  // Gallery category filter & accessible lightbox with smooth transitions + swipe
  function initGallery() {
    var grid = document.getElementById('galleryGrid');
    if (!grid) return;

    var filterButtons = document.querySelectorAll('[data-filter]');
    var items = Array.prototype.slice.call(grid.querySelectorAll('.gallery-item'));
    var countEl = document.getElementById('galleryCount');

    var lightbox = document.getElementById('galleryLightbox');
    var lbImg = document.getElementById('lightboxImg');
    var lbCaption = document.getElementById('lightboxCaption');
    var lbCounter = document.getElementById('lightboxCounter');
    var lbClose = document.getElementById('lightboxClose');
    var lbPrev = document.getElementById('lightboxPrev');
    var lbNext = document.getElementById('lightboxNext');

    var visibleCards = [];
    var currentIndex = 0;
    var lastFocused = null;
    var touchStartX = 0;

    function refreshVisibleCards() {
      visibleCards = items
        .filter(function (item) {
          return !item.classList.contains('is-hidden');
        })
        .map(function (item) {
          return item.querySelector('.gallery-grid-card');
        })
        .filter(Boolean);

      if (countEl) {
        countEl.textContent =
          'Showing ' + visibleCards.length + ' photo' + (visibleCards.length === 1 ? '' : 's');
      }
    }

    function applyFilter(filter, instant) {
      filterButtons.forEach(function (btn) {
        var active = btn.getAttribute('data-filter') === filter;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      function swapVisibility() {
        items.forEach(function (item) {
          var cat = item.getAttribute('data-category');
          var show = filter === 'all' || cat === filter;
          item.classList.toggle('is-hidden', !show);
          item.classList.remove('is-filtering-out');
        });
        refreshVisibleCards();
      }

      if (instant || prefersReducedMotion) {
        swapVisibility();
        return;
      }

      items.forEach(function (item) {
        if (!item.classList.contains('is-hidden')) {
          item.classList.add('is-filtering-out');
        }
      });

      window.setTimeout(swapVisibility, 160);
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') || 'all', false);
      });
    });

    function showLightboxAt(index, animateSwap) {
      if (!lightbox || !visibleCards.length) return;
      currentIndex = (index + visibleCards.length) % visibleCards.length;
      var card = visibleCards[currentIndex];
      var src = card.getAttribute('data-full') || '';
      var caption = card.getAttribute('data-caption') || '';
      var stage = card.getAttribute('data-stage') || '';
      var img = card.querySelector('img');

      function apply() {
        lbImg.src = src;
        lbImg.alt = img ? img.alt : caption;
        lbCaption.textContent = stage ? stage + ' \u2014 ' + caption : caption;
        lbCounter.textContent = currentIndex + 1 + ' / ' + visibleCards.length;
        lbImg.classList.remove('is-swapping');
      }

      if (animateSwap && !prefersReducedMotion) {
        lbImg.classList.add('is-swapping');
        window.setTimeout(apply, 140);
      } else {
        apply();
      }
    }

    function openLightbox(card) {
      if (!lightbox) return;
      refreshVisibleCards();
      var idx = visibleCards.indexOf(card);
      if (idx === -1) return;
      lastFocused = document.activeElement;
      showLightboxAt(idx, false);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox || !lightbox.classList.contains('is-open')) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    items.forEach(function (item) {
      var card = item.querySelector('.gallery-grid-card');
      if (card) {
        card.addEventListener('click', function () {
          openLightbox(card);
        });
      }
    });

    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener('click', function () {
        showLightboxAt(currentIndex - 1, true);
      });
    }
    if (lbNext) {
      lbNext.addEventListener('click', function () {
        showLightboxAt(currentIndex + 1, true);
      });
    }

    if (lightbox) {
      lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) closeLightbox();
      });

      // Touch swipe support on mobile
      lightbox.addEventListener(
        'touchstart',
        function (event) {
          if (event.changedTouches.length) {
            touchStartX = event.changedTouches[0].clientX;
          }
        },
        { passive: true }
      );

      lightbox.addEventListener(
        'touchend',
        function (event) {
          if (!event.changedTouches.length) return;
          var dx = event.changedTouches[0].clientX - touchStartX;
          if (Math.abs(dx) > 50) {
            if (dx < 0) showLightboxAt(currentIndex + 1, true);
            else showLightboxAt(currentIndex - 1, true);
          }
        },
        { passive: true }
      );
    }

    document.addEventListener('keydown', function (event) {
      if (!lightbox || !lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      else if (event.key === 'ArrowLeft') showLightboxAt(currentIndex - 1, true);
      else if (event.key === 'ArrowRight') showLightboxAt(currentIndex + 1, true);
    });

    var initialFilter = 'all';
    if (window.URLSearchParams) {
      var param = new URLSearchParams(window.location.search).get('filter');
      var allowed = ['all', 'flowering', 'farm', 'processing', 'ripening', 'packaging'];
      if (param && allowed.indexOf(param) !== -1) {
        initialFilter = param;
      }
    }
    applyFilter(initialFilter, true);
  }

  // Trust card "i" info popovers (click/tap toggle, outside click & Escape close)
  function initTrustInfo() {
    var cards = document.querySelectorAll('.trust-card');
    if (!cards.length) return;

    function closeAll(exceptCard) {
      cards.forEach(function (card) {
        if (card === exceptCard) return;
        card.classList.remove('is-info-open');
        var btn = card.querySelector('.trust-info-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }

    cards.forEach(function (card) {
      var btn = card.querySelector('.trust-info-btn');
      if (!btn) return;
      btn.addEventListener('click', function (event) {
        event.stopPropagation();
        var willOpen = !card.classList.contains('is-info-open');
        closeAll(willOpen ? card : null);
        card.classList.toggle('is-info-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', function (event) {
      if (!event.target.closest('.trust-card')) {
        closeAll(null);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeAll(null);
      }
    });
  }

  // Hash-routed Farm Stories reader modal (blog.html)
  function initStoryReader() {
    var reader = document.getElementById('storyReader');
    if (!reader) return;

    var triggers = document.querySelectorAll('[data-story-open]');
    var templates = document.querySelectorAll('template[data-story-id]');
    var storyMap = {};
    var storyOrder = [];

    templates.forEach(function (tpl) {
      var id = tpl.getAttribute('data-story-id');
      if (id) {
        storyMap[id] = tpl;
        storyOrder.push(id);
      }
    });

    var heroImg = document.getElementById('readerHero');
    var tagEl = document.getElementById('readerTag');
    var titleEl = document.getElementById('readerTitle');
    var metaEl = document.getElementById('readerMeta');
    var contentEl = document.getElementById('readerContent');
    var closeBtn = document.getElementById('readerClose');
    var copyBtn = document.getElementById('readerCopyLink');
    var prevBtn = document.getElementById('readerPrev');
    var nextBtn = document.getElementById('readerNext');
    var waBtn = document.getElementById('readerWaCta');

    var activeId = null;
    var lastFocused = null;
    var openedFromHome = false;

    if (window.URLSearchParams) {
      openedFromHome = new URLSearchParams(window.location.search).get('from') === 'home';
    }

    function returnToHomeIfNeeded() {
      if (!openedFromHome) return false;
      var hasSameOriginHomeReferrer = false;
      if (document.referrer) {
        try {
          var ref = new URL(document.referrer);
          hasSameOriginHomeReferrer =
            ref.origin === window.location.origin &&
            (ref.pathname === '/' || ref.pathname.endsWith('/index.html'));
        } catch (err) {
          hasSameOriginHomeReferrer = false;
        }
      }
      if (hasSameOriginHomeReferrer && window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = 'index.html#stories';
      }
      return true;
    }

    function renderStory(id, pushHash) {
      var tpl = storyMap[id];
      if (!tpl) return;
      activeId = id;

      heroImg.src = tpl.getAttribute('data-image') || '';
      heroImg.alt = tpl.getAttribute('data-alt') || '';
      heroImg.classList.toggle('pos-portrait', tpl.getAttribute('data-portrait') === 'true');
      tagEl.textContent = tpl.getAttribute('data-tag') || 'Farm Story';
      titleEl.textContent = tpl.getAttribute('data-title') || '';
      metaEl.textContent = tpl.getAttribute('data-meta') || '';

      contentEl.innerHTML = '';
      contentEl.appendChild(tpl.content.cloneNode(true));

      if (waBtn) {
        var msg = 'Hi Sachin, I just read "' + (tpl.getAttribute('data-title') || '') + '" and have a question about Alphonso mangoes.';
        waBtn.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
      }

      if (copyBtn) {
        copyBtn.textContent = 'Copy Share Link';
      }

      var idx = storyOrder.indexOf(id);
      if (prevBtn) {
        var prevIdx = (idx - 1 + storyOrder.length) % storyOrder.length;
        prevBtn.setAttribute('data-target-story', storyOrder[prevIdx]);
      }
      if (nextBtn) {
        var nextIdx = (idx + 1) % storyOrder.length;
        nextBtn.setAttribute('data-target-story', storyOrder[nextIdx]);
      }

      if (pushHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + id);
      }

      reader.scrollTop = 0;
    }

    function openStory(id, pushHash) {
      if (!storyMap[id]) return;
      if (!reader.classList.contains('is-open')) {
        lastFocused = document.activeElement;
      }
      renderStory(id, pushHash);
      reader.classList.add('is-open');
      reader.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeReader() {
      if (!reader.classList.contains('is-open')) return;
      if (returnToHomeIfNeeded()) return;
      reader.classList.remove('is-open');
      reader.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      activeId = null;
      if (window.history && window.history.replaceState && window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        openStory(btn.getAttribute('data-story-open'), true);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeReader);
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        renderStory(prevBtn.getAttribute('data-target-story'), true);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        renderStory(nextBtn.getAttribute('data-target-story'), true);
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!activeId) return;
        var shareUrl = window.location.origin + window.location.pathname + '#' + activeId;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(
            function () {
              copyBtn.textContent = 'Link Copied!';
              window.setTimeout(function () {
                copyBtn.textContent = 'Copy Share Link';
              }, 2000);
            },
            function () {
              copyBtn.textContent = 'Copy URL from address bar';
            }
          );
        } else {
          copyBtn.textContent = 'Copy URL from address bar';
        }
      });
    }

    reader.addEventListener('click', function (event) {
      if (event.target === reader) closeReader();
    });

    document.addEventListener('keydown', function (event) {
      if (!reader.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeReader();
    });

    window.addEventListener('hashchange', function () {
      var hashId = (window.location.hash || '').replace(/^#/, '');
      if (hashId && storyMap[hashId]) {
        openStory(hashId, false);
      } else if (!hashId && reader.classList.contains('is-open')) {
        closeReader();
      }
    });

    // Open story immediately when landing on blog.html#<slug>
    var initialHash = (window.location.hash || '').replace(/^#/, '');
    if (initialHash && storyMap[initialHash]) {
      openStory(initialHash, false);
    }
  }

  document.documentElement.classList.add('js-ready');
  initPageTransitions();
  initScrollChrome();
  updateSeasonBanner();
  updateFooterYear();
  bindWhatsAppTracking();
  bindContactForm();
  initScrollReveal();
  bindMobileNavClose();
  initSectionSpy();
  initTrustInfo();
  initGallery();
  initStoryReader();
})();
