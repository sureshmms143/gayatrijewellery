import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1a0f0d] text-[#e0d5c8] pt-14 pb-8 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand Info & Logo */}
          {/* <div>
             <h6 className="uppercase font-bold tracking-wider text-sm text-[#d4af37] mb-4">
          GAYATRI JEWELLERY
            </h6>
            <p className="text-sm text-stone-300 leading-relaxed pr-4">
              Crafting timeless bridal elegance with pure BIS Hallmarked gold and certified diamonds. Celebrate your special moments with heritage craftsmanship.
            </p>
          </div> */}
        {/* <div className="hidden md:flex flex-col leading-tight ">
        <div className="uppercase font-bold tracking-wider text-sm tracking-wide leading-none mb-4">
          <span className="uppercase font-bold tracking-wider text-sm text-[#d4af37] mb-4">GEETHA JEWELLS</span>
          <div className="h-[1px] bg-[#801818] my-1 w-full"></div>
        <p className="text-[8px] sm:text-[9px] font-semibold tracking-wider uppercase pt-2">
          Jewels & Gems Estimators • Gold 916, Silver, Diamonds
        </p>
        </div>
      
      </div> */}
           

          {/* Column 2: Quick Links */}
          <div>
            <h6 className="uppercase font-bold tracking-wider text-sm text-[#d4af37] mb-4">
              Quick Links
            </h6>
            <ul className="space-y-2.5 text-sm text-stone-300">
           
              <li><Link to="/about-us" className="hover:text-[#d4af37] transition" title='About Us'>About Us</Link></li>
              <li><Link to="/store-locator" className="hover:text-[#d4af37] transition" title='Store Locator'>Store Locator</Link></li>
              <li><Link to="/contact-us" className="hover:text-[#d4af37] transition" title='Contact Us'>Contact Us</Link></li>
            </ul>
          </div>

          {/* Column: Customer Policies */}
<div>
  <h6 className="uppercase font-bold tracking-wider text-sm text-[#d4af37] mb-4">
    Policies
  </h6>
  <ul className="space-y-2.5 text-sm text-stone-300">
    <li>
      <Link to="/terms-and-conditions" className="hover:text-[#d4af37] transition" title=' Terms and Conditions'>
        Terms and Conditions
      </Link>
    </li>
    <li>
      <Link to="/shipping-policy" className="hover:text-[#d4af37] transition" title=' Shipping Policy'>
        Shipping Policy
      </Link>
    </li>
    <li>
      <Link to="/cancellation-and-refund" className="hover:text-[#d4af37] transition" title=' Cancellation and Refund'>
        Cancellation and Refund
      </Link>
    </li>
    <li>
      <Link to="/installment-plan-terms" className="hover:text-[#d4af37] transition" title=' Installment Plan Terms and Conditions'>
        Installment Plan Terms and Conditions
      </Link>
    </li>
  </ul>
</div>


          {/* Column 3: Collections */}
          <div>
            <h6 className="uppercase font-bold tracking-wider text-sm text-[#d4af37] mb-4">
              Collections
            </h6>
            <ul className="space-y-2.5 text-sm text-stone-300">
              <li><Link to="/gold" className="hover:text-[#d4af37] transition" title='Gold'>Gold</Link></li>
              <li><Link to="/silver" className="hover:text-[#d4af37] transition" title='Sliver'>Sliver</Link></li>
              <li><Link to="/diamonds" className="hover:text-[#d4af37] transition" title='Diamonds'>Diamonds </Link></li>
              <li><Link to="/platinum" className="hover:text-[#d4af37] transition" title='Platinum'>Platinum</Link></li>
            </ul>
          </div>

          {/* Column 4: Store Info */}
          <div>
            <h6 className="uppercase font-bold tracking-wider text-sm text-[#d4af37] mb-4">
              Visit Our Showroom
            </h6>
<ul className="space-y-3 text-xs sm:text-sm text-stone-300">
  <li className="flex items-start gap-2.5">
    <MapPin size={16} className="text-[#d4af37] shrink-0 mt-0.5" />
    {/* <span>No. 114, 11th Main Road, 4th Block, Jayanagar, Bengaluru, Karnataka – 560011</span> */}
    <span>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</span>
  </li>
  <li className="flex items-center gap-2.5">
    <Phone size={16} className="text-[#d4af37] shrink-0" />
    <a href="tel:+918041238916" className="hover:text-[#d4af37] transition">
      +91 80 1234 5678 / +91 98765 43210
    </a>
  </li>
  <li className="flex items-center gap-2.5">
    <Mail size={16} className="text-[#d4af37] shrink-0" />
    <a href="mailto:concierge@geethajewells.com" className="hover:text-[#d4af37] transition">
      care@gayatrijewellery.com
    </a>
  </li>
  <li className="flex items-center gap-2.5">
    <Clock size={16} className="text-[#d4af37] shrink-0" />
    <span>Mon – Sun: 10:30 AM – 8:30 PM</span>
  </li>
</ul>
            <Link 
              to="/store-locator" 
              className="inline-block mt-4 px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-[#d4af37] text-[#d4af37] rounded hover:bg-[#d4af37] hover:text-[#1a0f0d] transition"
            >
              Find Nearest Store →
            </Link>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-stone-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-stone-400 gap-3">
          <p>© {new Date().getFullYear()} Gayatri Jewellery Bridal. All Rights Reserved.</p>
          <div className="flex gap-6">
            <span>100% BIS Hallmarked</span>
            <span>Certified Diamonds</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
