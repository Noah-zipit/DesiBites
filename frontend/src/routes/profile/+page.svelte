<script>
  import { onMount } from 'svelte';
  import { user, logout } from '$lib/stores/user';
  import { updateProfile } from '$lib/services/auth';
  import { goto } from '$app/navigation';
  import RecipeCard from '$lib/components/Recipe/Card.svelte';
  import { recentlyViewed } from '$lib/stores/recipes';
  import { pantryItems, loadPantry, addToPantry, removeFromPantry } from '$lib/stores/pantry';
  
  let currentUser;
  let name = '';
  let email = '';
  let bio = '';
  let isEditingProfile = false;
  let isLoading = false;
  let error = null;
  let success = null;
  let activeTab = 'favorites';
  
  let newPantryItem = {
    name: '',
    quantity: 1,
    unit: '',
    category: 'Other'
  };
  
  let userRecipes = [];
  let favoriteRecipes = [];
  let recentRecipes = [];
  let currentPantryItems = [];
  
  // Subscribe to user store
  user.subscribe(value => {
    currentUser = value;
    if (currentUser) {
      name = currentUser.name;
      email = currentUser.email;
      bio = currentUser.bio || '';
    }
  });
  
  // Subscribe to recently viewed recipes
  recentlyViewed.subscribe(value => {
    recentRecipes = value;
  });
  
  // Subscribe to pantry items
  pantryItems.subscribe(value => {
    currentPantryItems = value;
  });
  
  onMount(async () => {
    // Redirect if user is not logged in
    if (!currentUser) {
      goto('/auth/login');
      return;
    }
    
    // Load user's recipes and favorites
    loadUserContent();
    
    // Load pantry items
    loadPantry();
  });
  
  async function loadUserContent() {
    try {
      // Load user's recipes
      const recipesResponse = await fetch(`/api/recipes/user/${currentUser.id}`);
      if (recipesResponse.ok) {
        userRecipes = await recipesResponse.json();
      }
      
      // Load user's favorites
      const favoritesResponse = await fetch(`/api/users/favorites`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken')}`
        }
      });
      
      if (favoritesResponse.ok) {
        favoriteRecipes = await favoritesResponse.json();
      }
    } catch (error) {
      console.error('Error loading user content:', error);
    }
  }
  
  function handleLogout() {
    logout();
    goto('/');
  }
  
  function toggleEditProfile() {
    isEditingProfile = !isEditingProfile;
    
    if (!isEditingProfile) {
      // Reset form if canceling edit
      name = currentUser.name;
      email = currentUser.email;
      bio = currentUser.bio || '';
    }
  }
  
  async function saveProfile() {
    isLoading = true;
    error = null;
    success = null;
    
    try {
      await updateProfile({ name, bio });
      isEditingProfile = false;
      success = 'Profile updated successfully';
    } catch (err) {
      console.error('Profile update error:', err);
      error = err.message || 'Failed to update profile. Please try again.';
    } finally {
      isLoading = false;
    }
  }
  
  function handleAddPantryItem() {
    if (!newPantryItem.name.trim()) {
      return;
    }
    
    addToPantry(newPantryItem);
    
    // Reset form
    newPantryItem = {
      name: '',
      quantity: 1,
      unit: '',
      category: 'Other'
    };
  }
</script>

<svelte:head>
  <title>My Profile - DesiBites</title>
  <meta name="description" content="Manage your DesiBites profile, recipes, and favorites.">
</svelte:head>

