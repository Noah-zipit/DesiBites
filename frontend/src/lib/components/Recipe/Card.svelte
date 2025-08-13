<script>
  export let recipe;
  
  function formatTime(minutes) {
    if (minutes < 60) {
      return `${minutes} min`;
    } else {
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return mins > 0 ? `${hours} hr ${mins} min` : `${hours} hr`;
    }
  }
</script>

<a href={`/recipes/${recipe.id}`} class="recipe-card">
  <div class="image-container">
    <img src={recipe.imageUrl || '/images/default-recipe.jpg'} alt={recipe.name} />
    {#if recipe.isSeasonal}
      <div class="seasonal-badge">Seasonal</div>
    {/if}
  </div>
  
  <div class="recipe-content">
    <h3>{recipe.name}</h3>
    
    <div class="recipe-meta">
      <div class="meta-item">
        <span class="icon">⏱️</span>
        <span>{formatTime(recipe.cookingTime)}</span>
      </div>
      
      <div class="meta-item">
        <span class="icon">🔥</span>
        <span>{recipe.difficulty}</span>
      </div>
      
      <div class="meta-item">
        <span class="icon">👤</span>
        <span>{recipe.servings} servings</span>
      </div>
    </div>
    
    <p class="recipe-description">{recipe.description}</p>
    
    <div class="recipe-tags">
      {#each recipe.tags || [] as tag}
        <span class="tag">{tag}</span>
      {/each}
    </div>
  </div>
</a>

<style>
  .recipe-card {
    display: block;
    border-radius: 8px;
    overflow: hidden;
    background-color: var(--card-bg);
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    height: 100%;
    color: var(--text);
  }
  
  .recipe-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
  }
  
  .image-container {
    position: relative;
    height: 200px;
  }
  
  .image-container img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .seasonal-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: var(--accent);
    color: white;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 500;
  }
  
  .recipe-content {
    padding: 1.5rem;
  }
  
  .recipe-content h3 {
    margin-bottom: 0.75rem;
    font-size: 1.25rem;
    color: var(--text);
  }
  
  .recipe-meta {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
    font-size: 0.9rem;
    color: #666;
  }
  
  .meta-item {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  
  .recipe-description {
    margin-bottom: 1rem;
    font-size: 0.95rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  
  .recipe-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: auto;
  }
  
  .tag {
    background-color: var(--neutral);
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.8rem;
  }
</style>