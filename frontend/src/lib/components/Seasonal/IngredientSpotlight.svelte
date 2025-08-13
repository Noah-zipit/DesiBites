<script>
  export let ingredient;
</script>

<div class="ingredient-spotlight">
  <div class="ingredient-image">
    <img src={ingredient.imageUrl || '/images/default-ingredient.jpg'} alt={ingredient.name} />
  </div>
  
  <div class="ingredient-content">
    <h3>{ingredient.name}</h3>
    <div class="season-info">
      <span class="season-badge">{ingredient.season}</span>
      <span class="peak-indicator">Peak Season: {ingredient.peakMonth || 'Current'}</span>
    </div>
    <p class="ingredient-description">{ingredient.description}</p>
    
    <div class="ingredient-actions">
      <a href={`/recipes?ingredient=${ingredient.id}`} class="btn-recipes">
        Find Recipes
      </a>
    </div>
  </div>
</div>

<style>
  .ingredient-spotlight {
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s ease;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  
  .ingredient-spotlight:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  }
  
  .ingredient-image {
    height: 160px;
    overflow: hidden;
  }
  
  .ingredient-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }
  
  .ingredient-spotlight:hover .ingredient-image img {
    transform: scale(1.05);
  }
  
  .ingredient-content {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  
  .ingredient-content h3 {
    margin-bottom: 0.5rem;
    color: var(--text);
  }
  
  .season-info {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    flex-wrap: wrap;
  }
  
  .season-badge {
    background-color: var(--accent);
    color: white;
    padding: 3px 8px;
    border-radius: 4px;
    font-size: 0.8rem;
    font-weight: 500;
  }
  
  .peak-indicator {
    font-size: 0.85rem;
    color: #666;
  }
  
  .ingredient-description {
    margin-bottom: 1rem;
    font-size: 0.95rem;
    flex: 1;
  }
  
  .ingredient-actions {
    margin-top: auto;
  }
  
  .btn-recipes {
    display: inline-block;
    background-color: var(--primary);
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    text-decoration: none;
    font-size: 0.9rem;
    transition: background-color 0.3s ease;
  }
  
  .btn-recipes:hover {
    background-color: #e08829;
  }
</style>