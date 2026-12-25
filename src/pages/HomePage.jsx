import React, { useState, useRef } from 'react';
import Slider from '../components/Slider';
import { Link } from 'react-router-dom';
import { useLiveMetalRates } from '../hooks/useLiveMetalRates';
import { ShoppingBag } from 'lucide-react';
import {
  Heart,
  ShieldCheck,
  Scale,
  RefreshCw,
  Award,
  ArrowRight,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Calculator,
} from 'lucide-react';
import { PRODUCTS } from '../products';
import SectionHeading from '../components/SectionHeading';
export default function HomePage({ wishlist, onToggleWishlist, onAddToCart }) {
  const rates = useLiveMetalRates();
  const [monthlyPlan, setMonthlyPlan] = useState(5000);
  const [slideOffset, setSlideOffset] = useState(0);

  const goldRate22K = 7450;
  const totalSaved = monthlyPlan * 11;
  const bonusAmount = monthlyPlan; // 12th month showroom bonus
  const maturityValue = totalSaved + bonusAmount;
  const approxGrams = (maturityValue / goldRate22K).toFixed(2);

  const categories = [
    { name: 'GOLD', img: '/images/category/gold.jpg', sub: '22K Temple Craft', path: '/gold', },
    { name: 'SLIVER', img: '/images/category/sliver.jpg', sub: 'IGI Certified', path: '/silver', },
    { name: 'DIAMONDS', img: '/images/category/diamonds.jpg', sub: 'Nakshi Heritage', path: '/diamonds', },
    { name: 'PLATINUM', img: '/images/category/platinum.jpg', sub: 'Ruby & Pearl', path: '/platinum', },
    
  ];

  // Rotate items smoothly when clicking Left/Right carousel buttons
    const ProductCarouselSection = ({ title, subtitle }) => {
    const sliderRef = useRef(null);

    const handleSlide = (direction) => {
      if (sliderRef.current) {
        const slideWidth = sliderRef.current.clientWidth;
        sliderRef.current.scrollBy({
          left: direction === 'left' ? -slideWidth : slideWidth,
          behavior: 'smooth',
        });
      }
    };

    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-end justify-between mb-7">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#801818]">{subtitle}</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1A1A1A] mt-1">{title}</h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link to="/collections" className="text-xs font-semibold text-[#801818] mr-2 hover:underline">
              View All
            </Link>
            <button
              onClick={() => handleSlide('left')}
              className="w-8 h-8 rounded-full border border-[#EADBC2] bg-white hover:bg-[#801818] hover:text-white flex items-center justify-center transition"
              aria-label="Previous"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => handleSlide('right')}
              className="w-8 h-8 rounded-full border border-[#EADBC2] bg-white hover:bg-[#801818] hover:text-white flex items-center justify-center transition"
              aria-label="Next"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Horizontal Scroll Track: Mobile 1 Card (w-full), Tablet 2 Cards, Desktop 4 Cards */}
        <div
          ref={sliderRef}
          className="flex flex-nowrap overflow-x-auto scroll-smooth snap-x snap-mandatory gap-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PRODUCTS.map((item) => (
            <div
              key={`${title}-${item.id}`}
              className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] shrink-0 snap-center group bg-white rounded-xl border border-[#EADBC2]/80 hover:border-[#801818]/40 overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              <div className="relative aspect-square bg-[#FAF5EB] overflow-hidden">
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                </Link>
                <button
                  onClick={() => onToggleWishlist(item.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm"
                >
                  <Heart
                    size={15}
                    className={wishlist.includes(item.id) ? 'text-[#801818] fill-[#801818]' : 'text-gray-600'}
                  />
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] text-gray-500">{item.purity} • {item.weight}</p>
                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-serif font-semibold text-base mt-1 text-[#1A1A1A] group-hover:text-[#801818] transition">
                      {item.name}
                    </h3>
                  </Link>
                </div>
                <div className="mt-4 pt-3 border-t border-[#F4EFE6] flex items-center justify-between">
                  <span className="font-bold text-base text-[#1A1A1A]">₹{item.price.toLocaleString('en-IN')}</span>
                  <button
  onClick={() => onAddToCart(item)}
  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#801818] hover:bg-[#5e1111] text-white text-xs font-bold rounded-full transition whitespace-nowrap shrink-0"
>
  <ShoppingBag size={14} className="shrink-0" />
  <span>Add to Bag</span>
</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  return (
    <div className="bg-[#FCFBF9] text-[#1A1A1A]">
      {/* 1. GRAND BRIDAL HERO + SIDE PROMO CARDS */}

      <Slider/>
  
      {/* 2. RETAIL METAL RATE CARDS (Maroon & Gold Showroom Display) */}
      <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg border border-[#EADBC2] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-[#F4EFE6]">
            <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">Today's Retail Metal Rate</h3>
            <span className="text-[11px] font-semibold text-[#801818] bg-[#FAF5EB] px-3 py-1 rounded-full">
              Live Bullion Board • BIS 916 Certified
            </span>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
         {
      title: 'GOLD - 22K (916)',
      rate: `₹ ${rates.gold22k.toLocaleString('en-IN')}.00 / gm`,
      sub: 'Standard Bridal & Hallmarked Gold',
    },
    {
      title: 'GOLD - 18K (750)',
      rate: `₹ ${rates.gold18k.toLocaleString('en-IN')}.00 / gm`,
      sub: 'Diamond & Gemstone Jewellery',
    },
    {
      title: 'SILVER (925)',
      rate: `₹ ${rates.silver.toLocaleString('en-IN')}.00 / gm`,
      sub: 'Sterling Silver & Pooja Articles',
    },
            ].map((m) => (
              <div key={m.title} className="border border-[#EADBC2] rounded-xl overflow-hidden text-center bg-[#FCFBF9]">
                <div className="bg-[#801818] text-[#F6E299] text-xs font-bold py-2 tracking-wider">
                  {m.title}
                </div>
                <div className="p-4">
                  <p className="font-serif font-bold text-xl text-[#1A1A1A]">{m.rate}</p>
                  <p className="text-[11px] text-gray-500 mt-1">{m.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORY (Arched Temple Frames) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">

        <SectionHeading 
  subtitle="Curated Treasures" 
  title="Shop By Category" 
/>
  

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {categories.map((item) => (
            <Link key={item.name} to="/collections" className="group text-center">
              <div className="aspect-[4/5] rounded-t-full overflow-hidden border-2 border-[#EADBC2] group-hover:border-[#801818] p-1.5 bg-white shadow-sm transition">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover rounded-t-full group-hover:scale-105 transition duration-700"
                />
              </div>
              <h3 className="font-serif text-lg font-semibold mt-3 group-hover:text-[#801818] transition">
                {item.name}
              </h3>
              <p className="text-xs text-gray-500">{item.sub}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. TOP TRENDING PRODUCTS */}
      <ProductCarouselSection title="Top Trending Products" subtitle="Most Loved Designs" />

     {/* 5. NEW ARRIVALS */}
      <ProductCarouselSection title="New Arrivals" subtitle="Fresh From Our Karigars" />

   {/* 6. SPECIAL SELECTION FOR YOU */}
      <ProductCarouselSection title="Special Selection For You" subtitle="Handpicked Heirlooms" />

      {/* 7. GOLD SAVINGS PLAN CALCULATOR */}
         {/* 7. GOLD SAVINGS PLAN CALCULATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-gradient-to-r from-[#260707] via-[#4A0E0E] to-[#801818] text-white rounded-2xl p-6 sm:p-12 border border-[#D4AF37]/50 shadow-xl grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F6E299] bg-black/30 px-3.5 py-1 rounded-full">
              <Calculator size={14} /> 11 + 1 Months Plan
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Plan Your Dream Gold Purchase Smartly
            </h2>
            <p className="text-sm text-gray-200 leading-relaxed">
              Pay 11 easy monthly installments and get <strong>100% of your 12th month installment FREE</strong> from Gayatri Jewellery with zero making charges up to 12%.
            </p>
            <Link
              to="/estimator"
              className="inline-block bg-[#D4AF37] text-[#1A1A1A] font-bold text-xs sm:text-sm px-6 py-3 rounded-full hover:bg-[#e8c654] transition"
            >
              Enroll in Showroom →
            </Link>
          </div>

          {/* White Installment Calculator Card (Mobile Responsive) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-4 sm:p-7 shadow-xl text-[#111111]">
            {/* Top Row: Monthly Installment */}
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Monthly Installment
              </span>
              <div className="whitespace-nowrap">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#801818]">
                  &#8377;{monthlyPlan.toLocaleString('en-IN')}
                </span>
                <span className="text-sm sm:text-base font-sans font-semibold text-gray-500 ml-1">
                  / mo
                </span>
              </div>
            </div>

            {/* Range Slider */}
            <input
              type="range"
              min="2000"
              max="100000"
              step="1000"
              value={monthlyPlan}
              onChange={(e) => setMonthlyPlan(Number(e.target.value))}
              className="w-full accent-[#801818] cursor-pointer mb-5"
            />

            {/* 3 Summary Boxes: Mobile lo 1 Column (no number cutting), Desktop lo 3 Columns */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
              {/* Box 1: You Pay */}
              <div className="bg-[#FAF5EB] rounded-xl p-3 border border-[#EADBC2] flex sm:block items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 sm:mb-1">
                  You Pay (11 Mo)
                </p>
                <p className="font-bold text-sm sm:text-base text-[#111111] whitespace-nowrap">
                  &#8377;{totalSaved.toLocaleString('en-IN')}
                </p>
              </div>

              {/* Box 2: 12th Mo Bonus */}
              <div className="bg-[#FAF5EB] rounded-xl p-3 border border-[#EADBC2] flex sm:block items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 sm:mb-1">
                  12th Mo Bonus
                </p>
                <p className="font-bold text-sm sm:text-base text-green-700 whitespace-nowrap">
                  + &#8377;{bonusAmount.toLocaleString('en-IN')}
                </p>
              </div>

              {/* Box 3: Est. 22K Gold */}
              <div className="bg-[#801818] text-white rounded-xl p-3 flex sm:block items-center justify-between">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#F6E299] sm:mb-1">
                  Est. 22K Gold
                </p>
                <p className="font-bold text-sm sm:text-base text-white whitespace-nowrap">
                  {approxGrams} gm
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>





     {/* 8. MID-PAGE LUXURY EDITORIAL PROMO BANNERS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-6 relative rounded-2xl overflow-hidden h-72 border border-[#EADBC2]">
            <img src="/images/promo1.jpg" alt="Happiness is Wearing Jewellery" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#260707]/85 via-[#260707]/40 to-transparent flex flex-col justify-center p-8 text-white">
              <p className="font-serif italic text-2xl sm:text-3xl text-[#F6E299]">Happiness is</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1">Wearing Pure Gold</h3>
              {/* <Link to="/collections" className="mt-4 w-fit bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold uppercase px-5 py-2.5 rounded-full">
                Explore Bridal Sets
              </Link> */}
            </div>
          </div>

          <div className="md:col-span-6 relative rounded-2xl overflow-hidden h-72 border border-[#EADBC2]">
            <img src="/images/promo2.jpg" alt="Bring Sparkle" className="w-full h-full object-cover" />

                 <div className="absolute inset-0 bg-gradient-to-r from-[#260707]/85 via-[#260707]/40 to-transparent flex flex-col justify-center p-8 text-white">
              <p className="font-serif italic text-2xl sm:text-3xl text-[#F6E299]">Bring Sparkle To Life</p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1">IGI Certified Diamond & Temple Creations</h3>
              {/* <Link to="/collections" className="mt-4 w-fit bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold uppercase px-5 py-2.5 rounded-full">
                Explore Bridal Sets
              </Link> */}
            </div>
         
          </div>
        </div>
      </section>
      {/* 9. THE Gayatri JewelleryPROMISE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-[#FAF5EB] to-white border border-[#EADBC2] rounded-2xl p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#801818]">Our Commitment</p>
            <h2 className="font-serif text-3xl font-semibold mt-1">The Gayatri JewelleryPromise</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center space-y-2.5">
              <div className="w-12 h-12 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center mx-auto shadow">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-serif font-semibold text-base">100% HUID Hallmarked</h3>
              <p className="text-xs text-gray-600">Every gold piece comes with unique 6-digit BIS HUID code.</p>
            </div>

            <div className="text-center space-y-2.5">
              <div className="w-12 h-12 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center mx-auto shadow">
                <Scale size={24} />
              </div>
              <h3 className="font-serif font-semibold text-base">Gems & Jewels Estimators</h3>
              <p className="text-xs text-gray-600">Scientific Karatmeter purity testing & diamond certification.</p>
            </div>

       
            <div className="text-center space-y-2.5">
              <div className="w-12 h-12 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center mx-auto shadow">
                <RefreshCw size={24} />
              </div>
              <h3 className="font-serif font-semibold text-base">Zero-Deduction Exchange</h3>
              <p className="text-xs text-gray-600">100% value on old gold exchange towards new jewellery.</p>
            </div>

            <div className="text-center space-y-2.5">
              <div className="w-12 h-12 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center mx-auto shadow">
                <Award size={24} />
              </div>
              <h3 className="font-serif font-semibold text-base">Transparent Billing</h3>
              <p className="text-xs text-gray-600">Clear breakup of net gold weight, making charges & GST.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
