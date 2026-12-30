import type { ReactNode } from 'react';
import Link from 'next/link';

export interface FooterLink {
  path: string;
  label: string;
}

/** One titled list of footer links. `icon` holds the shapes of a 24×24 outline icon. */
export default function FooterGroup({ title, icon, links }: { title: string; icon: ReactNode; links: FooterLink[] }) {
  return (
    <nav className="ft-col" aria-label={title}>
      <h3 className="ft-heading">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {icon}
        </svg>
        {title}
      </h3>
      <ul className="ft-links">
        {links.map(({ path, label }) => (
          <li key={path}>
            <Link href={`/${path}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 6 6 6-6 6" />
              </svg>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
