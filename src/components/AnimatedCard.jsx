import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Eye, ShoppingBag, Gem } from 'lucide-react';

export default function AnimatedCard({
  product,
  index,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group bg-white border border-gray-200 hover:border-[#C59B27] rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all flex flex-col"
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-[#2B0707] via-[#4D0E0E] to-[#111111] overflow-hidden flex items-center justify-center">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="text-center p-6 text-[#F5D061]">
            <Gem size={48} className="mx-auto mb-2 opacity-80" />
            <p className="font-serif text-sm font-bold tracking-wide">{product.category}</p>
            <p className="text-[10px] text-white/70 uppercase mt-1">Gayatri Jewellery Certified</p>
          </div>
        )}

        {/* Category Tag */}
        <span className="absolute top-3 left-3 bg-[#111111]/90 text-[#F5D061] border border-[#C59B27]/40 text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
          {product.category}
        </span>

        {/* Wishlist Heart */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => onToggleWishlist(product.id)}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-md"
        >
          <Heart
            size={16}
            className={isWishlisted ? 'text-[#801818] fill-[#801818]' : 'text-[#111111]'}
          />
        </motion.button>

        {/* Quick View Button */}
        <button
          onClick={() => onQuickView(product)}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/95 text-[#111111] text-xs font-bold px-4 py-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1.5 hover:bg-[#801818] hover:text-white"
        >
          <Eye size={14} /> Quick View
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium">
            {product.purity} • {product.weight}
          </p>
          <h3 className="font-serif font-bold text-base text-[#111111] mt-1 group-hover:text-[#801818] transition">
            {product.name}
          </h3>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase text-gray-400 block">Price</span>
            <span className="font-bold text-lg text-[#801818]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
          </div>

          <motion.button
            whileTap={{ scale: 0.94 }}
            onClick={() => onAddToCart(product)}
            className="bg-[#111111] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-[#801818] transition flex items-center gap-1.5 shadow"
          >
            <ShoppingBag size={14} /> Add
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
