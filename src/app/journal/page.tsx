'use client';

import React, { useState } from 'react';
import { Search, PlayCircle, Bookmark, ArrowRight, Dna, Mail, Quote, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function JournalPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [bookmarkedArticles, setBookmarkedArticles] = useState<string[]>([]);

  const categories = [
    { name: 'All', label: 'All Research' },
    { name: 'Arthritis', label: 'Arthritis Care' },
    { name: 'Sleep', label: 'Sleep Science' },
    { name: 'Muscle', label: 'Muscle Recovery' },
    { name: 'Botanicals', label: 'Plant Bio-actives' }
  ];

  const articles = [
    {
      id: 'desk-pain',
      title: 'Hemp Oil for Desk-Related Pain Relief',
      category: 'Reactive Care',
      tag: 'Arthritis',
      description: 'For remote workers suffering from neck kinks, elevated shoulders, lower back pain, and wrist discomfort, Arthraid Pain Oil offers a scientifically formulated solution.',
      img: 'https://lh3.googleusercontent.com/aida/AP1WRLsvyCpGO-uV1FygUi1p_o2bnDUT-erW03MKbfz8-VHtD5VhKLko532CoDKqIAFItziPDe_8hJVfJ24WzjdLH3Nhs8-NV5evft2hFxcLndU1cWh5p-YdNnDXRQU5TYvspAg9aLBxhBIpz3HWwVRf3FaLUWRer9w-v_rw1MOde6iZDi0L8VrEGRC2xCyaL5f6Lj3T-S7_Am_jCzHRpHzAXhr6GGqVC7tlL7DB9_SdiG-ECgGhZQrUlSF-fDk',
      readTime: '6 min read',
      author: 'Dr. Vikram Mehra',
      size: 'large'
    },
    {
      id: 'circadian-rhythm',
      title: 'Circadian Rhythms & Muscle Tone',
      category: 'Preventive Care',
      tag: 'Sleep',
      description: 'Understanding the biological link between deep REM sleep and nocturnal muscle fiber repair and regeneration.',
      img: 'https://lh3.googleusercontent.com/aida/AP1WRLtqb-fM7cwPk4bLE8SbPZPesKy9d36tJLLaUKgwioVq8tnAEbWMBlIa4eXiXssFoVpOV15JwaN7KFaUV_Akp2n6US81jijbF14wXuqm9O6prcwsmk1kfMC5EqmBYoqK6GpZGG9M4QzSJfB3lT_2Hkmj7-UJ9WWqFJKR-Lj_On_SMTSkaN-f2OszVc7sfdPDZkakUdZOmI2Lyo8FO3S691snFS9fhPTr-Zr66fHGfgKD4ojcexzxYuS2hA',
      readTime: '8 min read',
      author: 'Dr. A. Verma',
      size: 'normal'
    },
    {
      id: 'cbd-vs-hemp',
      title: 'CBD vs. Hemp Seed Oil: The Distinction',
      category: 'Medical Dossier',
      tag: 'Botanicals',
      description: 'Demystifying the botanical profiles to help users make informed decisions for chronic pain management.',
      readTime: '5 min read',
      author: 'Dr. A. Verma',
      size: 'text-only'
    },
    {
      id: 'modern-spine',
      title: 'Seminar: The Modern Spine & Ergonomics',
      category: 'Webinar',
      tag: 'Muscle',
      description: 'A visual guide to correcting "Tech-Neck" using biomechanical principles and Arthraid support.',
      readTime: '15 min video',
      author: 'Dr. Vikram Mehra',
      size: 'video'
    }
  ];

  const handleBookmark = (id: string) => {
    setBookmarkedArticles(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 5000);
  };

  // Filter articles
  const filteredArticles = articles.filter(art => {
    const categoryMatch = activeCategory === 'All' || art.tag === activeCategory;
    const searchMatch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        art.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        art.category.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return (
    <main className="flex-grow">
      
      {/* Featured Article Hero */}
      <section className="relative w-full bg-slate-deep py-24 md:py-32 overflow-hidden mt-20">
        <div className="absolute inset-0 opacity-30 pointer-events-none">
          <img
            alt="Research Journal Banner"
            className="w-full h-full object-cover"
            src="/images/journal_banner.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-deep via-slate-deep/70 to-transparent"></div>
        </div>

        <div className="relative z-10 px-6 md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-7">
            <span className="font-mono-labs text-xs text-success-teal uppercase mb-4 block font-semibold tracking-widest">
              Scientific Spotlight
            </span>
            <h1 className="font-hanken text-4xl sm:text-5xl md:text-display-lg text-pure-white mb-6 uppercase tracking-tight font-bold">
              Hemp Oil for Senior Wellness
            </h1>
            <p className="font-inter text-body-lg text-medical-gray opacity-90 mb-10 max-w-xl leading-relaxed">
              Hemp seed oil offers aging bodies natural relief through its anti-inflammatory properties that soothe achy joints, omega fatty acids that moisturize aging skin, and nutrients that support heart and brain health.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#research-grid"
                className="px-8 py-4 bg-secondary text-pure-white font-cta-label text-xs uppercase tracking-widest rounded hover:bg-primary-container transition-all shadow-lg hover:shadow-primary/20"
              >
                Read Full Thesis
              </a>
              <span className="font-mono-labs text-[10px] text-medical-gray-dark opacity-60 tracking-wider">
                12 MIN READ • FEB 18, 2025
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Chips & Live Search Bar */}
      <section className="py-10 bg-surface-container-low border-b border-medical-gray-dark" id="research-grid">
        <div className="px-6 md:px-margin-desktop max-w-container-max mx-auto flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          
          <div className="flex flex-wrap gap-3 items-center">
            <span className="font-cta-label text-xs text-on-surface-variant uppercase mr-2 tracking-wider font-bold">Filter by:</span>
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-5 py-2 rounded-full font-cta-label text-xs uppercase tracking-wider transition-all duration-200 active:scale-95 ${
                  activeCategory === cat.name
                    ? 'bg-primary text-pure-white shadow-sm'
                    : 'bg-medical-gray-dark text-on-surface-variant hover:bg-outline-variant/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center bg-medical-gray border border-medical-gray-dark px-4 py-2.5 rounded-lg w-full lg:w-80">
            <Search className="text-outline w-4 h-4 mr-2" />
            <input
              type="text"
              placeholder="Search research..."
              className="bg-transparent border-none outline-none focus:ring-0 text-sm w-full text-on-surface"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

        </div>
      </section>

      {/* Article Bento Layout Grid */}
      <section className="py-20 px-6 md:px-margin-desktop max-w-container-max mx-auto">
        <div className="mb-12">
          <h2 className="font-hanken text-2xl md:text-headline-xl text-primary border-l-4 border-success-teal pl-6 uppercase tracking-tight font-bold">
            Latest Scientific Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          {/* Main Articles List Area */}
          <div className="lg:col-span-8 space-y-gutter">
            <AnimatePresence mode="popLayout">
              {filteredArticles.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 text-center border border-dashed border-medical-gray-dark rounded-lg"
                >
                  <p className="text-on-surface-variant font-inter">No scientific dossiers found. Please adjust filters.</p>
                </motion.div>
              ) : (
                filteredArticles.map((art) => {
                  if (art.size === 'large') {
                    return (
                      <motion.article
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        key={art.id}
                        className="bg-pure-white border border-medical-gray-dark p-6 rounded-lg flex flex-col md:flex-row gap-8 hover:shadow-lg transition-all group"
                      >
                        <div className="w-full md:w-1/2 aspect-[4/3] rounded-md overflow-hidden bg-medical-gray">
                          <img
                            alt={art.title}
                            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                            src={art.img}
                          />
                        </div>
                        <div className="w-full md:w-1/2 py-2 flex flex-col justify-center">
                          <span className="font-mono-labs text-[10px] text-secondary font-bold uppercase tracking-widest mb-3 block">
                            {art.category.toUpperCase()}
                          </span>
                          <h3 className="font-hanken text-xl md:text-2xl text-on-surface mb-4 group-hover:text-primary transition-colors font-bold leading-snug">
                            {art.title}
                          </h3>
                          <p className="font-inter text-sm text-on-surface-variant mb-6 leading-relaxed opacity-95">
                            {art.description}
                          </p>
                          <div className="flex items-center justify-between mt-auto">
                            <span className="font-mono-labs text-[10px] text-outline uppercase">{art.readTime}</span>
                            <button
                              onClick={() => handleBookmark(art.id)}
                              className="text-outline hover:text-primary transition-colors p-1"
                            >
                              <Bookmark className={`w-4 h-4 ${bookmarkedArticles.includes(art.id) ? 'fill-primary text-primary' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  }

                  if (art.size === 'video') {
                    return (
                      <motion.article
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        key={art.id}
                        className="bg-pure-white border border-medical-gray-dark rounded-lg overflow-hidden group flex flex-col md:flex-row"
                      >
                        <div className="w-full md:w-1/2 aspect-[16/10] bg-slate-deep flex items-center justify-center relative group-hover:opacity-90 transition-opacity">
                          <div className="absolute inset-0 opacity-40">
                            <img
                              alt="Modern Spine video cover"
                              className="w-full h-full object-cover"
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgV9vrpsMrR5DWlA_Qz7lZLHnX1Lzl51I8uE3AKrB_MAIoUxYHU9RQPKcvDlIq931rvT2JuPqKabOhwLLwY24RX9i-hU6NgFfB1wD0u9AVdAPRQsJBWB7KZdwNbflNUwmiquTKv_V-gFkejTxXYStKS4SVG9jl1xRxbg030r17dcRR1nJO0xjQtylB5XBCt29UBVYFma9Zerl7J0MMB6JrG2W4oXHa_0nlHDgxrhdMvSU1Xbx4A20d_ua6Xre11TYqIkzDYiAeIns"
                            />
                          </div>
                          <div className="text-center p-8 z-10 flex flex-col items-center cursor-pointer">
                            <PlayCircle className="text-success-teal w-14 h-14 mb-3 drop-shadow-md hover:scale-110 transition-transform" />
                            <h4 className="font-hanken text-md font-semibold text-pure-white uppercase tracking-wider">Play Seminar</h4>
                          </div>
                        </div>
                        <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
                          <div>
                            <span className="font-mono-labs text-[10px] text-secondary font-bold uppercase tracking-widest mb-3 block">
                              {art.category.toUpperCase()}
                            </span>
                            <h3 className="font-hanken text-lg md:text-xl text-slate-deep font-bold mb-3">
                              {art.title}
                            </h3>
                            <p className="font-inter text-sm text-on-surface-variant leading-relaxed">
                              {art.description}
                            </p>
                          </div>
                          <div className="flex items-center justify-between mt-6">
                            <span className="font-mono-labs text-[10px] text-outline uppercase">{art.readTime}</span>
                            <button
                              onClick={() => handleBookmark(art.id)}
                              className="text-outline hover:text-primary transition-colors p-1"
                            >
                              <Bookmark className={`w-4 h-4 ${bookmarkedArticles.includes(art.id) ? 'fill-primary text-primary' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  }

                  if (art.size === 'normal') {
                    return (
                      <motion.article
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        key={art.id}
                        className="bg-pure-white border border-medical-gray-dark rounded-lg overflow-hidden group hover:shadow-lg transition-all"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-medical-gray">
                          <img
                            alt={art.title}
                            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                            src={art.img}
                          />
                        </div>
                        <div className="p-8">
                          <span className="font-mono-labs text-[10px] text-secondary font-bold uppercase tracking-widest mb-3 block">
                            {art.category.toUpperCase()}
                          </span>
                          <h3 className="font-hanken text-lg md:text-xl text-on-surface group-hover:text-primary transition-colors font-bold mb-4 line-clamp-1">
                            {art.title}
                          </h3>
                          <p className="font-inter text-sm text-on-surface-variant mb-6 leading-relaxed opacity-95">
                            {art.description}
                          </p>
                          <div className="flex items-center justify-between pt-4 border-t border-medical-gray-dark">
                            <span className="font-mono-labs text-[10px] text-outline uppercase">{art.readTime}</span>
                            <button
                              onClick={() => handleBookmark(art.id)}
                              className="text-outline hover:text-primary transition-colors"
                            >
                              <Bookmark className={`w-4 h-4 ${bookmarkedArticles.includes(art.id) ? 'fill-primary text-primary' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  }

                  // text-only style
                  return (
                    <motion.article
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 15 }}
                      key={art.id}
                      className="bg-medical-gray border border-medical-gray-dark p-8 rounded-lg group hover:bg-medical-gray-dark/40 transition-colors"
                    >
                      <span className="font-mono-labs text-[10px] text-secondary font-bold uppercase tracking-widest mb-3 block">
                        {art.category.toUpperCase()}
                      </span>
                      <h3 className="font-hanken text-lg md:text-xl text-on-surface group-hover:text-primary transition-colors font-bold mb-4">
                        {art.title}
                      </h3>
                      <p className="font-inter text-sm text-on-surface-variant mb-6 leading-relaxed opacity-95">
                        {art.description}
                      </p>
                      <div className="flex items-center justify-between pt-6 border-t border-medical-gray-dark/50">
                        <span className="font-mono-labs text-[10px] text-outline uppercase">{art.readTime} • By {art.author}</span>
                        <button
                          onClick={() => handleBookmark(art.id)}
                          className="text-outline hover:text-primary transition-colors"
                        >
                          <Bookmark className={`w-4 h-4 ${bookmarkedArticles.includes(art.id) ? 'fill-primary text-primary' : ''}`} />
                        </button>
                      </div>
                    </motion.article>
                  );
                })
              )}
            </AnimatePresence>
          </div>

          {/* Right Sidebar (Newsletter & Quick Reads) */}
          <div className="lg:col-span-4 flex flex-col gap-gutter">
            
            {/* Tru-Science Newsletter */}
            <div className="bg-medical-gray p-8 border border-medical-gray-dark rounded-lg flex flex-col">
              <Dna className="text-success-teal w-8 h-8 mb-4 animate-pulse" />
              <h4 className="font-hanken text-lg text-primary mb-2 font-bold uppercase tracking-wide">Tru-Science Dossier</h4>
              <p className="font-inter text-sm text-on-surface-variant mb-6 leading-relaxed">
                Peer-reviewed botanical wellness updates and clinical reports dispatched every fortnight.
              </p>
              
              {subscribed ? (
                <div className="p-4 bg-primary/10 border border-primary/20 rounded flex items-center gap-2 text-primary text-sm font-semibold">
                  <Check className="w-4 h-4" />
                  Subscription confirmed. Welcome!
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-4">
                  <input
                    className="w-full bg-pure-white border-b border-outline-variant focus:border-primary focus:outline-none focus:ring-0 px-4 py-3 rounded text-sm text-on-surface"
                    placeholder="Professional Email"
                    type="email"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-slate-deep text-pure-white font-cta-label text-xs uppercase tracking-widest hover:bg-primary transition-all font-bold cursor-pointer rounded"
                  >
                    Subscribe Dossier
                  </button>
                </form>
              )}
            </div>

            {/* Quick Read Side Card */}
            <article className="bg-pure-white border border-medical-gray-dark p-8 rounded-lg hover:shadow-md transition-all group">
              <span className="font-mono-labs text-[10px] text-secondary font-bold uppercase tracking-widest mb-3 block">
                Quick Read
              </span>
              <h4 className="font-hanken text-md font-bold text-on-surface mb-3 group-hover:text-primary transition-colors leading-snug">
                Top 5 Superfoods for Joint Lubrication
              </h4>
              <p className="font-inter text-sm text-on-surface-variant leading-relaxed mb-4 line-clamp-3">
                Discover how dietary collagen precursors, vitamin C rich botanical oils, and balanced Omega profiles directly support synovial fluid production.
              </p>
              <a href="#" className="font-cta-label text-[11px] text-primary uppercase font-bold flex items-center gap-1 hover:underline">
                Read Abstract
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </article>

          </div>

        </div>
      </section>

      {/* Advisory Quote Section */}
      <section className="bg-medical-gray py-24 px-6 md:px-margin-desktop border-t border-medical-gray-dark">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="text-secondary/20 w-16 h-16 mx-auto mb-8 pointer-events-none" />
          <blockquote className="font-hanken text-2xl md:text-4xl text-on-surface mb-10 leading-snug uppercase tracking-tight font-bold">
            "True wellness is not just the absence of pain, but the presence of biological harmony. Our mission is to bridge that gap with scientific precision."
          </blockquote>
          
          <div className="flex items-center justify-center gap-4 text-left">
            <div className="w-16 h-16 rounded-full border border-medical-gray-dark overflow-hidden bg-medical-gray-dark flex-shrink-0">
              <img
                className="w-full h-full object-cover"
                alt="Dr. Vikram Mehra portrait"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgV9vrpsMrR5DWlA_Qz7lZLHnX1Lzl51I8uE3AKrB_MAIoUxYHU9RQPKcvDlIq931rvT2JuPqKabOhwLLwY24RX9i-hU6NgFfB1wD0u9AVdAPRQsJBWB7KZdwNbflNUwmiquTKv_V-gFkejTxXYStKS4SVG9jl1xRxbg030r17dcRR1nJO0xjQtylB5XBCt29UBVYFma9Zerl7J0MMB6JrG2W4oXHa_0nlHDgxrhdMvSU1Xbx4A20d_ua6Xre11TYqIkzDYiAeIns"
              />
            </div>
            <div>
              <p className="font-hanken text-md font-bold text-primary">Dr. Vikram Mehra</p>
              <p className="font-mono-labs text-[10px] text-on-surface-variant uppercase tracking-wider">Chief Medical Advisor, TRUCARE</p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
