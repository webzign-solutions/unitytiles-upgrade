
import Header from './Header';
import Footer from './Footer';
import './branch.css';

const branchDetails = {
  palakkad: {
    district: 'Palakkad',
    town: 'Alathur',
    locality: 'Erimayur',
    h1: 'Tiles and Sanitaryware in Palakkad',
    intro:
      'Visit the Unity Tiles showroom at Erimayur, near Thottupalam Bus Stop, Alathur. Explore the product categories listed below and contact our team to check current product and brand availability at this showroom.',
    address:
      'Building No. 1/704, near Thottupalam Bus Stop, Erimayur, Alathur, Palakkad, Kerala',
    map:
      'https://www.google.com/maps?cid=3607661685872391167&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
    otherHref: '/locations/thrissur',
    otherLabel: 'Thrissur showroom',
    products: [
      { name: 'Wall Tiles', href: '/products/wall-tiles' },
      { name: 'Floor Tiles', href: '/products/floor-tiles' },
      { name: 'Bathroom Tiles', href: '/products/bathroom-tiles' },
      { name: 'Kitchen Tiles', href: '/products/kitchen-tiles' },
      { name: 'Vitrified Tiles', href: '/products/vitrified-tiles' },
      { name: 'Outdoor & Parking Tiles', href: '/products/outdoor-parking-tiles' },
      { name: 'Tile Adhesives & Epoxy', href: '/products/adhesives-epoxy' },
      { name: 'CP Fittings', href: '/products/cp-fittings' },
      { name: 'Sanitaryware', href: '/products/sanitaryware' }
    ]
  },

  thrissur: {
    district: 'Thrissur',
    town: 'Kodakara',
    locality: 'Pulipparakkunnu',
    h1: 'Tiles and Sanitaryware in Thrissur',
    intro:
      'Visit the Unity Tiles main showroom at Kodakara, in Thrissur district. Explore the product categories listed below and contact our team to check current product and brand availability at this showroom.',
    address:
      'Building No. XVI/444A, Pulipparakkunnu, Kodakara, Thrissur, Kerala',
    map:
      'https://www.google.com/maps?cid=12107501938595145838&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF',
    otherHref: '/locations/palakkad',
    otherLabel: 'Palakkad showroom',
    products: [
      { name: 'Wall Tiles', href: '/products/wall-tiles' },
      { name: 'Floor Tiles', href: '/products/floor-tiles' },
      { name: 'Bathroom Tiles', href: '/products/bathroom-tiles' },
      { name: 'Kitchen Tiles', href: '/products/kitchen-tiles' },
      { name: 'Vitrified Tiles', href: '/products/vitrified-tiles' },
      { name: 'Outdoor & Parking Tiles', href: '/products/outdoor-parking-tiles' },
      { name: 'Tile Adhesives & Epoxy', href: '/products/adhesives-epoxy' },
      { name: 'CP Fittings', href: '/products/cp-fittings' },
      { name: 'Sanitaryware', href: '/products/sanitaryware' }
    ]
  }
};

const faqs = [
  {
    q: 'Where is the Unity Tiles Palakkad showroom located?',
    a: 'The showroom is at Building No. 1/704, near Thottupalam Bus Stop, Erimayur, Alathur, Palakkad, Kerala. Use the Get Directions link on this page for the map.'
  },
  {
    q: 'Which product categories can I explore?',
    a: 'The Unity Tiles website has category pages for wall tiles, floor tiles, bathroom tiles, kitchen tiles, vitrified tiles, outdoor and parking tiles, adhesives and epoxy, CP fittings, and sanitaryware. Please contact the showroom to confirm current availability.'
  },
  {
    q: 'How can I check product and brand availability before visiting?',
    a: 'Call or WhatsApp Unity Tiles before your visit to confirm the products and brands currently available at the Alathur showroom.'
  }
];

