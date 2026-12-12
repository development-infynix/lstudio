// Single source of truth for salon name, address, phone and hours (NAP).
// Keep in sync with Google Business Profile and scripts/salon-pages.mjs.
export const siteUrl = 'https://www.lstudiosalons.in';
export const email = 'lstudio.ef@gmail.com';

export const salons = [
  {
    id: 'east-fort',
    name: 'L Studio Salon East Fort',
    short: 'East Fort',
    url: 'https://eastfortthrissur.lstudiosalons.in/',
    street: 'Fathima Nagar, East Fort, Nellikunnu',
    locality: 'Thrissur',
    postalCode: '680005',
    phone: '+919400333894',
    phoneDisplay: '+91 94003 33894',
    hours: 'Every day, 10:00 AM – 8:00 PM',
    opens: '10:00',
    closes: '20:00',
    lat: 10.5191457,
    lng: 76.2258422,
    maps: 'https://maps.google.com/?cid=4665332854729018495',
  },
  {
    id: 'sobha-city',
    name: 'L Studio Salon Sobha City Mall',
    short: 'Sobha City Mall',
    url: 'https://sobhacitythrissur.lstudiosalons.in/',
    street: 'Ground Floor, Sobha City Mall, Puzhakkal',
    locality: 'Thrissur',
    postalCode: '680553',
    phone: '+919995383895',
    phoneDisplay: '+91 99953 83895',
    hours: 'Every day, 10:00 AM – 10:00 PM',
    opens: '10:00',
    closes: '22:00',
    lat: 10.5495723,
    lng: 76.183091,
    maps: 'https://maps.google.com/?cid=16381130467586466793',
  },
];

const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const salonSchema = (s) => ({
  '@type': ['BeautySalon', 'HairSalon'],
  '@id': `${s.url}#salon`,
  name: s.name,
  url: s.url,
  telephone: s.phone,
  email,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: s.street,
    addressLocality: s.locality,
    addressRegion: 'Kerala',
    postalCode: s.postalCode,
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng },
  hasMap: s.maps,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: allDays, opens: s.opens, closes: s.closes },
  ],
});

export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: 'L Studio Premium Family Salon',
  url: siteUrl,
  logo: `${siteUrl}/logo.svg`,
  email,
  sameAs: [
    'https://www.instagram.com/lstudio_salon_/',
    'https://www.facebook.com/lstudiosalontrissur/',
  ],
  subOrganization: salons.map(salonSchema),
};
