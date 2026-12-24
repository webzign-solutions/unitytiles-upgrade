
import { notFound } from 'next/navigation';
import ProductCategory from '@/components/ProductCategory';
import { SITE_URL } from '@/lib/site';
import { getSite } from '@/lib/content';
import '../products.css';
import './category.css';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

/* -------------------------------------------------------
   SEO CONTENT FOR ALL 9 PRODUCT CATEGORY PAGES
------------------------------------------------------- */

const PAGES = {
  'floor-tiles': {
    source: 'Floor Tiles',
    title: 'Floor Tiles in Thrissur & Palakkad | Unity Tiles',
    description:
      'See vitrified, ceramic, wooden and rustic floor tiles for every room. Visit our showrooms or ask for options on WhatsApp.',
    keywords: [
      'floor tiles Kerala',
      'floor tiles Thrissur',
      'floor tiles Palakkad',
      'floor tiles near me',
    ],
    h1: 'Floor Tiles for Every Room',
    intro: [
      'Explore floor tile options for living rooms, bedrooms, kitchens and other spaces at Unity Tiles. Choose a design that suits the appearance and practical needs of your space.',
      'Compare available tile types, sizes and finishes with our showroom team before making your selection. Contact us to enquire about current designs and availability.',
    ],
    faqs: [
      {
        q: 'How do I choose floor tiles for my home?',
        a: 'Consider the room, expected usage, cleaning requirements and appearance. Compare available options at the showroom before choosing.',
      },
      {
        q: 'Are different types of floor tiles available?',
        a: 'The Unity Tiles category information includes vitrified, ceramic, wooden-look and rustic floor tile options. Contact the showroom to confirm current designs and availability.',
      },
      {
        q: 'How can I check tile sizes and finishes?',
        a: 'Contact Unity Tiles or visit a showroom to check the sizes and finishes available for the designs you are interested in.',
      },
    ],
    buyingAdvice: [
      'Consider the room and how frequently the floor will be used.',
      'Compare the appearance, finish and available sizes before selecting.',
      'Confirm the required quantity and current availability with the showroom.',
    ],
    guideUrl: '#buying-advice',
  },

  'wall-tiles': {
    source: 'Wall Tiles',
    title: 'Wall Tiles in Thrissur & Palakkad | Unity Tiles',
    description:
      'Choose wall tiles for bathrooms, kitchens and outdoor walls. See designs at our showrooms or ask on WhatsApp.',
    keywords: [
      'wall tiles Kerala',
      'wall tiles Thrissur',
      'wall tiles Palakkad',
      'wall tiles near me',
    ],
    h1: 'Wall Tiles',
    intro: [
      'Explore wall tiles for bathrooms, kitchens and outdoor walls at Unity Tiles. Choose designs that complement the space and the overall interior style.',
      'Compare available designs, sizes and finishes at our showrooms. Contact our team to enquire about current options and availability.',
    ],
    faqs: [
      {
        q: 'Where can wall tiles be used?',
        a: 'Wall tiles can be considered for areas such as bathrooms, kitchen walls and outdoor walls. Select products according to the intended location.',
      },
      {
        q: 'How do I choose wall tile designs?',
        a: 'Consider the room, surrounding colours and the overall look you want. Compare actual samples before making your selection.',
      },
      {
        q: 'Can I check wall tile sizes and finishes?',
        a: 'Yes. Contact Unity Tiles or visit a showroom to confirm the sizes and finishes available for the designs you prefer.',
      },
    ],
    buyingAdvice: [
      'Identify whether the tiles are intended for a bathroom, kitchen or outdoor wall.',
      'Compare design, size and finish with the surrounding space.',
      'Confirm product suitability and availability before purchase.',
    ],
    guideUrl: '#buying-advice',
  },

  'bathroom-tiles': {
    source: 'Bathroom Tiles',
    title: 'Bathroom Tiles in Thrissur & Palakkad | Unity Tiles',
    description:
      'Bathroom floor and wall tiles with help choosing grip, finish and size for wet areas. Visit Unity Tiles or WhatsApp us.',
    keywords: [
      'bathroom tiles Kerala',
      'bathroom tiles Thrissur',
      'bathroom tiles Palakkad',
      'bathroom floor tiles',
    ],
    h1: 'Bathroom Tiles',
    intro: [
      'Explore bathroom floor and wall tiles for different bathroom styles and requirements. Consider the intended use of each surface when comparing tile options.',
      'For wet areas, ask about grip, finish and size before choosing. Visit Unity Tiles or contact our team to enquire about available designs.',
    ],
    faqs: [
      {
        q: 'What should I consider when choosing bathroom floor tiles?',
        a: 'Pay attention to grip and suitability for wet areas. Ask the showroom team about the characteristics of the specific tile before buying.',
      },
      {
        q: 'Should bathroom wall and floor tiles be selected separately?',
        a: 'Consider the different uses of wall and floor surfaces. Compare suitable options for each area before finalising the design.',
      },
      {
        q: 'How can I compare bathroom tile finishes?',
        a: 'Visit the showroom to compare actual samples and ask about the finish, size and suitability of the designs you are considering.',
      },
    ],
    buyingAdvice: [
      'Consider grip and suitability for wet areas when selecting floor tiles.',
      'Choose wall and floor tiles according to their intended use.',
      'Confirm sizes, finishes and product suitability with the showroom team.',
    ],
    guideUrl: '#buying-advice',
  },

  'kitchen-tiles': {
    source: 'Kitchen Tiles',
    title: 'Kitchen Wall & Floor Tiles in Thrissur | Unity Tiles',
    description:
      'Kitchen backsplash and floor tiles that are easy to wipe and maintain. See designs at Unity Tiles or enquire on WhatsApp.',
    keywords: [
      'kitchen tiles Kerala',
      'kitchen wall tiles',
      'kitchen floor tiles',
      'kitchen backsplash tiles',
    ],
    h1: 'Kitchen Tiles',
    intro: [
      'Explore kitchen wall, backsplash and floor tile options at Unity Tiles. Choose designs that complement your kitchen and suit the intended surface.',
      'Consider cleaning and maintenance when comparing options. Visit our showroom or contact us to enquire about available designs and sizes.',
    ],
    faqs: [
      {
        q: 'What tiles can I consider for a kitchen backsplash?',
        a: 'Compare wall tile options based on their appearance, finish and cleaning requirements. Check the suitability of the specific product before buying.',
      },
      {
        q: 'What should I consider when choosing kitchen floor tiles?',
        a: 'Consider everyday use, cleaning requirements and the finish. Ask the showroom team about the suitability of the tile for kitchen flooring.',
      },
      {
        q: 'Can I match kitchen wall and floor tiles?',
        a: 'You can compare different combinations at the showroom to find designs that complement your kitchen.',
      },
    ],
    buyingAdvice: [
      'Decide which areas need wall, backsplash and floor tiles.',
      'Consider cleaning and maintenance requirements.',
      'Compare samples and confirm product suitability before purchase.',
    ],
    guideUrl: '#buying-advice',
  },

  'vitrified-tiles': {
    source: 'Vitrified Tiles',
    title: 'Vitrified Tiles: GVT, PGVT & More | Unity Tiles',
    description:
      'Compare GVT, PGVT, double charged and full body vitrified tiles with help from our showroom team in Kerala.',
    keywords: [
      'vitrified tiles Kerala',
      'GVT tiles',
      'PGVT tiles',
      'double charged vitrified tiles',
      'full body vitrified tiles',
    ],
    h1: 'Vitrified Tiles',
    intro: [
      'Explore vitrified tile options, including GVT, PGVT, double charged and full body vitrified tiles. Compare the available types according to your project requirements.',
      'Ask our showroom team about designs, sizes, finishes and current availability before selecting tiles for your space.',
    ],
    faqs: [
      {
        q: 'What are GVT and PGVT tiles?',
        a: 'GVT and PGVT are different categories of vitrified tiles. Ask the showroom team to compare the available options and finishes.',
      },
      {
        q: 'What is the difference between double charged and full body vitrified tiles?',
        a: 'They are different vitrified tile categories. Compare the specific product details and intended use with the showroom team before choosing.',
      },
      {
        q: 'How can I select the right vitrified tile?',
        a: 'Consider the intended space, design, size and finish. Ask about the specifications of the particular product you are considering.',
      },
    ],
    buyingAdvice: [
      'Compare GVT, PGVT, double charged and full body options.',
      'Consider the intended application and product specifications.',
      'Confirm the available sizes, finishes and designs with the showroom.',
    ],
    guideUrl: '#buying-advice',
  },

  'outdoor-parking-tiles': {
    source: 'Outdoor Tiles',
    title: 'Outdoor & Parking Tiles in Thrissur | Unity Tiles',
    description:
      'Tiles for car porches, walkways and outdoor areas. Ask about grip, thickness and load before you choose.',
    keywords: [
      'outdoor tiles Kerala',
      'parking tiles Kerala',
      'parking tiles Thrissur',
      'car porch tiles',
      'outdoor floor tiles',
    ],
    h1: 'Outdoor and Parking Tiles',
    intro: [
      'Explore tile options for car porches, walkways and other outdoor areas. Consider the intended use and conditions of the space before choosing.',
      'Ask about grip, thickness and load suitability for the specific product. Contact Unity Tiles to enquire about designs and availability.',
    ],
    faqs: [
      {
        q: 'What should I check before choosing parking tiles?',
        a: 'Ask about grip, thickness and load suitability for the intended area. Confirm the product specifications before purchase.',
      },
      {
        q: 'Can outdoor tiles be used for walkways and car porches?',
        a: 'Choose a product specifically suitable for the intended outdoor application. Ask the showroom team to confirm suitability.',
      },
      {
        q: 'Are grip and thickness important for outdoor tiles?',
        a: 'Yes. These are important points to discuss when selecting tiles for outdoor areas. Check the specifications of the particular product.',
      },
    ],
    buyingAdvice: [
      'Identify whether the tiles are for a car porch, walkway or another outdoor area.',
      'Ask about grip, thickness and load suitability.',
      'Confirm the intended application with the showroom before buying.',
    ],
    guideUrl: '#buying-advice',
  },

  'adhesives-epoxy': {
    source: 'Tile Adhesives',
    title: 'Tile Adhesive & Epoxy Grout in Thrissur | Unity Tiles',
    description:
      'Tile adhesives, epoxy grout, waterproofing and spacers in Kodakara and Alathur. Ask which suits your surface.',
    keywords: [
      'tile adhesive Kerala',
      'tile adhesive shop near me',
      'epoxy grout Kerala',
      'tile waterproofing',
      'tile spacers',
    ],
    h1: 'Tile Adhesives, Epoxy and Waterproofing',
    intro: [
      'Explore tile installation materials, including tile adhesives, epoxy grout, waterproofing products and spacers.',
      'The correct product depends on the surface and application. Ask the Unity Tiles team which option is suitable for your project.',
    ],
    faqs: [
      {
        q: 'How do I choose the right tile adhesive?',
        a: 'The suitable adhesive depends on the tile and the surface where it will be installed. Share these details with the showroom team before choosing.',
      },
      {
        q: 'What is epoxy grout used for?',
        a: 'Epoxy grout is a type of tile grout. Ask about the product specifications and suitability for your particular installation.',
      },
      {
        q: 'Do I need waterproofing before tile installation?',
        a: 'Waterproofing requirements depend on the area and site conditions. Discuss your project with an installation professional before proceeding.',
      },
    ],
    buyingAdvice: [
      'Identify the tile type and the surface where it will be installed.',
      'Explain whether the area is wet or dry when asking about adhesive.',
      'Confirm the product instructions and suitability before installation.',
    ],
    guideUrl: '#buying-advice',
  },

  'cp-fittings': {
    source: 'CP Fittings',
    title: 'CP Fittings, Taps & Showers in Kodakara | Unity Tiles',
    description:
      'Faucets, pillar taps and overhead showers for bathroom and kitchen. See options at Unity Tiles or WhatsApp us.',
    keywords: [
      'CP fittings Kerala',
      'bathroom fittings shop near me',
      'bathroom taps',
      'pillar taps',
      'overhead showers',
    ],
    h1: 'CP Fittings, Taps and Showers',
    intro: [
      'Explore CP fitting options for bathrooms and kitchens, including faucets, pillar taps and overhead showers.',
      'Compare the design and specifications of the products before selecting. Visit Unity Tiles or contact us to enquire about current models and availability.',
    ],
    faqs: [
      {
        q: 'What types of CP fittings can I enquire about?',
        a: 'The category includes faucets, pillar taps and overhead showers. Contact the showroom to confirm the models currently available.',
      },
      {
        q: 'How do I select bathroom taps?',
        a: 'Consider the intended installation, design and product specifications. Check compatibility with your plumbing arrangement before buying.',
      },
      {
        q: 'Can I check overhead shower options?',
        a: 'Contact Unity Tiles or visit a showroom to enquire about available overhead shower models and their specifications.',
      },
    ],
    buyingAdvice: [
      'Identify the fitting required for your bathroom or kitchen.',
      'Check compatibility with the existing or planned plumbing arrangement.',
      'Compare product specifications and confirm model availability.',
    ],
    guideUrl: '#buying-advice',
  },

  sanitaryware: {
    source: 'Sanitaryware',
    title: 'Sanitaryware Showroom in Kodakara | Unity Tiles',
    description:
      'Wash basins, water closets and bath tubs at Unity Tiles. Visit our showroom or ask about models on WhatsApp.',
    keywords: [
      'sanitaryware Kerala',
      'sanitaryware shop near me',
      'wash basins',
      'water closets',
      'bath tubs',
    ],
    h1: 'Sanitaryware',
    intro: [
      'Explore sanitaryware options at Unity Tiles, including wash basins, water closets and bath tubs.',
      'Compare product designs, dimensions and installation requirements before making your selection. Contact our showroom team to enquire about available models.',
    ],
    faqs: [
      {
        q: 'What sanitaryware products can I enquire about?',
        a: 'The category information includes wash basins, water closets and bath tubs. Contact the showroom to confirm current models and availability.',
      },
      {
        q: 'How do I choose a wash basin?',
        a: 'Consider the available space, installation type and dimensions. Check the specifications of the particular model before buying.',
      },
      {
        q: 'What should I check before selecting a water closet?',
        a: 'Check the dimensions, installation type and plumbing compatibility. Confirm the requirements with your plumber or installation professional.',
      },
    ],
    buyingAdvice: [
      'Measure the available bathroom space before selecting products.',
      'Check dimensions, installation type and plumbing compatibility.',
      'Confirm model availability and specifications with the showroom.',
    ],
    guideUrl: '#buying-advice',
  },
};

