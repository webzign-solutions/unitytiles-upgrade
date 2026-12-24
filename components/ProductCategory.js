```jsx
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
    return value
      .filter((item) => item !== null && item !== undefined && item !== '')
      .join(', ');
  }

  if (typeof value === 'string' || typeof value === 'number') {
    return String(value);
  }

  return '';
}

/* PRODUCT SPECIFICATIONS */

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

/* BUYING ADVICE */

function BuyingAdvice({ advice, title }) {
  const points = Array.isArray(advice)
    ? advice.filter(
        (point) => typeof point === 'string' && point.trim()
      )
    : [];

  if (!points.length) return null;

  return (
    <section className="pc-guide" id="buying-advice">
      <Reveal>
        <span className="pr-bar" />

        <h2 className="serif">
          Buying Guide for {title}
        </h2>

        <p>
          Consider these points before selecting your products.
          Contact our showroom team if you need product-specific
          information.
        </p>

        <ul className="pc-advice-list">
          {points.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

/* FREQUENTLY ASKED QUESTIONS */

function FAQSection({ faqs, title }) {
  const validFaqs = Array.isArray(faqs)
    ? faqs.filter((faq) => {
        const question = faq.q || faq.question;
        const answer = faq.a || faq.answer;

        return (
          typeof question === 'string' &&
          question.trim() &&
          typeof answer === 'string' &&
          answer.trim()
        );
      }).slice(0, 5)
    : [];

  if (!validFaqs.length) return null;

  return (
    <section className="pc-faq">
      <Reveal>
        <span className="pr-bar" />

        <h2 className="serif">
          Frequently Asked Questions
        </h2>

        <p>
          Common questions about {title}. Contact our showroom
          team if you need product-specific information.
        </p>

        <div className="pc-faq-list">
          {validFaqs.map((faq, index) => (
            <details
              className="pc-faq-item"
              key={faq.q || faq.question || index}
            >
              <summary>{faq.q || faq.question}</summary>
              <p>{faq.a || faq.answer}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* MAIN PRODUCT CATEGORY PAGE */

export default function ProductCategory({
  d,
  cat,
  seo,
  others = [],
}) {
  const items = Array.isArray(cat.items) ? cat.items : [];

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
                <span
                  style={{
                    animationDelay: index * 110 + 'ms',
                  }}
                >
                  {word}
                </span>
              </span>
            ))}
          </h1>

          {cat.s && (
            <p className="pr-sub">{cat.s}</p>
          )}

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
      {Array.isArray(seo.intro) && seo.intro.length > 0 && (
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
      <section
        className="pc-grid"
        aria-label={seo.h1 + ' range'}
      >
        {items.map((item, index) => (
          <Reveal
            key={item.id || item.name || index}
            delay={(index % 4) * 90}
          >
            <article className="pc-card">
              <div className="pc-img">
                {item.image ? (
                  <img
                    className="img"
                    src={item.image}
                    alt={item.name || seo.h1}
                    loading="lazy"
                  />
                ) : (
                  <div
                    className="pc-no-image"
                    role="img"
                    aria-label={
                      'Image not available for ' + (item.name || seo.h1)
                    }
                  >
                    Product image unavailable
                  </div>
                )}
              </div>

              <div className="pc-body">
                <h2 className="serif">
                  {item.name}
                </h2>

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

      {/* BUYING ADVICE */}
      <BuyingAdvice
        advice={seo.buyingAdvice}
        title={seo.h1}
      />

      {/* FAQ */}
      <FAQSection
        faqs={seo.faqs}
        title={seo.h1}
      />

      {/* RELATED CATEGORIES */}
      <section className="pc-more">
        <Reveal>
          <span className="pr-bar" />

          <h2 className="serif">
            Explore More Products
          </h2>

          <div className="pc-links">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={'/products/' + other.slug}
              >
                {other.t}
              </Link>
            ))}

            <Link href="/products">
              All Products
            </Link>
          </div>
        </Reveal>
      </section>

      {/* SHOWROOM CONTACT */}
      <section className="pr-cta">
        <Reveal>
          <div className="wrap">
            <h2 className="serif">
              See {seo.h1} in Person
            </h2>

            <p>
              Visit our display showrooms in Kodakara
              (Thrissur) and Erimayur (Palakkad).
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
              {phoneNumber && (
                <a
                  className="btn maroon"
                  href={'tel:' + phoneNumber}
                >
                  Call {d.phone || d.tel}
                </a>
              )}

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
```
