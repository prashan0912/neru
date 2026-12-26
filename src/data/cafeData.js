export const SITE = {
  brand: 'NERU',
  fullName: 'Neru – Pure South Indian Cafe',
  tagline: 'Pure South Indian Cafe',
  eyebrow: 'Pure Vegetarian · South Indian Cafe',
  locationShort: 'Civil Lines, Raipur, Chhattisgarh',
  addressLine1: 'Netaji Chowk, Katora Talab',
  addressLine2: 'Civil Lines, Raipur, Chhattisgarh 492001',
  addressFull: 'Netaji Chowk, Katora Talab, Civil Lines, Raipur, Chhattisgarh 492001',
  landmark: 'Beside Dhanshree Medical',
  landmarkNote: 'Verify landmark before publication',
  phoneDisplay: '+91 88272 92877',
  phoneHref: 'tel:+918827292877',
  hoursDisplay: 'Every day · 7:00 AM – 11:00 PM',
  hoursNote: 'Verify hours before publication',
  coordinates: '21.2348° N, 81.6518° E',
  links: {
    googleMaps:
      'https://www.google.com/maps/place/Neru+%7C+Pure+South+Indian+Cafe/@21.2348228,81.6492346,17z/data=!4m7!3m6!1s0x3a28dd45b298777d:0x64981cd327b1f96f!8m2!3d21.2348178!4d81.6518095!10e9!16s%2Fg%2F11z7cy1gt8',
    googleMapsEmbed:
      'https://maps.google.com/maps?q=Neru+Pure+South+Indian+Cafe+21.2348178,81.6518095&ll=21.2348178,81.6518095&z=16&t=m&output=embed',
    zomatoPage:
      'https://www.zomato.com/raipur/neru-pure-south-indian-cafe-civil-lines',
    zomatoOrder:
      'https://www.zomato.com/raipur/neru-pure-south-indian-cafe-civil-lines/order',
    swiggy:
      'https://www.swiggy.com/city/raipur/neru-pure-south-indian-cafe-civil-lines-rest1376238',
    instagram: 'https://www.instagram.com/neru.india/',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];

export const BRAND_ATTRIBUTES = [
  {
    id: 'pure-veg',
    title: 'Pure Vegetarian',
    description: 'Enjoy a completely vegetarian South Indian menu.',
    icon: 'leaf',
  },
  {
    id: 'favourites',
    title: 'South Indian Favourites',
    description: 'Dosas, idlis, vadas, uttappams and more.',
    icon: 'plate',
  },
  {
    id: 'affordability',
    title: 'Everyday Affordability',
    description: 'Delicious food at approachable prices.',
    icon: 'spark',
  },
];

/**
 * Food image paths point to local assets inside `public/images/`.
 * Swap these files with Neru's own photographed dish shots anytime
 * without changing any component code.
 */
export const HERO_MEDIA = {
  src: '/images/hero-ghee-dosa.jpg',
  alt: 'Crispy golden ghee dosa served on a banana leaf with coconut chutney, tomato chutney and sambar',
  width: 900,
  height: 1200,
};

export const INTRO_MEDIA = {
  src: '/images/filter-coffee.jpg',
  alt: 'South Indian filter coffee served in a traditional brass tumbler and davara',
  width: 900,
  height: 1200,
};

export const SIGNATURE_DISHES = [
  {
    id: 'neru-ghee-dosa',
    name: 'Neru Ghee Dosa',
    price: '₹150',
    description: 'Signature ghee dosa from the Neru menu.',
    image: '/images/neru-ghee-dosa.jpg',
    alt: 'Crispy golden Neru Ghee Dosa plated on a banana leaf',
  },
  {
    id: 'podi-masala-dosa',
    name: 'Podi Masala Dosa',
    price: '₹110',
    description: 'Classic masala dosa finished with podi.',
    image: '/images/podi-masala-dosa.jpg',
    alt: 'Podi Masala Dosa finished with spiced podi',
  },
  {
    id: 'ghee-podi-idli',
    name: 'Ghee Podi Idli',
    price: '₹70',
    description: 'Soft idli finished with ghee and podi.',
    image: '/images/ghee-podi-idli.jpg',
    alt: 'Soft ghee podi idlis coated in ghee and podi',
  },
  {
    id: 'medu-vada',
    name: 'Medu Vada',
    price: '₹70',
    description: 'Classic South Indian medu vada.',
    image: '/images/medu-vada.jpg',
    alt: 'Golden crispy South Indian medu vada',
  },
];

export const MENU_CATEGORIES = [
  {
    id: 'idli-vada-uttappam',
    title: 'Idli, Vada & Uttappam',
    items: [
      { name: 'Idli', price: '₹40' },
      { name: 'Ghee Podi Idli', price: '₹70', signature: true },
      { name: 'Thatte Idli', price: '₹50' },
      { name: 'Ghee Podi Thatte Idli', price: '₹80' },
      { name: 'Medu Vada', price: '₹70', signature: true },
      { name: 'Idli Vada Mix', price: '₹60' },
      { name: 'Onion Uttappam', price: '₹90' },
      { name: 'Tomato Uttappam', price: '₹90' },
      { name: 'Mix Uttappam', price: '₹90' },
    ],
  },
  {
    id: 'dosas',
    title: 'Dosas',
    items: [
      { name: 'Plain Dosa', price: '₹70' },
      { name: 'Masala Dosa', price: '₹90' },
      { name: 'Podi Masala Dosa', price: '₹110', signature: true },
      { name: 'Cut Dosa', price: '₹130' },
      { name: 'Neru Ghee Dosa', price: '₹150', signature: true },
    ],
  },
  {
    id: 'beverages',
    title: 'Beverages',
    items: [
      { name: 'Filter Coffee', price: '₹40' },
      { name: 'Amul Buttermilk', price: '₹15' },
      { name: 'Amul Lassi', price: '₹20' },
      { name: 'Water', price: '₹15' },
    ],
  },
  {
    id: 'additional-charges',
    title: 'Additional Charges',
    items: [
      { name: 'Takeaway', price: '₹10 / plate' },
      { name: 'Extra Ghee', price: '₹20' },
    ],
  },
];

export const MENU_DISCLAIMER =
  'Menu prices are indicative and may change. Please confirm current prices with the cafe.';

/**
 * Add client-supplied, real Neru cafe photographs here once placed in
 * `public/images/gallery/`. Supported `aspect` values: 'landscape' | 'portrait' | 'square'.
 *
 * Example:
 * {
 *   id: 'cafe-exterior',
 *   src: '/images/gallery/neru-exterior.webp',
 *   alt: 'Neru Pure South Indian Cafe storefront in Civil Lines, Raipur',
 *   caption: 'Our cafe in Civil Lines',
 *   width: 1200,
 *   height: 900,
 *   aspect: 'landscape',
 * }
 */
export const REAL_GALLERY_PHOTOS = [
  {
    id: 'neru-cafe-storefront',
    src: '/images/gallery/neru-cafe-front.jpg',
    alt: 'Neru – Pure South Indian Cafe storefront in Civil Lines, Raipur featuring warm cream signage, Hindi नेरु wordmark, carved wooden arch, terracotta tiles and cane-backed seating',
    caption: 'Neru – Pure South Indian Cafe · Civil Lines, Raipur',
    width: 1200,
    height: 900,
    aspect: 'landscape',
  },
];

/**
 * Verified public photo destinations for Neru where visitors can browse
 * authentic cafe interiors, counters, signage, and guest photographs
 * without hotlinking protected platform assets or inventing AI cafe images.
 */
export const OFFICIAL_PHOTO_CHANNELS = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@neru.india',
    title: 'Latest cafe moments & stories',
    description:
      'Browse real photographs, daily reels, and fresh plates straight from Neru’s official Instagram page.',
    href: SITE.links.instagram,
    featured: true,
    cta: 'View on Instagram',
    icon: 'instagram',
  },
  {
    id: 'google-maps',
    platform: 'Google Maps',
    handle: 'Civil Lines, Raipur',
    title: 'Cafe space, signage & guest shots',
    description:
      'Explore visitor-uploaded photographs of the cafe exterior, seating, counter, and dishes on Google Maps.',
    href: SITE.links.googleMaps,
    featured: false,
    cta: 'Open Google Maps Photos',
    icon: 'pin',
  },
  {
    id: 'zomato',
    platform: 'Zomato',
    handle: 'Restaurant Listing',
    title: 'Food & dining gallery',
    description:
      'View dish photographs and cafe snapshots published on Neru’s Zomato listing.',
    href: SITE.links.zomatoPage,
    featured: false,
    cta: 'Browse Zomato Gallery',
    icon: 'external',
  },
  {
    id: 'swiggy',
    platform: 'Swiggy',
    handle: 'Civil Lines Outlet',
    title: 'Menu visuals & favourites',
    description:
      'See plated South Indian favourites featured on Neru’s Swiggy restaurant page.',
    href: SITE.links.swiggy,
    featured: false,
    cta: 'See Swiggy Listing',
    icon: 'external',
  },
];

export const WHY_NERU_ITEMS = [
  {
    number: '01',
    title: 'Pure Vegetarian',
    description: 'A completely vegetarian South Indian menu for everyday dining.',
    icon: 'leaf',
  },
  {
    number: '02',
    title: 'South Indian Classics',
    description: 'Dosas, idlis, vadas, uttappams and filter coffee under one roof.',
    icon: 'plate',
  },
  {
    number: '03',
    title: 'Pocket-Friendly Menu',
    description: 'Approachable menu prices ranging from ₹15 to ₹150.',
    icon: 'wallet',
  },
  {
    number: '04',
    title: 'Convenient Location',
    description: 'Located at Netaji Chowk, Katora Talab in Civil Lines, Raipur.',
    icon: 'pin',
  },
];
