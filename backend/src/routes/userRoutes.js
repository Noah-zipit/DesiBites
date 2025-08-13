const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  register,
  login,
  getProfile,
  updateProfile,
  updateProfileImage,
  addToFavorites,
  removeFromFavorites,
  getFavorites,
  getUserRecipes,
  changePassword
} = require('../controllers/userController');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/profile/image', protect, updateProfileImage);
router.put('/favorites/:recipeId', protect, addToFavorites);
router.delete('/favorites/:recipeId', protect, removeFromFavorites);
router.get('/favorites', protect, getFavorites);
router.put('/password', protect, changePassword);

// Get user's recipes
router.get('/recipes/:userId', getUserRecipes);

module.exports = router;