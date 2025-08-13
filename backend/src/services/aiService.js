const axios = require('axios');
const Recipe = require('../models/Recipe');
const { GEMINI_API_KEY, GEMINI_API_URL } = require('../config/env');

// Function to generate recipe suggestions based on ingredients
exports.getRecipeSuggestions = async (ingredients) => {
  try {
    // Format ingredients for the prompt
    const ingredientsList = ingredients.join(', ');
    
    // Prepare prompt for Gemini
    const prompt = `
      I have these ingredients: ${ingredientsList}
      
      Please suggest 3 recipes I can make with these ingredients, with an emphasis on Indian and international cuisines. Each recipe should include:
      1. Name
      2. Brief description (1-2 sentences)
      3. List of ingredients with amounts
      4. Step-by-step cooking instructions
      5. Cooking time in minutes
      6. Difficulty level (Easy, Medium, or Hard)
      7. Number of servings
      8. Cuisine type (e.g., Indian, Italian, Mexican)
      9. Category (e.g., Main Course, Appetizer, Dessert)
      
      Format each recipe as a valid JSON object following this structure:
      {
        "name": "Recipe Name",
        "description": "Brief description",
        "ingredients": [
          {"name": "Ingredient1", "amount": "Amount1"},
          {"name": "Ingredient2", "amount": "Amount2"}
        ],
        "steps": ["Step 1", "Step 2", "Step 3"],
        "cookingTime": minutes,
        "difficulty": "Easy|Medium|Hard",
        "servings": number,
        "cuisine": "Cuisine type",
        "category": "Category"
      }
      
      Return a JSON array containing these 3 recipe objects, nothing else.
    `;
    
    // Call Gemini API
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4096
        }
      }
    );
    
    // Extract and parse the response
    const generatedText = response.data.candidates[0].content.parts[0].text;
    
    // Find the JSON array in the response
    const jsonMatch = generatedText.match(/```math
\s*\{[\s\S]*\}\s*```/);
    
    if (!jsonMatch) {
      throw new Error('Failed to generate valid recipe JSON');
    }
    
    // Parse the JSON array
    const recipes = JSON.parse(jsonMatch[0]);
    
    // Add additional metadata to recipes
    const enhancedRecipes = recipes.map(recipe => ({
      ...recipe,
      imageUrl: generatePlaceholderImageUrl(recipe.name),
      tags: generateTagsFromIngredients(recipe.ingredients, recipe.cuisine)
    }));
    
    return enhancedRecipes;
  } catch (error) {
    console.error('Error in AI recipe suggestion service:', error);
    
    // Fallback to database recipes if API fails
    if (ingredients.length > 0) {
      return getFallbackRecipes(ingredients);
    }
    
    throw error;
  }
};

// Function to generate shopping list from meal plan
exports.generateShoppingList = async (mealPlan) => {
  try {
    // Extract all ingredients from meal plan
    const ingredients = [];
    
    Object.values(mealPlan).forEach(day => {
      Object.values(day).forEach(meal => {
        if (meal && meal.ingredients) {
          ingredients.push(...meal.ingredients);
        }
      });
    });
    
    // Group ingredients by name
    const groupedIngredients = {};
    
    ingredients.forEach(ingredient => {
      const name = ingredient.name.toLowerCase();
      
      if (!groupedIngredients[name]) {
        groupedIngredients[name] = {
          name: ingredient.name,
          amounts: [ingredient.amount]
        };
      } else {
        groupedIngredients[name].amounts.push(ingredient.amount);
      }
    });
    
    // Convert to array
    const shoppingList = Object.values(groupedIngredients);
    
    return shoppingList;
  } catch (error) {
    console.error('Error generating shopping list:', error);
    throw error;
  }
};

// Function to generate cooking tips for a recipe
exports.getCookingTips = async (recipeId) => {
  try {
    // Get recipe details
    const recipe = await Recipe.findById(recipeId);
    
    if (!recipe) {
      throw new Error('Recipe not found');
    }
    
    // Prepare prompt for Gemini
    const prompt = `
      Please provide 5 helpful cooking tips for making ${recipe.name}, which is a ${recipe.cuisine} ${recipe.category.toLowerCase()} dish.
      
      The recipe includes these ingredients: ${recipe.ingredients.map(i => i.name).join(', ')}
      
      Format the response as a JSON array of tip objects, like this:
      [
        {"tip": "Tip 1 description"},
        {"tip": "Tip 2 description"},
        {"tip": "Tip 3 description"},
        {"tip": "Tip 4 description"},
        {"tip": "Tip 5 description"}
      ]
    `;
    
    // Call Gemini API
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024
        }
      }
    );
    
    // Extract and parse the response
    const generatedText = response.data.candidates[0].content.parts[0].text;
    
    // Find the JSON array in the response
    const jsonMatch = generatedText.match(/```math
\s*\{[\s\S]*\}\s*```/);
    
    if (!jsonMatch) {
      throw new Error('Failed to generate valid tips JSON');
    }
    
    // Parse the JSON array
    const tips = JSON.parse(jsonMatch[0]);
    
    return tips;
  } catch (error) {
    console.error('Error generating cooking tips:', error);
    
    // Fallback tips
    return [
      { tip: "Prepare all ingredients before starting to cook." },
      { tip: "Follow the recipe instructions step by step for best results." },
      { tip: "Adjust seasonings to your taste preference." },
      { tip: "Watch cooking temperatures to avoid burning." },
      { tip: "Let the dish rest for a few minutes before serving." }
    ];
  }
};