<section class="profile-page">
  <div class="container">
    {#if currentUser}
      <div class="profile-grid">
        <div class="profile-sidebar">
          <div class="profile-card">
            <div class="profile-image">
              <img src={currentUser.profileImage || '/images/default-profile.jpg'} alt={currentUser.name} />
            </div>
            
            <div class="profile-info">
              {#if isEditingProfile}
                <div class="form-group">
                  <label for="name">Name</label>
                  <input type="text" id="name" class="form-control" bind:value={name} />
                </div>
                
                <div class="form-group">
                  <label for="bio">Bio</label>
                  <textarea id="bio" class="form-control" bind:value={bio} rows="4"></textarea>
                </div>
                
                <div class="profile-actions">
                  <button class="btn-cancel" on:click={toggleEditProfile}>Cancel</button>
                  <button class="btn-save" on:click={saveProfile} disabled={isLoading}>
                    {#if isLoading}
                      <span class="loading-spinner"></span>
                    {:else}
                      Save Changes
                    {/if}
                  </button>
                </div>
                
                {#if error}
                  <div class="error-message">{error}</div>
                {/if}
                
                {#if success}
                  <div class="success-message">{success}</div>
                {/if}
              {:else}
                <h2>{currentUser.name}</h2>
                <p class="profile-email">{currentUser.email}</p>
                
                {#if currentUser.bio}
                  <p class="profile-bio">{currentUser.bio}</p>
                {:else}
                  <p class="profile-bio empty">No bio yet</p>
                {/if}
                
                <div class="profile-actions">
                  <button class="btn-edit" on:click={toggleEditProfile}>Edit Profile</button>
                  <button class="btn-logout" on:click={handleLogout}>Log Out</button>
                </div>
              {/if}
            </div>
          </div>
          
          <div class="profile-stats">
            <div class="stat-item">
              <span class="stat-value">{userRecipes.length}</span>
              <span class="stat-label">Recipes</span>
            </div>
            
            <div class="stat-item">
              <span class="stat-value">{favoriteRecipes.length}</span>
              <span class="stat-label">Favorites</span>
            </div>
            
            <div class="stat-item">
              <span class="stat-value">{currentPantryItems.length}</span>
              <span class="stat-label">Pantry Items</span>
            </div>
          </div>
        </div>
        
        <div class="profile-content">
          <div class="profile-tabs">
            <button 
              class="tab-button" 
              class:active={activeTab === 'favorites'} 
              on:click={() => activeTab = 'favorites'}
            >
              Favorites
            </button>
            
            <button 
              class="tab-button" 
              class:active={activeTab === 'my-recipes'} 
              on:click={() => activeTab = 'my-recipes'}
            >
              My Recipes
            </button>
            
            <button 
              class="tab-button" 
              class:active={activeTab === 'recently-viewed'} 
              on:click={() => activeTab = 'recently-viewed'}
            >
              Recently Viewed
            </button>
            
            <button 
              class="tab-button" 
              class:active={activeTab === 'pantry'} 
              on:click={() => activeTab = 'pantry'}
            >
              My Pantry
            </button>
          </div>
          
          <div class="tab-content">
            {#if activeTab === 'favorites'}
              <div class="tab-header">
                <h3>Favorite Recipes</h3>
                {#if favoriteRecipes.length === 0}
                  <p class="empty-state">You haven't saved any favorites yet. Explore recipes and click the heart icon to add them here!</p>
                {/if}
              </div>
              
              {#if favoriteRecipes.length > 0}
                <div class="recipes-grid">
                  {#each favoriteRecipes as recipe}
                    <RecipeCard {recipe} />
                  {/each}
                </div>
              {/if}
            {/if}
            
            {#if activeTab === 'my-recipes'}
              <div class="tab-header">
                <h3>My Recipes</h3>
                <a href="/recipes/create" class="btn-add">Add New Recipe</a>
                
                {#if userRecipes.length === 0}
                  <p class="empty-state">You haven't created any recipes yet. Click "Add New Recipe" to get started!</p>
                {/if}
              </div>
              
              {#if userRecipes.length > 0}
                <div class="recipes-grid">
                  {#each userRecipes as recipe}
                    <RecipeCard {recipe} />
                  {/each}
                </div>
              {/if}
            {/if}
            
            {#if activeTab === 'recently-viewed'}
              <div class="tab-header">
                <h3>Recently Viewed</h3>
                
                {#if recentRecipes.length === 0}
                  <p class="empty-state">You haven't viewed any recipes yet. Start exploring!</p>
                {/if}
              </div>
              
              {#if recentRecipes.length > 0}
                <div class="recipes-grid">
                  {#each recentRecipes as recipe}
                    <RecipeCard {recipe} />
                  {/each}
                </div>
              {/if}
            {/if}
            
            {#if activeTab === 'pantry'}
              <div class="tab-header">
                <h3>My Pantry</h3>
                
                <div class="pantry-form">
                  <input 
                    type="text" 
                    placeholder="Add ingredient" 
                    bind:value={newPantryItem.name} 
                    on:keypress={(e) => e.key === 'Enter' && handleAddPantryItem()}
                  />
                  <input 
                    type="number" 
                    placeholder="Qty" 
                    bind:value={newPantryItem.quantity} 
                    min="1" 
                    class="input-quantity"
                  />
                  <input 
                    type="text" 
                    placeholder="Unit" 
                    bind:value={newPantryItem.unit} 
                    class="input-unit"
                  />
                  <select bind:value={newPantryItem.category}>
                    <option value="Vegetable">Vegetable</option>
                    <option value="Fruit">Fruit</option>
                    <option value="Meat">Meat</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Grain">Grain</option>
                    <option value="Spice">Spice</option>
                    <option value="Other">Other</option>
                  </select>
                  <button on:click={handleAddPantryItem}>Add</button>
                </div>
                
                {#if currentPantryItems.length === 0}
                  <p class="empty-state">Your pantry is empty. Add ingredients to get recipe suggestions!</p>
                {/if}
              </div>
              
              {#if currentPantryItems.length > 0}
                <div class="pantry-items">
                  {#each currentPantryItems as item}
                    <div class="pantry-item">
                      <div class="pantry-item-content">
                        <span class="pantry-item-name">{item.name}</span>
                        <span class="pantry-item-quantity">{item.quantity} {item.unit}</span>
                        <span class="pantry-item-category">{item.category}</span>
                      </div>
                      <button class="pantry-item-remove" on:click={() => removeFromPantry(item.id)}>✕</button>
                    </div>
                  {/each}
                </div>
                
                <div class="pantry-actions">
                  <a href="/ai-assistant" class="btn-use-pantry">Get Recipe Suggestions</a>
                </div>
              {/if}
            {/if}
          </div>
        </div>
      </div>
    {/if}
  </div>
</section>

<style>
  .profile-page {
    padding: 3rem 0;
  }
  
  .profile-grid {
    display: grid;
    grid-template-columns: 350px 1fr;
    gap: 2rem;
  }
  
  .profile-sidebar {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .profile-card {
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .profile-image {
    height: 200px;
    background-color: var(--neutral);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  
  .profile-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .profile-info {
    padding: 1.5rem;
  }
  
  .profile-info h2 {
    margin-bottom: 0.25rem;
    color: var(--text);
  }
  
  .profile-email {
    color: #666;
    margin-bottom: 1rem;
  }
  
  .profile-bio {
    margin-bottom: 1.5rem;
    line-height: 1.6;
  }
  
  .profile-bio.empty {
    color: #999;
    font-style: italic;
  }
  
  .profile-actions {
    display: flex;
    gap: 1rem;
  }
  
  .btn-edit, .btn-logout, .btn-save, .btn-cancel {
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 500;
  }
  
  .btn-edit {
    background-color: var(--primary);
    color: white;
    border: none;
  }
  
  .btn-logout {
    background-color: #f5f5f5;
    color: var(--text);
    border: 1px solid #ddd;
  }
  
  .btn-save {
    background-color: var(--primary);
    color: white;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .btn-cancel {
    background-color: #f5f5f5;
    color: var(--text);
    border: 1px solid #ddd;
  }
  
  .loading-spinner {
    display: inline-block;
    width: 16px;
    height: 16px;
    border: 2px solid rgba(255,255,255,0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 1s ease-in-out infinite;
    margin-right: 0.5rem;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .error-message, .success-message {
    margin-top: 1rem;
    padding: 0.75rem;
    border-radius: 4px;
  }
  
  .error-message {
    background-color: #ffebee;
    color: var(--highlight);
  }
  
  .success-message {
    background-color: #e8f5e9;
    color: var(--success);
  }
  
  .profile-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
  
  .stat-item {
    background-color: white;
    padding: 1rem;
    border-radius: 8px;
    text-align: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .stat-value {
    display: block;
    font-size: 1.8rem;
    font-weight: 600;
    color: var(--primary);
  }
  
  .stat-label {
    font-size: 0.9rem;
    color: #666;
  }
  
  .profile-content {
    background-color: white;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    overflow: hidden;
  }
  
  .profile-tabs {
    display: flex;
    border-bottom: 1px solid #eee;
  }
  
  .tab-button {
    padding: 1rem 1.5rem;
    background: none;
    border: none;
    cursor: pointer;
    font-weight: 500;
    color: #666;
    position: relative;
  }
  
  .tab-button.active {
    color: var(--primary);
  }
  
  .tab-button.active::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background-color: var(--primary);
  }
  
  .tab-content {
    padding: 2rem;
  }
  
  .tab-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .tab-header h3 {
    font-size: 1.5rem;
    color: var(--text);
  }
  
  .btn-add {
    background-color: var(--primary);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;
  }
  
  .empty-state {
    color: #999;
    padding: 2rem;
    text-align: center;
    background-color: var(--neutral);
    border-radius: 8px;
    grid-column: 1 / -1;
  }
  
  .recipes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1.5rem;
  }
  
  .pantry-form {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    flex-wrap: wrap;
  }
  
  .pantry-form input, .pantry-form select {
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
  
  .pantry-form input {
    flex: 2;
  }
  
  .input-quantity {
    flex: 0.5 !important;
    min-width: 60px;
  }
  
  .input-unit {
    flex: 0.5 !important;
    min-width: 80px;
  }
  
  .pantry-form select {
    flex: 1;
    min-width: 120px;
  }
  
  .pantry-form button {
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0.5rem 1rem;
    cursor: pointer;
  }
  
  .pantry-items {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .pantry-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--neutral);
    padding: 0.75rem 1rem;
    border-radius: 4px;
  }
  
  .pantry-item-content {
    display: flex;
    flex-direction: column;
  }
  
  .pantry-item-name {
    font-weight: 500;
  }
  
  .pantry-item-quantity {
    font-size: 0.9rem;
    color: #666;
  }
  
  .pantry-item-category {
    font-size: 0.8rem;
    color: #999;
  }
  
  .pantry-item-remove {
    background: none;
    border: none;
    color: #999;
    cursor: pointer;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
  }
  
  .pantry-actions {
    text-align: center;
  }
  
  .btn-use-pantry {
    background-color: var(--primary);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;
    display: inline-block;
  }
  
  @media (max-width: 992px) {
    .profile-grid {
      grid-template-columns: 1fr;
    }
    
    .profile-stats {
      margin-bottom: 1.5rem;
    }
  }
  
  @media (max-width: 768px) {
    .profile-tabs {
      flex-wrap: wrap;
    }
    
    .tab-button {
      flex: 1;
      text-align: center;
      padding: 0.75rem;
    }
  }
</style>