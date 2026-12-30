import React from 'react';
import Link from 'next/link';
import CopyrightYear from './CopyrightYear';
import FooterGroup from './FooterGroup';
import { talkCurve, talkRings } from '@/lib/v2Artwork';
import { socialLinksHtml } from '@/lib/socialLinks';
import { imagePath } from '@/lib/htmlPaths';
import { FOOTER_LINE, PHONE_DISPLAY, PHONE_HREF } from '@/lib/company';
import { NAV_SECTIONS } from '@/lib/navigation';

function SectionLinks({ id }: { id: string }) {
  return NAV_SECTIONS.find((section) => section.id === id)?.links.map(({ path, label }) => (
    <li key={path}>
      <Link href={`/${path}`}>{label}</Link>
    </li>
  ));
}

export default function Footer() {
  return (
    <>
      <section className="closing" style={{ '--ds-talk-img': `url("${imagePath('office-entrance-detail.webp')}")` } as React.CSSProperties}>
        <div className="ds-amb flip" aria-hidden="true">
          <div className="ds-blob b1" />
          <div className="ds-blob b2" />
          <div className="ds-dots" />
        </div>
        <div className="container">
          <div className="closing-banner">
            <div>
              <h2 dangerouslySetInnerHTML={{ __html: `Let’s talk.${talkCurve}` }} />
              <p>Call, write, or start with the free Digital Audit.</p>
            </div>
            <div className="actions">
              <Link className="btn flat-btn" href="/audit#audit-form" scroll={false}>
                Get your free audit
              </Link>
              <a className="btn btn-light ds-gloss unified-button" href="tel:+919496468961">
                <span className="inner">Call +91 94964 68961</span>
              </a>
            </div>
            <div className="ds-talk-art" aria-hidden="true">
              <span dangerouslySetInnerHTML={{ __html: talkRings }} />
              <div className="ds-talk-tile"><img src={imagePath('logo-mark-small.webp')} alt="" loading="lazy" decoding="async" /></div>
            </div>
          </div>
          <div className="contact-row">
            <div className="contact-detail">
              <div className="contact-detail-text">
                <small>Call</small>
                <a href="tel:+919496468961" className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-phone"></span>
                  </span>
                  <span className="contact-value-text">+91 94964 68961</span>
                </a>
                <a href="tel:+919895034545" className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-phone"></span>
                  </span>
                  <span className="contact-value-text">+91 98950 34545</span>
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-text">
                <small>Email</small>
                <a href="mailto:info@dockingstation.co.in" className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-email"></span>
                  </span>
                  <span className="contact-value-text">info@dockingstation.co.in</span>
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <div className="contact-detail-text">
                <small>Office</small>
                <address className="contact-value">
                  <span className="contact-symbol" aria-hidden="true">
                    <span className="contact-png contact-icon-office"></span>
                  </span>
                  <span className="contact-value-text">
                    3rd Floor, Gayatri Building, Technopark Campus, Kazhakkoottam, Thiruvananthapuram 695581
                  </span>
                </address>
              </div>
            </div>
            <a
              className="location-tile"
              href="https://www.google.com/maps/search/?api=1&query=Gayatri+Building+Technopark+Thiruvananthapuram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-png contact-icon-map" aria-hidden="true"></span>
              <span>
                Find our office
                <br />
                <small>Open Google Maps</small>
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="ft-block">
        <div className="ft-inner">
          <div className="ft-grid">
            <div className="ft-panel">
              <div className="ft-brand">
                <Link className="ft-logo" href="/" aria-label="Docking Station home">
                  <img
                    src={imagePath('logo-mark-small.webp')}
                    alt="Docking Station Technologies"
                    loading="lazy"
                    width={1180}
                    height={866}
                    decoding="async"
                  />
                </Link>
                <p className="ft-tagline">
                  Software, websites and digital growth for businesses.
                </p>
              </div>
              <div className="ft-intro">
                <p className="ft-company">{FOOTER_LINE}</p>
                <div className="ft-contact">
                  <a className="ft-contact-link" href={PHONE_HREF}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M6.5 3H4.8A1.8 1.8 0 0 0 3 4.9 16.5 16.5 0 0 0 19.1 21a1.8 1.8 0 0 0 1.9-1.8v-2.6a1.5 1.5 0 0 0-1.2-1.5l-3-.6a1.5 1.5 0 0 0-1.5.6l-.9 1.2a13 13 0 0 1-6.7-6.7l1.2-.9a1.5 1.5 0 0 0 .6-1.5l-.6-3A1.5 1.5 0 0 0 7.4 3z" />
                    </svg>
                    {PHONE_DISPLAY}
                  </a>
                  <a className="ft-contact-link" href="mailto:info@dockingstation.co.in">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                    info@dockingstation.co.in
                  </a>
                  <div className="ft-social" dangerouslySetInnerHTML={{ __html: socialLinksHtml }} />
                </div>
              </div>
            </div>
            <FooterGroup id="services" title="Services">
              <SectionLinks id="services" />
            </FooterGroup>
            <FooterGroup id="products" title="Products">
              <SectionLinks id="products" />
              <li>
                <Link href="/contact?interest=nexus#contact-form" scroll={false}>Book a Demo</Link>
              </li>
            </FooterGroup>
            <div className="ft-stack">
              <FooterGroup id="industries" title="Industries">
                <SectionLinks id="industries" />
              </FooterGroup>
              <FooterGroup id="company" title="Company">
                <li>
                  <Link href="/work">Our Work</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/careers">Careers</Link>
                </li>
                <li>
                  <Link href="/contact">Contact</Link>
                </li>
                <li>
                  <Link href="/audit#audit-form" scroll={false}>Free Digital Audit</Link>
                </li>
              </FooterGroup>
            </div>
          </div>
          <div className="ft-legal">
            <span>© <CopyrightYear initialYear={new Date().getFullYear()} /> Docking Station Technologies Private Limited. All rights reserved.</span>
            <div className="ft-legal-links">
              <Link href="/privacy">Privacy Information</Link>
              <Link href="/terms">Website Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
