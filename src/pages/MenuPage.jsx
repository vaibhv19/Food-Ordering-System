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

  const [activePriceTier, setActivePriceTier] = useState(null);
  const [activeDietFilter, setActiveDietFilter] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (meal) => {
    setFavorites((prev) => 
      prev.some(m => m.idMeal === meal.idMeal)
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [...prev, meal]
    );
  };

  useEffect(() => {
    if (activeCategory !== '★ SAVED LEDGER') {
      setSearchQuery('');
      setActivePriceTier(null);
      setActiveDietFilter(null);
      loadMeals(activeCategory);
    }
  }, [activeCategory]);

  useEffect(() => {
    if (activeCategory === '★ SAVED LEDGER') {
      setMeals(favorites);
    }
  }, [favorites, activeCategory]);

  const [selectedMealId, setSelectedMealId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 250);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const isINR = mockPriceFromId('52772') > 50;
  
  const priceTiers = isINR 
    ? [
        { id: 'low', label: 'Under ₹300', match: (p) => p < 300 },
        { id: 'mid', label: '₹300 – ₹500', match: (p) => p >= 300 && p <= 500 },
        { id: 'high', label: 'Over ₹500', match: (p) => p > 500 },
      ]
    : [
        { id: 'low', label: 'Under $15', match: (p) => p < 15 },
        { id: 'mid', label: '$15 – $25', match: (p) => p >= 15 && p <= 25 },
        { id: 'high', label: 'Over $25', match: (p) => p > 25 },
      ];

  const dietFilters = [
    { id: 'veg', label: 'Vegetarian', match: (meal) => {
      const cat = activeCategory.toLowerCase();
      if (cat === 'vegetarian' || cat === 'vegan') return true;
      const name = meal.strMeal.toLowerCase();
      return ['veg', 'salad', 'cheese', 'spinach', 'potato', 'mushroom', 'tomato', 'lentil', 'paneer', 'chana', 'dal'].some(k => name.includes(k));
    }},
    { id: 'vegan', label: 'Vegan Only', match: (meal) => {
      const cat = activeCategory.toLowerCase();
      if (cat === 'vegan') return true;
      const name = meal.strMeal.toLowerCase();
      return ['vegan', 'tofu', 'chana', 'dal'].some(k => name.includes(k));
    }}
  ];

  const filteredMeals = meals.filter((meal) => {
    const matchesSearch = meal.strMeal.toLowerCase().includes(debouncedQuery.toLowerCase());
    
    const price = mockPriceFromId(meal.idMeal);
    const selectedPriceTier = priceTiers.find(t => t.id === activePriceTier);
    const matchesPrice = selectedPriceTier ? selectedPriceTier.match(price) : true;
    
    const selectedDietFilter = dietFilters.find(d => d.id === activeDietFilter);
    const matchesDiet = selectedDietFilter ? selectedDietFilter.match(meal) : true;
    
    return matchesSearch && matchesPrice && matchesDiet;
  });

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
        categories={categories.length > 0 ? [...categories, { idCategory: 'fav', strCategory: '★ SAVED LEDGER' }] : []}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        loading={categoriesLoading}
        error={categoriesError}
        onRetry={loadCategories}
      />

      {/* Ledger Search & Control Station */}
      <div className="w-full bg-white border-2 border-ink p-4 flex flex-col gap-4 shadow-[4px_4px_0px_0px_rgba(28,26,23,0.08)] select-none">
        
        {/* Row 1: Search */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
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

        {/* Row 2: Filters */}
        <div className="flex flex-col md:flex-row md:items-center gap-4 border-t border-dashed border-ink/10 pt-3 text-xs font-mono">
          
          {/* Price Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-[10px] text-ink/50 uppercase font-bold">// PRICE BAND:</span>
            <div className="flex flex-wrap gap-2">
              {priceTiers.map((tier) => {
                const isSelected = activePriceTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    onClick={() => setActivePriceTier(isSelected ? null : tier.id)}
                    className={`px-2 py-1 border text-[10px] uppercase font-bold transition-all focus-visible:ring-2 focus-visible:ring-stamp-red rounded-none ${
                      isSelected 
                        ? 'border-stamp-red bg-stamp-red text-white' 
                        : 'border-ink/20 hover:border-ink bg-paper-light text-ink'
                    }`}
                  >
                    [{isSelected ? 'X' : ' '} {tier.label}]
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden md:block border-r border-ink/10 h-4" />

          {/* Dietary Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-[10px] text-ink/50 uppercase font-bold">// DIET INDEX:</span>
            <div className="flex flex-wrap gap-2">
              {dietFilters.map((diet) => {
                const isSelected = activeDietFilter === diet.id;
                return (
                  <button
                    key={diet.id}
                    onClick={() => setActiveDietFilter(isSelected ? null : diet.id)}
                    className={`px-2 py-1 border text-[10px] uppercase font-bold transition-all focus-visible:ring-2 focus-visible:ring-stamp-green rounded-none ${
                      isSelected 
                        ? 'border-stamp-green bg-stamp-green text-white' 
                        : 'border-ink/20 hover:border-ink bg-paper-light text-ink'
                    }`}
                  >
                    [{isSelected ? 'X' : ' '} {diet.label}]
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>
      
      <MenuGrid
        meals={filteredMeals}
        loading={mealsLoading}
        error={mealsError}
        onSelectMeal={handleSelectMeal}
        onAddToCart={handleAddToCart}
        onRetry={() => loadMeals(activeCategory)}
        searchActive={debouncedQuery.trim() !== '' || activePriceTier !== null || activeDietFilter !== null}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        isFavoritesView={activeCategory === '★ SAVED LEDGER'}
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
