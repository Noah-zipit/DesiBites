<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import IngredientSpotlight from '$lib/components/Seasonal/IngredientSpotlight.svelte';
  import RecipeCard from '$lib/components/Recipe/Card.svelte';
  import { getCurrentLocation } from '$lib/services/geolocation';
  
  let featuredRecipes = [];
  let seasonalIngredients = [];
  let userLocation = null;
  
  onMount(async () => {
    if (browser) {
      try {
        // Get user location
        try {
          userLocation = await getCurrentLocation();
        } catch (error) {
          console.error("Geolocation error:", error);
        }
        
        // Load seasonal ingredients
        await loadSeasonalIngredients();
        
        // Load featured recipes
        const response = await fetch('/api/recipes/featured');
        if (response.ok) {
          featuredRecipes = await response.json();
        }
      } catch (error) {
        console.error("Error loading homepage data:", error);
      }
    }
  });
  
  async function loadSeasonalIngredients() {
    try {
      const locationParam = userLocation ? 
        `?lat=${userLocation.latitude}&lng=${userLocation.longitude}` : '';
      
      const response = await fetch(`/api/seasonal${locationParam}`);
      if (response.ok) {
        seasonalIngredients = await response.json();
      }
    } catch (error) {
      console.error("Error loading seasonal ingredients:", error);
    }
  }
</script>

<svelte:head>
  <title>DesiBites - Discover, Share & Cook Amazing Recipes</title>
  <meta name="description" content="Find and share delicious recipes, plan your meals, and get cooking suggestions based on ingredients you have at home.">
</svelte:head>

<section class="hero">
  <div class="container">
    <div class="hero-content">
      <h1>Cook Something <span>Amazing</span> Today</h1>
      <p>Discover recipes, plan meals, and get AI-powered cooking suggestions based on ingredients you have at home.</p>
      <div class="hero-buttons">
        <a href="/recipes" class="btn">Explore Recipes</a>
        <a href="/ai-assistant" class="btn btn-secondary">Try AI Chef</a>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-title">
      <h2>Seasonal <span>Ingredients</span></h2>
      <p>Fresh, local ingredients for your region this season</p>
    </div>
    
    <div class="seasonal-grid">
      {#if seasonalIngredients.length > 0}
        {#each seasonalIngredients.slice(0, 4) as ingredient}
          <IngredientSpotlight {ingredient} />
        {/each}
      {:else}
        <div class="loading-placeholder">Loading seasonal ingredients...</div>
      {/if}
    </div>
    
    <div class="view-more">
      <a href="/seasonal" class="btn">View All Seasonal Ingredients</a>
    </div>
  </div>
</section>

<section class="section bg-light">
  <div class="container">
    <div class="section-title">
      <h2>Featured <span>Recipes</span></h2>
      <p>Delicious dishes loved by our community</p>
    </div>
    
    <div class="recipe-grid">
      {#if featuredRecipes.length > 0}
        {#each featuredRecipes as recipe}
          <RecipeCard {recipe} />
        {/each}
      {:else}
        <div class="loading-placeholder">Loading recipes...</div>
      {/if}
    </div>
    
    <div class="view-more">
      <a href="/recipes" class="btn">Browse All Recipes</a>
    </div>
  </div>
</section>

<section class="features">
  <div class="container">
    <div class="section-title">
      <h2>Why Choose <span>DesiBites</span></h2>
    </div>
    
    <div class="features-grid">
      <div class="feature-card">
        <div class="feature-icon">🧠</div>
        <h3>AI-Powered Suggestions</h3>
        <p>Tell us what ingredients you have, and our AI will suggest delicious recipes you can make.</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🗣️</div>
        <h3>Voice-Controlled Cooking</h3>
        <p>Keep your hands free while cooking with our voice-controlled recipe instructions.</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">📅</div>
        <h3>Meal Planning Calendar</h3>
        <p>Plan your weekly meals with our intuitive drag-and-drop calendar system.</p>
      </div>
      
      <div class="feature-card">
        <div class="feature-icon">🌱</div>
        <h3>Seasonal Ingredients</h3>
        <p>Discover what's fresh in your area and find recipes that make the most of seasonal produce.</p>
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/images/hero-bg.jpg');
    background-size: cover;
    background-position: center;
    color: white;
    padding: 6rem 0;
    text-align: center;
  }

  .hero-content {
    max-width: 800px;
    margin: 0 auto;
  }

  .hero h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  .hero span {
    color: var(--primary);
  }

  .hero p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
  }

  .hero-buttons {
    display: flex;
    justify-content: center;
    gap: 1rem;
  }

  .seasonal-grid, .recipe-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
  }

  .view-more {
    text-align: center;
    margin-top: 1rem;
  }

  .bg-light {
    background-color: var(--card-bg);
  }

  .features {
    padding: 5rem 0;
    background-color: var(--neutral);
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }

  .feature-card {
    background-color: white;
    padding: 2rem;
    border-radius: 8px;
    text-align: center;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease;
  }

  .feature-card:hover {
    transform: translateY(-10px);
  }

  .feature-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
  }

  .feature-card h3 {
    color: var(--text);
    margin-bottom: 1rem;
  }

  .loading-placeholder {
    grid-column: 1 / -1;
    text-align: center;
    padding: 2rem;
    background-color: rgba(255, 255, 255, 0.8);
    border-radius: 8px;
  }

  .section-title span {
    color: var(--primary);
  }

  @media (max-width: 768px) {
    .hero h1 {
      font-size: 2.2rem;
    }
    
    .hero p {
      font-size: 1rem;
    }
    
    .hero-buttons {
      flex-direction: column;
      align-items: center;
    }
    
    .seasonal-grid, .recipe-grid, .features-grid {
      grid-template-columns: 1fr;
    }
  }
</style>