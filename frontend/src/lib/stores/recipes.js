import { writable } from 'svelte/store';

// Create a store for recipes
export const recipes = writable([]);
export const featuredRecipes = writable([]);
export const recentlyViewed = writable([]);

// Function to load featured recipes
export async function loadFeaturedRecipes() {
  try {
    const response = await fetch('/api/recipes/featured');
    if (response.ok) {
      const data = await response.json();
      featuredRecipes.set(data);
      return data;
    } else {
      throw new Error('Failed to fetch featured recipes');
    }
  } catch (error) {
    console.error('Error loading featured recipes:', error);
    return [];
  }
}

// Function to search recipes
export async function searchRecipes(params = {}) {
  try {
    // Build query string from params
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value) queryParams.append(key, value);
    });
    
    const url = `/api/recipes?${queryParams.toString()}`;
    const response = await fetch(url);
    
    if (response.ok) {
      const data = await response.json();
      recipes.set(data.recipes || data);
      return data;
    } else {
      throw new Error('Failed to search recipes');
    }
  } catch (error) {
    console.error('Error searching recipes:', error);
    return { recipes: [] };
  }
}

// Function to add to recently viewed
export function addToRecentlyViewed(recipe) {
  recentlyViewed.update(items => {
    // Remove if already exists to avoid duplicates
    const filtered = items.filter(item => item.id !== recipe.id);
    
    // Add to beginning of array and limit to 10 items
    return [recipe, ...filtered].slice(0, 10);
  });
  
  // Save to localStorage
  if (typeof localStorage !== 'undefined') {
    try {
      recentlyViewed.subscribe(value => {
        localStorage.setItem('recentlyViewedRecipes', JSON.stringify(value));
      })();
    } catch (e) {
      console.error('Failed to save recently viewed recipes:', e);
    }
  }
}

// Initialize recently viewed from localStorage
export function initializeRecentlyViewed() {
  if (typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem('recentlyViewedRecipes');
    
    if (saved) {
      try {
        const data = JSON.parse(saved);
        recentlyViewed.set(data);
      } catch (e) {
        console.error('Failed to parse recently viewed recipes:', e);
      }
    }
  }
}