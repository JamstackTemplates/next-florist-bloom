import { business, mapAddress, serviceArea } from '../content/business.ts';
import { deliveryZones } from '../content/delivery.ts';
import { mapSearchUrl } from './maps.ts';
import { absoluteUrl } from './paths.ts';

export const floristImage = '/hero-peonies-light.jpg';

/** Florist schema derived from content/business.ts and content/delivery.ts. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const image = url ? new URL(floristImage.slice(1), url).toString() : undefined;
  const { location, hours } = business;
  const openingHoursSpecification = hours.flatMap(({ day, opens, closes }) => opens && closes ? [{
    '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes,
  }] : []);
  const areaServed = [
    ...(serviceArea ? [{ '@type': 'Place', name: serviceArea }] : []),
    ...deliveryZones.flatMap(zone => zone.suburbs.map(suburb => ({
      '@type': 'Place', name: `${suburb.name} ${suburb.postcode}`,
    }))),
  ];
  return {
    '@context': 'https://schema.org', '@type': 'Florist',
    name: business.name, description: business.description, email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}), ...(image ? { image } : {}),
    priceRange: '$$', currenciesAccepted: 'AUD',
    ...(location ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: location.streetAddress,
        addressLocality: location.addressLocality,
        ...(location.addressRegion ? { addressRegion: location.addressRegion } : {}),
        ...(location.postalCode ? { postalCode: location.postalCode } : {}),
        addressCountry: location.addressCountry,
      },
      hasMap: mapSearchUrl(mapAddress),
    } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    ...(areaServed.length ? { areaServed } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
