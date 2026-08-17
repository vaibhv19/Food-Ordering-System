const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Simulated price generation helper since TheMealDB does not supply price points.
 * Generates a deterministic simulated price in INR (₹150 to ₹630) based on the meal ID
 * for demonstration, styling, and checkout layout evaluation.
 */
export function mockPriceFromId(idMeal) {
  const id = parseInt(idMeal, 10) || 52772;
  // Deterministic spread between ₹150 and ₹650
  const hash = (id * 37) % 25; // 0 to 24
  const price = 150 + hash * 20; // ₹150 to ₹630
  return price;
}


/**
 * Fetches all meal categories.
 */
const INGREDIENT_BLACKLIST = [
  '52875', '53455', '53549', '52832', '52996', '53520', '52780', // Chicken category containing ham/bacon/beef stock
  '53149', // Dessert containing lard
  '53370', '53368', // Seafood containing beef stock/ham
  '53373', '53389', '52913', '53060', '53361', '52903', '53299', '53388', '52981', '52925', '53332', // Side dishes
  '52840', '53526', // Starters
  '53073', '53518', '52906', '53467', '53336', '53203', // Vegetarian containing bacon/lard/pork
  '52965', '52895', '52896' // Breakfast containing bacon
];

export async function fetchCategories() {
  try {
    const res = await fetch(`${BASE_URL}/categories.php`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return (data.categories || []).filter(
      (cat) => 
        !cat.strCategory.toLowerCase().includes('beef') &&
        !cat.strCategory.toLowerCase().includes('pork')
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
      (meal) => 
        !meal.strMeal.toLowerCase().includes('beef') &&
        !meal.strMeal.toLowerCase().includes('pork') &&
        !INGREDIENT_BLACKLIST.includes(meal.idMeal)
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
