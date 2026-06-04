'use client';

import * as React from 'react';
import Link from 'next/link';
import { useCart, Product } from '@/context/CartContext';
import {
  ShieldCheck,
  Microscope,
  Target,
  Leaf,
  Activity,
  Star,
  Quote,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Catalog metadata
const productsCatalog: Record<string, Product & {
  tagline: string;
  badge: string;
  advantages: { title: string; desc: string; icon: any }[];
  steps: { title: string; desc: string }[];
  reviews: { name: string; text: string; role: string }[];
  secondaryImage: string;
}> = {
  'arthraid-oil': {
    id: 'arthraid-oil',
    name: 'Arthraid Pain Relief Oil',
    price: 486.00,
    originalPrice: 608.00,
    category: 'Preventive Care',
    description: 'A scientifically formulated therapeutic oil containing 90% cold-pressed Hemp Seed Oil blended with wintergreen Gandhapura (5.5%), pine tree Chida (2%), eucalyptus Nilgiri (1%), and a soothing matrix of Clove, Cinnamon, and Peppermint. Designed for deep-tissue penetration, rapid dermal absorption, and long-lasting relief from chronic joint stiffness and muscle soreness.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCTe9eJFFn9bTAta7GYkPo0q7rOb0vVPYOF9Dko17c1xTrERMAk89rEPOYMdxUzbeoH2AfXcuPdzd0eTRUSn8444TZoIK7TxgmndGYsiaMWPcp4147jFe7Z1Lal3pu4HAITuIbn1GEbMoPAdT9c3dTSy3cVFKufdGX_C3ywIpATi60aS3j107ovJDwvWEYpu0m4pIAHLNVJdXCvwRsNOpTwZzy8WEJYM1JHCX7TQWLkagI37LqVKW8YB5CuGqq59_xOeyumPxRGTY',
    tagline: '90% Cold-pressed Hemp Seed Oil + Gandhapura (5.5%) + Chida (2%) + Nilgiri (1%)',
    badge: 'Save 20%',
    advantages: [
      {
        title: '90% Pure Hemp Seed Oil',
        desc: 'Retains essential Omega fatty acids that build skin barrier lipids and help naturally soothe inflammation.',
        icon: Leaf
      },
      {
        title: 'Wintergreen Gandhapura (5.5%)',
        desc: 'Provides a warming topical counter-irritant effect that relieves local joint pain and stiffness.',
        icon: Microscope
      },
      {
        title: 'Chida & Nilgiri Active Blend',
        desc: 'Synergistic therapeutic oils of pine tree (2%) and eucalyptus (1%) that stimulate microcirculation and joint ease.',
        icon: Activity
      }
    ],
    steps: [
      {
        title: 'Target & Spray',
        desc: 'Hold the spray bottle 5cm from the affected joint or muscle. Spray 2-3 times to cover the area.'
      },
      {
        title: 'Gentle Massage',
        desc: 'Rub gently in circular motions for 30 seconds until the formulation is fully absorbed.'
      },
      {
        title: 'Deep Penetration',
        desc: 'Allow 5 minutes for full transdermal activation. Repeat 2-3 times daily for continuous relief.'
      }
    ],
    reviews: [
      {
        name: 'Priya Sharma',
        role: 'Verified Athlete',
        text: '"Since I started using the spray bottle of Arthraid Oil, I’m finally able to sleep through the night without knee ache."'
      },
      {
        name: 'Ritika Mehra',
        role: '@theglowedit',
        text: '"What I love about Arthraid Oil is the controlled spray no mess, just the right amount for relief after standing all day."'
      },
      {
        name: 'Meera Patel',
        role: 'Software Engineer',
        text: '"Between the three — Arthraid, Eze Gel and MGT — I finally found a combo that supports my desk-job lifestyle."'
      }
    ],
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjoELox7ExJkr1g3AiqUeEvKDy2qAg_tvPSmDp-k2Toza0LrQoBcPcCzTHUsRjR9yYlnnCPDjkPkna88j6zGyNJsb9J0rgEEfFb5tXWADHCUGwYMFUwRgt04zFLRsb-bEhtxJZC1Xnj0ZLt0PoK0jjRM0WwXT-jwvB9AjK_jg9sQHITLnkXi3H2r8UJYSXv2xMRp1LFywXb8du91CZr4eGKz_LrI2vaq-mGyw2BSs2ob62t-wFJOPLYBrxO0Bi87p-xiRr0G6GVbg'
  },
  'eze-gel': {
    id: 'eze-gel',
    name: 'Eze Pain Relief Gel',
    price: 149.00,
    originalPrice: 186.00,
    category: 'Reactive Care',
    description: 'The fastest-acting topical gel for immediate relief from acute muscle soreness, stiffness, and localized inflammation. Formulated with Ayurvedic actives including Camphor, Menthol, and Wintergreen Oil.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD34d5LMApvnUkCTvTP7HIetr7D75GM3EubnuPJyEhZMVsRG6uUrvzSjBMM0Gm9lOSSg12I2ZOFiqzHmpqVdQIgzo5wZqXTETTx83Pqfn5YLEX5cBuj_fttMAFiZRZgVop5f15zg2ASqs2HLP0-IjitDg31a8iyNfJJ2wcJj5bK-TtlIx6fuT6eNBg3jkeAhQY8H8Jsx0ktiOzSY8imH3Wd1Xi6z5Rlj6LPJAaI08nhw7UE8nOBoecL2f8CUVYDjmqrn386exV2P1Y',
    tagline: 'Ayurvedic active formula containing Camphor, Menthol, and Wintergreen Oil.',
    badge: 'Doctor Recommended',
    advantages: [
      {
        title: 'Menthol Cryo-Activation',
        desc: 'Triggers cold-sensitive receptors in the dermis to override pain signals almost instantly.',
        icon: Zap
      },
      {
        title: 'Camphor & Wintergreen Oil',
        desc: 'Ayurvedic rubefacients that work in harmony to stimulate local circulation and relieve deep aches.',
        icon: Activity
      },
      {
        title: 'Non-Greasy Rapid Dry',
        desc: 'Specifically formulated gel base that absorbs cleanly without leaving sticky residues.',
        icon: ShieldCheck
      }
    ],
    steps: [
      {
        title: 'Clean & Apply',
        desc: 'Wash the area and apply a small dollop of Eze Gel directly onto the sore muscle.'
      },
      {
        title: 'Friction Rub',
        desc: 'Perform a firm massage until the gel is completely absorbed into the skin.'
      },
      {
        title: 'Cryo Activation',
        desc: 'Relax and wait 2-3 minutes for the cooling therapeutic sensation to work.'
      }
    ],
    reviews: [
      {
        name: 'Nidhi R.',
        role: 'Athlete',
        text: '"Eze Pain Relief Gel worked within minutes after my workout. The stiffness in my shoulders almost vanished."'
      },
      {
        name: 'Aman K.',
        role: 'Verified Purchaser',
        text: '"Very refreshing cooling sensation. Great to keep in the gym bag for prompt relief after heavy lifts."'
      }
    ],
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrTFKQi94DPlbRrlLIpAKpBymfNSnvrR9ZfkVaQUqnY2Zmz7HSVAmbS5SHq_cjCm58JFnfjo9FG6xxKw5NybQoy3bJOMhf8MxNmdZ3uCSzpT8sJ-UghjT1SimmAfWqsZ5-6viGlIlNh0Gfun-TQu0B8pG5PreKrOHuyn32RHI2pvltBX3iK2gLejffn4XooRjJX7-rxr1Jny0Q_DwhkjscUxKq78w1LhMxUfM90v_SIAYMt5Hd3vP1z87xTC3rleil2IcqYn3Hho4'
  },
  'mgt-capsules': {
    id: 'mgt-capsules',
    name: 'MGT PLUS Capsules',
    price: 276.00,
    originalPrice: 389.00,
    category: 'Supplements',
    description: 'Daily softgel capsules engineered for neuromuscular health, muscle recovery, and heart vitality. Packed with bioavailable Magnesium Glycinate, Tocotrienol (Vitamin E), L-Carnitine L-Tartrate, and Cyanocobalamin (Vitamin B12).',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrTFKQi94DPlbRrlLIpAKpBymfNSnvrR9ZfkVaQUqnY2Zmz7HSVAmbS5SHq_cjCm58JFnfjo9FG6xxKw5NybQoy3bJOMhf8MxNmdZ3uCSzpT8sJ-UghjT1SimmAfWqsZ5-6viGlIlNh0Gfun-TQu0B8pG5PreKrOHuyn32RHI2pvltBX3iK2gLejffn4XooRjJX7-rxr1Jny0Q_DwhkjscUxKq78w1LhMxUfM90v_SIAYMt5Hd3vP1z87xTC3rleil2IcqYn3Hho4',
    tagline: 'Magnesium Glycinate + Tocotrienol + L-Carnitine L-Tartrate + Vitamin B12',
    badge: '20% OFF',
    advantages: [
      {
        title: 'Bioavailable Magnesium Glycinate',
        desc: 'Eases muscle contraction, reduces nightly leg cramps, and calms the nervous system.',
        icon: Leaf
      },
      {
        title: 'L-Carnitine & Tocotrienol',
        desc: 'Boosts mitochondrial energy and provides antioxidant cellular support for muscle tissue recovery.',
        icon: Microscope
      },
      {
        title: 'Cyanocobalamin (Vitamin B12)',
        desc: 'Promotes healthy nerve conduction and metabolic energy conversion.',
        icon: ShieldCheck
      }
    ],
    steps: [
      {
        title: 'Daily Dosage',
        desc: 'Take 1-2 softgels daily with water, preferably alongside a meal.'
      },
      {
        title: 'Consistent Intake',
        desc: 'Take consistently at the same time each day to maintain optimal mineral and vitamin levels.'
      },
      {
        title: 'Hydration Support',
        desc: 'Drink plenty of water to help digest the softgel and assist cellular absorption.'
      }
    ],
    reviews: [
      {
        name: 'Ananya W.',
        role: 'Verified User',
        text: '"After a month of taking MGT Softgel Capsules, my muscle cramps stopped and I feel more energetic."'
      },
      {
        name: 'Suresh P.',
        role: 'Yoga Instructor',
        text: '"MGT has become my absolute go-to for recovery. Joint cracking and lower back tightness have diminished significantly."'
      }
    ],
    secondaryImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgV9vrpsMrR5DWlA_Qz7lZLHnX1Lzl51I8uE3AKrB_MAIoUxYHU9RQPKcvDlIq931rvT2JuPqKabOhwLLwY24RX9i-hU6NgFfB1wD0u9AVdAPRQsJBWB7KZdwNbflNUwmiquTKv_V-gFkejTxXYStKS4SVG9jl1xRxbg030r17dcRR1nJO0xjQtylB5XBCt29UBVYFma9Zerl7J0MMB6JrG2W4oXHa_0nlHDgxrhdMvSU1Xbx4A20d_ua6Xre11TYqIkzDYiAeIns'
  }
};

interface ClientProps {
  id: string;
}

export const ProductDetailClient: React.FC<ClientProps> = ({ id }) => {
  const { addToCart } = useCart();
  const [activeReviewIndex, setActiveReviewIndex] = React.useState(0);
  // Retrieve matching product or fallback to Arthraid Oil
  const productInfo = productsCatalog[id] || productsCatalog['arthraid-oil'];

  const coreProduct: Product = {
    id: productInfo.id,
    name: productInfo.name,
    price: productInfo.price,
    originalPrice: productInfo.originalPrice,
    image: productInfo.image,
    category: productInfo.category,
    description: productInfo.description
  };

  return (
    <main className="flex-grow">
      
      {/* Product Overview Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter px-6 md:px-margin-desktop pt-10 pb-16 md:pt-12 md:pb-24 items-center mt-20">
        
        {/* Left Column: Image with overlays */}
        <div className="lg:col-span-7 rounded-xl overflow-hidden h-[400px] sm:h-[500px] lg:h-[600px] relative group border border-medical-gray-dark shadow bg-medical-gray flex items-center justify-center">
          <img
            alt={productInfo.name}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
            src={productInfo.image}
          />
          <div className="absolute bottom-6 left-6 flex flex-wrap gap-3">
            <div className="bg-pure-white/90 backdrop-blur px-4 py-2 flex items-center gap-2 rounded border border-medical-gray-dark shadow-sm">
              <ShieldCheck className="text-secondary w-4.5 h-4.5" />
              <span className="font-mono-labs text-[10px] text-secondary font-bold tracking-wider uppercase">DOCTOR RECOMMENDED</span>
            </div>
            <div className="bg-pure-white/90 backdrop-blur px-4 py-2 flex items-center gap-2 rounded border border-medical-gray-dark shadow-sm">
              <Microscope className="text-secondary w-4.5 h-4.5" />
              <span className="font-mono-labs text-[10px] text-secondary font-bold tracking-wider uppercase">CLINICALLY PROVEN</span>
            </div>
          </div>
        </div>

        {/* Right Column: Descriptions & Actions */}
        <div className="lg:col-span-5 flex flex-col gap-6 lg:pl-6">
          <nav className="flex gap-2 font-mono-labs text-[10px] text-outline uppercase tracking-wider font-semibold">
            <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
            <span>/</span>
            <span>{productInfo.category}</span>
          </nav>
          
          <h1 className="font-hanken text-3xl md:text-headline-xl text-on-background uppercase tracking-tight font-bold">
            {productInfo.name}
          </h1>

          <div className="flex items-center gap-4">
            <span className="font-hanken text-2xl font-bold text-secondary">Rs. {productInfo.price.toFixed(2)}</span>
            <span className="font-mono-labs text-xs text-outline line-through">Rs. {productInfo.originalPrice?.toFixed(2)}</span>
            <span className="bg-secondary-container text-on-secondary-container px-3 py-1 font-mono-labs text-[10px] font-bold rounded uppercase tracking-wider">
              {productInfo.badge}
            </span>
          </div>

          <p className="font-inter text-body-lg text-on-surface-variant leading-relaxed">
            {productInfo.description}
          </p>

          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-center gap-3 p-4 bg-medical-gray rounded-lg border border-medical-gray-dark">
              <Target className="text-primary w-5 h-5 flex-shrink-0" />
              <span className="font-inter text-sm text-slate-deep leading-normal">
                {productInfo.tagline}
              </span>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              onClick={() => addToCart(coreProduct)}
              className="flex-1 bg-secondary text-pure-white font-cta-label text-xs uppercase tracking-widest py-4 rounded-lg hover:bg-primary transition-colors flex items-center justify-center gap-2 active:scale-95 font-bold cursor-pointer"
            >
              Add to Cart
            </button>
          </div>
        </div>

      </section>

      {/* Advantage detail section */}
      <section className="bg-slate-deep py-24 overflow-hidden text-white relative">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Detailed list */}
          <div>
            <span className="font-mono-labs text-xs text-success-teal uppercase tracking-widest mb-4 block font-semibold">
              The Science
            </span>
            <h2 className="font-hanken text-3xl md:text-headline-xl text-pure-white mb-10 uppercase tracking-tight font-bold">
              Formulation Advantage
            </h2>
            <div className="space-y-8">
              {productInfo.advantages.map((adv, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-12 h-12 bg-success-teal/10 flex items-center justify-center border border-success-teal rounded-lg group-hover:bg-success-teal/20 transition-colors flex-shrink-0 text-success-teal">
                    <adv.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-hanken text-lg text-pure-white font-semibold mb-2">
                      {adv.title}
                    </h4>
                    <p className="font-inter text-sm text-medical-gray-dark opacity-80 leading-relaxed">
                      {adv.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Graphic Side */}
          <div className="flex justify-center relative">
            <div className="relative w-full max-w-sm aspect-square rounded-full border border-success-teal/20 flex items-center justify-center">
              <div className="absolute inset-0 animate-pulse bg-success-teal/5 rounded-full"></div>
              <img
                className="w-4/5 h-4/5 object-cover rounded-full border-4 border-slate-muted shadow-2xl animate-spin-slow"
                alt="Formulation graphic"
                src={productInfo.secondaryImage}
              />
            </div>
          </div>

        </div>
      </section>

      {/* Application Protocols */}
      <section className="py-24 px-6 md:px-margin-desktop bg-medical-gray border-b border-medical-gray-dark">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono-labs text-xs text-secondary mb-3 block uppercase tracking-widest font-semibold">
            CLINICAL GUIDE
          </span>
          <h2 className="font-hanken text-3xl md:text-headline-xl text-on-background uppercase tracking-tight font-bold">
            How to Apply
          </h2>
          <p className="font-inter text-sm text-outline mt-2 leading-relaxed">
            Maximize therapeutic benefits with our recommended medical application protocol.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter max-w-container-max mx-auto">
          {productInfo.steps.map((step, idx) => (
            <div key={idx} className="bg-pure-white p-8 rounded-lg border border-medical-gray-dark flex flex-col gap-6 items-center text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center font-hanken text-lg font-bold text-secondary">
                0{idx + 1}
              </div>
              <h4 className="font-hanken text-md font-bold text-on-background uppercase tracking-wide">
                {step.title}
              </h4>
              <p className="font-inter text-sm text-outline leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Product Reviews slider */}
      <section className="py-24 px-6 md:px-margin-desktop bg-pure-white">
        <div className="max-w-container-max mx-auto">
          
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="font-mono-labs text-xs text-secondary mb-3 block uppercase tracking-widest font-semibold">
                VOICES OF RELIEF
              </span>
              <h2 className="font-hanken text-3xl md:text-headline-xl uppercase tracking-tight font-bold">
                User Success Stories
              </h2>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => setActiveReviewIndex(prev => (prev === 0 ? productInfo.reviews.length - 1 : prev - 1))}
                className="w-12 h-12 border border-medical-gray-dark rounded-full flex items-center justify-center hover:bg-medical-gray cursor-pointer active:scale-90 transition-all"
              >
                <ChevronLeft className="w-5 h-5 text-secondary" />
              </button>
              <button
                onClick={() => setActiveReviewIndex(prev => (prev === productInfo.reviews.length - 1 ? 0 : prev + 1))}
                className="w-12 h-12 border border-medical-gray-dark rounded-full flex items-center justify-center hover:bg-medical-gray cursor-pointer active:scale-90 transition-all"
              >
                <ChevronRight className="w-5 h-5 text-secondary" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-stretch">
            
            <div className="md:col-span-8 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReviewIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-medical-gray p-8 md:p-12 rounded-xl relative border border-medical-gray-dark flex flex-col justify-between h-full"
                >
                  <Quote className="text-success-teal/15 w-16 h-16 absolute top-6 right-8 pointer-events-none" />
                  
                  <div className="flex gap-1 text-secondary mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-secondary" />
                    ))}
                  </div>

                  <p className="font-inter text-md md:text-lg text-on-surface-variant italic leading-relaxed mb-8">
                    {productInfo.reviews[activeReviewIndex].text}
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-medical-gray-dark flex items-center justify-center text-sm font-bold text-secondary">
                      {productInfo.reviews[activeReviewIndex].name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-hanken text-sm font-semibold">{productInfo.reviews[activeReviewIndex].name}</h4>
                      <p className="font-mono-labs text-[9px] text-outline uppercase tracking-wider">{productInfo.reviews[activeReviewIndex].role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quick trust guarantee info box */}
            <div className="md:col-span-4 bg-slate-deep text-pure-white p-8 rounded-xl border border-slate-muted flex flex-col justify-between">
              <div>
                <Sparkles className="text-success-teal w-8 h-8 mb-4 animate-pulse" />
                <h4 className="font-hanken text-lg font-bold text-pure-white uppercase mb-2 tracking-wide">Trucare Guarantee</h4>
                <p className="font-inter text-sm text-medical-gray-dark opacity-80 leading-relaxed">
                  We stand by the purity of our extracts. All formulations are manufactured in GMP-certified facilities and tested by third-party laboratories.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-muted mt-6 flex justify-between items-center text-[10px] font-mono-labs opacity-40">
                <span>GMP COMPLIANT</span>
                <span>PARABEN FREE</span>
              </div>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
};
