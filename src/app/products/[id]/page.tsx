import * as React from 'react';
import { ProductDetailClient } from './ProductDetailClient';
import type { Metadata } from 'next';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return [
    { id: 'arthraid-oil' },
    { id: 'eze-gel' },
    { id: 'mgt-capsules' },
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const nameMap: Record<string, string> = {
    'arthraid-oil': 'Arthraid Joint Pain Oil',
    'eze-gel': 'Eze Pain Relief Gel',
    'mgt-capsules': 'MGT PLUS Capsules',
  };
  
  const title = nameMap[id] || 'Clinical Product Details';
  
  return {
    title: `${title} | TRUCARE Medical Wellness`,
    description: 'Scientifically backed botanical relief solutions for joint stiffness and muscle soreness.',
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <ProductDetailClient id={id} />;
}
