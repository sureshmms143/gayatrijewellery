import React from 'react';

export default function Logo({ lightMode = false }) {
  return (
    <div className="flex items-center gap-1 select-none">
      {/* Maroon & Black GJ Monogram */}
      <img
        src="/logo.png"
        alt="Gayatri JewelleryBridal"
        className="h-11 sm:h-16 md:h-20 w-auto object-contain shrink-0"
      />

      {/* Brand Name & Tagline (Hidden on Mobile, Visible on Tablet/Desktop) */}
      <div className="hidden md:flex flex-col leading-tight">
        <div className="font-serif text-lg sm:text-xl font-bold tracking-wide leading-none">
          <span className="text-[#801818]">GAYATRI</span>{' '}
          <span className={lightMode ? 'text-white' : 'text-[#111111]'}>JEWELLERY</span>
        </div>
        <div className="h-[1.5px] bg-[#801818] my-1 w-full"></div>
        <p className={`text-[8px] sm:text-[9px] font-semibold tracking-wider uppercase ${lightMode ? 'text-gray-300' : 'text-[#111111]'}`}>
          Jewellery & Gems Estimators • Gold 916, Silver, Diamonds
        </p>
      </div>
    </div>
  );
}
