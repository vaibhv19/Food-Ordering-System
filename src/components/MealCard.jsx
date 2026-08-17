import React from 'react';
import { Plus } from 'lucide-react';
import { mockPriceFromId } from '../api/meals';
import { useCart } from '../context/CartContext';

export default function MealCard({ meal, onSelectMeal, isFavorite, onToggleFavorite }) {
  const price = mockPriceFromId(meal.idMeal);
  const isFeatured = parseInt(meal.idMeal, 10) % 4 === 0;
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();

  const cartItem = cartItems.find((item) => item.idMeal === meal.idMeal);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleInitialAdd = (e) => {
    e.stopPropagation();
    addToCart(meal, price);
  };

  const handleIncrement = (e) => {
    e.stopPropagation();
    updateQuantity(meal.idMeal, 1);
  };

  const handleDecrement = (e) => {
    e.stopPropagation();
    if (quantity === 1) {
      removeFromCart(meal.idMeal);
    } else {
      updateQuantity(meal.idMeal, -1);
    }
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    onToggleFavorite(meal);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectMeal(meal.idMeal);
    }
  };

  const rotationOffset = (parseInt(meal.idMeal, 10) % 3) - 1; // -1, 0, or 1 deg

  return (
    <div
      onClick={() => onSelectMeal(meal.idMeal)}
      className={`border cursor-pointer transition-all duration-200 group focus-visible:ring-2 focus-visible:ring-stamp-red focus-visible:ring-offset-2 outline-none rounded-none select-none relative flex flex-col justify-between ${
        isFeatured 
          ? 'bg-paper-dark border-double border-4 border-ink col-span-1 md:col-span-2 p-5 shadow-[6px_6px_0px_0px_rgba(28,26,23,0.15)] hover:shadow-[8px_8px_0px_0px_rgba(28,26,23,0.25)]' 
          : 'bg-white border-2 border-ink/20 p-4 shadow-[4px_4px_0px_0px_rgba(28,26,23,0.08)] hover:shadow-[6px_6px_0px_0px_rgba(28,26,23,0.15)] hover:border-ink/40'
      }`}
      style={{
        transform: `rotate(${rotationOffset}deg)`,
      }}
      tabIndex={0}
      role="button"
      aria-label={`${isFeatured ? 'Signature Dish: ' : ''}${meal.strMeal}, Price: ₹${price}. Click for details and ingredients.`}
      onKeyDown={handleKeyDown}
    >
      {/* Featured Header Stamp */}
      {isFeatured && (
        <div className="absolute top-2 right-2 border-2 border-dashed border-stamp-red/70 text-stamp-red/80 font-elite text-[8px] font-bold py-0.5 px-2 uppercase tracking-widest rotate-2 z-10 bg-paper-dark">
          ★ CHEF'S SIGNATURE ★
        </div>
      )}

      {/* Main card body layout (conditional flex-row for featured on desktop) */}
      <div className={`flex flex-col h-full justify-between gap-2 ${isFeatured ? 'md:flex-row md:gap-5 md:items-stretch' : ''}`}>
        
        {/* Photo envelope frame */}
        <div className={`bg-paper-light p-2 border-2 border-ink/10 mb-3 shadow-inner relative overflow-hidden flex-shrink-0 ${
          isFeatured ? 'md:w-[45%] md:mb-0 md:flex md:items-center md:justify-center' : 'w-full'
        }`}>
          {/* Wax seal / postage stamp favorite button */}
          <button
            onClick={handleToggleFavorite}
            className={`absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center font-elite text-xs transition-all duration-150 focus-visible:ring-2 focus-visible:ring-stamp-red border-2 z-20 ${
              isFavorite
                ? 'bg-stamp-red text-paper border-double border-4 border-paper shadow-[2px_2px_0px_rgba(28,26,23,0.3)] hover:scale-105 rotate-3 font-bold'
                : 'bg-white/90 text-ink/30 border-dashed border-ink/30 hover:border-ink hover:text-ink hover:scale-105 hover:bg-white'
            }`}
            aria-label={isFavorite ? `Remove ${meal.strMeal} from saved ledger` : `Save ${meal.strMeal} to saved ledger`}
          >
            ★
          </button>

          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-44 md:h-full max-h-48 md:max-h-none object-cover filter contrast-[1.03] sepia-[0.05]"
            loading="lazy"
          />
          {/* Typewriter tag label */}
          <div className="absolute top-3 left-3 bg-ink text-paper text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider opacity-90">
            ITEM #{meal.idMeal}
          </div>
        </div>

        {/* Content detail */}
        <div className="flex flex-col justify-between flex-1">
          <div>
            <h3 className={`font-playfair text-ink font-bold leading-tight group-hover:text-stamp-red transition-colors mb-2 ${
              isFeatured ? 'text-xl md:text-2xl mt-2 md:mt-0' : 'text-lg'
            }`}>
              {meal.strMeal}
            </h3>
            {isFeatured && (
              <p className="font-mono text-[10px] text-ink/60 uppercase tracking-wide leading-relaxed mb-4 hidden md:block">
                This recipe represents the pinnacle of our culinary journal. Prepared using select ingredients matching historical ledgers.
              </p>
            )}
          </div>

          {/* Footer detailing */}
          <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-ink/10 pt-3">
            <span className="font-mono text-sm font-bold text-ink flex items-center gap-1">
              ₹{price}
            </span>

            {quantity === 0 ? (
              <button
                onClick={handleInitialAdd}
                className="border-2 border-stamp-red text-stamp-red hover:bg-stamp-red hover:text-white px-3.5 py-1 text-xs font-mono uppercase tracking-wider transition-all duration-150 stamp-btn flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-stamp-red bg-white font-bold rounded-none"
                aria-label={`Add ${meal.strMeal} to cart`}
              >
                <Plus size={12} />
                ADD
              </button>
            ) : (
              <div 
                className="flex items-center border-2 border-stamp-red bg-white font-mono rounded-none overflow-hidden transition-all duration-150 focus-within:ring-2 focus-within:ring-stamp-red h-[28px]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={handleDecrement}
                  className="px-2.5 h-full flex items-center justify-center hover:bg-stamp-red hover:text-white border-r-2 border-stamp-red font-bold text-stamp-red active:bg-ink focus-visible:bg-stamp-red focus-visible:text-white focus-visible:outline-none transition-colors w-8"
                  aria-label={`Decrease quantity of ${meal.strMeal} by one`}
                >
                  −
                </button>
                <span className="px-2 font-bold text-ink text-xs select-none min-w-[20px] text-center" aria-live="polite">
                  {quantity}
                </span>
                <button
                  onClick={handleIncrement}
                  className="px-2.5 h-full flex items-center justify-center hover:bg-stamp-red hover:text-white border-l-2 border-stamp-red font-bold text-stamp-red active:bg-ink focus-visible:bg-stamp-red focus-visible:text-white focus-visible:outline-none transition-colors w-8"
                  aria-label={`Increase quantity of ${meal.strMeal} by one`}
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
