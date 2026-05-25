import React, { useState } from 'react';
import { X, Mail, Lock, User, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const { login, signup, authError, authSuccess, setAuthError, setAuthSuccess } = useAuth();
  
  const [activeTab, setActiveTab] = useState('login'); // login or signup
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    agreeToTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setAuthError('');
    setAuthSuccess('');
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setAuthError('');
    setAuthSuccess('');
    setFormData({ name: '', email: '', password: '', agreeToTerms: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'login') {
      const success = login(formData.email, formData.password);
      if (success) {
        setTimeout(() => onClose(), 1500); // close modal on success
      }
    } else {
      if (!formData.agreeToTerms) {
        setAuthError('You must agree to the Terms & Conditions.');
        return;
      }
      const success = signup(formData.name, formData.email, formData.password);
      if (success) {
        setTimeout(() => onClose(), 1500); // close modal on success
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
      />

      {/* Modal Container Card */}
      <div className="relative z-10 w-full max-w-md transform rounded-3xl border border-slate-100 bg-white p-6 sm:p-8 shadow-2xl transition-all duration-300 ease-out animate-slide-up mx-4">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-650 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Branding Logo */}
        <div className="text-center mb-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green-700 bg-brand-green-50 px-2.5 py-1 rounded-full border border-brand-green-150">
            Welcome to Pasumai Masala
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-2.5">
            {activeTab === 'login' ? 'Sign In to Account' : 'Register New Account'}
          </h2>
        </div>

        {/* Tab Headers */}
        <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-6 text-sm font-bold">
          <button
            onClick={() => handleTabChange('login')}
            className={`py-2 rounded-lg transition-all ${
              activeTab === 'login' ? 'bg-white text-brand-green-800 shadow' : 'text-slate-550'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => handleTabChange('signup')}
            className={`py-2 rounded-lg transition-all ${
              activeTab === 'signup' ? 'bg-white text-brand-green-800 shadow' : 'text-slate-550'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Status Alerts */}
          {authError && (
            <div className="bg-rose-50 border border-rose-150 rounded-xl p-3 text-xs font-semibold text-rose-600">
              {authError}
            </div>
          )}
          {authSuccess && (
            <div className="bg-brand-green-50 border border-brand-green-150 rounded-xl p-3 text-xs font-semibold text-brand-green-700">
              {authSuccess}
            </div>
          )}

          {/* Name Field (Sign Up Only) */}
          {activeTab === 'signup' && (
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Sanjay Senthil"
                  required
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-green-500"
                />
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              </div>
            </div>
          )}

          {/* Email Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Email Address</label>
            <div className="relative">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="sanjay@example.com"
                required
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-green-500"
              />
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          </div>

          {/* Password Field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 6 characters"
                required
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-10 text-sm outline-none focus:border-brand-green-500"
              />
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650"
              >
                {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>

          {/* Terms checkbox (Register Only) */}
          {activeTab === 'signup' && (
            <label className="flex items-start gap-2 text-xs text-slate-500 cursor-pointer select-none mt-1 py-1">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-350 text-brand-green-600 focus:ring-brand-green-500 mt-0.5 accent-brand-green-700"
              />
              <span>I agree to the Terms of Service & Privacy Policy of organic spice trading.</span>
            </label>
          )}

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold transition-all mt-2 shadow shadow-brand-green-100"
          >
            {activeTab === 'login' ? 'Log In' : 'Sign Up'}
          </button>

          {/* Helper details */}
          <div className="flex gap-2 text-[10px] text-slate-450 leading-normal items-start pt-3 border-t border-slate-100 mt-2">
            <ShieldCheck className="h-4 w-4 text-brand-green-600 shrink-0" />
            <span>Account information is protected by industry standard security measures.</span>
          </div>

        </form>
      </div>
    </div>
  );
}
