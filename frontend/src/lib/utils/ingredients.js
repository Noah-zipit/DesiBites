// Convert ingredient measurements
export function convertMeasurement(amount, fromUnit, toUnit) {
  // Define conversion factors
  const conversionTable = {
    // Volume
    ml: {
      ml: 1,
      l: 0.001,
      tsp: 0.2,
      tbsp: 0.0676,
      cup: 0.00423,
      floz: 0.0338,
      pint: 0.00211,
      quart: 0.00106,
      gallon: 0.000264
    },
    l: {
      ml: 1000,
      l: 1,
      tsp: 202.9,
      tbsp: 67.6,
      cup: 4.227,
      floz: 33.814,
      pint: 2.113,
      quart: 1.057,
      gallon: 0.264
    },
    tsp: {
      ml: 4.929,
      l: 0.00493,
      tsp: 1,
      tbsp: 0.333,
      cup: 0.0208,
      floz: 0.167,
      pint: 0.0104,
      quart: 0.00521,
      gallon: 0.0013
    },
    tbsp: {
      ml: 14.787,
      l: 0.01479,
      tsp: 3,
      tbsp: 1,
      cup: 0.0625,
      floz: 0.5,
      pint: 0.0313,
      quart: 0.0156,
      gallon: 0.00391
    },
    cup: {
      ml: 236.59,
      l: 0.23659,
      tsp: 48,
      tbsp: 16,
      cup: 1,
      floz: 8,
      pint: 0.5,
      quart: 0.25,
      gallon: 0.0625
    },
    
    // Weight
    g: {
      g: 1,
      kg: 0.001,
      oz: 0.03527,
      lb: 0.00220
    },
    kg: {
      g: 1000,
      kg: 1,
      oz: 35.274,
      lb: 2.205
    },
    oz: {
      g: 28.35,
      kg: 0.02835,
      oz: 1,
      lb: 0.0625
    },
    lb: {
      g: 453.59,
      kg: 0.45359,
      oz: 16,
      lb: 1
    }
  };
  
  // Normalize units
  const normalizedFromUnit = fromUnit.toLowerCase().replace('.', '');
  const normalizedToUnit = toUnit.toLowerCase().replace('.', '');
  
  // Check if conversion is possible
  if (!conversionTable[normalizedFromUnit] || !conversionTable[normalizedFromUnit][normalizedToUnit]) {
    return null; // Conversion not possible
  }
  
  // Perform conversion
  const result = amount * conversionTable[normalizedFromUnit][normalizedToUnit];
  return parseFloat(result.toFixed(3));
}

// Parse ingredient amount string to number and unit
export function parseIngredientAmount(amountStr) {
  // Handle fractions like "1/2"
  if (amountStr.includes('/')) {
    const [numerator, denominator] = amountStr.split('/').map(num => parseFloat(num.trim()));
    return numerator / denominator;
  }
  
  // Handle mixed numbers like "1 1/2"
  if (amountStr.includes(' ') && amountStr.includes('/')) {
    const parts = amountStr.split(' ');
    const wholeNumber = parseFloat(parts[0]);
    const [numerator, denominator] = parts[1].split('/').map(num => parseFloat(num));
    return wholeNumber + (numerator / denominator);
  }
  
  // Handle simple numbers
  return parseFloat(amountStr);
}

// Extract measurement unit from string
export function extractUnit(str) {
  const commonUnits = [
    'tsp', 'teaspoon', 'teaspoons',
    'tbsp', 'tablespoon', 'tablespoons',
    'cup', 'cups',
    'oz', 'ounce', 'ounces',
    'lb', 'pound', 'pounds',
    'g', 'gram', 'grams',
    'kg', 'kilogram', 'kilograms',
    'ml', 'milliliter', 'milliliters',
    'l', 'liter', 'liters',
    'pint', 'pints',
    'quart', 'quarts',
    'gallon', 'gallons'
  ];
  
  // Create regex pattern from unit list
  const pattern = new RegExp(`\\b(${commonUnits.join('|')})\\b`, 'i');
  const match = str.match(pattern);
  
  return match ? match[0] : '';
}

