<script>
  import { onMount } from 'svelte';
  import { mealPlan, loadMealPlan, clearMealPlan } from '$lib/stores/mealplan';
  import { searchRecipes } from '$lib/stores/recipes';
  import MealPlanner from '$lib/components/Calendar/MealPlanner.svelte';
  import { getRecipeSuggestions } from '$lib/services/ai';
  
  let recipes = [];
  let currentPlan;
  let isLoading = true;
  
  // Subscribe to the meal plan store
  mealPlan.subscribe(value => {
    currentPlan = value;
  });
  
  onMount(async () => {
    // Load saved meal plan
    loadMealPlan();
    
    // Load some recipes for planning
    try {
      const result = await searchRecipes({ limit: 20 });
      recipes = result.recipes || result;
    } catch (error) {
      console.error('Error loading recipes:', error);
    } finally {
      isLoading = false;
    }
  });
  
  async function generateSuggestions() {
    try {
      // Get pantry items or use a default list
      const pantryItems = JSON.parse(localStorage.getItem('pantryItems')) || [];
      const ingredients = pantryItems.map(item => item.name);
      
      // If no pantry items, use some default ingredients
      if (ingredients.length === 0) {
        ingredients.push('chicken', 'rice', 'onion', 'garlic', 'tomato');
      }
      
      // Get AI suggestions
      const suggestions = await getRecipeSuggestions(ingredients);
      
      // Add to recipes
      recipes = [...suggestions, ...recipes];
    } catch (error) {
      console.error('Error generating suggestions:', error);
      alert('Failed to generate meal suggestions. Please try again later.');
    }
  }
  
  function clearPlan() {
    clearMealPlan();
  }
</script>

<svelte:head>
  <title>Meal Planner - DesiBites</title>
  <meta name="description" content="Plan your weekly meals with our easy drag-and-drop meal planning calendar.">
</svelte:head>

<section class="meal-planner-page">
  <div class="container">
    <div class="section-title">
      <h1>Meal <span>Planner</span></h1>
      <p>Plan your weekly meals with our easy drag-and-drop calendar</p>
    </div>
    
    <div class="planner-container">
      {#if isLoading}
        <div class="loading-container">
          <div class="spinner"></div>
          <p>Loading meal planner...</p>
        </div>
      {:else}
        <div class="planner-actions">
          <button class="btn-generate" on:click={generateSuggestions}>
            Generate Meal Suggestions
          </button>
          <button class="btn-clear" on:click={clearPlan}>
            Clear Meal Plan
          </button>
        </div>
        
        <div class="planner-instructions">
          <p>Drag recipes from the list below onto the calendar to plan your meals. Changes are saved automatically.</p>
        </div>
        
        <MealPlanner {recipes} />
      {/if}
    </div>
  </div>
</section>

<style>
  .meal-planner-page {
    padding: 3rem 0;
  }
  
  .section-title {
    text-align: center;
    margin-bottom: 2rem;
  }
  
  .section-title h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }
  
  .section-title span {
    color: var(--primary);
  }
  
  .planner-container {
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .loading-container {
    text-align: center;
    padding: 3rem;
  }
  
  .spinner {
    display: inline-block;
    width: 50px;
    height: 50px;
    border: 5px solid rgba(255, 153, 51, 0.3);
    border-radius: 50%;
    border-top-color: var(--primary);
    animation: spin 1s ease-in-out infinite;
    margin-bottom: 1rem;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .planner-actions {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .btn-generate, .btn-clear {
    padding: 0.75rem 1.2rem;
    border-radius: 4px;
    font-weight: 500;
    cursor: pointer;
  }
  
  .btn-generate {
    background-color: var(--primary);
    color: white;
    border: none;
  }
  
  .btn-clear {
    background-color: #f5f5f5;
    color: var(--text);
    border: 1px solid #ddd;
  }
  
  .planner-instructions {
    margin-bottom: 1.5rem;
    padding: 1rem;
    background-color: var(--neutral);
    border-radius: 4px;
  }
  
  @media (max-width: 768px) {
    .section-title h1 {
      font-size: 2rem;
    }
    
    .planner-actions {
      flex-direction: column;
    }
  }
</style>