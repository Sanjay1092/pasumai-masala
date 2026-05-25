import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Award, Sparkles, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Authentic Taste, Handpicked Purity",
      subtitle: "ORGANIC SPICE POWDERS",
      description: "Directly sourced from certified organic farmlands in Tamil Nadu. Sun-dried and slow-processed to preserve nutrients and raw natural aroma.",
      badge: "100% Organic & Chemical Free",
      image: "https://images.unsplash.com/photo-1596097635121-14b63b7a0c19?auto=format&fit=crop&q=80&w=1200",
      cta: "Explore Powders",
      link: "/shop?category=powders",
      color: "from-brand-green-950/80 via-slate-900/60 to-transparent",
    },
    {
      title: "Traditional South Indian Blends",
      subtitle: "GRANDMA'S RECIPES",
      description: "Slow-roasted spices blended to absolute perfection. Take your Sambar, Rasam, and Biryanis to another level with authentic village flavors.",
      badge: "Stone-Ground Flavor Profiles",
      image: "https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80&w=1200",
      cta: "Browse Blends",
      link: "/shop?category=blends",
      color: "from-brand-orange-950/80 via-slate-900/60 to-transparent",
    },
    {
      title: "Whole Spices from Sourced Farms",
      subtitle: "MALABAR & CARDAMOM HILLS",
      description: "Fresh premium green cardamoms and bold black peppers selected for culinary experts who demand intense taste and aromatic depth.",
      badge: "Western Ghats Handpicked",
      image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&q=80&w=1200",
      cta: "Shop Whole Spices",
      link: "/shop?category=whole",
      color: "from-brand-yellow-950/80 via-slate-900/60 to-transparent",
    }
  ];

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Filter bestseller products
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);

  const categories = [
    {
      id: 'powders',
      name: "Spice Powders",
      tamilName: "தனி மசாலா",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=300",
      count: "3 Items",
      color: "border-brand-green-200 hover:border-brand-green-500",
    },
    {
      id: 'blends',
      name: "Masala Blends",
      tamilName: "கூட்டு மசாலா",
      image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&q=80&w=300",
      count: "3 Items",
      color: "border-brand-orange-200 hover:border-brand-orange-500",
    },
    {
      id: 'whole',
      name: "Whole Spices",
      tamilName: "முழு மசாலா",
      image: "https://images.unsplash.com/photo-1508737027454-e6454ef45afd?auto=format&fit=crop&q=80&w=300",
      count: "3 Items",
      color: "border-brand-yellow-200 hover:border-brand-yellow-500",
    }
  ];

  const testimonials = [
    {
      name: "Meenakshi Sundaram",
      location: "Madurai, TN",
      rating: 5,
      comment: "The aroma of Pasumai's Sambar Powder took me back to my childhood. There is no artificial coloring or weird residue. It tastes 100% home-cooked!",
      avatar: "M",
    },
    {
      name: "Rohan Sharma",
      location: "Bengaluru, KA",
      rating: 5,
      comment: "Extremely pleased with the organic turmeric. The yellow shade is deep and natural. Delivery was fast and eco-friendly packing is a major plus.",
      avatar: "R",
    },
    {
      name: "Anjali Menon",
      location: "Kochi, KL",
      rating: 5,
      comment: "Their Cardamoms are big, green and highly aromatic. Excellent premium quality which is hard to find in local supermarkets.",
      avatar: "A",
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Hero Slider */}
      <section className="relative h-[550px] w-full overflow-hidden bg-slate-900">
        
        {/* Slides */}
        {slides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover object-center"
            />
            {/* Overlay Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} w-full h-full`} />

            {/* Slide Content */}
            <div className="absolute inset-y-0 left-0 flex items-center px-4 sm:px-8 md:px-16 lg:px-24 max-w-2xl text-white">
              <div className="space-y-4 animate-slide-up">
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-orange-600 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="h-3 w-3 fill-current" /> {slide.badge}
                </span>
                <p className="text-sm font-bold tracking-widest text-brand-yellow-400 uppercase">
                  {slide.subtitle}
                </p>
                <h1 className="text-3xl font-extrabold sm:text-5xl tracking-tight leading-tight">
                  {slide.title}
                </h1>
                <p className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
                  {slide.description}
                </p>
                <div className="pt-4">
                  <Link
                    to={slide.link}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-green-600 px-6 py-3.5 text-sm font-bold text-white hover:bg-brand-green-500 shadow-lg shadow-brand-green-900/50 hover:shadow-xl transition-all duration-300 hover:translate-x-1"
                  >
                    <span>{slide.cta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Controls */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 hover:bg-white/40 border border-white/20 text-white backdrop-blur-sm transition-all"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 hover:bg-white/40 border border-white/20 text-white backdrop-blur-sm transition-all"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-brand-green-500' : 'w-2.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600">Categories</span>
          <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">Traditional Spice Segments</h2>
          <div className="mx-auto h-1 w-12 rounded-full bg-brand-orange-500" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className={`group flex items-center gap-4 rounded-2xl border p-4 bg-white shadow-sm transition-all duration-300 hover:shadow-md ${cat.color}`}
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex-grow">
                <h3 className="text-base font-bold text-slate-800 group-hover:text-brand-green-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-brand-green-600 font-semibold">{cat.tamilName}</p>
                <span className="text-[10px] text-slate-400 font-medium">{cat.count}</span>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-slate-400 group-hover:bg-brand-green-50 group-hover:text-brand-green-600 transition-all">
                <ChevronRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending / Bestsellers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between border-b border-slate-100 pb-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600">Trending Now</span>
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl mt-1">Our Popular Bestsellers</h2>
          </div>
          <Link
            to="/shop"
            className="flex items-center gap-1 text-sm font-bold text-brand-green-700 hover:text-brand-green-600 hover:underline group shrink-0"
          >
            <span>See All Products</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {bestsellers.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      </section>

      {/* Farm Sourcing Banner Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-slate-900 text-white relative">
          {/* Background image */}
          <div className="absolute inset-0 opacity-20">
            <img
              src="https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&q=80&w=1200"
              alt="Farm fields"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="relative px-6 py-16 sm:px-12 sm:py-20 lg:px-16 flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-green-600 text-white">
                <Leaf className="h-5 w-5 fill-current" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Sourced from the soil of Western Ghats
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                By purchasing our products, you support sustainable organic agricultural practices in Pollachi and adjacent Western Ghat valleys. We pay direct fair trade premiums to farmers, ensuring quality spices and better livelihoods.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <div className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-semibold">
                  <Shield className="h-4 w-4 text-brand-green-400" />
                  <span>Lab Tested Purity</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/10 px-3 py-1.5 text-xs font-semibold">
                  <Award className="h-4 w-4 text-brand-orange-400" />
                  <span>FSSAI Certified</span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-yellow-500 hover:bg-brand-yellow-400 text-slate-900 px-6 py-3.5 font-bold shadow-lg shadow-brand-yellow-500/20 hover:shadow-xl hover:shadow-brand-yellow-500/30 transition-all hover:scale-102 active:scale-98"
              >
                <span>Browse Spice Shop</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-green-600">Reviews</span>
          <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">What Our Spiced Kitchens Say</h2>
          <div className="mx-auto h-1 w-12 rounded-full bg-brand-orange-500" />
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                {/* Rating */}
                <div className="flex items-center gap-0.5 text-brand-yellow-500 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm italic leading-relaxed">
                  "{t.comment}"
                </p>
              </div>

              {/* Customer Author */}
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-orange-100 text-brand-orange-700 font-extrabold">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 leading-none">{t.name}</h4>
                  <span className="text-[11px] text-slate-400 mt-1 block">{t.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
