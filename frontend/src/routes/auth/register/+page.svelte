<script>
  import { goto } from '$app/navigation';
  import { register } from '$lib/services/auth';
  
  let name = '';
  let email = '';
  let password = '';
  let confirmPassword = '';
  let isLoading = false;
  let error = null;
  
  async function handleRegister() {
    // Validate form
    if (!name || !email || !password || !confirmPassword) {
      error = 'Please fill in all fields';
      return;
    }
    
    if (password !== confirmPassword) {
      error = 'Passwords do not match';
      return;
    }
    
    if (password.length < 6) {
      error = 'Password must be at least 6 characters long';
      return;
    }
    
    isLoading = true;
    error = null;
    
    try {
      await register({ name, email, password });
      goto('/'); // Redirect to homepage after successful registration
    } catch (err) {
      console.error('Registration error:', err);
      error = err.message || 'Registration failed. Please try again.';
    } finally {
      isLoading = false;
    }
  }
</script>

<svelte:head>
  <title>Create Account - DesiBites</title>
  <meta name="description" content="Create a DesiBites account to save recipes, create meal plans, and more.">
</svelte:head>

<section class="auth-page">
  <div class="container">
    <div class="auth-container">
      <div class="auth-header">
        <h1>Create Account</h1>
        <p>Join DesiBites to discover and share amazing recipes</p>
      </div>
      
      <form class="auth-form" on:submit|preventDefault={handleRegister}>
        {#if error}
          <div class="error-message">
            {error}
          </div>
        {/if}
        
        <div class="form-group">
          <label for="name">Full Name</label>
          <input 
            type="text" 
            id="name" 
            class="form-control" 
            bind:value={name} 
            required 
            autocomplete="name"
          />
        </div>
        
        <div class="form-group">
          <label for="email">Email</label>
          <input 
            type="email" 
            id="email" 
            class="form-control" 
            bind:value={email} 
            required 
            autocomplete="email"
          />
        </div>
        
        <div class="form-group">
          <label for="password">Password</label>
          <input 
            type="password" 
            id="password" 
            class="form-control" 
            bind:value={password} 
            required 
            autocomplete="new-password"
          />
          <small>Must be at least 6 characters long</small>
        </div>
        
        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input 
            type="password" 
            id="confirmPassword" 
            class="form-control" 
            bind:value={confirmPassword} 
            required 
            autocomplete="new-password"
          />
        </div>
        
        <div class="form-terms">
          <input type="checkbox" id="terms" required />
          <label for="terms">I agree to the <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a></label>
        </div>
        
        <button type="submit" class="btn-register" disabled={isLoading}>
          {#if isLoading}
            <span class="loading-spinner"></span>
          {:else}
            Create Account
          {/if}
        </button>
      </form>
      
      <div class="auth-footer">
        <p>Already have an account? <a href="/auth/login">Log in</a></p>
      </div>
    </div>
  </div>
</section>

<style>
  .auth-page {
    padding: 3rem 0;
    display: flex;
    align-items: center;
    min-height: calc(100vh - 200px);
  }
  
  .auth-container {
    max-width: 450px;
    margin: 0 auto;
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }
  
  .auth-header {
    text-align: center;
    margin-bottom: 2rem;
  }
  
  .auth-header h1 {
    font-size: 2rem;
    color: var(--text);
    margin-bottom: 0.5rem;
  }
  
  .error-message {
    background-color: #ffebee;
    color: var(--highlight);
    padding: 0.75rem;
    border-radius: 4px;
    margin-bottom: 1.5rem;
  }
  
  .form-group {
    margin-bottom: 1.5rem;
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
  
  .form-group small {
    display: block;
    margin-top: 0.25rem;
    color: #666;
    font-size: 0.85rem;
  }
  
  .form-terms {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
  }
  
  .form-terms input {
    margin-top: 0.25rem;
  }
  
  .form-terms a {
    color: var(--primary);
    text-decoration: none;
  }
  
  .btn-register {
    width: 100%;
    padding: 0.75rem;
    background-color: var(--primary);
    color: white;
    border: none;
    border-radius: 4px;
    font-weight: 500;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .btn-register:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
  
  .loading-spinner {
    display: inline-block;
    width: 20px;
    height: 20px;
    border: 3px solid rgba(255,255,255,0.3);
    border-radius: 50%;
    border-top-color: white;
    animation: spin 1s ease-in-out infinite;
  }
  
  @keyframes spin {
    to { transform: rotate(360deg); }
  }
  
  .auth-footer {
    text-align: center;
    margin-top: 2rem;
    padding-top: 1.5rem;
    border-top: 1px solid #eee;
  }
  
  .auth-footer a {
    color: var(--primary);
    text-decoration: none;
    font-weight: 500;
  }
</style>