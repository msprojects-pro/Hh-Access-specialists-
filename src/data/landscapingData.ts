import heroGardenImg from '../assets/images/hero_garden_showcase_1796110929708.jpg';
import drivewayPavingImg from '../assets/images/service_driveway_paving_1796110929127.jpg';
import luxuryPatioImg from '../assets/images/service_luxury_patio_1796110929606.jpg';
import contemporaryFencingImg from '../assets/images/service_contemporary_fencing_1796110930979.jpg';
import artificialGrassImg from '../assets/images/service_artificial_grass_1796110930486.jpg';
import propertyRefurbImg from '../assets/images/service_property_refurb_1796110931310.jpg';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  formOption: string;
}

export type GalleryCategory =
  | 'All'
  | 'Driveways'
  | 'Patios'
  | 'Fencing'
  | 'Artificial Grass'
  | 'Garden Makeovers';

export interface GalleryProject {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  location: string;
  summary: string;
  image: string;
  imageAlt: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
  serviceOption: string;
}

export const HERO_IMAGE = {
  src: heroGardenImg,
  alt: 'Contemporary landscaped British back garden featuring porcelain patio paving, lush artificial grass, cedar slatted fencing, and structured ornamental planting.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'driveways',
    index: '01',
    title: 'Driveways',
    description:
      'Professional driveway installations designed to improve the appearance and functionality of your property.',
    image: drivewayPavingImg,
    imageAlt: 'Modern charcoal and sandstone herringbone block-paved driveway with neat kerbs and planted borders.',
    formOption: 'Driveways',
  },
  {
    id: 'patios',
    index: '02',
    title: 'Patios',
    description:
      'Beautiful outdoor patio spaces perfect for relaxing and entertaining.',
    image: luxuryPatioImg,
    imageAlt: 'Warm natural sandstone patio terrace with recessed step lighting and outdoor dining area.',
    formOption: 'Patios',
  },
  {
    id: 'fencing',
    index: '03',
    title: 'Fencing',
    description:
      'Quality fencing solutions that enhance privacy, security and appearance.',
    image: contemporaryFencingImg,
    imageAlt: 'Contemporary horizontal cedar slatted garden fencing with matte charcoal posts and gravel border.',
    formOption: 'Fencing',
  },
  {
    id: 'artificial-grass',
    index: '04',
    title: 'Artificial Grass',
    description:
      'Low-maintenance artificial grass for beautiful green spaces throughout the year.',
    image: artificialGrassImg,
    imageAlt: 'Lush low-maintenance artificial grass lawn framed by sandstone cobble edging and timber sleepers.',
    formOption: 'Artificial Grass',
  },
  {
    id: 'garden-makeovers',
    index: '05',
    title: 'Garden Makeovers',
    description:
      'Complete garden transformations designed around your vision.',
    image: heroGardenImg,
    imageAlt: 'Full garden transformation combining porcelain paving, evergreen turf, timber fencing, and planted beds.',
    formOption: 'Garden Makeovers',
  },
  {
    id: 'property-maintenance',
    index: '06',
    title: 'Property Maintenance & Refurbishment',
    description:
      'Reliable property improvement and maintenance solutions.',
    image: propertyRefurbImg,
    imageAlt: 'Refurbished British home courtyard with rendered retaining walls, stone steps, and bespoke oak pergola.',
    formOption: 'Property Maintenance & Refurbishment',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Driveways',
  'Patios',
  'Fencing',
  'Artificial Grass',
  'Garden Makeovers',
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'project-complete-makeover',
    title: 'Porcelain Terrace & Tiered Garden Transformation',
    category: 'Garden Makeovers',
    location: 'Kirkby in Ashfield',
    summary:
      'Full rear-garden redesign combining pale grey porcelain paving, charcoal granite borders, evergreen turf, and cedar privacy screening.',
    image: heroGardenImg,
    imageAlt: 'Complete modern garden makeover in Kirkby in Ashfield with porcelain patio and artificial lawn.',
    layoutSpan: 'wide',
    serviceOption: 'Garden Makeovers',
  },
  {
    id: 'project-herringbone-driveway',
    title: 'Charcoal & Sandstone Block-Paved Driveway',
    category: 'Driveways',
    location: 'Sutton-in-Ashfield',
    summary:
      'Precision herringbone block paving with recessed inspection covers, full sub-base drainage, and flush charcoal kerb edging.',
    image: drivewayPavingImg,
    imageAlt: 'Newly paved herringbone block driveway at a residential home in Nottinghamshire.',
    layoutSpan: 'tall',
    serviceOption: 'Driveways',
  },
  {
    id: 'project-sandstone-patio',
    title: 'Warm Sandstone Patio & Lit Steps',
    category: 'Patios',
    location: 'Mansfield Woodhouse',
    summary:
      'Bespoke natural sandstone entertaining terrace with integrated low-voltage step lighting and perennial planting borders.',
    image: luxuryPatioImg,
    imageAlt: 'Luxury warm sandstone patio installation with illuminated stone steps and garden seating.',
    layoutSpan: 'standard',
    serviceOption: 'Patios',
  },
  {
    id: 'project-slatted-fencing',
    title: 'Contemporary Slatted Timber Boundary',
    category: 'Fencing',
    location: 'Ravenshead',
    summary:
      'Architectural horizontal cedar battens paired with powder-coated steel posts and clean gravel drainage border.',
    image: contemporaryFencingImg,
    imageAlt: 'Contemporary horizontal slatted timber fence along a landscaped garden lawn.',
    layoutSpan: 'standard',
    serviceOption: 'Fencing',
  },
  {
    id: 'project-artificial-lawn',
    title: 'Year-Round Artificial Lawn & Sleeper Beds',
    category: 'Artificial Grass',
    location: 'Hucknall',
    summary:
      'UV-stabilised multi-tone turf installed over compacted MOT Type 1 base with sandstone cobble perimeter and oak sleeper planters.',
    image: artificialGrassImg,
    imageAlt: 'Immaculate artificial grass installation bordered by sandstone cobbles and timber sleepers.',
    layoutSpan: 'standard',
    serviceOption: 'Artificial Grass',
  },
  {
    id: 'project-courtyard-refurb',
    title: 'Courtyard Refurbishment & Oak Pergola',
    category: 'Garden Makeovers',
    location: 'Annesley',
    summary:
      'Complete exterior refurbishment including rendered retaining planters, natural stone steps, courtyard flagging, and a handcrafted oak pergola.',
    image: propertyRefurbImg,
    imageAlt: 'Refurbished stone courtyard with rendered planters, stone steps, and oak pergola.',
    layoutSpan: 'wide',
    serviceOption: 'Property Maintenance & Refurbishment',
  },
];
