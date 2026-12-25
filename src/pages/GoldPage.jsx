import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Sparkles, Crown } from 'lucide-react';
import { PRODUCTS } from '../products';
import PageBanner from '../components/PageBanner';
import EmptyState from '../components/EmptyState';

const GOLD_TABS = [
  { label: 'All Gold', value: 'all', icon: Crown },
  { label: 'Necklaces & Harams', value: 'necklaces-harams', icon: Sparkles },
  { label: 'Bangles & Kadas', value: 'bangles-kadas', icon: Sparkles },
  { label: 'Bridal Sets', value: 'bridal-sets', icon: Sparkles },
  { label: 'Earrings & Jhumkas', value: 'earrings-jhumkas', icon: Sparkles },
  { label: 'Rings', value: 'rings', icon: Sparkles },
];

export default function GoldPage({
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

  const goldProducts = PRODUCTS.filter(
    (item) =>
      (item.category || '').toLowerCase().includes('gold') ||
      (item.name || '').toLowerCase().includes('gold')
  );

  const filteredProducts = goldProducts.filter((item) => {
    const name = (item.name || '').toLowerCase();
    const type = (item.type || item.subCategory || '').toLowerCase();

    let matchesTab = true;
    if (selectedTab !== 'all') {
      const keywords = selectedTab
        .replace(/&/g, '')
        .split('-')
        .filter((w) => w.length > 2 && w !== 'sets');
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
        breadcrumb="Gold"
        title="22K Bridal Gold"
        subtitle="Exquisite antique temple harams, bridal chokers, and handcrafted 916 BIS Hallmarked bangles."
      />

      <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Gold Sub-Category Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-white/85 backdrop-blur-md p-1.5 rounded-2xl border border-[#d4af37]/40 shadow-sm">
              {GOLD_TABS.map((tab) => {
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
              categoryName="Gold"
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
