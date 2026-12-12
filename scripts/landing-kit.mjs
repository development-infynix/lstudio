// Conversion helpers shared by the salon landing pages of both salon sites
// (hairstudio and lstudio keep identical copies of this file).
//  - "How to get here" block: directions from the visitor's location, road
//    distances from nearby towns (Google Maps figures), map.
//  - Live "Open now / Closed" badge in India time.
//  - Per-service WhatsApp booking links.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Google Maps directions. Without an origin, Maps starts from the visitor's location.
export const dirUrl = (destination, origin) =>
  `https://www.google.com/maps/dir/?api=1${origin ? `&origin=${encodeURIComponent(origin)}` : ''}` +
  `&destination=${encodeURIComponent(destination)}&travelmode=driving`;

export const statusTag = (opens, closes) =>
  `<span class="status" data-opens="${opens}" data-closes="${closes}"></span>`;

// Fills every .status badge using India time (UTC+5:30), whatever the visitor's clock zone.
export const STATUS_JS = `(function(){var d=new Date(),m=(d.getUTCHours()*60+d.getUTCMinutes()+330)%1440;
function t(p){p=p.split(':');return{m:+p[0]*60+ +p[1],s:((+p[0]+11)%12+1)+(+p[1]?':'+p[1]:'')+(+p[0]<12?' AM':' PM')}}
document.querySelectorAll('.status').forEach(function(el){var o=t(el.dataset.opens),c=t(el.dataset.closes),open=m>=o.m&&m<c.m;
el.textContent=open?'Open now \\u00b7 closes '+c.s:'Closed now \\u00b7 opens '+o.s+(m>=c.m?' tomorrow':'');
el.className='status '+(open?'is-open':'is-closed');});})();`;

export const KIT_CSS = `
.status{display:inline-block;font-size:.78rem;font-weight:600;letter-spacing:.3px;padding:3px 11px;border-radius:999px;margin-left:6px;vertical-align:middle;line-height:1.6}
.status:empty{display:none}.status.is-open{background:#1f7a4d;color:#fff}.status.is-closed{background:#8a3a2a;color:#fff}
.btn.line{background:transparent;color:inherit;border:1px solid currentColor}
.btn.wa{background:#1f7a4d;color:#fff}
.arrive{background:#fff;border-left:3px solid #c49a6c;padding:14px 18px;margin:0 0 6px}
.routes{margin-top:8px}.routes th{text-align:left;font-size:.7rem;letter-spacing:2px;text-transform:uppercase;color:#8a6436;padding:10px 16px;border-bottom:1px solid rgba(17,17,17,.1);font-weight:600}
.routes td:nth-child(2){text-align:left;font-weight:400;color:#555;white-space:nowrap}.routes td a{color:#8a6436;text-decoration:none}
.routes td:first-child small{display:none}
.card a.book{display:inline-block;margin-top:12px;font-weight:600;color:#8a6436;text-decoration:none;font-size:.9rem}
@media(max-width:760px){.routes th:nth-child(2),.routes td:nth-child(2){display:none}.routes td:first-child small{display:block}}
`;

/**
 * @param {object} o
 * @param {string} o.destination  Business name + address Google resolves to the listing
 * @param {string} o.arrive       Short, factual arrival note
 * @param {string} o.address
 * @param {string} o.phone        E.164
 * @param {string} o.embed        Map iframe URL
 * @param {string} o.mapTitle
 * @param {Array<[string,string,number,number]>} o.routes  [label, origin query, km, minutes]
 */
export function gettingHere(o) {
  const rows = o.routes
    .map(([label, origin, km, min]) => `<tr><td>${esc(label)}<small class="note"> ${km} km &middot; ~${min} min</small></td><td>${km} km &middot; about ${min} min</td><td><a href="${dirUrl(o.destination, origin)}" target="_blank" rel="noopener">Route &rarr;</a></td></tr>`)
    .join('\n          ');
  return `
    <section class="section split" id="directions" style="padding-top:0">
      <div>
        <h2>How to get here</h2>
        <p class="arrive">${esc(o.arrive)}</p>
        <p class="lead" style="margin-top:12px">${esc(o.address)}</p>
        <div class="btns" style="margin:18px 0 26px">
          <a class="btn dark" href="${dirUrl(o.destination)}" target="_blank" rel="noopener">Directions from my location</a>
          <a class="btn line" href="tel:${o.phone}">Call if you need help finding us</a>
        </div>
        <table class="routes">
          <thead><tr><th>Coming from</th><th>By road</th><th></th></tr></thead>
          <tbody>
          ${rows}
          </tbody>
        </table>
        <p class="note">Road distances and typical drive times from Google Maps. Allow extra time at peak hours.</p>
      </div>
      <iframe class="map" title="${esc(o.mapTitle)}" src="${o.embed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </section>`;
}

// WhatsApp link that names the service, so the salon knows what to book.
export const bookLink = (phone, salonName, service) =>
  `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${salonName}, I would like to book: ${service}.`)}`;
