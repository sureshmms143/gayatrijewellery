import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Sparkles, Crown, Gem, Award, Layers } from 'lucide-react';
import { PRODUCTS } from '../products';
import PageBanner from '../components/PageBanner';
import EmptyState from '../components/EmptyState';

const SUB_TABS_BY_CATEGORY = {
  all: [
    { label: 'All Jewellery', value: 'all', icon: Layers },
    { label: 'Gold 916', value: 'gold', icon: Crown },
    { label: 'Silver', value: 'silver', icon: Sparkles },
    { label: 'Diamonds', value: 'diamonds', icon: Gem },
    { label: 'Platinum', value: 'platinum', icon: Award },
  ],
};

export default function CollectionsPage({
  searchQuery = '',
  wishlist = [],
  onToggleWishlist = () => {},
  onAddToCart = () => {},
}) {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get('type');

  const currentCatKey = (category || 'all').toLowerCase();
  const activeTabs = SUB_TABS_BY_CATEGORY[currentCatKey] || SUB_TABS_BY_CATEGORY.all;

  const [selectedSubTab, setSelectedSubTab] = useState('all');

  useEffect(() => {
    if (typeParam) {
      setSelectedSubTab(typeParam.toLowerCase());
    } else {
      setSelectedSubTab('all');
    }
  }, [currentCatKey, typeParam]);

  const categoryProducts = PRODUCTS.filter((item) => {
    if (currentCatKey === 'all') return true;
    const itemCat = (item.category || '').toLowerCase();
    const itemName = (item.name || '').toLowerCase();
    return itemCat.includes(currentCatKey) || itemName.includes(currentCatKey);
  });

  const filteredProducts = categoryProducts.filter((item) => {
    const itemName = (item.name || '').toLowerCase();
    const itemType = (item.type || item.subCategory || '').toLowerCase();

    let matchesSubTab = true;
    if (selectedSubTab !== 'all') {
      if (currentCatKey === 'all') {
        matchesSubTab =
          (item.category || '').toLowerCase().includes(selectedSubTab) ||
          itemName.includes(selectedSubTab);
      } else {
        const keywords = selectedSubTab
          .replace(/&/g, '')
          .split('-')
          .filter((w) => w.length > 2 && w !== 'all' && w !== 'sets' && w !== 'collection');

        matchesSubTab = keywords.some(
          (kw) =>
            itemName.includes(kw.replace(/s$/, '')) ||
            itemType.includes(kw.replace(/s$/, ''))
        );
      }
    }

    const matchesSearch =
      !searchQuery ||
      itemName.includes(searchQuery.toLowerCase()) ||
      (item.category || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.purity || '').toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSubTab && matchesSearch;
  });

  return (
    <>
      <PageBanner />
      <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Category-Specific Sub-Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-white/85 backdrop-blur-md p-1.5 rounded-2xl border border-[#d4af37]/40 shadow-sm">
              {activeTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = selectedSubTab === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setSelectedSubTab(tab.value)}
                    className={`py-2.5 px-4 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#801818] text-[#F6E299] border border-[#d4af37]/50 shadow-md'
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
              key={selectedSubTab}
              onReset={() => setSelectedSubTab('all')}
              categoryName="Jewellery"
            />
          ) : (
            <div
              key={`${currentCatKey}-${selectedSubTab}`}
              className="animate-tab grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredProducts.map((item) => (
                <div
                  key={item.id}
                  className="group bg-white/85 backdrop-blur-md rounded-xl border border-[#EADBC2]/80 hover:border-[#801818]/40 overflow-hidden hover:shadow-lg transition flex flex-col"
                >
                  {/* Product Image */}
                  <div className="relative aspect-square bg-[#FAF5EB] overflow-hidden">
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                      />
                    </Link>
                    <button
                      onClick={() => onToggleWishlist(item.id)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm"
                      title="Add to Wishlist"
                    >
                      <Heart
                        size={15}
                        className={
                          wishlist.includes(item.id)
                            ? 'text-[#801818] fill-[#801818]'
                            : 'text-gray-600'
                        }
                      />
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] text-gray-500">
                        {item.purity} • {item.weight}
                      </p>
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-serif font-semibold text-base mt-1 text-[#1A1A1A] group-hover:text-[#801818] transition">
                          {item.name}
                        </h3>
                      </Link>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F4EFE6] flex items-center justify-between gap-2">
                      <span className="font-bold text-base text-[#1A1A1A]">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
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
