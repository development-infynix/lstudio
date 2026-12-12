// Small helpers shared by the salon landing pages of both salon sites
// (hairstudio and lstudio keep identical copies of this file).

// Google Maps turn-by-turn directions from the visitor's location.
export const dirUrl = (destination) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`;

// "Open now / Closed" text, filled in by STATUS_JS.
export const statusTag = (opens, closes) =>
  `<span class="status" data-opens="${opens}" data-closes="${closes}"></span>`;

// Fills every .status using India time (UTC+5:30), whatever the visitor's clock zone.
export const STATUS_JS = `(function(){var d=new Date(),m=(d.getUTCHours()*60+d.getUTCMinutes()+330)%1440;
function t(p){p=p.split(':');return{m:+p[0]*60+ +p[1],s:((+p[0]+11)%12+1)+(+p[1]?':'+p[1]:'')+(+p[0]<12?' AM':' PM')}}
document.querySelectorAll('.status').forEach(function(el){var o=t(el.dataset.opens),c=t(el.dataset.closes),open=m>=o.m&&m<c.m;
el.textContent=open?'Open now \\u00b7 until '+c.s:'Closed \\u00b7 opens '+o.s+(m>=c.m?' tomorrow':'');
el.className='status '+(open?'is-open':'is-closed');});})();`;

// Google Maps embed that loads only when it is about to scroll into view, so
// its ~400 KB of scripts never compete with the first paint.
export const lazyMap = (query, title) =>
  `<iframe class="map" data-src="https://www.google.com/maps?q=${encodeURIComponent(query)}&amp;output=embed" title="${title.replace(/"/g, '&quot;')}" referrerpolicy="no-referrer-when-downgrade"></iframe>`;

export const MAP_JS = `(function(){var f=document.querySelectorAll('iframe[data-src]');function go(e){e.src=e.dataset.src;e.removeAttribute('data-src')}
if(!('IntersectionObserver' in window)){f.forEach(go);return}
var o=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){go(x.target);o.unobserve(x.target)}})},{rootMargin:'200px'});
f.forEach(function(e){o.observe(e)})})();`;

// Google Fonts without blocking the first paint: text shows in the fallback
// font straight away and swaps when the brand font arrives.
export const fontLinks = (href) => `<link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="${href}" media="print" onload="this.media='all'" />
  <noscript><link rel="stylesheet" href="${href}" /></noscript>`;

// Hero image: an 800 px crop for phones, the wide image for larger screens.
export const heroPreload = (small, large) =>
  `<link rel="preload" as="image" href="${small}" media="(max-width: 760px)" fetchpriority="high" />
  <link rel="preload" as="image" href="${large}" media="(min-width: 761px)" fetchpriority="high" />`;

export const heroPicture = ({ small, large, alt, w, h }) => `<picture>
      <source media="(min-width: 761px)" srcset="${large}" />
      <img src="${small}" alt="${alt.replace(/"/g, '&quot;')}" width="${w}" height="${h}" fetchpriority="high" />
    </picture>`;
