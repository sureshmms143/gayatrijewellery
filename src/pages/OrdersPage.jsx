import React from 'react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
export default function OrdersPage({ orders = [] }) {
  return (
<>
<PageBanner/> 
    <div className="bg-[#FDFBF7] min-h-[75vh] py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-3xl font-bold text-[#111111] mb-6">My Orders</h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#EADBC2] p-10 text-center">
            <p className="text-gray-500 text-sm mb-4">You haven't placed any jewellery orders yet.</p>
            <Link
              to="/collections"
              className="inline-block bg-[#801818] text-white px-6 py-2.5 rounded text-xs font-bold uppercase tracking-wider"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, idx) => (
              <div key={order.id || idx} className="bg-white rounded-xl border border-[#EADBC2] p-5 flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <span className="text-[11px] font-bold uppercase text-[#801818]">Order #{order.id || `GJ100${idx + 1}`}</span>
                  <h3 className="font-serif font-bold text-lg text-[#111111] mt-1">{order.name || 'Bridal Jewellery Order'}</h3>
                  <p className="text-xs text-gray-500 mt-1">Status: <strong className="text-emerald-700">{order.status || 'Confirmed'}</strong></p>
                </div>
                <div className="sm:text-right flex flex-col justify-center">
                  <span className="font-bold text-lg text-[#111111]">₹{(order.total || order.price || 0).toLocaleString('en-IN')}</span>
                  <span className="text-[11px] text-gray-400">{order.date || 'Recent Order'}</span>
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
