import config from '../site.config.json' with { type: 'json' };
import { parseOpeningHours } from '../lib/hours.ts';

export const headline: string = "Armfuls of peonies, delivered today.";
export const introduction = "Loose, garden-style flowers cut to the season in our studio beside Queen Victoria Market. Same-day delivery across inner Melbourne when you ask by the cut-off.";
export const publicEmail = "hello@wildpeony.example";
export const publicPhone: string = "(03) 5550 4127";
export const serviceArea: string = "inner Melbourne";

// Address fields are newline-separated so values can contain commas.
export const studioAddress: string = "Queen Victoria Market\nMelbourne\nVIC\n3000\nAU";
export const studioDirections: string = "Opposite the market’s Elizabeth Street sheds: look for the zinc buckets on the footpath.";
export const openingSchedule: string = "Mo-Fr 08:00–18:00; Sa 08:00–16:00; Su 09:00–13:00";

const [streetAddress, addressLocality, addressRegion, postalCode, addressCountry] = studioAddress.split('\n');
const addressLine = [addressLocality, addressRegion, postalCode].filter(Boolean).join(' ');
const label = [streetAddress, addressLine].filter(Boolean).join(', ');
export const mapAddress = [label, addressCountry].filter(Boolean).join(', ');

export const business = {
  name: config.name,
  description: config.description,
  email: publicEmail,
  phone: publicPhone,
  location: streetAddress ? { streetAddress, addressLocality, addressRegion, postalCode, addressCountry, label } : null,
  hours: parseOpeningHours(openingSchedule),
  enquiries: {
    order: [
      'The arrangement and size you like, or a budget',
      'The occasion',
      'Delivery date and suburb',
      'The recipient’s name',
      'What the card should say',
      'Colours they love (or can’t stand)',
    ],
    wedding: [
      'Your wedding date',
      'Ceremony and reception venues',
      'Roughly how many guests',
      'Colour palette or mood',
      'An approximate flower budget',
    ],
    paymentNote:
      'We’ll confirm the recipient’s full address and payment when we reply. Please don’t send card details in the message.',
  },
};
