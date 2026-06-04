'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart, Product } from '@/context/CartContext';
import {
  Leaf,
  Microscope,
  Zap,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
  CheckCircle2,
  TrendingUp,
  Play,
  Quote,
  ChevronDown
} from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

export default function HomePage() {
  const { addToCart } = useCart();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Defining the core products based on data schemas
  const arthraidProduct: Product = {
    id: 'arthraid-oil',
    name: 'Arthraid Pain Relief Oil',
    price: 486.00,
    originalPrice: 608.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCTe9eJFFn9bTAta7GYkPo0q7rOb0vVPYOF9Dko17c1xTrERMAk89rEPOYMdxUzbeoH2AfXcuPdzd0eTRUSn8444TZoIK7TxgmndGYsiaMWPcp4147jFe7Z1Lal3pu4HAITuIbn1GEbMoPAdT9c3dTSy3cVFKufdGX_C3ywIpATi60aS3j107ovJDwvWEYpu0m4pIAHLNVJdXCvwRsNOpTwZzy8WEJYM1JHCX7TQWLkagI37LqVKW8YB5CuGqq59_xOeyumPxRGTY',
    category: 'Preventive Care',
    description: 'A scientifically formulated therapeutic oil containing 90% Hemp Seed Oil blended with wintergreen Gandhapura (5.5%), pine tree Chida (2%), eucalyptus Nilgiri (1%), Clove, Cinnamon, and Peppermint for deep joint pain relief.'
  };

  const ezeGelProduct: Product = {
    id: 'eze-gel',
    name: 'Eze Pain Relief Gel',
    price: 149.00,
    originalPrice: 186.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD34d5LMApvnUkCTvTP7HIetr7D75GM3EubnuPJyEhZMVsRG6uUrvzSjBMM0Gm9lOSSg12I2ZOFiqzHmpqVdQIgzo5wZqXTETTx83Pqfn5YLEX5cBuj_fttMAFiZRZgVop5f15zg2ASqs2HLP0-IjitDg31a8iyNfJJ2wcJj5bK-TtlIx6fuT6eNBg3jkeAhQY8H8Jsx0ktiOzSY8imH3Wd1Xi6z5Rlj6LPJAaI08nhw7UE8nOBoecL2f8CUVYDjmqrn386exV2P1Y',
    category: 'Reactive Care',
    description: 'The fastest-acting topical gel for immediate relief from acute muscle soreness, stiffness, and localized inflammation, formulated with Ayurvedic active Camphor, Menthol, and Wintergreen Oil.'
  };

  const mgtProduct: Product = {
    id: 'mgt-capsules',
    name: 'MGT PLUS Capsules',
    price: 276.00,
    originalPrice: 389.00,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrTFKQi94DPlbRrlLIpAKpBymfNSnvrR9ZfkVaQUqnY2Zmz7HSVAmbS5SHq_cjCm58JFnfjo9FG6xxKw5NybQoy3bJOMhf8MxNmdZ3uCSzpT8sJ-UghjT1SimmAfWqsZ5-6viGlIlNh0Gfun-TQu0B8pG5PreKrOHuyn32RHI2pvltBX3iK2gLejffn4XooRjJX7-rxr1Jny0Q_DwhkjscUxKq78w1LhMxUfM90v_SIAYMt5Hd3vP1z87xTC3rleil2IcqYn3Hho4',
    category: 'Supplements',
    description: 'Daily neuromuscular health softgels packed with bioavailable Magnesium Glycinate, Tocotrienol (Vitamin E), L-Carnitine L-Tartrate, and Vitamin B12.'
  };

  // GSAP scroll trigger or entry animations
  useEffect(() => {
    if (heroRef.current && titleRef.current) {
      gsap.fromTo(
        titleRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power3.out' }
      );
    }
  }, []);

  const valueProps = [
    {
      icon: Leaf,
      title: 'Plant Powered',
      desc: 'Pure botanical extracts harvested with pharmaceutical precision.',
    },
    {
      icon: Microscope,
      title: 'Science Backed',
      desc: 'Formulas rigorously tested in clinical environments for efficacy.',
    },
    {
      icon: Zap,
      title: 'Fast Relief',
      desc: 'Designed for deep absorption and near-instant recovery.',
    },
    {
      icon: ShieldCheck,
      title: 'Doctor Approved',
      desc: 'Trusted by leading healthcare practitioners nationwide.',
    },
  ];

  const journalArticles = [
    {
      id: 'hemp-senior-wellness',
      tag: 'Natural Relief',
      date: 'February 18, 2025',
      title: 'Hemp Oil for Senior Wellness',
      desc: 'Discover how botanical nutrients support heart health and provide natural relief for aging bodies.',
      img: 'https://lh3.googleusercontent.com/aida/AP1WRLsvyCpGO-uV1FygUi1p_o2bnDUT-erW03MKbfz8-VHtD5VhKLko532CoDKqIAFItziPDe_8hJVfJ24WzjdLH3Nhs8-NV5evft2hFxcLndU1cWh5p-YdNnDXRQU5TYvspAg9aLBxhBIpz3HWwVRf3FaLUWRer9w-v_rw1MOde6iZDi0L8VrEGRC2xCyaL5f6Lj3T-S7_Am_jCzHRpHzAXhr6GGqVC7tlL7DB9_SdiG-ECgGhZQrUlSF-fDk',
    },
    {
      id: 'desk-related-pain',
      tag: 'Office Ergonomics',
      date: 'February 17, 2025',
      title: 'Hemp Oil for Desk Pain',
      desc: 'Solutions for neck kinks, elevated shoulders, and lower back pain caused by modern remote work.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOBg8nIr1tZlO9FVm4LvM-WNYzvSsaBccMeHlhbWTMMFnXYUR3FVDjpNtI7rLnwNK2paJ066452xz3Gh5VO0TGPdSyQRSMdiIIVpiUAR5bWvGN5nGGfed7GA40ZYaHK2INDvlLt4GIRn6MuUnff3XqpEat5yY1Hbh3t9jfWWQbO_gZvbGErr_yAxWs8PqE7SZ4Uhq511WhA_rCdUa8KfAYOH9PJU1ud43Njx5rQ430144Q-xR4o3h1cg3oIdhyTu0uPFGVVst73cE',
    },
    {
      id: 'mgt-absorption',
      tag: 'Supplements',
      date: 'February 15, 2025',
      title: 'Science of MGT Absorption',
      desc: 'Why softgel technology remains the superior delivery method for fat-soluble vitamins.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrTFKQi94DPlbRrlLIpAKpBymfNSnvrR9ZfkVaQUqnY2Zmz7HSVAmbS5SHq_cjCm58JFnfjo9FG6xxKw5NybQoy3bJOMhf8MxNmdZ3uCSzpT8sJ-UghjT1SimmAfWqsZ5-6viGlIlNh0Gfun-TQu0B8pG5PreKrOHuyn32RHI2pvltBX3iK2gLejffn4XooRjJX7-rxr1Jny0Q_DwhkjscUxKq78w1LhMxUfM90v_SIAYMt5Hd3vP1z87xTC3rleil2IcqYn3Hho4',
    },
  ];

  return (
    <main className="flex-grow">
      
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen w-full flex items-center overflow-hidden bg-slate-deep"
      >
        <div className="absolute inset-0 z-0">
          <img
            alt="Hero"
            className="w-full h-full object-cover opacity-60"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOBg8nIr1tZlO9FVm4LvM-WNYzvSsaBccMeHlhbWTMMFnXYUR3FVDjpNtI7rLnwNK2paJ066452xz3Gh5VO0TGPdSyQRSMdiIIVpiUAR5bWvGN5nGGfed7GA40ZYaHK2INDvlLt4GIRn6MuUnff3XqpEat5yY1Hbh3t9jfWWQbO_gZvbGErr_yAxWs8PqE7SZ4Uhq511WhA_rCdUa8KfAYOH9PJU1ud43Njx5rQ430144Q-xR4o3h1cg3oIdhyTu0uPFGVVst73cE"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-deep/90 via-slate-deep/50 to-transparent"></div>
        </div>

        <div className="relative z-10 px-6 md:px-margin-desktop max-w-4xl pt-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 bg-primary/20 backdrop-blur-md border border-primary/30 rounded-full mb-6"
          >
            <p className="font-mono-labs text-[11px] text-primary-fixed uppercase tracking-widest font-semibold">
              Premium Botanical Healthcare
            </p>
          </motion.div>

          <h1
            ref={titleRef}
            className="font-hanken text-4xl sm:text-5xl md:text-display-lg text-white mb-8 leading-tight tracking-tight uppercase"
          >
            <div>Healing Powered By Plants,</div>
            <div className="text-success-teal text-glow">Perfected By Science</div>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.9 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="font-inter text-body-lg text-medical-gray/90 mb-10 max-w-xl leading-relaxed"
          >
            Harnessing plant-based power and dermatology-backed innovation for fast, visible results. Experience the new standard in medical wellness.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/shop"
              className="px-10 py-4 bg-secondary text-white font-cta-label text-xs uppercase tracking-widest rounded-lg hover:bg-primary transition-all active:scale-95 shadow-xl hover:shadow-primary/20 flex items-center gap-2"
            >
              Explore Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/journal"
              className="px-10 py-4 border border-white text-white font-cta-label text-xs uppercase tracking-widest rounded-lg hover:bg-white/10 transition-all"
            >
              Our Science
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-60">
          <span className="font-mono-labs text-[10px] text-white uppercase tracking-widest">Scroll to Explore</span>
          <ChevronDown className="w-4 h-4 text-white" />
        </div>
      </section>

      {/* Value Props Section */}
      <section className="py-24 bg-white border-b border-medical-gray-dark">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, i) => (
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                key={prop.title}
                className="p-8 flex flex-col items-center text-center group bg-medical-gray/30 hover:bg-medical-gray rounded-lg border border-medical-gray-dark/50 hover:border-medical-gray-dark transition-all duration-300"
              >
                <div className="w-16 h-16 bg-medical-gray-dark/50 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-container transition-colors duration-500">
                  <prop.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="font-hanken text-lg font-semibold mb-3 text-slate-deep">{prop.title}</h3>
                <p className="font-inter text-sm text-on-surface-variant leading-relaxed">{prop.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid Products */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="font-mono-labs text-xs text-primary uppercase tracking-widest mb-2 block font-semibold">Featured Formulations</span>
              <h2 className="font-hanken text-3xl md:text-headline-xl text-slate-deep uppercase tracking-tight font-bold">
                Clinical Catalog
              </h2>
            </div>
            <Link
              href="/shop"
              className="group flex items-center gap-2 font-cta-label text-xs uppercase tracking-widest text-primary hover:text-secondary transition-colors"
            >
              View Entire Catalog
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            
            {/* Left Large Card: Arthraid Pain Relief Oil */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7 bg-pure-white rounded-xl border border-medical-gray-dark flex flex-col md:flex-row overflow-hidden group shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex-1 p-10 flex flex-col justify-between">
                <div>
                  <span className="font-mono-labs text-[10px] text-secondary font-bold uppercase tracking-widest mb-3 block">
                    {arthraidProduct.category.toUpperCase()}
                  </span>
                  <Link href="/products/arthraid-oil">
                    <h3 className="font-hanken text-2xl md:text-3xl text-slate-deep hover:text-primary transition-colors mb-4 font-bold">
                      {arthraidProduct.name}
                    </h3>
                  </Link>
                  <p className="font-inter text-sm text-on-surface-variant mb-6 leading-relaxed">
                    {arthraidProduct.description}
                  </p>
                  <div className="flex items-baseline gap-3 mb-8">
                    <span className="font-hanken text-2xl font-bold text-secondary">Rs. {arthraidProduct.price.toFixed(2)}</span>
                    <span className="text-sm text-on-surface-variant line-through opacity-50">
                      Rs. {arthraidProduct.originalPrice?.toFixed(2)}
                    </span>
                    <span className="bg-tertiary-container/30 text-tertiary px-2 py-0.5 rounded text-[10px] font-bold">
                      20% OFF
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => addToCart(arthraidProduct)}
                  className="w-full md:w-max px-8 py-3.5 bg-slate-deep text-white font-cta-label text-xs uppercase tracking-widest rounded hover:bg-primary transition-colors flex items-center justify-center gap-2 active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
              <div className="flex-1 min-h-[300px] relative overflow-hidden bg-medical-gray flex items-center justify-center">
                <img
                  alt={arthraidProduct.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  src={arthraidProduct.image}
                />
              </div>
            </motion.div>

            {/* Right Side Stack: Eze Gel & MGT Softgels */}
            <div className="lg:col-span-5 flex flex-col gap-gutter">
              
              {/* Eze Gel Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
                className="bg-pure-white rounded-xl border border-medical-gray-dark p-6 flex items-center justify-between group shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex-1 pr-4">
                  <span className="font-mono-labs text-[9px] text-secondary font-bold uppercase tracking-widest mb-1.5 block">
                    {ezeGelProduct.category.toUpperCase()}
                  </span>
                  <Link href="/products/eze-gel">
                    <h4 className="font-hanken text-lg text-slate-deep hover:text-primary transition-colors font-bold mb-2">
                      {ezeGelProduct.name}
                    </h4>
                  </Link>
                  <p className="text-secondary font-bold text-sm mb-4">Rs. {ezeGelProduct.price.toFixed(2)}</p>
                  <button
                    onClick={() => addToCart(ezeGelProduct)}
                    className="font-cta-label text-xs uppercase tracking-wider text-slate-deep hover:text-primary flex items-center gap-1.5 transition-colors font-bold active:scale-95"
                  >
                    Quick Add
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                <div className="w-1/3 aspect-square rounded-lg overflow-hidden bg-medical-gray flex-shrink-0 border border-medical-gray-dark">
                  <img
                    alt={ezeGelProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={ezeGelProduct.image}
                  />
                </div>
              </motion.div>

              {/* MGT Softgels Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-pure-white rounded-xl border border-medical-gray-dark p-6 flex items-center justify-between group shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex-1 pr-4">
                  <span className="font-mono-labs text-[9px] text-secondary font-bold uppercase tracking-widest mb-1.5 block">
                    {mgtProduct.category.toUpperCase()}
                  </span>
                  <Link href="/products/mgt-capsules">
                    <h4 className="font-hanken text-lg text-slate-deep hover:text-primary transition-colors font-bold mb-2">
                      {mgtProduct.name}
                    </h4>
                  </Link>
                  <p className="text-secondary font-bold text-sm mb-4">Rs. {mgtProduct.price.toFixed(2)}</p>
                  <button
                    onClick={() => addToCart(mgtProduct)}
                    className="font-cta-label text-xs uppercase tracking-wider text-slate-deep hover:text-primary flex items-center gap-1.5 transition-colors font-bold active:scale-95"
                  >
                    Quick Add
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
                <div className="w-1/3 aspect-square rounded-lg overflow-hidden bg-medical-gray flex-shrink-0 border border-medical-gray-dark">
                  <img
                    alt={mgtProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={mgtProduct.image}
                  />
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </section>

      {/* Trust & Testimonial Section */}
      <section className="py-24 bg-slate-deep text-white relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* Left Column - Reviews */}
            <div>
              <span className="font-mono-labs text-xs text-success-teal uppercase tracking-widest mb-4 block font-semibold">User Experience</span>
              <h2 className="font-hanken text-3xl md:text-headline-xl mb-12 uppercase tracking-tight font-bold">
                Stories of <span className="text-success-teal">Relief & Recovery</span>
              </h2>
              <div className="space-y-8">
                
                <div className="bg-slate-muted/20 p-8 rounded-lg border-l-4 border-success-teal backdrop-blur-sm">
                  <Quote className="w-8 h-8 text-success-teal/30 mb-4" />
                  <p className="font-inter text-md italic mb-6 text-medical-gray/90 leading-relaxed">
                    "Since I started using the spray bottle of Arthraid Oil, I’m finally able to sleep through the night without knee ache. Truly a life-changer."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-success-teal/20 flex items-center justify-center font-bold text-success-teal text-sm">
                      PS
                    </div>
                    <div>
                      <h4 className="font-hanken text-sm font-semibold">Priya Sharma</h4>
                      <p className="font-mono-labs text-[9px] text-medical-gray-dark/50 uppercase tracking-wider">Verified Athlete</p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-muted/20 p-8 rounded-lg border-l-4 border-success-teal backdrop-blur-sm">
                  <Quote className="w-8 h-8 text-success-teal/30 mb-4" />
                  <p className="font-inter text-md italic mb-6 text-medical-gray/90 leading-relaxed">
                    "Eze Pain Relief Gel worked within minutes after my workout. The stiffness in my shoulders almost vanished. I recommend it to everyone."
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-success-teal/20 flex items-center justify-center font-bold text-success-teal text-sm">
                      NR
                    </div>
                    <div>
                      <h4 className="font-hanken text-sm font-semibold">Nidhi R.</h4>
                      <p className="font-mono-labs text-[9px] text-medical-gray-dark/50 uppercase tracking-wider">Verified User</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column - Clincal Advantages panel */}
            <div className="relative">
              <div className="absolute -inset-10 bg-success-teal/10 blur-[120px] rounded-full pointer-events-none"></div>
              <div className="relative z-10 bg-pure-white/95 backdrop-blur-md p-10 md:p-12 rounded-xl text-slate-deep border border-white/20 shadow-2xl">
                <h3 className="font-hanken text-2xl md:text-3xl mb-8 font-bold text-primary">The Trucare Advantage</h3>
                <ul className="space-y-6">
                  
                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-hanken text-md font-semibold text-slate-deep">Pure Hemp Seed Extractions</p>
                      <p className="font-inter text-sm text-on-surface-variant">Cold-pressed for maximum cannabinoid retention.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-hanken text-md font-semibold text-slate-deep">Rapid Dermal Absorption</p>
                      <p className="font-inter text-sm text-on-surface-variant">Non-greasy formulas that penetrate deep into muscles.</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <CheckCircle2 className="text-primary w-5 h-5 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-hanken text-md font-semibold text-slate-deep">Scientifically Balanced pH</p>
                      <p className="font-inter text-sm text-on-surface-variant">Ensuring total skin compatibility and comfort.</p>
                    </div>
                  </li>

                </ul>

                <div className="mt-10 pt-8 border-t border-medical-gray-dark flex flex-col gap-4">
                  <span className="font-mono-labs text-[10px] text-outline uppercase tracking-wider font-semibold">Available Retail Channels</span>
                  <div className="flex gap-6 items-center text-slate-deep/50 text-sm font-bold tracking-widest">
                    <span>AMAZON</span>
                    <span>1MG</span>
                    <span>JIOMART</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Wellness Wisdom / Blog Section */}
      <section className="py-24 bg-background">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="text-center mb-16">
            <span className="font-mono-labs text-xs text-primary uppercase tracking-widest mb-2 block font-semibold">Medical Journal</span>
            <h2 className="font-hanken text-3xl md:text-headline-xl text-slate-deep uppercase tracking-tight font-bold">Wellness Wisdom</h2>
            <p className="font-inter text-body-lg text-on-surface-variant max-w-xl mx-auto mt-3">
              Scientific insights into botanical health and modern recovery strategies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {journalArticles.map((article, i) => (
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                key={article.id}
                className="bg-pure-white rounded-lg border border-medical-gray-dark overflow-hidden group hover:shadow-lg transition-all duration-300 flex flex-col h-full"
              >
                <div className="aspect-[16/10] relative overflow-hidden bg-medical-gray">
                  <img
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={article.img}
                  />
                  <div className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 rounded-sm text-[9px] font-mono-labs font-bold uppercase tracking-wider">
                    {article.tag}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <p className="font-mono-labs text-[10px] text-outline mb-3 uppercase tracking-wider">{article.date}</p>
                  <h3 className="font-hanken text-xl text-slate-deep group-hover:text-primary transition-colors font-bold mb-3 leading-snug">
                    {article.title}
                  </h3>
                  <p className="font-inter text-sm text-on-surface-variant leading-relaxed mb-6 opacity-90 line-clamp-3">
                    {article.desc}
                  </p>
                  <Link
                    href="/journal"
                    className="font-cta-label text-xs text-primary uppercase inline-flex items-center gap-2 group/link tracking-wider font-bold mt-auto"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/journal"
              className="inline-block px-10 py-4 border-2 border-primary text-primary font-cta-label text-xs uppercase tracking-widest rounded-lg hover:bg-primary hover:text-white transition-all font-bold"
            >
              Browse All Articles
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
