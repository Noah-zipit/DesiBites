const mongoose = require('mongoose');

const IngredientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Ingredient name is required'],
    trim: true,
    unique: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Vegetable', 'Fruit', 'Protein', 'Dairy', 'Grain', 'Spice', 'Herb', 'Other']
  },
  description: {
    type: String,
    trim: true
  },
  seasons: [{
    type: String,
    enum: ['Spring', 'Summer', 'Fall', 'Winter']
  }],
  nutrition: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fats: Number
  },
  imageUrl: {
    type: String
  },
  recipes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recipe'
  }]
});

// Index for text search
IngredientSchema.index({ name: 'text', description: 'text', category: 'text' });

module.exports = mongoose.model('Ingredient', IngredientSchema);