
import Home from '../components/Home';
import { getSite } from '../lib/content';
import { SITE_URL } from '../lib/site';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Homepage structured data - PDF Appendix B1
const url = SITE_URL;

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${url}/#org`,
      name: 'Unity Tiles',
      url: `${url}/`,
      logo: `${url}/images/logo.png`,
      telephone: '+917907808864',
    },
    {
      '@type': 'WebSite',
      name: 'Unity Tiles',
      url: `${url}/`,
      publisher: {
        '@id': `${url}/#org`,
      },
    },
  ],
};

export default async function Page() {
  const d = await getSite();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ld).replace(/</g, '\\u003c'),
        }}
      />

      <Home d={d} />
    </>
  );
}
