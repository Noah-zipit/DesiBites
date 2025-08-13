<script>
  import { createEventDispatcher } from 'svelte';
  
  export let recipe = {
    name: '',
    description: '',
    ingredients: [{ name: '', amount: '' }],
    steps: [''],
    cookingTime: 30,
    difficulty: 'Medium',
    servings: 4,
    tags: [],
    cuisine: '',
    category: ''
  };
  
  const dispatch = createEventDispatcher();
  
  let newTag = '';
  
  function addIngredient() {
    recipe.ingredients = [...recipe.ingredients, { name: '', amount: '' }];
  }
  
  function removeIngredient(index) {
    recipe.ingredients = recipe.ingredients.filter((_, i) => i !== index);
  }
  
  function addStep() {
    recipe.steps = [...recipe.steps, ''];
  }
  
  function removeStep(index) {
    recipe.steps = recipe.steps.filter((_, i) => i !== index);
  }
  
  function addTag() {
    if (newTag.trim() && !recipe.tags.includes(newTag.trim())) {
      recipe.tags = [...recipe.tags, newTag.trim()];
      newTag = '';
    }
  }
  
  function removeTag(tag) {
    recipe.tags = recipe.tags.filter(t => t !== tag);
  }
  
  function handleSubmit() {
    dispatch('save', recipe);
  }
  
  function handleCancel() {
    dispatch('cancel');
  }
</script>

