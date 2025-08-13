import { writable } from 'svelte/store';

// Create a store for meal plans
export const mealPlan = writable({
  monday: { breakfast: null, lunch: null, dinner: null },
  tuesday: { breakfast: null, lunch: null, dinner: null },
  wednesday: { breakfast: null, lunch: null, dinner: null },
  thursday: { breakfast: null, lunch: null, dinner: null },
  friday: { breakfast: null, lunch: null, dinner: null },
  saturday: { breakfast: null, lunch: null, dinner: null },
  sunday: { breakfast: null, lunch: null, dinner: null },
});

// Function to add a recipe to the meal plan
export function addToMealPlan(day, mealType, recipe) {
  mealPlan.update(plan => {
    const updatedPlan = { ...plan };
    updatedPlan[day][mealType] = recipe;
    return updatedPlan;
  });
  
  saveMealPlan();
}

// Function to remove a recipe from the meal plan
export function removeFromMealPlan(day, mealType) {
  mealPlan.update(plan => {
    const updatedPlan = { ...plan };
    updatedPlan[day][mealType] = null;
    return updatedPlan;
  });
  
  saveMealPlan();
}

// Function to save meal plan to localStorage
function saveMealPlan() {
  if (typeof localStorage !== 'undefined') {
    try {
      mealPlan.subscribe(value => {
        localStorage.setItem('mealPlan', JSON.stringify(value));
      })();
    } catch (e) {
      console.error('Failed to save meal plan:', e);
    }
  }
}

// Function to load meal plan from localStorage
export function loadMealPlan() {
  if (typeof localStorage !== 'undefined') {
    const savedPlan = localStorage.getItem('mealPlan');
    
    if (savedPlan) {
      try {
        const planData = JSON.parse(savedPlan);
        mealPlan.set(planData);
      } catch (e) {
        console.error('Failed to parse meal plan:', e);
      }
    }
  }
}

// Function to clear meal plan
export function clearMealPlan() {
  mealPlan.set({
    monday: { breakfast: null, lunch: null, dinner: null },
    tuesday: { breakfast: null, lunch: null, dinner: null },
    wednesday: { breakfast: null, lunch: null, dinner: null },
    thursday: { breakfast: null, lunch: null, dinner: null },
    friday: { breakfast: null, lunch: null, dinner: null },
    saturday: { breakfast: null, lunch: null, dinner: null },
    sunday: { breakfast: null, lunch: null, dinner: null },
  });
  
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('mealPlan');
  }
}