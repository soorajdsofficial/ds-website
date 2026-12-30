'use client';

import { useState, useSyncExternalStore, type ReactNode } from 'react';

const noSubscribe = () => () => {};

/** One titled list of footer links. On phones the title opens and closes the list; on wider screens it is always open.
 * The list only folds once scripts run (is-ready), so every link still shows without them. */
export default function FooterGroup({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const ready = useSyncExternalStore(noSubscribe, () => true, () => false);
  const listId = `ft-links-${id}`;

  return (
    <nav className={`ft-col${ready ? ' is-ready' : ''}${open ? ' is-open' : ''}`} aria-label={title}>
      <h3 className="ft-heading">{title}</h3>
      <button
        type="button"
        className="ft-toggle"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${title} links`}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <ul className="ft-links" id={listId}>
        {children}
      </ul>
    </nav>
  );
}
