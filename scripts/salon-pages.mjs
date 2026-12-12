// Builds the static per-salon landing pages served on the salon subdomains.
// Run with: node scripts/salon-pages.mjs
// Edit the SALONS data below (hours, phone, prices) and re-run; the output
// lives in public/subdomains/<dir>/index.html and is plain HTML (no JS needed),
// so Google sees the full content without rendering the React app.
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAIN = 'https://www.lstudiosalons.in';
const EMAIL = 'lstudio.ef@gmail.com';
const INSTAGRAM = 'https://www.instagram.com/lstudio_salon_/';
const FACEBOOK = 'https://www.facebook.com/lstudiosalontrissur/';
const UPDATED = '2026-12-12';
// Same tracking as the main site (calls, WhatsApp, directions); edit IDs in public/track.js.
const TRACK = readFileSync(join(root, 'public/track.js'), 'utf8');
import { dirUrl, statusTag, STATUS_JS, KIT_CSS, gettingHere, bookLink } from './landing-kit.mjs';

// Road distance (km) and typical drive time (min) from Google Maps, checked 2026-12-12.
const ROUTES = {
  eastfort: [['Sakthan Thampuran bus stand', 'Sakthan Thampuran Private Bus Stand, Thrissur', 1.7, 4], ['Swaraj Round', 'Swaraj Round, Thrissur', 2.1, 4], ['Kuriachira', 'Kuriachira, Thrissur', 2.4, 5], ['Thrissur railway station', 'Thrissur Railway Station', 2.6, 8]],
  shobhacity: [['Punkunnam', 'Punkunnam, Thrissur', 3.6, 7], ['Ayyanthole', 'Ayyanthole, Thrissur', 4.4, 10], ['Swaraj Round', 'Swaraj Round, Thrissur', 6.3, 12], ['Thrissur railway station', 'Thrissur Railway Station', 6.6, 14], ['Mundur', 'Mundur, Thrissur, Kerala', 6.7, 10]],
};
const ARRIVE = {
  eastfort: 'In Fathima Nagar on the East Fort side of Thrissur, about 2 km (4 minutes) from Swaraj Round.',
  shobhacity: 'On the ground floor of Sobha City Mall, Puzhakkal, near the entrance. Mall parking is available.',
};
// Names Google Maps resolves to each Business Profile (tested 2026-12-12).
const DEST = {
  eastfort: 'L Studio Salon, Fathima Nagar, East Fort, Thrissur',
  shobhacity: 'L Studio Salon Sobha Mall, Sobha City Mall, Puzhakkal, Thrissur',
};
const META_PIXEL = '1552659762939038';
const PIXEL = `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL}');fbq('track','PageView');</script>`;

// Starting prices taken from src/data/menuCategories.js (the /menu page).
const PRICES = [
  ['Gents haircut', '₹297'],
  ['Ladies haircut', '₹700'],
  ['Kids haircut', '₹200'],
  ['Beard setting', '₹200'],
  ['Hair spa (gents)', '₹1,199'],
  ["L'Oréal hair spa", '₹1,200'],
  ['Root touch-up', '₹1,500'],
  ['Global hair colour', '₹4,999'],
  ['Balayage', '₹8,999'],
  ['Keratin treatment', '₹2,499'],
  ['Smoothening', '₹5,999'],
  ['Fruit facial', '₹999'],
  ['Pedicure', '₹700'],
];

const SERVICES = [
  ['Haircuts & styling', 'Precision cuts for men, women and kids, blow-dries, iron setting and curls.'],
  ['Hair colour', 'Root touch-ups, global colour, ammonia-free colour, highlights, ombré and balayage.'],
  ['Hair treatments', "Keratin, Botox, smoothening, nanoplastia, Olaplex and L'Oréal hair spa rituals."],
  ['Skin & facials', 'Fruit, Raaga and advanced facials, clean-ups, threading and waxing.'],
  ['Hands & feet', 'Manicures and pedicures, from classic to Bombini and Kanpeki rituals.'],
  ['Bridal & occasions', 'Bridal hair, make-up and pre-wedding grooming for the bride, groom and family.'],
];

