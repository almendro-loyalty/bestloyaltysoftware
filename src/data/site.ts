import PAGES from './pages.json';

export const SITE = 'https://bestloyaltysoftware.com';
export const DOMINIO = 'bestloyaltysoftware.com';
export const NOMBRE = 'Chair Time';
export const EMAIL = 'hello@bestloyaltysoftware.com';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=bestloyaltysoftware.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const page = (path: string) => {
  const p = PAGES.find((x) => x.path === path);
  if (!p) throw new Error('no page ' + path);
  return p;
};

export const NAV = [
  { href: '/salon-rebooking-strategies/', label: 'Rebooking' },
  { href: '/salon-client-retention/', label: 'Retention' },
  { href: '/barbershop-marketing-ideas/', label: 'Marketing' },
  { href: '/salon-loyalty-program/', label: 'Loyalty' },
  { href: '/how-to-set-salon-service-prices/', label: 'Prices' },
];

// The five chapters, in reading order.
export const CHAPTERS = [
  { no: '01', href: '/salon-rebooking-strategies/', k: 'Rebooking', t: 'Salon rebooking strategies', d: 'Book the next visit before the cape comes off, plus a six-week rebooking calendar for your client list.' },
  { no: '02', href: '/salon-client-retention/', k: 'Retention', t: 'Salon client retention', d: 'The first three visits, the notes that make a client feel known, and how to spot who stopped coming.' },
  { no: '03', href: '/barbershop-marketing-ideas/', k: 'Marketing', t: 'Barbershop marketing ideas', d: 'Photos of your work, reviews, the window, local partners and offers for slow days.' },
  { no: '04', href: '/salon-loyalty-program/', k: 'Returning clients', t: 'Salon loyalty program', d: 'A reward that fits your cycle, visits instead of dollars, and a card that lives on the phone.' },
  { no: '05', href: '/how-to-set-salon-service-prices/', k: 'Prices', t: 'How to set salon service prices', d: 'Cost of an hour in the chair, product per service, your target, and when to raise prices.' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: EMAIL,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'en-US',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
