import React, { useState, useEffect,  } from 'react';
import { HashRouter as BrowserRouter, Routes, Route } from 'react-router-dom';

import { PRODUCTS } from './products';

// Components Imports
import Navbar from './components/Navbar';
import NewsletterBar from './components/NewsletterBar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { AuthModal } from './components/Modals';
import ScrollToTop from './components/ScrollToTop';
import Toast from './components/Toast';
// Pages Imports
import HomePage from './pages/HomePage';
import CollectionsPage from './pages/CollectionsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import { OrdersPage, EstimatorPage } from './pages/AccountPages';
import AboutUs from './pages/AboutUs';
import StoreLocator from './pages/StoreLocator';
import ContactUs from './pages/ContactUs';
import ProfilePage from './pages/ProfilePage';
import WishlistPage from './pages/WishlistPage';
import PoliciesPage from './pages/PoliciesPage';
import GoldPage from './pages/GoldPage';
import SilverPage from './pages/SilverPage';
import DiamondsPage from './pages/DiamondsPage';
import PlatinumPage from './pages/PlatinumPage';


export default function App() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('gj_cart')) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('gj_wishlist')) || []);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('gj_orders')) || []);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('gj_user')) || null);

  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  useEffect(() => localStorage.setItem('gj_cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('gj_wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('gj_orders', JSON.stringify(orders)), [orders]);

  // const handleAddToCart = (product) => {
  //   setCart((prev) => {
  //     const exists = prev.find((item) => item.id === product.id);
  //     if (exists) {
  //       return prev.map((item) => (item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
  //     }
  //     return [...prev, { ...product, qty: 1 }];
  //   });
  //   setIsCartOpen(true);
  // };

  // const handleUpdateQty = (id, qty) => {
  //   if (qty <= 0) setCart((prev) => prev.filter((i) => i.id !== id));
  //   else setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  // };

  // const handleToggleWishlist = (id) => {
  //   setWishlist((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  // };

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to Shopping Bag`, 'cart');
    setIsCartOpen(true);
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) setCart((prev) => prev.filter((i) => i.id !== id));
    else setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };
  const handleToggleWishlist = (id) => {
    const product = PRODUCTS.find((p) => p.id === id);
    const isAlreadySaved = wishlist.includes(id);

    setWishlist((prev) =>
      isAlreadySaved ? prev.filter((i) => i !== id) : [...prev, id]
    );

    if (isAlreadySaved) {
      showToast(`${product?.name || 'Item'} removed from Wishlist`, 'info');
    } else {
      showToast(`${product?.name || 'Item'} added to Wishlist ♥`, 'wishlist');
    }
  };

  const totalCartItems = cart.reduce((sum, i) => sum + i.qty, 0);

  // const handleLogout = () => {
  // setUser(null);
  // localStorage.removeItem('user'); // 
 const handleLogout = () => {
    localStorage.removeItem('gj_user');
    setUser(null);
    showToast('You have been logged out safely.', 'info');
    window.location.href = '/';
  };
  return (
    <BrowserRouter>
     <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#FAF5EB] to-white ">
    <Navbar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          cartCount={totalCartItems}
          wishlistCount={wishlist.length}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAuth={() => setIsAuthOpen(true)}
          user={user}
          onLogout={handleLogout}
        />
        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/collections"
              element={
                <CollectionsPage
                  searchQuery={searchQuery}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              }
            />

            {/* 2. Gold, Silver, Diamonds, Platinum (/collections/gold, etc.) */}
        <Route path="/gold" element={<GoldPage searchQuery={searchQuery} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} onAddToCart={handleAddToCart} />} />
<Route path="/silver" element={<SilverPage searchQuery={searchQuery} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} onAddToCart={handleAddToCart} />} />
<Route path="/diamonds" element={<DiamondsPage searchQuery={searchQuery} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} onAddToCart={handleAddToCart} />} />
<Route path="/platinum" element={<PlatinumPage searchQuery={searchQuery} wishlist={wishlist} onToggleWishlist={handleToggleWishlist} onAddToCart={handleAddToCart} />} />



            <Route path="/product/:id" element={<ProductDetailPage onAddToCart={handleAddToCart} />} />

            <Route path="/orders" element={<OrdersPage orders={orders} />} />
            <Route path="/estimator" element={<EstimatorPage />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/store-locator" element={<StoreLocator />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  user={user}
                  onLogout={handleLogout}
                  // onLogout={() => {
                  //   localStorage.removeItem('gj_user');
                  //   setUser(null);
                  // }}
                  orders={orders}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  cart={cart}
                  onAddToCart={handleAddToCart}
                  onOpenCart={() => setIsCartOpen(true)}
                />
              }
            />
            <Route path="/orders" element={<OrdersPage orders={orders} />} />
            <Route
              path="/wishlist"
              element={
                <WishlistPage
                  products={PRODUCTS}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route path="/terms-and-conditions" element={<PoliciesPage />} />
            <Route path="/shipping-policy" element={<PoliciesPage />} />
            <Route path="/cancellation-and-refund" element={<PoliciesPage />} />
            <Route path="/installment-plan-terms" element={<PoliciesPage />} />
          </Routes>
        </main>
        <NewsletterBar />
        <Footer />
        <Toast toast={toast} onClose={() => setToast(null)} />
       
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={(id) => handleUpdateQty(id, 0)}
          onPlaceOrder={(order) => {
            setOrders((prev) => [order, ...prev]);
            setCart([]);
          }}
          user={user}
          onRequireAuth={() => {
            setIsCartOpen(false);
            setIsAuthOpen(true);
          }}
        />
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onLoginSuccess={(u) => {
            setUser(u);
            showToast(`Welcome back, ${u.name}!`, 'success');
          }}
        />
      </div>
    </BrowserRouter>
  );
}
