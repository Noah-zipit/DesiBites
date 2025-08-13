<script>
  import { onMount } from 'svelte';
  import RecipeCard from '$lib/components/Recipe/Card.svelte';
  import IngredientAnalyzer from '$lib/components/AI/IngredientAnalyzer.svelte';
  import { pantryItems, loadPantry } from '$lib/stores/pantry';
  
  let ingredients = [];
  let currentPantryItems = [];
  
  // Subscribe to pantry items
  pantryItems.subscribe(items => {
    currentPantryItems = items;
  });
  
  onMount(() => {
    // Load pantry items
    loadPantry();
    
    // Get ingredients from query params if any
    const params = new URLSearchParams(window.location.search);
    const ingredientParam = params.get('ingredients');
    
    if (ingredientParam) {
      ingredients = ingredientParam.split(',').map(i => i.trim());
    } else if (currentPantryItems.length > 0) {
      // Use pantry items as initial ingredients
      ingredients = currentPantryItems.map(item => item.name);
    }
  });
  
  function usePantryItems() {
    ingredients = currentPantryItems.map(item => item.name);
  }
</script>

<svelte:head>
  <title>AI Chef - DesiBites</title>
  <meta name="description" content="Get AI-powered recipe suggestions based on ingredients you have at home.">
</svelte:head>

<section class="ai-assistant">
  <div class="container">
    <div class="section-title">
      <h1>AI <span>Chef</span></h1>
      <p>Tell us what ingredients you have, and we'll suggest delicious recipes you can make</p>
    </div>
    
    <div class="ai-container">
      {#if currentPantryItems.length > 0}
        <div class="pantry-notice">
          <p>You have {currentPantryItems.length} items in your pantry.</p>
          <button class="btn-use-pantry" on:click={usePantryItems}>
            Use My Pantry Items
          </button>
        </div>
      {/if}
      
      <IngredientAnalyzer initialIngredients={ingredients} />
      
      <div class="ai-tips">
        <h3>Tips for Best Results:</h3>
        <ul>
          <li>List your main ingredients separated by commas</li>
          <li>Be specific about meat types (e.g., "chicken breast" instead of just "meat")</li>
          <li>Include spices and herbs you have available</li>
          <li>Mention dietary preferences (e.g., "vegetarian", "low-carb")</li>
        </ul>
      </div>
    </div>
  </div>
</section>

<style>
  .ai-assistant {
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
  
  .ai-container {
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .pantry-notice {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: var(--neutral);
    padding: 1rem;
    border-radius: 4px;
    margin-bottom: 1.5rem;
  }
  
  .btn-use-pantry {
    background-color: var(--primary);
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
  }
  
  .ai-tips {
    margin-top: 3rem;
    padding: 1.5rem;
    background-color: var(--neutral);
    border-radius: 8px;
  }
  
  .ai-tips h3 {
    margin-bottom: 1rem;
    color: var(--text);
  }
  
  .ai-tips ul {
    padding-left: 1.5rem;
  }
  
  .ai-tips li {
    margin-bottom: 0.5rem;
  }
  
  @media (max-width: 768px) {
    .section-title h1 {
      font-size: 2rem;
    }
    
    .pantry-notice {
      flex-direction: column;
      gap: 1rem;
      text-align: center;
    }
  }
</style>