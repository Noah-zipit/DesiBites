const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getRecipeSuggestions,
  generateShoppingList,
  getCookingTips,
  generateRecipeModifications
} = require('../controllers/aiController');

// Public routes
router.post('/suggestions', getRecipeSuggestions);
router.get('/cooking-tips/:recipeId', getCookingTips);
router.post('/recipe-modifications', generateRecipeModifications);

// Protected routes
router.post('/shopping-list', protect, generateShoppingList);

module.exports = router;