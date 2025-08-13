const Recipe = require('../models/Recipe');
const User = require('../models/User');

// Get all recipes with filters
exports.getRecipes = async (req, res, next) => {
  try {
    const { 
      search, 
      cuisine, 
      category,
      ingredient, 
      tag, 
      difficulty, 
      time, 
      sort = 'newest',
      limit = 10, 
      page = 1 
    } = req.query;
    
    const query = {};
    
    // Search by text
    if (search) {
      query.$text = { $search: search };
    }
    
    // Filter by cuisine
    if (cuisine) {
      query.cuisine = { $regex: new RegExp(cuisine, 'i') };
    }
    
    // Filter by category
    if (category) {
      query.category = { $regex: new RegExp(category, 'i') };
    }
    
    // Filter by ingredient
    if (ingredient) {
      query['ingredients.name'] = { $regex: new RegExp(ingredient, 'i') };
    }
    
    // Filter by tag
    if (tag) {
      query.tags = { $in: [new RegExp(tag, 'i')] };
    }
    
    // Filter by difficulty
    if (difficulty) {
      query.difficulty = difficulty;
    }
    
    // Filter by cooking time
    if (time) {
      const maxTime = parseInt(time);
      if (!isNaN(maxTime)) {
        query.cookingTime = { $lte: maxTime };
      }
    }
    
    // Pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Sorting
    let sortOption = { createdAt: -1 }; // Default: newest first
    if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    } else if (sort === 'rating') {
      sortOption = { averageRating: -1 };
    } else if (sort === 'time') {
      sortOption = { cookingTime: 1 };
    }
    
    const recipes = await Recipe.find(query)
      .populate('author', 'name profileImage')
      .sort(sortOption)
      .skip(skip)
      .limit(parseInt(limit));
    
    const totalRecipes = await Recipe.countDocuments(query);
    
    res.status(200).json({
      success: true,
      currentPage: parseInt(page),
      totalPages: Math.ceil(totalRecipes / parseInt(limit)),
      totalRecipes,
      recipes
    });
  } catch (error) {
    next(error);
  }
};

// Get featured recipes
exports.getFeaturedRecipes = async (req, res, next) => {
  try {
    const featuredRecipes = await Recipe.find({ isFeatured: true })
      .populate('author', 'name profileImage')
      .limit(6);
    
    res.status(200).json({
      success: true,
      recipes: featuredRecipes
    });
  } catch (error) {
    next(error);
  }
};

// Get recipe by ID
exports.getRecipeById = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id)
      .populate('author', 'name profileImage bio')
      .populate({
        path: 'ratings.user',
        select: 'name profileImage'
      });
    
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    
    res.status(200).json({
      success: true,
      recipe
    });
  } catch (error) {
    next(error);
  }
};

// Create a new recipe
exports.createRecipe = async (req, res, next) => {
  try {
    // Add author to recipe data
    req.body.author = req.user.id;
    
    // Create recipe
    const recipe = await Recipe.create(req.body);
    
    res.status(201).json({
      success: true,
      recipe
    });
  } catch (error) {
    next(error);
  }
};

// Update a recipe
exports.updateRecipe = async (req, res, next) => {
  try {
    let recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    
    // Check if user is the author or an admin
    if (recipe.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this recipe'
      });
    }
    
    // Update recipe
    recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    res.status(200).json({
      success: true,
      recipe
    });
  } catch (error) {
    next(error);
  }
};

// Delete a recipe
exports.deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    
    // Check if user is the author or an admin
    if (recipe.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this recipe'
      });
    }
    
    await recipe.remove();
    
    res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Rate a recipe
exports.rateRecipe = async (req, res, next) => {
  try {
    const { rating, review } = req.body;
    
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Rating must be between 1 and 5'
      });
    }
    
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    
    // Check if user has already rated this recipe
    const existingRatingIndex = recipe.ratings.findIndex(
      r => r.user.toString() === req.user.id
    );
    
    if (existingRatingIndex !== -1) {
      // Update existing rating
      recipe.ratings[existingRatingIndex].rating = rating;
      recipe.ratings[existingRatingIndex].review = review || '';
      recipe.ratings[existingRatingIndex].date = Date.now();
    } else {
      // Add new rating
      recipe.ratings.push({
        user: req.user.id,
        rating,
        review: review || '',
        date: Date.now()
      });
    }
    
    await recipe.save();
    
    res.status(200).json({
      success: true,
      recipe
    });
  } catch (error) {
    next(error);
  }
};

// Get related recipes
exports.getRelatedRecipes = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    
    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found'
      });
    }
    
    // Find recipes with similar tags, cuisine, or ingredients
    const relatedRecipes = await Recipe.find({
      _id: { $ne: recipe._id },
      $or: [
        { tags: { $in: recipe.tags } },
        { cuisine: recipe.cuisine },
        { 'ingredients.name': { $in: recipe.ingredients.map(i => i.name) } }
      ]
    })
    .limit(4)
    .populate('author', 'name profileImage');
    
    res.status(200).json({
      success: true,
      recipes: relatedRecipes
    });
  } catch (error) {
    next(error);
  }
};

// Get recipe categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Recipe.distinct('category');
    
    res.status(200).json({
      success: true,
      categories
    });
  } catch (error) {
    next(error);
  }
};

// Get recipe cuisines
exports.getCuisines = async (req, res, next) => {
  try {
    const cuisines = await Recipe.distinct('cuisine');
    
    res.status(200).json({
      success: true,
      cuisines
    });
  } catch (error) {
    next(error);
  }
};