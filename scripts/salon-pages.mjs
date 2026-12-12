// Builds the static per-salon landing pages served on the salon subdomains.
// Run with: node scripts/salon-pages.mjs
// Edit the SALONS data below (hours, phone, prices) and re-run; the output
// lives in public/subdomains/<dir>/index.html. Plain HTML in the main site's
// design language (ivory + ink, gold, Cormorant Garamond + Montserrat), so
// Google sees the full content without rendering the React app.
import { writeFileSync, mkdirSync, readFileSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirUrl, statusTag, STATUS_JS, lazyMap, MAP_JS, fontLinks, heroPreload, heroPicture } from './landing-kit.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MAIN = 'https://www.lstudiosalons.in';
const EMAIL = 'lstudio.ef@gmail.com';
const INSTAGRAM = 'https://www.instagram.com/lstudio_salon_/';
const FACEBOOK = 'https://www.facebook.com/lstudiosalontrissur/';
const UPDATED = '2026-12-12';
const FONTS = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Montserrat:wght@400;500;600&display=swap';
// Same tracking as the main site (calls, WhatsApp, directions); edit IDs in public/track.js.
const TRACK = readFileSync(join(root, 'public/track.js'), 'utf8');
const META_PIXEL = '1552659762939038';
const PIXEL = `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL}');fbq('track','PageView');</script>`;

// Starting prices taken from src/data/menuCategories.js (the /menu page).
const PRICES = [
  ['Gents haircut', '₹297'],
  ['Ladies haircut', '₹700'],
  ['Kids haircut', '₹200'],
  ['Hair spa', '₹1,199'],
  ['Root touch-up', '₹1,500'],
  ['Global hair colour', '₹4,999'],
  ['Keratin treatment', '₹2,499'],
  ['Fruit facial', '₹999'],
];

