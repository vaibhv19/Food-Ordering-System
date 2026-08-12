import React from 'react';
import { Plus } from 'lucide-react';
import { mockPriceFromId } from '../api/meals';

export default function MealCard({ meal, onSelectMeal, onAddToCart }) {
  const price = mockPriceFromId(meal.idMeal);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(meal, price);
  };

  // Safe tab-navigation click triggers
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectMeal(meal.idMeal);
    }
  };

  // Generate slightly randomized offsets to create a hand-arranged collage feel
  const rotationOffset = (parseInt(meal.idMeal, 10) % 3) - 1; // -1, 0, or 1 deg

  return (
    <div
      onClick={() => onSelectMeal(meal.idMeal)}
      className="bg-white border border-ink/10 hover:border-ink/30 transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md p-4 flex flex-col justify-between h-full group focus-visible:ring-2 focus-visible:ring-stamp-red focus-visible:ring-offset-2 outline-none rounded-none"
      style={{
        transform: `rotate(${rotationOffset}deg)`,
      }}
      tabIndex={0}
      role="button"
      aria-label={`${meal.strMeal}, Price: $${price.toFixed(2)}. Click for details and ingredients.`}
      onKeyDown={handleKeyDown}
    >
      <div>
        {/* Photo envelope frame */}
        <div className="bg-paper-light p-2 border border-ink/5 mb-3 shadow-inner relative overflow-hidden">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full h-44 object-cover filter contrast-[1.03] sepia-[0.05]"
            loading="lazy"
          />
          {/* Typewriter tag label */}
          <div className="absolute top-3 left-3 bg-ink text-paper text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider opacity-90">
            ITEM #{meal.idMeal}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-playfair text-lg text-ink font-semibold leading-tight group-hover:text-stamp-red transition-colors mb-2">
          {meal.strMeal}
        </h3>
      </div>

      {/* Footer detailing */}
      <div className="mt-4 flex items-center justify-between border-t border-ink/5 pt-3">
        <span className="font-mono text-sm font-bold text-ink">
          ${price.toFixed(2)}
        </span>

        <button
          onClick={handleAddToCart}
          className="border border-stamp-red text-stamp-red hover:bg-stamp-red hover:text-white px-3 py-1 text-xs font-mono uppercase tracking-wider transition-all duration-150 stamp-btn flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-stamp-red"
          aria-label={`Add ${meal.strMeal} to cart`}
        >
          <Plus size={12} />
          ADD
        </button>
      </div>
    </div>
  );
}
