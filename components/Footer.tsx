import React from 'react';
import Link from 'next/link';
import CopyrightYear from './CopyrightYear';
import FooterGroup from './FooterGroup';
import FooterMotion from './FooterMotion';
import { talkCurve, talkRings } from '@/lib/v2Artwork';
import { socialLinksHtml } from '@/lib/socialLinks';
import { imagePath } from '@/lib/htmlPaths';
import { FOOTER_LINE } from '@/lib/company';
import { FOOTER_SECTIONS } from '@/lib/navigation';

// The links and their groups come from lib/navigation.ts, the same list the menu uses.
// The fi-* classes mark the parts of each icon that move (globals.css, "Footer icon motion").
const ICONS = {
  services: (
    <>
      <path className="fi-layer-top" d="m12 2.5 9.5 4.75L12 12 2.5 7.25z" />
      <path d="m2.5 12 9.5 4.75L21.5 12" />
      <path className="fi-layer-low" d="m2.5 16.75 9.5 4.75 9.5-4.75" />
    </>
  ),
  products: (
    <>
      <g className="fi-cube">
        <path d="m12 2 9 5v10l-9 5-9-5V7z" />
        <path className="fi-cube-edge" d="m3.3 7.2 8.7 4.9 8.7-4.9M12 22V12" />
      </g>
    </>
  ),
};

const arrow = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 12h16m-7-7 7 7-7 7" />
  </svg>
);

/** The glowing line above the legal bar. Drawn twice: a blurred copy for the glow, then the line itself. */
function Wave({ id, width }: { id: string; width: number }) {
  return (
    <svg viewBox="0 0 1440 108" preserveAspectRatio="none" fill="none">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
          <stop offset="0" stopColor="#1499d0" stopOpacity="0" />
          <stop offset=".17" stopColor="#1499d0" />
          <stop offset=".54" stopColor="#18a6a5" />
          <stop offset=".83" stopColor="#8cc63e" />
          <stop offset="1" stopColor="#74aa3c" />
        </linearGradient>
      </defs>
      <path d="M0 74C40 70 80 65.5 120 62C160 58.5 200 55.5 240 53C280 50.5 320 47.8 360 47C400 46.2 440 46.3 480 48C520 49.7 560 52.8 600 57C640 61.2 680 67.7 720 73C760 78.3 800 84.8 840 89C880 93.2 920 97.8 960 98.5C1000 99.2 1040 98.1 1080 93C1120 87.9 1160 78.2 1200 68C1240 57.8 1290 40 1320 31C1345 23.5 1385 8 1440 8" stroke={`url(#${id})`} strokeWidth={width} vectorEffect="non-scaling-stroke" />
    </svg>
  );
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
        <FooterMotion />
        <div className="ft-inner">
          <div className="ft-top">
            <Link className="ft-logo" href="/" aria-label="Docking Station home">
              <img
                src={imagePath('logo-mark-small.webp')}
                alt="Docking Station Technologies"
                loading="lazy"
                width={360}
                height={264}
                decoding="async"
              />
            </Link>
            <div className="ft-main">
              <p className="ft-tagline">
                We help you start, run <br />and grow <span>your business.</span>
              </p>
              <div className="ft-actions">
                <Link className="ft-btn ft-btn-demo" href="/contact#contact-form" scroll={false}>
                  Book a Demo
                  {arrow}
                </Link>
                <Link className="ft-btn ft-btn-audit" href="/audit#audit-form" scroll={false}>
                  Free Digital Audit
                  {arrow}
                </Link>
              </div>
            </div>
            <div className="ft-note">
              <span className="ft-note-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="17" rx="2" />
                  <path d="M8 2v4m8-4v4M3 9.5h18" />
                  {['M8 13.5h.01', 'M12 13.5h.01', 'M16 13.5h.01', 'M8 17h.01', 'M12 17h.01', 'M16 17h.01'].map((day) => (
                    <path key={day} className="fi-day" d={day} />
                  ))}
                </svg>
              </span>
              <p>
                {FOOTER_LINE.before}
                <Link href="/software-company-technopark">{FOOTER_LINE.link}</Link>
                {FOOTER_LINE.after}
              </p>
            </div>
          </div>
          <div className="ft-cols">
            {FOOTER_SECTIONS.map(({ id, label, all, groups }) => (
              <nav key={id} className={`ft-col ft-col-${id}`} aria-label={label}>
                <div className="ft-head">
                  <h3 className="ft-heading">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      {ICONS[id]}
                    </svg>
                    {label}
                  </h3>
                  <Link className="ft-all" href={`/${id}`}>
                    {all}
                    {arrow}
                  </Link>
                </div>
                {groups.map((group) => (
                  <FooterGroup key={group.title} {...group} />
                ))}
              </nav>
            ))}
          </div>
          <div className="ft-bottom">
            <div className="ft-wave" aria-hidden="true">
              <Wave id="ft-wave-glow" width={9} />
              <Wave id="ft-wave-line" width={2} />
              <svg className="ft-wave-arrow" viewBox="0 -8.5 21 17">
                <path d="M20.15 .69 .38-8.04-.15 7.88Z" fill="#8cc63e" />
              </svg>
            </div>
            <div className="ft-legal">
              <span>© <CopyrightYear initialYear={new Date().getFullYear()} /> Docking Station Technologies Private Limited.</span>
              <div className="ft-legal-links">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <div className="ft-social" dangerouslySetInnerHTML={{ __html: socialLinksHtml }} />
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
