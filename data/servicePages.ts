// Service pages (content plan, version 2, phase 3). Every page uses the same layout:
// hero, six tiles, how we start, projects like this and its own FAQ.
import type { PageData } from './pages';
import { answerBlock, faqBlock, featureGrid, heroBlock, howWeStart, projectsLikeThis, tableBlock } from '@/lib/blocks';
import { guideBand, STAGE_SERVICE_PAGES } from './stagePages';

const TILES = { id: 'capabilities', eyebrow: 'What we can help with', title: 'A scope built', accent: 'around your business.' };

export const SERVICE_PAGES: Record<string, PageData> = {
  'services/search-ai-visibility': {
    title: 'Search and AI Visibility',
    metaTitle: 'Local SEO and AI Search Visibility (AEO, GEO) | Docking Station',
    description: 'Be found on Google, on maps and in AI answers like ChatGPT, with correct listings, answered reviews and monthly reports. Start with a free Digital Audit.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/ds-service-digital-presence-hero.webp', alt: 'Street of lit shopfronts and palm trees at dusk' },
        title: 'Be the business people find, on Google and in AI answers.',
        lead: 'Customers in Trivandrum now ask Google, maps and AI assistants like ChatGPT which clinic, shop or studio to choose. We make sure your details are right everywhere, your reviews are answered, and the answers they get point to you.',
        button: { label: 'Talk about your visibility', href: '/contact?interest=growth#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'Business Listings', text: 'Make your business details easier to find and keep important information consistent.', icon: 15, art: 'listings' },
          { title: 'AI Search Visibility', text: 'Shape what AI assistants say about your business, with clear pages and facts they can quote.', icon: 23, art: 'aiSearch' },
          { title: 'Local SEO & Maps', text: 'Improve how your business appears in local search results and map listings when nearby customers look for your services.', icon: 6, art: 'localMaps' },
          { title: 'Reviews and Reputation', text: 'Ask happy customers for reviews at the right moment, and reply to every review on time.', icon: 13, art: 'reviews' },
          { title: 'Digital Audit', text: 'Start with a review of your website, business listings and search presence.', icon: 9, art: 'audit' },
          { title: 'Monthly Growth Reports', text: 'A plain report each month: where you appear, what changed, and what we do next.', icon: 1, art: 'growthReport' },
        ],
      }),
      howWeStart([
        { title: 'Free Digital Audit', text: 'We score how you appear on Google, maps, AI answers and your website.', art: 'report' },
        { title: 'Fix the Basics', text: 'Correct listings, categories, hours and contact details everywhere.', art: 'accountSetup' },
        { title: 'Grow Every Month', text: 'Pages, posts and reviews that keep you ahead of nearby competitors.', art: 'movers' },
      ]),
      projectsLikeThis([
        { title: 'Multi-Speciality Clinic, Kazhakkoottam', text: 'Website, Google profiles for the clinic and its 24-hour pharmacy, and monthly search work for local searches such as “dermatologist near me”.', icon: 7, art: 'clinicSearch', href: '/work/doctorverse' },
        { title: 'Construction and Interiors Company, Kerala', text: 'New website and Google profile, with a monthly SEO and AI search plan from launch day.', icon: 15, art: 'buildersSite' },
        { title: 'Architecture Studio, Kollam District', text: 'Website restructured so AI assistants describe the studio and its work correctly.', icon: 10, art: 'architectAi' },
      ]),
      faqBlock([
        { question: 'What is AI search visibility, or AEO and GEO?', answer: 'AI search visibility means making sure assistants like ChatGPT, Gemini and Google’s AI answers describe your business correctly and recommend it. AEO (answer engine optimisation) and GEO (generative engine optimisation) are the methods. Docking Station Technologies writes clear pages, FAQs and structured data that these assistants can read and quote.' },
        { question: 'How is local SEO different from AI search optimisation?', answer: 'Local SEO helps you rank on Google Search and Maps when nearby customers search. AI search optimisation helps assistants choose and quote you in a written answer. They overlap: correct listings, reviews and clear pages help both. Docking Station Technologies works on both together, so you appear wherever customers ask.' },
        { question: 'How soon do search and AI visibility results show?', answer: 'Fixes to your Google Business Profile and listings often show within a few weeks. Rankings and AI answers build over several months of steady work on pages, reviews and content. We report progress every month, so you can see what is moving and what comes next.' },
        { question: 'Does Docking Station manage Google Business Profiles and reviews?', answer: 'Yes. We set up or correct your Google Business Profile, choose the right categories, keep hours and photos current, post updates and reply to reviews. We also help you ask happy customers for reviews at the right moment, usually on WhatsApp after a visit.' },
      ]),
    ].join(''),
  },
  'services/brand-video-content': {
    title: 'Brand, Video and Social Content',
    metaTitle: 'Branding and Video Production in Kerala | Docking Station',
    description: 'Logos, brand kits, real and AI-made videos, reels and monthly social media posts for businesses in Kerala and abroad, from one team in Technopark.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/hero-careers-unique.webp', alt: 'Studio workbench with a drawing tablet, notebooks, headphones and electronics' },
        title: 'Branding, video and social content in Trivandrum.',
        lead: 'Look the part, and stay in front of your customers. A clear brand, regular videos and useful posts keep your business in people’s minds between visits. We plan, shoot, edit and post, so your team can focus on the work.',
        button: { label: 'Plan your content with us', href: '/contact?interest=content#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'Logo and Brand Kit', text: 'A logo, colours and templates that look the same on your board, website and posts.', icon: 10, art: 'brandKit' },
          { title: 'Video Shoots', text: 'On-site shoots with a story script, for your space, your team and your work.', icon: 12, art: 'videoShoot' },
          { title: 'AI-Made Videos', text: 'Quick, polished videos for offers and explainers, without a full shoot.', icon: 23, art: 'aiVideo' },
          { title: 'Reels and Social Posts', text: 'A monthly plan of reels and posts for Instagram, Facebook and YouTube.', icon: 5, art: 'reels' },
          { title: 'Malayalam and English', text: 'Voiceovers and captions in the language your customers speak.', icon: 18, art: 'twoLanguages' },
          { title: 'Print and Display Design', text: 'Flyers, boards, brochures and frontage designs that match your brand.', icon: 14, art: 'printDesign' },
        ],
      }),
      howWeStart([
        { title: 'Get to Know You', text: 'Your customers, your season and what makes you different.', art: 'customerView' },
        { title: 'Agree a Monthly Plan', text: 'Shoot days, video count and post calendar, set out in advance.', art: 'contentCalendar' },
        { title: 'Create and Post', text: 'You approve each piece, we publish and report what worked.', art: 'publishing' },
      ]),
      projectsLikeThis([
        { title: 'Architecture Studio, Kollam District', text: 'Story-led video shoots and a monthly plan of videos and posts across Instagram, Facebook and YouTube.', icon: 10, art: 'studioShoot' },
        { title: 'Serviced Apartments Near Technopark', text: 'Instagram promotion, a property video shoot and a new frontage.', icon: 15, art: 'apartmentsPromo', href: '/work/klp-residency' },
        { title: 'New Optical Shop, Kerala', text: 'Logo, full brand kit and website ahead of opening day.', icon: 9, art: 'opticalLaunch' },
        { title: 'Clinic Team, Thiruvananthapuram', text: 'Short Malayalam training videos so every role could learn the new clinic software.', icon: 7, art: 'trainingVideos' },
      ]),
      faqBlock([
        { question: 'Does Docking Station shoot videos on location?', answer: 'Yes. Docking Station Technologies plans and shoots videos at your clinic, shop, studio or property, with a story script agreed in advance. We handle filming, editing, music, captions and voiceovers in Malayalam or English, so the finished video is ready to post.' },
        { question: 'What are AI-made videos, and when do they make sense?', answer: 'AI-made videos are built with AI tools for visuals and voice instead of a camera shoot. Docking Station Technologies uses them for offers, explainers and quick updates where speed matters. For your space, your team and real customers, we still recommend a proper shoot, and most plans mix both.' },
        { question: 'How many videos and posts does a monthly content plan include?', answer: 'It depends on your goals and season. A typical plan includes several videos and around twenty posts a month across Instagram, Facebook and YouTube. We agree the counts, shoot days and calendar before the month starts, so there are no surprises.' },
        { question: 'Can Docking Station design our logo and brand kit?', answer: 'Yes. We design logos and full brand kits: colours, fonts, post templates, signboards and print material. We often do this for new businesses before opening day, so the board, the website and the first posts all look like one brand.' },
      ]),
    ].join(''),
  },
  'services/websites-portals': {
    title: 'Websites and Portals',
    metaTitle: 'Website Development in Trivandrum, Kerala | Docking Station',
    description: 'Website development in Trivandrum for new and growing businesses: company, multi-branch and Malayalam-English sites, and customer portals.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/ds-service-websites-portals-hero.webp', alt: 'Open glass doors leading into a bright office lobby' },
        title: 'Website development in Trivandrum that brings enquiries.',
        lead: 'A better front door to your business. Your website is often the first thing a customer sees. We build sites that answer their questions, work well on a phone, and make it easy to call, book or ask for a quote, in English, Malayalam or any language your customers use.',
        button: { label: 'Talk about your website', href: '/contact?interest=website#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'Company Websites', text: 'Explain your business through a clear page structure, purposeful content and direct enquiry paths.', icon: 15, art: 'companySite' },
          { title: 'Multi-Location Websites', text: 'Connect branches in one website, with dedicated location information and navigation.', icon: 6, art: 'multiLocation' },
          { title: 'Multilingual Websites', text: 'Structure content for different languages and audiences without losing consistency.', icon: 18, art: 'multilingual' },
          { title: 'Customer Portals', text: 'Plan secure access to the information and workflows customers need.', icon: 16, art: 'customerPortal' },
          { title: 'Partner & Vendor Portals', text: 'Give distributors, suppliers or partners a dedicated space for orders, documents and status updates.', icon: 17, art: 'partnerPortal' },
          { title: 'Fast, Mobile-First and AI-Ready', text: 'Pages that load quickly on a phone and are clear enough for search engines and AI assistants to read and quote.', icon: 23, art: 'fastMobile' },
        ],
      }),
      tableBlock({
        id: 'which-website',
        eyebrow: 'For a new business',
        title: 'What kind of website',
        accent: 'do you need first?',
        grey: true,
        columns: ['Your business', 'Start with', 'Add later'],
        rows: [
          ['Clinic, salon or service', 'Services, timings, team and a booking form', 'Online slots linked to your software'],
          ['Shop or showroom', 'Catalogue, location, and enquiries on WhatsApp', 'Online ordering and payment'],
          ['Café, stay or resort', 'Photos, menu or rooms, map and direct contact', 'Table or room booking'],
          ['Builder, architect or consultant', 'Completed work, services and a quote form', 'Project pages in more detail'],
          ['Company with branches', 'One site with a page for each branch', 'A portal for dealers or customers'],
        ],
        note: 'Every site we build in Trivandrum starts with phone visitors in mind, because that is how most people will first see it.',
      }),
      howWeStart([
        { title: 'Map What Customers Ask', text: 'The questions they have before they call you.', art: 'guestEnquiries' },
        { title: 'Design the Key Pages', text: 'You see and approve the layout before we build.', art: 'designApproval' },
        { title: 'Build, Launch and Look After It', text: 'With updates whenever you need them.', art: 'websitesPortals' },
      ]),
      projectsLikeThis([
        { title: 'Hardware Showroom, Varkala', text: 'An English and Malayalam catalogue where customers browse by brand, build a quote list or send their own materials list on WhatsApp.', icon: 0, art: 'hardwareCatalogue', href: '/work/city-hardwares' },
        { title: 'Gold Loan Company, Kerala', text: 'The day’s gold rate, a loan calculator and a branch finder.', icon: 1, art: 'goldLoanSite', href: '/work/klp-finance' },
        { title: 'Serviced Apartments and Homestay, Thiruvananthapuram', text: 'Separate pages for each stay, with enquiries by form, phone or WhatsApp.', icon: 15, art: 'stayPages', href: '/work/klp-residency' },
      ]),
      guideBand,
      faqBlock([
        { question: 'Can Docking Station build our website in Malayalam and English?', answer: 'Yes. Docking Station Technologies builds bilingual websites in Malayalam and English, and in other languages where needed. Each language gets properly written pages rather than a rough translation, and visitors can switch with one tap. Our hardware and driving school clients both use bilingual sites.' },
        { question: 'What is a customer or partner portal?', answer: 'A portal is a private area of your website where customers, dealers or partners sign in to see their own orders, documents, bookings or status updates. Docking Station Technologies builds portals that connect to your business software, so the information is always current without your staff sending it by hand.' },
        { question: 'Will our new website work well on phones?', answer: 'Yes. Most of your visitors arrive on a phone, so we design every page for small screens first. Pages load quickly, buttons are easy to tap, and calling, messaging on WhatsApp or asking for a quote takes one or two taps.' },
        { question: 'Can we update our website ourselves after launch?', answer: 'Yes, where you need to. We can include an admin panel to add products, prices, offers or news yourself. If you would rather not, our team makes the changes for you as part of looking after the site.' },
        { question: 'Does Docking Station handle hosting and domains?', answer: 'Yes. Tell us what you already use and what you need. We can set up hosting and your domain, or work with the ones you have, and we agree who is responsible for what as part of the project scope.' },
      ]),
    ].join(''),
  },
  'services/mobile-apps': {
    title: 'Mobile Apps',
    metaTitle: 'Mobile App Development in Trivandrum | Docking Station',
    description: 'Mobile app development in Trivandrum, Kerala: Android and iPhone apps for customers and staff, connected to your website and business software.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/hero-tech-mobile.webp', alt: 'Two phones showing an online store and an appointment booking calendar' },
        title: 'Mobile app development in Trivandrum, for customers and staff.',
        lead: 'An app your customers keep, and your team actually uses. We build apps for booking, ordering, records and field work, and connect them to the systems you already run, so nothing has to be typed twice.',
        button: { label: 'Discuss your app', href: '/contact?interest=mobile-app#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'Customer Apps', text: 'Booking, ordering, repeat purchases and updates in your customer’s pocket.', icon: 17, art: 'customerApp' },
          { title: 'Staff and Field Apps', text: 'Visits, checklists and billing on the go.', icon: 4, art: 'fieldApp' },
          { title: 'Installable Web Apps', text: 'App-like tools that open from a phone’s home screen, without an app store.', icon: 2, art: 'webApp' },
          { title: 'Connected to Your Systems', text: 'One database behind your app, website and office software.', icon: 22, art: 'connectedSystems' },
          { title: 'Notifications', text: 'Reminders and updates by push message, WhatsApp or email.', icon: 13, art: 'notifications' },
          { title: 'Store Launch and Updates', text: 'We publish the app and keep it updated as phones and stores change.', icon: 3, art: 'storeLaunch' },
        ],
      }),
      answerBlock({
        id: 'need-an-app',
        art: 'appOrWebsite',
        eyebrow: 'For a new business',
        title: 'Do you need an app,',
        accent: 'or a good website?',
        grey: true,
        paragraphs: [
          'Start with a website if most customers will visit once or twice. Choose an app when the same people come back every week, when your staff work away from the counter, or when you need the phone’s camera, location or notifications.',
          'If you are not sure, an installable web app is a sensible middle step. It opens from the home screen like an app and can become a store app later.',
        ],
      }),
      howWeStart([
        { title: 'Agree What It Must Do', text: 'The two or three things people will open it for.', art: 'marketingPlan' },
        { title: 'Try the Screens', text: 'You tap through the design on your own phone before we build.', art: 'mobileApps' },
        { title: 'Build, Test and Publish', text: 'Then keep it updated as phones change.', art: 'review' },
      ]),
      projectsLikeThis([
        { title: 'Home Care Doctors, Thiruvananthapuram', text: 'A phone app the visiting doctor installs from the browser to see the visit, record care and bill on the spot.', icon: 7, art: 'homeDoctorApp' },
        { title: 'Healthcare Group, Kerala', text: 'A patient app connected to the clinic’s own system for bookings and records (in build).', icon: 5, art: 'patientApp' },
      ]),
      guideBand,
      faqBlock([
        { question: 'Does Docking Station build Android and iPhone apps?', answer: 'Yes. Docking Station Technologies builds apps for Android and iPhone, for customers and for staff. Our apps connect to the same database as your website and business software, so bookings, orders and records stay in one place. We help you decide whether a store app or an installable web app suits you better.' },
        { question: 'What is an installable web app, and when is it enough?', answer: 'An installable web app opens from a phone’s home screen like an app, but runs from your website, so there is no app store approval or download. Docking Station Technologies recommends one for staff tools and early versions, and a store app when customers need it in their app store.' },
        { question: 'Can a new app connect to the software we already use?', answer: 'Usually, yes. We connect apps to your existing website, billing or clinic software through a shared database or an API, so bookings, orders and records appear in one place. We check what your current system allows before we plan the app.' },
        { question: 'Who publishes the app and keeps it updated?', answer: 'We publish the app on Google Play and the App Store under your business account, then keep it updated as Android, iOS and store rules change. New features are added in planned releases, so your users always have a working, current app.' },
      ]),
    ].join(''),
  },
  'services/booking-ecommerce': {
    title: 'Booking, Ordering and E-Commerce',
    metaTitle: 'Booking and E-commerce Development | Docking Station',
    description: 'Give customers an easier path to appointments, reservations and online purchases with booking, ordering and e-commerce systems by Docking Station.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/ds-service-booking-commerce-hero.webp', alt: 'Reception counter with a tablet, card payment terminal and service bell' },
        title: 'Online booking and e-commerce websites in Kerala.',
        lead: 'Make the next booking or purchase easier. Customers want to book a slot, reserve a seat or place an order the moment they decide, even at midnight. We build the path from “I want this” to “confirmed”, and send the details straight to your team.',
        button: { label: 'Talk about online booking', href: '/contact?interest=booking#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'Appointment Booking', text: 'Help customers find the right service and request or book their next appointment.', icon: 5, art: 'appointment' },
          { title: 'Reservations', text: 'Plan booking journeys for hospitality, stays and service businesses.', icon: 15, art: 'reservations' },
          { title: 'Online Stores', text: 'Organise products and ordering around the way your customers shop.', icon: 2, art: 'onlineStore' },
          { title: 'Service Ordering', text: 'Turn service information into a clear path from selection to enquiry or order.', icon: 0, art: 'serviceOrdering' },
          { title: 'Payment & Checkout Flows', text: 'Make online payments, deposits and order confirmations simple and reliable for customers.', icon: 16, art: 'checkout' },
          { title: 'Order & Slot Notifications', text: 'Send automatic booking confirmations, reminders and order status updates.', icon: 13, art: 'orderAlerts' },
        ],
      }),
      howWeStart([
        { title: 'Walk Through Your Bookings or Orders Today', art: 'orderList' },
        { title: 'Design the Shortest Path for the Customer', art: 'reservationPath' },
        { title: 'Connect It to Your Team', text: 'With confirmations on WhatsApp and the booking in your system.', art: 'messages' },
      ]),
      projectsLikeThis([
        { title: 'Print and Signage Studio, Kerala', text: 'An online storefront with hundreds of products, options and online payment, with WhatsApp afterwards for names, dates and photos.', icon: 10, art: 'printStorefront', href: '/work/drona' },
        { title: 'Multi-Speciality Clinic, Kazhakkoottam', text: 'Patients book free slots from the website or WhatsApp straight into the clinic’s system.', icon: 7, art: 'clinicBooking', href: '/work/doctorverse' },
        { title: 'Driving School, Thiruvananthapuram', text: 'Learners compare courses and reserve a seat online before visiting.', icon: 5, art: 'drivingSchool', href: '/work/medayil' },
      ]),
      faqBlock([
        { question: 'Can customers book and pay online on our website?', answer: 'Yes. Docking Station Technologies builds booking and checkout flows where customers pick a service, slot or product, pay online where it suits you, and get a confirmation straight away. You choose what needs full payment, a deposit, or payment at your counter.' },
        { question: 'Do online bookings reach our team straight away?', answer: 'Yes. Each booking or order goes into your system the moment it is made, and your team can get a WhatsApp or email alert. Docking Station Technologies connects it to the software you use, so nobody copies details from one screen to another.' },
        { question: 'Can Docking Station build an online store for our products?', answer: 'Yes. We build online stores with clear categories, product options, search and online payment. For shops with large ranges we organise hundreds of products into easy categories, and connect the store to your billing and stock so prices and availability stay right.' },
        { question: 'Can customers ask for a quote instead of a fixed-price order?', answer: 'Yes. For custom work like printing, hardware material lists or interiors, we build quote flows: customers choose options or upload their list, and your team receives a ready-to-price request on WhatsApp or email, then replies with the final price.' },
      ]),
    ].join(''),
  },
  'services/customer-engagement': {
    title: 'Customer Engagement and WhatsApp',
    metaTitle: 'Customer Engagement and WhatsApp | Docking Station',
    description: 'Booking confirmations, reminders, follow-ups and review requests on WhatsApp, sent from your own business number and set up by Docking Station.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/ds-service-customer-engagement-hero.webp', alt: 'Café with outdoor tables and warm lights in the evening' },
        title: 'WhatsApp and customer messages for businesses in Kerala.',
        lead: 'Reply on time, every time, on the app your customers already use. Most customers would rather send a WhatsApp message than call. We connect WhatsApp to your business so bookings are confirmed, reminders go out and reviews are requested, without anyone typing the same message all day.',
        button: { label: 'Talk about WhatsApp', href: '/contact?interest=engagement#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'WhatsApp on Your Own Number', text: 'Messages go out from your business number, not a stranger’s.', icon: 13, art: 'ownNumber' },
          { title: 'Automatic Confirmations', text: 'Bookings, orders and quotes confirmed the moment they come in.', icon: 4, art: 'autoConfirm' },
          { title: 'Repeat Bookings', text: 'Remove unnecessary steps when existing customers return to book again.', icon: 5, art: 'repeatBooking' },
          { title: 'Reports and Documents', text: 'Send bills, reports and updates to customers in a tap.', icon: 14, art: 'sendReports' },
          { title: 'Feedback & Reviews', text: 'Collect customer feedback after a visit or order to improve service and build trust.', icon: 12, art: 'feedback' },
          { title: 'Retention & Updates', text: 'Share timely service reminders, seasonal updates and helpful news with existing customers.', icon: 3, art: 'retention' },
        ],
      }),
      projectsLikeThis([
        { title: 'Multi-Speciality Clinic and Pharmacy, Thiruvananthapuram', text: 'WhatsApp and email updates to patients from the clinic’s and pharmacy’s own numbers, sent from the clinic software.', icon: 7, art: 'clinicMessages', href: '/work/doctorverse' },
        { title: 'Hardware Showroom, Varkala', text: 'Quote requests and materials lists arrive on WhatsApp, ready to price.', icon: 0, art: 'hardwareQuotes', href: '/work/city-hardwares' },
      ]),
      faqBlock([
        { question: 'Can customer messages go out from our own WhatsApp number?', answer: 'Yes. Docking Station Technologies sets up WhatsApp on your own business number, so customers see your name and can reply to you directly. Confirmations, reminders and updates are sent from that number automatically, and your team can still chat with customers in the usual way.' },
        { question: 'Is it allowed to send offers to customers on WhatsApp?', answer: 'Yes, to customers who have agreed to hear from you, using message templates that WhatsApp approves. Docking Station Technologies sets up opt-in, approved templates and an easy way to stop messages, so your offers reach the right people and your number stays in good standing.' },
        { question: 'How do automatic review requests work?', answer: 'A day or two after a visit or order, the customer gets a short, friendly WhatsApp message with a direct link to leave a Google review. We time it so it arrives while the experience is fresh, and never tie it to a discount.' },
        { question: 'How do we keep customers coming back after their first visit?', answer: 'Remind them at the right time and make the next step easy. We set up follow-ups such as refill, service or check-up reminders, seasonal updates and one-tap rebooking, all sent automatically on WhatsApp, so returning takes less effort than going elsewhere.' },
      ]),
    ].join(''),
  },
  'services/business-software': {
    title: 'Business Software and Automation',
    metaTitle: 'Custom Software Development in Trivandrum | Docking Station',
    description: 'Custom software development in Trivandrum, Kerala: billing, stock, service and AMC management, dashboards and automation, built around your team.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/ds-service-business-software-hero.webp', alt: 'Stockroom desk with a computer, barcode scanner and parcels' },
        title: 'Business software in Kerala, shaped around the way you work.',
        lead: 'If your team copies the same details into three places, or the owner learns the day’s numbers only at month end, software can help. We build tools around how your business already works, then keep improving them as you grow.',
        button: { label: 'Talk about your software', href: '/contact?interest=software#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'Dashboards', text: 'Bring important business information into a view your team can use.', icon: 1, art: 'dashboards' },
          { title: 'Service and AMC Management', text: 'Track maintenance visits, turn findings into quotations, and turn accepted quotations into invoices automatically.', icon: 5, art: 'serviceAmc' },
          { title: 'Document Systems', text: 'Plan structured access and handling for business documents.', icon: 14, art: 'documents' },
          { title: 'Workflow Automation', text: 'Identify repeatable steps that software can simplify and connect.', icon: 3, art: 'workflow' },
          { title: 'Inventory & Billing', text: 'Track stock, invoices and daily operations in one place without manual spreadsheets.', icon: 2, art: 'inventoryBilling' },
          { title: 'System Integrations', text: 'Connect your website, forms and internal tools so data flows cleanly between teams.', icon: 20, art: 'integrations' },
        ],
      }),
      answerBlock({
        id: 'first-software',
        art: 'openingDay',
        eyebrow: 'For a new business',
        title: 'What software do you need',
        accent: 'on opening day?',
        grey: true,
        paragraphs: [
          'Less than most people expect. A new business usually needs billing, a stock or service list, and one place where customer details are kept. Everything else can follow once the daily routine is clear.',
          'Docking Station Technologies is a custom software development company in Technopark, Trivandrum. We begin with a ready product where one fits, and build only the parts that make your business different.',
        ],
        points: [
          { icon: 'clinic', text: 'Clinics: Nexus by Docking Station' },
          { icon: 'hospital', text: 'Hospitals and labs: our hospital and laboratory management systems' },
          { icon: 'pill', text: 'Pharmacies: PharmaSense' },
          { icon: 'shop', text: 'Shops and showrooms: our billing software and store management system' },
          { icon: 'printer', text: 'Printing presses: our print shop management system' },
          { icon: 'service', text: 'Service companies: AMC visits, quotations and invoices' },
          { icon: 'custom', text: 'Everyone else: a small custom system that grows with you' },
        ],
        link: { href: '/products', label: 'See our products' },
      }),
      howWeStart([
        { title: 'Sit With Your Team for a Day', text: 'See the real work, not just the org chart.', art: 'engineeringTeam' },
        { title: 'Fix the Costliest Step First', text: 'One working module before the next.', art: 'startWithTrade' },
        { title: 'Grow It With You', text: 'New features as the business changes.', art: 'businessSoftware' },
      ]),
      projectsLikeThis([
        { title: 'Multi-Speciality Clinic, Thiruvananthapuram', text: 'Nexus runs OP, pharmacy, laboratory and home care, with daily figures for the directors.', icon: 7, art: 'clinicNexus', href: '/work/doctorverse' },
        { title: 'Print and Signage Studio, Kerala', text: 'Billing with stock that reduces against the product master.', icon: 10, art: 'printBilling', href: '/work/drona' },
      ]),
      guideBand,
      faqBlock([
        { question: 'When does a business need custom software?', answer: 'When your team copies the same details between notebooks, spreadsheets and apps, when mistakes cost money, or when the owner can’t see today’s numbers today. Docking Station Technologies builds software around how your business already works, so those steps disappear instead of moving to a new screen.' },
        { question: 'Should we choose custom software or a ready-made product?', answer: 'If one of our products already fits, such as Nexus by Docking Station, PharmaSense or our store management system, start there: it is quicker and proven. Docking Station Technologies builds custom software when your work is different enough that a ready-made system would force your team to work around it.' },
        { question: 'Can Docking Station automate AMC visits, quotations and invoices?', answer: 'Yes. We have built service software that schedules AMC visits with reminders, turns the problems found on site into quotations, and turns accepted quotations into invoices from a master price list. It cuts manual typing and the errors that come with it.' },
        { question: 'Can our existing data move into the new software?', answer: 'Yes, in most cases. We move customers, products, stock, bills and history from spreadsheets or your old software, check it, and keep a record of what was moved. We plan the switch so daily work carries on while the move happens.' },
      ]),
    ].join(''),
  },
  'services/feasibility': {
    title: 'Feasibility and Business Planning',
    metaTitle: 'Business Feasibility Study in Kerala | Docking Station',
    description: 'Business feasibility study for a new venture, branch or product in Trivandrum, Kerala: demand, setup, approvals, costs and risks in a plain report.',
    group: 'services',
    body: [
      heroBlock({
        image: { src: '/images/hero-work-local-unique.webp', alt: 'Rugged tablet showing a checklist beside tools in a plant room' },
        title: 'Business feasibility reports in Kerala, before you spend.',
        lead: 'Know it will work before you build it. A new product, branch or business is a big decision. We look at the idea from every side, the customers, the space, the rules, the numbers and the software, and give you a plain report you can act on.',
        button: { label: 'Talk through your idea', href: '/contact?interest=feasibility#contact-form' },
      }),
      featureGrid({
        ...TILES,
        items: [
          { title: 'Feasibility Reports', text: 'Is there demand, what will it take, and what could go wrong.', icon: 9, art: 'report' },
          { title: 'Layout and Operations Planning', text: 'How the site, the team and the daily flow should work.', icon: 22, art: 'layout' },
          { title: 'Approvals Checklist', text: 'The licences and clearances to plan for early.', icon: 4, art: 'approvals' },
          { title: 'Software and Hardware Plan', text: 'The systems the business will need from day one.', icon: 2, art: 'systems' },
          { title: 'Technical Reviews', text: 'A plain-English check of an existing website or software, with a fix list.', icon: 11, art: 'review' },
          { title: 'Product Roadmaps', text: 'What to build first, what can wait, and in what order.', icon: 19, art: 'roadmap' },
        ],
      }),
      answerBlock({
        id: 'when',
        art: 'compareOptions',
        eyebrow: 'Before you invest',
        title: 'When is a feasibility study',
        accent: 'worth doing?',
        grey: true,
        paragraphs: [
          'Before the first large payment: a lease, equipment, stock or a build. A business feasibility study tells you whether the idea can work in that place, at that size and at that cost, while it is still easy to change.',
          'It is also useful when you are choosing between two locations, two product lines or two quotes, because each option is checked against the same questions.',
        ],
      }),
      tableBlock({
        id: 'inside-the-report',
        eyebrow: 'What you receive',
        title: 'What is in a',
        accent: 'feasibility report?',
        columns: ['Section', 'The question it answers'],
        icons: ['customers', 'competitors', 'layout', 'approvals', 'costs', 'equipment', 'nextStep'],
        rows: [
          ['Demand and customers', 'Who will buy, how often, and what do they do today?'],
          ['Competitors nearby', 'Who already serves them, and what is missing?'],
          ['Place and layout', 'Does the space suit the work, the parking and the busy hours?'],
          ['Approvals and licences', 'What must be in place before you open?'],
          ['Costs and income', 'What does it take to start, to run each month, and to cover its costs?'],
          ['Software and equipment', 'What will the team need from the first day?'],
          ['Risks and next step', 'What could slow it down, and what should you do first?'],
        ],
        note: 'This report helps you decide. A bank may also ask for a detailed project report with its own format, which your chartered accountant prepares.',
      }),
      howWeStart([
        { title: 'Tell Us the Idea', text: 'The place, the budget you have in mind and what you already know.', art: 'lookBeyond' },
        { title: 'We Check It', text: 'Demand, competitors, approvals, costs and the systems it needs.', art: 'audit' },
        { title: 'You Get the Report', text: 'We go through it with you and agree the first step.', art: 'growthReport' },
      ]),
      projectsLikeThis([
        { title: 'Vehicle Care and Leisure Centre, Kerala', text: 'A feasibility report covering bays, parking, approvals and the software the site would need, from number-plate entry onwards.', icon: 15, art: 'vehicleCentre' },
        { title: 'Young Software Company, UAE', text: 'A review of its website and tools with a clear, prioritised list of fixes.', icon: 11, art: 'softwareReview' },
      ]),
      guideBand,
      faqBlock([
        { question: 'What is a business feasibility study?', answer: 'A business feasibility study checks whether a new product, branch or business is worth building before you spend on it. Docking Station Technologies looks at demand, competitors, the physical setup, approvals, running costs and the software needed, then gives you a plain report with a clear recommendation.' },
        { question: 'What does a Docking Station feasibility report include?', answer: 'A Docking Station Technologies feasibility report covers the idea, the market and competitors, the layout and daily operations, licences and approvals to plan for, the software and hardware needed, the main risks, and a recommended first step. It is written in plain English for owners and investors.' },
        { question: 'Who is a feasibility study for?', answer: 'It suits owners planning a new venture, a second branch or a new product line, and anyone weighing several proposals. We are independent of builders and suppliers, so the report focuses only on whether the idea works and what it will really take.' },
        { question: 'Can Docking Station do a feasibility study outside Trivandrum?', answer: 'Yes, for ideas anywhere in Kerala. We study demand, costs, approvals and the software plan from our Technopark office, with you on calls, and agree a visit first when the location needs one. For businesses elsewhere in India, we help with the website, software and marketing.' },
        { question: 'Can Docking Station review our existing website or software?', answer: 'Yes. We run technical reviews of existing websites and software, covering speed, security basics, structure and how easily customers and AI assistants can find you. You get a prioritised fix list in plain English, whether we do the fixes or your own team does.' },
      ]),
    ].join(''),
  },
  ...STAGE_SERVICE_PAGES,
};

