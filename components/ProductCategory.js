
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Header from './Header';
import Footer from './Footer';

function Reveal({ delay = 0, children }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={'rv ' + (on ? 'in' : '')}
      style={{ transitionDelay: delay + 'ms' }}
    >
      {children}
    </div>
  );
}

function formatValues(value) {
  if (Array.isArray(value)) {
    return value.filter(Boolean).join(', ');
  }

  if (typeof value === 'string' || typeof value === 'number') {
    return String(value);
  }

  return '';
}

function ProductSpecifications({ item }) {
  const specifications = [
    ['Size', formatValues(item.sizes || item.size)],
    ['Finish', formatValues(item.finishes || item.finish)],
    ['Brand', formatValues(item.brands || item.brand)],
  ].filter(([, value]) => value);

  if (!specifications.length) return null;

  return (
    <div className="pc-specs">
      {specifications.map(([label, value]) => (
        <p key={label}>
          <strong>{label}:</strong> {value}
        </p>
      ))}
    </div>
  );
}

function FAQSection({ faqs, title }) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return (
    <section className="pc-faq">
      <Reveal>
        <h2 className="serif">Frequently Asked Questions</h2>

        <p>
          Common questions about {title}. Contact our showroom team
          if you need product-specific information.
        </p>

        <div className="pc-faq-list">
          {faqs.slice(0, 5).map((faq, index) => (
            <details className="pc-faq-item" key={faq.question || index}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export default function ProductCategory({ d, cat, seo, others = [] }) {
  const items = cat.items || [];

  const whatsappNumber = String(d.whatsapp || d.phone || '')
    .replace(/\D/g, '');

  const whatsappLink = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const categoryMessage =
    `Hi Unity Tiles, I would like details about ${seo.h1}. Please share available designs, sizes and prices.`;

  const phoneNumber = String(d.tel || d.phone || '')
    .replace(/[^\d+]/g, '');

  const branches = [
    {
      name: 'Kodakara showroom',
      location: 'Thrissur',
      url: '/locations/thrissur',
    },
    {
      name: 'Erimayur showroom',
      location: 'Palakkad',
      url: '/locations/palakkad',
    },
  ];

  return (
    <>
      <Header d={d} active="Products" />

      {/* HERO */}
      <section className="pr-hero pc-hero">
        {cat.image && (
          <img
            className="pc-bg"
            src={cat.image}
            alt={seo.h1}
          />
        )}

        <div className="pr-hcopy">
          <p className="pr-crumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/products">Products</Link>
            <span>/</span>
            {seo.h1}
          </p>

          <h1 className="serif">
            {seo.h1.split(' ').map((word, index) => (
              <span className="pr-w" key={index}>
                {index > 0 && ' '}
                <span style={{ animationDelay: index * 110 + 'ms' }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {cat.s && <p className="pr-sub">{cat.s}</p>}

          <a
            className="btn maroon"
            href={whatsappLink(categoryMessage)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      {(seo.intro || []).length > 0 && (
        <section className="pc-intro">
          <Reveal>
            <span className="pr-bar" />

            {seo.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </Reveal>
        </section>
      )}

      {/* PRODUCT ITEMS */}
      <section className="pc-grid" aria-label={seo.h1 + ' range'}>
        {items.map((item, index) => (
          <Reveal key={item.name} delay={(index % 4) * 90}>
            <article className="pc-card">
              <div className="pc-img">
                {item.image ? (
                  <img
                    className="img"
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="pc-no-image"
                    role="img"
                    aria-label={'Image not available for ' + item.name}
                  >
                    Product image unavailable
                  </div>
                )}
              </div>

              <div className="pc-body">
                <h2 className="serif">{item.name}</h2>

                {item.text && <p>{item.text}</p>}

                <ProductSpecifications item={item} />

                <a
                  href={whatsappLink(
                    `Hi Unity Tiles, I would like details about ${item.name} in your ${seo.h1} collection.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire on WhatsApp →
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* BUYING GUIDE */}
      {seo.guideUrl && (
        <section className="pc-guide">
          <Reveal>
            <h2 className="serif">Buying Guide</h2>

            <p>
              Read our guide to understand the factors to consider
              before choosing {seo.h1.toLowerCase()}.
            </p>

            <Link className="btn ghost dark" href={seo.guideUrl}>
              Read Buying Guide →
            </Link>
          </Reveal>
        </section>
      )}

      {/* FAQ */}
      <FAQSection faqs={seo.faqs} title={seo.h1} />

      {/* RELATED CATEGORIES */}
      <section className="pc-more">
        <Reveal>
          <h2 className="serif">Explore More Products</h2>

          <div className="pc-links">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={'/products/' + other.slug}
              >
                {other.t}
              </Link>
            ))}

            <Link href="/products">All Products</Link>
          </div>
        </Reveal>
      </section>

      {/* SHOWROOM CONTACT */}
      <section className="pr-cta">
        <Reveal>
          <div className="wrap">
            <h2 className="serif">See {seo.h1} in Person</h2>

            <p>
              Visit our display showrooms in Kodakara (Thrissur)
              and Erimayur (Palakkad).
            </p>

            <div className="pc-branches">
              {branches.map((branch) => (
                <p key={branch.url}>
                  <Link href={branch.url}>
                    {branch.name} – {branch.location} →
                  </Link>
                </p>
              ))}
            </div>

            <div className="btns">
              <a className="btn maroon" href={'tel:' + phoneNumber}>
                Call {d.phone}
              </a>

              <a
                className="btn ghost"
                href={whatsappLink(categoryMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </>
  );
}
