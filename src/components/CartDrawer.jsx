import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, Percent } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    toggleCart,
    updateQuantity,
    removeFromCart,
    getCartSubtotal,
    getShippingCost,
    applyPromo,
    removePromo,
    appliedDiscount,
    promoCode,
    setPromoCode,
    promoError,
    promoSuccess,
    getDiscountAmount,
    getCartTotal,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyPromo(promoInput);
    }
  };

  const handleCheckoutClick = () => {
    toggleCart(); // close drawer
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      
      {/* Backdrop */}
      <div
        onClick={toggleCart}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 animate-fade-in"
      />

      {/* Slide-out Panel */}
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-md transform bg-white shadow-2xl transition-transform duration-300 ease-in-out animate-slide-in-right flex flex-col justify-between h-full">
          
          {/* Header */}
          <div className="border-b border-slate-100 px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-brand-green-700" />
              <h2 className="text-lg font-bold text-slate-900">Your Basket</h2>
              {cart.length > 0 && (
                <span className="rounded-full bg-brand-green-100 px-2 py-0.5 text-xs font-semibold text-brand-green-800">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)} items
                </span>
              )}
            </div>
            <button
              onClick={toggleCart}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-slate-400 mb-4 border border-dashed border-slate-200">
                  <ShoppingBag className="h-8 w-8" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Your basket is empty</h3>
                <p className="mt-1 text-sm text-slate-500 max-w-xs">
                  Aromas are waiting! Add handpicked spices and spice blends to your basket to get started.
                </p>
                <button
                  onClick={() => {
                    toggleCart();
                    navigate('/shop');
                  }}
                  className="mt-6 rounded-xl bg-brand-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-green-600 shadow transition-colors"
                >
                  Browse Spices
                </button>
              </div>
            ) : (
              <div className="space-y-4 divide-y divide-slate-100">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-4 pt-4 first:pt-0 group">
                    {/* Item Image */}
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-50">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Item details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between gap-2">
                          <h4 className="text-sm font-bold text-slate-800 leading-tight">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-slate-400 hover:text-rose-600 transition-colors self-start opacity-0 group-hover:opacity-100"
                            title="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-brand-green-600 mt-0.5">
                          {item.product.tamilName} ({item.product.weight})
                        </p>
                      </div>

                      {/* Item Footer - Price & Quantity counter */}
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-extrabold text-slate-900">
                          ₹{(item.product.price * item.quantity).toFixed(2)}
                        </span>
                        
                        <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 px-2 hover:bg-slate-100 text-slate-500 transition-colors"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2 text-xs font-bold text-slate-700 min-w-[20px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 px-2 hover:bg-slate-100 text-slate-500 transition-colors"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer Summary */}
          {cart.length > 0 && (
            <div className="border-t border-slate-100 px-6 py-6 bg-slate-50">
              
              {/* Promo input */}
              <form onSubmit={handlePromoSubmit} className="mb-4">
                <div className="flex gap-2">
                  <div className="relative flex-grow">
                    <input
                      type="text"
                      placeholder="Promo code (PASUMAI10)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      disabled={appliedDiscount > 0}
                      className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-brand-green-500 focus:ring-1 focus:ring-brand-green-500 disabled:bg-slate-100 disabled:text-slate-400"
                    />
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  </div>
                  {appliedDiscount > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        removePromo();
                        setPromoInput('');
                      }}
                      className="rounded-xl border border-rose-200 bg-rose-50 text-rose-600 px-3 text-xs font-semibold hover:bg-rose-100 transition-colors"
                    >
                      Remove
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="rounded-xl bg-slate-800 text-white px-4 text-xs font-semibold hover:bg-slate-700 transition-colors"
                    >
                      Apply
                    </button>
                  )}
                </div>
                {promoError && <p className="text-[10px] text-rose-500 mt-1 font-medium">{promoError}</p>}
                {promoSuccess && (
                  <p className="text-[10px] text-brand-green-600 mt-1 font-medium flex items-center gap-1">
                    <Percent className="h-3 w-3" /> {promoSuccess}
                  </p>
                )}
              </form>

              {/* Price list breakdown */}
              <div className="space-y-2.5 border-b border-slate-200 pb-4 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900">₹{getCartSubtotal().toFixed(2)}</span>
                </div>
                
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-brand-green-600">
                    <span>Discount ({appliedDiscount}%)</span>
                    <span>-₹{getDiscountAmount().toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>
                    {getShippingCost() === 0 ? (
                      <span className="text-brand-green-600 font-semibold">FREE</span>
                    ) : (
                      `₹${getShippingCost().toFixed(2)}`
                    )}
                  </span>
                </div>
                {getShippingCost() > 0 && (
                  <p className="text-[10px] text-brand-orange-500 font-medium leading-none">
                    *Add ₹{(500 - getCartSubtotal()).toFixed(2)} more for FREE Delivery!
                  </p>
                )}
              </div>

              {/* Grand Total */}
              <div className="flex justify-between items-center pt-4 text-slate-900 mb-6">
                <span className="text-base font-bold">Total Amount</span>
                <span className="text-xl font-black text-brand-green-800">
                  ₹{getCartTotal().toFixed(2)}
                </span>
              </div>

              {/* CTA Checkout */}
              <button
                onClick={handleCheckoutClick}
                className="w-full py-3.5 rounded-xl bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold text-center flex items-center justify-center gap-2 transition-colors shadow-md shadow-brand-green-100 hover:shadow-lg active:scale-98"
              >
                <span>Checkout Securely</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
