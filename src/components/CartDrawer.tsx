'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CartDrawer: React.FC = () => {
  const router = useRouter();
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    clearCart,
  } = useCart();

  const [checkoutSuccess, setCheckoutSuccess] = React.useState(false);

  const handleCheckout = () => {
    setIsCartOpen(false);
    router.push('/checkout');
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-screen w-full sm:max-w-md bg-pure-white shadow-2xl z-55 flex flex-col border-l border-medical-gray-dark"
          >
            {/* Header */}
            <div className="p-6 border-b border-medical-gray-dark flex justify-between items-center bg-medical-gray">
              <div className="flex items-center gap-2">
                <ShoppingBag className="text-primary w-5 h-5" />
                <h2 className="font-headline-md text-xl text-slate-deep uppercase tracking-wide">Your Cart</h2>
              </div>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setCheckoutSuccess(false);
                }}
                className="p-2 hover:bg-medical-gray-dark rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-on-surface-variant" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {checkoutSuccess ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto animate-bounce">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="font-headline-md text-2xl text-primary">Inquiry Submitted!</h3>
                  <p className="text-on-surface-variant text-body-md max-w-xs">
                    Thank you. Your wellness inquiry has been dispatched. A clinical advisor will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setCheckoutSuccess(false);
                    }}
                    className="px-6 py-2 bg-primary text-white font-cta-label text-cta-label uppercase rounded hover:bg-secondary transition-colors mt-4"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-75">
                  <ShoppingBag className="w-12 h-12 text-outline mb-2" />
                  <p className="font-body-lg text-on-surface-variant">Your shopping cart is currently empty.</p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="px-8 py-3 bg-secondary text-white font-cta-label text-cta-label uppercase rounded hover:bg-primary transition-colors"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 p-4 border border-medical-gray-dark rounded-lg bg-medical-gray/30 hover:bg-medical-gray/60 transition-colors"
                  >
                    <div className="w-20 h-20 bg-medical-gray rounded-md overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-headline-md text-sm text-slate-deep line-clamp-1">{item.product.name}</h4>
                        <p className="text-xs text-outline font-label-caps uppercase">{item.product.category}</p>
                      </div>
                      <div className="flex justify-between items-end mt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-outline-variant bg-pure-white rounded overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1.5 hover:bg-medical-gray transition-colors"
                          >
                            <Minus className="w-3 h-3 text-outline" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-slate-deep">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1.5 hover:bg-medical-gray transition-colors"
                          >
                            <Plus className="w-3 h-3 text-outline" />
                          </button>
                        </div>

                        {/* Price & Delete */}
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-sm font-bold text-secondary">Rs. {item.product.price.toFixed(2)}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1.5 text-outline hover:text-error hover:bg-error-container rounded transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {!checkoutSuccess && cartItems.length > 0 && (
              <div className="p-6 border-t border-medical-gray-dark bg-medical-gray space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-outline uppercase">Subtotal</span>
                  <span className="font-headline-md text-xl text-secondary">Rs. {cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Shipping fees and regional taxes calculated at checkout. Certified clinical products.
                </p>
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-secondary text-white font-cta-label text-cta-label uppercase tracking-widest rounded-lg hover:bg-primary transition-colors flex items-center justify-center gap-3"
                >
                  Secure Checkout
                  <X className="w-4 h-4 rotate-45" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
