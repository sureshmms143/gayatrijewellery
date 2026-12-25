import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Package, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { PRODUCTS } from '../products';
export default function Navbar({
    searchQuery,
    setSearchQuery,
    cartCount,
    wishlistCount,
    onOpenCart,
    onOpenAuth,
    onOpenOrders,
    user,
    onLogout,
    showWishlistOnly,
    setShowWishlistOnly,
    onSelectCategory,
}) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeMobileDropdown, setActiveMobileDropdown] = useState(null);

    const navigate = useNavigate();

     const handleMenuClick = (catValue) => {
        if (onSelectCategory) onSelectCategory(catValue);
        setMobileMenuOpen(false);
        setActiveMobileDropdown(null);
    };
    const [searchFocused, setSearchFocused] = useState(false);

    const liveSearchResults = searchQuery.trim()
        ? PRODUCTS.filter(
            (item) =>
                (item.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                (item.category || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                (item.purity || '').toLowerCase().includes(searchQuery.toLowerCase())
        )
        : [];
    const collectionsMenu = [
        {
            name: 'Gold',
            catValue: 'Gold 916',
            path: '/gold',
            items: ['Bridal Sets', 'Necklaces & Harams', 'Bangles & Kangan', 'Jhumkas & Earrings', 'Temple Jewellery'],
        },
        {
            name: 'Silver',
            catValue: 'Silver',
            path: '/silver',
            items: ['Silver Articles & Pooja', 'Anklets & Toe Rings', 'Silver Dinner Sets', 'Gift Coins'],
        },
        {
            name: 'Diamonds',
            catValue: 'Diamonds',
            path: '/diamonds',
            items: ['Diamond Necklaces', 'Solitaire Rings', 'Diamond Bangles', 'Nose Pins & Studs'],
        },
        {
            name: 'Platinum',
            catValue: 'Platinum',
            path: '/platinum',
            items: ['Platinum Love Bands', 'Men’s Chains & Bracelets', 'Platinum Rings', 'Couples Collection'],
        },
    ];

    const desktopLinkClass = ({ isActive }) =>
        `py-2.5 transition border-b-2 ${isActive
            ? 'text-[#801818] border-[#801818] font-bold'
            : 'border-transparent hover:text-[#801818]'
        }`;

    const mobileLinkClass = ({ isActive }) =>
        `block py-2 border-b border-gray-100 transition ${isActive ? 'text-[#801818] font-bold' : 'hover:text-[#801818]'
        }`;

    return (
        <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm w-full">
            {/* Top Gold Rate Bar */}
            <div className="bg-[#111111] text-white text-[11px] sm:text-xs py-1.5 px-3 sm:px-4">
                <div className="max-w-7xl mx-auto flex justify-center items-center gap-2">
                    <span className="truncate tracking-wide">
                        ✨ <strong className="text-[#F6E299]">100% BIS Hallmarked 916 Gold</strong> • Certified Natural Diamonds
                    </span>
                    {/* <span className="hidden md:inline shrink-0 text-stone-300">
      Complimentary Insured Delivery • Code: <strong className="text-[#F6E299]">GEETHA10</strong>
    </span> */}
                </div>
            </div>

            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
                {/* Left: Hamburger (Mobile & Tablet) + Logo */}
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden p-1.5 rounded hover:bg-gray-100 text-[#111111] shrink-0"
                        aria-label="Menu"
                    >
                        {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>

                    <Link to="/" onClick={() => handleMenuClick('All')} className="shrink-0" title='Gayatri jewellery'>
                        <Logo />
                    </Link>
                </div>

                {/* Center: Search Input (Desktop & Tablet) */}

                {/* Center: Global Live Search Input + Instant Dropdown */}
                <div className="hidden md:block flex-1 max-w-md mx-3 relative">
                    <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setSearchFocused(true);
                        }}
                        placeholder="Search Gold 916, Rings, Haram..."
                        className="w-full pl-9 pr-8 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:border-[#801818]"
                    />

                    {/* Clear (X) Button */}
                    {searchQuery && (
                        <button title="Close"
                            onClick={() => setSearchQuery('')}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#801818]"
                        >
                            <X size={15} />
                        </button>
                    )}

                    {/* Instant Search Results Dropdown (Works on EVERY Page) */}
                    {searchFocused && searchQuery.trim() !== '' && (
                        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#EADBC2] rounded-xl shadow-2xl max-h-96 overflow-y-auto z-50">
                            {liveSearchResults.length === 0 ? (
                                <div className="p-4 text-center text-xs text-gray-500">
                                    No jewellery found for "<strong className="text-[#801818]">{searchQuery}</strong>"
                                </div>
                            ) : (
                                <>
                                    <div className="px-3.5 py-2 bg-[#FAFAFA] border-b border-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-500 flex justify-between">
                                        <span>Matching Jewellery ({liveSearchResults.length})</span>
                                        <Link to="/collections" className="text-[#801818] hover:underline">
                                            View All
                                        </Link>
                                    </div>

                                    {liveSearchResults.map((item) => (
                                        <Link
                                            key={item.id}
                                            to={`/product/${item.id}`}
                                            onClick={() => {
                                                setSearchFocused(false);
                                                setSearchQuery('');
                                            }}
                                            className="flex items-center gap-3 p-2.5 hover:bg-[#FDFBF7] border-b border-gray-50 transition"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-12 h-12 rounded-lg object-cover bg-[#FAF5EB] shrink-0"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <p className="font-serif font-semibold text-sm text-[#111111] truncate">
                                                    {item.name}
                                                </p>
                                                <p className="text-[11px] text-gray-500">
                                                    {item.purity} • {item.weight}
                                                </p>
                                            </div>
                                            <span className="text-xs font-bold text-[#801818] shrink-0">
                                                ₹{item.price.toLocaleString('en-IN')}
                                            </span>
                                        </Link>
                                    ))}
                                </>
                            )}
                        </div>
                    )}
                </div>



                {/* Right: Icons & User Account */}
                <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
                    <Link
                        to="/wishlist"
                        className="relative p-1.5 sm:p-2 rounded-full hover:bg-gray-100 text-[#111111] transition"
                        title="My Wishlist"
                    >
                        <Heart size={19} />
                        {wishlistCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 bg-[#801818] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                                {wishlistCount}
                            </span>
                        )}
                    </Link>

                    {/* <button
                        onClick={onOpenOrders}
                        className="p-1.5 sm:p-2 rounded-full hover:bg-gray-100 text-[#111111] transition"
                        title="My Orders"
                    >
                        <Package size={19} />
                    </button> */}

                    <button
                        onClick={onOpenCart}
                        className="relative p-1.5 sm:p-2 rounded-full hover:bg-gray-100 text-[#111111] transition"
                        title="Shopping Bag"
                    >
                        <ShoppingBag size={19} />
                        {cartCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 bg-[#801818] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    {/* User Profile Dropdown */}
                    {user ? (
                        <div className="relative group border-l pl-2 sm:pl-3 border-gray-300 shrink-0">
                            <button className="flex items-center gap-1.5 py-1 px-2 rounded-full hover:bg-gray-100 transition">
                                <div className="w-7 h-7 rounded-full bg-[#801818] text-white text-xs font-bold flex items-center justify-center uppercase shrink-0">
                                    {user.name ? user.name.charAt(0) : 'U'}
                                </div>
                                <span className="hidden sm:inline text-xs font-semibold text-[#111111] max-w-[95px] truncate">
                                    {user.name}
                                </span>
                                <ChevronDown size={14} className="text-gray-500 group-hover:text-[#801818]" />
                            </button>

                            <div className="absolute right-0 top-full mt-1 w-52 bg-white border border-gray-200 rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 py-2 z-50 text-xs">
                                <div className="px-4 py-2.5 border-b border-gray-100 bg-[#FAFAFA]">
                                    <p className="text-[10px] uppercase text-gray-400 font-bold">Signed in as</p>
                                    <p className="font-bold text-[#111111] truncate">{user.name}</p>
                                    {user.email && <p className="text-[11px] text-gray-500 truncate">{user.email}</p>}
                                </div>

                                <Link
                                    to="/profile"
                                    className="flex items-center gap-2.5 px-4 py-2.5 text-gray-700 hover:bg-[#FAFAFA] hover:text-[#801818] font-medium transition"
                                >
                                    <User size={15} />
                                    <span>My Profile</span>
                                </Link>

                                <Link
                                    to="/orders" title='My Orders'
                                    className="flex items-center gap-2.5 px-4 py-2.5 text-gray-700 hover:bg-[#FAFAFA] hover:text-[#801818] font-medium transition"
                                >
                                    <Package size={15} />
                                    <span>My Orders</span>
                                </Link>

                                <Link
                                    to="/wishlist" title='My Wishlist'
                                    className="flex items-center gap-2.5 px-4 py-2.5 text-gray-700 hover:bg-[#FAFAFA] hover:text-[#801818] font-medium transition"
                                >
                                    <Heart size={15} />
                                    <span>My Wishlist ({wishlistCount})</span>
                                </Link>

                                <div className="border-t border-gray-100 mt-1 pt-1">
                                    <button
                                        onClick={onLogout} title='Logout'
                                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-red-600 hover:bg-red-50 font-semibold transition"
                                    >
                                        <LogOut size={15} />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <button
                            onClick={onOpenAuth} title='Login'
                            className="flex items-center gap-1.5 bg-[#111111] text-white text-xs px-3.5 py-2 rounded hover:bg-[#801818] transition whitespace-nowrap"
                        >
                            <User size={15} />
                            <span>Login</span>
                        </button>
                    )}
                </div>
            </div>

            {/* DESKTOP MENU BAR (Only on Large Screens 1024px+) */}
            <nav className="hidden lg:block bg-[#FAFAFA] border-t border-gray-200 uppercase">
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-6 xl:gap-8 h-11 text-xs font-bold tracking-wider text-[#111111] whitespace-nowrap">
                    <NavLink to="/" end onClick={() => handleMenuClick('All')} className={desktopLinkClass} title='Home'>
                        Home
                    </NavLink>

                    <NavLink to="/about-us" className={desktopLinkClass} title='About Us'>
                        About Us
                    </NavLink>

                    <NavLink to="/collections" end onClick={() => handleMenuClick('All')} className={desktopLinkClass} title="Collections">
                        Collections
                    </NavLink>

                    {collectionsMenu.map((cat) => (
                        <div key={cat.name} className="relative group h-full flex items-center">
                            <NavLink
                                to={cat.path} title={`${cat.name}`}
                                onClick={() => handleMenuClick(cat.catValue)}
                                className={({ isActive }) =>
                                    `flex items-center gap-1 py-2.5 transition border-b-2 ${isActive
                                        ? 'text-[#801818] border-[#801818] font-bold'
                                        : 'border-transparent hover:text-[#801818]'
                                    }`
                                }
                            >
                                <span>{cat.name}</span>
                                <ChevronDown size={14} className="text-gray-500 group-hover:text-[#801818]" />
                            </NavLink>

                            <div className="absolute left-0 top-full w-56 bg-white border border-gray-200 rounded-b-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 py-2 z-50 normal-case">
                           
                                {cat.items.map((subItem) => (
                                    <Link
                                        key={subItem} title={subItem}
                                        to={`${cat.path}?type=${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                                        onClick={() => handleMenuClick(cat.catValue)}
                                        className="block px-4 py-2 text-xs font-medium text-gray-700 hover:bg-[#FAFAFA] hover:text-[#801818] transition"
                                    >
                                        {subItem}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}

                    <NavLink to="/store-locator" className={desktopLinkClass} title="Store Locator">
                        Store Locator
                    </NavLink>
                    <NavLink to="/estimator" className={desktopLinkClass} title="Gold Estimator">
                        Gold Estimator
                    </NavLink>
                    <NavLink to="/contact-us" className={desktopLinkClass} title="Contact Us">
                        Contact Us
                    </NavLink>
                </div>
            </nav>

            {/* MOBILE & TABLET DRAWER MENU (< 1024px) */}
            {mobileMenuOpen && (
                <nav
                onClickCapture={(e) => {
            if (e.target.closest('a')) {
                setMobileMenuOpen(false);
                setActiveMobileDropdown(null);
            }
        }} className="lg:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-2 text-xs font-bold uppercase tracking-wider max-h-[80vh] overflow-y-auto shadow-lg">
                    {/* Mobile Search */}
                    <div className="relative mb-3 md:hidden normal-case font-normal">
                        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search Gold 916, Rings..."
                            className="w-full pl-9 pr-4 py-2 text-xs border border-gray-300 rounded-md focus:outline-none focus:border-[#801818]"
                        />
                    </div>

                    {user && (
                        <div className="sm:hidden pb-2 mb-2 border-b border-gray-100 text-xs text-gray-500 normal-case font-normal">
                            Signed in as <strong className="text-[#801818]">{user.name}</strong>
                        </div>
                    )}

                    <NavLink to="/" end onClick={() => handleMenuClick('All')} className={mobileLinkClass} title='Home'>
                        Home
                    </NavLink>

                    <NavLink to="/about-us" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass} title='About Us'>
                        About Us
                    </NavLink>

                    <NavLink to="/collections" end onClick={() => handleMenuClick('All')} className={mobileLinkClass} title='Collections'>
                        Collections
                    </NavLink>

                    {collectionsMenu.map((cat) => (
                        <div key={cat.name} className="border-b border-gray-100 py-2">
                            <button title={`${cat.name}`}
                                onClick={() => setActiveMobileDropdown(activeMobileDropdown === cat.name ? null : cat.name)}
                                className="w-full flex justify-between items-center text-[#111111] hover:text-[#801818] uppercase"
                            >
                                <span>{cat.name}</span>
                                <ChevronDown
                                    size={16}
                                    className={`transition-transform ${activeMobileDropdown === cat.name ? 'rotate-180 text-[#801818]' : ''}`}
                                />
                            </button>

                            {activeMobileDropdown === cat.name && (
                                <div className="pl-4 mt-2 space-y-2 text-xs font-medium text-gray-600 normal-case">
                             
                                    {cat.items.map((item) => (
                                        <Link
                                            key={item} title={item}
                                            to={`${cat.path}?type=${item.toLowerCase().replace(/\s+/g, '-')}`}
                                            onClick={() => handleMenuClick(cat.catValue)}
                                            className="block py-1 hover:text-[#801818]"
                                        >
                                            {item}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}

                    <NavLink to="/store-locator" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass} title='Store Locator'>
                        Store Locator
                    </NavLink>
                    <NavLink to="/estimator" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass}>
                        Gold Estimator
                    </NavLink>
                    <NavLink to="/contact-us" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass} title=' Contact Us'>
                        Contact Us
                    </NavLink>
                </nav>
            )}
        </header>
    );
}