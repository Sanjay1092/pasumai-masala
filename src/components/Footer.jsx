import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Leaf, Heart, ShieldCheck, Award } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t-4 border-brand-green-700">
      
      {/* Top Banner: Brand Assurances */}
      <div className="bg-slate-800 py-8 border-b border-slate-700">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 bg-opacity-40 border border-slate-700">
              <Leaf className="h-8 w-8 text-brand-green-400 shrink-0" />
              <div>
                <h4 className="font-semibold text-white">100% Organic</h4>
                <p className="text-xs text-slate-400">Chemical and pesticide free farming</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 bg-opacity-40 border border-slate-700">
              <ShieldCheck className="h-8 w-8 text-brand-orange-400 shrink-0" />
              <div>
                <h4 className="font-semibold text-white">No Preservatives</h4>
                <p className="text-xs text-slate-400">Zero artificial colors or fillers</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 bg-opacity-40 border border-slate-700">
              <Award className="h-8 w-8 text-brand-yellow-400 shrink-0" />
              <div>
                <h4 className="font-semibold text-white">Traditional Methods</h4>
                <p className="text-xs text-slate-400">Slow roasted, stone-ground flavor</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-900 bg-opacity-40 border border-slate-700">
              <Heart className="h-8 w-8 text-rose-400 shrink-0" />
              <div>
                <h4 className="font-semibold text-white">Sourced Locally</h4>
                <p className="text-xs text-slate-400">Direct trade supporting local farmers</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
          
          {/* Logo & Intro */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-green-600 text-white">
                <Leaf className="h-5 w-5 fill-current" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-white">
                PASUMAI <span className="text-brand-orange-500">MASALA</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-md">
              Bringing you the authentic aromas of traditional spices from the heart of organic farmlands. Slow-processed to protect nutrients and elevate your culinary experience.
            </p>
            
            {/* Contact Details */}
            <div className="space-y-2.5 text-sm pt-2">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-brand-green-500 mt-1 shrink-0" />
                <span className="text-slate-400">124, Organic Agri Farm Road, Pollachi, Tamil Nadu, 642001</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-brand-orange-500 shrink-0" />
                <span className="text-slate-400">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-yellow-500 shrink-0" />
                <span className="text-slate-400">info@pasumaimasala.com</span>
              </div>
            </div>
          </div>

          {/* Quick shop links */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Shop Categories</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/shop?category=powders" className="hover:text-brand-green-400 transition-colors">Spice Powders</Link>
              </li>
              <li>
                <Link to="/shop?category=blends" className="hover:text-brand-green-400 transition-colors">Masala Blends</Link>
              </li>
              <li>
                <Link to="/shop?category=whole" className="hover:text-brand-green-400 transition-colors">Whole Spices</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-brand-green-400 transition-colors">All Spices</Link>
              </li>
            </ul>
          </div>

          {/* Customer support links */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Customer Support</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#about" className="hover:text-brand-green-400 transition-colors">Our Story</a>
              </li>
              <li>
                <a href="#shipping" className="hover:text-brand-green-400 transition-colors">Shipping & Delivery</a>
              </li>
              <li>
                <a href="#returns" className="hover:text-brand-green-400 transition-colors">Returns & Refunds</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-brand-green-400 transition-colors">Frequently Asked Questions</a>
              </li>
            </ul>
          </div>

          {/* Newsletter section */}
          <div className="space-y-4">
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Stay Spicy!</h3>
            <p className="text-xs text-slate-400">
              Subscribe to get recipes, farm-to-table news, and 10% off your first purchase!
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input
                type="email"
                placeholder="Enter email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg py-2 pl-3 pr-10 text-sm outline-none focus:border-brand-green-500 focus:ring-1 focus:ring-brand-green-500"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-md bg-brand-green-600 hover:bg-brand-green-500 text-white transition-colors"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
            {subscribed && (
              <p className="text-xs text-brand-green-400 font-semibold animate-fade-in">
                Subscription successful! Check your inbox.
              </p>
            )}
          </div>

        </div>

        {/* Bottom copyright & attribution */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Pasumai Masala. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="h-3.5 w-3.5 fill-rose-600 text-rose-600" /> for healthy lives.
          </p>
        </div>
      </div>
    </footer>
  );
}
