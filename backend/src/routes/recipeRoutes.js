const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getRecipes,
  getFeaturedRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe,
  rateRecipe,
  getRelatedRecipes,
  getCategories,
  getCuisines
} = require('../controllers/recipeController');

// Public routes
router.get('/', getRecipes);
router.get('/featured', getFeaturedRecipes);
router.get('/categories', getCategories);
router.get('/cuisines', getCuisines);
router.get('/:id', getRecipeById);
router.get('/related/:id', getRelatedRecipes);

// Protected routes
router.post('/', protect, createRecipe);
router.put('/:id', protect, updateRecipe);
router.delete('/:id', protect, deleteRecipe);
router.post('/:id/rate', protect, rateRecipe);

module.exports = router;