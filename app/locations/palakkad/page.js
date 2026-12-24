
import fs from 'fs';
import path from 'path';
import BranchLanding from '../../../components/BranchLanding';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Tiles and Sanitaryware in Palakkad | Unity Tiles',
  description:
    'Visit Unity Tiles at Erimayur, Alathur, Palakkad. Explore wall tiles, floor tiles, bathroom tiles, adhesives, CP fittings and sanitaryware.',
  keywords: [
    'tiles showroom in Palakkad',
    'tile showroom Palakkad',
    'tiles shop in Alathur',
    'tiles showroom in Alathur',
    'tiles in Erimayur',
    'sanitaryware in Palakkad'
  ],
  alternates: {
    canonical: '/locations/palakkad'
  }
};

export default function Page() {
  const filePath = path.join(process.cwd(), 'data', 'site.json');
  const d = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  return <BranchLanding d={d} branch="palakkad" />;
}