// Categorize ingredient
export function categorizeIngredient(ingredient) {
  const categories = {
    Vegetable: [
      'onion', 'garlic', 'tomato', 'potato', 'carrot', 'celery', 'pepper', 'lettuce',
      'spinach', 'kale', 'broccoli', 'cauliflower', 'cabbage', 'cucumber', 'zucchini',
      'eggplant', 'squash', 'pumpkin', 'corn', 'peas', 'beans', 'lentils'
    ],
    Fruit: [
      'apple', 'banana', 'orange', 'lemon', 'lime', 'grape', 'strawberry', 'blueberry',
      'raspberry', 'blackberry', 'mango', 'pineapple', 'peach', 'pear', 'plum', 'watermelon',
      'melon', 'cherry', 'kiwi', 'avocado'
    ],
    Protein: [
      'chicken', 'beef', 'pork', 'lamb', 'turkey', 'fish', 'salmon', 'tuna', 'shrimp',
      'tofu', 'egg', 'eggs'
    ],
    Dairy: [
      'milk', 'cheese', 'butter', 'yogurt', 'cream', 'sour cream', 'buttermilk'
    ],
    Grain: [
      'rice', 'pasta', 'bread', 'flour', 'oats', 'cereal', 'quinoa', 'barley',
      'couscous', 'noodle', 'noodles'
    ],
    Spice: [
      'salt', 'pepper', 'cumin', 'coriander', 'cinnamon', 'nutmeg', 'oregano', 'basil',
      'thyme', 'rosemary', 'paprika', 'cayenne', 'turmeric', 'curry', 'ginger', 'garlic powder',
      'onion powder', 'chili powder', 'bay leaf', 'bay leaves'
    ],
    Sauce: [
      'ketchup', 'mustard', 'mayonnaise', 'soy sauce', 'hot sauce', 'vinegar',
      'olive oil', 'oil', 'sauce'
    ],
    Sweet: [
      'sugar', 'honey', 'maple syrup', 'chocolate', 'cocoa', 'vanilla',
      'caramel', 'jam', 'jelly'
    ]
  };
  
  const lowerIngredient = ingredient.toLowerCase();
  
  for (const [category, items] of Object.entries(categories)) {
    if (items.some(item => lowerIngredient.includes(item))) {
      return category;
    }
  }
  
  return 'Other';
}

// Check if ingredient is seasonal
export function isIngredientSeasonal(ingredient, season, hemisphere = 'northern') {
  const seasonalIngredients = {
    northern: {
      Spring: [
        'asparagus', 'artichoke', 'pea', 'radish', 'spinach', 'strawberry', 'rhubarb'
      ],
      Summer: [
        'tomato', 'corn', 'zucchini', 'eggplant', 'bell pepper', 'cucumber',
        'watermelon', 'peach', 'blueberry', 'blackberry'
      ],
      Fall: [
        'pumpkin', 'squash', 'apple', 'pear', 'brussels sprout', 'broccoli',
        'cauliflower', 'sweet potato', 'grape', 'cranberry'
      ],
      Winter: [
        'orange', 'grapefruit', 'lemon', 'kale', 'cabbage', 'potato', 'carrot', 'turnip'
      ]
    },
    southern: {
      Spring: [
        'apple', 'pear', 'pumpkin', 'squash', 'brussels sprout', 'broccoli',
        'cauliflower', 'sweet potato', 'grape'
      ],
      Summer: [
        'orange', 'grapefruit', 'lemon', 'kale', 'cabbage', 'potato', 'carrot', 'turnip'
      ],
      Fall: [
        'asparagus', 'artichoke', 'pea', 'radish', 'spinach', 'strawberry', 'rhubarb'
      ],
      Winter: [
        'tomato', 'corn', 'zucchini', 'eggplant', 'bell pepper', 'cucumber',
        'watermelon', 'peach', 