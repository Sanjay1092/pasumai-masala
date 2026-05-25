import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('pasumai_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // in percentage
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  useEffect(() => {
    localStorage.setItem('pasumai_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
    setIsCartOpen(true); // Open cart sidebar when item is added
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedDiscount(0);
    setPromoCode('');
    setPromoSuccess('');
    setPromoError('');
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartSubtotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getShippingCost = () => {
    const subtotal = getCartSubtotal();
    if (subtotal === 0 || subtotal >= 500) return 0; // Free shipping above 500 INR
    return 40; // Flat ₹40 delivery fee
  };

  const applyPromo = (code) => {
    const uppercaseCode = code.toUpperCase().trim();
    if (uppercaseCode === 'PASUMAI10') {
      setAppliedDiscount(10);
      setPromoSuccess('10% Discount Applied successfully!');
      setPromoError('');
    } else if (uppercaseCode === 'FREECHILI') {
      setAppliedDiscount(15);
      setPromoSuccess('15% Spice Discount Applied successfully!');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try PASUMAI10');
      setPromoSuccess('');
      setAppliedDiscount(0);
    }
  };

  const removePromo = () => {
    setAppliedDiscount(0);
    setPromoCode('');
    setPromoSuccess('');
    setPromoError('');
  };

  const getDiscountAmount = () => {
    return (getCartSubtotal() * appliedDiscount) / 100;
  };

  const getCartTotal = () => {
    return getCartSubtotal() + getShippingCost() - getDiscountAmount();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleCart,
        setIsCartOpen,
        getCartCount,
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
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
