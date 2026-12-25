import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    badge: "THE ROYAL BRIDAL TROUSSEAU",
    title: "Timeless 22K Heritage Gold",
    subtitle: "Handcrafted antique nakshi & bridal sets designed for your grand wedding day.",
    ctaText: "Explore Bridal Gold",
    
    image: "/images/banner01.jpg"
  },
  {
    id: 2,
    badge: "TEMPLE & ANTIQUE ARTISTRY",
    title: "Sacred Craftsmanship in Pure Gold",
    subtitle: "Intricate Lakshmi harams, kasu malas, and traditional heirloom bangles.",
    ctaText: "View Gold Collections",
   
    image: "/images/banner02.jpg"
  },
  {
    id: 3,
    badge: "CERTIFIED SOLITAIRES & DIAMONDS",
    title: "Brilliance That Lasts Forever",
    subtitle: "IGI & GIA certified natural diamond necklaces, rings, and bridal chokers.",
    ctaText: "Discover Diamonds",
   
    image: "/images/banner03.jpg"
  }
];

export default function Slider() {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => setCurrent(current === 0 ? SLIDES.length - 1 : current - 1);
  const nextSlide = () => setCurrent(current === SLIDES.length - 1 ? 0 : current + 1);

  // మొబైల్‌లో చేతితో స్వైప్ (Swipe) చేయడానికి
  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 50) nextSlide(); // ఎడమవైపు స్వైప్ చేస్తే నెక్స్ట్ స్లైడ్
    if (distance < -50) prevSlide(); // కుడివైపు స్వైప్ చేస్తే ముందు స్లైడ్
    setTouchStart(0);
    setTouchEnd(0);
  };

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-[380px] sm:h-[480px] lg:h-[580px] overflow-hidden bg-neutral-950 border-b border-amber-500/20 select-none"
    >
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? 'opacity-100 z-10 pointer-events-auto' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
         
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-right md:object-center"
          />

        
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/80 to-neutral-950/30 md:bg-gradient-to-r md:from-neutral-950 md:via-neutral-950/75 md:to-transparent" />

    
          <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-5 sm:px-12 flex items-end pb-14 md:items-center md:pb-0">
            <div className="max-w-7xl space-y-3 sm:space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/40 bg-amber-500/20 text-amber-300 text-[10px] sm:text-xs uppercase tracking-widest">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {slide.badge}
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-amber-50 leading-snug">
                {slide.title}
              </h1>

              <p className="text-neutral-300 text-xs sm:text-base line-clamp-2 sm:line-clamp-none">
                {slide.subtitle}
              </p>

              <div className="pt-1 sm:pt-2">
                <Link
                  to={slide.ctaLink}
                  className="inline-block px-5 py-2.5 sm:px-7 sm:py-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-neutral-950 font-bold rounded-full text-xs sm:text-sm hover:shadow-lg hover:shadow-amber-500/30 transition"
                >
                  {slide.ctaText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      
      <button
        onClick={prevSlide}
        aria-label="Previous"
        className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-neutral-950/70 border border-amber-500/30 text-amber-300 hover:bg-amber-500 hover:text-neutral-950 transition"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Next"
        className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-neutral-950/70 border border-amber-500/30 text-amber-300 hover:bg-amber-500 hover:text-neutral-950 transition"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

   
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex space-x-2 hidden">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              current === idx ? 'w-7 bg-amber-400' : 'w-2 bg-amber-200/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
