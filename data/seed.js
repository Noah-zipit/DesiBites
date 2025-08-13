const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const connectDB = require('../src/config/database');
const SeasonalData = require('../src/models/SeasonalData');

// Function to seed seasonal ingredients
const seedSeasonalIngredients = async () => {
  try {
    // Read JSON file
    const data = fs.readFileSync(path.join(__dirname, 'seasonalIngredients.json'), 'utf8');
    const seasonalIngredients = JSON.parse(data);
    
    // Clear existing data
    await SeasonalData.deleteMany({});
    
    // Insert new data
    await SeasonalData.insertMany(seasonalIngredients);
    
    console.log(`${seasonalIngredients.length} seasonal ingredients inserted successfully`);
  } catch (error) {
    console.error('Error seeding seasonal ingredients:', error);
    throw error;
  }
};

// Main seed function
const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Seed seasonal ingredients
    await seedSeasonalIngredients();
    
    // Run recipe seeding (this will be handled separately by recipeSeeds.js)
    console.log('Now you can run recipeSeeds.js to seed recipes');
    
    // Disconnect from database
    await mongoose.disconnect();
    
    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seed function
seedDatabase();