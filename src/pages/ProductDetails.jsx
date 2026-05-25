import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, ShoppingBag, ArrowLeft, ShieldCheck, Truck, RefreshCw, Sparkles, CheckCircle2 } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  // Find product
  const product = products.find((p) => p.id === parseInt(id));

  // Scroll to top on page load/product change
  useEffect(() => {
    window.scrollTo(0, 0);
    setQty(1); // reset quantity counter
  }, [id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800">Product Not Found</h2>
        <p className="text-sm text-slate-500 mt-2">The spice you are searching for does not exist in our catalog.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-xl bg-brand-green-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-green-600 transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  // Get related products (same category, excluding current product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleQtyChange = (val) => {
    if (val < 1) return;
    setQty(val);
  };

  const handleAddToCart = () => {
    addToCart(product, qty);
  };

  // Spicy representation
  const renderSpiciness = (level) => {
    return (
      <div className="flex gap-1 items-center">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`h-3.5 w-2 rounded-full ${
              i < level ? 'bg-brand-orange-500' : 'bg-slate-200'
            }`}
            title={`Spiciness level: ${level}/5`}
          />
        ))}
        <span className="text-xs font-bold text-slate-500 ml-1">Spicy ({level}/5)</span>
      </div>
    );
  };

  // Star ratings representation
  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${
              i < Math.floor(rating)
                ? 'fill-brand-yellow-500 text-brand-yellow-500'
                : 'text-slate-300'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Back navigation */}
      <div>
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1.5 text-sm font-bold text-slate-650 hover:text-brand-green-700 transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
          <span>Back to Catalog</span>
        </button>
      </div>

      {/* Main product display grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        
        {/* Left Column: Image and Badges */}
        <div className="space-y-4">
          <div className="overflow-hidden rounded-2xl bg-white border border-slate-100 p-4 shadow-sm relative aspect-square flex items-center justify-center group">
            
            {/* Top badges */}
            <div className="absolute left-6 top-6 z-10 flex flex-col gap-2">
              {product.isBestseller && (
                <span className="rounded-lg bg-brand-orange-600 px-2.5 py-1 text-[11px] font-bold text-white uppercase tracking-wider shadow">
                  Bestseller
                </span>
              )}
              <span className="rounded-lg bg-brand-green-600 px-2.5 py-0.5 text-[11px] font-bold text-white uppercase tracking-wider shadow self-start">
                Organic Certified
              </span>
            </div>

            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-102"
            />

            {!product.inStock && (
              <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[1px] rounded-2xl flex items-center justify-center">
                <span className="bg-white px-4 py-2 rounded-full text-sm font-bold text-slate-700 shadow">
                  Out of Stock
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Descriptions & Controls */}
        <div className="flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            {/* Header info */}
            <div>
              <span className="text-xs font-bold text-brand-green-700 uppercase tracking-widest bg-brand-green-50 px-2.5 py-1 rounded-full border border-brand-green-150">
                {product.category === 'powders' ? 'Spice Powder' : product.category === 'blends' ? 'Masala Blend' : 'Whole Spice'}
              </span>
              <h1 className="text-3xl font-black text-slate-900 mt-3 leading-tight">{product.name}</h1>
              <p className="text-lg font-bold text-brand-green-600 mt-1 font-sans">{product.tamilName}</p>
            </div>

            {/* Ratings and Spiciness */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-slate-100 py-3">
              <div className="flex items-center gap-1.5">
                {renderStars(product.rating)}
                <span className="text-sm font-bold text-slate-800">{product.rating}</span>
                <span className="text-xs text-slate-400 font-medium">({product.reviews} reviews)</span>
              </div>
              <div className="h-4 w-px bg-slate-200" />
              {renderSpiciness(product.spiciness)}
            </div>

            {/* Price and size */}
            <div className="flex items-baseline gap-4 pt-1">
              <span className="text-3xl font-black text-slate-900">₹{product.price.toFixed(2)}</span>
              <span className="text-sm text-slate-400 font-medium bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-lg">
                Net Weight: {product.weight}
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>

            {/* Features Bullet List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {product.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4.5 w-4.5 text-brand-green-600 shrink-0" />
                  <span className="font-medium">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Add to Cart control actions */}
          <div className="border-t border-slate-100 pt-6 space-y-4">
            
            {product.inStock ? (
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                {/* Quantity selector */}
                <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 w-full sm:w-auto h-12 justify-between">
                  <button
                    onClick={() => handleQtyChange(qty - 1)}
                    className="h-full px-4 text-slate-500 hover:bg-slate-100 rounded-l-xl transition-colors font-bold"
                  >
                    -
                  </button>
                  <span className="px-6 text-sm font-extrabold text-slate-700">{qty}</span>
                  <button
                    onClick={() => handleQtyChange(qty + 1)}
                    className="h-full px-4 text-slate-500 hover:bg-slate-100 rounded-r-xl transition-colors font-bold"
                  >
                    +
                  </button>
                </div>

                {/* CTA Button */}
                <button
                  onClick={handleAddToCart}
                  className="w-full sm:flex-grow h-12 rounded-xl bg-brand-green-700 hover:bg-brand-green-800 text-white font-bold flex items-center justify-center gap-2 shadow-md shadow-brand-green-100 hover:shadow-lg transition-colors active:scale-98"
                >
                  <ShoppingBag className="h-5 w-5" />
                  <span>Add to Basket</span>
                </button>
              </div>
            ) : (
              <button
                disabled
                className="w-full h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-400 font-bold flex items-center justify-center gap-2 cursor-not-allowed"
              >
                <span>Out of Stock (Request Restock)</span>
              </button>
            )}

            {/* Delivery/Shipping guidelines quick widget */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-[11px] text-slate-500 border-t border-dashed border-slate-200">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-brand-green-600 shrink-0" />
                <span>Free delivery over ₹500</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-orange-600 shrink-0" />
                <span>100% Secure Checkout</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-brand-yellow-600 shrink-0" />
                <span>Easy replacement returns</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Specifications Details Grid Section */}
      <section className="border-t border-slate-100 pt-10">
        <h3 className="text-lg font-bold text-slate-800 mb-4 uppercase tracking-wider">Product Specifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 border border-slate-100 rounded-2xl overflow-hidden bg-white text-sm">
          <div className="grid grid-cols-3 border-b md:border-r border-slate-100 p-4">
            <span className="font-bold text-slate-400 col-span-1">Origin</span>
            <span className="text-slate-700 col-span-2">Tamil Nadu / Kerala (Western Ghats region), India</span>
          </div>
          <div className="grid grid-cols-3 border-b border-slate-100 p-4">
            <span className="font-bold text-slate-400 col-span-1">Shelf Life</span>
            <span className="text-slate-700 col-span-2">12 Months from packing date</span>
          </div>
          <div className="grid grid-cols-3 md:border-r border-slate-100 p-4">
            <span className="font-bold text-slate-400 col-span-1">Ingredients</span>
            <span className="text-slate-700 col-span-2">100% natural dried whole spice seeds</span>
          </div>
          <div className="grid grid-cols-3 p-4">
            <span className="font-bold text-slate-400 col-span-1">Grade</span>
            <span className="text-slate-700 col-span-2">Premium Kitchen Grade (Export Quality)</span>
          </div>
        </div>
      </section>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-slate-100 pt-10">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="h-5 w-5 text-brand-orange-500" />
            <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wider">Related Organic Spices</h3>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
