
'use client';

import { useState } from 'react';
import { NAV } from './Header';

export default function Footer() {
  const [fb, setFb] = useState(false);

  return (
    <footer className="ftr">
      <div className="fr">
        <a href="/" className="logo light" aria-label="Unity Tiles home">
          <img
            className={'flogo' + (fb ? ' inv' : '')}
            src={fb ? '/images/logo.png' : '/images/logo-light.png'}
            alt="Unity Tiles"
            onError={() => setFb(true)}
          />
        </a>

        <nav>
          {NAV.map(([n, h]) => (
            <a key={n} href={h}>
              {n}
            </a>
          ))}
        </nav>
      </div>

      <p className="credit">
        © {new Date().getFullYear()} Unity Tiles. All rights reserved.
        {' | '}Designed by{' '}
        <a
          href="https://webdesignthrissur.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          WebZIGN Solutions
        </a>

        <span className="social-divider"> | </span>

        <span className="footer-social">
          <a
            href="https://www.facebook.com/share/1A5Ez54uJF/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            Facebook
          </a>
          {' | '}
          <a
            href="https://www.instagram.com/unitytiles?evlk=OWpteWx3b3hrYW5w"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            Instagram
          </a>
        </span>
      </p>
    </footer>
  );
}
