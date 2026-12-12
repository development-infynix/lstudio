/*
 * Conversion tracking for calls, WhatsApp, directions and bookings.
 * Fill in the IDs below, then run `npm run salon-pages` so the salon pages
 * pick up the same values (they inline this file).
 *
 *   GA4_ID     Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX"
 *   ADS_ID     Google Ads tag ID, e.g. "AW-123456789"
 *   ADS_LABELS conversion labels from Google Ads > Goals > Conversions
 *
 * With empty IDs nothing is loaded, but events still go to window.dataLayer
 * so Google Tag Manager can pick them up if it is added later.
 */
(function () {
  var GA4_ID = '';
  var ADS_ID = 'AW-17994581368'; // Atmosot x Infynix Growth Marketing
  var ADS_LABELS = {
    call: 'LRPtCNH4gcsdEPiKvoRD',       // Website - Call click
    whatsapp: 'gAJbCNT4gcsdEPiKvoRD',   // Website - WhatsApp click
    directions: '-ev_CNr4gcsdEPiKvoRD', // Website - Directions click
    booking: 'qzM3CNf4gcsdEPiKvoRD'     // Website - Booking form
  };

  if (window.__salonTrack) return;
  window.__salonTrack = true;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // Consent Mode v2: granted in India, denied by default where a consent
  // banner is legally required (EEA, UK, Switzerland).
  gtag('consent', 'default', {
    ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'
  });
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied',
    region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','NL','NO','PL','PT','RO','SK','SI','ES','SE','GB','CH']
  });

  var tagId = GA4_ID || ADS_ID;
  if (tagId) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(tagId);
    document.head.appendChild(s);
    gtag('js', new Date());
    if (GA4_ID) gtag('config', GA4_ID);
    if (ADS_ID) gtag('config', ADS_ID);
  }

  var GA4_EVENT = { call: 'click_to_call', whatsapp: 'whatsapp_click', directions: 'get_directions', booking: 'generate_lead' };
  var META_EVENT = { call: 'Contact', whatsapp: 'Contact', directions: 'FindLocation', booking: 'Lead' };
  var last = {};

  function salonFrom(el) {
    var host = el && el.closest ? el.closest('[data-salon]') : null;
    return (host && host.getAttribute('data-salon')) || document.body.getAttribute('data-salon') || 'website';
  }

  // type: call | whatsapp | directions | booking
  // done (optional) runs once the hits are sent, or after 800 ms at most.
  window.trackLead = function (type, salon, done) {
    var finished = false;
    function finish() { if (!finished && done) { finished = true; done(); } }
    var now = Date.now();
    if (last[type] && now - last[type] < 1500) { finish(); return; } // ignore double taps
    last[type] = now;
    if (done) setTimeout(finish, 800);
    var params = { salon: salon || 'website', page_path: location.pathname, transport_type: 'beacon' };
    window.dataLayer.push({ event: 'salon_' + type, salon: params.salon });
    gtag('event', GA4_EVENT[type], params);
    if (ADS_ID && ADS_LABELS[type]) {
      gtag('event', 'conversion', { send_to: ADS_ID + '/' + ADS_LABELS[type], transport_type: 'beacon', event_callback: finish });
    } else { setTimeout(finish, 0); }
    if (typeof window.fbq === 'function') window.fbq('track', META_EVENT[type], { content_name: params.salon });
  };

  function typeOf(href) {
    if (/^tel:/i.test(href)) return 'call';
    if (/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(href)) return 'whatsapp';
    if (/(google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl|goo\.gl\/maps)/i.test(href)) return 'directions';
    return null;
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.getAttribute('data-track') === 'none') return;
    var t = typeOf(a.getAttribute('href') || '');
    if (!t) return;
    // A link that replaces this page (WhatsApp/Maps in the same tab) can kill
    // the hit before it is sent, so hold the navigation until it is out.
    var sameTab = t !== 'call' && (a.target || '').toLowerCase() !== '_blank' &&
      !e.defaultPrevented && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0;
    if (sameTab) {
      e.preventDefault();
      var href = a.href;
      window.trackLead(t, salonFrom(a), function () { location.href = href; });
    } else {
      window.trackLead(t, salonFrom(a));
    }
  }, true);
})();
