// Fitgoal site analytics: pushes events to the GTM dataLayer. Map them to GA4 tags in Tag Manager.
(function () {
  var dl = (window.dataLayer = window.dataLayer || []);
  function track(name, params) {
    var e = { event: name };
    for (var k in params) if (params[k] != null && params[k] !== '') e[k] = params[k];
    dl.push(e);
  }

  // Declarative: any element with data-track="event_name" (plus data-store/data-cta/data-location).
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a,button');
    if (!a) return;
    var name = a.getAttribute('data-track');
    var href = a.getAttribute('href') || '';
    if (name) {
      track(name, { store: a.getAttribute('data-store'), cta: a.getAttribute('data-cta'), location: a.getAttribute('data-location'), link_url: href });
      return;
    }
    if (href.indexOf('mailto:') === 0) track('contact_click', { link_url: href.split('?')[0], location: 'page' });
    else if (/^https?:\/\//.test(href) && a.hostname !== location.hostname) track('outbound_click', { link_url: href, link_domain: a.hostname });
    else if (/^\/(privacy|terms|delete-account)\//.test(href)) track('legal_click', { link_url: href });
    else if (href.charAt(0) === '#' && href.length > 1) track('nav_click', { section: href.slice(1) });
  });

  // FAQ opens
  document.addEventListener('toggle', function (ev) {
    var d = ev.target;
    if (d.tagName === 'DETAILS' && d.open) {
      var q = d.querySelector('summary');
      track('faq_open', { question: q ? q.textContent.trim().slice(0, 100) : '' });
    }
  }, true);

  // Scroll depth (25/50/75/100)
  var hit = {};
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (h <= 0) return;
    var pct = Math.round(window.scrollY / h * 100);
    [25, 50, 75, 100].forEach(function (t) {
      if (pct >= t && !hit[t]) { hit[t] = 1; track('scroll_depth', { percent: t }); }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Section views (home page)
  var secs = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && secs.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { track('section_view', { section: en.target.id }); io.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    secs.forEach(function (s) { io.observe(s); });
  }
})();
