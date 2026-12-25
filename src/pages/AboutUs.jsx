import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';

const AboutUs = () => {
  return (
    <div className="bg-[#fdfbf7]">
      {/* Hero Banner */}
<PageBanner/>
 {/* Story Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/images/hero.jpg" 
              alt="Gayatri JewelleryCraftsmanship" 
              className="w-full h-auto rounded-lg shadow-lg object-cover"
            />
          </div>
          <div className="space-y-4">
            <span className="uppercase text-xs font-bold tracking-widest text-amber-700">
              About Gayatri JewelleryBridal
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1a0f0d]">
              Crafting Memories in Pure Gold & Diamonds
            </h2>
            <p className="text-stone-600 leading-relaxed">
              At Gayatri JewelleryBridal, every ornament tells a story of tradition, devotion, and unmatched artistry. We specialize in handcrafted bridal trousseaus, antique temple jewellery, and certified diamond collections designed to make every bride shine on her special day.
            </p>
            <p className="text-stone-600 leading-relaxed">
              With strict quality checks and transparent pricing, we ensure that every piece you take home becomes a cherished family heirloom.
            </p>
            <div className="pt-2">
              <Link 
                to="/store-locator" 
                className="inline-block px-4 py-3 text-xs font-semibold uppercase tracking-wider border border-[#d4af37] text-[#1a0f0d] rounded hover:bg-[#d4af37] hover:text-[#1a0f0d] transition"
              >
                Visit Our Showroom
              </Link>
            </div>
          </div>
        </div>

        {/* Why Choose Us Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-center">
          <div className="p-8 bg-white rounded-lg shadow-sm border-t-4 border-[#d4af37]">
            <h4 className="text-lg font-bold text-[#1a0f0d] mb-2">100% BIS Hallmarked</h4>
            <p className="text-sm text-stone-600">Guaranteed purity in every gram of gold with transparent billing and HUID verification.</p>
          </div>
          <div className="p-8 bg-white rounded-lg shadow-sm border-t-4 border-[#d4af37]">
            <h4 className="text-lg font-bold text-[#1a0f0d] mb-2">Bespoke Bridal Designs</h4>
            <p className="text-sm text-stone-600">Custom-made bridal sets tailored to match your wedding attire and heritage style.</p>
          </div>
          <div className="p-8 bg-white rounded-lg shadow-sm border-t-4 border-[#d4af37]">
            <h4 className="text-lg font-bold text-[#1a0f0d] mb-2">Lifetime Exchange</h4>
            <p className="text-sm text-stone-600">Hassle-free buyback and upgrade policies on all gold and certified diamond jewellery.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
