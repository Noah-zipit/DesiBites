const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getMealPlans,
  getMealPlanById,
  createMealPlan,
  updateMealPlan,
  deleteMealPlan,
  addMealToPlan,
  removeMealFromPlan,
  generateShoppingList
} = require('../controllers/mealPlanController');

// All routes are protected
router.use(protect);

router.get('/', getMealPlans);
router.get('/:id', getMealPlanById);
router.post('/', createMealPlan);
router.put('/:id', updateMealPlan);
router.delete('/:id', deleteMealPlan);
router.post('/:id/meals', addMealToPlan);
router.delete('/:id/meals/:mealId', removeMealFromPlan);
router.get('/:id/shopping-list', generateShoppingList);

module.exports = router;