// Each salon folder holds hero-800.webp (phone crop) and hero-1600.webp.
const SALONS = [
  {
    dir: 'eastfort',
    url: 'https://eastfortthrissur.lstudiosalons.in/',
    name: 'L Studio Salon East Fort',
    short: 'East Fort',
    area: 'East Fort, Thrissur',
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
    heroAlt: 'Styling stations inside L Studio salon',
    // Names Google Maps resolves to the Business Profile (tested 2026-12-12).
    dest: 'L Studio Salon, Fathima Nagar, East Fort, Thrissur',
    intro: 'Our original Thrissur salon, in Fathima Nagar on the East Fort side of the city, about 2 km from Swaraj Round. Men, women and kids, one trained team, premium products.',
    where: 'In Fathima Nagar on the East Fort side of Thrissur, about 2 km from Swaraj Round.',
    extraFaq: ['Is it a unisex salon?', 'Yes. L Studio is a family salon for men, women and children.'],
  },
  {
    dir: 'shobhacity',
    url: 'https://sobhacitythrissur.lstudiosalons.in/',
    name: 'L Studio Salon Sobha City Mall',
    short: 'Sobha City Mall',
    area: 'Puzhakkal, Thrissur',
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
    heroAlt: 'L Studio salon at the Sobha City Mall entrance',
    dest: 'L Studio Salon Sobha Mall, Sobha City Mall, Puzhakkal, Thrissur',
    intro: 'On the ground floor of Sobha City Mall, right by the entrance. Open until 10 PM every day, with mall parking, so it is easy to fit in after work or shopping.',
    where: 'On the ground floor of Sobha City Mall, by the entrance. Mall parking is available.',
    extraFaq: ['Is there parking?', 'Yes, you can use the Sobha City Mall parking.'],
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const css = `
:root{--ink:#17130f;--ink2:#221c17;--ivory:#fdfbf7;--ivory2:#f4ecdd;--gold:#b8935a;--gold2:#e4c989;--taupe:#6b5d4f;--line:rgba(23,19,15,.1)}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--ivory);color:var(--ink);font:400 .95rem/1.75 Montserrat,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:inherit;text-decoration:none}img{max-width:100%;display:block}
h1,h2,h3{font-family:"Cormorant Garamond",Georgia,serif;font-weight:500;text-transform:uppercase;letter-spacing:.04em;line-height:1.08;margin:0}
.eyebrow{display:block;font-size:.7rem;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:var(--gold);margin-bottom:14px}
.btn{display:inline-flex;align-items:center;justify-content:center;padding:14px 26px;font:600 .7rem/1 Montserrat,system-ui,sans-serif;letter-spacing:.2em;text-transform:uppercase;border:1px solid var(--ink);background:var(--ink);color:#fff;transition:background .3s,color .3s,border-color .3s}
.btn:hover{background:var(--gold);border-color:var(--gold);color:var(--ink)}
.btn.gold{background:var(--gold);border-color:var(--gold);color:var(--ink)}
.btn.gold:hover{background:transparent;color:#fff;border-color:#fff}
.btn.line{background:transparent;color:var(--ink)}
.btn.line:hover{background:var(--ink);color:#fff}
.hero .btn.line{color:#fff;border-color:rgba(255,255,255,.75)}
.hero .btn.line:hover{background:#fff;color:var(--ink)}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.status{font-size:.82rem}
.status::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:7px;vertical-align:middle;background:currentColor}
.status.is-open{color:#8fd0a6}.status.is-closed{color:#cfc6b8}
.light .status.is-open{color:#2f7a4e}.light .status.is-closed{color:var(--taupe)}
/* header */
.nav{position:absolute;top:0;left:0;right:0;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:18px 5%;color:#fff}
.nav .l,.nav .r{font-size:.68rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;opacity:.9}
.nav .r{justify-self:end}
.nav .logo img{height:46px;width:auto}
/* hero */
.hero{position:relative;min-height:90vh;display:flex;align-items:center;justify-content:center;text-align:center;color:#fff;overflow:hidden;background:var(--ink)}
.hero picture,.hero picture img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,19,15,.45),rgba(23,19,15,.35) 40%,rgba(23,19,15,.78))}
.hero .in{position:relative;z-index:2;max-width:760px;padding:120px 6% 70px}
.hero h1{font-size:clamp(2.6rem,7vw,4.8rem);margin-bottom:12px}
.hero .sub{font-size:1rem;margin:0 0 14px;color:#f5eee1}
.hero .meta{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 18px;font-size:.84rem;color:#e9e0d1;margin-bottom:30px}
.hero .meta b{color:var(--gold2);font-weight:600}
.hero .btns{justify-content:center}
/* sections */
.sec{max-width:1180px;margin:0 auto;padding:96px 5%}
.sec h2{font-size:clamp(2rem,4vw,2.9rem);margin-bottom:20px}
.lead{color:var(--taupe);max-width:560px;margin:0 0 26px}
.visit{display:grid;grid-template-columns:1fr 1.1fr;gap:60px;align-items:center}
.info{margin:0 0 30px}
.info div{display:grid;grid-template-columns:100px 1fr;gap:16px;padding:15px 0;border-bottom:1px solid var(--line)}
.info div:first-child{border-top:1px solid var(--line)}
.info dt{font-size:.66rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--gold);padding-top:4px}
.info dd{margin:0}
.map{width:100%;height:440px;border:0;border-radius:14px;background:var(--ivory2)}
.deep{background:var(--ivory2)}
.prices{display:grid;grid-template-columns:1fr 1fr;gap:0 56px;margin:10px 0 34px;padding:0;list-style:none}
.prices li{display:flex;align-items:baseline;gap:10px;padding:14px 0;border-bottom:1px solid var(--line)}
.prices li span{flex:1;border-bottom:1px dotted rgba(23,19,15,.25);transform:translateY(-4px)}
.prices b{font-weight:600}
.note{font-size:.8rem;color:var(--taupe);margin-top:16px}
.faq details{border-bottom:1px solid var(--line);padding:18px 0}
.faq details:first-of-type{border-top:1px solid var(--line)}
.faq summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;gap:20px;font-weight:500}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";color:var(--gold);font-size:1.2rem;line-height:1}
.faq details[open] summary::after{content:"\\2212"}
.faq p{margin:10px 0 0;color:var(--taupe);max-width:720px}
.faqwrap{display:grid;grid-template-columns:.8fr 1.2fr;gap:60px}
.tile{position:relative;display:block;border-radius:14px;overflow:hidden;min-height:340px;color:#fff;background:var(--ink)}
.tile img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .8s}
.tile:hover img{transform:scale(1.04)}
.tile::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(23,19,15,.1),rgba(23,19,15,.72))}
.tile .t{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:34px;text-align:center}
.tile h3{font-size:1.9rem;letter-spacing:.12em;margin-bottom:8px}
.tile small{font-size:.66rem;font-weight:600;letter-spacing:.24em;text-transform:uppercase;opacity:.85}
footer{background:var(--ink);color:#cfc6b8;text-align:center;padding:56px 5% 110px;font-size:.84rem}
footer img{height:46px;width:auto;margin:0 auto 20px}
footer nav{margin:16px 0}footer nav a{margin:0 12px;font-size:.66rem;font-weight:600;letter-spacing:.2em;text-transform:uppercase}
footer nav a:hover{color:var(--gold2)}
.sticky{position:fixed;left:0;right:0;bottom:0;z-index:9;display:none;background:var(--ink)}
.sticky a{flex:1;text-align:center;padding:16px 6px;font-size:.66rem;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#fff}
.sticky a:first-child{background:var(--gold);color:var(--ink)}
.sticky a+a{border-left:1px solid rgba(255,255,255,.12)}
@media(max-width:960px){.visit,.faqwrap{grid-template-columns:1fr;gap:36px}}
@media(max-width:760px){
 .nav{grid-template-columns:1fr auto}.nav .l{display:none}.nav .logo img{height:38px}
 .hero{min-height:86vh;align-items:flex-end}.hero .in{padding:110px 6% 46px}
 .hero .btns .btn{flex:1;padding:15px 10px}
 .sec{padding:68px 6%}.prices{grid-template-columns:1fr}.map{height:300px}.tile{min-height:280px}
 .info div{grid-template-columns:86px 1fr}
 .sticky{display:flex}
}
`;

function page(s) {
  const other = SALONS.find((o) => o.dir !== s.dir);
  const wa = `https://wa.me/${s.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi L Studio ${s.short}, I would like to book an appointment.`)}`;
  const maps = `https://maps.google.com/?cid=${s.cid}`;
  const go = dirUrl(s.dest);
  const faq = [
    [`Where is L Studio ${s.short}?`, `${s.street}, ${s.locality}, Kerala ${s.postal}. ${s.where}`],
    ['What are the opening hours?', `Open ${s.hoursText}.`],
    ['Do I need an appointment?', `Walk-ins are welcome when a chair is free. To be sure of your slot, call or WhatsApp ${s.phoneDisplay}.`],
    ['How much is a haircut?', 'Gents haircuts start at ₹297, ladies haircuts at ₹700 and kids haircuts at ₹200.'],
    s.extraFaq,
  ];

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['BeautySalon', 'HairSalon'],
        '@id': `${s.url}#salon`,
        name: s.name,
        url: s.url,
        image: `${s.url}hero-1600.webp`,
        logo: `${MAIN}/logo.svg`,
        telephone: s.phone,
        email: EMAIL,
        priceRange: '₹₹',
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash, Credit Card, UPI',
        address: { '@type': 'PostalAddress', streetAddress: s.street, addressLocality: s.locality, addressRegion: 'Kerala', postalCode: s.postal, addressCountry: 'IN' },
        geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng },
        hasMap: maps,
        openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: s.opens, closes: s.closes }],
        areaServed: { '@type': 'City', name: 'Thrissur' },
        parentOrganization: { '@type': 'Organization', name: 'L Studio Premium Family Salon', url: MAIN },
        sameAs: [maps, INSTAGRAM, FACEBOOK],
        makesOffer: PRICES.map(([n, p]) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: n },
          priceSpecification: { '@type': 'PriceSpecification', minPrice: Number(p.replace(/[^\d]/g, '')), priceCurrency: 'INR' },
        })),
      },
      { '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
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
  <meta property="og:image" content="${s.url}hero-1600.webp" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="geo.region" content="IN-KL" />
  <meta name="geo.placename" content="${esc(`${s.short}, Thrissur`)}" />
  <meta name="geo.position" content="${s.lat};${s.lng}" />
  ${heroPreload('hero-800.webp', 'hero-1600.webp')}
  <style>${css}</style>
  ${fontLinks(FONTS)}
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body data-salon="${s.dir}">
  <header class="nav">
    <a class="l" href="${other.url}">${esc(other.short)}</a>
    <a class="logo" href="${MAIN}/" aria-label="L Studio home"><img src="logo.svg" alt="L Studio Premium Family Salon" width="153" height="46" /></a>
    <a class="r" href="${MAIN}/menu">Menu</a>
  </header>

  <section class="hero">
    ${heroPicture({ small: 'hero-800.webp', large: 'hero-1600.webp', alt: s.heroAlt, w: 800, h: 1000 })}
    <div class="in">
      <h1>L Studio ${esc(s.short)}</h1>
      <p class="sub">Premium family salon in ${esc(s.area)}</p>
      <div class="meta"><span><b>★ ${s.rating}</b> &middot; ${s.reviews} Google reviews</span>${statusTag(s.opens, s.closes)}</div>
      <div class="btns">
        <a class="btn gold" href="tel:${s.phone}">Call now</a>
        <a class="btn line" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
      </div>
    </div>
  </section>

  <main class="light">
    <section class="sec visit">
      <div>
        <span class="eyebrow">L Studio &middot; Since 2012</span>
        <h2>Visit us in ${esc(s.short)}</h2>
        <p class="lead">${esc(s.intro)}</p>
        <dl class="info">
          <div><dt>Address</dt><dd>${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postal}</dd></div>
          <div><dt>Hours</dt><dd>${esc(s.hoursText)}</dd></div>
          <div><dt>Phone</dt><dd><a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a> &middot; call or WhatsApp</dd></div>
        </dl>
        <div class="btns"><a class="btn" href="${go}" target="_blank" rel="noopener">Get directions</a><a class="btn line" href="${maps}" target="_blank" rel="noopener" data-track="none">Google reviews</a></div>
      </div>
      ${lazyMap(`${s.name}, ${s.street}, ${s.locality} ${s.postal}`, `Map to ${s.name}`)}
    </section>

    <section class="deep"><div class="sec">
      <span class="eyebrow">Price menu</span>
      <h2>Starting prices</h2>
      <ul class="prices">
        ${PRICES.map(([n, p]) => `<li>${esc(n)}<span></span><b>${esc(p)}</b></li>`).join('\n        ')}
      </ul>
      <a class="btn" href="${MAIN}/menu">View full menu</a>
      <p class="note">Final price depends on hair length and products; your stylist confirms it before starting. Updated ${UPDATED}.</p>
    </div></section>

    <section class="sec faqwrap">
      <div>
        <span class="eyebrow">Good to know</span>
        <h2>Questions</h2>
      </div>
      <div class="faq">
        ${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n        ')}
      </div>
    </section>

    <section class="sec" style="padding-top:0">
      <a class="tile" href="${other.url}">
        <img src="${other.url}hero-800.webp" alt="${esc(other.heroAlt)}" width="800" height="1000" loading="lazy" />
        <div class="t"><h3>${esc(other.short)}</h3><small>Our other Thrissur salon &middot; ${esc(other.hoursText.replace(', every day', ''))}</small></div>
      </a>
    </section>
  </main>

  <footer>
    <img src="logo.svg" alt="L Studio Premium Family Salon" width="153" height="46" loading="lazy" />
    <div>${esc(s.name)} &middot; ${esc(s.street)}, ${esc(s.locality)}, Kerala ${s.postal} &middot; <a href="tel:${s.phone}">${esc(s.phoneDisplay)}</a></div>
    <nav aria-label="Site">
      <a href="${MAIN}/">Home</a><a href="${MAIN}/menu">Menu</a><a href="${MAIN}/about">About</a><a href="${MAIN}/contact">Contact</a><a href="${INSTAGRAM}" rel="noopener">Instagram</a>
    </nav>
    <div>&copy; ${new Date().getFullYear()} L Studio Premium Family Salon</div>
  </footer>

  <nav class="sticky" aria-label="Contact">
    <a href="tel:${s.phone}">Call</a>
    <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>
    <a href="${go}" target="_blank" rel="noopener">Directions</a>
  </nav>
<script>${STATUS_JS}${MAP_JS}</script>
${PIXEL}
<script>${TRACK}</script>
</body>
</html>
`;
}

for (const s of SALONS) {
  const dir = join(root, 'public', 'subdomains', s.dir);
  mkdirSync(dir, { recursive: true });
  copyFileSync(join(root, 'public', 'logo.svg'), join(dir, 'logo.svg'));
  writeFileSync(join(dir, 'index.html'), page(s));
  console.log('wrote', join(dir, 'index.html'));
}
