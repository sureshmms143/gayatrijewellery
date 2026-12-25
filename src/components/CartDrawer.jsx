import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2, Tag } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  user,
  onRequireAuth,
}) {
  const [coupon, setCoupon] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [step, setStep] = useState('cart');
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    street: '',
    city: '',
    pincode: '',
    paymentMethod: 'Pay at Showroom Pickup',
  });

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'GEETHA10') {
      setDiscountApplied(true);
    } else {
      alert('Invalid Coupon! Try GEETHA10 for 10% off.');
    }
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const newOrder = {
      id: 'GJ-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-IN'),
      items: cart,
      total,
      address,
      status: 'Confirmed',
    };
    onPlaceOrder(newOrder);
    setDiscountApplied(false);
    setCoupon('');
    setStep('success');
  };

  const resetAndClose = () => {
    setStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-[#111111] text-white">
          <h2 className="font-serif font-bold text-lg">
            {step === 'cart' && `Shopping Bag (${cart.length})`}
            {step === 'checkout' && 'Delivery & Payment'}
            {step === 'success' && 'Order Confirmed'}
          </h2>
          <button onClick={resetAndClose} className="p-1 hover:text-gray-300">
            <X size={22} />
          </button>
        </div>

        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                  <p className="font-serif text-lg">Your bag is empty</p>
                  <p className="text-xs mt-1">Explore our 916 Gold & Diamond collections.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-3 border-b border-gray-100 pb-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                    <div className="flex-1">
                      <h4 className="font-serif font-bold text-sm">{item.name}</h4>
                      <p className="text-xs text-gray-500">{item.purity} • {item.weight}</p>
                      <p className="font-bold text-sm text-[#801818] mt-1">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-300 rounded">
                          <button onClick={() => onUpdateQty(item.id, item.qty - 1)} className="px-2 py-1">
                            <Minus size={12} />
                          </button>
                          <span className="px-2.5 text-xs font-bold">{item.qty}</span>
                          <button onClick={() => onUpdateQty(item.id, item.qty + 1)} className="px-2 py-1">
                            <Plus size={12} />
                          </button>
                        </div>
                        <button onClick={() => onRemoveItem(item.id)} className="text-gray-400 hover:text-red-600">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-gray-50 space-y-3">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder="Promo code (GEETHA10)"
                      className="w-full pl-8 pr-2 py-1.5 text-xs border border-gray-300 rounded bg-white"
                    />
                  </div>
                  <button
                    onClick={handleApplyCoupon}
                    className="bg-[#111111] text-white text-xs px-3 py-1.5 rounded font-semibold"
                  >
                    Apply
                  </button>
                </div>

                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-green-700 font-semibold">
                      <span>Coupon Discount (10%)</span>
                      <span>- ₹{discount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold text-[#111111] pt-2 border-t">
                    <span>Total Amount</span>
                    <span className="text-[#801818]">₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={() => (!user ? onRequireAuth() : setStep('checkout'))}
                  className="w-full bg-[#801818] text-white py-3 rounded font-semibold hover:bg-[#601010] transition"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1">Full Name</label>
              <input
                required
                type="text"
                value={address.fullName}
                onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Mobile Number</label>
              <input
                required
                type="tel"
                value={address.phone}
                onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Delivery Address</label>
              <textarea
                required
                rows="2"
                value={address.street}
                onChange={(e) => setAddress({ ...address, street: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">City</label>
                <input
                  required
                  type="text"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Pincode</label>
                <input
                  required
                  type="text"
                  value={address.pincode}
                  onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Payment Mode</label>
              <select
                value={address.paymentMethod}
                onChange={(e) => setAddress({ ...address, paymentMethod: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              >
                <option>Pay at Showroom Pickup</option>
                <option>UPI / Bank Transfer on Delivery</option>
                <option>Cash on Delivery (Insured)</option>
              </select>
            </div>
            <div className="pt-4 border-t flex gap-2">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="w-1/3 border border-gray-300 py-2.5 rounded text-sm font-semibold"
              >
                Back
              </button>
              <button
                type="submit"
                className="w-2/3 bg-[#801818] text-white py-2.5 rounded text-sm font-semibold hover:bg-[#601010]"
              >
                Place Order (₹{total.toLocaleString('en-IN')})
              </button>
            </div>
          </form>
        )}

        {step === 'success' && (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <CheckCircle2 size={56} className="text-green-600 mb-3" />
            <h3 className="font-serif text-2xl font-bold">Thank You!</h3>
            <p className="text-sm text-gray-600 mt-2">
              Your order with <strong>Geetha Jewells</strong> has been placed. Check <strong>My Orders</strong> icon on top to view details.
            </p>
            <button
              onClick={resetAndClose}
              className="mt-6 bg-[#111111] text-white px-6 py-2.5 rounded text-sm font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
