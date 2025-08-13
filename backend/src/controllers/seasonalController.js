const seasonalService = require('../services/seasonalService');

// Get seasonal ingredients based on location
exports.getSeasonalIngredients = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;
    
    let latitude, longitude;
    
    if (lat && lng) {
      latitude = parseFloat(lat);
      longitude = parseFloat(lng);
      
      // Validate coordinates
      if (isNaN(latitude) || isNaN(longitude) || 
          latitude < -90 || latitude > 90 || 
          longitude < -180 || longitude > 180) {
        return res.status(400).json({ 
          success: false,
          message: 'Invalid coordinates. Latitude must be between -90 and 90, longitude between -180 and 180.'
        });
      }
    }
    
    const seasonalIngredients = await seasonalService.getSeasonalIngredients(latitude, longitude);
    
    res.status(200).json({
      success: true,
      ingredients: seasonalIngredients
    });
  } catch (error) {
    next(error);
  }
};

// Get seasonal recipes
exports.getSeasonalRecipes = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;
    
    let latitude, longitude;
    
    if (lat && lng) {
      latitude = parseFloat(lat);
      longitude = parseFloat(lng);
    }
    
    const seasonalRecipes = await seasonalService.getSeasonalRecipes(latitude, longitude);
    
    res.status(200).json({
      success: true,
      recipes: seasonalRecipes
    });
  } catch (error) {
    next(error);
  }
};

// Get current season
exports.getCurrentSeason = async (req, res, next) => {
  try {
    const { lat, lng } = req.query;
    
    let latitude, longitude;
    
    if (lat && lng) {
      latitude = parseFloat(lat);
      longitude = parseFloat(lng);
    }
    
    const season = await seasonalService.getCurrentSeason(latitude, longitude);
    
    res.status(200).json({
      success: true,
      season
    });
  } catch (error) {
    next(error);
  }
};