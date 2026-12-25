import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../products';
import PageBanner from '../components/PageBanner';
export default function ProductDetailPage({ onAddToCart }) {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  return (
    <>
    <PageBanner/> 
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/collections" className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-[#801818] mb-6">
        <ArrowLeft size={14} /> Back to Collections
      </Link>

      <div className="bg-white rounded-2xl border border-[#EFECE6] p-6 sm:p-10 grid md:grid-cols-2 gap-10 items-center shadow-sm">
        <div className="rounded-xl overflow-hidden bg-[#FAF7F2]">
          <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
        </div>

        <div className="space-y-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#801818]">
            {product.category}
          </span>
          <h1 className="font-serif text-3xl font-semibold text-[#1A1A1A]">{product.name}</h1>
          <p className="text-2xl font-semibold text-[#801818]">₹{product.price.toLocaleString('en-IN')}</p>
          <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>

          <div className="bg-[#FAF7F2] rounded-xl p-4 border border-[#EFECE6] space-y-2 text-xs">
            <p className="font-semibold text-[#1A1A1A] uppercase tracking-wider mb-1">Transparent Price Breakup</p>
            <div className="flex justify-between text-gray-600">
              <span>Net Weight & Purity ({product.weight} • {product.purity})</span>
              <span>₹{product.goldValue.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Making / Stone Charges</span>
              <span>₹{product.makingCharges.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>GST (3%)</span>
              <span>₹{product.gst.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between font-bold text-sm text-[#1A1A1A] pt-2 border-t border-[#E5DFD5]">
              <span>Grand Total</span>
              <span>₹{product.price.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="w-full bg-[#801818] text-white py-3.5 rounded-full font-medium text-sm hover:bg-[#641212] transition flex items-center justify-center gap-2"
          >
            <ShoppingBag size={18} /> Add to Shopping Bag
          </button>

          <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
            <ShieldCheck size={15} className="text-[#801818]" /> BIS 916 HUID Hallmarked & Certified
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
