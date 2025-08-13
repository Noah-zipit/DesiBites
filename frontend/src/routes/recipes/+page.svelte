<script>
  import { onMount } from 'svelte';
  import RecipeCard from '$lib/components/Recipe/Card.svelte';
  
  let recipes = [];
  let cuisines = [];
  let categories = [];
  let isLoading = true;
  let error = null;
  
  // Filter states
  let selectedCuisine = '';
  let selectedCategory = '';
  let searchTerm = '';
  
  onMount(async () => {
    try {
      // Get available cuisines
      const cuisinesResponse = await fetch('/api/recipes/cuisines');
      if (cuisinesResponse.ok) {
        cuisines = await cuisinesResponse.json();
      }
      
      // Get available categories
      const categoriesResponse = await fetch('/api/recipes/categories');
      if (categoriesResponse.ok) {
        categories = await categoriesResponse.json();
      }
      
      // Get featured recipes initially
      await loadRecipes();
    } catch (err) {
      console.error('Error loading recipe data:', err);
      error = 'Failed to load recipes. Please try again later.';
    } finally {
      isLoading = false;
    }
  });
  
  async function loadRecipes() {
    isLoading = true;
    error = null;
    
    try {
      let url = '/api/recipes';
      
      // Add filters if selected
      const params = new URLSearchParams();
      
      if (selectedCuisine) {
        params.append('cuisine', selectedCuisine);
      }
      
      if (selectedCategory) {
        params.append('category', selectedCategory);
      }
      
      if (searchTerm) {
        params.append('search', searchTerm);
      }
      
      const queryString = params.toString();
      if (queryString) {
        url += `?${queryString}`;
      }
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }
      
      const data = await response.json();
      recipes = data;
    } catch (err) {
      console.error('Error loading recipes:', err);
      error = 'Failed to load recipes. Please try again later.';
      recipes = [];
    } finally {
      isLoading = false;
    }
  }
  
  function handleCuisineChange() {
    loadRecipes();
  }
  
  function handleCategoryChange() {
    loadRecipes();
  }
  
  function handleSearch() {
    loadRecipes();
  }
  
  function clearFilters() {
    selectedCuisine = '';
    selectedCategory = '';
    searchTerm = '';
    loadRecipes();
  }
</script>

<svelte:head>
  <title>Explore Recipes - DesiBites</title>
  <meta name="description" content="Discover delicious recipes from around the world, including authentic Indian cuisine.">
</svelte:head>

<section class="recipes-page">
  <div class="container">
    <div class="page-header">
      <h1>Explore <span>Recipes</span></h1>
      <p>Discover delicious dishes from around the world</p>
    </div>
    
    <div class="filters-container">
      <div class="search-bar">
        <input
          type="text"
          placeholder="Search recipes..."
          bind:value={searchTerm}
          on:keypress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button class="search-button" on:click={handleSearch}>Search</button>
      </div>
      
      <div class="filters">
        <div class="filter-group">
          <label for="cuisine">Cuisine</label>
          <select id="cuisine" bind:value={selectedCuisine} on:change={handleCuisineChange}>
            <option value="">All Cuisines</option>
            {#each cuisines as cuisine}
              <option value={cuisine.strArea}>{cuisine.strArea}</option>
            {/each}
          </select>
        </div>
        
        <div class="filter-group">
          <label for="category">Category</label>
          <select id="category" bind:value={selectedCategory} on:change={handleCategoryChange}>
            <option value="">All Categories</option>
            {#each categories as category}
              <option value={category.strCategory}>{category.strCategory}</option>
            {/each}
          </select>
        </div>
        
        <button class="clear-filters" on:click={clearFilters}>Clear Filters</button>
      </div>
    </div>
    
    {#if isLoading}
      <div class="loading-container">
        <div class="spinner"></div>
        <p>Loading recipes...</p>
      </div>
    {:else if error}
      <div class="error-message">
        <p>{error}</p>
        <button on:click={loadRecipes}>Try Again</button>
      </div>
    {:else if recipes.length === 0}
      <div class="no-results">
        <h2>No recipes found</h2>
        <p>Try adjusting your filters or search term</p>
        <button on:click={clearFilters}>Clear Filters</button>
      </div>
    {:else}
      <div class="recipes-grid">
        {#each recipes as recipe}
          <RecipeCard {recipe} />
        {/each}
      </div>
    {/if}
  </div>
</section>

<style>
  .recipes-page {
    padding: 3rem 0;
  }
  
  .page-header {
    text-align: center;
    margin-bottom: 2rem;
  }
  
  .page-header h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }
  
  .page-header span {
    color: var(--primary);
  }
  
  .filters-container {
    background-color: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    margin-bottom: 2rem;
  }
  
  .search-bar {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }
  
  .search-bar input {
    flex: 1;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
  }
  
  .search-button {
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0 1.5rem;
    cursor: pointer;
  }
  
  .filters {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    align-items: flex-end;
  }
  
  .filter-group {
    flex: 1;
    min-width: 200px;
  }
  
  .filter-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }
  
  .filter-group select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    background-color: white;
  }
  
  .clear-filters {
    background-color: #f5f5f5;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 0.75rem 1rem;
    cursor: pointer;
  }
  
  .recipes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
  }
  
  .loading-container, .error-message, .no-results {
    text-align: center;
    padding: 3rem;
    background-color: white;
    border-radius: 8px;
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
  
  .error-message button, .no-results button {
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0.75rem 1.5rem;
    margin-top: 1rem;
    cursor: pointer;
  }
  
  @media (max-width: 768px) {
    .filters {
      flex-direction: column;
      align-items: stretch;
    }
    
    .filter-group {
      min-width: 100%;
    }
  }
</style>