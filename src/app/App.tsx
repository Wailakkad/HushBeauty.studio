import React from 'react';
import { Navbar } from '@/app/components/Navbar';
import { Hero } from '@/app/components/Hero';
import { About } from '@/app/components/About';
import { Services } from '@/app/components/Services';
import { FeaturedTreatments } from '@/app/components/FeaturedTreatments';
import { WhyChooseUs } from '@/app/components/WhyChooseUs';
import { Gallery } from '@/app/components/Gallery';
import { Reservation } from '@/app/components/Reservation';
import { Testimonials } from '@/app/components/Testimonials';
import { CallToAction } from '@/app/components/CallToAction';
import { Footer } from '@/app/components/Footer';

function App() {
  return (
    <div className="antialiased text-dark-900 bg-white selection:bg-gold-200 selection:text-dark-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <FeaturedTreatments />
      <WhyChooseUs />
      <Gallery />
      <Reservation />
      <Testimonials />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;
