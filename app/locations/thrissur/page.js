
import fs from 'fs';
import path from 'path';
import BranchLanding from '../../../components/BranchLanding';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Tiles and Sanitaryware in Thrissur | Unity Tiles',
  description:
    'Visit Unity Tiles at Kodakara, Pulipparakkunnu, Thrissur. Explore wall tiles, floor tiles, bathroom tiles, adhesives, CP fittings and sanitaryware.',
  keywords: [
    'tiles showroom in Thrissur',
    'tile showroom in Thrissur',
    'tiles shop in Kodakara',
    'tiles showroom in Kodakara',
    'tiles in Pulipparakkunnu',
    'sanitaryware in Thrissur'
  ],
  alternates: {
    canonical: '/locations/thrissur'
  }
};

export default function Page() {
  const filePath = path.join(process.cwd(), 'data', 'site.json');
  const d = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  return <BranchLanding d={d} branch="thrissur" />;
}
