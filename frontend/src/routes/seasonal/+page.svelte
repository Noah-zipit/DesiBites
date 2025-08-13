<script>
  import { onMount } from 'svelte';
  import { getCurrentLocation } from '$lib/services/geolocation';
  import IngredientSpotlight from '$lib/components/Seasonal/IngredientSpotlight.svelte';
  
  let seasonalIngredients = [];
  let userLocation = null;
  let currentSeason = '';
  let isLoading = true;
  let error = null;
  
  // Group by category
  let groupedIngredients = {
    Vegetable: [],
    Fruit: [],
    Herb: []
  };
  
  onMount(async () => {
    try {
      // Get user location
      try {
        userLocation = await getCurrentLocation();
      } catch (locationError) {
        console.error("Geolocation error:", locationError);
      }
      
      // Load seasonal ingredients
      await loadSeasonalIngredients();
    } catch (err) {
      console.error('Error initializing seasonal page:', err);
      error = 'Failed to load seasonal ingredients. Please try again later.';
    } finally {
      isLoading = false;
    }
  });
  
  async function loadSeasonalIngredients() {
    try {
      const locationParam = userLocation ? 
        `?lat=${userLocation.latitude}&lng=${userLocation.longitude}` : '';
      
      const response = await fetch(`/api/seasonal${locationParam}`);
      
      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }
      
      seasonalIngredients = await response.json();
      
      // Set current season based on first ingredient
      if (seasonalIngredients.length > 0) {
        currentSeason = seasonalIngredients[0].season;
      }
      
      // Group ingredients by category
      groupedIngredients = {
        Vegetable: [],
        Fruit: [],
        Herb: []
      };
      
      seasonalIngredients.forEach(ingredient => {
        if (groupedIngredients[ingredient.category]) {
          groupedIngredients[ingredient.category].push(ingredient);
        } else {
          groupedIngredients.Other = groupedIngredients.Other || [];
          groupedIngredients.Other.push(ingredient);
        }
      });
    } catch (err) {
      console.error('Error loading seasonal ingredients:', err);
      error = 'Failed to load seasonal ingredients. Please try again later.';
    }
  }
</script>

<svelte:head>
  <title>Seasonal Ingredients - DesiBites</title>
  <meta name="description" content="Discover what's in season now and find recipes that make the most of seasonal produce.">
</svelte:head>

<section class="seasonal-page">
  <div class="container">
    <div class="section-title">
      <h1>Seasonal <span>Ingredients</span></h1>
      <p>Cook with the freshest ingredients currently in season</p>
    </div>
    
    {#if isLoading}
      <div class="loading-container">
        <div class="spinner"></div>
        <p>Loading seasonal ingredients...</p>
      </div>
    {:else if error}
      <div class="error-message">
        <p>{error}</p>
        <button on:click={loadSeasonalIngredients}>Try Again</button>
      </div>
    {:else}
      <div class="season-header">
        <h2>{currentSeason} Season {userLocation ? 'in Your Region' : ''}</h2>
        <p>Cooking with seasonal ingredients ensures better flavor, nutrition, and sustainability.</p>
      </div>
      
      {#each Object.entries(groupedIngredients) as [category, ingredients]}
        {#if ingredients.length > 0}
          <div class="category-section">
            <h3>{category}s</h3>
            <div class="ingredients-grid">
              {#each ingredients as ingredient}
                <IngredientSpotlight {ingredient} />
              {/each}
            </div>
          </div>
        {/if}
      {/each}
      
      <div class="seasonal-tips">
        <h3>Tips for Seasonal Cooking</h3>
        <div class="tips-grid">
          <div class="tip-card">
            <div class="tip-icon">🌱</div>
            <h4>Better Flavor</h4>
            <p>Seasonal produce is harvested at peak ripeness, offering more flavor and nutrients.</p>
          </div>
          
          <div class="tip-card">
            <div class="tip-icon">💰</div>
            <h4>Cost Effective</h4>
            <p>Seasonal ingredients are usually more abundant and affordable than out-of-season options.</p>
          </div>
          
          <div class="tip-card">
            <div class="tip-icon">🌍</div>
            <h4>Eco-Friendly</h4>
            <p>Eating seasonally reduces the carbon footprint associated with transportation and storage.</p>
          </div>
          
          <div class="tip-card">
            <div class="tip-icon">🍽️</div>
            <h4>Culinary Exploration</h4>
            <p>Seasonal cooking encourages creativity and discovery of new recipes and techniques.</p>
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>

<style>
  .seasonal-page {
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
  
  .loading-container, .error-message {
    text-align: center;
    padding: 3rem;
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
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
  
  .error-message button {
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0.75rem 1.5rem;
    margin-top: 1rem;
    cursor: pointer;
  }
  
  .season-header {
    background-color: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    text-align: center;
    margin-bottom: 2rem;
    background-image: linear-gradient(to right, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url('/images/seasonal-bg.jpg');
    background-size: cover;
    background-position: center;
  }
  
  .season-header h2 {
    font-size: 2rem;
    color: var(--primary);
    margin-bottom: 0.5rem;
  }
  
  .category-section {
    margin-bottom: 3rem;
  }
  
  .category-section h3 {
    margin-bottom: 1.5rem;
    font-size: 1.8rem;
    color: var(--text);
    border-bottom: 2px solid var(--primary);
    padding-bottom: 0.5rem;
    display: inline-block;
  }
  
  .ingredients-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 2rem;
  }
  
  .seasonal-tips {
    background-color: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    margin-top: 3rem;
  }
  
  .seasonal-tips h3 {
    text-align: center;
    margin-bottom: 2rem;
    font-size: 1.8rem;
    color: var(--text);
  }
  
  .tips-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1.5rem;
  }
  
  .tip-card {
    padding: 1.5rem;
    background-color: var(--neutral);
    border-radius: 8px;
    text-align: center;
  }
  
  .tip-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  .tip-card h4 {
    margin-bottom: 0.5rem;
    color: var(--text);
  }
  
  @media (max-width: 768px) {
    .section-title h1 {
      font-size: 2rem;
    }
    
    .season-header h2 {
      font-size: 1.8rem;
    }
    
    .ingredients-grid {
      grid-template-columns: 1fr;
    }
  }
</style>