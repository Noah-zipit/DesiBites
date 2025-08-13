<script>
  export let recipe;
  export let onShare = () => {};
  export let onPrint = () => {};
</script>

<div class="recipe-detail">
  <div class="recipe-header">
    <h1>{recipe.name}</h1>
    
    <div class="recipe-meta">
      {#if recipe.cuisine}
        <span class="cuisine">{recipe.cuisine} Cuisine</span>
      {/if}
      {#if recipe.category}
        <span class="category">{recipe.category}</span>
      {/if}
    </div>
  </div>
  
  <div class="recipe-image">
    <img src={recipe.imageUrl || '/images/default-recipe.jpg'} alt={recipe.name} />
    
    {#if recipe.videoUrl}
      <a href={recipe.videoUrl} target="_blank" rel="noopener noreferrer" class="video-link">
        Watch Video
      </a>
    {/if}
  </div>
  
  <div class="recipe-actions">
    <button class="btn-share" on:click={onShare}>
      <span class="icon">🔗</span>
      Share Recipe
    </button>
    
    <button class="btn-print" on:click={onPrint}>
      <span class="icon">🖨️</span>
      Print Recipe
    </button>
  </div>
  
  <div class="recipe-info">
    <div class="info-item">
      <span class="icon">⏱️</span>
      <span class="label">Cooking Time</span>
      <span class="value">{recipe.cookingTime} min</span>
    </div>
    
    <div class="info-item">
      <span class="icon">🔥</span>
      <span class="label">Difficulty</span>
      <span class="value">{recipe.difficulty}</span>
    </div>
    
    <div class="info-item">
      <span class="icon">👥</span>
      <span class="label">Servings</span>
      <span class="value">{recipe.servings}</span>
    </div>
  </div>
  
  <div class="recipe-description">
    <p>{recipe.description}</p>
  </div>
  
  <div class="recipe-ingredients">
    <h2>Ingredients</h2>
    <ul>
      {#each recipe.ingredients as ingredient}
        <li>
          <span class="ingredient-amount">{ingredient.amount}</span>
          <span class="ingredient-name">{ingredient.name}</span>
        </li>
      {/each}
    </ul>
  </div>
  
  <div class="recipe-steps">
    <h2>Instructions</h2>
    <ol>
      {#each recipe.steps as step}
        <li>{step}</li>
      {/each}
    </ol>
  </div>
  
  {#if recipe.tags && recipe.tags.length > 0}
    <div class="recipe-tags">
      <h3>Tags</h3>
      <div class="tags-list">
        {#each recipe.tags as tag}
          <span class="tag">{tag}</span>
        {/each}
      </div>
    </div>
  {/if}
</div>

<style>
  .recipe-detail {
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .recipe-header {
    margin-bottom: 1.5rem;
  }
  
  .recipe-header h1 {
    font-size: 2.5rem;
    color: var(--text);
    margin-bottom: 0.5rem;
  }
  
  .recipe-meta {
    display: flex;
    gap: 1rem;
  }
  
  .cuisine, .category {
    display: inline-block;
    padding: 0.3rem 0.8rem;
    border-radius: 20px;
    font-size: 0.9rem;
  }
  
  .cuisine {
    background-color: var(--primary);
    color: white;
  }
  
  .category {
    background-color: var(--secondary);
    color: var(--text);
  }
  
  .recipe-image {
    position: relative;
    margin-bottom: 1.5rem;
    border-radius: 8px;
    overflow: hidden;
  }
  
  .recipe-image img {
    width: 100%;
    height: auto;
    display: block;
  }
  
  .video-link {
    position: absolute;
    bottom: 1rem;
    right: 1rem;
    background-color: rgba(0, 0, 0, 0.7);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    text-decoration: none;
  }
  
  .recipe-actions {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .btn-share, .btn-print {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
    transition: background-color 0.3s ease;
  }
  
  .btn-share {
    background-color: var(--primary);
    color: white;
  }
  
  .btn-print {
    background-color: #f5f5f5;
    color: var(--text);
  }
  
  .recipe-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1rem;
    margin-bottom: 1.5rem;
    background-color: var(--neutral);
    padding: 1.5rem;
    border-radius: 8px;
  }
  
  .info-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
  
  .info-item .icon {
    font-size: 2rem;
    margin-bottom: 0.5rem;
  }
  
  .info-item .label {
    font-size: 0.9rem;
    color: #666;
    margin-bottom: 0.25rem;
  }
  
  .info-item .value {
    font-size: 1.1rem;
    font-weight: 600;
  }
  
  .recipe-description {
    margin-bottom: 2rem;
    font-size: 1.1rem;
    line-height: 1.6;
  }
  
  .recipe-ingredients, .recipe-steps {
    margin-bottom: 2rem;
  }
  
  .recipe-ingredients h2, .recipe-steps h2 {
    font-size: 1.8rem;
    margin-bottom: 1rem;
    color: var(--text);
    border-bottom: 2px solid var(--primary);
    padding-bottom: 0.5rem;
  }
  
  .recipe-ingredients ul {
    list-style-type: none;
    padding: 0;
  }
  
  .recipe-ingredients li {
    padding: 0.75rem 0;
    border-bottom: 1px solid #eee;
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 0.5rem;
  }
  
  .ingredient-amount {
    font-weight: 600;
    color: var(--primary);
  }
  
  .recipe-steps ol {
    padding-left: 1.5rem;
  }
  
  .recipe-steps li {
    margin-bottom: 1rem;
    line-height: 1.6;
    padding-left: 0.5rem;
  }
  
  .recipe-tags {
    margin-top: 2rem;
  }
  
  .recipe-tags h3 {
    margin-bottom: 0.75rem;
  }
  
  .tags-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .tag {
    background-color: var(--neutral);
    padding: 0.4rem 0.8rem;
    border-radius: 20px;
    font-size: 0.9rem;
  }
  
  @media (max-width: 768px) {
    .recipe-header h1 {
      font-size: 2rem;
    }
    
    .recipe-info {
      grid-template-columns: 1fr 1fr;
    }
    
    .recipe-ingredients li {
      grid-template-columns: 1fr;
    }
  }
  
  @media print {
    .recipe-actions, .video-link {
      display: none;
    }
  }
</style>