import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useCart } from './context/CartContext';
import MenuPage from './pages/MenuPage';
import CheckoutPage from './pages/CheckoutPage';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const { cartItemCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col max-w-6xl mx-auto border-l border-r border-ink/10 bg-paper shadow-2xl relative">
        
        {/* Header */}
        <header className="border-b-2 border-dashed border-ink/20 py-6 px-4 md:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Link to="/" className="inline-block hover:opacity-90 focus-visible:ring-2 focus-visible:ring-stamp-red focus-visible:ring-offset-2">
              <h1 className="font-elite text-3xl md:text-4xl text-ink tracking-tight uppercase font-bold">
                The Tiffin Dispatch
              </h1>
              <span className="font-playfair text-lg md:text-xl text-stamp-red block italic -mt-1 font-semibold">
                Dabbawalas of the Courier Press
              </span>
            </Link>
          </div>
          
          <div className="flex items-center gap-4 font-mono text-sm self-start sm:self-auto">
            <Link to="/" className="hover:text-stamp-red transition-colors focus-visible:ring-2 focus-visible:ring-stamp-red px-2 py-1">
              [ 1. MENU ]
            </Link>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="hover:text-stamp-red transition-colors focus-visible:ring-2 focus-visible:ring-stamp-red px-2 py-1 font-mono flex items-center gap-1.5"
              aria-label={`Open active ordering slip. ${cartItemCount} items added.`}
            >
              [ 🧾 TICKET ({cartItemCount}) ]
            </button>
            <Link to="/checkout" className="hover:text-stamp-red transition-colors focus-visible:ring-2 focus-visible:ring-stamp-red px-2 py-1">
              [ 2. CHECKOUT ]
            </Link>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<MenuPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t-2 border-double border-ink/30 mt-auto bg-paper-dark/15 select-none print:hidden">
          <div className="max-w-4xl mx-auto py-8 px-4 md:px-8 flex flex-col items-center text-center gap-4 font-mono text-[10px] text-ink/60 uppercase">
            <div className="w-full h-1 border-t border-dashed border-ink/10" />
            
            <div className="flex flex-col gap-1.5">
              <span className="font-elite text-xs tracking-wider text-ink font-bold">THE TIFFIN DISPATCH</span>
              <span>Sector Alpha II, Greater Noida, Uttar Pradesh - 201308 // Dispatch Terminal #01</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-[9px] text-ink/40 border-y border-dashed border-ink/20 py-2.5 w-full">
              <span>HOURS: DAILY 12:00 – 23:00</span>
              <span>KITCHEN CLOSES: 22:30</span>
              <span>TELEPHONE: +91 98123 45678</span>
            </div>

            <p className="font-playfair text-xs italic text-ink/50 lowercase py-1 select-text">
              "we thank you for your patronage. pleasure in taste is a chronicle of life."
            </p>

            <div className="w-full h-1 border-t border-dashed border-ink/10" />

            <span className="text-[8px] text-ink/30 tracking-widest pt-2">
              Syllabus Project // IBM Full Stack Web Dev - Module IV // Simulated Restaurant Ticket
            </span>
          </div>
        </footer>

        {/* Cart Drawer */}
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </Router>
  );
}
