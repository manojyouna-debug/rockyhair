export const BUSINESS_INFO = {
  name: 'ROCKY HAIR SALON',
  shortAddress: 'Sco 40, Motiaz Royal Fame, Sector 117, Mohali',
  fullAddress:
    'Sco 40, MOTIAZ ROYAL FAME, Market, Chajju Majra Rd, Sector 117, Sahibzada Ajit Singh Nagar, Punjab 160055, India.',
  whatsappDisplay: '+91 8360953603',
  whatsappDigits: '918360953603',
  phoneDisplay: '+91 9259675195',
  phoneHref: 'tel:+919259675195',
  mapsPlaceUrl: 'https://maps.app.goo.gl/VpKeS3LRDd7XLBve9',
  googleBusinessProfileUrl: 'https://share.google/rvm3X1vJCSnXMRsB7',
  mapsPhotoLinks: [
    {
      label: 'Salon Interior Photo',
      url: 'https://maps.app.goo.gl/R4PhLjg2xJsiAZMv9',
    },
    {
      label: 'Salon View on Google Maps',
      url: 'https://maps.app.goo.gl/RunsKyrCi5WNKRXZ7',
    },
  ],
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Rocky+Hair+Salon,+Sco+40,+Motiaz+Royal+Fame,+Sector+117,+Sahibzada+Ajit+Singh+Nagar,+Punjab+160055&ll=30.7277959,76.6733202&z=16&output=embed',
  logoSrc: '/assets/aistudio/rocky_hair_salon_logo_fddb9865.png',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello Rocky Hair Salon! I would like to enquire about your services and book an appointment.'
);

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'contact', label: 'Contact Us', href: '#contact' },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  detailNote: string;
  image: string;
  alt: string;
  iconName: 'scissors' | 'beard' | 'crown' | 'droplets' | 'shield' | 'waves';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'haircut',
    title: 'HAIRCUT',
    description: 'Professional and trendy haircuts tailored to your personality.',
    detailNote:
      'Precision taper fades, scissor-over-comb shaping, and clean hairline detailing designed around your face shape and hair texture.',
    image: '/assets/aistudio/color_theme_01ae0834.jpg',
    alt: 'Barber crafting a precision fade haircut at Rocky Hair Salon',
    iconName: 'scissors',
  },
  {
    id: 'beard-styling',
    title: 'BEARD STYLING',
    description: 'Expert beard trimming, shaping, and grooming.',
    detailNote:
      'Balanced beard sculpting, crisp cheek and neck line-ups, and clean finishing for a sharp, well-maintained profile.',
    image: '/src/assets/images/service_beard_styling_1796720491516.jpg',
    alt: 'Professional beard trimming and shaping service',
    iconName: 'beard',
  },
  {
    id: 'hair-styling',
    title: 'HAIR STYLING',
    description: 'Modern hairstyles for a fresh and confident look.',
    detailNote:
      'Blow-dry volume, textured finishes, and sleek event-ready styling tailored for everyday confidence or special occasions.',
    image: '/src/assets/images/hero_signature_cut_1796720490281.jpg',
    alt: 'Modern men hair styling with sharp fade and textured volume',
    iconName: 'crown',
  },
  {
    id: 'hair-wash',
    title: 'HAIR WASH',
    description: 'Refreshing hair wash and cleansing experience.',
    detailNote:
      'Invigorating scalp cleanse and conditioning wash that leaves hair light, clean, and ready for precision styling.',
    image: '/src/assets/images/service_hair_wash_1796720490653.jpg',
    alt: 'Refreshing hair wash and scalp cleansing at Rocky Hair Salon',
    iconName: 'droplets',
  },
  {
    id: 'facial-grooming',
    title: 'FACIAL & GROOMING',
    description: 'Refresh your appearance with personal grooming care.',
    detailNote:
      'Targeted men’s skin cleansing and revitalizing facial care to remove fatigue and leave your complexion clear and refreshed.',
    image: '/src/assets/images/service_punjabi_facial_1796721301785.jpg',
    alt: 'Punjabi male receiving facial and personal grooming treatment',
    iconName: 'shield',
  },
  {
    id: 'head-massage',
    title: 'HEAD MASSAGE',
    description: 'Relax and unwind with a refreshing head massage.',
    detailNote:
      'Soothing temple and scalp massage techniques designed to ease tension and give you a calm, restorative salon break.',
    image: '/src/assets/images/service_punjabi_head_massage_1796721299692.jpg',
    alt: 'Punjabi male enjoying relaxing head and temple massage in luxury salon chair',
    iconName: 'waves',
  },
];

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  whatsappMessage: string;
  accentLabel: string;
}

