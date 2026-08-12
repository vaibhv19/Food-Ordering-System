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

  const { addToCart } = useCart();

  const handleSelectMeal = (idMeal) => {
    setSelectedMealId(idMeal);
  };

  const handleAddToCart = (meal, price) => {
    addToCart(meal, price);
  };

  return (
    <div className="p-4 md:p-8 flex flex-col gap-6">
      <div>
        <h2 className="font-playfair text-3xl md:text-4xl text-ink font-bold">
          L'Étoile Monospaced Cafe Menu
        </h2>
        <p className="font-mono text-xs text-ink/60 mt-1 uppercase tracking-wider">
          EST. 2026 // KITCHEN TICKETS AND SPECIALS
        </p>
      </div>

      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        loading={categoriesLoading}
        error={categoriesError}
        onRetry={loadCategories}
      />
      
      <MenuGrid
        meals={meals}
        loading={mealsLoading}
        error={mealsError}
        onSelectMeal={handleSelectMeal}
        onAddToCart={handleAddToCart}
        onRetry={() => loadMeals(activeCategory)}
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
