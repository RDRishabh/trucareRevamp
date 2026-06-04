import * as React from 'react';
import { PolicyClient } from './PolicyClient';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [
    { slug: 'privacy' },
    { slug: 'terms' },
    { slug: 'shipping' },
    { slug: 'refund' },
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const titleMap: Record<string, string> = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    shipping: 'Shipping & Delivery Policy',
    refund: 'Cancellation & Refund Policy',
  };
  
  const title = titleMap[slug] || 'Legal Policy';
  
  return {
    title: `${title} | TRUCARE Medical Wellness`,
    description: 'Official compliance and legal policies for TRUCARE supplements and pain relief products.',
  };
}

export default async function PolicyPage({ params }: PageProps) {
  const { slug } = await params;
  return <PolicyClient slug={slug} />;
}