const SALONS = [
  {
    dir: 'eastfort',
    url: 'https://eastfortthrissur.lstudiosalons.in/',
    name: 'L Studio Salon East Fort',
    short: 'East Fort',
    title: 'L Studio East Fort | Family Salon in East Fort, Thrissur',
    description:
      'L Studio Salon, Fathima Nagar, East Fort, Thrissur. Haircuts, colour, keratin, hair spa, facials and bridal. Rated 4.8 by 2,000+ Google reviewers. Open 10 AM to 8 PM daily.',
    street: 'Fathima Nagar, East Fort, Nellikunnu',
    locality: 'Thrissur',
    postal: '680005',
    phone: '+919400333894',
    phoneDisplay: '+91 94003 33894',
    lat: 10.5191457,
    lng: 76.2258422,
    cid: '4665332854729018495',
    opens: '10:00',
    closes: '20:00',
    hoursText: '10:00 AM to 8:00 PM, every day',
    rating: '4.8',
    reviews: '2,000+',
    hero: 'hero.webp',
    heroAlt: 'Styling stations inside L Studio salon',
    intro:
      'L Studio East Fort is our original Thrissur salon, in Fathima Nagar on the East Fort side of the city. It is a family salon in the real sense: men, women and kids are looked after in the same place, by the same trained team, with the same premium products.',
    area:
      'We are an easy drive from Swaraj Round and serve clients from East Fort (Kizhakkekotta), Nellikunnu, Fathima Nagar, Ollukkara and the rest of central Thrissur.',
    known:
      'Google reviewers most often mention our hair spa, hair colour, threading and Botox hair treatments, and stylists by name, which is the best compliment a salon can get.',
    faq: [
      ['Where is L Studio East Fort?', 'Fathima Nagar, East Fort, Nellikunnu, Thrissur, Kerala 680005. Use the map on this page or tap "Directions" for turn-by-turn navigation.'],
      ['What are the opening hours?', 'We are open every day from 10:00 AM to 8:00 PM.'],
      ['Do I need an appointment?', 'Walk-ins are welcome when a chair is free, but booking ahead by phone or WhatsApp on +91 94003 33894 guarantees your slot, especially on weekends.'],
      ['Is it a unisex salon?', 'Yes. L Studio is a family salon for men, women and children.'],
      ['How much is a haircut?', 'Gents haircuts start at ₹297, ladies haircuts at ₹700 and kids haircuts at ₹200. See the full price menu for every service.'],
    ],
    other: 'sobha',
  },
  {
    dir: 'shobhacity',
    url: 'https://sobhacitythrissur.lstudiosalons.in/',
    name: 'L Studio Salon Sobha City Mall',
    short: 'Sobha City Mall',
    title: 'L Studio Sobha City Mall | Salon in Puzhakkal, Thrissur',
    description:
      'L Studio Salon on the ground floor of Sobha City Mall, Puzhakkal, Thrissur. Haircuts, colour, keratin, facials and bridal. Rated 4.8 on Google. Open 10 AM to 10 PM daily.',
    street: 'Ground Floor, Sobha City Mall, Puzhakkal',
    locality: 'Thrissur',
    postal: '680553',
    phone: '+919995383895',
    phoneDisplay: '+91 99953 83895',
    lat: 10.5495723,
    lng: 76.183091,
    cid: '16381130467586466793',
    opens: '10:00',
    closes: '22:00',
    hoursText: '10:00 AM to 10:00 PM, every day',
    rating: '4.8',
    reviews: '1,700+',
    hero: 'hero.webp',
    heroAlt: 'L Studio salon at the Sobha City Mall entrance',
    intro:
      'L Studio Sobha City Mall sits on the ground floor of Sobha City Mall in Puzhakkal, right by the entrance, so it is easy to fit a haircut, colour or facial around shopping, a film or dinner at the mall.',
    area:
      'Open until 10 PM every day, it is the convenient choice for evening appointments for clients from Puzhakkal, Ayyanthole, Punkunnam and the Guruvayur Road side of Thrissur. Mall parking is available.',
    known:
      'Same L Studio team training, same premium brands and the same price menu as our East Fort salon, with longer evening hours.',
    faq: [
      ['Where is L Studio in Sobha City Mall?', 'On the ground floor of Sobha City Mall, Puzhakkal, Thrissur, Kerala 680553.'],
      ['What are the opening hours?', 'We are open every day from 10:00 AM to 10:00 PM, so evening appointments are easy.'],
      ['Is there parking?', 'Yes, you can use the Sobha City Mall parking.'],
      ['Do I need an appointment?', 'Walk-ins are welcome when a chair is free, but booking ahead on +91 99953 83895 (call or WhatsApp) guarantees your slot.'],
      ['How much is a haircut?', 'Gents haircuts start at ₹297, ladies haircuts at ₹700 and kids haircuts at ₹200. See the full price menu for every service.'],
    ],
    other: 'eastfort',
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(s) {
  const other = SALONS.find((o) => o.dir !== s.dir);
  const wa = `https://wa.me/${s.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi L Studio ${s.short}, I would like to book an appointment.`)}`;
  const maps = `https://maps.google.com/?cid=${s.cid}`;
  const go = dirUrl(DEST[s.dir]);
  const embed = `https://www.google.com/maps?q=${encodeURIComponent(`${s.name}, ${s.street}, ${s.locality} ${s.postal}`)}&output=embed`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['BeautySalon', 'HairSalon'],
        '@id': `${s.url}#salon`,
        name: s.name,
        url: s.url,
        image: `${s.url}${s.hero}`,
        logo: `${MAIN}/logo.svg`,
        telephone: s.phone,
        email: EMAIL,
        priceRange: '₹₹',
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, Credit Card, UPI',
        address: {
          '@type': 'PostalAddress',
          streetAddress: s.street,
          addressLocality: s.locality,
          addressRegion: 'Kerala',
          postalCode: s.postal,
          addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng },
        hasMap: maps,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: s.opens,
            closes: s.closes,
          },
        ],
        areaServed: { '@type': 'City', name: 'Thrissur' },
        parentOrganization: { '@type': 'Organization', name: 'L Studio Premium Family Salon', url: MAIN },
        sameAs: [maps, INSTAGRAM, FACEBOOK],
        makesOffer: PRICES.map(([n, p]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: n },
          priceSpecification: { '@type': 'PriceSpecification', minPrice: Number(p.replace(/[^\d]/g, '')), priceCurrency: 'INR' },
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: s.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'L Studio', item: `${MAIN}/` },
          { '@type': 'ListItem', position: 2, name: s.short, item: s.url },
        ],
      },
    ],
  };

  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(s.title)}</title>
  <meta name="description" content="${esc(s.description)}" />
  <link rel="canonical" href="${s.url}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="icon" type="image/svg+xml" href="${MAIN}/favicon.svg" />
  <meta name="theme-color" content="#17130f" />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="L Studio Premium Family Salon" />
  <meta property="og:title" content="${esc(s.title)}" />
  <meta property="og:description" content="${esc(s.description)}" />
  <meta property="og:url" content="${s.url}" />
  <meta property="og:image" content="${s.url}${s.hero}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="geo.region" content="IN-KL" />
  <meta name="geo.placename" content="${esc(`${s.short}, Thrissur`)}" />
  <meta name="geo.position" content="${s.lat};${s.lng}" />
  <link rel="preload" as="image" href="${s.hero}" fetchpriority="high" />
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <style>
    :root{--ink:#17130f;--ivory:#fdfbf7;--gold:#b8935a;--gold-bright:#e4c989;--taupe:#6b5d4f;--line:rgba(23,19,15,.1)}
    *{box-sizing:border-box}
    body{margin:0;background:var(--ivory);color:var(--ink);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;line-height:1.7}
    a{color:inherit}
    img{max-width:100%;display:block}
    .top{display:flex;justify-content:space-between;align-items:center;padding:14px 24px;background:var(--ink);color:#fff;font-size:.85rem;gap:12px;flex-wrap:wrap}
    .top a{text-decoration:none}
    .top .brand{font-family:Georgia,serif;font-size:1.15rem;letter-spacing:1px}
    .top nav a{margin-left:18px;opacity:.85}
    .hero{position:relative;min-height:72vh;display:flex;align-items:flex-end;color:#fff;overflow:hidden}
    .hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,13,13,.25),rgba(13,13,13,.85))}
    .hero-inner{position:relative;z-index:1;max-width:1080px;margin:0 auto;padding:96px 24px 56px;width:100%}
    .eyebrow{font-size:.75rem;letter-spacing:4px;text-transform:uppercase;color:var(--gold-bright)}
    h1{font-family:Georgia,"Times New Roman",serif;font-size:clamp(2.2rem,6vw,4.2rem);line-height:1.08;margin:12px 0 14px;font-weight:500}
    .hero p{font-size:1.08rem;max-width:620px;color:#f4ecdd;margin:0 0 26px}
    .stars{color:var(--gold-bright);font-weight:600}
    .btns{display:flex;gap:12px;flex-wrap:wrap}
    .btn{display:inline-block;background:var(--gold-bright);color:var(--ink);text-decoration:none;font-size:.78rem;font-weight:600;letter-spacing:2px;text-transform:uppercase;padding:15px 26px;border-radius:2px}
    .btn.ghost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.7)}
    .btn.dark{background:var(--ink);color:#fff}
    .section{max-width:1080px;margin:0 auto;padding:72px 24px}
    h2{font-family:Georgia,"Times New Roman",serif;font-size:clamp(1.7rem,3.6vw,2.5rem);font-weight:500;margin:0 0 18px;line-height:1.2}
    h3{font-family:Georgia,serif;font-weight:500;margin:0 0 6px;font-size:1.12rem}
    .lead{font-size:1.05rem;color:var(--taupe);max-width:780px}
    .facts{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:var(--line);border:1px solid var(--line);margin-top:8px}
    .facts div{background:#fff;padding:22px}
    .facts strong{display:block;font-size:.72rem;letter-spacing:2px;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
    .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin-top:28px}
    .card{background:#fff;border:1px solid var(--line);padding:24px}
    .card p{margin:0;color:var(--taupe);font-size:.94rem}
    table{width:100%;border-collapse:collapse;margin-top:20px;background:#fff;border:1px solid var(--line)}
    td{padding:12px 16px;border-bottom:1px solid var(--line)}
    td:last-child{text-align:right;white-space:nowrap;font-weight:600}
    .note{font-size:.85rem;color:var(--taupe)}
    .split{display:grid;grid-template-columns:1.1fr 1fr;gap:32px;align-items:start}
    .map{width:100%;height:380px;border:0;background:#eee}
    details{background:#fff;border:1px solid var(--line);padding:16px 20px;margin-bottom:10px}
    summary{cursor:pointer;font-weight:600}
    details p{margin:10px 0 0;color:var(--taupe)}
    .dark{background:var(--ink);color:var(--ivory)}
    .dark .lead{color:#d8cbb8}
    footer{text-align:center;padding:36px 24px 90px;font-size:.86rem;color:var(--taupe);border-top:1px solid var(--line)}
    footer a{margin:0 10px;text-decoration:none;border-bottom:1px solid var(--gold)}
    .sticky{position:fixed;left:0;right:0;bottom:0;display:none;z-index:5;box-shadow:0 -4px 18px rgba(0,0,0,.15)}
    .sticky a{flex:1;text-align:center;padding:15px 8px;font-weight:600;text-decoration:none;font-size:.9rem}
    ${KIT_CSS}
    .card a.book{color:#8a6436}
    @media(max-width:760px){.split,.facts{grid-template-columns:1fr}.section{padding:56px 20px}.top nav{display:none}.sticky{display:flex}.hero{min-height:64vh}}
  </style>
</head>
<body data-salon="${s.dir}">
  <header class="top">
    <a class="brand" href="${MAIN}/">L Studio</a>
    <nav aria-label="Main">
      <a href="${MAIN}/services">Services</a>
      <a href="${MAIN}/menu">Price menu</a>
      <a href="${MAIN}/about">About</a>
      <a href="${other.url}">${esc(other.short)} salon</a>
    </nav>
  </header>

  <section class="hero">
    <img src="${s.hero}" alt="${esc(s.heroAlt)}" width="1600" height="1000" fetchpriority="high" />
    <div class="hero-inner">
      <span class="eyebrow">L Studio Premium Family Salon &middot; Thrissur</span>
      <h1>${esc(s.name.replace('L Studio Salon ', 'L Studio '))}: family salon in ${s.short === 'East Fort' ? 'East Fort, Thrissur' : 'Puzhakkal, Thrissur'}</h1>
      <p><span class="stars">★ ${s.rating}</span> from ${s.reviews} Google reviews &middot; Open ${esc(s.hoursText)} ${statusTag(s.opens, s.closes)}</p>
      <div class="btns">
        <a class="btn" href="tel:${s.phone}">Call ${esc(s.phoneDisplay)}</a>
        <a class="btn wa" href="${wa}" target="_blank" rel="noopener">Book on WhatsApp</a>
        <a class="btn ghost" href="${go}" target="_blank" rel="noopener">Directions</a>
      </div>
    </div>
  </section>

  <main>
    <section class="section">
      <h2>Welcome to L Studio ${esc(s.short)}</h2>
      <p class="lead">${esc(s.intro)}</p>
      <p class="lead">${esc(s.area)}</p>
      <div class="facts">
        <div><strong>Address</strong>${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postal}</div>
        <div><strong>Phone &amp; WhatsApp</strong><a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a></div>
        <div><strong>Opening hours</strong>${esc(s.hoursText)} ${statusTag(s.opens, s.closes)}</div>
        <div><strong>Google rating</strong>★ ${s.rating} (${s.reviews} reviews) &middot; <a href="${maps}" target="_blank" rel="noopener" data-track="none">read reviews</a></div>
      </div>
    </section>

${gettingHere({ destination: DEST[s.dir], arrive: ARRIVE[s.dir], address: `${s.street}, ${s.locality}, Kerala ${s.postal}`, phone: s.phone, embed, mapTitle: `Map to ${s.name}`, routes: ROUTES[s.dir] })}

    <section class="section" style="padding-top:0">
      <h2>Services at L Studio ${esc(s.short)}</h2>
      <p class="lead">${esc(s.known)}</p>
      <div class="grid">
        ${SERVICES.map(([t, d]) => `<div class="card"><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="book" href="${bookLink(s.phone, `L Studio ${s.short}`, t)}" target="_blank" rel="noopener">Book ${esc(t.toLowerCase())} &rarr;</a></div>`).join('\n        ')}
      </div>
    </section>

    <section class="section" style="padding-top:0">
      <h2>Prices</h2>
      <p class="lead">Starting prices. Final price depends on hair length and the products chosen; your stylist will confirm before starting.</p>
      <table>
        ${PRICES.map(([n, p]) => `<tr><td>${esc(n)}</td><td>from ${esc(p)}</td></tr>`).join('\n        ')}
      </table>
      <div class="btns" style="margin-top:22px"><a class="btn wa" href="${bookLink(s.phone, `L Studio ${s.short}`, 'a price check for my hair length / treatment')}" target="_blank" rel="noopener">Ask your exact price on WhatsApp</a></div>
      <p class="note">Full list of 100+ services on the <a href="${MAIN}/menu">L Studio price menu</a>. Prices updated ${UPDATED}.</p>
    </section>

    <section class="section" style="padding-top:0">
      <h2>Frequently asked questions</h2>
      ${s.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n      ')}
    </section>

    <section class="dark">
      <div class="section" style="text-align:center">
        <h2 style="color:#fff">Also in Thrissur: L Studio ${esc(other.short)}</h2>
        <p class="lead" style="margin:0 auto 24px">Same team training, same products and the same price menu. ${esc(other.street)}, open ${esc(other.hoursText)}.</p>
        <a class="btn" href="${other.url}">Visit L Studio ${esc(other.short)}</a>
      </div>
    </section>
  </main>

  <footer>
    <div><strong>${esc(s.name)}</strong> &middot; ${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postal} &middot; <a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a></div>
    <div style="margin-top:12px">
      <a href="${MAIN}/">Main website</a>
      <a href="${MAIN}/menu">Price menu</a>
      <a href="${MAIN}/about">Our story</a>
      <a href="${MAIN}/contact">Contact</a>
      <a href="${INSTAGRAM}" rel="noopener">Instagram</a>
    </div>
  </footer>

  <div class="sticky">
    <a href="tel:${s.phone}" style="background:var(--gold-bright);color:var(--ink)">Call now</a>
    <a href="${wa}" target="_blank" rel="noopener" style="background:#1f7a4d;color:#fff">WhatsApp</a>
    <a href="${go}" target="_blank" rel="noopener" style="background:var(--ink);color:#fff">Directions</a>
  </div>
<script>${STATUS_JS}</script>
${PIXEL}
<script>${TRACK}</script>
</body>
</html>
`;
}

for (const s of SALONS) {
  const out = join(root, 'public', 'subdomains', s.dir, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(s));
  console.log('wrote', out);
}
