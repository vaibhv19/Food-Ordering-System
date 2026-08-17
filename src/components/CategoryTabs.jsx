import React, { useRef, useEffect } from 'react';

export default function CategoryTabs({ 
  categories, 
  activeCategory, 
  onSelectCategory, 
  loading, 
  error, 
  onRetry 
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      const activeEl = containerRef.current.querySelector('.active-category-tab');
      if (activeEl) {
        activeEl.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [activeCategory]);

  if (loading) {
    return (
      <div className="py-6 text-center font-mono text-xs text-ink/50 animate-pulse tracking-widest">
        * * * [ TRANSMITTING MENU SECTIONS FROM OFFICE... ] * * *
      </div>
    );
  }

  if (error) {
    return (
      <div className="my-4 font-mono text-xs text-stamp-red border-2 border-dashed border-stamp-red/30 p-4 bg-stamp-red/5 flex flex-col items-center gap-2">
        <p className="font-bold">❌ ERROR: DATABASE LINK SEVERED (THEMEALDB)</p>
        <p className="text-[10px] text-ink/60">Could not retrieve food categories. Please verify connection.</p>
        <button 
          onClick={onRetry}
          className="mt-2 px-3 py-1 bg-ink text-paper hover:bg-stamp-red hover:text-white transition-colors uppercase tracking-wider text-[10px]"
        >
          [ RE-CONNECT SYSTEM ]
        </button>
      </div>
    );
  }

  return (
    <div className="w-full border-b-2 border-ink/10 py-4 relative px-4 overflow-hidden">
      {/* Visual fades indicating scrollability */}
      <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-paper to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-paper to-transparent pointer-events-none z-10" />

      <div 
        ref={containerRef}
        className="flex overflow-x-auto gap-3 pb-2 scrollbar-thin snap-x px-4"
      >
        {categories.map((cat) => {
          const isActive = cat.strCategory === activeCategory;
          return (
            <button
              key={cat.idCategory}
              onClick={() => onSelectCategory(cat.strCategory)}
              className={`snap-start px-4 py-2 flex-shrink-0 font-elite uppercase text-sm border-2 transition-all duration-150 relative ${
                isActive
                  ? 'active-category-tab border-stamp-red text-stamp-red bg-paper-dark font-bold scale-105 -rotate-1 shadow-sm'
                  : 'border-ink/20 text-ink/70 hover:border-ink hover:text-ink rotate-1 bg-white bg-opacity-30'
              }`}
              style={{
                borderRadius: isActive ? '3px 6px 3px 8px' : '2px 4px 2px 3px',
              }}
            >
              {isActive && (
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-stamp-red animate-ping" />
              )}
              {cat.strCategory}
            </button>
          );
        })}
      </div>
    </div>
  );
}
