// The site map: the one list of pages behind the menu, the footer and llms.txt. A page shows only
// once it is published in data/pages.ts, so planned pages appear by themselves when they are added.
//
// To add a page, add one line here with:
//   label  full name, used in the menu
//   short  short name, used in the footer
//   group  footer group, one of the section's `groups`
// The build stops if a published service, product or industry page is missing from this list.
import { PAGES } from '@/data/pages';

export interface NavLink {
  path: string;
  label: string;
}

export interface NavSection {
  id: 'services' | 'products' | 'industries';
  label: string;
  tagline: string;
  all: string;
  links: NavLink[];
}

interface SitePage<Group extends string> extends NavLink {
  short: string;
  group: Group;
}

interface SiteSection<Group extends string> extends NavSection {
  groups: readonly Group[];
  links: SitePage<NoInfer<Group>>[];
}

export interface FooterSection {
  id: 'services' | 'products';
  label: string;
  all: string;
  groups: { title: string; links: NavLink[] }[];
}

const section = <const Group extends string>(value: SiteSection<Group>): SiteSection<string> => value;

const SECTIONS = [
  section({
    id: 'services',
    label: 'Services',
    tagline: 'One team, from first search to daily operations.',
    all: 'All Services',
    groups: ['Start', 'Run', 'Grow'],
    links: [
      { path: 'start-a-business-in-kerala', label: 'Starting a Business in Kerala', short: 'Starting a Business in Kerala', group: 'Start' },
      { path: 'services/feasibility', label: 'Feasibility and Business Planning', short: 'Feasibility', group: 'Start' },
      { path: 'services/business-analytics', label: 'Business Analytics and Dashboards', short: 'Business Analytics', group: 'Start' },
      { path: 'services/websites-portals', label: 'Websites and Portals', short: 'Websites', group: 'Start' },
      { path: 'services/business-software', label: 'Business Software and Automation', short: 'Business Software', group: 'Run' },
      { path: 'services/mobile-apps', label: 'Mobile Apps', short: 'Mobile Apps', group: 'Run' },
      { path: 'services/booking-ecommerce', label: 'Booking, Ordering and E-Commerce', short: 'Booking & E-Commerce', group: 'Run' },
      { path: 'services/digital-marketing', label: 'Digital Marketing', short: 'Digital Marketing', group: 'Grow' },
      { path: 'services/search-ai-visibility', label: 'Search and AI Visibility', short: 'Search & AI Visibility', group: 'Grow' },
      { path: 'services/social-media', label: 'Social Media Management', short: 'Social Media', group: 'Grow' },
      { path: 'services/brand-video-content', label: 'Brand, Video and Content', short: 'Brand & Video', group: 'Grow' },
      { path: 'services/customer-engagement', label: 'Customer Engagement and WhatsApp', short: 'Customer Engagement', group: 'Run' },
    ],
  }),
  section({
    id: 'products',
    label: 'Products',
    tagline: 'Software we built, and still look after.',
    all: 'All Products',
    groups: ['Healthcare', 'Every business'],
    links: [
      { path: 'products/nexus', label: 'Nexus · Multi-Speciality Clinic Management', short: 'Nexus', group: 'Healthcare' },
      { path: 'products/hospital-management', label: 'Hospital Management System', short: 'Hospital', group: 'Healthcare' },
      { path: 'products/pharmasense', label: 'PharmaSense · Pharmacy Management', short: 'PharmaSense', group: 'Healthcare' },
      { path: 'products/laboratory-management', label: 'Laboratory Management System', short: 'Laboratory', group: 'Healthcare' },
      { path: 'products/store-management', label: 'Store Management System', short: 'Store', group: 'Every business' },
      { path: 'products/billing-software', label: 'Billing Software With Business Analytics', short: 'Billing', group: 'Every business' },
      { path: 'products/print-shop-management', label: 'Print Shop Management System', short: 'Print Shop', group: 'Every business' },
      { path: 'products/loan-management', label: 'Loan Management System · Built to Order', short: 'Loan (built to order)', group: 'Every business' },
      { path: 'products/whatsapp-shop', label: 'WhatsApp Shop Management', short: 'WhatsApp Shop', group: 'Every business' },
      { path: 'products/whatsapp-automation', label: 'WhatsApp Integration and Work Automation', short: 'WhatsApp Automation', group: 'Every business' },
    ],
  }),
  section({
    id: 'industries',
    label: 'Industries',
    tagline: 'Built around how your sector works.',
    all: 'All Industries',
    groups: ['Industries'],
    links: [
      { path: 'industries/healthcare', label: 'Healthcare', short: 'Healthcare', group: 'Industries' },
      { path: 'industries/retail', label: 'Retail and Trade', short: 'Retail', group: 'Industries' },
      { path: 'industries/hospitality', label: 'Hospitality, Food and Travel', short: 'Hospitality', group: 'Industries' },
      { path: 'industries/professional-services', label: 'Professional and Property Services', short: 'Professional Services', group: 'Industries' },
    ],
  }),
];

/** Company pages, for the end of the menu. */
export const COMPANY_PAGES = [
  { path: 'work', label: 'Our work' },
  { path: 'about', label: 'About' },
  { path: 'careers', label: 'Careers' },
  { path: 'contact', label: 'Contact' },
];

const listed = new Set(SECTIONS.flatMap(({ links }) => links.map(({ path }) => path)));
const missing = Object.keys(PAGES).filter((path) => /^(services|products|industries)\//.test(path) && !listed.has(path));
if (missing.length) {
  throw new Error(`Add these pages to lib/navigation.ts, with a short name and a group: ${missing.join(', ')}`);
}

const isPublished = ({ path }: NavLink) => Object.hasOwn(PAGES, path);

export const NAV_SECTIONS: NavSection[] = SECTIONS.map(({ id, label, tagline, all, links }) => ({
  id,
  label,
  tagline,
  all,
  links: links.filter(isPublished).map(({ path, label: name }) => ({ path, label: name })),
}));

/** A footer group lists its first six pages. The "All services" and "All products" links lead to the rest. */
const GROUP_LIMIT = 6;

/** The footer shows Services and Products. Industries and the company pages are in the menu only. */
export const FOOTER_SECTIONS: FooterSection[] = SECTIONS.flatMap(({ id, label, all, groups, links }) => id === 'industries' ? [] : [{
  id,
  label,
  all,
  groups: groups
    .map((title) => ({
      title,
      links: links
        .filter((page) => page.group === title && isPublished(page))
        .slice(0, GROUP_LIMIT)
        .map(({ path, short }) => ({ path, label: short })),
    }))
    .filter((group) => group.links.length),
}]);
