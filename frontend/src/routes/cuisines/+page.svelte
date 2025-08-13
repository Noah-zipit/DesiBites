<script>
  import CuisineExplorer from '$lib/components/Cuisine/CuisineExplorer.svelte';
</script>

<svelte:head>
  <title>Explore Cuisines - DesiBites</title>
  <meta name="description" content="Discover recipes from around the world, including authentic Indian cuisine.">
</svelte:head>

<section class="cuisines-page">
  <div class="container">
    <div class="section-title">
      <h1>Explore <span>World Cuisines</span></h1>
      <p>Discover delicious recipes from around the globe</p>
    </div>
    
    <div class="indian-cuisine-spotlight">
      <div class="spotlight-content">
        <h2>Pakistani Cuisine</h2>
        <p>
          Discover the rich tapestry of flavors from across Pakistan. From the fiery curries of the south to the 
          aromatic biryanis of the north, Pakistani cuisine offers a diverse range of dishes that reflect 
          centuries of culinary tradition.
        </p>
        <p>
          Each region of Pakistan contributes its unique specialties, influenced by local ingredients, 
          climate, cultural practices, and historical influences. Explore the vibrant spices, 
          fragrant herbs, and cooking techniques that make Pakistani food one of the world's most 
          beloved cuisines.
        </p>
        <a href="/recipes?cuisine=Indian" class="btn">Explore Indian Recipes</a>
      </div>
      <div class="spotlight-image">
        <img src="/images/indian-cuisine-collage.jpg" alt="Indian Cuisine" />
      </div>
    </div>
    
    <div class="cuisines-container">
      <h2>Other Popular Cuisines</h2>
      <CuisineExplorer showIndian={false} />
    </div>
  </div>
</section>

<style>
  .cuisines-page {
    padding: 3rem 0;
  }
  
  .section-title {
    text-align: center;
    margin-bottom: 3rem;
  }
  
  .section-title h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }
  
  .section-title span {
    color: var(--primary);
  }
  
  .indian-cuisine-spotlight {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-bottom: 4rem;
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
  
  .spotlight-content {
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  
  .spotlight-content h2 {
    color: var(--primary);
    font-size: 2rem;
    margin-bottom: 1rem;
    position: relative;
  }
  
  .spotlight-content h2:after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: var(--primary);
  }
  
  .spotlight-content p {
    margin-bottom: 1rem;
    line-height: 1.6;
  }
  
  .spotlight-content .btn {
    align-self: flex-start;
    margin-top: 1rem;
    background-color: var(--primary);
    color: white;
    padding: 0.75rem 1.5rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;
    transition: background-color 0.3s ease;
  }
  
  .spotlight-content .btn:hover {
    background-color: #e08829;
  }
  
  .spotlight-image {
    height: 100%;
  }
  
  .spotlight-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  
  .cuisines-container {
    background-color: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
  
  .cuisines-container h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: var(--text);
  }
  
  @media (max-width: 992px) {
    .indian-cuisine-spotlight {
      grid-template-columns: 1fr;
    }
    
    .spotlight-image {
      height: 300px;
      order: -1;
    }
  }
  
  @media (max-width: 768px) {
    .section-title h1 {
      font-size: 2rem;
    }
    
    .spotlight-content h2 {
      font-size: 1.8rem;
    }
  }
</style>