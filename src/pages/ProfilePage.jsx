import React, { useState, useRef  } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  MapPin,
  Package,
  Heart,
  ShoppingBag,
  LogOut,
  CheckCircle2,
  Plus,
  Trash2,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';
import { PRODUCTS } from '../products';

export default function ProfilePage({
  user,
  onLogout = () => {},
  orders = [],
  wishlist = [],
  onToggleWishlist = () => {},
  cart = [],
  onAddToCart = () => {},
  onOpenCart = () => {},
}) {
  const [activeTab, setActiveTab] = useState('profile');
  const contentRef = useRef(null);

const handleTabClick = (tabId) => {
  setActiveTab(tabId);
   window.scrollTo({ top: 0, behavior: 'smooth' });
  // Mobile & Tablet screens lo click 
  if (window.innerWidth < 1024 && contentRef.current) {
    setTimeout(() => {
      contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 0);
  }
};
  const [savedMsg, setSavedMsg] = useState(false);

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    name: user?.name || 'sbabu0188',
    phone: user?.phone || '+91 98765 43210',
    email: user?.email || 'sbabu0188@gmail.com',
  });

  // Saved Addresses State
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      label: 'Home',
      text: 'Plot 42, Jubilee Hills, Hyderabad, Telangana - 500033',
    },
  ]);
  const [newAddress, setNewAddress] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.trim()) return;
    setAddresses((prev) => [
      ...prev,
      { id: Date.now(), label: 'Other', text: newAddress.trim() },
    ]);
    setNewAddress('');
  };

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const sidebarItems = [
    { id: 'profile', label: 'Profile Details', icon: User },
    { id: 'addresses', label: 'Saved Addresses', icon: MapPin, count: addresses.length },
    { id: 'orders', label: 'My Orders', icon: Package, count: orders.length },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, count: wishlistProducts.length },
    { id: 'cart', label: 'My Cart', icon: ShoppingBag, count: cart.length },
  ];
  const tabHeadings = {
    profile: {
      breadcrumb: 'Profile Details',
      title: 'Profile Details',
      subtitle: 'Manage your personal information, email, and contact number.',
    },
    addresses: {
      breadcrumb: 'Saved Addresses',
      title: 'Saved Delivery Addresses',
      subtitle: 'Add or manage your doorstep insured delivery addresses.',
    },
    orders: {
      breadcrumb: 'My Orders',
      title: 'My Bridal Orders',
      subtitle: 'Track your heirloom jewellery purchases and order history.',
    },
    wishlist: {
      breadcrumb: 'My Wishlist',
      title: 'My Saved Wishlist',
      subtitle: 'Your favourite bridal designs saved for your special occasion.',
    },
    cart: {
      breadcrumb: 'My Cart',
      title: 'My Shopping Bag',
      subtitle: 'Review your selected jewellery pieces before secure checkout.',
    },
  };
  const currentBanner = tabHeadings[activeTab] || tabHeadings.profile;
  return (
    <>
      {/* <PageBanner
        breadcrumb={currentBanner.breadcrumb}
        title={currentBanner.title}
        subtitle={currentBanner.subtitle}
      /> */}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT SIDEBAR NAVIGATION (4 Columns) */}
          <aside className="lg:col-span-4 bg-white/85 backdrop-blur-md rounded-2xl border border-[#d4af37]/40 shadow-sm overflow-hidden">
            {/* User Header Card */}
            <div className="p-6 bg-gradient-to-r from-[#1a0f0d] to-[#3b0d11] text-white flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#801818] border border-[#d4af37] text-[#F6E299] font-serif font-bold text-xl flex items-center justify-center uppercase shrink-0">
                {profileForm.name.charAt(0)}
              </div>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-[#F6E299]">Welcome Back</p>
                <h2 className="font-serif text-lg font-bold truncate">{profileForm.name}</h2>
                <p className="text-xs text-stone-300 truncate">{profileForm.email}</p>
              </div>
            </div>

            {/* Sidebar Menu Links */}
            <nav className="p-3 space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
              <button
  key={item.id}
  onClick={() => handleTabClick(item.id)}
  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition ${
    isActive
      ? 'bg-[#801818] text-white shadow-sm'
      : 'text-[#111111] hover:bg-[#FAF5EB] hover:text-[#801818]'
  }`}
>
                    <span className="flex items-center gap-3">
                      <Icon size={16} />
                      <span>{item.label}</span>
                    </span>
                    {typeof item.count === 'number' && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] ${
                          isActive ? 'bg-white text-[#801818]' : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Logout Button */}
              <div className="pt-2 mt-2 border-t border-gray-100">
                <button
                  onClick={onLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-red-600 hover:bg-red-50 transition"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </nav>
          </aside>
          {/* RIGHT CONTENT PANEL (8 Columns) */}
          <div  ref={contentRef} key={activeTab} className="animate-tab scroll-mt-24 lg:col-span-8 bg-white/85 backdrop-blur-md rounded-2xl border border-[#d4af37]/40 p-6 sm:p-8 shadow-sm min-h-[420px]">
            {/* TAB 1: PROFILE DETAILS */}
            {activeTab === 'profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">Profile Details</h3>
                  {savedMsg && (
                    <span className="flex items-center gap-1 text-xs font-bold text-green-600">
                      <CheckCircle2 size={15} /> Changes Saved!
                    </span>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#801818] hover:bg-[#5e1111] text-white px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest transition"
                >
                  Save Changes
                </button>
              </form>
            )}

            {/* TAB 2: SAVED ADDRESSES */}
            {activeTab === 'addresses' && (
              <div className="space-y-5">
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] border-b border-gray-100 pb-4">
                  Saved Delivery Addresses
                </h3>

                <div className="space-y-3">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-4 rounded-xl border border-[#EADBC2] bg-[#FDFBF7] flex justify-between items-start gap-3"
                    >
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded bg-[#801818] text-[#F6E299] text-[10px] font-bold uppercase mb-1.5">
                          {addr.label}
                        </span>
                        <p className="text-sm text-[#111111]">{addr.text}</p>
                      </div>
                      <button
                        onClick={() => setAddresses((prev) => prev.filter((a) => a.id !== addr.id))}
                        className="text-gray-400 hover:text-red-600 p-1"
                        title="Delete Address"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddAddress} className="pt-3 border-t border-gray-100 space-y-3">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600">
                    Add New Delivery Address
                  </label>
                  <textarea
                    rows="2"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="House No, Street, Area, City, Pincode..."
                    className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-[#801818]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 bg-[#801818] text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider"
                  >
                    <Plus size={15} /> Add Address
                  </button>
                </form>
              </div>
            )}

            {/* TAB 3: MY ORDERS */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] border-b border-gray-100 pb-4">
                  My Orders ({orders.length})
                </h3>
                {orders.length === 0 ? (
                  <div className="text-center py-10">
                    <p className="text-sm text-gray-500 mb-4">You haven&apos;t placed any orders yet.</p>
                    <Link
                      to="/collections"
                      className="inline-block bg-[#801818] text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase"
                    >
                      Explore Jewellery
                    </Link>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div key={order.id} className="p-4 rounded-xl border border-[#EADBC2] bg-[#FDFBF7]">
                      <div className="flex justify-between text-xs font-bold pb-2 border-b border-gray-200">
                        <span>Order #{order.id}</span>
                        <span className="text-green-700">{order.status}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Date: {order.date} • Total: <strong className="text-[#801818]">₹{order.total.toLocaleString('en-IN')}</strong>
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* TAB 4: WISHLIST */}
            {activeTab === 'wishlist' && (
              <div className="space-y-4">
                <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] border-b border-gray-100 pb-4">
                  My Wishlist ({wishlistProducts.length})
                </h3>
                {wishlistProducts.length === 0 ? (
                  <p className="text-sm text-gray-500 py-8 text-center">Your wishlist is empty.</p>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {wishlistProducts.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl border border-[#EADBC2] bg-[#FDFBF7]">
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-serif font-bold text-sm truncate">{item.name}</h4>
                          <p className="text-xs font-bold text-[#801818] mt-0.5">₹{item.price.toLocaleString('en-IN')}</p>
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => onAddToCart(item)}
                              className="text-[10px] font-bold uppercase bg-[#801818] text-white px-3 py-1 rounded"
                            >
                              Move to Cart
                            </button>
                            <button
                              onClick={() => onToggleWishlist(item.id)}
                              className="text-[10px] font-bold text-red-600 underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            {/* TAB 5: MY CART */}
            {activeTab === 'cart' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                  <h3 className="font-serif text-2xl font-bold text-[#1A1A1A]">
                    My Shopping Bag ({cart.length})
                  </h3>
                  {cart.length > 0 && (
                    <button
                      onClick={onOpenCart}
                      className="bg-[#801818] hover:bg-[#5e1111] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase transition"
                    >
                      Proceed to Checkout →
                    </button>
                  )}
                </div>

                {cart.length === 0 ? (
                  <p className="text-sm text-gray-500 py-8 text-center">
                    Your shopping bag is currently empty.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#EADBC2] bg-[#FDFBF7]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <h4 className="font-serif font-bold text-sm text-[#111111] truncate">
                              {item.name}
                            </h4>
                            <p className="text-xs text-gray-500 mt-0.5">Qty: {item.qty}</p>
                          </div>
                        </div>
                        <span className="font-bold text-sm text-[#801818] shrink-0">
                          ₹{(item.price * item.qty).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
