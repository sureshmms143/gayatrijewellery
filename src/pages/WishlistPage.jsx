import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
import { ShoppingBag, Trash2 } from 'lucide-react';
export default function WishlistPage({ products = [], wishlist = [], onToggleWishlist, onAddToCart }) {
  const wishlistedItems = products.filter((item) => wishlist.includes(item.id));

  return (
    <>
    <PageBanner/> 
    <div className="bg-[#FDFBF7] min-h-[75vh] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-serif text-3xl font-bold text-[#111111] mb-6">
          My Wishlist ({wishlistedItems.length})
        </h1>

        {wishlistedItems.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#EADBC2] p-10 text-center">
            <p className="text-gray-500 text-sm mb-4">Your bridal wishlist is currently empty.</p>
            <Link
              to="/collections"
              className="inline-block bg-[#801818] text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider"
            >
              Browse Jewellery
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistedItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-[#EADBC2] overflow-hidden flex flex-col justify-between">
                <img src={item.image} alt={item.name} className="w-full aspect-square object-cover" />
                <div className="p-4">
                  <p className="text-[11px] text-gray-500">{item.purity} • {item.weight}</p>
                  <h3 className="font-serif font-semibold text-base text-[#111111] mt-1">{item.name}</h3>
                  <p className="font-bold text-base text-[#801818] mt-2">₹{item.price.toLocaleString('en-IN')}</p>
       {/* Equal Size Buttons with Icons: Move to Bag + Remove */}
<div className="grid grid-cols-2 gap-2 mt-4">
  <button
    onClick={() => onAddToCart(item)}
    className="w-full py-2 px-2 bg-[#801818] hover:bg-[#5e1111] text-white text-[10px] font-bold uppercase tracking-wide rounded-lg transition flex items-center justify-center gap-1.5 whitespace-nowrap"
  >
    <ShoppingBag size={13} className="shrink-0" />
    <span>Move to Bag</span>
  </button>

  <button
    onClick={() => onToggleWishlist(item.id)}
    className="w-full py-2 px-2 bg-white hover:bg-red-50 text-[#801818] border border-[#801818]/40 hover:border-[#801818] text-[10px] font-bold uppercase tracking-wide rounded-lg transition flex items-center justify-center gap-1.5 whitespace-nowrap"
  >
    <Trash2 size={13} className="shrink-0" />
    <span>Remove</span>
  </button>
</div>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </>
  );
}
