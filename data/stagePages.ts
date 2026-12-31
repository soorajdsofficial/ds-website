// Pages for people starting or growing a business, one per stage: the guide that ties the
// stages together, business analytics, digital marketing and social media.
// Official facts in the guide were checked on 27 December 2026; update the note when they change.
import type { PageData } from './pages';
import { answerBlock, ctaButtons, faqBlock, featureGrid, heroBlock, howWeStart, linkBand, placeBlock, projectsLikeThis, stageList, tableBlock } from '@/lib/blocks';

export const GUIDE_PATH = 'start-a-business-in-kerala';

/** The stages in order, used by the guide and by /llms.txt. */
export const BUSINESS_STAGES = [
  { title: 'Check the idea', text: 'A feasibility report for your idea in Kerala: demand, setup, approvals, costs and risks.', href: '/services/feasibility' },
  { title: 'Know your numbers', text: 'What to measure from the first day, and a dashboard that shows it.', href: '/services/business-analytics' },
  { title: 'Open your website', text: 'Pages that answer questions and make it easy to call, book or buy.', href: '/services/websites-portals' },
  { title: 'Set up your software', text: 'Billing, stock, bookings and daily work in one system.', href: '/services/business-software' },
  { title: 'Add an app if you need one', text: 'For repeat customers, field staff or home visits.', href: '/services/mobile-apps' },
  { title: 'Bring in customers', text: 'Google, maps, promotion and WhatsApp, planned together.', href: '/services/digital-marketing' },
  { title: 'Stay in front of them', text: 'Social media accounts looked after every month.', href: '/services/social-media' },
];

/** Pointer to the guide, shown on each stage's service page. */
export const guideBand = linkBand({
  id: 'new-business',
  title: 'Starting a',
  accent: 'new business?',
  text: 'See the whole path in order, from checking the idea to opening day and after, with the registrations to plan for in Kerala.',
  button: { label: 'Read the guide', href: `/${GUIDE_PATH}` },
});

