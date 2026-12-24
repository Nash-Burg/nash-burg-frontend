/**
 * Site-wide copy and links for this template.
 * Set NEXT_PUBLIC_* variables in `.env.local` (and Vercel → Environment Variables).
 */

function env(key: string, fallback: string): string {
  const v = process.env[key];
  return typeof v === 'string' && v.trim() !== '' ? v.trim() : fallback;
}

/** No trailing slash. Defaults to localhost for dev before you set a real URL. */
export const SITE_URL = env('NEXT_PUBLIC_SITE_URL', 'http://localhost:3000').replace(/\/$/, '');

export const siteConfig = {
  businessName: env('NEXT_PUBLIC_BUSINESS_NAME', 'Nash Burg'),
  /** Used in footer wordmark split (first part, often script-style) */
  brandWordPrimary: env('NEXT_PUBLIC_BRAND_WORD_PRIMARY', 'Nash'),
  /** Second part of footer wordmark */
  brandWordSecondary: env('NEXT_PUBLIC_BRAND_WORD_SECONDARY', 'Burg'),
  titleSuffix: env('NEXT_PUBLIC_TITLE_SUFFIX', 'Burgers, Fries & Shakes'),
  description: env(
    'NEXT_PUBLIC_SITE_DESCRIPTION',
    'Replace this with a short description of your restaurant, food truck, or cafe.',
  ),
  /** SEO keywords, comma-separated in env */
  keywords: env(
    'NEXT_PUBLIC_SITE_KEYWORDS',
    'restaurant, food truck, catering, local food, your city',
  ).split(',').map((s) => s.trim()).filter(Boolean),
  phoneE164: env('NEXT_PUBLIC_PHONE_E164', '+919947708691'),
  phoneDisplay: env('NEXT_PUBLIC_PHONE_DISPLAY', '+91 99477 08691'),
  /** Digits only, no + - for wa.me links */
  whatsappDigits: env('NEXT_PUBLIC_WHATSAPP_DIGITS', '919947708691'),
  emailContact: env('NEXT_PUBLIC_EMAIL_CONTACT', 'hello@example.com'),
  orderUrl: env('NEXT_PUBLIC_ORDER_URL', 'https://example.com/order'),
  addressLine: env('NEXT_PUBLIC_ADDRESS_LINE', 'Cravio Food Court'),
  addressCity: env('NEXT_PUBLIC_ADDRESS_CITY', 'Mannarkkad'),
  addressRegion: env('NEXT_PUBLIC_ADDRESS_REGION', 'KL'),
  /** Full state name for schema.org, e.g. Texas */
  addressStateName: env('NEXT_PUBLIC_ADDRESS_STATE_NAME', 'Kerala'),
  addressPostal: env('NEXT_PUBLIC_ADDRESS_POSTAL', ''),
  addressCountry: env('NEXT_PUBLIC_ADDRESS_COUNTRY', 'IN'),
  /** Full line for display, e.g. footer */
  addressDisplay: env(
    'NEXT_PUBLIC_ADDRESS_DISPLAY',
    'Cravio Food Court, Mannarkkad',
  ),
  mapsLink: env('NEXT_PUBLIC_MAPS_URL', 'https://www.google.com/maps/search/?api=1&query=Cravio+Food+Court+Mannarkkad'),
  latitude: parseFloat(env('NEXT_PUBLIC_GEO_LAT', '10.9926')),
  longitude: parseFloat(env('NEXT_PUBLIC_GEO_LNG', '76.4636')),
  geoRegionMeta: env('NEXT_PUBLIC_GEO_REGION_META', 'IN-KL'),
  geoPlacename: env('NEXT_PUBLIC_GEO_PLACENAME', 'Mannarkkad'),
  areaServedCity: env('NEXT_PUBLIC_AREA_SERVED_CITY', 'Mannarkkad'),
  areaServedMetro: env('NEXT_PUBLIC_AREA_SERVED_METRO', 'Palakkad'),
  openingHoursSchema: env('NEXT_PUBLIC_OPENING_HOURS_SCHEMA', 'Mo-Su 14:30-24:00'),
  hoursLine1: env('NEXT_PUBLIC_HOURS_LINE1', 'Monday - Sunday'),
  hoursLine2: env('NEXT_PUBLIC_HOURS_LINE2', '2:30 PM - 12:00 AM'),
  servesCuisine: env('NEXT_PUBLIC_SERVES_CUISINE', 'Local, Comfort food')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  paymentAccepted: env('NEXT_PUBLIC_PAYMENT_METHODS', 'Cash, Credit Card')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  social: {
    instagram: env('NEXT_PUBLIC_SOCIAL_INSTAGRAM', 'https://www.instagram.com/nash_burg.in?hvrq=c28ydWpkN2k0MmF3'),
    facebook: env('NEXT_PUBLIC_SOCIAL_FACEBOOK', 'https://facebook.com'),
    x: env('NEXT_PUBLIC_SOCIAL_X', 'https://x.com'),
    tiktok: env('NEXT_PUBLIC_SOCIAL_TIKTOK', 'https://tiktok.com'),
    youtube: env('NEXT_PUBLIC_SOCIAL_YOUTUBE', 'https://youtube.com'),
  },
  twitterCreator: env('NEXT_PUBLIC_TWITTER_CREATOR', '@nashburg'),
  themeColor: env('NEXT_PUBLIC_THEME_COLOR', '#FF6B35'),
  /** Optional: omit from JSON-LD if unset */
  schemaRatingValue: process.env.NEXT_PUBLIC_SCHEMA_RATING_VALUE?.trim(),
  schemaReviewCount: process.env.NEXT_PUBLIC_SCHEMA_REVIEW_COUNT?.trim(),
};

export const sameAsSocial = [
  siteConfig.social.facebook,
  siteConfig.social.instagram,
].filter(Boolean);
