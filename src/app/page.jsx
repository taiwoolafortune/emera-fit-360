import Hero from '../components/Hero';
import Philosophy from '../components/Philosophy';
import Categories from '../components/Categories';

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      <Hero />
      <Philosophy />
      <Categories />
    </main>
  );
}