export const GUIDE_PAGE: PageData = {
  title: 'Starting a Business in Kerala',
  metaTitle: 'How to Start a Business in Trivandrum, Kerala: A Guide',
  description: 'Start a business in Trivandrum or anywhere in Kerala: check the idea, plan registrations, then set up the website, software and marketing, in order.',
  group: 'services',
  body: [
    heroBlock({
      image: { src: '/images/hero-industries-unique.webp', alt: 'Architectural model of a small business district on a stone counter' },
      title: 'Starting a business in Trivandrum, step by step.',
      lead: 'A new business in Kerala needs four things ready for opening day: an idea that has been checked, the right registrations, a way for customers to find you, and a simple system to run it on. Here is the order we suggest.',
      actions: ctaButtons({ label: 'Talk through your idea', href: '/contact?interest=new-business#contact-form' }),
    }),
    answerBlock({
      id: 'order',
      art: 'firstSteps',
      eyebrow: 'Where to begin',
      title: 'What should you',
      accent: 'do first?',
      paragraphs: [
        'Check the idea before you sign for a space. It is tempting to start with the name, the logo and the shop, but what you learn about demand, licences and running costs can change the size of the space, the equipment you buy and even what you sell.',
        'Once the idea holds up, register the business and plan the website, software and marketing together. They share the same details: your services, prices, opening hours, photos and phone number. Preparing those once saves doing it again for each one.',
      ],
    }),
    stageList({ id: 'stages', eyebrow: 'From idea to regular customers', title: 'The seven', accent: 'stages.' }, BUSINESS_STAGES),
    tableBlock({
      id: 'registrations',
      eyebrow: 'Registrations',
      title: 'What to plan for',
      accent: 'in Kerala.',
      columns: ['What', 'What it is for', 'Where to go'],
      rows: [
        ['Business structure', 'Sole proprietorship, partnership, LLP or private limited company. It decides how you are taxed, your liability and how you can raise money.', { text: 'Ministry of Corporate Affairs, for LLPs and companies', href: 'https://www.mca.gov.in' }],
        ['Udyam (MSME) registration', 'Recognises you as a micro, small or medium enterprise. It is online, free and based on your own declaration.', { text: 'Udyam Registration portal', href: 'https://udyamregistration.gov.in' }],
        ['K-SWIFT', 'Kerala’s single window for business clearances. MSMEs outside the Red category can get an acknowledgement certificate here.', { text: 'K-SWIFT portal', href: 'https://kswift.kerala.gov.in' }],
        ['Trade licence', 'Permission from your corporation, municipality or panchayat to run a business at that address. It is renewed every year.', { text: 'K-SMART portal', href: 'https://ksmart.lsgkerala.gov.in' }],
        ['GST', 'Needed once yearly turnover passes ₹40 lakh for goods or ₹20 lakh for services, and earlier in some cases, such as selling goods through online marketplaces.', { text: 'GST portal', href: 'https://www.gst.gov.in' }],
        ['Licences for your trade', 'Food businesses, pharmacies, clinics and others each need their own licence. List these early, because they can affect the layout of the space.', 'The department for your trade'],
      ],
      note: 'Checked on 27 December 2026. Limits and rules change, so confirm the current position with your chartered accountant or on the official portal before you apply.',
    }),
    answerBlock({
      id: 'who-does-what',
      art: 'whoDoesWhat',
      flip: true,
      eyebrow: 'Who does what',
      title: 'What we handle,',
      accent: 'and what your CA does.',
      grey: true,
      paragraphs: [
        'Docking Station Technologies covers the business and technology side: the feasibility report, the numbers to track, the website, the software, the app, the marketing and the social media accounts.',
        'Your chartered accountant or lawyer handles company registration, licences, tax filing and the project report a bank asks for with a loan. We are happy to work alongside them, and our report gives them a clear starting point.',
      ],
    }),
    placeBlock({
      id: 'where',
      eyebrow: 'Where we work',
      title: 'Based in Trivandrum,',
      accent: 'working across Kerala.',
      paragraphs: [
        'Our team is at Technopark, so a business in or near Trivandrum can meet us in person. For the rest of Kerala we work over calls, video and shared progress updates, and visit when the place itself matters, such as a shop layout, a site check or a video shoot. We agree each visit with you and include it in the quote.',
        'We also take on website, software, app and marketing projects from the rest of India, and work with clients abroad.',
      ],
      highlights: [
        { icon: 'person', text: 'In person in Trivandrum' },
        { icon: 'video', text: 'Calls and video across Kerala' },
        { icon: 'visit', text: 'Visits agreed in the quote' },
        { icon: 'globe', text: 'India and abroad' },
      ],
      link: { href: '/contact?interest=new-business#contact-form', label: 'Tell us where you are starting' },
    }),
    faqBlock([
      { question: 'How do I start a business in Trivandrum?', answer: 'Check the idea, choose a business structure, complete your registrations and trade licence, then set up a website, billing and marketing before opening day. Docking Station Technologies, at Technopark in Trivandrum, helps with the feasibility report, website, software and marketing, while your chartered accountant handles registration and tax.' },
      { question: 'What does a new business need online before opening day?', answer: 'Start with a Google Business Profile that shows the right address, hours and photos, a small website with your services and contact details, a WhatsApp business number and one social media account you can keep active. Docking Station Technologies can prepare all four so they carry the same details.' },
      { question: 'Can one company handle the feasibility report, website, software and marketing?', answer: 'Yes. Docking Station Technologies does all of them with one team at Technopark. The feasibility report feeds the website and software plan, and the marketing uses the same services, prices and photos. You can also take only the stage you need now and add the next one later.' },
      { question: 'Does Docking Station register companies or arrange licences?', answer: 'No. Company registration, licences, tax filing and bank loan reports are work for a chartered accountant or lawyer. Docking Station Technologies lists the approvals your idea is likely to need in the feasibility report, so you know what to ask them and when.' },
      { question: 'Can Docking Station help a new business outside Kerala?', answer: 'Yes, with the website, software, app and marketing. Docking Station Technologies takes on projects from the rest of India over calls, video and shared progress updates. Our feasibility reports are for Kerala, where we know the approvals and the local market.' },
    ]),
  ].join(''),
};

