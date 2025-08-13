import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import WhyChooseUs from '@/components/WhyChooseUs';
import Pricing from '@/components/Pricing';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';

export default function Home() {
  return (
    <>
      <StructuredData />
      <main className="min-h-screen">
        <Navigation />
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Pricing />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
