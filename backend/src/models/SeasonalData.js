const mongoose = require('mongoose');

const SeasonalDataSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Vegetable', 'Fruit', 'Herb', 'Other']
  },
  season: {
    type: String,
    required: [true, 'Season is required'],
    enum: ['Spring', 'Summer', 'Fall', 'Winter']
  },
  peakMonth: {
    type: String
  },
  hemisphere: {
    type: String,
    default: 'northern',
    enum: ['northern', 'southern']
  },
  imageUrl: {
    type: String
  },
  id: {
    type: String,
    required: [true, 'ID is required'],
    unique: true
  }
});

module.exports = mongoose.model('SeasonalData', SeasonalDataSchema);