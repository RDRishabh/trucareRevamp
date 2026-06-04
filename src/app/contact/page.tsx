'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Check, Send, Award, Microscope, Leaf, ShieldAlert, Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Product Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock API submission latency
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: 'Product Inquiry', message: '' });
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const trustBadges = [
    { icon: ShieldCheck, title: 'Doctor Approved' },
    { icon: Microscope, title: 'Lab Tested' },
    { icon: Leaf, title: 'Plant Powered' },
    { icon: Zap, title: 'Fast Relief' }
  ];

  return (
    <main className="flex-grow">
      
      {/* Contact Hero */}
      <section className="relative bg-slate-deep py-24 md:py-32 overflow-hidden mt-20">
        <div className="absolute inset-0 opacity-25 pointer-events-none z-0">
          <img
            alt="Contact Us Banner"
            className="w-full h-full object-cover"
            src="/images/contact_banner.png"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-deep/90 via-slate-deep/50 to-transparent"></div>
        </div>
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop relative z-10">
          <div className="max-w-3xl">
            <span className="font-mono-labs text-xs text-success-teal tracking-widest uppercase mb-4 block font-semibold">
              Professional Support
            </span>
            <h1 className="font-hanken text-4xl sm:text-5xl md:text-display-lg text-pure-white mb-6 uppercase tracking-tight font-bold">
              Expert Care is just a message away.
            </h1>
            <p className="font-inter text-body-lg text-medical-gray opacity-85 max-w-xl leading-relaxed">
              Whether you have feedback or want to know more about our science-backed healing solutions, our clinical support team is here to assist you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Bento Layout Content */}
      <section className="py-24 max-w-container-max mx-auto px-6 md:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          
          {/* Form Panel (7 cols) */}
          <div className="lg:col-span-7 bg-pure-white p-8 md:p-12 border border-medical-gray-dark shadow-sm rounded-lg flex flex-col justify-between">
            <div>
              <h2 className="font-hanken text-2xl md:text-headline-md text-primary mb-8 font-bold uppercase tracking-tight">
                Send an Inquiry
              </h2>
              
              <AnimatePresence mode="wait">
                {formSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-8 bg-primary/10 border border-primary/20 rounded-lg text-center space-y-4"
                  >
                    <div className="w-12 h-12 bg-primary/25 rounded-full flex items-center justify-center text-primary mx-auto">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="font-hanken text-lg font-bold text-slate-deep">Submission Received</h3>
                    <p className="text-sm text-on-surface-variant font-inter leading-relaxed max-w-sm mx-auto">
                      Thank you for contacting Trucare. A clinical advisor or support agent will review your inquiry and follow up shortly.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="px-6 py-2.5 bg-secondary text-white font-cta-label text-xs uppercase tracking-wider rounded hover:bg-primary transition-colors mt-2"
                    >
                      New Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="relative">
                        <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                          Full Name
                        </label>
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="form-input-minimal font-inter text-sm text-on-surface"
                          placeholder="John Doe"
                          type="text"
                          required
                        />
                      </div>
                      <div className="relative">
                        <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                          Email Address
                        </label>
                        <input
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="form-input-minimal font-inter text-sm text-on-surface"
                          placeholder="john@example.com"
                          type="email"
                          required
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                        Subject
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="form-input-minimal font-inter text-sm text-secondary cursor-pointer focus:ring-0 focus:outline-none"
                      >
                        <option>Product Inquiry</option>
                        <option>Order Status</option>
                        <option>Wellness Advice</option>
                        <option>Partnership</option>
                      </select>
                    </div>

                    <div className="relative">
                      <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                        Message
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        className="form-input-minimal font-inter text-sm text-on-surface resize-none"
                        placeholder="How can we help you today?"
                        rows={4}
                        required
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-secondary text-white font-cta-label text-xs uppercase tracking-widest px-8 py-4 rounded hover:bg-primary transition-all flex items-center gap-3 active:scale-95 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Inquiry
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Details Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-gutter">
            
            {/* Direct Channels */}
            <div className="bg-medical-gray p-8 border border-medical-gray-dark rounded-lg">
              <h3 className="font-hanken text-lg md:text-headline-md text-primary mb-6 font-bold uppercase tracking-tight">
                Direct Channels
              </h3>
              <div className="space-y-6">
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary rounded-lg flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-mono-labs text-[9px] text-outline uppercase tracking-wider font-semibold">Call Support</p>
                    <a
                      className="font-hanken text-md md:text-lg font-semibold text-slate-deep hover:text-secondary transition-colors"
                      href="tel:+919821080892"
                    >
                      +91 9821080892
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary rounded-lg flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-mono-labs text-[9px] text-outline uppercase tracking-wider font-semibold">Email Us</p>
                    <a
                      className="font-hanken text-md md:text-lg font-semibold text-slate-deep hover:text-secondary transition-colors break-all"
                      href="mailto:Trucare.pharmaceutical@gmail.com"
                    >
                      Trucare.pharmaceutical@gmail.com
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Headquarters Address */}
            <div className="bg-pure-white p-8 border border-medical-gray-dark rounded-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/10 flex items-center justify-center text-secondary rounded-lg flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-hanken text-lg font-bold text-primary mb-2 uppercase tracking-tight">Headquarters</h3>
                  <p className="font-inter text-sm text-on-surface-variant leading-relaxed">
                    Pitampura, Delhi, 110034<br />
                    Owned by METX Pharmaceuticals Pvt Ltd
                  </p>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-slate-deep text-pure-white p-8 border border-slate-muted rounded-lg">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2.5 h-2.5 bg-success-teal rounded-full animate-pulse"></span>
                <span className="font-mono-labs text-[10px] text-success-teal tracking-widest uppercase font-semibold">Clinical Hours</span>
              </div>
              <div className="space-y-2 font-inter text-sm">
                <p className="opacity-80">Monday – Saturday: 10:00 AM – 7:00 PM</p>
                <p className="opacity-60">Sunday: Closed</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stylized Map View */}
      <section className="max-w-container-max mx-auto px-6 md:px-margin-desktop pb-24">
        <div className="relative w-full h-[450px] bg-medical-gray overflow-hidden border border-medical-gray-dark rounded-xl shadow-inner">
          {/* Map Graphic overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center grayscale contrast-125 opacity-40 hover:opacity-50 transition-opacity duration-500"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDpx05xFAdceaCo2w1sbbJbPYTZ9Fnat8iz-CtvNW_fiseVEP68tcfN9gl0fYu6NVnNWCeU5K4_GNNvc3KQiqLpria0TanvL5i0GTnbMlp5Kd6AMm-qU9aJgesbDAPFrjuwj8dMck3hb_VXromM2N_gpLR9P1nWcDLb9aanSXjUHWsj8VaYZ7EbkUBNoeKfohRrKIUtXe-PLxJLDnrOh-XUHNPKiP7qrMk1iLLJz2CpYKnFvIadhoAXWViu4UqIrfP5_moUt8aKwPU')`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-deep/50 to-transparent pointer-events-none"></div>

          {/* Interactive Info overlay */}
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="bg-pure-white/95 backdrop-blur-md p-8 border border-primary/20 shadow-2xl max-w-sm text-center rounded-lg">
              <div className="w-12 h-12 bg-primary/10 flex items-center justify-center text-primary rounded-full mx-auto mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h4 className="font-hanken text-lg font-bold text-primary uppercase mb-1">Trucare Wellness</h4>
              <p className="font-inter text-xs text-on-surface-variant mb-6 leading-relaxed">
                METX Pharmaceuticals HQ, Pitampura, Delhi
              </p>
              <a
                className="inline-flex items-center gap-2 font-cta-label text-xs uppercase tracking-widest text-secondary hover:text-primary transition-all font-bold"
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-medical-gray py-16 border-y border-medical-gray-dark/80">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center items-center opacity-75">
            {trustBadges.map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-3 group">
                <div className="w-12 h-12 rounded-full bg-medical-gray-dark flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                  <badge.icon className="w-5 h-5 text-primary" />
                </div>
                <p className="font-mono-labs text-[10px] text-slate-deep uppercase tracking-wider font-semibold">
                  {badge.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
