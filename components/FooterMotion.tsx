'use client';

import { useEffect } from 'react';

/** Lets the footer icons move only while the footer is on screen (ft-play in globals.css). Draws nothing. */
export default function FooterMotion() {
  useEffect(() => {
    const footer = document.querySelector('footer.ft-block');
    if (!footer) return;
    const watch = new IntersectionObserver(([entry]) => footer.classList.toggle('ft-play', entry.isIntersecting));
    watch.observe(footer);
    return () => watch.disconnect();
  }, []);

  return null;
}
