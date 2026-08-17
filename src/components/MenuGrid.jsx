import React from 'react';
import MealCard from './MealCard';

export default function MenuGrid({ 
  meals, 
  loading, 
  error, 
  onSelectMeal, 
  onAddToCart, 
  onRetry,
  searchActive,
  favorites = [],
  onToggleFavorite,
  isFavoritesView
}) {
  if (loading) {
    return (
      <div className="py-24 text-center font-mono text-xs text-ink/50 animate-pulse tracking-widest flex flex-col items-center justify-center gap-2">
        <span>* * * * * * * * * * * * * * * * * * * *</span>
        <span>[ TRANSMITTING DISH LIST FROM CENTRAL STORAGE ]</span>
        <span>* * * * * * * * * * * * * * * * * * * *</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-8 font-mono text-xs text-stamp-red border-2 border-dashed border-stamp-red/30 p-8 bg-stamp-red/5 flex flex-col items-center gap-2">
        <p className="font-bold">⚠️ SYSTEM ERROR: MEAL DISCOVERY FAULT</p>
        <p className="text-[10px] text-ink/60">Could not retrieve meal selections from external API server.</p>
        <button
          onClick={onRetry}
          className="mt-3 px-4 py-1.5 bg-ink text-paper hover:bg-stamp-red hover:text-white transition-colors uppercase tracking-wider text-[10px]"
        >
          [ RE-POLL KITCHEN ]
        </button>
      </div>
    );
  }

  if (meals.length === 0) {
    if (isFavoritesView) {
      return (
        <div className="py-24 text-center font-mono text-xs text-stamp-red border-2 border-dashed border-stamp-red/30 p-12 bg-stamp-red/5 select-none rounded-none w-full flex flex-col items-center gap-2">
          <p className="font-bold uppercase text-sm">★ SAVED JOURNAL IS EMPTY ★</p>
          <p className="text-[10px] text-ink/50 uppercase">Click the star button on any dish card to bookmark your favorites.</p>
        </div>
      );
    }
    if (searchActive) {
      return (
        <div className="py-16 text-center font-mono text-xs text-stamp-red border-2 border-dashed border-stamp-red/30 p-8 bg-stamp-red/5 select-none rounded-none w-full">
          <p className="font-bold">🔍 NO DISHES MATCHED YOUR SEARCH KEYWORDS</p>
          <p className="text-[10px] text-ink/60 mt-1 uppercase">Try typing a different name or browse other categories.</p>
        </div>
      );
    }
    return (
      <div className="py-24 text-center font-mono text-xs text-ink/40 border border-dashed border-ink/10 rounded-none">
        [ NO DISHES CURRENTLY REGISTERED FOR THIS CATEGORY ]
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-1">
      {meals.map((meal) => (
        <MealCard
          key={meal.idMeal}
          meal={meal}
          onSelectMeal={onSelectMeal}
          onAddToCart={onAddToCart}
          isFavorite={favorites.some(f => f.idMeal === meal.idMeal)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
