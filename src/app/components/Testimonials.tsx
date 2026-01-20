import React from 'react';
import Slider from 'react-slick';
import { SectionHeading } from './SectionHeading';
import { Quote } from 'lucide-react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const REVIEWS = [
  {
    name: "Emily R.",
    role: "Regular Client",
    text: "The most luxurious salon experience I've ever had. The attention to detail is unmatched, and I always leave feeling like a queen."
  },
  {
    name: "Jessica M.",
    role: "Bridal Client",
    text: "Hush Beauty made my wedding day perfect. The makeup was flawless and lasted all night. Truly professional and talented team."
  },
  {
    name: "Sophia L.",
    role: "VIP Member",
    text: "I travel across the city just for their microblading services. Absolutely the best in the industry. Highly recommended!"
  }
];

export const Testimonials = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    customPaging: (i: number) => (
      <div className="w-2 h-2 rounded-full bg-gold-200 mt-8 mx-1 hover:bg-gold-500 transition-colors" />
    ),
  };

  return (
    <section className="py-24 bg-gold-50 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <SectionHeading title="Client Love" subtitle="Testimonials" />

        <div className="mt-12">
          <Slider {...settings}>
            {REVIEWS.map((review, index) => (
              <div key={index} className="px-4 pb-10 focus:outline-none">
                <div className="flex flex-col items-center">
                  <Quote size={40} className="text-gold-300 mb-8 opacity-50" />
                  <p className="text-xl md:text-2xl font-serif text-dark-800 leading-relaxed mb-8 italic max-w-2xl mx-auto">
                    "{review.text}"
                  </p>
                  <div className="flex flex-col items-center">
                    <span className="font-bold text-dark-900 uppercase tracking-widest text-sm">{review.name}</span>
                    <span className="text-gold-500 text-xs mt-1">{review.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
      
      {/* CSS Override for Slick Dots to make them active correctly visually if needed, though customPaging handles structure */}
      <style>{`
        .slick-dots li.slick-active div {
          background-color: #b88f3b; /* gold-500 */
          transform: scale(1.2);
        }
      `}</style>
    </section>
  );
};