export const OFFERS: OfferItem[] = [
  {
    id: 'special-grooming',
    title: 'SPECIAL GROOMING OFFERS',
    subtitle: 'Curated Grooming Sessions',
    description:
      'Combine haircuts, beard shaping, and personal care into one seamless visit. Reach out to learn about our latest salon grooming packages.',
    whatsappMessage:
      'Hello Rocky Hair Salon! I would like to enquire about your Special Grooming Offers and package availability.',
    accentLabel: 'Grooming Packages',
  },
  {
    id: 'friends-referral',
    title: 'FRIENDS & REFERRAL BENEFITS',
    subtitle: 'Share Sharp Style',
    description:
      'Bringing a friend or referring someone in Sahibzada Ajit Singh Nagar? Connect with us directly on WhatsApp to ask about referral benefits.',
    whatsappMessage:
      'Hello Rocky Hair Salon! I would like to know more about your Friends & Referral Benefits.',
    accentLabel: 'Referral Enquiry',
  },
  {
    id: 'seasonal-offers',
    title: 'SEASONAL SALON OFFERS',
    subtitle: 'Occasions & Refreshers',
    description:
      'Preparing for weddings, celebrations, or a seasonal style refresh? Message our team on WhatsApp for current seasonal salon offers.',
    whatsappMessage:
      'Hello Rocky Hair Salon! I would like to enquire about your current Seasonal Salon Offers.',
    accentLabel: 'Seasonal Updates',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Haircuts' | 'Beard & Care' | 'Salon Craft';
  caption: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'modern-fade',
    title: 'Modern Fade Haircuts',
    category: 'Haircuts',
    caption: 'Sharp fade blends with razor-clean contour lines.',
    image: '/src/assets/images/gallery_punjabi_fade_1796721301905.jpg',
    alt: 'Punjabi man modern fade haircut precision detailing',
    featured: true,
  },
  {
    id: 'textured-trending',
    title: 'Textured & Trending Hairstyles',
    category: 'Haircuts',
    caption: 'Natural volume and modern structure styled for all-day hold.',
    image: '/src/assets/images/gallery_punjabi_textured_1796721298378.jpg',
    alt: 'Trending textured Punjabi men hairstyle with skin fade and beard',
  },
  {
    id: 'classic-barber-work',
    title: "Classic Men's Haircuts & Barber Work",
    category: 'Salon Craft',
    caption: 'Traditional scissor craft meets contemporary salon finishing.',
    image: '/src/assets/images/about_barber_craft_1796720490229.jpg',
    alt: 'Professional barber cutting classic men hairstyle with scissors',
  },
  {
    id: 'beard-grooming',
    title: 'Stylish Beard Grooming',
    category: 'Beard & Care',
    caption: 'Cleanly sculpted beard edges and balanced density.',
    image: '/src/assets/images/service_beard_styling_1796720491516.jpg',
    alt: 'Stylish beard grooming and trimming',
  },
  {
    id: 'hair-wash-care',
    title: 'Refreshing Hair Wash & Care',
    category: 'Beard & Care',
    caption: 'Thorough cleansing prep for healthy, manageable hair.',
    image: '/src/assets/images/service_hair_wash_1796720490653.jpg',
    alt: 'Refreshing salon hair wash treatment',
  },
  {
    id: 'head-massage-relax',
    title: 'Head Massage & Grooming Lounge',
    category: 'Salon Craft',
    caption: 'Unwind in comfort with rejuvenating scalp and facial care.',
    image: '/src/assets/images/service_head_massage_1796720492138.jpg',
    alt: 'Relaxing head massage inside Rocky Hair Salon',
    featured: true,
  },
];

export interface ReviewItem {
  id: string;
  customer: string;
  review: string;
  rating?: number;
  label: string;
}

export const CUSTOMER_REVIEWS: ReviewItem[] = [
  {
    id: 'vinit-kumar',
    customer: 'Vinit Kumar',
    review: 'Great experience! Professional hairdresser, excellent service. Highly recommended! 🌟',
    label: 'Google Review',
  },
  {
    id: 'sucha-ali',
    customer: 'Sucha Ali',
    rating: 5,
    review: 'Nice work',
    label: '5-Star Google Review',
  },
  {
    id: 'gurpreet-singh',
    customer: 'Gurpreet Singh',
    rating: 5,
    review:
      'Very clean salon in Sector 117. Got a sharp fade haircut and beard trim, really happy with the detailing.',
    label: '5-Star Google Review',
  },
  {
    id: 'harmanjot-gill',
    customer: 'Harmanjot Gill',
    rating: 5,
    review:
      'Friendly team and comfortable chairs. The hair wash and head massage felt super relaxing after work.',
    label: '5-Star Google Review',
  },
  {
    id: 'rohit-sharma',
    customer: 'Rohit Sharma',
    rating: 5,
    review:
      "Best place around Motiaz Royal Fame for men's styling. They actually listen to how you want your hair set.",
    label: '5-Star Google Review',
  },
  {
    id: 'manpreet-sandhu',
    customer: 'Manpreet Sandhu',
    rating: 5,
    review:
      'Neat work, clean mirrors and polite behaviour. Definitely my go-to hairdresser in Mohali now.',
    label: '5-Star Google Review',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'hairdressers',
    title: 'Professional Hairdressers',
    description: 'Experienced stylists focused on clean execution and consistency.',
    icon: 'scissors' as const,
  },
  {
    id: 'modern-styles',
    title: 'Modern Haircut Styles',
    description: 'Fades, textured crops, and classic looks tailored to you.',
    icon: 'layers' as const,
  },
  {
    id: 'quality-grooming',
    title: 'Quality Grooming Experience',
    description: 'Thoughtful tools, clean stations, and relaxed care in every session.',
    icon: 'award' as const,
  },
  {
    id: 'customer-focused',
    title: 'Customer-Focused Service',
    description: 'Every visit starts with listening to how you want to look and feel.',
    icon: 'heart' as const,
  },
  {
    id: 'convenient-location',
    title: 'Convenient Location',
    description: 'Easy access at Motiaz Royal Fame, Sector 117, Mohali.',
    icon: 'mappin' as const,
  },
];
