'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { 
  CreditCard, 
  Smartphone, 
  Truck, 
  CheckCircle, 
  ArrowLeft, 
  ShieldCheck, 
  ShoppingBag, 
  AlertCircle,
  QrCode,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'cod'>('card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState(0);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    phone: '',
    // Card inputs
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    // UPI ID
    upiId: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);
    setSubmitStep(1); // Verifying details

    // Simulation steps
    setTimeout(() => {
      setSubmitStep(2); // Securing payment gateway
      setTimeout(() => {
        setSubmitStep(3); // Generating transaction receipt
        setTimeout(() => {
          // Success
          const generatedId = `TRC-${Math.floor(100000 + Math.random() * 900000)}-${Math.random().toString(36).substring(2, 5).toUpperCase()}`;
          setTransactionId(generatedId);
          setIsSubmitting(false);
          setOrderSuccess(true);
          clearCart(); // clear cart state
        }, 1200);
      }, 1200);
    }, 1200);
  };

  const flatShipping = cartTotal > 1000 ? 0 : 50;
  const estimatedTax = Number((cartTotal * 0.12).toFixed(2)); // 12% medical GST
  const grandTotal = cartTotal + flatShipping + estimatedTax;

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-surface-container-low pt-32 pb-24 px-6">
        <div className="max-w-2xl mx-auto bg-pure-white border border-medical-gray-dark shadow-2xl rounded-2xl overflow-hidden">
          
          {/* Header checkmark */}
          <div className="bg-primary/5 py-12 text-center border-b border-medical-gray-dark relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute -top-12 -left-12 w-32 h-32 border-8 border-primary rounded-full"></div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 border-[12px] border-primary rounded-full"></div>
            </div>
            
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="w-20 h-20 bg-success-teal/20 text-success-teal rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle className="w-12 h-12" />
            </motion.div>
            
            <h1 className="font-hanken text-3xl font-bold uppercase tracking-tight text-slate-deep">Order Placed Successfully!</h1>
            <p className="font-mono-labs text-xs text-outline uppercase tracking-wider mt-2">Transaction ID: {transactionId}</p>
          </div>

          {/* Receipt Content */}
          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="space-y-2">
                <h4 className="font-mono-labs text-[10px] text-outline uppercase tracking-wider font-semibold">Shipping Address</h4>
                <p className="font-hanken font-bold text-slate-deep">{formData.name}</p>
                <p className="font-inter text-on-surface-variant leading-relaxed">
                  {formData.address}<br />
                  {formData.city}, {formData.zipCode}
                </p>
                <p className="font-inter text-xs text-outline">Contact: {formData.phone}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono-labs text-[10px] text-outline uppercase tracking-wider font-semibold">Payment Details</h4>
                <div className="flex items-center gap-2 text-slate-deep">
                  {paymentMethod === 'card' && (
                    <>
                      <CreditCard className="w-4 h-4 text-primary" />
                      <span className="font-inter text-sm">Credit/Debit Card (Ending in {formData.cardNumber.slice(-4) || 'XXXX'})</span>
                    </>
                  )}
                  {paymentMethod === 'upi' && (
                    <>
                      <Smartphone className="w-4 h-4 text-primary" />
                      <span className="font-inter text-sm">UPI (ID: {formData.upiId})</span>
                    </>
                  )}
                  {paymentMethod === 'cod' && (
                    <>
                      <Truck className="w-4 h-4 text-primary" />
                      <span className="font-inter text-sm">Cash on Delivery (COD)</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-on-surface-variant font-inter mt-4 leading-relaxed">
                  An email confirmation with tracking coordinates has been dispatched to <span className="font-bold text-slate-deep">{formData.email}</span>.
                </p>
              </div>
            </div>

            {/* Delivery Promise */}
            <div className="bg-medical-gray border border-medical-gray-dark p-4 rounded-xl flex gap-3 items-center">
              <Truck className="text-secondary w-5 h-5 flex-shrink-0" />
              <div>
                <p className="font-hanken text-sm font-bold text-slate-deep">Standard Clinical Delivery</p>
                <p className="font-inter text-xs text-on-surface-variant">Estimated arrival within 3 to 5 business days. Pure extraction seals intact.</p>
              </div>
            </div>

            {/* Price Breakdown Summary */}
            <div className="pt-6 border-t border-medical-gray-dark space-y-3 font-inter text-sm">
              <div className="flex justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span>Rs. {cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>GST (12% Medical Tax)</span>
                <span>Rs. {estimatedTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>Shipping</span>
                <span>{flatShipping === 0 ? 'FREE' : `Rs. ${flatShipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-slate-deep pt-3 border-t border-medical-gray-dark/50 font-hanken">
                <span>TOTAL PAID</span>
                <span className="text-secondary">Rs. {grandTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Return Link */}
            <div className="pt-8 text-center">
              <Link
                href="/shop"
                className="inline-block px-10 py-4 bg-secondary text-pure-white font-cta-label text-xs uppercase tracking-widest rounded-lg hover:bg-primary transition-all font-bold active:scale-95 shadow-md"
              >
                Continue Shopping
              </Link>
            </div>

          </div>

        </div>
      </div>
    );
  }

  return (
    <main className="flex-grow min-h-screen bg-surface-container-low pt-32 pb-24">
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
        
        {/* Navigation Link */}
        <Link 
          href="/shop" 
          className="inline-flex items-center gap-2 font-mono-labs text-[10px] text-outline hover:text-primary uppercase tracking-wider font-semibold mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          Back to Shop
        </Link>

        <h1 className="font-hanken text-3xl md:text-headline-xl text-slate-deep uppercase tracking-tight font-bold mb-10">
          Secure Checkout
        </h1>

        <AnimatePresence>
          {isSubmitting && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-deep/80 z-50 flex items-center justify-center p-6 backdrop-blur-sm"
            >
              <div className="bg-pure-white rounded-2xl p-8 max-w-sm w-full text-center border border-medical-gray-dark shadow-2xl space-y-6">
                <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                  <span className="absolute inset-0 border-4 border-medical-gray-dark rounded-full"></span>
                  <span className="absolute inset-0 border-4 border-secondary border-t-transparent rounded-full animate-spin"></span>
                </div>
                
                <h3 className="font-hanken text-lg font-bold text-slate-deep uppercase tracking-wide">
                  Processing Order
                </h3>
                
                <div className="space-y-1">
                  <p className={`text-xs font-inter transition-all duration-300 ${submitStep >= 1 ? 'text-primary font-bold' : 'text-outline'}`}>
                    {submitStep === 1 ? '● Verifying delivery parameters...' : '✓ Delivery verified'}
                  </p>
                  <p className={`text-xs font-inter transition-all duration-300 ${submitStep >= 2 ? 'text-primary font-bold' : 'text-outline'}`}>
                    {submitStep < 2 ? '○ Authorizing payment gateway...' : submitStep === 2 ? '● Authorizing payment gateway...' : '✓ Payment authorized'}
                  </p>
                  <p className={`text-xs font-inter transition-all duration-300 ${submitStep >= 3 ? 'text-primary font-bold' : 'text-outline'}`}>
                    {submitStep < 3 ? '○ Finalizing transaction...' : '● Generating receipt...'}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-pure-white border border-medical-gray-dark rounded-xl p-8 max-w-md mx-auto shadow-sm space-y-6">
            <ShoppingBag className="w-12 h-12 text-outline mx-auto" />
            <h3 className="font-hanken text-lg font-bold text-slate-deep">Your Checkout Cart is Empty</h3>
            <p className="font-inter text-sm text-on-surface-variant leading-relaxed">
              Please add premium medical wellness products to your cart before proceeding to checkout.
            </p>
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-secondary text-white font-cta-label text-xs uppercase tracking-widest rounded hover:bg-primary transition-colors"
            >
              Browse Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            
            {/* Left side: Billing & Payment form (7 cols) */}
            <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-8">
              
              {/* Shipping Form Card */}
              <div className="bg-pure-white p-8 border border-medical-gray-dark rounded-xl shadow-sm space-y-6">
                <h2 className="font-hanken text-xl font-bold uppercase tracking-wide text-slate-deep border-b border-medical-gray-dark pb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container text-xs flex items-center justify-center font-bold font-hanken">1</span>
                  Delivery Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                      Full Name
                    </label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input-minimal font-inter text-sm text-on-surface"
                      placeholder="Jane Smith"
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
                      placeholder="jane@example.com"
                      type="email"
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                    Address Detail
                  </label>
                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="form-input-minimal font-inter text-sm text-on-surface"
                    placeholder="Apartment, suite, unit, street address"
                    type="text"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="relative col-span-2">
                    <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                      City
                    </label>
                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="form-input-minimal font-inter text-sm text-on-surface"
                      placeholder="Mumbai"
                      type="text"
                      required
                    />
                  </div>

                  <div className="relative">
                    <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                      ZIP / Postal Code
                    </label>
                    <input
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="form-input-minimal font-inter text-sm text-on-surface"
                      placeholder="400001"
                      type="text"
                      maxLength={6}
                      required
                    />
                  </div>
                </div>

                <div className="relative">
                  <label className="font-mono-labs text-[10px] text-outline mb-1.5 block uppercase tracking-wider font-semibold">
                    Phone Number
                  </label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input-minimal font-inter text-sm text-on-surface"
                    placeholder="+91 XXXXX XXXXX"
                    type="tel"
                    required
                  />
                </div>

              </div>

              {/* Payment Selectors Card */}
              <div className="bg-pure-white p-8 border border-medical-gray-dark rounded-xl shadow-sm space-y-6">
                <h2 className="font-hanken text-xl font-bold uppercase tracking-wide text-slate-deep border-b border-medical-gray-dark pb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container text-xs flex items-center justify-center font-bold font-hanken">2</span>
                  Payment Protocol
                </h2>

                <div className="grid grid-cols-3 gap-4">
                  {/* Card selector */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 ${
                      paymentMethod === 'card' 
                        ? 'border-secondary bg-secondary/5 text-secondary shadow-sm font-bold' 
                        : 'border-outline-variant hover:bg-medical-gray text-outline'
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span className="font-mono-labs text-[9px] uppercase tracking-wider font-semibold">Card Payment</span>
                  </button>

                  {/* UPI selector */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 ${
                      paymentMethod === 'upi' 
                        ? 'border-secondary bg-secondary/5 text-secondary shadow-sm font-bold' 
                        : 'border-outline-variant hover:bg-medical-gray text-outline'
                    }`}
                  >
                    <Smartphone className="w-5 h-5" />
                    <span className="font-mono-labs text-[9px] uppercase tracking-wider font-semibold">UPI Transfer</span>
                  </button>

                  {/* COD selector */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-4 border rounded-xl flex flex-col items-center justify-center gap-2 cursor-pointer transition-all active:scale-95 ${
                      paymentMethod === 'cod' 
                        ? 'border-secondary bg-secondary/5 text-secondary shadow-sm font-bold' 
                        : 'border-outline-variant hover:bg-medical-gray text-outline'
                    }`}
                  >
                    <Truck className="w-5 h-5" />
                    <span className="font-mono-labs text-[9px] uppercase tracking-wider font-semibold">Cash On Delivery</span>
                  </button>
                </div>

                {/* Condition blocks for payment inputs */}
                <div className="bg-medical-gray border border-medical-gray-dark p-6 rounded-xl min-h-[140px] flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    {paymentMethod === 'card' && (
                      <motion.div
                        key="card"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-4"
                      >
                        <div className="relative">
                          <label className="font-mono-labs text-[9px] text-outline mb-1 block uppercase tracking-wider font-semibold">
                            Card Number
                          </label>
                          <input
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            className="bg-pure-white w-full border border-outline-variant rounded p-2.5 font-inter text-sm"
                            placeholder="4111 2222 3333 4444"
                            maxLength={19}
                            required={paymentMethod === 'card'}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="font-mono-labs text-[9px] text-outline mb-1 block uppercase tracking-wider font-semibold">
                              Expiry Date
                            </label>
                            <input
                              name="cardExpiry"
                              value={formData.cardExpiry}
                              onChange={handleInputChange}
                              className="bg-pure-white w-full border border-outline-variant rounded p-2.5 font-inter text-sm"
                              placeholder="MM/YY"
                              maxLength={5}
                              required={paymentMethod === 'card'}
                            />
                          </div>
                          <div>
                            <label className="font-mono-labs text-[9px] text-outline mb-1 block uppercase tracking-wider font-semibold">
                              CVV Code
                            </label>
                            <input
                              name="cardCvv"
                              value={formData.cardCvv}
                              onChange={handleInputChange}
                              className="bg-pure-white w-full border border-outline-variant rounded p-2.5 font-inter text-sm"
                              placeholder="123"
                              maxLength={3}
                              required={paymentMethod === 'card'}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {paymentMethod === 'upi' && (
                      <motion.div
                        key="upi"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-4"
                      >
                        <div className="relative">
                          <label className="font-mono-labs text-[9px] text-outline mb-1 block uppercase tracking-wider font-semibold">
                            UPI ID (VPA)
                          </label>
                          <input
                            name="upiId"
                            value={formData.upiId}
                            onChange={handleInputChange}
                            className="bg-pure-white w-full border border-outline-variant rounded p-2.5 font-inter text-sm"
                            placeholder="name@okaxis"
                            required={paymentMethod === 'upi'}
                          />
                        </div>
                        <div className="flex gap-2 items-center text-outline">
                          <QrCode className="w-4 h-4 flex-shrink-0" />
                          <span className="font-inter text-xs">Supports Google Pay, PhonePe, Paytm, and BHIM UPI networks.</span>
                        </div>
                      </motion.div>
                    )}

                    {paymentMethod === 'cod' && (
                      <motion.div
                        key="cod"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col gap-2"
                      >
                        <div className="flex items-center gap-3 text-secondary">
                          <Truck className="w-5 h-5 flex-shrink-0" />
                          <h4 className="font-hanken font-bold text-sm">Pay cash at your doorstep</h4>
                        </div>
                        <p className="font-inter text-xs text-on-surface-variant leading-relaxed">
                          Cash on Delivery incurs no additional gateway processing fees. Please ensure someone is present to accept and pay at the destination address.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Trust guarantee banner */}
                <div className="flex items-center gap-3 bg-secondary-container/20 border border-secondary-container/50 p-4 rounded-xl">
                  <ShieldCheck className="text-secondary w-5 h-5 flex-shrink-0" />
                  <span className="font-inter text-xs text-on-secondary-container">
                    PCI-DSS Compliant Encryption. Your personal security is protected by verified clinical authentication keys.
                  </span>
                </div>

              </div>

            </form>

            {/* Right side: Shopping cart item summary (5 cols) */}
            <div className="lg:col-span-5 bg-pure-white p-8 border border-medical-gray-dark rounded-xl shadow-sm space-y-6 lg:sticky lg:top-28">
              <h2 className="font-hanken text-lg font-bold uppercase tracking-wide text-slate-deep border-b border-medical-gray-dark pb-4 flex items-center justify-between">
                <span>Order Summary</span>
                <span className="font-mono-labs text-xs text-outline">{cartItems.length} items</span>
              </h2>

              {/* Items List */}
              <div className="max-h-[300px] overflow-y-auto divide-y divide-medical-gray-dark pr-2">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="flex gap-4 py-4 first:pt-0 last:pb-0 items-center">
                    <div className="w-14 h-14 bg-medical-gray border border-medical-gray-dark rounded-md overflow-hidden flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-hanken text-xs font-bold text-slate-deep truncate">{item.product.name}</h4>
                      <p className="font-mono-labs text-[9px] text-outline uppercase mt-0.5">{item.product.category}</p>
                      <p className="font-inter text-xs text-on-surface-variant mt-1 font-semibold">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-hanken text-sm font-bold text-secondary flex-shrink-0">
                      Rs. {(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pricing Totals */}
              <div className="pt-6 border-t border-medical-gray-dark space-y-3 font-inter text-sm">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Cart Subtotal</span>
                  <span>Rs. {cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Estimated GST (12%)</span>
                  <span>Rs. {estimatedTax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>Shipping Fee</span>
                  <span>{flatShipping === 0 ? 'FREE' : `Rs. ${flatShipping.toFixed(2)}`}</span>
                </div>
                
                {flatShipping > 0 && (
                  <div className="bg-primary/5 p-3 rounded text-[11px] text-primary flex gap-2 items-center">
                    <Info className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>Free shipping on orders above Rs. 1000.00!</span>
                  </div>
                )}

                <div className="flex justify-between text-lg font-bold text-slate-deep pt-4 border-t border-medical-gray-dark font-hanken">
                  <span>GRAND TOTAL</span>
                  <span className="text-secondary">Rs. {grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Submit button */}
              <button
                onClick={handlePlaceOrder}
                className="w-full py-4 bg-secondary text-white font-cta-label text-xs uppercase tracking-widest rounded-lg hover:bg-primary transition-all font-bold cursor-pointer active:scale-98 shadow shadow-secondary/15 flex items-center justify-center gap-2"
              >
                Place Secure Order
              </button>

            </div>

          </div>
        )}

      </div>
    </main>
  );
}
