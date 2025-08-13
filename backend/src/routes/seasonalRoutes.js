const express = require('express');
const router = express.Router();
const {
  getSeasonalIngredients,
  getSeasonalRecipes,
  getCurrentSeason
} = require('../controllers/seasonalController');

router.get('/', getSeasonalIngredients);
router.get('/recipes', getSeasonalRecipes);
router.get('/current', getCurrentSeason);

module.exports = router;