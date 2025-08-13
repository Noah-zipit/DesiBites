const API_BASE_URL = '/api';

// Get AI recipe suggestions based on ingredients
export async function getRecipeSuggestions(ingredients) {
  try {
    const response = await fetch(`${API_BASE_URL}/ai/suggestions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ingredients })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.recipes;
  } catch (error) {
    console.error('Error getting AI suggestions:', error);
    throw error;
  }
}

// Generate shopping list from meal plan
export async function generateShoppingList(mealPlan) {
  try {
    const response = await fetch(`${API_BASE_URL}/ai/shopping-list`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify({ mealPlan })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.shoppingList;
  } catch (error) {
    console.error('Error generating shopping list:', error);
    throw error;
  }
}

// Get cooking tips for a recipe
export async function getCookingTips(recipeId) {
  try {
    const response = await fetch(`${API_BASE_URL}/ai/cooking-tips/${recipeId}`);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.tips;
  } catch (error) {
    console.error('Error getting cooking tips:', error);
    throw error;
  }
}

// Generate recipe modifications based on dietary preferences
export async function generateRecipeModifications(recipeId, dietaryPreferences) {
  try {
    const response = await fetch(`${API_BASE_URL}/ai/recipe-modifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ recipeId, dietaryPreferences })
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `API error: ${response.status}`);
    }
    
    const data = await response.json();
    return data.modifications;
  } catch (error) {
    console.error('Error generating recipe modifications:', error);
    throw error;
  }
}