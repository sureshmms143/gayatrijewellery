import React, { useState } from 'react';
import PageBanner from '../components/PageBanner';
const storesData = [
  {
    id: 1,
    city: 'Hyderabad',
    name: 'Gayatri JewelleryBridal - Jubilee Hills',
    address: 'Plot 42, Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033',
    phone: '+91 98765 43210',
    hours: '10:30 AM – 8:30 PM (Open All Days)',
    mapLink: 'https://google.com'
  },
  {
    id: 2,
    city: 'Hyderabad',
    name: 'Gayatri Jewellery- Somajiguda Flagship',
    address: 'Raj Bhavan Road, Somajiguda, Hyderabad, Telangana 500082',
    phone: '+91 98765 43211',
    hours: '10:30 AM – 8:30 PM (Open All Days)',
    mapLink: 'https://google.com'
  },
  {
    id: 3,
    city: 'Vijayawada',
    name: 'Gayatri JewelleryBridal - MG Road',
    address: 'Opposite PVP Square, MG Road, Vijayawada, Andhra Pradesh 520010',
    phone: '+91 98765 43212',
    hours: '10:00 AM – 8:30 PM (Open All Days)',
    mapLink: 'https://google.com'
  }
];

const StoreLocator = () => {
  const [selectedCity, setSelectedCity] = useState('All');

  const cities = ['All', 'Hyderabad', 'Vijayawada'];
  const filteredStores = selectedCity === 'All' 
    ? storesData 
    : storesData.filter(store => store.city === selectedCity);

  return (
    <>
    
<PageBanner/> 
    <div className="bg-[#fdfbf7] min-h-[80vh]">
      {/* Header */}
      <div className="bg-[#1a0f0d] text-white py-16 px-4 text-center hidden">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-[#d4af37] mb-3">Store Locator</h1>
          <p className="text-stone-300 text-base md:text-lg">
            Experience our bridal collections in person at a showroom near you.
          </p>
        </div>
      </div>

      {/* City Filter Buttons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {cities.map(city => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition ${
                selectedCity === city 
                  ? 'bg-[#d4af37] text-[#1a0f0d] shadow-md' 
                  : 'bg-white text-stone-700 border border-stone-300 hover:border-[#1a0f0d]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Store Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStores.map(store => (
            <div key={store.id} className="bg-white rounded-lg shadow-sm border border-stone-100 p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  {store.city}
                </span>
                <h3 className="text-lg font-bold text-[#1a0f0d] mb-3">{store.name}</h3>
                <div className="space-y-2 text-sm text-stone-600 mb-6">
                  <p>📍 {store.address}</p>
                  <p>📞 {store.phone}</p>
                  <p>🕒 {store.hours}</p>
                </div>
              </div>
              
              <div className="flex gap-3 pt-4 border-t border-stone-100">
                <a 
                  href={store.mapLink} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex-1 text-center bg-[#1a0f0d] text-white text-sm py-2.5 rounded font-medium hover:bg-stone-800 transition"
                >
                  Get Directions
                </a>
                <a 
                  href={`tel:${store.phone}`} 
                  className="flex-1 text-center border border-[#1a0f0d] text-[#1a0f0d] text-sm py-2.5 rounded font-medium hover:bg-stone-100 transition"
                >
                  Call Store
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
};

export default StoreLocator;
