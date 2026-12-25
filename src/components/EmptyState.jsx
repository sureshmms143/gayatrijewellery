import React from 'react';
import { Gem, ArrowRight } from 'lucide-react';

export default function EmptyState({ onReset, categoryName = 'Designs' }) {
  return (
    <div className="animate-tab bg-white/90 backdrop-blur-md rounded-2xl border border-[#d4af37]/40 p-10 sm:p-14 text-center max-w-lg mx-auto shadow-sm my-6">
      {/* Royal Maroon & Gold Icon Badge */}
      <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#FAF5EB] to-[#F3E5C8] border border-[#d4af37]/60 flex items-center justify-center shadow-inner">
        <Gem size={28} className="text-[#801818]" strokeWidth={1.75} />
      </div>

      {/* Heading */}
      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] mb-2">
        Curating New Bridal {categoryName}
      </h3>

      {/* Subtitle */}
      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-6">
        We are currently crafting exclusive pieces for this sub-category. Meanwhile, explore our complete handcrafted collection!
      </p>

      {/* Action Button */}
      <button
        type="button"
        onClick={onReset}
        className="inline-flex items-center justify-center gap-2 bg-[#801818] hover:bg-[#5e1111] text-[#F6E299] border border-[#d4af37]/50 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-md transition-all duration-300"
      >
        <span>View All {categoryName}</span>
        <ArrowRight size={14} />
      </button>
    </div>
  );
}
