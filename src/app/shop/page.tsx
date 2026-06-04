'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart, Product } from '@/context/CartContext';
import {
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Check,
  Star,
  Quote,
  ArrowRight,
  ShieldCheck,
  Zap,
  Leaf,
  Award,
  ChevronLeft,
  ChevronRight,
  TrendingDown,
  Microscope
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function ShopPageContent() {
  const { addToCart } = useCart();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeConcern, setActiveConcern] = useState('All');
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);

  const products: Product[] = [
    {
      id: 'arthraid-oil',
      name: 'Arthraid Pain Relief Oil',
      price: 486.00,
      originalPrice: 608.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCTe9eJFFn9bTAta7GYkPo0q7rOb0vVPYOF9Dko17c1xTrERMAk89rEPOYMdxUzbeoH2AfXcuPdzd0eTRUSn8444TZoIK7TxgmndGYsiaMWPcp4147jFe7Z1Lal3pu4HAITuIbn1GEbMoPAdT9c3dTSy3cVFKufdGX_C3ywIpATi60aS3j107ovJDwvWEYpu0m4pIAHLNVJdXCvwRsNOpTwZzy8WEJYM1JHCX7TQWLkagI37LqVKW8YB5CuGqq59_xOeyumPxRGTY',
      category: 'Preventive Care',
      description: 'A therapeutic oil formulation containing 90% cold-pressed Hemp Seed Oil with wintergreen Gandhapura (5.5%), pine tree Chida (2%), eucalyptus Nilgiri (1%), Clove, Cinnamon, and Peppermint for deep joint pain relief.'
    },
    {
      id: 'eze-gel',
      name: 'Eze Pain Relief Gel',
      price: 149.00,
      originalPrice: 186.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD34d5LMApvnUkCTvTP7HIetr7D75GM3EubnuPJyEhZMVsRG6uUrvzSjBMM0Gm9lOSSg12I2ZOFiqzHmpqVdQIgzo5wZqXTETTx83Pqfn5YLEX5cBuj_fttMAFiZRZgVop5f15zg2ASqs2HLP0-IjitDg31a8iyNfJJ2wcJj5bK-TtlIx6fuT6eNBg3jkeAhQY8H8Jsx0ktiOzSY8imH3Wd1Xi6z5Rlj6LPJAaI08nhw7UE8nOBoecL2f8CUVYDjmqrn386exV2P1Y',
      category: 'Reactive Care',
      description: 'Fast-acting topical relief gel for acute muscle soreness, joint stiffness, and localized inflammation, formulated with Ayurvedic active Camphor, Menthol, and Wintergreen Oil.'
    },
    {
      id: 'mgt-capsules',
      name: 'MGT PLUS Capsules',
      price: 276.00,
      originalPrice: 389.00,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrTFKQi94DPlbRrlLIpAKpBymfNSnvrR9ZfkVaQUqnY2Zmz7HSVAmbS5SHq_cjCm58JFnfjo9FG6xxKw5NybQoy3bJOMhf8MxNmdZ3uCSzpT8sJ-UghjT1SimmAfWqsZ5-6viGlIlNh0Gfun-TQu0B8pG5PreKrOHuyn32RHI2pvltBX3iK2gLejffn4XooRjJX7-rxr1Jny0Q_DwhkjscUxKq78w1LhMxUfM90v_SIAYMt5Hd3vP1z87xTC3rleil2IcqYn3Hho4',
      category: 'Supplements',
      description: 'Daily neuromuscular health softgels packed with bioavailable Magnesium Glycinate, Tocotrienol (Vitamin E), L-Carnitine L-Tartrate, and Vitamin B12.'
    }
  ];

  const reviews = [
    {
      initials: 'PS',
      name: 'Priya Sharma',
      role: 'Verified Athlete',
      text: '"Since I started using the spray bottle of Arthraid Oil, I’m finally able to sleep through the night without knee ache."'
    },
    {
      initials: 'NR',
      name: 'Nidhi R.',
      role: '@theglowedit',
      text: '"Eze Pain Relief Gel worked within minutes after my workout the stiffness in my shoulders almost vanished."'
    },
    {
      initials: 'AW',
      name: 'Ananya W.',
      role: 'Software Engineer',
      text: '"After a month of taking MGT Softgel Capsules, my muscle cramps stopped and I feel more energetic."'
    }
  ];

  // Filtering products
  const filteredProducts = products.filter(product => {
    const categoryMatch = activeCategory === 'All' || product.category === activeCategory;
    
    let concernMatch = true;
    if (activeConcern !== 'All') {
      if (activeConcern === 'Pain Relief') {
        concernMatch = product.id === 'arthraid-oil' || product.id === 'eze-gel';
      } else if (activeConcern === 'Recovery') {
        concernMatch = product.id === 'eze-gel' || product.id === 'mgt-capsules';
      } else if (activeConcern === 'Sleep') {
        concernMatch = product.id === 'arthraid-oil';
      }
    }

    let searchMatch = true;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      searchMatch = product.name.toLowerCase().includes(q) || 
                    product.description.toLowerCase().includes(q) || 
                    product.category.toLowerCase().includes(q);
    }

    return categoryMatch && concernMatch && searchMatch;
  });

  return (
    <main className="flex-grow">
      
      {/* Page Header */}
      <section className="relative py-24 md:py-32 overflow-hidden mt-20 bg-slate-deep">
        <div className="absolute inset-0 z-0">
          <img
            alt="Shop Banner"
            className="w-full h-full object-cover opacity-30"
            src="/images/shop_banner.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-deep/90 via-slate-deep/50 to-transparent"></div>
        </div>
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop relative z-10">
          <span className="font-mono-labs text-xs text-success-teal mb-4 block uppercase tracking-widest font-semibold">
            Medical Boutique Wellness
          </span>
          <h1 className="font-hanken text-4xl md:text-display-lg text-pure-white max-w-2xl mb-6 uppercase tracking-tight font-bold">
            Precision Formulated <span className="text-success-teal text-glow">Relief.</span>
          </h1>
          <p className="font-inter text-body-lg text-medical-gray-dark/85 max-w-xl leading-relaxed">
            Bridging the gap between pharmaceutical science and plant-based healing. Advanced recovery for the modern high-performance lifestyle.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-surface-container-low sticky top-16 md:top-20 z-30 border-b border-medical-gray-dark/60 backdrop-blur-md">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Category tabs */}
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar py-1">
            {['All', 'Reactive Care', 'Preventive Care', 'Supplements'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-6 py-2 rounded-full font-cta-label text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 ${
                  activeCategory === cat
                    ? 'bg-secondary text-pure-white shadow-sm'
                    : 'bg-medical-gray-dark text-on-surface-variant hover:bg-outline-variant/30'
                }`}
              >
                {cat === 'All' ? 'All Products' : cat}
              </button>
            ))}
          </div>

          {/* Concern Dropdown */}
          <div className="flex items-center gap-3">
            <span className="font-mono-labs text-xs text-outline uppercase tracking-wider font-semibold">Concern:</span>
            <select
              value={activeConcern}
              onChange={(e) => setActiveConcern(e.target.value)}
              className="bg-transparent border-none font-inter text-sm text-secondary py-1 pr-8 cursor-pointer font-bold focus:ring-0 focus:outline-none"
            >
              <option value="All">All Concerns</option>
              <option value="Pain Relief">Pain Relief</option>
              <option value="Sleep">Sleep Better</option>
              <option value="Recovery">Recover Faster</option>
            </select>
          </div>

        </div>
      </section>

      {/* Product Catalog Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          {searchQuery && (
            <div className="mb-8 p-4 bg-medical-gray rounded-lg border border-medical-gray-dark flex justify-between items-center">
              <p className="text-sm text-slate-deep">
                Showing results for &ldquo;<span className="font-bold text-primary">{searchQuery}</span>&rdquo;
              </p>
              <Link href="/shop" className="text-xs text-primary hover:text-secondary uppercase tracking-widest font-cta-label font-bold">
                Clear Search
              </Link>
            </div>
          )}
          
          <AnimatePresence mode="popLayout">
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 text-center"
              >
                <p className="text-on-surface-variant text-lg">No formulations match the selected criteria.</p>
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setActiveConcern('All');
                  }}
                  className="mt-4 px-6 py-2 bg-secondary text-white rounded font-cta-label text-xs uppercase"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter"
              >
                {filteredProducts.map((product) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    key={product.id}
                    className="group product-card-hover flex flex-col bg-pure-white border border-medical-gray-dark overflow-hidden shadow-sm hover:shadow-xl rounded-lg"
                  >
                    <div className="relative aspect-square overflow-hidden bg-medical-gray">
                      <img
                        alt={product.name}
                        className="product-image-container w-full h-full object-cover"
                        src={product.image}
                      />
                      
                      {/* Badge styling based on products */}
                      <span className="absolute top-4 left-4 bg-tertiary text-pure-white font-mono-labs text-[9px] px-3 py-1 uppercase rounded-sm font-semibold tracking-wider">
                        {product.id === 'arthraid-oil'
                          ? 'Save 20%'
                          : product.id === 'eze-gel'
                          ? 'Doctor Recommended'
                          : 'Premium Plus'}
                      </span>
                      
                      <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform bg-primary/95 backdrop-blur-sm flex justify-center">
                        <Link
                          href={`/products/${product.id}`}
                          className="w-full text-center text-pure-white font-cta-label text-xs uppercase tracking-wider py-2 font-bold hover:underline"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>

                    <div className="p-8 flex flex-col flex-grow">
                      <span className="font-mono-labs text-[10px] text-outline mb-2 uppercase tracking-wider font-semibold">
                        {product.category}
                      </span>
                      <Link href={`/products/${product.id}`}>
                        <h3 className="font-hanken text-lg md:text-xl font-bold mb-3 text-on-surface hover:text-primary transition-colors line-clamp-1">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="font-inter text-sm text-on-surface-variant mb-6 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                      
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="font-mono-labs text-[10px] text-outline line-through">
                            Rs. {product.originalPrice?.toFixed(2)}
                          </span>
                          <span className="font-hanken text-lg font-bold text-secondary">
                            Rs. {product.price.toFixed(2)}
                          </span>
                        </div>
                        <button
                          onClick={() => addToCart(product)}
                          className="bg-secondary text-pure-white p-3.5 rounded-lg hover:bg-primary transition-colors hover:scale-105 active:scale-95 shadow"
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </section>

      {/* Scientific Credentials Panel */}
      <section className="py-24 bg-medical-gray border-y border-medical-gray-dark">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <span className="font-mono-labs text-xs text-primary mb-4 block uppercase tracking-widest font-semibold">Our Standards</span>
              <h2 className="font-hanken text-3xl md:text-headline-xl text-on-surface mb-8 uppercase tracking-tight font-bold">
                Healing Powered by Plants, Perfected by Science
              </h2>
              <p className="font-inter text-body-lg text-on-surface-variant mb-12 leading-relaxed">
                Harnessing plant-based power and dermatology-backed innovation for fast, visible results that don't compromise on safety.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col gap-3">
                  <Leaf className="text-secondary w-8 h-8" />
                  <h4 className="font-hanken text-md font-bold text-slate-deep">Plant-powered</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Pure botanical extracts for natural synergy.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <Microscope className="text-secondary w-8 h-8" />
                  <h4 className="font-hanken text-md font-bold text-slate-deep">Science backed</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Tested formulas for measurable relief.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <Zap className="text-secondary w-8 h-8" />
                  <h4 className="font-hanken text-md font-bold text-slate-deep">Fast Relief</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Visible results in minutes, not hours.</p>
                </div>
                <div className="flex flex-col gap-3">
                  <ShieldCheck className="text-secondary w-8 h-8" />
                  <h4 className="font-hanken text-md font-bold text-slate-deep">Doctor approved</h4>
                  <p className="text-sm text-on-surface-variant leading-relaxed">Clinically recommended for daily usage.</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-slate-deep p-4 rounded-xl shadow-2xl overflow-hidden border border-slate-muted">
                <img
                  alt="Pharmaceutical Science"
                  className="w-full h-auto rounded-lg"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrTFKQi94DPlbRrlLIpAKpBymfNSnvrR9ZfkVaQUqnY2Zmz7HSVAmbS5SHq_cjCm58JFnfjo9FG6xxKw5NybQoy3bJOMhf8MxNmdZ3uCSzpT8sJ-UghjT1SimmAfWqsZ5-6viGlIlNh0Gfun-TQu0B8pG5PreKrOHuyn32RHI2pvltBX3iK2gLejffn4XooRjJX7-rxr1Jny0Q_DwhkjscUxKq78w1LhMxUfM90v_SIAYMt5Hd3vP1z87xTC3rleil2IcqYn3Hho4"
                />
              </div>
              
              {/* Floating Vegan Card */}
              <div className="absolute -bottom-6 -left-6 bg-pure-white p-6 shadow-2xl border border-medical-gray-dark max-w-[240px] rounded-xl hidden lg:block">
                <div className="flex items-center gap-4 mb-3">
                  <div className="bg-primary/10 p-2.5 rounded-full text-primary">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-mono-labs text-[9px] uppercase text-outline tracking-wider font-semibold">Verified</p>
                    <p className="font-hanken text-sm font-bold text-slate-deep">100% Vegan</p>
                  </div>
                </div>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">All products are cruelty-free and dermatologically tested.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Reviews Slider Section */}
      <section className="py-24 bg-pure-white overflow-hidden">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-mono-labs text-xs text-primary mb-2 block uppercase tracking-widest font-semibold">The Proof</span>
              <h2 className="font-hanken text-3xl md:text-headline-xl text-on-surface uppercase tracking-tight font-bold">
                Stories of Relief
              </h2>
            </div>
            
            {/* Control arrows */}
            <div className="flex gap-4">
              <button
                onClick={() => setActiveReviewIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1))}
                className="w-12 h-12 rounded-full border border-medical-gray-dark flex items-center justify-center hover:bg-medical-gray active:scale-90 transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 text-secondary" />
              </button>
              <button
                onClick={() => setActiveReviewIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1))}
                className="w-12 h-12 rounded-full border border-medical-gray-dark flex items-center justify-center hover:bg-medical-gray active:scale-90 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 text-secondary" />
              </button>
            </div>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReviewIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-medical-gray p-8 md:p-12 rounded-xl relative max-w-3xl border border-medical-gray-dark"
              >
                <Quote className="text-success-teal/20 w-16 h-16 absolute top-6 right-8 pointer-events-none" />
                <p className="font-inter text-md md:text-lg text-on-surface mb-8 italic leading-relaxed">
                  {reviews[activeReviewIndex].text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-medical-gray-dark flex items-center justify-center font-bold text-secondary text-sm">
                    {reviews[activeReviewIndex].initials}
                  </div>
                  <div>
                    <p className="font-hanken text-sm font-bold text-on-surface">{reviews[activeReviewIndex].name}</p>
                    <p className="font-mono-labs text-[10px] text-outline uppercase tracking-wider">{reviews[activeReviewIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-secondary py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -left-24 w-64 h-64 border-[40px] border-pure-white rounded-full"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 border-[60px] border-pure-white rounded-full"></div>
        </div>
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-hanken text-3xl md:text-headline-xl text-pure-white mb-6 uppercase tracking-tight font-bold">
            Join the Wellness Wisdom
          </h2>
          <p className="font-inter text-body-lg text-secondary-fixed mb-10 leading-relaxed opacity-95">
            Receive exclusive scientific insights, plant-based recovery tips, and early access to new clinical formulations.
          </p>
          
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              className="flex-grow bg-pure-white/10 border-b border-pure-white/30 text-pure-white placeholder:text-pure-white/60 focus:border-pure-white focus:outline-none focus:ring-0 px-4 py-3.5 rounded-t-sm"
              placeholder="Your professional email"
              type="email"
              required
            />
            <button
              type="submit"
              className="bg-pure-white text-secondary px-8 py-3.5 font-cta-label text-xs uppercase tracking-widest hover:bg-primary-fixed hover:text-primary transition-all font-bold cursor-pointer active:scale-95 rounded-sm"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-background text-on-surface">Loading shop catalog...</div>}>
      <ShopPageContent />
    </Suspense>
  );
}