/* -------------------------------------------------------
   GET CATEGORY DATA FROM EXISTING WEBSITE DATA
------------------------------------------------------- */

function getCategoryForPage(data, seo) {
  const ranges = Array.isArray(data?.range) ? data.range : [];

  if (seo.source === 'Outdoor Tiles') {
    const outdoor = ranges.find((item) =>
      /outdoor/i.test(item.t || '')
    );

    const floor = ranges.find((item) =>
      /floor/i.test(item.t || '')
    );

    return outdoor || floor || null;
  }

  return (
    ranges.find(
      (item) =>
        String(item.t || '').toLowerCase() ===
        seo.source.toLowerCase()
    ) || null
  );
}

/* -------------------------------------------------------
   METADATA
------------------------------------------------------- */

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const seo = PAGES[slug];

  if (!seo) {
    return {};
  }

  const url = `${SITE_URL}/products/${slug}`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: 'Unity Tiles',
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
    },
  };
}

/* -------------------------------------------------------
   PRODUCT CATEGORY PAGE
------------------------------------------------------- */

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const seo = PAGES[slug];

  if (!seo) {
    notFound();
  }

  const data = await getSite();

  if (!data) {
    notFound();
  }

  const cat = getCategoryForPage(data, seo);

  if (!cat) {
    notFound();
  }

  const others = Object.entries(PAGES)
    .filter(([key]) => key !== slug)
    .map(([key, item]) => ({
      slug: key,
      t: item.h1,
      s: item.description,
    }));

  const pageUrl = `${SITE_URL}/products/${slug}`;

  /* Breadcrumb Schema */
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Products',
        item: `${SITE_URL}/products`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: seo.h1,
        item: pageUrl,
      },
    ],
  };

  /* Collection Page Schema */
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: seo.h1,
    description: seo.description,
    url: pageUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Unity Tiles',
      url: SITE_URL,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c'),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema).replace(/</g, '\\u003c'),
        }}
      />

      <ProductCategory
        d={data}
        cat={{
          ...cat,
          t: seo.h1,
        }}
        seo={seo}
        others={others}
      />
    </>
  );
}
