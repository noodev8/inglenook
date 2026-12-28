/**
 * Used only if the Venue Manager API can't be reached, so the site still shows
 * correct basics for the Inglenook. The API is always the source of truth.
 */

import type { VenueInfo, OpeningHours } from '@/types'

export const fallbackVenueInfo: VenueInfo = {
  name: 'The Inglenook',
  tagline: 'Great food, warm welcome, in the heart of Welshpool',
  description:
    'A popular family-friendly cafe in the heart of Welshpool, serving freshly prepared breakfasts, lunches, and homemade cakes at honest prices.',
  address: {
    line1: 'Union St',
    town: 'Welshpool',
    county: 'Powys',
    postcode: 'SY21 7PG',
    country: 'United Kingdom',
  },
  contact: {
    phone: '01938 556146',
    email: 'inglenookcafe18@gmail.com',
  },
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100057378402485',
  },
}

const weekday = { isClosed: false, periods: [{ open: '08:30', close: '15:00' }] }
const weekend = { isClosed: false, periods: [{ open: '08:00', close: '15:00' }] }

export const fallbackOpeningHours: OpeningHours = {
  regular: [
    { day: 'monday', ...weekday },
    { day: 'tuesday', ...weekday },
    { day: 'wednesday', ...weekday },
    { day: 'thursday', ...weekday },
    { day: 'friday', ...weekday },
    { day: 'saturday', ...weekend },
    { day: 'sunday', ...weekend },
  ],
}
