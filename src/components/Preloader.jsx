import React, { useEffect, useState } from 'react';
import { IMAGES } from '../assetsMap';

export default function Preloader() {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let fadeTimer = null;
    let removeTimer = null;

    const finishLoading = () => {
      fadeTimer = setTimeout(() => {
        setFading(true);
        removeTimer = setTimeout(() => setHidden(true), 550);
      }, 250);
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      window.addEventListener('load', finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener('load', finishLoading);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (removeTimer) clearTimeout(removeTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      id="preloader"
      style={{
        opacity: fading ? 0 : 1,
        visibility: fading ? 'hidden' : 'visible',
        pointerEvents: fading ? 'none' : 'all',
      }}
      aria-label="Loading Sourceone"
    >
      <img
        src={IMAGES.logo}
        alt="Sourceone Logo"
        style={{
          position: 'relative',
          width: '62px',
          height: '62px',
          objectFit: 'contain',
          zIndex: 2,
        }}
      />
    </div>
  );
}
