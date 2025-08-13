const mongoose = require('mongoose');
const Recipe = require('../src/models/Recipe');
const User = require('../src/models/User');
const connectDB = require('../src/config/database');

// Sample recipe data
const recipes = [
  {
    name: "Butter Chicken",
    description: "Creamy, spiced chicken curry that's a classic Indian favorite. Rich tomato sauce with tender chicken pieces.",
    ingredients: [
      { name: "Chicken breasts", amount: "500g", unit: "g" },
      { name: "Yogurt", amount: "1/2 cup", unit: "cup" },
      { name: "Lemon juice", amount: "2 tbsp", unit: "tbsp" },
      { name: "Ginger paste", amount: "1 tbsp", unit: "tbsp" },
      { name: "Garlic paste", amount: "1 tbsp", unit: "tbsp" },
      { name: "Garam masala", amount: "1 tsp", unit: "tsp" },
      { name: "Cumin powder", amount: "1 tsp", unit: "tsp" },
      { name: "Red chili powder", amount: "1 tsp", unit: "tsp" },
      { name: "Butter", amount: "2 tbsp", unit: "tbsp" },
      { name: "Tomato puree", amount: "1 cup", unit: "cup" },
      { name: "Heavy cream", amount: "1/4 cup", unit: "cup" },
      { name: "Salt", amount: "to taste", unit: "" }
    ],
    steps: [
      "Marinate chicken with yogurt, lemon juice, ginger, garlic, and spices for at least 1 hour.",
      "In a large pan, melt butter and add the marinated chicken. Cook for 5-6 minutes.",
      "Add tomato puree and simmer for 15 minutes until chicken is cooked through.",
      "Stir in heavy cream and simmer for another 5 minutes.",
      "Garnish with fresh coriander and serve hot with naan or rice."
    ],
    imageUrl: "/images/recipes/butter-chicken.jpg",
    cookingTime: 40,
    difficulty: "Medium",
    servings: 4,
    tags: ["Indian", "Curry", "Chicken", "Creamy"],
    cuisine: "Indian",
    category: "Main Course",
    isFeatured: true,
    isSeasonal: false,
    nutritionalInfo: {
      calories: 450,
      protein: 32,
      carbs: 12,
      fats: 28
    }
  },
  {
    name: "Palak Paneer",
    description: "Creamy spinach curry with soft paneer cheese cubes. A nutritious and delicious vegetarian Indian dish.",
    ingredients: [
      { name: "Paneer", amount: "250g", unit: "g" },
      { name: "Spinach", amount: "500g", unit: "g" },
      { name: "Onion", amount: "1 medium", unit: "" },
      { name: "Tomato", amount: "1 medium", unit: "" },
      { name: "Ginger", amount: "1 inch", unit: "" },
      { name: "Garlic", amount: "4 cloves", unit: "" },
      { name: "Green chili", amount: "2", unit: "" },
      { name: "Cumin seeds", amount: "1 tsp", unit: "tsp" },
      { name: "Garam masala", amount: "1/2 tsp", unit: "tsp" },
      { name: "Turmeric powder", amount: "1/4 tsp", unit: "tsp" },
      { name: "Heavy cream", amount: "2 tbsp", unit: "tbsp" },
      { name: "Oil", amount: "2 tbsp", unit: "tbsp" },
      { name: "Salt", amount: "to taste", unit: "" }
    ],
    steps: [
      "Blanch spinach in boiling water for 3 minutes, then drain and blend into a smooth puree.",
      "In a pan, heat oil and add cumin seeds. Once they splutter, add chopped onions, ginger, garlic, and green chilies.",
      "Sauté until onions turn golden brown, then add chopped tomatoes and cook until soft.",
      "Add turmeric, garam masala, and salt. Cook for 2 minutes.",
      "Add the spinach puree and simmer for 5 minutes.",
      "Add paneer cubes and cream. Cook for another 5 minutes.",
      "Serve hot with roti or rice."
    ],
    imageUrl: "/images/recipes/palak-paneer.jpg",
    cookingTime: 35,
    difficulty: "Easy",
    servings: 4,
    tags: ["Indian", "Vegetarian", "Spinach", "Paneer"],
    cuisine: "Indian",
    category: "Main Course",
    isFeatured: true,
    isSeasonal: true,
    nutritionalInfo: {
      calories: 320,
      protein: 18,
      carbs: 9,
      fats: 22
    }
  },
  {
    name: "Masala Dosa",
    description: "Crispy rice and lentil crepe filled with spiced potato filling. A popular South Indian breakfast dish.",
    ingredients: [
      { name: "Rice", amount: "2 cups", unit: "cup" },
      { name: "Urad dal", amount: "1/2 cup", unit: "cup" },
      { name: "Potatoes", amount: "4 medium", unit: "" },
      { name: "Onion", amount: "1 large", unit: "" },
      { name: "Mustard seeds", amount: "1 tsp", unit: "tsp" },
      { name: "Curry leaves", amount: "10", unit: "" },
      { name: "Turmeric powder", amount: "1/2 tsp", unit: "tsp" },
      { name: "Green chilies", amount: "2", unit: "" },
      { name: "Ginger", amount: "1 inch", unit: "" },
      { name: "Oil", amount: "3 tbsp", unit: "tbsp" },
      { name: "Salt", amount: "to taste", unit: "" }
    ],
    steps: [
      "Soak rice and urad dal separately for 4-6 hours, then grind into a smooth batter. Ferment overnight.",
      "Boil potatoes, peel, and mash them.",
      "In a pan, heat oil and add mustard seeds. Once they splutter, add curry leaves, green chilies, and ginger.",
      "Add chopped onions and sauté until golden brown.",
      "Add turmeric powder, salt, and mashed potatoes. Mix well and cook for 5 minutes.",
      "Heat a flat pan, pour a ladleful of batter, and spread into a thin circle.",
      "Drizzle oil around the edges and cook until golden brown.",
      "Place some potato filling in the center, fold over, and serve hot with coconut chutney and sambar."
    ],
    imageUrl: "/images/recipes/masala-dosa.jpg",
    cookingTime: 30,
    difficulty: "Medium",
    servings: 4,
    tags: ["Indian", "Breakfast", "Vegetarian", "South Indian"],
    cuisine: "Indian",
    category: "Breakfast",
    isFeatured: true,
    isSeasonal: false,
    nutritionalInfo: {
      calories: 280,
      protein: 8,
      carbs: 52,
      fats: 5
    }
  },
  {
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with spiced chicken, herbs, and caramelized onions. A festive and aromatic one-pot meal.",
    ingredients: [
      { name: "Basmati rice", amount: "2 cups", unit: "cup" },
      { name: "Chicken", amount: "500g", unit: "g" },
      { name: "Onions", amount: "2 large", unit: "" },
      { name: "Tomatoes", amount: "2 medium", unit: "" },
      { name: "Yogurt", amount: "1/2 cup", unit: "cup" },
      { name: "Ginger-garlic paste", amount: "2 tbsp", unit: "tbsp" },
      { name: "Biryani masala", amount: "2 tbsp", unit: "tbsp" },
      { name: "Green chilies", amount: "4", unit: "" },
      { name: "Fresh coriander", amount: "1/4 cup", unit: "cup" },
      { name: "Fresh mint", amount: "1/4 cup", unit: "cup" },
      { name: "Saffron", amount: "a pinch", unit: "" },
      { name: "Milk", amount: "2 tbsp", unit: "tbsp" },
      { name: "Ghee", amount: "3 tbsp", unit: "tbsp" },
      { name: "Salt", amount: "to taste", unit: "" }
    ],
    steps: [
      "Soak basmati rice for 30 minutes, then parboil with whole spices until 70% cooked.",
      "Marinate chicken with yogurt, ginger-garlic paste, and biryani masala for 1 hour.",
      "In a large pot, sauté sliced onions until golden brown.",
      "Add marinated chicken and cook until it changes color.",
      "Add chopped tomatoes, green chilies, half of the coriander, and mint. Cook until tomatoes are soft.",
      "Soak saffron in warm milk.",
      "Layer the partially cooked rice over the chicken mixture.",
      "Sprinkle saffron milk, remaining herbs, and ghee on top.",
      "Cover with a tight lid and cook on low heat for 20 minutes.",
      "Mix gently before serving."
    ],
    imageUrl: "/images/recipes/chicken-biryani.jpg",
    cookingTime: 60,
    difficulty: "Hard",
    servings: 6,
    tags: ["Indian", "Rice", "Chicken", "Festive"],
    cuisine: "Indian",
    category: "Main Course",
    isFeatured: true,
    isSeasonal: false,
    nutritionalInfo: {
      calories: 520,
      protein: 28,
      carbs: 62,
      fats: 18
    }
  },
  {
    name: "Chole Bhature",
    description: "Spicy chickpea curry served with deep-fried bread. A popular North Indian street food and comfort meal.",
    ingredients: [
      { name: "Chickpeas", amount: "2 cups", unit: "cup" },
      { name: "Onion", amount: "1 large", unit: "" },
      { name: "Tomatoes", amount: "2 medium", unit: "" },
      { name: "Ginger", amount: "1 inch", unit: "" },
      { name: "Garlic", amount: "6 cloves", unit: "" },
      { name: "Green chilies", amount: "2", unit: "" },
      { name: "Chole masala", amount: "2 tbsp", unit: "tbsp" },
      { name: "Cumin seeds", amount: "1 tsp", unit: "tsp" },
      { name: "All-purpose flour", amount: "2 cups", unit: "cup" },
      { name: "Yogurt", amount: "1/4 cup", unit: "cup" },
      { name: "Baking soda", amount: "1/2 tsp", unit: "tsp" },
      { name: "Oil", amount: "for frying", unit: "" },
      { name: "Salt", amount: "to taste", unit: "" }
    ],
    steps: [
      "Soak chickpeas overnight, then pressure cook with salt until soft.",
      "In a pan, heat oil and add cumin seeds. Once they splutter, add chopped onions, ginger, garlic, and green chilies.",
      "Sauté until onions turn golden brown, then add chopped tomatoes and cook until soft.",
      "Add chole masala and salt. Cook for 2 minutes.",
      "Add cooked chickpeas with some cooking liquid and simmer for 15 minutes.",
      "For bhature, mix flour, yogurt, baking soda, and salt. Knead into a soft dough and rest for 2 hours.",
      "Divide dough into small balls, roll into oval shapes, and deep fry until puffy and golden.",
      "Serve hot chole with bhature, accompanied by sliced onions and pickles."
    ],
    imageUrl: "/images/recipes/chole-bhature.jpg",
    cookingTime: 45,
    difficulty: "Medium",
    servings: 4,
    tags: ["Indian", "Street Food", "Vegetarian", "North Indian"],
    cuisine: "Indian",
    category: "Main Course",
    isFeatured: false,
    isSeasonal: false,
    nutritionalInfo: {
      calories: 480,
      protein: 18,
      carbs: 72,
      fats: 15
    }
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();
    
    // Delete existing recipes
    await Recipe.deleteMany({});
    
    // Create admin user if not exists
    let adminUser = await User.findOne({ email: 'admin@desibites.com' });
    
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@desibites.com',
        password: 'password123',
        role: 'admin'
      });
      
      console.log('Admin user created successfully');
    }
    
    // Add author to recipes
    const recipesWithAuthor = recipes.map(recipe => ({
      ...recipe,
      author: adminUser._id
    }));
    
    // Insert recipes
    const createdRecipes = await Recipe.insertMany(recipesWithAuthor);
    
    console.log(`${createdRecipes.length} recipes inserted successfully`);
    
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