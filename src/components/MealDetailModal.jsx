import React, { useEffect, useState, useRef } from 'react';
import { X } from 'lucide-react';
import { fetchMealDetail } from '../api/meals';

export default function MealDetailModal({ mealId, onClose, onAddToCart, price }) {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const modalRef = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    // Record focused element to return focus later
    previousFocus.current = document.activeElement;
    
    const loadMealDetail = async () => {
      if (!mealId) return;
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMealDetail(mealId);
        if (data) {
          setMeal(data);
        } else {
          setError('Ticket not found in ledger.');
        }
      } catch (err) {
        setError('Could not retrieve culinary instructions.');
      } finally {
        setLoading(false);
      }
    };

    loadMealDetail();

    // Close on escape key press
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocus.current) {
        previousFocus.current.focus();
      }
    };
  }, [mealId, onClose]);

  // Trap focus inside modal
  useEffect(() => {
    if (!loading && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [tabindex="0"], a, input, select, textarea'
      );
      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      }
    }
  }, [loading]);

  if (!mealId) return null;

  const handleOutsideClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      onClose();
    }
  };

  const getIngredientsList = (mealData) => {
    const list = [];
    for (let i = 1; i <= 20; i++) {
      const name = mealData[`strIngredient${i}`];
      const measure = mealData[`strMeasure${i}`];
      if (name && name.trim()) {
        list.push(`${measure ? measure.trim() : ''} ${name.trim()}`);
      }
    }
    return list;
  };

  const ingredients = meal ? getIngredientsList(meal) : [];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/65 backdrop-blur-sm transition-opacity duration-200"
      onClick={handleOutsideClick}
    >
      <div 
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-2xl bg-paper-light border-4 border-ink shadow-[12px_12px_0px_0px_rgba(28,26,23,0.25)] p-6 relative max-h-[85vh] overflow-y-auto flex flex-col justify-between transition-transform duration-300 scale-100 rounded-none"
      >
        {/* Tear border decoration */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-dashed border-t border-ink/20" />

        {loading ? (
          <div className="py-24 text-center font-mono text-xs text-ink/50 animate-pulse tracking-widest">
            * * * [ DECRYPTING CULINARY TICKET... ] * * *
          </div>
        ) : error || !meal ? (
          <div className="py-16 text-center font-mono text-xs text-stamp-red flex flex-col items-center gap-3">
            <p className="font-bold">❌ {error || 'Recipe detail not found.'}</p>
            <button 
              onClick={onClose}
              className="px-4 py-1.5 border-2 border-ink bg-ink text-paper hover:bg-stamp-red hover:border-stamp-red hover:text-white uppercase tracking-wider text-[10px] font-bold"
            >
              [ DISMISS TICKET ]
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b-2 border-dashed border-ink/20 pb-4">
              <div>
                <p className="font-mono text-[9px] text-stamp-red tracking-widest uppercase font-bold">
                  {meal.strCategory} // Origin: {meal.strArea}
                </p>
                <h2 id="modal-title" className="font-playfair text-2xl md:text-3xl text-ink font-bold mt-1">
                  {meal.strMeal}
                </h2>
                <p className="font-mono text-xs text-ink font-semibold mt-1">
                  PRESET VALUE: <span className="text-sm font-bold text-stamp-green">${price.toFixed(2)}</span>
                </p>
              </div>
              <button 
                onClick={onClose}
                className="p-1 border border-ink/10 hover:border-ink hover:text-stamp-red transition-all duration-150"
                aria-label="Close recipe detail modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Content Grid */}
            <div className="flex flex-col md:flex-row gap-6">
              
              {/* Polaroid Frame */}
              <div className="w-full md:w-5/12 flex-shrink-0">
                <div className="bg-white p-2.5 border-2 border-ink/15 shadow-[4px_4px_0px_0px_rgba(28,26,23,0.06)] -rotate-1">
                  <img 
                    src={meal.strMealThumb} 
                    alt={meal.strMeal}
                    className="w-full h-44 object-cover filter contrast-[1.02] sepia-[0.03]"
                  />
                  <div className="font-mono text-[8px] text-ink/50 text-center mt-2 uppercase tracking-wider">
                    Ledger ID: {meal.idMeal}
                  </div>
                </div>
              </div>

              {/* Ingredients */}
              <div className="flex-1 bg-white bg-opacity-30 p-4 border-2 border-ink/10 shadow-[4px_4px_0px_0px_rgba(28,26,23,0.04)]">
                <h4 className="font-elite text-xs text-stamp-red uppercase font-semibold mb-2">
                  // Ingredient Index
                </h4>
                <ul className="font-mono text-xs text-ink/80 list-disc pl-4 space-y-1">
                  {ingredients.map((ing, index) => (
                    <li key={index} className="leading-tight">
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Cooking Instructions */}
            <div className="bg-white bg-opacity-30 p-4 border-2 border-ink/10 shadow-[4px_4px_0px_0px_rgba(28,26,23,0.04)]">
              <h4 className="font-elite text-xs text-stamp-red uppercase font-semibold mb-2">
                // Preparation Script
              </h4>
              <p className="font-mono text-xs text-ink/75 leading-relaxed whitespace-pre-line text-justify">
                {meal.strInstructions}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="border-t-2 border-dashed border-ink/20 pt-4 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
              <span className="font-mono text-[9px] text-ink/40 uppercase tracking-wider">
                Simulated Cafe Menu ticket // vite-react-tailwind
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    onAddToCart(meal, price);
                    onClose();
                  }}
                  className="px-4 py-2 border-2 border-stamp-red bg-stamp-red text-white hover:bg-ink hover:border-ink transition-colors font-mono text-xs uppercase tracking-wider stamp-btn focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-stamp-red font-bold rounded-none"
                >
                  [ ADD TO CHECK: ${price.toFixed(2)} ]
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 border-2 border-ink hover:bg-ink hover:text-paper font-mono text-xs uppercase tracking-wider transition-colors font-bold rounded-none"
                >
                  CLOSE
                </button>
              </div>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
