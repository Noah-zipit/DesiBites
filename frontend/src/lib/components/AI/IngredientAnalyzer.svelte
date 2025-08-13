<script>
  import { onMount } from 'svelte';
  import { getRecipeSuggestions } from '$lib/services/ai';
  import RecipeCard from '$lib/components/Recipe/Card.svelte';
  
  export let initialIngredients = [];
  
  let ingredients = initialIngredients.join(', ');
  let suggestions = [];
  let isLoading = false;
  let error = null;
  let recentSearches = [];
  
  onMount(() => {
    loadRecentSearches();
    
    if (initialIngredients.length > 0) {
      getSuggestions();
    }
  });
  
  function loadRecentSearches() {
    try {
      const saved = localStorage.getItem('recentIngredientSearches');
      if (saved) {
        recentSearches = JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error loading recent searches:', e);
    }
  }
  
  async function getSuggestions() {
    if (!ingredients.trim()) {
      error = "Please enter at least one ingredient";
      return;
    }
    
    error = null;
    isLoading = true;
    
    try {
      const ingredientsList = ingredients.split(',').map(i => i.trim()).filter(i => i);
      const recipeSuggestions = await getRecipeSuggestions(ingredientsList);
      suggestions = recipeSuggestions;
      
      // Save to recent searches
      saveRecentSearch(ingredients);
      
    } catch (err) {
      console.error('Error getting AI suggestions:', err);
      error = "Sorry, we couldn't get recipe suggestions right now. Please try again later.";
      suggestions = [];
    } finally {
      isLoading = false;
    }
  }
  
  function saveRecentSearch(query) {
    // Add to recent searches (avoid duplicates)
    const normalizedQuery = query.trim().toLowerCase();
    recentSearches = [
      normalizedQuery,
      ...recentSearches.filter(s => s.toLowerCase() !== normalizedQuery)
    ].slice(0, 5); // Keep only 5 most recent
    
    // Save to localStorage
    try {
      localStorage.setItem('recentIngredientSearches', JSON.stringify(recentSearches));
    } catch (e) {
      console.error('Error saving recent searches:', e);
    }
  }
  
  function useRecentSearch(search) {
    ingredients = search;
    getSuggestions();
  }
  
  function handleKeyPress(event) {
    if (event.key === 'Enter') {
      getSuggestions();
    }
  }
</script>

<div class="ingredient-analyzer">
  <div class="search-container">
    <div class="ingredients-input">
      <input
        type="text"
        bind:value={ingredients}
        placeholder="Enter ingredients separated by commas (e.g., chicken, rice, tomatoes)"
        on:keypress={handleKeyPress}
      />
      <button class="search-button" on:click={getSuggestions} disabled={isLoading}>
        {#if isLoading}
          <span class="loading-spinner"></span>
        {:else}
          Find Recipes
        {/if}
      </button>
    </div>
    
    {#if error}
      <div class="error-message">{error}</div>
    {/if}
    
    {#if recentSearches.length > 0}
      <div class="recent-searches">
        <h3>Recent Searches:</h3>
        <div class="recent-tags">
          {#each recentSearches as search}
            <button class="recent-tag" on:click={() => useRecentSearch(search)}>
              {search}
            </button>
          {/each}
        </div>
      </div>
    {/if}
  </div>
  
  {#if isLoading}
    <div class="loading-container">
      <div class="loading-animation">
        <div class="cooking-pot">
          <div class="steam"></div>
          <div class="steam steam-2"></div>
          <div class="steam steam-3"></div>
          <div class="pot-body"></div>
          <div class="pot-handle"></div>
        </div>
        <p>Cooking up suggestions...</p>
      </div>
    </div>
  {:else if suggestions.length > 0}
    <div class="results-container">
      <h2>Recipe Suggestions</h2>
      <div class="recipe-grid">
        {#each suggestions as recipe}
          <RecipeCard {recipe} />
        {/each}
      </div>
    </div>
  {:else if ingredients && !error}
    <div class="no-results">
      <p>Enter ingredients above and our AI Chef will suggest recipes you can make!</p>
    </div>
  {/if}
</div>

<style>
  .ingredient-analyzer {
    width: 100%;
  }
  
  .search-container {
    margin-bottom: 2rem;
  }
  
  .ingredients-input {
    display: flex;
    gap: 0.5rem;
  }
  
  .ingredients-input input {
    flex: 1;
    padding: 0.75rem 1rem;
    border: 2px solid #eee;
    border-radius: 4px;
    font-size: 1rem;
    transition: border-color 0.3s ease;
  }
  
  .ingredients-input input:focus {
    border-color: var(--primary);
    outline: none;
  }
  
  .search-button {
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0 1.5rem;
    cursor: pointer;
    font-weight: 500;
    transition: background-color 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .search-button:hover {
    background-color: #e08829;
  }
  
  .search-button:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
  
  .error-message {
    color: var(--highlight);
    margin-top: 0.5rem;
    font-size: 0.9rem;
  }
  
  .recent-searches {
    margin-top: 1.5rem;
  }
  
  .recent-searches h3 {
    font-size: 0.9rem;
    color: #666;
    margin-bottom: 0.5rem;
  }
  
  .recent-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .recent-tag {
    background-color: var(--neutral);
    border: none;
    padding: 0.4rem 0.8rem;
    border-radius: 20px;
    font-size: 0.85rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }
  
  .recent-tag:hover {
    background-color: #f0e0c0;
  }
  
  .loading-container {
    text-align: center;
    padding: 3rem;
  }
  
  .loading-animation {
    display: inline-block;
  }
  
  .cooking-pot {
    position: relative;
    width: 100px;
    height: 100px;
    margin: 0 auto 1rem;
  }
  
  .pot-body {
    position: absolute;
    bottom: 0;
    left: 10px;
    width: 80px;
    height: 60px;
    background-color: #888;
    border-radius: 0 0 15px 15px;
  }
  
  .pot-handle {
    position: absolute;
    top: 20px;
    right: 5px;
    width: 20px;
    height: 30px;
    border: 6px solid #888;
    border-left: 0;
    border-radius: 0 20px 20px 0;
  }
  
  .steam {
    position: absolute;
    bottom: 60px;
    left: 30px;
    width: 10px;
    height: 20px;
    background-color: rgba(255, 255, 255, 0.6);
    border-radius: 10px;
    animation: steam 2s infinite;
  }
  
  .steam-2 {
    left: 45px;
    height: 25px;
    animation-delay: 0.3s;
  }
  
  .steam-3 {
    left: 60px;
    height: 18px;
    animation-delay: 0.6s;
  }
  
  @keyframes steam {
    0% {
      transform: translateY(0) scaleX(1);
      opacity: 0.5;
    }
    100% {
      transform: translateY(-20px) scaleX(3);
      opacity: 0;
    }
  }
  
  .loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255,255,255,0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 1s ease-in-out infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .results-container {
    margin-top: 2rem;
  }
  
  .results-container h2 {
    text-align: center;
    margin-bottom: 1.5rem;
    color: var(--text);
  }
  
  .recipe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
  }
  
  .no-results {
    text-align: center;
    padding: 3rem;
    background-color: white;
    border-radius: 8px;
    margin-top: 2rem;
  }
  
  @media (max-width: 768px) {
    .ingredients-input {
      flex-direction: column;
    }
  }
</style>