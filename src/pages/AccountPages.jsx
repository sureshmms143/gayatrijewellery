import React, { useState } from 'react';
import { Scale, CheckCircle2, Package, Sparkles, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageBanner from '../components/PageBanner';
export function EstimatorPage() {
  const [purity, setPurity] = useState('22K');
  const [weight, setWeight] = useState(10);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
  });

  const rates = {
    '24K': 12611,
    '22K': 11560,
    '18K': 9458,
  };

  const estimatedValue = Math.round((Number(weight) || 0) * rates[purity]);

  const handleBook = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
    <PageBanner
        breadcrumb="Gold Estimator"
        title="Old Gold Value Estimator"
        subtitle="Calculate instant exchange value at today's market rate with 0% deduction."
      />
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Interactive Live Old Gold Value Calculator */}
        <div className="lg:col-span-7 bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#d4af37]/40 shadow-sm space-y-6">
          <div className="flex items-center gap-2.5 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-full bg-[#801818] text-[#F6E299] flex items-center justify-center shrink-0">
              <Calculator size={20} />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#801818]">
                Instant Exchange Desk
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                Old Gold Value Calculator
              </h2>
            </div>
          </div>

          {/* 1. Select Gold Purity */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-2.5">
              1. Select Gold Purity
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: '22K (916)', value: '22K', rate: rates['22K'] },
                { label: '18K (750)', value: '18K', rate: rates['18K'] },
                { label: '24K (999)', value: '24K', rate: rates['24K'] },
              ].map((item) => {
                const active = purity === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setPurity(item.value)}
                    className={`p-3 rounded-xl border text-center transition ${
                      active
                        ? 'bg-[#801818] text-white border-[#801818] shadow-md'
                        : 'bg-[#FDFBF7] text-[#111111] border-[#EADBC2] hover:border-[#801818]'
                    }`}
                  >
                    <p className="font-bold text-sm">{item.label}</p>
                    <p className={`text-[11px] mt-0.5 ${active ? 'text-[#F6E299]' : 'text-gray-500'}`}>
                      ₹{item.rate.toLocaleString('en-IN')}/gm
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Enter Gold Weight */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-gray-600">
                2. Enter Approx. Gold Weight (Grams)
              </label>
              <div className="flex items-center border border-[#d4af37] rounded-lg bg-white px-3 py-1">
                <input
                  type="number"
                  min="0.5"
                  max="500"
                  step="0.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-16 text-right font-bold text-sm text-[#801818] focus:outline-none"
                />
                <span className="text-xs font-semibold text-gray-500 ml-1">gms</span>
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="200"
              value={Math.min(weight || 1, 200)}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full accent-[#801818] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1">
              <span>1 gm</span>
              <span>50 gms</span>
              <span>100 gms</span>
              <span>200 gms</span>
            </div>
          </div>

          {/* 3. Live Estimated Value Box */}
          <div className="bg-gradient-to-r from-[#1a0f0d] to-[#3b0d11] text-white p-6 rounded-xl border border-[#d4af37]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[#F6E299] font-semibold">
                Estimated Exchange Value ({purity})
              </p>
              <p className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
                ₹ {estimatedValue.toLocaleString('en-IN')}
              </p>
              <p className="text-[11px] text-stone-300 mt-1">
                0% Deduction on Old Gold Exchange • Instant Karatmeter Check
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-[#F6E299] bg-white/10 px-3.5 py-2 rounded-full">
              <Sparkles size={14} />
              <span>100% Transparent</span>
            </div>
          </div>
        </div>

        {/* RIGHT: Book Free Showroom Valuation Appointment */}
        <div className="lg:col-span-5 bg-white/85 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-[#d4af37]/40 shadow-sm">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 size={44} className="text-green-600 mx-auto" />
              <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                Valuation Booked!
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Thank you <strong>{formData.name}</strong>. Our senior gemologist will assist you with your{' '}
                <strong>{weight}g ({purity})</strong> valuation (Est. ₹{estimatedValue.toLocaleString('en-IN')}).
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs text-[#801818] font-bold underline mt-2"
              >
                Calculate Another Item
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="space-y-4">
              <div className="flex items-center gap-2 text-[#801818]">
                <Scale size={18} />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Lock Today&apos;s Rate
                </span>
              </div>
              <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">
                Book Free Karatmeter Check
              </h3>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Phone Number</label>
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Preferred Visit Date</label>
                <input
                  required
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3.5 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#801818] hover:bg-[#5e1111] text-white py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition shadow-md"
              >
                Book Valuation (Est. ₹{estimatedValue.toLocaleString('en-IN')})
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
    </>
  );
  
}

export function OrdersPage({ orders = [] }) {
  return (
    <>
       <PageBanner
        breadcrumb="My Orders"
        title="My Bridal Orders"
        subtitle="Track your heirloom jewellery purchases and delivery status."
      />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white/80 backdrop-blur-md rounded-2xl border border-[#EADBC2]">
          <Package size={42} className="text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500 mb-4">You haven&apos;t placed any orders yet.</p>
          <Link
            to="/collections"
            className="inline-block bg-[#801818] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white/85 backdrop-blur-md rounded-xl border border-[#EADBC2] p-5 shadow-sm"
            >
              <div className="flex flex-wrap justify-between items-center gap-2 pb-3 mb-3 border-b border-gray-100 text-xs">
                <div>
                  <span className="text-gray-500">Order ID: </span>
                  <strong className="text-[#111111]">{order.id}</strong>
                  <span className="mx-2 text-gray-300">|</span>
                  <span className="text-gray-500">Date: {order.date}</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 font-bold text-[11px]">
                  {order.status}
                </span>
              </div>

              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-xs">
                    <span className="text-gray-700">
                      {item.name} × <strong>{item.qty}</strong>
                    </span>
                    <span className="font-semibold text-[#111111]">
                      ₹{(item.price * item.qty).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center text-xs">
                <span className="text-gray-500">Payment: {order.paymentMethod}</span>
                <span className="font-bold text-sm text-[#801818]">
                  Total Paid: ₹{order.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </>
  );
}