<form class="recipe-editor" on:submit|preventDefault={handleSubmit}>
  <div class="form-group">
    <label for="name">Recipe Name</label>
    <input
      type="text"
      id="name"
      class="form-control"
      bind:value={recipe.name}
      required
    />
  </div>
  
  <div class="form-group">
    <label for="description">Description</label>
    <textarea
      id="description"
      class="form-control"
      bind:value={recipe.description}
      rows="3"
      required
    ></textarea>
  </div>
  
  <div class="form-row">
    <div class="form-group">
      <label for="cuisine">Cuisine</label>
      <input
        type="text"
        id="cuisine"
        class="form-control"
        bind:value={recipe.cuisine}
      />
    </div>
    
    <div class="form-group">
      <label for="category">Category</label>
      <input
        type="text"
        id="category"
        class="form-control"
        bind:value={recipe.category}
      />
    </div>
  </div>
  
  <div class="form-row">
    <div class="form-group">
      <label for="cookingTime">Cooking Time (minutes)</label>
      <input
        type="number"
        id="cookingTime"
        class="form-control"
        bind:value={recipe.cookingTime}
        min="1"
        required
      />
    </div>
    
    <div class="form-group">
      <label for="difficulty">Difficulty</label>
      <select id="difficulty" class="form-control" bind:value={recipe.difficulty}>
        <option value="Easy">Easy</option>
        <option value="Medium">Medium</option>
        <option value="Hard">Hard</option>
      </select>
    </div>
    
    <div class="form-group">
      <label for="servings">Servings</label>
      <input
        type="number"
        id="servings"
        class="form-control"
        bind:value={recipe.servings}
        min="1"
        required
      />
    </div>
  </div>
  
  <div class="form-section">
    <h3>Ingredients</h3>
    
    {#each recipe.ingredients as ingredient, index}
      <div class="ingredient-row">
        <div class="form-group">
          <label for={`ingredient-amount-${index}`}>Amount</label>
          <input
            type="text"
            id={`ingredient-amount-${index}`}
            class="form-control"
            bind:value={ingredient.amount}
            required
          />
        </div>
        
        <div class="form-group">
          <label for={`ingredient-name-${index}`}>Ingredient</label>
          <input
            type="text"
            id={`ingredient-name-${index}`}
            class="form-control"
            bind:value={ingredient.name}
            required
          />
        </div>
        
        <button 
          type="button" 
          class="btn-remove" 
          on:click={() => removeIngredient(index)}
          disabled={recipe.ingredients.length === 1}
        >
          ✕
        </button>
      </div>
    {/each}
    
    <button type="button" class="btn-add" on:click={addIngredient}>
      + Add Ingredient
    </button>
  </div>
  
  <div class="form-section">
    <h3>Instructions</h3>
    
    {#each recipe.steps as step, index}
      <div class="step-row">
        <div class="step-number">{index + 1}</div>
        
        <div class="form-group">
          <textarea
            id={`step-${index}`}
            class="form-control"
            bind:value={recipe.steps[index]}
            rows="2"
            required
          ></textarea>
        </div>
        
        <button 
          type="button" 
          class="btn-remove" 
          on:click={() => removeStep(index)}
          disabled={recipe.steps.length === 1}
        >
          ✕
        </button>
      </div>
    {/each}
    
    <button type="button" class="btn-add" on:click={addStep}>
      + Add Step
    </button>
  </div>
  
  <div class="form-section">
    <h3>Tags</h3>
    
    <div class="tags-container">
      {#each recipe.tags as tag}
        <div class="tag">
          <span>{tag}</span>
          <button type="button" class="tag-remove" on:click={() => removeTag(tag)}>
            ✕
          </button>
        </div>
      {/each}
    </div>
    
    <div class="tag-input">
      <input
        type="text"
        placeholder="Add a tag"
        bind:value={newTag}
        on:keypress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
      />
      <button type="button" on:click={addTag}>Add</button>
    </div>
  </div>
  
  <div class="form-actions">
    <button type="button" class="btn-cancel" on:click={handleCancel}>
      Cancel
    </button>
    <button type="submit" class="btn-save">
      Save Recipe
    </button>
  </div>
</form>

<style>
  .recipe-editor {
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .form-group {
    margin-bottom: 1.5rem;
    width: 100%;
  }
  
  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
  }
  
  .form-control {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-family: inherit;
  }
  
  textarea.form-control {
    resize: vertical;
  }
  
  .form-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 1.5rem;
  }
  
  .form-section {
    margin-bottom: 2rem;
  }
  
  .form-section h3 {
    margin-bottom: 1rem;
    font-size: 1.3rem;
    color: var(--text);
    border-bottom: 1px solid #eee;
    padding-bottom: 0.5rem;
  }
  
  .ingredient-row, .step-row {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
    align-items: flex-end;
  }
  
  .step-number {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    background-color: var(--primary);
    color: white;
    border-radius: 50%;
    font-weight: 600;
    margin-top: 1.5rem;
  }
  
  .btn-remove {
    background-color: #f5f5f5;
    border: none;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    color: #666;
    margin-bottom: 1.5rem;
  }
  
  .btn-remove:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .btn-add {
    background-color: #f5f5f5;
    border: none;
    border-radius: 4px;
    padding: 0.5rem 1rem;
    cursor: pointer;
    color: var(--text);
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-top: 0.5rem;
  }
  
  .tags-container {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }
  
  .tag {
    background-color: var(--neutral);
    padding: 0.4rem 0.8rem;
    border-radius: 20px;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .tag-remove {
    background: none;
    border: none;
    cursor: pointer;
    color: #666;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .tag-input {
    display: flex;
    gap: 0.5rem;
  }
  
  .tag-input input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
  
  .tag-input button {
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0.5rem 1rem;
    cursor: pointer;
  }
  
  .form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
  }
  
  .btn-cancel {
    background-color: #f5f5f5;
    color: var(--text);
    border: none;
    border-radius: 4px;
    padding: 0.75rem 1.5rem;
    cursor: pointer;
  }
  
  .btn-save {
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    padding: 0.75rem 1.5rem;
    cursor: pointer;
  }
  
  @media (max-width: 768px) {
    .form-row {
      flex-direction: column;
      gap: 0;
    }
    
    .ingredient-row {
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .btn-remove {
      align-self: flex-end;
    }
  }
</style>