export default function BranchLanding({ d, branch = 'palakkad' }) {
  const info = branchDetails[branch] || branchDetails.palakkad;

  const phone = String(d?.phone || '').replace(/[^\d+]/g, '');
  const whatsapp = String(d?.whatsapp || '').replace(/\D/g, '');

  const whatsappLink = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        `Hi Unity Tiles, I have an enquiry about your ${info.town} showroom in ${info.district}.`
      )}`
    : null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HomeGoodsStore',
    name: 'Unity Tiles',
    url: `https://unitytiles.com/locations/${branch}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        branch === 'palakkad'
          ? 'Building No. 1/704, near Thottupalam Bus Stop, Erimayur'
          : 'Building No. XVI/444A, Pulipparakkunnu',
      addressLocality: info.town,
      addressRegion: 'Kerala',
      addressCountry: 'IN'
    },
    hasMap: info.map
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://unitytiles.com/'
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Branches'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: info.district,
        item: `https://unitytiles.com/locations/${branch}`
      }
    ]
  };

  return (
    <>
      <Header d={d} active="Branches" />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, '\\u003c')
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c')
        }}
      />

      <main className="branch-page">
        <section className="branch-hero">
          <div className="branch-hero-inner">
            <nav className="branch-breadcrumb" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span>/</span>
              <span>Branches</span>
              <span>/</span>
              <span>{info.district}</span>
            </nav>

            <p className="branch-eyebrow">
              UNITY TILES SHOWROOM
            </p>

            <h1 className="serif">{info.h1}</h1>

            <p className="branch-intro">{info.intro}</p>

            <div className="branch-actions">
              {phone && (
                <a href={`tel:${phone}`} className="branch-btn branch-btn-light">
                  Call Unity Tiles
                </a>
              )}

              {whatsappLink && (
                <a
                  href={whatsappLink}
                  className="branch-btn branch-btn-outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                </a>
              )}

              <a
                href={info.map}
                className="branch-btn branch-btn-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
              </a>
            </div>
          </div>
        </section>

        <section className="branch-section branch-location">
          <div className="branch-section-heading">
            <p className="branch-eyebrow">VISIT OUR SHOWROOM</p>
            <h2 className="serif">
              Unity Tiles {info.town}
            </h2>
            <p>
              Find our showroom in {info.locality}, {info.town}, {info.district}.
            </p>
          </div>

          <div className="branch-location-grid">
            <div className="branch-address-card">
              <h3>Showroom Address</h3>
              <p>{info.address}</p>

              <div className="branch-detail-links">
                {phone && <a href={`tel:${phone}`}>Call: {d.phone}</a>}
                {whatsappLink && (
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                )}
                <a href={info.map} target="_blank" rel="noopener noreferrer">
                  Open Google Maps
                </a>
              </div>

              <p className="branch-note">
                Please contact the showroom to confirm opening hours and current
                product availability before visiting.
              </p>
            </div>

            <div className="branch-map">
              <iframe
                src={info.map.includes('output=embed')
                  ? info.map
                  : `https://www.google.com/maps?q=${encodeURIComponent(info.address)}&output=embed`}
                title={`Unity Tiles ${info.district} showroom map`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={info.map}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions →
              </a>
            </div>
          </div>
        </section>

        <section className="branch-section branch-products">
          <div className="branch-section-heading">
            <p className="branch-eyebrow">EXPLORE OUR RANGE</p>
            <h2 className="serif">Product Categories</h2>
            <p>
              Browse the Unity Tiles product categories. Contact the showroom
              to confirm which products and brands are currently available
              at this branch.
            </p>
          </div>

          <div className="branch-product-grid">
            {info.products.map((product) => (
              <a
                href={product.href}
                className="branch-product-link"
                key={product.href}
              >
                <span>{product.name}</span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </section>

        <section className="branch-section branch-faq">
          <div className="branch-section-heading">
            <p className="branch-eyebrow">HELPFUL INFORMATION</p>
            <h2 className="serif">Frequently Asked Questions</h2>
          </div>

          <div className="branch-faq-list">
            {faqs.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="branch-other">
          <p>Also visit our other showroom</p>
          <a href={info.otherHref}>{info.otherLabel} →</a>
        </section>
      </main>

      <Footer />
    </>
  );
}
