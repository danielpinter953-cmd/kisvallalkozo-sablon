import site from '../config/site.json';

export { site };
export type Site = typeof site;

/** Oldalcím a titleTemplate alapján ("%s | Cégnév"). */
export function pageTitle(title?: string): string {
  if (!title) return site.business.name;
  return site.seo.titleTemplate.replace('%s', title);
}

/** Abszolút URL a site.url alapján (canonical, OG, schema). */
export function absUrl(path = '/'): string {
  return new URL(path, site.site.url).toString();
}

/** Google Fonts URL a site.json-ben megadott betűtípusokból. */
export function googleFontsUrl(): string {
  const { heading, body } = site.theme.fonts;
  const fam = (f: { family: string; weights: string }) =>
    `family=${f.family.trim().replace(/ /g, '+')}:wght@${f.weights}`;
  const families = heading.family === body.family ? [fam(heading)] : [fam(heading), fam(body)];
  return `https://fonts.googleapis.com/css2?${families.join('&')}&display=swap`;
}

/** CSS változók a site.json színeiből és betűtípusaiból. */
export function themeCss(): string {
  const c = site.theme.colors;
  const f = site.theme.fonts;
  const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
  const colors = Object.entries(c)
    .map(([k, v]) => `--brand-${kebab(k)}:${v};`)
    .join('');
  return `:root{${colors}--brand-font-heading:'${f.heading.family}',${f.heading.fallback};--brand-font-body:'${f.body.family}',${f.body.fallback};}`;
}

export const fullAddress = () => {
  const a = site.business.address;
  return `${a.postalCode} ${a.city}, ${a.street}`;
};

/** LocalBusiness (vagy altípus, pl. AutoRepair) JSON-LD. */
export function localBusinessSchema() {
  const b = site.business;
  return {
    '@context': 'https://schema.org',
    '@type': b.type || 'LocalBusiness',
    '@id': absUrl('/#business'),
    name: b.name,
    legalName: b.legalName,
    description: b.description,
    slogan: b.slogan,
    url: absUrl('/'),
    telephone: b.phone,
    email: b.email,
    image: absUrl(site.site.ogImage),
    logo: absUrl(site.site.logo),
    priceRange: b.priceRange,
    foundingDate: String(b.foundingYear),
    address: {
      '@type': 'PostalAddress',
      streetAddress: b.address.street,
      addressLocality: b.address.city,
      postalCode: b.address.postalCode,
      addressRegion: b.address.region,
      addressCountry: b.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo.lat, longitude: b.geo.lng },
    hasMap: site.contact.mapsLink,
    openingHoursSpecification: site.openingHours
      .filter((h) => !('closed' in h && h.closed))
      .map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
        opens: (h as { opens: string }).opens,
        closes: (h as { closes: string }).closes,
      })),
    sameAs: site.social.map((s) => s.url),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: site.services.title,
      itemListElement: site.services.items.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.description },
        description: s.price,
      })),
    },
  };
}

export const formConfigured = () =>
  !!site.contact.formspreeEndpoint && !/KITOLTENDO|XXXX/i.test(site.contact.formspreeEndpoint);

/** Tiszta útvonal (".html" és "index" nélkül, záró perjel nélkül). */
export function cleanPath(pathname: string): string {
  return pathname.replace(/(index)?\.html$/, '').replace(/\/+$/, '') || '/';
}
