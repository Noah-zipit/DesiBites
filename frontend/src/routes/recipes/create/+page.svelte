<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { user } from '$lib/stores/user';
  import RecipeEditor from '$lib/components/Recipe/Editor.svelte';
  import { recipeService } from '$lib/services/api';
  
  let isLoading = false;
  let error = null;
  let currentUser;
  
  // Subscribe to user store
  user.subscribe(value => {
    currentUser = value;
  });
  
  onMount(() => {
    // Redirect if user is not logged in
    if (!currentUser) {
      goto('/auth/login');
    }
  });
  
  async function handleSaveRecipe(event) {
    const recipeData = event.detail;
    
    isLoading = true;
    error = null;
    
    try {
      const savedRecipe = await recipeService.createRecipe(recipeData);
      goto(`/recipes/${savedRecipe.id}`);
    } catch (err) {
      console.error('Error saving recipe:', err);
      error = err.message || 'Failed to save recipe. Please try again.';
      isLoading = false;
    }
  }
  
  function handleCancel() {
    goto('/profile');
  }
</script>

<svelte:head>
  <title>Create Recipe - DesiBites</title>
  <meta name="description" content="Share your culinary creations with the DesiBites community.">
</svelte:head>

<section class="create-recipe-page">
  <div class="container">
    <div class="page-header">
      <h1>Create <span>Recipe</span></h1>
      <p>Share your culinary creations with the DesiBites community</p>
    </div>
    
    {#if error}
      <div class="error-message">
        {error}
      </div>
    {/if}
    
    <div class="editor-container">
      <RecipeEditor on:save={handleSaveRecipe} on:cancel={handleCancel} />
      
      {#if isLoading}
        <div class="loading-overlay">
          <div class="spinner"></div>
          <p>Saving your recipe...</p>
        </div>
      {/if}
    </div>
  </div>
</section>

<style>
  .create-recipe-page {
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
  
  .error-message {
    background-color: #ffebee;
    color: var(--highlight);
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
  }
  
  .editor-container {
    position: relative;
  }
  
  .loading-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(255, 255, 255, 0.8);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 10;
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
  
  @media (max-width: 768px) {
    .page-header h1 {
      font-size: 2rem;
    }
  }
</style>