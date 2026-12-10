import React from 'react';

export default function ScrollTop() {
  const handleScrollTop = (e) => {
    e.preventDefault();
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (window.smoothScrollTo && !isTouch && !reduced) {
      window.smoothScrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <a
      href="#top"
      id="scroll-top"
      className="scroll-top d-flex align-items-center justify-content-center"
      onClick={handleScrollTop}
      aria-label="Scroll to top"
    >
      <i className="bi bi-arrow-up-short"></i>
    </a>
  );
}
