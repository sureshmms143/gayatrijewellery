import React from 'react';

export default function SectionHeading({ subtitle, title, lightMode = false }) {
  const lineColor = lightMode ? 'bg-[#d4af37]' : 'bg-[#801818]';
  const primaryStroke = lightMode ? '#F6E299' : '#801818';
  const goldAccent = lightMode ? '#FFFFFF' : '#d4af37';

  return (
    <div className="text-center mb-10">
      {/* Top Small Tagline */}
      {subtitle && (
        <p
          className={`text-[11px] font-bold uppercase tracking-[0.24em] ${
            lightMode ? 'text-[#F6E299]' : 'text-[#801818]'
          }`}
        >
          {subtitle}
        </p>
      )}

      {/* Main Serif Heading */}
      <h2
        className={`font-serif text-2xl sm:text-3xl md:text-4xl font-bold mt-1.5 ${
          lightMode ? 'text-white' : 'text-[#1A1A1A]'
        }`}
      >
        {title}
      </h2>

      {/* Decorative Divider: Line + Solitaire Diamond Jewellery Ornament + Line */}
      <div className="flex items-center justify-center gap-3 mt-3">
        {/* Left Line with Tiny Gold Bead */}
        <div className="flex items-center">
          <span className={`h-[1.5px] w-16 sm:w-24 ${lineColor}`} />
          <span
            className="w-1.5 h-1.5 rounded-full -ml-0.5 "
            style={{ backgroundColor: goldAccent }}
          />
        </div>

        {/* Center Facetted Solitaire Diamond Pendant SVG */}
        <svg
          width="28"
          height="24"
          viewBox="0 0 36 28"
          fill="none"
          xmlns="http://w3.org"
          className="shrink-0"
        >
          {/* Diamond Crown & Pavilion Outline */}
          <path
            d="M11 4H25L31 11L18 25L5 11L11 4Z"
            stroke={primaryStroke}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner Diamond Facet Lines */}
          <path
            d="M5 11H31M11 4L14 11L18 25L22 11L25 4M14 11L18 4L22 11"
            stroke={goldAccent}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Side Tiny Gold/Maroon Drops */}
          <circle cx="2" cy="11" r="1.5" fill={primaryStroke} />
          <circle cx="34" cy="11" r="1.5" fill={primaryStroke} />
        </svg>

        {/* Right Line with Tiny Gold Bead */}
        <div className="flex items-center">
          <span
            className="w-1.5 h-1.5 rounded-full -mr-0.5"
            style={{ backgroundColor: goldAccent }}
          />
          <span className={`h-[1.5px] w-16 sm:w-24 ${lineColor}`} />
        </div>
      </div>
    </div>
  );
}
