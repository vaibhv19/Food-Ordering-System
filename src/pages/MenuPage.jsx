import React, { useState, useEffect } from 'react';
import { fetchCategories, fetchMealsByCategory, mockPriceFromId } from '../api/meals';
import CategoryTabs from '../components/CategoryTabs';
import MenuGrid from '../components/MenuGrid';
import MealDetailModal from '../components/MealDetailModal';
import { useCart } from '../context/CartContext';

export default function MenuPage() {
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState(null);
  
  const [meals, setMeals] = useState([]);
  const [mealsLoading, setMealsLoading] = useState(false);
  const [mealsError, setMealsError] = useState(null);

  const loadCategories = async () => {
    setCategoriesLoading(true);
    setCategoriesError(null);
    try {
      const data = await fetchCategories();
      setCategories(data);
      if (data.length > 0) {
        setActiveCategory(data[0].strCategory);
      }
    } catch (err) {
      setCategoriesError(err.message || 'Failed to load categories');
    } finally {
      setCategoriesLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const loadMeals = async (category) => {
    if (!category) return;
    setMealsLoading(true);
    setMealsError(null);
    try {
      const data = await fetchMealsByCategory(category);
      setMeals(data);
    } catch (err) {
      setMealsError(err.message || 'Failed to load meals');
    } finally {
      setMealsLoading(false);
    }
  };

  useEffect(() => {
    loadMeals(activeCategory);
  }, [activeCategory]);

  const [selectedMealId, setSelectedMealId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 250);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(debouncedQuery.toLowerCase())
  );

  const { addToCart } = useCart();

  const handleSelectMeal = (idMeal) => {
    setSelectedMealId(idMeal);
  };

  const handleAddToCart = (meal, price) => {
    addToCart(meal, price);
  };

  return (
    <div className="p-4 md:p-8 flex flex-col gap-6">
      {/* Vintage Hero / Landing Cover */}
      <div className="w-full border-4 border-double border-ink p-6 md:p-8 bg-paper-dark/25 relative flex flex-col items-center text-center gap-4 select-none">
        {/* Corner ornaments */}
        <div className="absolute top-2 left-2 font-mono text-[10px] text-ink/30">❖</div>
        <div className="absolute top-2 right-2 font-mono text-[10px] text-ink/30">❖</div>
        <div className="absolute bottom-2 left-2 font-mono text-[10px] text-ink/30">❖</div>
        <div className="absolute bottom-2 right-2 font-mono text-[10px] text-ink/30">❖</div>

        {/* Vintage Awning Top Banner */}
        <div className="w-full h-3 flex mb-2 border-b border-ink/20">
          {[...Array(24)].map((_, i) => (
            <div 
              key={i} 
              className={`flex-1 h-full ${i % 2 === 0 ? 'bg-stamp-red/90' : 'bg-paper-dark'}`}
              style={{ transform: 'skewX(-15deg)' }}
            />
          ))}
        </div>

        <div>
          <span className="font-mono text-[10px] text-stamp-red uppercase tracking-widest font-bold">
            • Vintage Culinary Chronicle •
          </span>
          <h2 className="font-elite text-4xl md:text-5xl lg:text-6xl text-ink font-bold tracking-tight uppercase mt-1">
            L'Étoile Monospaced
          </h2>
          <p className="font-playfair text-lg md:text-xl text-ink/80 italic mt-1">
            "Where Typewriter Keys Meet Culinary Feasts"
          </p>
        </div>

        <div className="w-full max-w-lg border-t border-b border-dashed border-ink/30 py-3 my-1 font-mono text-xs text-ink/80 flex flex-col sm:flex-row justify-around gap-2">
          <div>
            <span className="text-[10px] text-ink/40 block">LOCATION</span>
            <span className="font-bold">74 Monospace Blvd, Courier District</span>
          </div>
          <div className="border-r border-ink/10 hidden sm:block"></div>
          <div>
            <span className="text-[10px] text-ink/40 block">HOURS DEPT.</span>
            <span className="font-bold">Daily 12:00 – 23:00</span>
          </div>
          <div className="border-r border-ink/10 hidden sm:block"></div>
          <div>
            <span className="text-[10px] text-ink/40 block">DISPATCH PH.</span>
            <span className="font-bold">42-A-89</span>
          </div>
        </div>

        {/* Vintage Stamp Logo decoration */}
        <div className="absolute -top-3 right-8 md:right-12 border-2 border-dashed border-stamp-red/35 text-stamp-red/35 font-elite text-[9px] font-bold py-1 px-3 rotate-6 uppercase tracking-wider hidden sm:block">
          APPROVED FOR DISPATCH
        </div>
      </div>

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        loading={categoriesLoading}
        error={categoriesError}
        onRetry={loadCategories}
      />

      {/* Search Ledger */}
      <div className="w-full bg-white border-2 border-ink p-4 flex flex-col sm:flex-row items-center gap-3 shadow-[4px_4px_0px_0px_rgba(28,26,23,0.08)] select-none">
        <label htmlFor="search" className="font-mono text-[10px] font-bold text-stamp-red uppercase shrink-0">
          // LEDGER SEARCH INDEX:
        </label>
        <div className="relative w-full flex-1">
          <input
            type="text"
            id="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type keywords (e.g. Pasta, Soup, Cake) to filter kitchen slips..."
            className="w-full bg-paper-light border-2 border-ink/30 focus:border-ink font-mono text-xs px-3 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-stamp-red rounded-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] text-ink/40 hover:text-stamp-red font-bold"
              aria-label="Clear search input"
            >
              [X]
            </button>
          )}
        </div>
        {searchQuery !== debouncedQuery && (
          <span className="font-mono text-[9px] text-stamp-green animate-pulse shrink-0">
            [ INDEXING... ]
          </span>
        )}
      </div>
      
      <MenuGrid
        meals={filteredMeals}
        loading={mealsLoading}
        error={mealsError}
        onSelectMeal={handleSelectMeal}
        onAddToCart={handleAddToCart}
        onRetry={() => loadMeals(activeCategory)}
        searchActive={debouncedQuery.trim() !== ''}
      />

      {selectedMealId && (
        <MealDetailModal
          mealId={selectedMealId}
          onClose={() => setSelectedMealId(null)}
          onAddToCart={handleAddToCart}
          price={mockPriceFromId(selectedMealId)}
        />
      )}
    </div>
  );
}
