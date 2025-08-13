<script>
  import { onMount } from 'svelte';
  import { dndzone } from 'svelte-dnd-action';
  import { mealPlan, addToMealPlan, removeFromMealPlan, clearMealPlan } from '$lib/stores/mealplan';
  
  export let recipes = [];
  
  let currentPlan;
  let days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  let mealTypes = ['breakfast', 'lunch', 'dinner'];
  let draggedRecipe = null;
  
  // Subscribe to the meal plan store
  mealPlan.subscribe(value => {
    currentPlan = value;
  });
  
  function handleDndConsiderMeal(e) {
    const { detail } = e;
    recipes = [...detail.items];
  }
  
  function handleDndFinalizeMeal(e) {
    const { detail } = e;
    recipes = [...detail.items];
  }
  
  function handleDrop(day, mealType, recipe) {
    if (recipe) {
      addToMealPlan(day, mealType, recipe);
    }
  }
  
  function removeMeal(day, mealType) {
    removeFromMealPlan(day, mealType);
  }
  
  function clearAll() {
    if (confirm('Are you sure you want to clear the entire meal plan?')) {
      clearMealPlan();
    }
  }
  
  function generateShoppingList() {
    // This would be implemented to generate a shopping list based on the meal plan
    alert('Shopping list generation would be implemented here');
  }
</script>

<div class="meal-planner">
  <div class="planner-header">
    <h2>Weekly Meal Plan</h2>
    
    <div class="planner-actions">
      <button class="btn-shopping-list" on:click={generateShoppingList}>
        Generate Shopping List
      </button>
      <button class="btn-clear" on:click={clearAll}>
        Clear All
      </button>
    </div>
  </div>
  
  <div class="meal-calendar">
    <div class="calendar-header">
      <div class="meal-type-header"></div>
      {#each days as day}
        <div class="day-header">{day.charAt(0).toUpperCase() + day.slice(1)}</div>
      {/each}
    </div>
    
    <div class="calendar-body">
      {#each mealTypes as mealType}
        <div class="meal-row">
          <div class="meal-type">{mealType.charAt(0).toUpperCase() + mealType.slice(1)}</div>
          
          {#each days as day}
            <div 
              class="meal-cell"
              on:dragover|preventDefault
              on:drop|preventDefault={() => handleDrop(day, mealType, draggedRecipe)}
            >
              {#if currentPlan[day][mealType]}
                <div class="meal-card">
                  <div class="meal-name">
                    {currentPlan[day][mealType].name}
                  </div>
                  <button 
                    class="meal-remove" 
                    on:click={() => removeMeal(day, mealType)}
                  >
                    ✕
                  </button>
                </div>
              {:else}
                <div class="meal-placeholder">
                  Drag recipe here
                </div>
              {/if}
            </div>
          {/each}
        </div>
      {/each}
    </div>
  </div>
  
  <div class="recipe-drawer">
    <h3>Available Recipes</h3>
    
    <div class="recipe-list" use:dndzone={{items: recipes, type: 'recipe'}} on:consider={handleDndConsiderMeal} on:finalize={handleDndFinalizeMeal}>
      {#each recipes as recipe (recipe.id)}
        <div 
          class="recipe-item" 
          draggable="true"
          on:dragstart={() => draggedRecipe = recipe}
          on:dragend={() => draggedRecipe = null}
        >
          <div class="recipe-item-image">
            <img src={recipe.imageUrl || '/images/default-recipe.jpg'} alt={recipe.name} />
          </div>
          <div class="recipe-item-content">
            <h4>{recipe.name}</h4>
            <p class="recipe-item-cuisine">{recipe.cuisine || 'International'}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .meal-planner {
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .planner-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
  }
  
  .planner-header h2 {
    color: var(--text);
    font-size: 1.8rem;
  }
  
  .planner-actions {
    display: flex;
    gap: 1rem;
  }
  
  .btn-shopping-list, .btn-clear {
    padding: 0.6rem 1rem;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
  }
  
  .btn-shopping-list {
    background-color: var(--primary);
    color: white;
  }
  
  .btn-clear {
    background-color: #f5f5f5;
    color: var(--text);
  }
  
  .meal-calendar {
    margin-bottom: 2rem;
    border: 1px solid #eee;
    border-radius: 8px;
    overflow: hidden;
  }
  
  .calendar-header {
    display: grid;
    grid-template-columns: 100px repeat(7, 1fr);
    background-color: var(--primary);
    color: white;
  }
  
  .day-header, .meal-type-header {
    padding: 1rem;
    text-align: center;
    font-weight: 600;
  }
  
  .calendar-body {
    display: flex;
    flex-direction: column;
  }
  
  .meal-row {
    display: grid;
    grid-template-columns: 100px repeat(7, 1fr);
    border-bottom: 1px solid #eee;
  }
  
  .meal-row:last-child {
    border-bottom: none;
  }
  
  .meal-type {
    padding: 1rem;
    background-color: var(--neutral);
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .meal-cell {
    padding: 0.5rem;
    min-height: 100px;
    border-left: 1px solid #eee;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .meal-placeholder {
    color: #aaa;
    text-align: center;
    font-size: 0.9rem;
    padding: 1rem;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px dashed #eee;
    border-radius: 4px;
  }
  
  .meal-card {
    width: 100%;
    background-color: var(--neutral);
    padding: 0.75rem;
    border-radius: 4px;
    position: relative;
  }
  
  .meal-name {
    font-weight: 500;
    margin-right: 20px;
  }
  
  .meal-remove {
    position: absolute;
    top: 5px;
    right: 5px;
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.8rem;
    color: #999;
  }
  
  .recipe-drawer {
    background-color: var(--neutral);
    padding: 1.5rem;
    border-radius: 8px;
  }
  
  .recipe-drawer h3 {
    margin-bottom: 1rem;
    color: var(--text);
  }
  
  .recipe-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 1rem;
  }
  
  .recipe-item {
    background-color: white;
    border-radius: 4px;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    cursor: grab;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  
  .recipe-item:hover {
    transform: translateY(-3px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
  
  .recipe-item-image {
    height: 120px;
  }
  
  .recipe-item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .recipe-item-content {
    padding: 0.75rem;
  }
  
  .recipe-item-content h4 {
    margin-bottom: 0.25rem;
    font-size: 1rem;
  }
  
  .recipe-item-cuisine {
    font-size: 0.8rem;
    color: #666;
  }
  
  @media (max-width: 992px) {
    .meal-calendar {
      overflow-x: auto;
    }
    
    .calendar-header, .meal-row {
      min-width: 800px;
    }
  }
  
  @media (max-width: 768px) {
    .planner-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }
  }
</style>