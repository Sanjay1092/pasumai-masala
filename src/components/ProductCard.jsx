import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Info } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  
  // Custom helper to render stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} className="h-3.5 w-3.5 fill-brand-yellow-500 text-brand-yellow-500" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <div key={i} className="relative">
            <Star className="h-3.5 w-3.5 text-brand-yellow-500" />
            <div className="absolute top-0 left-0 w-1/2 overflow-hidden h-full">
              <Star className="h-3.5 w-3.5 fill-brand-yellow-500 text-brand-yellow-500" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} className="h-3.5 w-3.5 text-slate-300" />);
      }
    }
    return stars;
  };

  // Spicy representation
  const renderSpiciness = (level) => {
    return (
      <div className="flex gap-0.5 items-center">
        <span className="text-[10px] uppercase font-semibold text-slate-400 mr-1">Spicy:</span>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`h-2.5 w-1.5 rounded-full ${
              i < level
                ? 'bg-brand-orange-500 animate-pulse'
                : 'bg-slate-200'
            }`}
            title={`Spicy Level: ${level}/5`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-brand-green-100">
      
      {/* Badges Container */}
      <div className="absolute left-4 top-4 z-10 flex flex-col gap-1.5">
        {product.isBestseller && (
          <span className="rounded-lg bg-brand-orange-600 px-2 py-1 text-[10px] font-bold text-white uppercase tracking-wider">
            Bestseller
          </span>
        )}
        {product.inStock ? (
          <span className="rounded-lg bg-brand-green-100 border border-brand-green-200 px-2 py-0.5 text-[10px] font-semibold text-brand-green-800 uppercase tracking-wider self-start">
            Organic
          </span>
        ) : (
          <span className="rounded-lg bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-semibold text-slate-500 uppercase tracking-wider self-start">
            Out of stock
          </span>
        )}
      </div>

      {/* Product Image Link */}
      <Link to={`/product/${product.id}`} className="block overflow-hidden rounded-xl bg-slate-50 relative aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center">
            <span className="bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-slate-700 shadow">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      {/* Product Info */}
      <div className="mt-4 flex-grow flex flex-col justify-between">
        
        {/* Rating and Spicy Level */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1">
            <div className="flex">{renderStars(product.rating)}</div>
            <span className="text-[11px] font-medium text-slate-500">({product.reviews})</span>
          </div>
          {renderSpiciness(product.spiciness)}
        </div>

        {/* Title */}
        <div>
          <Link to={`/product/${product.id}`} className="hover:text-brand-green-700 transition-colors">
            <h3 className="text-base font-bold text-slate-800 leading-tight">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-brand-green-600 font-medium font-sans mt-0.5">
            {product.tamilName}
          </p>
        </div>

        {/* Footer Actions / Price */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-medium">Pack: {product.weight}</span>
            <span className="text-lg font-extrabold text-slate-900">
              ₹{product.price.toFixed(2)}
            </span>
          </div>

          {product.inStock ? (
            <button
              onClick={() => addToCart(product, 1)}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-green-600 text-white hover:bg-brand-green-700 hover:shadow shadow-brand-green-200 transition-all duration-200 active:scale-90"
              title="Add to Cart"
            >
              <ShoppingCart className="h-4.5 w-4.5" />
            </button>
          ) : (
            <Link
              to={`/product/${product.id}`}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-400 hover:bg-slate-200 transition-all duration-200"
              title="View Details"
            >
              <Info className="h-4.5 w-4.5" />
            </Link>
          )}
        </div>

      </div>
    </div>
  );
}
