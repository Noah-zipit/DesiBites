const aiService = require('../services/aiService');

// Get AI recipe suggestions based on ingredients
exports.getRecipeSuggestions = async (req, res, next) => {
  try {
    const { ingredients } = req.body;
    
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ 
        success: false,
        message: 'Please provide an array of ingredients' 
      });
    }
    
    const recipes = await aiService.getRecipeSuggestions(ingredients);
    
    res.status(200).json({
      success: true,
      recipes
    });
  } catch (error) {
    next(error);
  }
};

// Generate shopping list from meal plan
exports.generateShoppingList = async (req, res, next) => {
  try {
    const { mealPlan } = req.body;
    
    if (!mealPlan) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a meal plan'
      });
    }
    
    const shoppingList = await aiService.generateShoppingList(mealPlan);
    
    res.status(200).json({
      success: true,
      shoppingList
    });
  } catch (error) {
    next(error);
  }
};

// Get cooking tips for a recipe
exports.getCookingTips = async (req, res, next) => {
  try {
    const { recipeId } = req.params;
    
    const tips = await aiService.getCookingTips(recipeId);
    
    res.status(200).json({
      success: true,
      tips
    });
  } catch (error) {
    next(error);
  }
};

// Generate recipe modifications based on dietary preferences
exports.generateRecipeModifications = async (req, res, next) => {
  try {
    const { recipeId, dietaryPreferences } = req.body;
    
    if (!recipeId || !dietaryPreferences) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a recipe ID and dietary preferences'
      });
    }
    
    const modifications = await aiService.generateRecipeModifications(recipeId, dietaryPreferences);
    
    res.status(200).json({
      success: true,
      modifications
    });
  } catch (error) {
    next(error);
  }
};