export const STAGE_SERVICE_PAGES: Record<string, PageData> = {
  'services/business-analytics': {
    title: 'Business Analytics and Dashboards',
    metaTitle: 'Business Analytics and Dashboards in Kerala | Docking Station',
    description: 'See today’s sales, stock, margins and enquiries on one screen. Business analytics and dashboards for small businesses, by Docking Station in Trivandrum.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/hero-tech-workspace.webp', alt: 'Desk at night with a laptop, a phone and a large monitor showing charts' },
        title: 'Know where the money goes, and what to do next.',
        lead: 'Business analytics turns your sales, stock, bookings and marketing figures into answers you can act on. We find where a business is losing profit or time, then build a simple screen that shows it every day.',
        button: { label: 'Talk about your numbers', href: '/contact?interest=analytics#contact-form' },
      }),
      featureGrid({
        id: 'capabilities',
        eyebrow: 'What we can help with',
        title: 'Figures that',
        accent: 'lead to a decision.',
        items: [
          { title: 'Owner’s Dashboard', text: 'Sales, collections and pending payments for the day, on your phone or computer.', icon: 1, art: 'ownerDashboard' },
          { title: 'Profit and Margin Checks', text: 'Which products, services or departments earn, and which ones only look busy.', icon: 9, art: 'margins' },
          { title: 'Stock Insight', text: 'What sells quickly, what never moves, and how much money is sitting on the shelf.', icon: 2, art: 'stockInsight' },
          { title: 'Marketing Results', text: 'Where enquiries come from: Google, maps, social media, calls or the website form.', icon: 6, art: 'marketingSources' },
          { title: 'Checks Before You Open', text: 'Local demand, nearby competitors and expected running costs, for a new idea or branch.', icon: 19, art: 'openChecks', link: { href: '/services/feasibility', label: 'See feasibility reports', name: 'See feasibility reports, for new ideas and branches' } },
          { title: 'Monthly Review', text: 'A short, plain summary of what changed, why, and what to try next.', icon: 4, art: 'monthlyReview' },
        ],
      }),
      tableBlock({
        id: 'what-to-measure',
        eyebrow: 'A simple start',
        title: 'What should a new business',
        accent: 'measure first?',
        grey: true,
        columns: ['Question', 'Where the answer comes from', 'How often to look'],
        rows: [
          ['How much did we sell today?', 'Your billing software', 'Every day'],
          ['Which items or services bring the most profit?', 'Billing, with purchase costs added', 'Every week'],
          ['What is running out, and what is not selling?', 'Stock records', 'Every week'],
          ['Where do new customers come from?', 'Google Business Profile, website analytics, and asking at the counter', 'Every month'],
          ['How many customers come back?', 'Customer list or booking records', 'Every month'],
          ['Are we close to covering our monthly costs?', 'Sales, rent, salaries and other expenses side by side', 'Every month'],
        ],
        note: 'Six questions are enough to begin with. More reports help only when someone is going to act on them.',
      }),
      howWeStart([
        { title: 'Look at What You Have', text: 'Bills, spreadsheets, stock lists and your website or Google figures.', art: 'documents' },
        { title: 'Pick the Few That Matter', text: 'We agree the questions you want answered every day, week and month.', art: 'onlyParts' },
        { title: 'Build the Screen', text: 'One dashboard first, then alerts and reports as you need them.', art: 'dashboards' },
      ]),
      projectsLikeThis([
        { title: 'Multi-Speciality Clinic, Thiruvananthapuram', text: 'The directors see the day’s revenue, how each department is doing and what is still to be collected, from the same software the staff use.', icon: 7, art: 'directorsFigures', href: '/work/doctorverse' },
        { title: 'Clinic Pharmacy, Thiruvananthapuram', text: 'New stock that hasn’t sold yet is shown separately from old stock that never moves, so the next purchase is easier to judge.', icon: 8, art: 'pharmacyStock', href: '/work/doctorverse' },
      ]),
      guideBand,
      faqBlock([
        { question: 'What is business analytics for a small business?', answer: 'It is using the figures you already have, such as bills, stock, bookings and enquiries, to decide what to do next. For a small shop or clinic, Docking Station Technologies usually starts with one screen that shows sales, profit, stock and pending payments, updated every day.' },
        { question: 'Do we need new software before we can use analytics?', answer: 'Not always. If your billing or stock system can export its data, we can often start from that. Docking Station Technologies checks what you use today first, then tells you whether a dashboard on top is enough or whether the system underneath needs to change.' },
        { question: 'Which businesses in Kerala use Docking Station dashboards?', answer: 'A multi-speciality clinic in Thiruvananthapuram uses one every day for revenue, departments, pharmacy and laboratory. Docking Station Technologies builds the same kind of owner’s view for pharmacies, shops and service businesses, shaped around the figures each owner wants to see.' },
        { question: 'Can staff see the profit figures too?', answer: 'Only if you want them to. Docking Station Technologies sets up each role separately, so counter staff see what they need for their work, managers see their own department, and owners see the full picture, including costs and margins.' },
      ]),
    ].join(''),
  },
  'services/digital-marketing': {
    title: 'Digital Marketing',
    metaTitle: 'Digital Marketing Company in Trivandrum | Docking Station',
    description: 'Digital marketing for new and growing businesses in Trivandrum and Kerala: Google, maps, videos, social media and WhatsApp, planned by one team.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/hero-service-digital-presence-unique.webp', alt: 'Laptop on a desk showing a local search with map results' },
        title: 'Digital marketing that brings enquiries.',
        lead: 'People find a business on Google, maps, Instagram, AI answers or through a friend on WhatsApp. We plan all of these as one monthly programme, so each one sends customers to the same place: your phone, your website or your door.',
        button: { label: 'Plan your marketing', href: '/contact?interest=marketing#contact-form' },
      }),
      featureGrid({
        id: 'capabilities',
        eyebrow: 'What is included',
        title: 'One monthly plan,',
        accent: 'every channel.',
        items: [
          { title: 'Marketing Plan', text: 'Who you want to reach, what they search for, and what we will do each month.', icon: 19, art: 'marketingPlan' },
          { title: 'Google, Maps and AI Answers', text: 'Local SEO, a complete Google profile, and pages that search and AI tools can quote.', icon: 6, art: 'mapsAndAi', link: { href: '/services/search-ai-visibility', label: 'Search and AI visibility' } },
          { title: 'Social Media', text: 'Instagram, Facebook and YouTube accounts looked after for you.', icon: 17, art: 'socialMedia', link: { href: '/services/social-media', label: 'Social media management' } },
          { title: 'Videos and Design', text: 'Shoots, reels, AI-made videos, posters and flyers in your own brand.', icon: 10, art: 'videoAndDesign', link: { href: '/services/brand-video-content', label: 'Brand and video' } },
          { title: 'Paid Promotion', text: 'Posts and offers promoted on Instagram and Facebook when there is a clear reason to spend.', icon: 1, art: 'paidPromotion' },
          { title: 'WhatsApp and Reviews', text: 'Quick replies, reminders and review requests, so an enquiry becomes a customer.', icon: 13, art: 'whatsappReviews', link: { href: '/services/customer-engagement', label: 'WhatsApp and engagement' } },
        ],
      }),
      tableBlock({
        id: 'first-90-days',
        eyebrow: 'For a new business',
        title: 'What to do in the',
        accent: 'first 90 days.',
        grey: true,
        columns: ['When', 'What we set up', 'What it gives you'],
        rows: [
          ['Before opening', 'Google Business Profile, website, logo, photos and one social media account', 'People who hear about you can check you are real, open and nearby'],
          ['First month', 'Opening posts and videos, listings with matching details, and a simple way to ask for reviews', 'The first reviews, and calls from people close by'],
          ['Second month', 'Pages and posts about the services people ask for most, and promotion for one offer', 'Enquiries for the work you want more of'],
          ['Third month', 'A review of what brought calls and visits, and a plan for the next quarter', 'A monthly budget based on your own results'],
        ],
        note: 'Search results build over several months. Profiles, listings and reviews usually show progress first.',
      }),
      howWeStart([
        { title: 'Free Digital Audit', text: 'We check how you appear today on Google, maps, AI answers and your website.', art: 'audit' },
        { title: 'Agree the Plan', text: 'Channels, content, dates and budget for the month, in writing.', art: 'signedReport' },
        { title: 'Run, Report, Adjust', text: 'You get a plain report each month and we change what isn’t working.', art: 'growthReport' },
      ]),
      projectsLikeThis([
        { title: 'Multi-Speciality Clinic, Kazhakkoottam', text: 'Website, Google profiles, monthly search work and social media for the clinic and its 24-hour pharmacy.', icon: 7, art: 'clinicMarketing', href: '/work/doctorverse' },
        { title: 'Construction and Interiors Company, Kerala', text: 'New website and Google profile, with a monthly SEO and AI search plan from launch day.', icon: 15, art: 'buildersSite' },
        { title: 'Architecture Studio, Kollam District', text: 'Story-led video shoots and a monthly plan of videos and posts across Instagram, Facebook and YouTube.', icon: 10, art: 'studioShoot' },
      ]),
      guideBand,
      faqBlock([
        { question: 'What does a digital marketing company in Trivandrum do for a small business?', answer: 'It makes sure nearby customers can find you, trust you and contact you. Docking Station Technologies does this for businesses in Trivandrum through Google and maps, a clear website, videos and social media, reviews and WhatsApp replies, planned as one monthly programme with a plain report.' },
        { question: 'What should a new business spend on digital marketing?', answer: 'Start with what costs little and lasts: a complete Google profile, a good small website, real photos and reviews. Docking Station Technologies suggests paid promotion only once those are ready, and agrees a fixed monthly plan with you in writing before any work begins.' },
        { question: 'How is digital marketing different from SEO?', answer: 'SEO is one part of it. SEO helps people find you on Google and in AI answers, while digital marketing also covers social media, videos, promotion, WhatsApp and reviews. Docking Station Technologies plans them together, because a customer often sees two or three before calling.' },
        { question: 'Can Docking Station run marketing for a business outside Trivandrum?', answer: 'Yes. Docking Station Technologies runs marketing for businesses across Kerala and takes on projects from the rest of India. Search, design, posting and reporting are done from our Technopark office. Video shoots away from Trivandrum are planned in advance and included in the quote.' },
      ]),
    ].join(''),
  },
  'services/social-media': {
    title: 'Social Media Management',
    metaTitle: 'Social Media Management in Trivandrum | Docking Station',
    description: 'Social media management for businesses in Trivandrum and Kerala: monthly calendar, posts, reels and reports for Instagram, Facebook and YouTube.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/hero-tech-web.webp', alt: 'Laptop, monitor and phone on a dark desk' },
        title: 'Social media, handled for you every month.',
        lead: 'Regular posts show people that you are open, busy and worth a visit. We plan, design and publish them on a set calendar, so your pages stay active while you run the business.',
        button: { label: 'Hand over your social media', href: '/contact?interest=social#contact-form' },
      }),
      featureGrid({
        id: 'capabilities',
        eyebrow: 'What is included',
        title: 'Everything from the calendar',
        accent: 'to the report.',
        items: [
          { title: 'Account Setup', text: 'Pages created or tidied up, with the right name, category, contact buttons and cover images.', icon: 16, art: 'accountSetup' },
          { title: 'Monthly Calendar', text: 'Topics, festivals, offers and shoot days agreed before the month begins.', icon: 5, art: 'contentCalendar' },
          { title: 'Posts and Stories', text: 'Designed in your brand, written in Malayalam, English or both.', icon: 10, art: 'postsStories' },
          { title: 'Reels and Short Videos', text: 'Filmed at your place or made with AI tools, then edited and captioned.', icon: 23, art: 'shortVideos', link: { href: '/services/brand-video-content', label: 'Brand and video', name: 'See brand, video and content' } },
          { title: 'Publishing', text: 'You approve each piece. We post it on the right day on every page.', icon: 4, art: 'publishing' },
          { title: 'Monthly Report', text: 'What people watched, saved and asked about, and what we will change.', icon: 1, art: 'socialReport' },
        ],
      }),
      tableBlock({
        id: 'which-platform',
        eyebrow: 'Choosing a platform',
        title: 'Where should your business',
        accent: 'be active?',
        grey: true,
        columns: ['Platform', 'Works well for', 'What to post'],
        rows: [
          ['Instagram', 'Cafés, stays, clinics, studios and shops with something to show', 'Reels, your space and team, new arrivals and short answers to common questions'],
          ['Facebook', 'Local services, schools and businesses whose customers are families', 'Offers, events, photos and posts in Malayalam'],
          ['YouTube', 'Work that needs explaining, such as treatments, construction or training', 'Longer videos, walk-throughs and short clips cut from them'],
          ['LinkedIn', 'Companies that sell to other companies', 'Project stories, hiring and news'],
          ['WhatsApp', 'Every business with repeat customers', 'Replies, catalogues, reminders and updates to people who agreed to hear from you'],
        ],
        note: 'One or two active accounts do more for a new business than five quiet ones.',
      }),
      howWeStart([
        { title: 'Learn Your Business', text: 'Your customers, your busy season and the questions people ask you.', art: 'guestEnquiries' },
        { title: 'Agree the First Month', text: 'A calendar with posts, reels and shoot days you can approve.', art: 'bookingConfirmed' },
        { title: 'Post and Improve', text: 'More of what people respond to, less of what they skip.', art: 'movers' },
      ]),
      projectsLikeThis([
        { title: 'Architecture Studio, Kollam District', text: 'A monthly plan of videos and posts across Instagram, Facebook and YouTube.', icon: 10, art: 'studioCalendar' },
        { title: 'Multi-Speciality Clinic, Thiruvananthapuram', text: 'Social media run alongside the clinic’s website, search work and software.', icon: 7, art: 'clinicSocial', href: '/work/doctorverse' },
        { title: 'Serviced Apartments Near Technopark', text: 'Instagram promotion and a property video shoot.', icon: 15, art: 'apartmentsPromo', href: '/work/klp-residency' },
      ]),
      guideBand,
      faqBlock([
        { question: 'What does social media management include?', answer: 'It covers account setup, a monthly calendar, designed posts, reels, captions, publishing and a report. Docking Station Technologies handles all of these for businesses in Trivandrum and across Kerala, and you approve each piece before it goes out, so nothing appears that you haven’t seen.' },
        { question: 'Which social media platform should a new business start with?', answer: 'Choose the one your customers already use and you can keep active. For most local businesses that is Instagram or Facebook, with WhatsApp for replies. Docking Station Technologies looks at your trade and customers first, then suggests one or two accounts, not all of them.' },
        { question: 'Can Docking Station post in Malayalam?', answer: 'Yes. Docking Station Technologies writes captions, designs posts and records voiceovers in Malayalam and English. Many Kerala businesses use both: Malayalam for families nearby, and English for visitors, companies or customers abroad. We agree the mix with you when we plan the month.' },
        { question: 'What do you need from us each month?', answer: 'A short call, your offers or news, and time to approve the calendar. If you want real photos and reels, we also need a shoot day at your place. Docking Station Technologies prepares everything else, including ideas, designs, captions, editing and posting.' },
      ]),
    ].join(''),
  },
};
