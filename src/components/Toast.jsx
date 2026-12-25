import React from 'react';
import { CheckCircle2, Heart, ShoppingBag, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const icons = {
    wishlist: <Heart size={18} className="text-[#F6E299]" fill="#F6E299" />,
    cart: <ShoppingBag size={18} className="text-[#F6E299]" />,
    success: <CheckCircle2 size={18} className="text-[#F6E299]" />,
    info: <Info size={18} className="text-[#F6E299]" />,
  };

  return (
    <div className="fixed center right-6 z-50 animate-tab">
      <div className="flex items-center gap-3 bg-gradient-to-r from-[#1a0f0d] to-[#5e1111] text-white px-5 py-3.5 rounded-xl border border-[#d4af37]/60 shadow-2xl min-w-[260px] max-w-sm">
         <div className="shrink-0">{icons[toast.type] || icons.success}</div>
        <p className="text-xs sm:text-sm font-medium text-[#FDFBF7] flex-1">
          {toast.message}
        </p>
        <button
          onClick={onClose}
          className="text-stone-300 hover:text-white transition"
          aria-label="Close notification"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
