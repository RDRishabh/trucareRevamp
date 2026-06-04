'use client';

import * as React from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft, Calendar, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ClientProps {
  slug: string;
}

interface PolicyContent {
  title: string;
  lastUpdated: string;
  sections: { title: string; paragraphs: string[] }[];
}

const policyData: Record<string, PolicyContent> = {
  privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'February 15, 2025',
    sections: [
      {
        title: '1. Information We Collect',
        paragraphs: [
          'We collect information directly from you when you register on our site, place an order, or subscribe to our medical journal. This information includes your name, email address, physical shipping address, phone number, and transaction logs.',
          'Additionally, our systems automatically gather metadata regarding your browser session, IP addresses, and page navigation history to optimize web portal performance.'
        ]
      },
      {
        title: '2. How We Use Your Data',
        paragraphs: [
          'The data we harvest is processed specifically to fulfill orders, verify transaction integrity, send newsletters, and personalize your clinical browsing experience.',
          'Your medical inquiries are private, and your personal data will never be sold, exchanged, or transferred to third parties without your explicit authorization, except as required by compliance laws.'
        ]
      },
      {
        title: '3. Data Security Measures',
        paragraphs: [
          'We implement state-of-the-art administrative and technical security measures. All credit transactions are executed via secure third-party gateway partners using PCI-DSS standards, and personal data is encrypted at rest using industry-recognized cryptographic certificates.'
        ]
      }
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    lastUpdated: 'February 15, 2025',
    sections: [
      {
        title: '1. Intellectual Property & Ownership',
        paragraphs: [
          'This website and all original content (including product formulation sheets, text, brand graphics, and clinical illustrations) are the exclusive property of METX Pharmaceuticals Private Limited.',
          'Unauthorized replication or utilization of any trademarked brand assets is strictly prohibited and subject to legal prosecution.'
        ]
      },
      {
        title: '2. Product Usage Disclaimers',
        paragraphs: [
          'TRUCARE products (Arthraid, Eze Gel, and MGT Capsules) are preventive and reactive supplements and topical formulations. They are not intended to diagnose, cure, or prevent any chronic disease.',
          'Always consult a certified medical practitioner before integrating dietary supplements into your routine, especially if you have pre-existing cardiovascular or muscular conditions.'
        ]
      },
      {
        title: '3. Limitation of Liability',
        paragraphs: [
          'METX Pharmaceuticals shall not be held liable for any damages resulting from improper application or dosage of topical oils and softgel capsules.',
          'Users are responsible for reviewing ingredient list sheets to identify personal botanical allergens prior to use.'
        ]
      }
    ]
  },
  shipping: {
    title: 'Shipping & Delivery Policy',
    lastUpdated: 'February 15, 2025',
    sections: [
      {
        title: '1. Processing & Transit Windows',
        paragraphs: [
          'All orders are processed and verified within 24–48 business hours. Orders are not processed on Sundays or national holidays.',
          'Standard domestic shipping is completed within 3 to 5 business days from the dispatch timestamp. A tracking number will be delivered via email once the carrier scans the parcel.'
        ]
      },
      {
        title: '2. Shipping Fees',
        paragraphs: [
          'We offer free standard shipping on orders containing a subtotal of Rs. 1000.00 or above.',
          'For orders below Rs. 1000.00, a flat shipping and handling fee of Rs. 50.00 is charged at checkout.'
        ]
      },
      {
        title: '3. Damaged Shipments & Seals',
        paragraphs: [
          'Our clinical products are sealed using medical-grade safety wraps. If you receive a box with a compromised seal, do not accept the package and notify support at once.',
          'Transit damage must be reported within 24 hours of delivery, accompanied by digital photos, to initiate a free replacement order.'
        ]
      }
    ]
  },
  refund: {
    title: 'Cancellation & Refund Policy',
    lastUpdated: 'February 15, 2025',
    sections: [
      {
        title: '1. Cancellations',
        paragraphs: [
          'You may request order cancellation prior to dispatch. Once an order is handed over to the courier service and a tracking VPA is generated, cancellations cannot be processed.'
        ]
      },
      {
        title: '2. Hygiene & Returns',
        paragraphs: [
          'Due to the clinical and hygienic nature of botanical supplements and topical oils, open bottles or broken safety wrap containers cannot be returned.',
          'Unopened items in original factory packaging may be returned within 7 days of delivery for a partial refund or exchange.'
        ]
      },
      {
        title: '3. Refund Disbursement',
        paragraphs: [
          'Refund approvals are processed within 5 business days after our laboratory inspects the returned items. Approved refunds are credited back to the original payment source (Card, UPI) and may take 3-7 days to reflect in your banking statement.'
        ]
      }
    ]
  }
};

export const PolicyClient: React.FC<ClientProps> = ({ slug }) => {
  // Retrieve corresponding policy or fallback to privacy
  const data = policyData[slug] || policyData.privacy;

  return (
    <main className="flex-grow min-h-screen bg-surface-container-low pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Navigation back */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 font-mono-labs text-[10px] text-outline hover:text-primary uppercase tracking-wider font-semibold mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        {/* Policy Header Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-deep text-pure-white p-8 md:p-12 rounded-2xl border border-slate-muted shadow-xl relative overflow-hidden mb-12"
        >
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-12 -left-12 w-32 h-32 border-8 border-success-teal rounded-full"></div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 border-[12px] border-success-teal rounded-full"></div>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-success-teal/20 border border-success-teal/30 rounded text-[10px] font-mono-labs tracking-wider font-semibold uppercase text-success-teal">
                <ShieldCheck className="w-3.5 h-3.5" />
                OFFICIAL POLICY
              </div>
              <h1 className="font-hanken text-3xl md:text-5xl font-bold uppercase tracking-tight text-pure-white">
                {data.title}
              </h1>
            </div>
            
            <div className="flex items-center gap-2 font-mono-labs text-xs text-medical-gray-dark/70">
              <Calendar className="w-4 h-4 text-success-teal" />
              <span>UPDATED: {data.lastUpdated}</span>
            </div>
          </div>
        </motion.div>

        {/* Policy Contents */}
        <div className="space-y-8 bg-pure-white p-8 md:p-12 border border-medical-gray-dark rounded-xl shadow-sm">
          {data.sections.map((section, idx) => (
            <div key={idx} className="space-y-4 group">
              <h2 className="font-hanken text-lg font-bold text-slate-deep uppercase tracking-wide flex items-center gap-2 border-b border-medical-gray-dark/50 pb-2">
                <FileText className="w-4 h-4 text-primary opacity-60 group-hover:scale-115 transition-transform" />
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="font-inter text-sm text-on-surface-variant leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ))}
          
          {/* Support Note */}
          <div className="bg-medical-gray border border-medical-gray-dark p-6 rounded-xl mt-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="space-y-1">
              <p className="font-hanken text-sm font-bold text-slate-deep">Have Questions About Our Policies?</p>
              <p className="font-inter text-xs text-on-surface-variant">Our clinical support agents are standing by to offer guidance.</p>
            </div>
            <Link 
              href="/contact" 
              className="px-6 py-2.5 bg-secondary text-pure-white font-cta-label text-xs uppercase tracking-widest rounded hover:bg-primary transition-colors flex items-center gap-2 active:scale-95 font-bold"
            >
              Contact Support
              <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
};
