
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
            title="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/unitytiles?evlk=OWpteWx3b3hrYW5w"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="18" cy="6" r="1" fill="currentColor" />
            </svg>
          </a>
        </span>
      </p>
    </footer>
  );
}
