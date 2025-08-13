// Calculate nutritional information based on ingredients
export function calculateNutrition(ingredients) {
  // This is a simplified calculation
  // In a real app, you would use a food database API
  
  // Example nutritional data per 100g
  const nutritionalData = {
    chicken: { calories: 165, protein: 31, carbs: 0, fats: 3.6 },
    beef: { calories: 250, protein: 26, carbs: 0, fats: 17 },
    rice: { calories: 130, protein: 2.7, carbs: 28, fats: 0.3 },
    pasta: { calories: 157, protein: 5.8, carbs: 31, fats: 0.9 },
    potato: { calories: 77, protein: 2, carbs: 17, fats: 0.1 },
    carrot: { calories: 41, protein: 0.9, carbs: 10, fats: 0.2 },
    tomato: { calories: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
    onion: { calories: 40, protein: 1.1, carbs: 9.3, fats: 0.1 },
    garlic: { calories: 149, protein: 6.4, carbs: 33, fats: 0.5 },
    olive_oil: { calories: 884, protein: 0, carbs: 0, fats: 100 },
    butter: { calories: 717, protein: 0.9, carbs: 0.1, fats: 81 },
    cheese: { calories: 402, protein: 25, carbs: 1.3, fats: 33 },
    milk: { calories: 42, protein: 3.4, carbs: 5, fats: 1 },
    egg: { calories: 155, protein: 13, carbs: 1.1, fats: 11 },
    flour: { calories: 364, protein: 10, carbs: 76, fats: 1 },
    sugar: { calories: 387, protein: 0, carbs: 100, fats: 0 },
    salt: { calories: 0, protein: 0, carbs: 0, fats: 0 }
  };
  
  // Initialize totals
  let totalCalories = 0;
  let totalProtein = 0;
  let totalCarbs = 0;
  let totalFats = 0;
  
  // Calculate for each ingredient
  ingredients.forEach(ingredient => {
    // Try to match ingredient with our database
    const ingredientName = Object.keys(nutritionalData).find(key => 
      ingredient.name.toLowerCase().includes(key)
    );
    
    if (ingredientName) {
      // Parse amount - this is simplistic
      let amount = 100; // Default to 100g
      
      if (ingredient.amount) {
        // Try to extract a number from the amount string
        const amountMatch = ingredient.amount.match(/\d+(\.\d+)?/);
        if (amountMatch) {
          amount = parseFloat(amountMatch[0]);
          
          // Adjust amount based on unit
          if (ingredient.amount.includes('kg') || ingredient.amount.includes('liter')) {
            amount *= 1000;
          } else if (ingredient.amount.includes('tbsp')) {
            amount = 15;
          } else if (ingredient.amount.includes('tsp')) {
            amount = 5;
          } else if (ingredient.amount.includes('cup')) {
            amount = 240;
          }
        }
      }
      
      // Calculate nutrition based on amount
      const factor = amount / 100;
      totalCalories += nutritionalData[ingredientName].calories * factor;
      totalProtein += nutritionalData[ingredientName].protein * factor;
      totalCarbs += nutritionalData[ingredientName].carbs * factor;
      totalFats += nutritionalData[ingredientName].fats * factor;
    }
  });
  
  return {
    calories: Math.round(totalCalories),
    protein: Math.round(totalProtein),
    carbs: Math.round(totalCarbs),
    fats: Math.round(totalFats)
  };
}

// Calculate cooking time based on ingredients and steps
export function estimateCookingTime(recipe) {
  // Base preparation time
  let prepTime = 10; // minutes
  
  // Add time based on number of ingredients
  prepTime += recipe.ingredients.length * 2;
  
  // Add time based on number of steps
  prepTime += recipe.steps.length * 5;
  
  // Check for lengthy cooking methods in steps
  const cookingMethods = [
    { term: 'bake', time: 30 },
    { term: 'roast', time: 45 },
    { term: 'simmer', time: 20 },
    { term: 'boil', time: 15 },
    { term: 'grill', time: 15 },
    { term: 'fry', time: 10 },
    { term: 'sauté', time: 8 },
    { term: 'marinate', time: 60 }
  ];
  
  let cookingTime = 0;
  recipe.steps.forEach(step => {
    cookingMethods.forEach(method => {
      if (step.toLowerCase().includes(method.term)) {
        cookingTime += method.time;
      }
    });
  });
  
  // Total time
  return prepTime + cookingTime;
}

// Calculate recipe cost
export function estimateRecipeCost(ingredients) {
  // Example price data per unit
  const priceData = {
    chicken: 2.5, // per pound
    beef: 4, // per pound
    rice: 1, // per pound
    pasta: 1.2, // per pound
    potato: 0.5, // per pound
    carrot: 1, // per pound
    tomato: 1.5, // per pound
    onion: 0.8, // per pound
    garlic: 2, // per pound
    olive_oil: 8, // per liter
    butter: 3, // per pound
    cheese: 5, // per pound
    milk: 2, // per gallon
    egg: 0.25, // per egg
    flour: 0.5, // per pound
    sugar: 0.6, // per pound
    salt: 1 // per pound
  };
  
  let totalCost = 0;
  
  // Calculate for each ingredient
  ingredients.forEach(ingredient => {
    // Try to match ingredient with our database
    const ingredientName = Object.keys(priceData).find(key => 
      ingredient.name.toLowerCase().includes(key)
    );
    
    if (ingredientName) {
      // Parse amount - this is simplistic
      let amount = 0.25; // Default to 1/4 pound/unit
      
      if (ingredient.amount) {
        // Try to extract a number from the amount string
        const amountMatch = ingredient.amount.match(/\d+(\.\d+)?/);
        if (amountMatch) {
          amount = parseFloat(amountMatch[0]);
          
          // Adjust amount based on unit
          if (ingredient.amount.includes('kg')) {
            amount *= 2.2; // convert kg to pounds
          } else if (ingredient.amount.includes('g')) {
            amount /= 454; // convert g to pounds
          } else if (ingredient.amount.includes('liter')) {
            amount = 1; // one liter
          } else if (ingredient.amount.includes('ml')) {
            amount /= 1000; // convert ml to liters
          } else if (ingredient.amount.includes('tbsp')) {
            amount = 0.03; // roughly in pounds
          } else if (ingredient.amount.includes('tsp')) {
            amount = 0.01; // roughly in pounds
          } else if (ingredient.amount.includes('cup')) {
            amount = 0.5; // roughly in pounds
          }
        }
      }
      
      // Calculate cost based on amount
      totalCost += 