/** Service cards for the hub and Home, in the order a new business needs them. A card shows once its page is no longer a draft. */
export const SERVICE_CARDS = [
  {
    path: 'services/feasibility',
    text: 'Check an idea before you invest: demand, setup, approvals, costs and risks.',
    image: { src: '/images/service-icon-feasibility.webp', alt: 'Checklist, chart and magnifying glass illustration', width: 512, height: 452 },
  },
  {
    path: 'services/business-analytics',
    text: 'Daily figures for owners: sales, margins, stock and where customers come from.',
    image: { src: '/images/service-icon-analytics.webp', alt: 'Dashboard with bars, a pie chart and a rising arrow illustration', width: 512, height: 460 },
  },
  {
    path: 'services/websites-portals',
    text: 'Company, branch and bilingual websites, plus secure portals for customers and partners.',
    image: { src: '/images/service-icon-websites.webp', alt: 'Website and portal windows illustration', width: 512, height: 380 },
  },
  {
    path: 'services/business-software',
    text: 'Billing, stock, dashboards and workflows built around how your team works.',
    image: { src: '/images/service-icon-automation.webp', alt: 'Gears and business dashboard illustration', width: 512, height: 486 },
  },
  {
    path: 'services/mobile-apps',
    text: 'Apps for your customers and your staff, connected to the systems you already use.',
    image: { src: '/images/service-icon-mobile.webp', alt: 'Phone app with a notification bell illustration', width: 486, height: 512 },
  },
  {
    path: 'services/booking-ecommerce',
    text: 'Appointments, reservations and online stores that work without a phone call.',
    image: { src: '/images/service-icon-commerce.webp', alt: 'Booking calendar and shopping bag illustration', width: 421, height: 512 },
  },
  {
    path: 'services/digital-marketing',
    text: 'One monthly plan for Google, maps, social media, promotion and WhatsApp.',
    image: { src: '/images/service-icon-marketing.webp', alt: 'Megaphone and rising chart illustration', width: 512, height: 460 },
  },
  {
    path: 'services/search-ai-visibility',
    text: 'Be found on Google, on maps and in AI answers, starting with a free Digital Audit.',
    image: { src: '/images/service-icon-presence.webp', alt: 'Map pin, magnifying glass and rising bar chart illustration', width: 193, height: 256 },
  },
  {
    path: 'services/social-media',
    text: 'Accounts planned, designed, posted and reported for you every month.',
    image: { src: '/images/service-icon-social.webp', alt: 'Phone showing a post, with like and comment bubbles illustration', width: 512, height: 480 },
  },
  {
    path: 'services/brand-video-content',
    text: 'Logos, brand kits, shoots, AI-made videos and print design that match everywhere.',
    image: { src: '/images/service-icon-brand.webp', alt: 'Video player, like button and pencil illustration', width: 512, height: 477 },
  },
  {
    path: 'services/customer-engagement',
    text: 'Confirmations, reminders, follow-ups and review requests on WhatsApp.',
    image: { src: '/images/service-icon-engagement.webp', alt: 'Customer chat bubbles and handshake illustration', width: 512, height: 437 },
  },
].filter(({ path }) => !SERVICE_PAGES[path].draft)
  .map((card) => ({ ...card, title: SERVICE_PAGES[card.path].title }));

export const SERVICES_FAQ = faqBlock([
  { question: 'Which Docking Station service should we start with?', answer: 'Start where the business is losing the most. If customers can’t find you, begin with search and AI visibility. If your team spends hours on paperwork, begin with business software. If you’re not sure, the free Digital Audit from Docking Station Technologies shows what to fix first.' },
  { question: 'Can one team handle our website, marketing and software together?', answer: 'Yes. Docking Station Technologies plans websites, marketing, videos and software together, so they work as one system. Enquiries from your website reach your software, your WhatsApp messages use the same customer details, and one team answers for all of it.' },
  { question: 'Does Docking Station look after projects after launch?', answer: 'Yes. The team that builds your project stays on to look after it, with updates, fixes and new features when you need them. Many clients also have us run monthly search, content and social media work after launch.' },
  { question: 'How does Docking Station price a project?', answer: 'We price each project on what it needs to do: the pages, features, integrations and any monthly work. After a short conversation we send a clear written quote, so you know the full scope and cost before anything starts.' },
  { question: 'How long does a Docking Station project take?', answer: 'It depends on the scope, the content and the systems it connects to. We agree the milestones with you before development begins, so you know what will be ready and when, and what we need from you at each stage.' },
]);
