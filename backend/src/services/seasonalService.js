const axios = require('axios');
const Recipe = require('../models/Recipe');
const { geocodingService } = require('./geocodingService');

// Mapping of months to seasons (Northern Hemisphere)
const northernSeasons = {
  1: 'Winter', 2: 'Winter', 3: 'Spring',
  4: 'Spring', 5: 'Spring', 6: 'Summer',
  7: 'Summer', 8: 'Summer', 9: 'Fall',
  10: 'Fall', 11: 'Fall', 12: 'Winter'
};

// Mapping of months to seasons (Southern Hemisphere)
const southernSeasons = {
  1: 'Summer', 2: 'Summer', 3: 'Fall',
  4: 'Fall', 5: 'Fall', 6: 'Winter',
  7: 'Winter', 8: 'Winter', 9: 'Spring',
  10: 'Spring', 11: 'Spring', 12: 'Summer'
};

// Seasonal ingredients database
const seasonalDatabase = {
  Spring: {
    vegetables: [
      { name: 'Asparagus', description: 'Tender spring asparagus is perfect for roasting, steaming, or adding to pasta dishes.', peakMonth: 'April' },
      { name: 'Artichokes', description: 'These spring delicacies are wonderful steamed and served with butter or aioli.', peakMonth: 'March' },
      { name: 'Peas', description: 'Sweet spring peas are delicious in risottos, pastas, and salads.', peakMonth: 'April' },
      { name: 'Spinach', description: 'Fresh spring spinach is perfect for salads and sautés.', peakMonth: 'May' },
      { name: 'Radishes', description: 'Crisp and peppery, spring radishes add a lovely crunch to salads.', peakMonth: 'May' }
    ],
    fruits: [
      { name: 'Strawberries', description: 'Sweet spring strawberries are perfect for desserts or eating fresh.', peakMonth: 'May' },
      { name: 'Rhubarb', description: 'Tart rhubarb is wonderful in pies, crumbles, and compotes.', peakMonth: 'April' }
    ],
    herbs: [
      { name: 'Mint', description: 'Fresh mint is perfect for teas, cocktails, and Mediterranean dishes.', peakMonth: 'May' },
      { name: 'Chives', description: 'Delicate chives add a mild onion flavor to spring dishes.', peakMonth: 'April' }
    ]
  },
  Summer: {
    vegetables: [
      { name: 'Tomatoes', description: 'Summer tomatoes at their peak are bursting with flavor and perfect for salads and sauces.', peakMonth: 'July' },
      { name: 'Zucchini', description: 'Versatile summer zucchini is great grilled, roasted, or in pasta dishes.', peakMonth: 'August' },
      { name: 'Corn', description: 'Sweet summer corn is delicious grilled, boiled, or added to salads and salsas.', peakMonth: 'July' },
      { name: 'Bell Peppers', description: 'Colorful summer peppers add sweetness and crunch to many dishes.', peakMonth: 'August' },
      { name: 'Eggplant', description: 'Summer eggplant is perfect for grilling, roasting, or making into baba ganoush.', peakMonth: 'August' }
    ],
    fruits: [
      { name: 'Watermelon', description: 'Refreshing watermelon is the perfect summer treat.', peakMonth: 'July' },
      { name: 'Peaches', description: 'Juicy summer peaches are wonderful in desserts or eaten fresh.', peakMonth: 'July' },
      { name: 'Blueberries', description: 'Sweet summer blueberries are perfect for baking or adding to breakfast.', peakMonth: 'July' },
      { name: 'Cherries', description: 'Summer cherries are delicious in pies, clafoutis, or eaten fresh.', peakMonth: 'June' }
    ],
    herbs: [
      { name: 'Basil', description: 'Aromatic basil is essential for summer pestos and tomato dishes.', peakMonth: 'July' },
      { name: 'Cilantro', description: 'Fresh cilantro adds brightness to summer salsas and Asian dishes.', peakMonth: 'June' }
    ]
  },
  Fall: {
    vegetables: [
      { name: 'Pumpkin', description: 'Versatile fall pumpkin is perfect for soups, pies, and roasting.', peakMonth: 'October' },
      { name: 'Brussels Sprouts', description: 'Fall brussels sprouts are delicious roasted with bacon or balsamic glaze.', peakMonth: 'November' },
      { name: 'Butternut Squash', description: 'Sweet butternut squash makes wonderful fall soups and roasted dishes.', peakMonth: 'October' },
      { name: 'Kale', description: 'Hearty fall kale is perfect for salads, soups, and sautés.', peakMonth: 'November' },
      { name: 'Sweet Potatoes', description: 'Nutritious sweet potatoes are versatile in both sweet and savory fall dishes.', peakMonth: 'November' }
    ],
    fruits: [
      { name: 'Apples', description: 'Crisp fall apples are perfect for pies, crisps, and eating fresh.', peakMonth: 'October' },
      { name: 'Pears', description: 'Juicy fall pears are delicious poached, baked, or in salads.', peakMonth: 'October' },
      { name: 'Cranberries', description: 'Tart cranberries add brightness to fall and holiday dishes.', peakMonth: 'November' },
      { name: 'Grapes', description: 'Sweet fall grapes are perfect for snacking or adding to cheese boards.', peakMonth: 'September' }
    ],
    herbs: [
      { name: 'Sage', description: 'Aromatic sage pairs beautifully with fall squashes and poultry.', peakMonth: 'October' },
      { name: 'Rosemary', description: 'Robust rosemary is perfect for fall roasts and potatoes.', peakMonth: 'November' }
    ]
  },
  Winter: {
    vegetables: [
      { name: 'Cabbage', description: 'Hearty winter cabbage is great for slaws, soups, and braises.', peakMonth: 'January' },
      { name: 'Carrots', description: 'Sweet winter carrots are versatile in soups, stews, and roasts.', peakMonth: 'January' },
      { name: 'Potatoes', description: 'Comforting potatoes are winter staples for mashing, roasting, or soups.', peakMonth: 'January' },
      { name: 'Cauliflower', description: 'Versatile cauliflower can be roasted, mashed, or made into soups.', peakMonth: 'December' },
      { name: 'Turnips', description: 'Earthy turnips add depth to winter stews and roasts.', peakMonth: 'January' }
    ],
    fruits: [
      { name: 'Citrus Fruits', description: 'Bright winter citrus brings sunshine to the coldest months.', peakMonth: 'January' },
      { name: 'Pomegranates', description: 'Jewel-like pomegranate seeds add color and flavor to winter dishes.', peakMonth: 'December' },
      { name: 'Persimmons', description: 'Sweet persimmons are delicious in winter salads and desserts.', peakMonth: 'December' }
    ],
    herbs: [
      { name: 'Thyme', description: 'Versatile thyme pairs beautifully with winter roasts and stews.', peakMonth: 'December' },
      { name: 'Bay Leaf', description: 'Aromatic bay leaves add depth to winter soups and braises.', peakMonth: 'January' }
    ]
  }
};

