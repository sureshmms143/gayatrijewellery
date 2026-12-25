import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Award, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../products';
import PageBanner from '../components/PageBanner';
import EmptyState from '../components/EmptyState';

const PLATINUM_TABS = [
  { label: 'All Platinum', value: 'all', icon: Award },
  { label: 'Platinum Love Bands', value: 'platinum-love-bands', icon: Sparkles },
  { label: "Men's Chains & Bracelets", value: "men's-chains-bracelets", icon: Sparkles },
  { label: 'Platinum Rings', value: 'platinum-rings', icon: Sparkles },
  { label: 'Couples Collection', value: 'couples-collection', icon: Sparkles },
];

export default function PlatinumPage({
  searchQuery = '',
  wishlist = [],
  onToggleWishlist = () => {},
  onAddToCart = () => {},
}) {
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type');
  const [selectedTab, setSelectedTab] = useState('all');

  useEffect(() => {
    setSelectedTab(typeParam ? typeParam.toLowerCase() : 'all');
  }, [typeParam]);

  const platinumProducts = PRODUCTS.filter(
    (item) =>
      (item.category || '').toLowerCase().includes('platinum') ||
      (item.name || '').toLowerCase().includes('platinum')
  );

  const filteredProducts = platinumProducts.filter((item) => {
    const name = (item.name || '').toLowerCase();
    const type = (item.type || item.subCategory || '').toLowerCase();

    let matchesTab = true;
    if (selectedTab !== 'all') {
      const keywords = selectedTab
        .replace(/&/g, '')
        .split('-')
        .filter((w) => w.length > 2 && w !== 'platinum' && w !== 'collection');
      matchesTab = keywords.some(
        (kw) => name.includes(kw.replace(/s$/, '')) || type.includes(kw.replace(/s$/, ''))
      );
    }

    const matchesSearch =
      !searchQuery ||
      name.includes(searchQuery.toLowerCase()) ||
      (item.purity || '').toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  return (
    <>
      <PageBanner
        breadcrumb="Platinum"
        title="Rare 950 Platinum"
        subtitle="Timeless 950 pure platinum love bands, men's chains, and contemporary bridal designs."
      />

      <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Platinum Sub-Category Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-white/85 backdrop-blur-md p-1.5 rounded-2xl border border-[#d4af37]/40 shadow-sm">
              {PLATINUM_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = selectedTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setSelectedTab(tab.value)}
                    className={`py-2.5 px-4 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#801818] text-[#F6E299] border border-[#d4af37]/50 shadow-md scale-[1.02]'
                        : 'text-[#111111] hover:bg-[#FAF5EB] hover:text-[#801818]'
                    }`}
                  >
                    <Icon size={13} className="shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <EmptyState
              key={selectedTab}
              onReset={() => setSelectedTab('all')}
              categoryName="Platinum"
            />
          ) : (
            <div key={selectedTab} className="animate-tab grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white/85 backdrop-blur-md rounded-xl border border-[#EADBC2]/80 hover:border-[#801818]/40 overflow-hidden hover:shadow-lg transition flex flex-col"
                >
                  <div className="relative aspect-square bg-[#FAF5EB] overflow-hidden">
                    <Link to={`/product/${item.id}`}>
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                    </Link>
                    <button
                      onClick={() => onToggleWishlist(item.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm"
                    >
                      <Heart size={15} className={wishlist.includes(item.id) ? 'text-[#801818] fill-[#801818]' : 'text-gray-600'} />
                    </button>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] text-gray-500">{item.purity} • {item.weight}</p>
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-serif font-semibold text-base mt-1 text-[#1A1A1A] group-hover:text-[#801818] transition">{item.name}</h3>
                      </Link>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#F4EFE6] flex items-center justify-between gap-2">
                      <span className="font-bold text-base text-[#1A1A1A]">₹{item.price.toLocaleString('en-IN')}</span>
                      <button
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-[#801818] hover:bg-[#5e1111] px-4 py-2 rounded-full transition whitespace-nowrap shrink-0"
                      >
                        <ShoppingBag size={13} className="shrink-0" />
                        <span>Add to Bag</span>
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