// Function to generate recipe modifications based on dietary preferences
exports.generateRecipeModifications = async (recipeId, dietaryPreferences) => {
  try {
    // Get recipe details
    const recipe = await Recipe.findById(recipeId);
    
    if (!recipe) {
      throw new Error('Recipe not found');
    }
    
    // Prepare prompt for Gemini
    const prompt = `
      I want to modify the recipe for "${recipe.name}" to accommodate these dietary preferences: ${dietaryPreferences.join(', ')}.
      
      The original recipe includes these ingredients:
      ${recipe.ingredients.map(i => `- ${i.amount} ${i.name}`).join('\n')}
      
      Please suggest modifications to make this recipe suitable for the specified dietary preferences.
      
      Format the response as a JSON object with two arrays:
      {
        "substitutions": [
          {"original": "Original ingredient", "substitute": "Substitute ingredient", "reason": "Reason for substitution"}
        ],
        "instructions": [
          "Modified instruction 1",
          "Modified instruction 2"
        ]
      }
    `;
    
    // Call Gemini API
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024
        }
      }
    );
    
    // Extract and parse the response
    const generatedText = response.data.candidates[0].content.parts[0].text;
    
    // Find the JSON object in the response
    const jsonMatch = generatedText.match(/\{\s*"substitutions[\s\S]*\}\s*/);
    
    if (!jsonMatch) {
      throw new Error('Failed to generate valid modifications JSON');
    }
    
    // Parse the JSON object
    const modifications = JSON.parse(jsonMatch[0]);
    
    return modifications;
  } catch (error) {
    console.error('Error generating recipe modifications:', error);
    
    // Fallback modifications
    return {
      substitutions: [
        { original: "Ingredient requiring substitution", substitute: "Suggested alternative", reason: "To accommodate dietary preference" }
      ],
      instructions: [
        "Modified cooking instructions to accommodate dietary preferences."
      ]
    };
  }
};

// Fallback function to get recipes from database
async function getFallbackRecipes(ingredients) {
  try {
    // Create query to find recipes that contain at least one of the ingredients
    const ingredientQueries = ingredients.map(ingredient => ({
      'ingredients.name': { $regex: new RegExp(ingredient, 'i') }
    }));
    
    const recipes = await Recipe.find({ $or: ingredientQueries })
      .limit(3)
      .populate('author', 'name');
    
    return recipes;
  } catch (error) {
    console.error('Error fetching fallback recipes:', error);
    return [];
  }
}

// Helper to generate tags from ingredients
function generateTagsFromIngredients(ingredients, cuisine) {
  const tags = [];
  
  // Add cuisine as a tag
  if (cuisine) {
    tags.push(cuisine);
  }
  
  // Check for common dietary categories
  const ingredientNames = ingredients.map(i => i.name.toLowerCase());
  
  if (!ingredientNames.some(i => i.includes('meat') || i.includes('chicken') || i.includes('beef') || i.includes('pork') || i.includes('fish'))) {
    tags.push('Vegetarian');
  }
  
  if (ingredientNames.some(i => i.includes('chicken'))) {
    tags.push('Chicken');
  }
  
  if (ingredientNames.some(i => i.includes('rice'))) {
    tags.push('Rice');
  }
  
  if (ingredientNames.some(i => i.includes('pasta') || i.includes('spaghetti'))) {
    tags.push('Pasta');
  }
  
  if (ingredientNames.some(i => i.includes('spicy') || i.includes('chili'))) {
    tags.push('Spicy');
  }
  
  // Add a quick/easy tag for recipes with few ingredients
  if (ingredients.length < 6) {
    tags.push('Quick & Easy');
  }
  
  return tags;
}

// Helper to generate placeholder image URL
function generatePlaceholderImageUrl(recipeName) {
  // In a real app, you would use a service like Unsplash API
  return `/images/default-recipe.jpg`;
}