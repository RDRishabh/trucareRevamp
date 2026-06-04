'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-deep text-medical-gray pt-20 pb-12 px-6 md:px-margin-desktop border-t border-slate-muted/20">
      <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-4 gap-gutter mb-16">
        
        {/* Brand Info */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="font-headline-md text-2xl tracking-tighter text-pure-white font-bold hover:opacity-90 transition-opacity w-max">
            TRUCARE
          </Link>
          <p className="font-body-md text-sm opacity-70 max-w-xs leading-relaxed">
            Bridging clinical precision with plant-based luxury for a life moved pain-free. Owned by METX Pharmaceuticals Pvt Ltd.
          </p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-medical-gray-dark/20 flex items-center justify-center hover:border-success-teal hover:text-success-teal transition-all"
              aria-label="Visit Facebook"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-medical-gray-dark/20 flex items-center justify-center hover:border-success-teal hover:text-success-teal transition-all"
              aria-label="Visit Youtube"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/><path d="m10 15 5-3-5-3z"/></svg>
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-6 md:pl-8">
          <h4 className="font-cta-label text-xs uppercase tracking-widest text-pure-white">Navigation</h4>
          <ul className="space-y-3 font-body-md text-sm">
            <li>
              <Link href="/" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                Home page
              </Link>
            </li>
            <li>
              <Link href="/shop" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                All Products
              </Link>
            </li>
            <li>
              <Link href="/journal" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                Wellness Wisdom
              </Link>
            </li>
            <li>
              <Link href="/contact" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal Policies */}
        <div className="flex flex-col gap-6">
          <h4 className="font-cta-label text-xs uppercase tracking-widest text-pure-white">Legal & Compliance</h4>
          <ul className="space-y-3 font-body-md text-sm">
            <li>
              <Link href="/policies/privacy" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/policies/terms" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/policies/shipping" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                Shipping & Delivery
              </Link>
            </li>
            <li>
              <Link href="/policies/refund" className="opacity-70 hover:opacity-100 hover:text-success-teal transition-all">
                Cancellation & Refund
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-6">
          <h4 className="font-cta-label text-xs uppercase tracking-widest text-pure-white">Contact Support</h4>
          <ul className="space-y-4 font-body-md text-sm opacity-70">
            <li className="flex items-start gap-3">
              <Mail className="text-success-teal w-4 h-4 mt-1 flex-shrink-0" />
              <a href="mailto:Trucare.pharmaceutical@gmail.com" className="hover:text-success-teal transition-colors break-all">
                Trucare.pharmaceutical@gmail.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="text-success-teal w-4 h-4 mt-1 flex-shrink-0" />
              <a href="tel:+919821080892" className="hover:text-success-teal transition-colors">
                +91 9821080892
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="text-success-teal w-4 h-4 mt-1 flex-shrink-0" />
              <span>Pitampura, Delhi, 110034</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Footer Bottom badges */}
      <div className="max-w-container-max mx-auto pt-8 border-t border-slate-muted/20 flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="font-body-md text-xs opacity-50 text-center sm:text-left">
          © {new Date().getFullYear()} Trucare Medical Wellness. All Rights Reserved. Owned by METX Pharmaceuticals.
        </p>
        <div className="flex gap-6 flex-wrap justify-center">
          <span className="font-label-caps text-[10px] tracking-widest opacity-40">ISO CERTIFIED</span>
          <span className="font-label-caps text-[10px] tracking-widest opacity-40">GMP COMPLIANT</span>
          <span className="font-label-caps text-[10px] tracking-widest opacity-40">PARABEN FREE</span>
        </div>
      </div>
    </footer>
  );
};
