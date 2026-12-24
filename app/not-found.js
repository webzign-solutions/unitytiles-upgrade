import fs from 'fs';
import path from 'path';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Page Not Found | Unity Tiles',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const d = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'data/site.json'), 'utf8')
  );

  return (
    <>
      <Header d={d} />

      <main
        style={{
          maxWidth: 720,
          margin: '0 auto',
          padding: '140px 24px 100px',
          textAlign: 'center',
        }}
      >
        <p style={{ fontSize: 14, letterSpacing: 2, opacity: 0.7 }}>ERROR 404</p>
        <h1 className="serif" style={{ fontSize: 42, margin: '12px 0 16px' }}>
          This page could not be found
        </h1>
        <p style={{ marginBottom: 28 }}>
          The page you are looking for may have moved. Try one of these instead.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a className="btn maroon" href="/">Go to Home</a>
          <a className="btn ghost dark" href="/products">View Products</a>
          <a className="btn ghost dark" href="/locations/thrissur">Our Showrooms</a>
        </div>
      </main>

      <Footer />
    </>
  );
}
