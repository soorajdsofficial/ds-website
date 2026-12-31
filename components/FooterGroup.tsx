'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import type { NavLink } from '@/lib/navigation';

/** One titled list of footer links. On phones the title opens and closes the list; the links are always in the page. */
export default function FooterGroup({ title, links }: { title: string; links: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const listId = useId();

  return (
    <div className={`ft-group${open ? ' open' : ''}`}>
      <h4 className="ft-subheading">
        {title}
        <button className="ft-toggle" type="button" aria-label={`${title} links`} aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h4>
      <ul className="ft-links" id={listId}>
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
    </div>
  );
}
