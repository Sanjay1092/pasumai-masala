import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight, CheckCircle2, ShieldCheck, CreditCard, Banknote, Landmark, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const {
    cart,
    clearCart,
    getCartSubtotal,
    getShippingCost,
    getDiscountAmount,
    getCartTotal,
  } = useCart();

  const { user } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Success

  // Form Fields State
  const [formData, setFormData] = useState({
    fullName: user ? user.name : '',
    phone: '',
    email: user ? user.email : '',
    address: '',
    city: '',
    state: '',
    zip: '',
    paymentMethod: 'cod', // cod, upi, card
    upiId: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvv: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [orderId, setOrderId] = useState('');

  // Handle changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate Step 1 (Shipping)
  const validateShipping = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Name is required';
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      errors.phone = 'Enter a valid 10-digit mobile number';
    }
    if (!formData.email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Enter a valid email address';
    }
    if (!formData.address.trim()) errors.address = 'Street address is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.state.trim()) errors.state = 'State is required';
    if (!formData.zip.trim()) {
      errors.zip = 'ZIP code is required';
    } else if (!/^\d{6}$/.test(formData.zip.trim())) {
      errors.zip = 'Enter a valid 6-digit PIN code';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Validate Step 2 (Payment)
  const validatePayment = () => {
    const errors = {};
    if (formData.paymentMethod === 'upi') {
      if (!formData.upiId.trim()) {
        errors.upiId = 'UPI ID is required';
      } else if (!formData.upiId.includes('@')) {
        errors.upiId = 'Enter a valid UPI ID (e.g. name@upi)';
      }
    } else if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber.trim()) {
        errors.cardNumber = 'Card Number is required';
      } else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
        errors.cardNumber = 'Enter a valid 16-digit card number';
      }
      if (!formData.cardName.trim()) errors.cardName = 'Cardholder name is required';
      if (!formData.cardExpiry.trim()) {
        errors.cardExpiry = 'Expiry is required';
      } else if (!/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(formData.cardExpiry)) {
        errors.cardExpiry = 'Enter MM/YY';
      }
      if (!formData.cardCvv.trim()) {
        errors.cardCvv = 'CVV is required';
      } else if (!/^\d{3}$/.test(formData.cardCvv)) {
        errors.cardCvv = 'Enter 3-digit CVV';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (validateShipping()) {
        setStep(2);
      }
    }
  };

  const handlePrevStep = () => {
    if (step === 2) {
      setStep(1);
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (validatePayment()) {
      // Create order success details
      const generatedId = 'PM-' + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setStep(3); // success screen
    }
  };

  const handleOrderReset = () => {
    clearCart();
    navigate('/');
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 border border-dashed border-slate-205 text-slate-400">
          <ShoppingBag className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-800">Your basket is empty</h2>
        <p className="text-sm text-slate-500 max-w-xs mx-auto">Please add organic masalas or whole spices before checking out.</p>
        <Link
          to="/shop"
          className="inline-block rounded-xl bg-brand-green-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-green-600 transition-colors"
        >
          Go to Spice Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Checkout Steps Header */}
      {step < 3 && (
        <div className="flex items-center justify-center gap-2 border-b border-slate-100 pb-6 mb-8 text-sm sm:text-base">
          <span className={`font-bold ${step === 1 ? 'text-brand-green-700' : 'text-slate-400'}`}>
            1. Shipping Address
          </span>
          <ChevronRight className="h-4 w-4 text-slate-350" />
          <span className={`font-bold ${step === 2 ? 'text-brand-green-700' : 'text-slate-400'}`}>
            2. Payment Options
          </span>
        </div>
      )}

      {/* Checkout Screen content */}
      {step === 3 ? (
        
        /* Step 3: SUCCESS Receipt State */
        <div className="max-w-xl mx-auto rounded-3xl border border-slate-100 bg-white p-6 sm:p-10 text-center shadow-sm space-y-6 animate-slide-up">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-green-50 text-brand-green-600 border border-brand-green-200">
            <CheckCircle2 className="h-10 w-10 fill-brand-green-100" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Order Placed Successfully!</h1>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order ID: {orderId}</p>
            <p className="text-sm text-slate-550 max-w-md mx-auto">
              Thank you for choosing <span className="font-bold text-brand-green-800">Pasumai Masala</span>. A confirmation message along with invoice details has been sent to <span className="font-semibold text-slate-800">{formData.email}</span>.
            </p>
          </div>

          {/* Delivery estimate */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs sm:text-sm text-slate-650 max-w-md mx-auto flex items-center justify-center gap-3">
            <ShieldCheck className="h-5 w-5 text-brand-green-600 shrink-0" />
            <span className="text-left font-medium">Your package will be packaged securely and delivered in <span className="font-bold text-slate-900">3-4 business days</span>.</span>
          </div>

          {/* Billing receipt table overview */}
          <div className="border border-slate-150 rounded-2xl p-4 text-left text-sm max-w-md mx-auto bg-slate-50/50 space-y-2">
            <h4 className="font-bold text-slate-850 border-b border-slate-150 pb-2 mb-2">Delivery Summary</h4>
            <div className="flex justify-between">
              <span className="text-slate-400">Recipient:</span>
              <span className="font-bold text-slate-850">{formData.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Address:</span>
              <span className="font-medium text-slate-700 text-right max-w-[200px] truncate" title={formData.address}>
                {formData.address}, {formData.city}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Payment Mode:</span>
              <span className="font-bold text-slate-850 uppercase">{formData.paymentMethod}</span>
            </div>
            <div className="flex justify-between border-t border-slate-150 pt-2 text-base">
              <span className="font-bold text-slate-850">Total Paid:</span>
              <span className="font-black text-brand-green-800">₹{getCartTotal().toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleOrderReset}
            className="w-full max-w-md py-3.5 rounded-xl bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold transition-colors"
          >
            Continue Shopping
          </button>
        </div>

      ) : (

        /* Steps 1 & 2: Forms + Shopping cart review Split grid */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* Form Side (2/3 width) */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm">
            
            {step === 1 ? (
              
              /* Step 1 Form: Shipping Details */
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Delivery & Contact Information
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Sanjay Senthil"
                      className="rounded-xl border border-slate-200 py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                    />
                    {formErrors.fullName && <p className="text-xs text-rose-500 font-medium">{formErrors.fullName}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="sanjay@example.com"
                      className="rounded-xl border border-slate-200 py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                    />
                    {formErrors.email && <p className="text-xs text-rose-500 font-medium">{formErrors.email}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      maxLength={10}
                      className="rounded-xl border border-slate-200 py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                    />
                    {formErrors.phone && <p className="text-xs text-rose-500 font-medium">{formErrors.phone}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Shipping Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="House No, Street Name, Landmark"
                      className="rounded-xl border border-slate-200 py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                    />
                    {formErrors.address && <p className="text-xs text-rose-500 font-medium">{formErrors.address}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Pollachi"
                      className="rounded-xl border border-slate-200 py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                    />
                    {formErrors.city && <p className="text-xs text-rose-500 font-medium">{formErrors.city}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="e.g. Tamil Nadu"
                      className="rounded-xl border border-slate-200 py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                    />
                    {formErrors.state && <p className="text-xs text-rose-500 font-medium">{formErrors.state}</p>}
                  </div>

                  <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                    <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">ZIP / PIN Code</label>
                    <input
                      type="text"
                      name="zip"
                      value={formData.zip}
                      onChange={handleChange}
                      placeholder="6-digit postal code"
                      maxLength={6}
                      className="rounded-xl border border-slate-200 py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                    />
                    {formErrors.zip && <p className="text-xs text-rose-500 font-medium">{formErrors.zip}</p>}
                  </div>
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    onClick={handleNextStep}
                    className="w-full sm:w-auto px-6 py-3.5 bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Proceed to Payment</span>
                    <ArrowRight className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>

            ) : (

              /* Step 2 Form: Payment selection & details */
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
                  <span>Select Payment Method</span>
                  <button
                    onClick={handlePrevStep}
                    className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center gap-1"
                  >
                    <ArrowLeft className="h-3 w-3" /> Back to Shipping
                  </button>
                </h2>

                <form onSubmit={handlePlaceOrder} className="space-y-6">
                  
                  {/* Selectors grid */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    
                    {/* COD */}
                    <label className={`flex flex-col items-center justify-center p-4 border rounded-2xl cursor-pointer transition-all gap-2 ${
                      formData.paymentMethod === 'cod'
                        ? 'border-brand-green-600 bg-brand-green-50/30'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <Banknote className="h-6 w-6 text-brand-green-700" />
                      <span className="text-sm font-bold text-slate-800">Cash on Delivery</span>
                      <span className="text-[10px] text-slate-450 leading-none">Pay cash at doorstep</span>
                    </label>

                    {/* UPI */}
                    <label className={`flex flex-col items-center justify-center p-4 border rounded-2xl cursor-pointer transition-all gap-2 ${
                      formData.paymentMethod === 'upi'
                        ? 'border-brand-green-600 bg-brand-green-50/30'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={formData.paymentMethod === 'upi'}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <Landmark className="h-6 w-6 text-brand-orange-600" />
                      <span className="text-sm font-bold text-slate-800">UPI / QR Code</span>
                      <span className="text-[10px] text-slate-450 leading-none">GPay, PhonePe, Paytm</span>
                    </label>

                    {/* Cards */}
                    <label className={`flex flex-col items-center justify-center p-4 border rounded-2xl cursor-pointer transition-all gap-2 ${
                      formData.paymentMethod === 'card'
                        ? 'border-brand-green-600 bg-brand-green-50/30'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <CreditCard className="h-6 w-6 text-brand-yellow-600" />
                      <span className="text-sm font-bold text-slate-800">Debit/Credit Card</span>
                      <span className="text-[10px] text-slate-450 leading-none">Visa, MasterCard, Rupay</span>
                    </label>

                  </div>

                  {/* Payment Details Input Areas */}
                  {formData.paymentMethod === 'upi' && (
                    <div className="flex flex-col gap-1.5 p-4 bg-slate-50 rounded-2xl border border-slate-100 animate-slide-down">
                      <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Enter UPI ID</label>
                      <input
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleChange}
                        placeholder="username@upi"
                        className="rounded-xl border border-slate-200 bg-white py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                      />
                      {formErrors.upiId && <p className="text-xs text-rose-500 font-medium">{formErrors.upiId}</p>}
                    </div>
                  )}

                  {formData.paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 p-4 bg-slate-50 rounded-2xl border border-slate-100 animate-slide-down">
                      
                      <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                        <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Card Number</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          placeholder="4532 9832 1290 8923"
                          maxLength={16}
                          className="rounded-xl border border-slate-200 bg-white py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                        />
                        {formErrors.cardNumber && <p className="text-xs text-rose-500 font-medium">{formErrors.cardNumber}</p>}
                      </div>

                      <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2">
                        <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Cardholder Name</label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          placeholder="Name as written on card"
                          className="rounded-xl border border-slate-200 bg-white py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                        />
                        {formErrors.cardName && <p className="text-xs text-rose-500 font-medium">{formErrors.cardName}</p>}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">Expiry Date</label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleChange}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="rounded-xl border border-slate-200 bg-white py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                        />
                        {formErrors.cardExpiry && <p className="text-xs text-rose-500 font-medium">{formErrors.cardExpiry}</p>}
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-450 uppercase tracking-widest">CVV</label>
                        <input
                          type="password"
                          name="cardCvv"
                          value={formData.cardCvv}
                          onChange={handleChange}
                          placeholder="3-digit CVV"
                          maxLength={3}
                          className="rounded-xl border border-slate-200 bg-white py-2.5 px-3.5 text-sm outline-none focus:border-brand-green-500"
                        />
                        {formErrors.cardCvv && <p className="text-xs text-rose-500 font-medium">{formErrors.cardCvv}</p>}
                      </div>

                    </div>
                  )}

                  {/* Placing button */}
                  <div className="pt-4 flex justify-between items-center gap-4">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="px-5 py-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-650 font-bold transition-all text-sm shrink-0"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-grow py-3.5 rounded-xl bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand-green-150"
                    >
                      <span>Pay & Confirm Order (₹{getCartTotal().toFixed(2)})</span>
                    </button>
                  </div>

                </form>
              </div>

            )}

          </div>

          {/* Checkout Totals Review Sidebar Panel (1/3 width) */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sticky top-24 space-y-5">
              
              <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-3 flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-brand-green-700" /> Order Summary
              </h3>

              {/* Items scroll */}
              <div className="max-h-[220px] overflow-y-auto divide-y divide-slate-100 pr-1">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3 py-3 first:pt-0">
                    <div className="h-12 w-12 shrink-0 rounded-lg overflow-hidden border border-slate-100 bg-slate-50">
                      <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-grow text-xs space-y-0.5">
                      <h4 className="font-bold text-slate-800 line-clamp-1">{item.product.name}</h4>
                      <p className="text-slate-400">Qty: {item.quantity} × ₹{item.product.price.toFixed(2)}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-800 shrink-0">
                      ₹{(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Cost breakdown */}
              <div className="border-t border-slate-100 pt-4 space-y-2.5 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-semibold text-slate-900">₹{getCartSubtotal().toFixed(2)}</span>
                </div>
                
                {getDiscountAmount() > 0 && (
                  <div className="flex justify-between text-brand-green-600">
                    <span>Applied Coupon Discount</span>
                    <span>-₹{getDiscountAmount().toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>
                    {getShippingCost() === 0 ? (
                      <span className="text-brand-green-600 font-bold">FREE</span>
                    ) : (
                      `₹${getShippingCost().toFixed(2)}`
                    )}
                  </span>
                </div>

                <div className="flex justify-between border-t border-slate-150 pt-4 text-slate-900">
                  <span className="font-bold">Total Amount Due</span>
                  <span className="text-lg font-black text-brand-green-800">
                    ₹{getCartTotal().toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Secure tag */}
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex gap-2 text-[11px] text-slate-500 leading-normal items-start">
                <ShieldCheck className="h-4.5 w-4.5 text-brand-green-600 shrink-0 mt-0.5" />
                <span>We encrypt shipping addresses and utilize mock UPI gateway APIs. Your payment information remains completely secure.</span>
              </div>

            </div>
          </aside>

        </div>

      )}

    </div>
  );
}
