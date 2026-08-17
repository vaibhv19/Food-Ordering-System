import React, { useEffect, useRef } from 'react';
import { X, Trash2, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function CartDrawer({ isOpen, onClose }) {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const drawerRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousFocus.current = document.activeElement;
      
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);

      // Simple delayed focus trap
      const timer = setTimeout(() => {
        if (drawerRef.current) {
          const focusables = drawerRef.current.querySelectorAll(
            'button, [tabindex="0"], a'
          );
          if (focusables.length > 0) {
            focusables[0].focus();
          }
        }
      }, 50);

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        clearTimeout(timer);
        if (previousFocus.current) {
          previousFocus.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleOutsideClick = (e) => {
    if (drawerRef.current && !drawerRef.current.contains(e.target)) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-ink/50 backdrop-blur-xs transition-opacity duration-200"
      onClick={handleOutsideClick}
    >
      {/* Drawer body */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Active food ordering slip drawer"
        className="w-full max-w-sm bg-paper-light border-l-4 border-ink shadow-[-8px_0px_0px_0px_rgba(28,26,23,0.15)] flex flex-col h-full relative rounded-none"
      >
        {/* Header toolbar */}
        <div className="p-4 border-b border-ink/10 flex items-center justify-between font-mono bg-paper">
          <span className="text-xs font-bold text-stamp-red font-elite tracking-wider">
            🧾 ACTIVE KITCHEN SLIP
          </span>
          <button
            onClick={onClose}
            className="p-1 border border-ink/10 hover:border-ink hover:text-stamp-red transition-all"
            aria-label="Close cart ticket drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Paper Guest Check */}
        <div className="flex-1 overflow-y-auto p-5 font-mono text-xs flex flex-col">
          <div className="text-center mb-6">
            <h3 className="font-elite text-base uppercase font-bold text-ink">GUEST CHECK</h3>
            <p className="text-[10px] text-ink/50 mt-0.5">L'ÉTOILE MONOSPACED CAFE</p>
            <p className="text-[8px] text-ink/30">-----------------------------</p>
            <p className="text-[9px] text-ink/40">SIMULATION TICKET // TABLE #01</p>
            <p className="text-[8px] text-ink/30">-----------------------------</p>
          </div>

          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center text-ink/40">
              <span className="mb-2 font-elite uppercase text-xs tracking-wider">[ SLIP IS EMPTY ]</span>
              <span className="text-[10px]">SELECT ITEMS TO APPEND TO RECEIPT</span>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between">
              
              {/* Item Rows */}
              <div className="space-y-3.5">
                {cartItems.map((item) => (
                  <div 
                    key={item.idMeal} 
                    className="flex flex-col gap-1 border-b border-dashed border-ink/15 pb-2.5"
                  >
                    <div className="flex justify-between items-start gap-3">
                      <span className="font-bold text-ink font-sans text-xs break-words max-w-[70%]">
                        {item.strMeal}
                      </span>
                      <span className="font-bold shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-ink/50 mt-1">
                      <span>{item.quantity} x ${item.price.toFixed(2)}</span>
                      <div className="flex items-center gap-2">
                        {/* Adjust quantities */}
                        <div className="flex items-center border-2 border-ink bg-white font-mono rounded-none">
                          <button
                            onClick={() => updateQuantity(item.idMeal, -1)}
                            className="px-2 py-0.5 hover:bg-paper-dark hover:text-stamp-red border-r-2 border-ink font-bold active:bg-ink active:text-white"
                            aria-label={`Decrease ${item.strMeal} quantity by one`}
                          >
                            -
                          </button>
                          <span className="px-1.5 font-bold text-ink">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.idMeal, 1)}
                            className="px-2 py-0.5 hover:bg-paper-dark hover:text-stamp-green font-bold active:bg-ink active:text-white"
                            aria-label={`Increase ${item.strMeal} quantity by one`}
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.idMeal)}
                          className="p-1 hover:text-stamp-red transition-colors"
                          aria-label={`Remove ${item.strMeal} entirely`}
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summary Block */}
              <div className="mt-8 border-t border-ink pt-3 font-mono">
                <div className="flex justify-between font-bold text-[11px] uppercase">
                  <span>SUBTOTAL CHARGES</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[9px] text-ink/40 mt-0.5 uppercase">
                  <span>TAX (SIMULATED 0%)</span>
                  <span>$0.00</span>
                </div>
                <p className="text-[8px] text-ink/30 my-1.5">=============================</p>
                <div className="flex justify-between font-bold text-xs text-stamp-red uppercase">
                  <span>TOTAL BILL DUE</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-[8px] text-ink/30 my-1.5">=============================</p>
              </div>

            </div>
          )}
        </div>

        {/* Jagged bottom checkout launcher */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-ink/10 bg-paper receipt-jagged relative pb-8 rounded-none">
            <Link
              to="/checkout"
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2 py-3 border-2 border-stamp-red bg-stamp-red text-white hover:bg-ink hover:border-ink hover:text-white transition-all duration-150 font-mono text-xs uppercase tracking-wider font-bold stamp-btn focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-stamp-red rounded-none"
            >
              PROCEED TO GUEST CHECK
              <ChevronRight size={14} />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
