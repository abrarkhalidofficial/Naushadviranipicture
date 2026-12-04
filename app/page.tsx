import SmoothScroll from '@/components/SmoothScroll';
import Preloader from '@/components/Preloader';
import Cursor from '@/components/Cursor';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Statement from '@/components/Statement';
import Work from '@/components/Work';
import Services from '@/components/Services';
import Bento from '@/components/Bento';
import Gallery from '@/components/Gallery';
import Journey from '@/components/Journey';
import Faq from '@/components/Faq';
import Pricing from '@/components/Pricing';
import Reviews from '@/components/Reviews';
import Ring from '@/components/Ring';
import Booking from '@/components/Booking';
import Footer from '@/components/Footer';
import MobileBar from '@/components/MobileBar';

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <Work />
        <Services />
        <Bento />
        <Gallery />
        <Journey />
        <Pricing />
        <Reviews />
        <Faq />
        <Ring />
        <Booking />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
