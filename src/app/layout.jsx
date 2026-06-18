import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './globals.css';

export const metadata = {
  title: 'Emera Fit 360 | Wellness Starts Within',
  description: 'Premium natural health formulations for holistic wellness and balance.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        {/* The persistent top navigation bar */}
        <Navbar />
        
        {/* This injection container mounts your page.js content (Hero, Categories, Philosophy) */}
        <main style={{ flex: 1 }}>
          {children}
        </main>
        
        {/* The persistent bottom footer and newsletter section */}
        <Footer />
      </body>
    </html>
  );
}