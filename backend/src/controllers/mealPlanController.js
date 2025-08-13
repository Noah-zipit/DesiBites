const MealPlan = require('../models/MealPlan');

// Get user's meal plans
exports.getMealPlans = async (req, res, next) => {
  try {
    const mealPlans = await MealPlan.find({ user: req.user.id })
      .populate({
        path: 'meals.recipe',
        select: 'name imageUrl cookingTime'
      })
      .sort({ startDate: -1 });
    
    res.status(200).json({
      success: true,
      count: mealPlans.length,
      mealPlans
    });
  } catch (error) {
    next(error);
  }
};

// Get meal plan by ID
exports.getMealPlanById = async (req, res, next) => {
  try {
    const mealPlan = await MealPlan.findById(req.params.id)
      .populate({
        path: 'meals.recipe',
        select: 'name imageUrl cookingTime ingredients'
      });
    
    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: 'Meal plan not found'
      });
    }
    
    // Check if user owns the meal plan
    if (mealPlan.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this meal plan'
      });
    }
    
    res.status(200).json({
      success: true,
      mealPlan
    });
  } catch (error) {
    next(error);
  }
};

// Create a meal plan
exports.createMealPlan = async (req, res, next) => {
  try {
    // Add user to meal plan data
    req.body.user = req.user.id;
    
    // Create meal plan
    const mealPlan = await MealPlan.create(req.body);
    
    res.status(201).json({
      success: true,
      mealPlan
    });
  } catch (error) {
    next(error);
  }
};

// Update a meal plan
exports.updateMealPlan = async (req, res, next) => {
  try {
    let mealPlan = await MealPlan.findById(req.params.id);
    
    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: 'Meal plan not found'
      });
    }
    
    // Check if user owns the meal plan
    if (mealPlan.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this meal plan'
      });
    }
    
    // Update meal plan
    mealPlan = await MealPlan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      success: true,
      mealPlan
    });
  } catch (error) {
    next(error);
  }
};

// Delete a meal plan
exports.deleteMealPlan = async (req, res, next) => {
  try {
    const mealPlan = await MealPlan.findById(req.params.id);
    
    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: 'Meal plan not found'
      });
    }
    
    // Check if user owns the meal plan
    if (mealPlan.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this meal plan'
      });
    }
    
    await mealPlan.remove();
    
    res.status(200).json({
      success: true,
      message: 'Meal plan deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Add meal to plan
exports.addMealToPlan = async (req, res, next) => {
  try {
    const { day, mealType, recipeId, notes } = req.body;
    
    const mealPlan = await MealPlan.findById(req.params.id);
    
    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: 'Meal plan not found'
      });
    }
    
    // Check if user owns the meal plan
    if (mealPlan.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this meal plan'
      });
    }
    
    // Add meal to plan
    mealPlan.meals.push({
      day,
      mealType,
      recipe: recipeId,
      notes
    });
    
    await mealPlan.save();
    
    res.status(200).json({
      success: true,
      mealPlan
    });
  } catch (error) {
    next(error);
  }
};

// Remove meal from plan
exports.removeMealFromPlan = async (req, res, next) => {
  try {
    const { mealId } = req.params;
    
    const mealPlan = await MealPlan.findById(req.params.id);
    
    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: 'Meal plan not found'
      });
    }
    
    // Check if user owns the meal plan
    if (mealPlan.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this meal plan'
      });
    }
    
    // Remove meal from plan
    mealPlan.meals = mealPlan.meals.filter(meal => meal._id.toString() !== mealId);
    
    await mealPlan.save();
    
    res.status(200).json({
      success: true,
      mealPlan
    });
  } catch (error) {
    next(error);
  }
};

// Generate shopping list from meal plan
exports.generateShoppingList = async (req, res, next) => {
  try {
    const mealPlan = await MealPlan.findById(req.params.id)
      .populate({
        path: 'meals.recipe',
        select: 'ingredients'
      });
    
    if (!mealPlan) {
      return res.status(404).json({
        success: false,
        message: 'Meal plan not found'
      });
    }
    
    // Check if user owns the meal plan
    if (mealPlan.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this meal plan'
      });
    }
    
    // Generate shopping list
    const ingredientMap = new Map();
    
    mealPlan.meals.forEach(meal => {
      if (meal.recipe) {
        meal.recipe.ingredients.forEach(ingredient => {
          const key = ingredient.name.toLowerCase();
          
          if (ingredientMap.has(key)) {
            ingredientMap.get(key).push(ingredient.amount);
          } else {
            ingredientMap.set(key, [ingredient.amount]);
          }
        });
      }
    });
    
    // Convert map to array
    const shoppingList = Array.from(ingredientMap).map(([name, amounts]) => ({
      name,
      amounts
    }));
    
    res.status(200).json({
      success: true,
      shoppingList
    });
  } catch (error) {
    next(error);
  }
};