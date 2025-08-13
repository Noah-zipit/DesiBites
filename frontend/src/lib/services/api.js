const API_BASE_URL = '/api';
const MEALDB_API_BASE = 'https://www.themealdb.com/api/json/v1/1';

// Helper function to handle API responses
async function handleResponse(response) {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API error: ${response.status}`);
  }
  return response.json();
}

// Recipe API functions
export const recipeService = {
  // Get all recipes with filtering
  async getRecipes(params = {}) {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) queryParams.append(key, value);
    });
    
    const response = await fetch(`${API_BASE_URL}/recipes?${queryParams.toString()}`);
    return handleResponse(response);
  },
  
  // Get a single recipe by ID
  async getRecipeById(id) {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}`);
    return handleResponse(response);
  },
  
  // Get featured recipes
  async getFeaturedRecipes() {
    const response = await fetch(`${API_BASE_URL}/recipes/featured`);
    return handleResponse(response);
  },
  
  // Get related recipes
  async getRelatedRecipes(id) {
    const response = await fetch(`${API_BASE_URL}/recipes/related/${id}`);
    return handleResponse(response);
  },
  
  // Create a new recipe
  async createRecipe(recipeData) {
    const response = await fetch(`${API_BASE_URL}/recipes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(recipeData)
    });
    return handleResponse(response);
  },
  
  // Update a recipe
  async updateRecipe(id, recipeData) {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(recipeData)
    });
    return handleResponse(response);
  },
  
  // Delete a recipe
  async deleteRecipe(id) {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      }
    });
    return handleResponse(response);
  },
  
  // Rate a recipe
  async rateRecipe(id, rating, review) {
    const response = await fetch(`${API_BASE_URL}/recipes/${id}/rate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({ rating, review })
    });
    return handleResponse(response);
  }
};

// MealDB API functions
export const mealDbService = {
  // Get recipes by cuisine
  async getRecipesByCuisine(cuisine) {
    const response = await fetch(`${MEALDB_API_BASE}/filter.php?a=${cuisine}`);
    const data = await response.json();
    return data.meals || [];
  },
  
  // Get recipe details
  async getRecipeDetails(id) {
    const response = await fetch(`${MEALDB_API_BASE}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals ? data.meals[0] : null;
  },
  
  // Get recipes by ingredient
  async getRecipesByIngredient(ingredient) {
    const response = await fetch(`${MEALDB_API_BASE}/filter.php?i=${ingredient}`);
    const data = await response.json();
    return data.meals || [];
  },
  
  // Search recipes
  async searchRecipes(term) {
    const response = await fetch(`${MEALDB_API_BASE}/search.php?s=${term}`);
    const data = await response.json();
    return data.meals || [];
  },
  
  // Get all categories
  async getCategories() {
    const response = await fetch(`${MEALDB_API_BASE}/categories.php`);
    const data = await response.json();
    return data.categories || [];
  },
  
  // Get all cuisines (areas)
  async getCuisines() {
    const response = await fetch(`${MEALDB_API_BASE}/list.php?a=list`);
    const data = await response.json();
    return data.meals || [];
  },
  
  // Format MealDB recipe to app format
  formatRecipe(mealDbRecipe) {
    // Extract ingredients and measures
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = mealDbRecipe[`strIngredient${i}`];
      const measure = mealDbRecipe[`strMeasure${i}`];
      
      if (ingredient && ingredient.trim() !== '') {
        ingredients.push({
          name: ingredient,
          amount: measure || 'to taste'
        });
      }
    }
    
    // Split instructions into steps
    const steps = mealDbRecipe.strInstructions
      .split(/\r\n|\r|\n|\./)
      .filter(step => step.trim() !== '')
      .map(step => step.trim() + (step.endsWith('.') ? '' : '.'));
    
    return {
      id: mealDbRecipe.idMeal,
      name: mealDbRecipe.strMeal,
      description: `A delicious ${mealDbRecipe.strArea} ${mealDbRecipe.strCategory.toLowerCase()} dish.`,
      imageUrl: mealDbRecipe.strMealThumb,
      ingredients,
      steps,
      cookingTime: 30, // MealDB doesn't provide cooking time, so use a default
      difficulty: 'Medium', // MealDB doesn't provide difficulty, so use a default
      servings: 4, // MealDB doesn't provide servings, so use a default
      cuisine: mealDbRecipe.strArea,
      category: mealDbRecipe.strCategory,
      tags: [mealDbRecipe.strArea, mealDbRecipe.strCategory],
      videoUrl: mealDbRecipe.strYoutube
    };
  }
};