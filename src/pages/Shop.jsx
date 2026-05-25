import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const searchParam = searchParams.get('search') || '';

  // Local state for filters
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [searchQuery, setSearchQuery] = useState(searchParam);
  const [priceRange, setPriceRange] = useState(250);
  const [selectedSpiciness, setSelectedSpiciness] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  
  // Mobile filter expansion toggle
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Sync category param from URL
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);

  // Sync search param from URL
  useEffect(() => {
    setSearchQuery(searchParam);
  }, [searchParam]);

  // Update URL search params helper
  const updateUrlParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value && value !== 'all') {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const handleCategoryChange = (catId) => {
    setSelectedCategory(catId);
    updateUrlParam('category', catId);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange(250);
    setSelectedSpiciness('all');
    setSortBy('default');
    setSearchParams({}); // clear all URL params
  };

  // Filter & Sort Logic
  const filteredProducts = products
    .filter((product) => {
      // 1. Search Query filter (matches name, description or tamilName)
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tamilName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Category filter
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      // 3. Price filter
      const matchesPrice = product.price <= priceRange;

      // 4. Spiciness filter
      const matchesSpiciness =
        selectedSpiciness === 'all' || product.spiciness === parseInt(selectedSpiciness);

      return matchesSearch && matchesCategory && matchesPrice && matchesSpiciness;
    })
    .sort((a, b) => {
      // Sort functions
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // default (no sorting change)
    });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-brand-green-800 to-brand-green-950 p-6 sm:p-10 text-white mb-8 shadow-sm">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          Masala & Spice Catalog
        </h1>
        <p className="text-sm text-brand-green-100 max-w-xl mt-2 leading-relaxed">
          Filter through our organic whole seeds, slow-processed kitchen powders, and Grandma's traditional recipe masala blends.
        </p>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        
        {/* Sidebar Filters - Desktop */}
        <aside className="hidden lg:block space-y-6">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm space-y-6 sticky top-24">
            
            {/* Filter Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-brand-green-700" /> Filters
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-xs font-bold text-brand-orange-600 hover:text-brand-orange-700 hover:underline flex items-center gap-1"
              >
                <RefreshCw className="h-3 w-3" /> Reset
              </button>
            </div>

            {/* Category Filter */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</h4>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm text-left transition-colors font-medium ${
                      selectedCategory === cat.id
                        ? 'bg-brand-green-50 text-brand-green-800 font-semibold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span className={`text-[10px] rounded px-1.5 py-0.5 ${
                      selectedCategory === cat.id ? 'bg-brand-green-200 text-brand-green-800' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {cat.id === 'all'
                        ? products.length
                        : products.filter((p) => p.category === cat.id).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                <span>Max Price</span>
                <span className="text-slate-800 text-sm font-extrabold">₹{priceRange}</span>
              </div>
              <input
                type="range"
                min="30"
                max="250"
                step="5"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-green-700 focus:outline-none"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                <span>Min: ₹30</span>
                <span>Max: ₹250</span>
              </div>
            </div>

            {/* Spiciness Filter */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Spiciness</h4>
              <div className="flex flex-col gap-1">
                {['all', '1', '2', '3', '4', '5'].map((level) => (
                  <label
                    key={level}
                    className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer py-1 select-none hover:text-slate-900"
                  >
                    <input
                      type="radio"
                      name="spiciness"
                      checked={selectedSpiciness === level}
                      onChange={() => setSelectedSpiciness(level)}
                      className="h-4 w-4 border-slate-300 text-brand-green-700 focus:ring-brand-green-500 cursor-pointer accent-brand-green-700"
                    />
                    <span>
                      {level === 'all'
                        ? 'All Spice Levels'
                        : `${'🌶️'.repeat(parseInt(level))} (${level}/5)`}
                    </span>
                  </label>
                ))}
              </div>
            </div>

          </div>
        </aside>

        {/* Product Catalog Grid Side */}
        <main className="lg:col-span-3 space-y-6">
          
          {/* Top Control Bar */}
          <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
            
            {/* Search Input Bar */}
            <div className="relative w-full sm:max-w-xs">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  updateUrlParam('search', e.target.value);
                }}
                className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-green-500 focus:ring-1 focus:ring-brand-green-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>

            {/* Sorting Dropdown & Mobile filter trigger */}
            <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3 self-stretch sm:self-auto">
              
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
                className="flex lg:hidden items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-bold text-slate-700 active:bg-slate-50"
              >
                <SlidersHorizontal className="h-4 w-4" /> Filters
              </button>

              {/* Sort Selection */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-slate-400 shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white py-2 pl-2.5 pr-8 text-sm outline-none font-medium text-slate-700 focus:border-brand-green-500 focus:ring-1 focus:ring-brand-green-500 cursor-pointer"
                >
                  <option value="default">Sort: Default</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>

            </div>

          </div>

          {/* Product grid list */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center shadow-sm">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-50 border border-dashed border-slate-200 text-slate-400 mb-4">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No spices found</h3>
              <p className="mt-1 text-sm text-slate-500 max-w-xs mx-auto">
                No items matched your current filter criteria. Try resetting filters or searching with a different word.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 rounded-xl bg-brand-green-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-green-600 transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </main>

      </div>

      {/* Mobile Filter Drawer Overlay Modal */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden flex">
          <div
            onClick={() => setIsMobileFiltersOpen(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
          />
          <div className="absolute inset-y-0 left-0 max-w-xs w-full bg-white shadow-xl flex flex-col p-6 animate-slide-in-right justify-between select-none">
            <div className="space-y-6 overflow-y-auto pr-1">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-brand-green-700" /> Filters
                </h3>
                <button
                  onClick={() => {
                    handleResetFilters();
                    setIsMobileFiltersOpen(false);
                  }}
                  className="text-xs font-bold text-brand-orange-600 hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Category */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</h4>
                <div className="flex flex-col gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        handleCategoryChange(cat.id);
                        setIsMobileFiltersOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-lg px-3 py-1.5 text-sm text-left transition-colors font-medium ${
                        selectedCategory === cat.id
                          ? 'bg-brand-green-50 text-brand-green-800 font-bold'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
                  <span>Max Price</span>
                  <span className="text-slate-850 font-extrabold">₹{priceRange}</span>
                </div>
                <input
                  type="range"
                  min="30"
                  max="250"
                  step="5"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full accent-brand-green-700"
                />
              </div>

              {/* Spiciness */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Spiciness</h4>
                <div className="flex flex-col gap-1">
                  {['all', '1', '2', '3', '4', '5'].map((level) => (
                    <label
                      key={level}
                      className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="spiciness-mob"
                        checked={selectedSpiciness === level}
                        onChange={() => {
                          setSelectedSpiciness(level);
                          setIsMobileFiltersOpen(false);
                        }}
                        className="accent-brand-green-700"
                      />
                      <span>
                        {level === 'all'
                          ? 'All Spice Levels'
                          : `${'🌶️'.repeat(parseInt(level))} (${level})`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsMobileFiltersOpen(false)}
              className="w-full mt-4 bg-brand-green-700 hover:bg-brand-green-600 text-white font-bold py-2.5 rounded-xl text-center"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
