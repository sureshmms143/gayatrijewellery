import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function PageBanner({ title, subtitle, breadcrumb }) {
  const { pathname } = useLocation();

  // Automatic fallback titles based on current URL
  const routeDetails = {
    '/about-us': {
      title: 'Our Heritage & Story',
      subtitle: 'Celebrating timeless bridal artistry and pure craftsmanship for generations.',
      breadcrumb: 'About Us',
    },
    '/collections': {
      title: 'All Bridal Collections',
      subtitle: 'Explore 100% BIS Hallmarked 916 Gold, Certified Diamonds & Heritage Silver.',
      breadcrumb: 'Collections',
    },
    '/collections/gold': {
      title: '22K Bridal Gold',
      subtitle: 'Exquisite antique temple harams, bridal chokers, and handcrafted bangles.',
      breadcrumb: 'Gold',
    },
    '/collections/silver': {
      title: 'Pure Sterling Silver',
      subtitle: 'Traditional pooja articles, anklets, and heirloom silver gifts.',
      breadcrumb: 'Silver',
    },
    '/collections/diamonds': {
      title: 'Certified Diamonds',
      subtitle: 'IGI & GIA certified natural diamond necklaces, solitaires, and studs.',
      breadcrumb: 'Diamonds',
    },
    '/collections/platinum': {
      title: 'Rare Platinum',
      subtitle: 'Timeless platinum love bands and contemporary bridal designs.',
      breadcrumb: 'Platinum',
    },
    '/store-locator': {
      title: 'Visit Our Showrooms',
      subtitle: 'Experience royal hospitality and private bridal consultations at our stores.',
      breadcrumb: 'Store Locator',
    },
    '/contact-us': {
      title: 'Contact Us',
      subtitle: 'Book a private bridal consultation or reach out with your queries.',
      breadcrumb: 'Contact Us',
    },
    '/profile': {
      title: 'My Bridal Profile',
      subtitle: 'Manage your personal details and saved delivery addresses.',
      breadcrumb: 'Profile',
    },
    '/orders': {
      title: 'My Orders',
      subtitle: 'Track your heirloom jewellery orders and purchase history.',
      breadcrumb: 'Orders',
    },
    '/wishlist': {
      title: 'My Wishlist',
      subtitle: 'Your saved bridal favourites ready to be added to your bag.',
      breadcrumb: 'Wishlist',
    },
    '/estimator': {
  title: 'Jewels & Gems Estimator',
  subtitle: 'Book a non-destructive Karatmeter gold test and certified market valuation.',
  breadcrumb: 'Estimator',
},
  };

  const current = routeDetails[pathname] || {};
  const finalTitle = title || current.title || 'Gayatri JewelleryBridal';
  const finalSubtitle = subtitle || current.subtitle;
  const finalBreadcrumb = breadcrumb || current.breadcrumb;

  return (
    <section
      className="relative w-full py-7 sm:py-9 px-4 sm:px-6 lg:px-8 bg-[#1a0f0d] bg-cover bg-center border-b border-[#d4af37]/30 overflow-hidden inner-bg"
      
    >
      {/* 55% Black Opacity Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Breadcrumb */}
        {finalBreadcrumb && (
          <div className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F6E299]/90 mb-2.5">
            <Link to="/" className="hover:text-white transition">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#d4af37]">{finalBreadcrumb}</span>
          </div>
        )}

        {/* Golden Serif Heading */}
        <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-[#d4af37] tracking-wide">
          {finalTitle}
        </h1>

        {/* Subtitle */}
        {finalSubtitle && (
          <p className="text-xs sm:text-sm md:text-base text-stone-200 mt-3 max-w-2xl mx-auto leading-relaxed">
            {finalSubtitle}
          </p>
        )}

        {/* Gold Diamond Divider */}
        <div className="flex items-center justify-center gap-2 mt-2.5">
          <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#d4af37]" />
          <span className="w-2 h-2 rotate-45 border border-[#d4af37] bg-[#801818]" />
          <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#d4af37]" />
        </div>
      </div>
    </section>
  );
}
