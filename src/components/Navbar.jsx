import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Search, Menu, X, LogOut, Leaf, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ onAuthClick }) {
  const { toggleCart, getCartCount } = useCart();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    setIsProfileDropdownOpen(false);
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Spices', path: '/shop' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-brand-green-100 glass-effect transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-green-600 text-white shadow-md shadow-brand-green-200 transition-transform duration-300 group-hover:rotate-12">
              <Leaf className="h-6 w-6 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-brand-green-800 leading-none">
                PASUMAI
              </span>
              <span className="text-sm font-semibold tracking-wider text-brand-orange-600 leading-none mt-1">
                MASALA
              </span>
            </div>
          </Link>

          {/* Desktop Search Bar */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex relative max-w-md w-full">
            <input
              type="text"
              placeholder="Search organic masalas, turmeric..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-4 pr-10 text-sm outline-none transition-all duration-200 focus:border-brand-green-500 focus:ring-2 focus:ring-brand-green-100"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-brand-green-600"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Desktop Navigation & Actions */}
          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-brand-green-700 ${
                    location.pathname === link.path ? 'text-brand-green-600 font-semibold' : 'text-slate-600'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="h-6 w-px bg-slate-200" />

            {/* Action Buttons */}
            <div className="flex items-center gap-4">
              {/* Account Dropdown */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                    className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-brand-green-700 focus:outline-none py-2"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green-100 text-brand-green-700 font-bold border border-brand-green-200">
                      {user.name[0]}
                    </div>
                    <span className="max-w-[100px] truncate">{user.name}</span>
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  </button>

                  {isProfileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 origin-top-right rounded-xl border border-slate-100 bg-white p-1 shadow-lg ring-1 ring-black ring-opacity-5 animate-slide-up focus:outline-none">
                      <div className="px-4 py-2 text-xs border-b border-slate-100">
                        <p className="text-slate-400">Logged in as</p>
                        <p className="font-semibold text-slate-700 truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-left text-sm text-rose-600 hover:bg-rose-50 transition-colors"
                      >
                        <LogOut className="h-4 w-4" />
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={onAuthClick}
                  className="flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-brand-green-700 transition-colors"
                >
                  <User className="h-5 w-5 text-slate-400" />
                  <span>Login / Register</span>
                </button>
              )}

              {/* Shopping Cart Button */}
              <button
                onClick={toggleCart}
                className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow-50 text-brand-yellow-700 hover:bg-brand-yellow-100 border border-brand-yellow-200 shadow-sm transition-all duration-300 active:scale-95"
              >
                <ShoppingBag className="h-5 w-5" />
                {getCartCount() > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange-600 text-[10px] font-bold text-white ring-2 ring-white animate-pulse">
                    {getCartCount()}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Tablet/Mobile Action & Hamburger */}
          <div className="flex lg:hidden items-center gap-3">
            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow-50 text-brand-yellow-700 border border-brand-yellow-100"
            >
              <ShoppingBag className="h-5 w-5" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-orange-600 text-[10px] font-bold text-white ring-2 ring-white">
                  {getCartCount()}
                </span>
              )}
            </button>

            {/* Account */}
            {user ? (
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green-100 text-brand-green-700 font-bold border border-brand-green-200"
              >
                {user.name[0]}
              </button>
            ) : (
              <button
                onClick={onAuthClick}
                className="text-slate-600 hover:text-brand-green-700"
              >
                <User className="h-5 w-5" />
              </button>
            )}

            {/* Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 active:bg-slate-50"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white p-4 shadow-inner space-y-4 animate-slide-down">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search organic masalas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-3 pr-10 text-sm outline-none focus:border-brand-green-500 focus:bg-white"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Search className="h-4 w-4" />
            </button>
          </form>

          {/* Links */}
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-brand-green-50 text-brand-green-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 w-full text-left"
              >
                <LogOut className="h-4 w-4" />
                Logout ({user.name})
              </button>
            ) : (
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onAuthClick();
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 w-full text-left"
              >
                <User className="h-4 w-4" />
                Login / Register
              </button>
            )}
          </nav>
        </div>
      )}

      {/* Mobile profile quick drawer popup */}
      {user && isProfileDropdownOpen && lgHiddenPopup()}
    </header>
  );

  function lgHiddenPopup() {
    return (
      <div className="lg:hidden absolute right-4 top-20 z-50 w-56 rounded-xl border border-slate-100 bg-white p-2 shadow-xl animate-slide-up">
        <div className="px-3 py-2 text-xs border-b border-slate-100">
          <p className="text-slate-400">Logged in as</p>
          <p className="font-semibold text-slate-700 truncate">{user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 mt-1 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    );
  }
}