// Get current season based on location
exports.getCurrentSeason = async (latitude, longitude) => {
  try {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; // JavaScript months are 0-indexed
    
    // Determine hemisphere and current season
    let currentSeason;
    
    if (latitude !== undefined && longitude !== undefined) {
      // If we have location data, determine hemisphere
      const isNorthernHemisphere = latitude >= 0;
      currentSeason = isNorthernHemisphere ? 
        northernSeasons[currentMonth] : 
        southernSeasons[currentMonth];
    } else {
      // Default to Northern Hemisphere if no location provided
      currentSeason = northernSeasons[currentMonth];
    }
    
    return {
      season: currentSeason,
      month: currentMonth,
      hemisphere: latitude >= 0 ? 'northern' : 'southern'
    };
  } catch (error) {
    console.error('Error determining current season:', error);
    
    // Default to current season in Northern Hemisphere
    const currentMonth = new Date().getMonth() + 1;
    return {
      season: northernSeasons[currentMonth],
      month: currentMonth,
      hemisphere: 'northern'
    };
  }
};

// Get seasonal ingredients based on location
exports.getSeasonalIngredients = async (latitude, longitude) => {
  try {
    // Get current season
    const { season, hemisphere } = await this.getCurrentSeason(latitude, longitude);
    
    // Get ingredients for the current season
    const seasonalIngredients = [];
    
    // Add vegetables
    seasonalDatabase[season].vegetables.forEach(veg => {
      seasonalIngredients.push({
        id: generateId(veg.name),
        name: veg.name,
        description: veg.description,
        category: 'Vegetable',
        season: season,
        peakMonth: veg.peakMonth,
        imageUrl: `/images/ingredients/${veg.name.toLowerCase().replace(/\s+/g, '-')}.jpg`
      });
    });
    
    // Add fruits
    seasonalDatabase[season].fruits.forEach(fruit => {
      seasonalIngredients.push({
        id: generateId(fruit.name),
        name: fruit.name,
        description: fruit.description,
        category: 'Fruit',
        season: season,
        peakMonth: fruit.peakMonth,
        imageUrl: `/images/ingredients/${fruit.name.toLowerCase().replace(/\s+/g, '-')}.jpg`
      });
    });
    
    // Add herbs
    seasonalDatabase[season].herbs.forEach(herb => {
      seasonalIngredients.push({
        id: generateId(herb.name),
        name: herb.name,
        description: herb.description,
        category: 'Herb',
        season: season,
        peakMonth: herb.peakMonth,
        imageUrl: `/images/ingredients/${herb.name.toLowerCase().replace(/\s+/g, '-')}.jpg`
      });
    });
    
    return seasonalIngredients;
  } catch (error) {
    console.error('Error getting seasonal ingredients:', error);
    throw error;
  }
};

// Get seasonal recipes
exports.getSeasonalRecipes = async (latitude, longitude) => {
  try {
    // Get seasonal ingredients
    const seasonalIngredients = await this.getSeasonalIngredients(latitude, longitude);
    
    // Extract ingredient names
    const ingredientNames = seasonalIngredients.map(ingredient => ingredient.name);
    
    // Find recipes containing seasonal ingredients
    const ingredientQueries = ingredientNames.map(name => ({
      'ingredients.name': { $regex: new RegExp(name, 'i') }
    }));
    
    const recipes = await Recipe.find({ $or: ingredientQueries })
      .sort({ createdAt: -1 })
      .limit(10)
      .populate('author', 'name profileImage');
    
    // Mark recipes as seasonal
    const seasonalRecipes = recipes.map(recipe => {
      const recipeObj = recipe.toObject();
      recipeObj.isSeasonal = true;
      return recipeObj;
    });
    
    return seasonalRecipes;
  } catch (error) {
    console.error('Error getting seasonal recipes:', error);
    throw error;
  }
};

// Helper function to generate an ID
function generateId(name) {
  return name.toLowerCase().replace(/\s+/g, '-');
}