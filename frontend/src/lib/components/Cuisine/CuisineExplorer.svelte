<script>
  import { onMount } from 'svelte';
  import { fly } from 'svelte/transition';
  
  export let showIndian = true; // Highlight Indian cuisine by default
  
  let cuisines = [];
  let selectedCuisine = null;
  let isLoading = true;
  
  onMount(async () => {
    try {
      const response = await fetch('/api/recipes/cuisines');
      if (response.ok) {
        const data = await response.json();
        
        // Add images and descriptions
        cuisines = data.map(cuisine => ({
          ...cuisine,
          strArea: cuisine.strArea,
          image: `/images/cuisines/${cuisine.strArea.toLowerCase()}.jpg`,
          description: getCuisineDescription(cuisine.strArea)
        }));
        
        // Set Indian cuisine as selected if showIndian is true
        if (showIndian) {
          selectedCuisine = cuisines.find(c => c.strArea === 'Indian') || null;
        }
      }
    } catch (error) {
      console.error('Error loading cuisines:', error);
    } finally {
      isLoading = false;
    }
  });
  
  function selectCuisine(cuisine) {
    selectedCuisine = cuisine;
  }
  
  function getCuisineDescription(cuisineName) {
    const descriptions = {
      'Pakistani': 'Rich and diverse, Pakistani cuisine offers a tapestry of flavors, from spicy biryani to fragrant qourma, with regional variations that showcase the country\'s culinary heritage.',
      'Chinese': 'Chinese cuisine features balanced flavors, varied cooking techniques, and regional styles from Sichuan spice to Cantonese subtlety.',
      'Italian': 'Italian cuisine celebrates simple, fresh ingredients with regional specialties from creamy risottos to perfect pasta dishes.',
      'Mexican': 'Bold and vibrant, Mexican cuisine combines indigenous ingredients with Spanish influences for dishes filled with complex flavors.',
      'Thai': 'Thai cuisine balances sweet, sour, salty, and spicy in harmonious dishes featuring fresh herbs and aromatic spices.',
      'Japanese': 'Japanese cuisine emphasizes seasonal ingredients, meticulous preparation, and beautiful presentation with umami-rich flavors.',
      'French': 'French cuisine is known for its refined techniques, rich sauces, and regional specialties that have influenced culinary traditions worldwide.',
      'Mediterranean': 'Mediterranean cuisine features olive oil, fresh vegetables, and herbs in healthy, flavorful dishes from countries bordering the Mediterranean Sea.',
      'Lebanese': 'Lebanese cuisine offers fresh mezze, aromatic grilled meats, and vibrant salads with a focus on herbs, olive oil, and lemon.',
      'Turkish': 'Turkish cuisine blends Middle Eastern, Central Asian, and Balkan influences in kebabs, mezze, and baklava with rich spices.',
      'Greek': 'Greek cuisine celebrates olive oil, fresh vegetables, and herbs in dishes like moussaka, souvlaki, and fresh Mediterranean salads.',
      'Spanish': 'Spanish cuisine ranges from paella to tapas, showcasing regional specialties with olive oil, seafood, and vibrant spices.',
      'Korean': 'Korean cuisine features fermented foods like kimchi, barbecued meats, and communal dining with bold, spicy flavors.',
      'Vietnamese': 'Vietnamese cuisine balances fresh herbs, subtle spices, and contrasting textures in dishes like pho and banh mi.',
      'American': 'American cuisine reflects the country\'s diverse heritage with regional specialties from BBQ to Cajun cooking and fusion innovations.',
      'British': 'British cuisine includes hearty classics like roasts and pies alongside international influences that reflect the UK\'s multicultural society.',
      'Moroccan': 'Moroccan cuisine combines sweet and savory with aromatic spices in tagines, couscous dishes, and pastries.',
      'Caribbean': 'Caribbean cuisine blends African, European, and indigenous influences in spicy, flavorful dishes with tropical fruits and seafood.'
    };
    
    return descriptions[cuisineName] || `Explore the delicious flavors and traditions of ${cuisineName} cuisine.`;
  }
</script>

<div class="cuisine-explorer">
  {#if isLoading}
    <div class="loading">Loading cuisines...</div>
  {:else}
    <div class="cuisine-grid">
      {#each cuisines as cuisine}
        <div 
          class="cuisine-card" 
          class:selected={selectedCuisine && selectedCuisine.strArea === cuisine.strArea}
          on:click={() => selectCuisine(cuisine)}
          on:keypress={(e) => e.key === 'Enter' && selectCuisine(cuisine)}
          tabindex="0"
        >
          <div class="cuisine-image" style="background-image: url({cuisine.image})">
            <div class="cuisine-overlay"></div>
            <h3>{cuisine.strArea}</h3>
          </div>
        </div>
      {/each}
    </div>
    
    {#if selectedCuisine}
      <div class="cuisine-detail" transition:fly={{ y: 50, duration: 300 }}>
        <div class="cuisine-header" style="background-image: url({selectedCuisine.image})">
          <div class="cuisine-overlay"></div>
          <h2>{selectedCuisine.strArea} Cuisine</h2>
        </div>
        
        <div class="cuisine-content">
          <p class="cuisine-description">{selectedCuisine.description}</p>
          
          <div class="cuisine-actions">
            <a href={`/recipes?cuisine=${selectedCuisine.strArea}`} class="btn">
              Explore {selectedCuisine.strArea} Recipes
            </a>
          </div>
        </div>
      </div>
    {/if}
  {/if}
</div>

<style>
  .cuisine-explorer {
    margin-bottom: 3rem;
  }
  
  .cuisine-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
  }
  
  .cuisine-card {
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    height: 120px;
  }
  
  .cuisine-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  }
  
  .cuisine-card.selected {
    box-shadow: 0 0 0 3px var(--primary), 0 8px 15px rgba(0, 0, 0, 0.1);
  }
  
  .cuisine-image {
    position: relative;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .cuisine-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6));
  }
  
  .cuisine-image h3 {
    color: white;
    position: relative;
    z-index: 1;
    text-align: center;
    font-size: 1.2rem;
    padding: 0 0.5rem;
    text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
  }
  
  .cuisine-detail {
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
  
  .cuisine-header {
    position: relative;
    height: 200px;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .cuisine-header h2 {
    color: white;
    position: relative;
    z-index: 1;
    font-size: 2rem;
    text-shadow: 1px 1px 3px rgba(0,0,0,0.5);
  }
  
  .cuisine-content {
    padding: 2rem;
  }
  
  .cuisine-description {
    margin-bottom: 1.5rem;
    font-size: 1.1rem;
    line-height: 1.6;
  }
  
  .cuisine-actions {
    display: flex;
    justify-content: center;
  }
  
  .cuisine-actions .btn {
    background-color: var(--primary);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;
    transition: background-color 0.3s ease;
  }
  
  .cuisine-actions .btn:hover {
    background-color: #e08829;
  }
  
  .loading {
    text-align: center;
    padding: 2rem;
    background-color: white;
    border-radius: 8px;
  }
  
  @media (max-width: 768px) {
    .cuisine-grid {
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    }
    
    .cuisine-header {
      height: 150px;
    }
    
    .cuisine-header h2 {
      font-size: 1.5rem;
    }
  }
</style>