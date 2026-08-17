const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Deterministically generates a stable price for a meal based on its ID.
 * Returns a number like 14.99.
 */
export function mockPriceFromId(idMeal) {
  const id = parseInt(idMeal, 10) || 52772;
  // Deterministic spread between $6.99 and $29.99
  const hash = (id * 37) % 24; // 0 to 23
  const price = 6.99 + hash + ((id % 10) / 10);
  return Number(price.toFixed(2));
}

/**
 * Fetches all meal categories.
 */
export async function fetchCategories() {
  try {
    const res = await fetch(`${BASE_URL}/categories.php`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return (data.categories || []).filter(
      (cat) => !cat.strCategory.toLowerCase().includes('beef')
    );
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
}

/**
 * Fetches meals in a specific category.
 */
export async function fetchMealsByCategory(category) {
  try {
    const res = await fetch(`${BASE_URL}/filter.php?c=${encodeURIComponent(category)}`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return (data.meals || []).filter(
      (meal) => !meal.strMeal.toLowerCase().includes('beef')
    );
  } catch (error) {
    console.error(`Error fetching meals for category ${category}:`, error);
    throw error;
  }
}

/**
 * Fetches full details for a specific meal.
 */
export async function fetchMealDetail(idMeal) {
  try {
    const res = await fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(idMeal)}`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data.meals ? data.meals[0] : null;
  } catch (error) {
    console.error(`Error fetching meal details for ID ${idMeal}:`, error);
    throw error;
  }
}
