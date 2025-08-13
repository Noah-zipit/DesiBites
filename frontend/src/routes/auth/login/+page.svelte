<script>
  import { goto } from '$app/navigation';
  import { loginUser } from '$lib/services/auth';
  
  let email = '';
  let password = '';
  let isLoading = false;
  let error = null;
  
  async function handleLogin() {
    if (!email || !password) {
      error = 'Please enter both email and password';
      return;
    }
    
    isLoading = true;
    error = null;
    
    try {
      await loginUser(email, password);
      goto('/'); // Redirect to homepage after successful login
    } catch (err) {
      console.error('Login error:', err);
      error = err.message || 'Login failed. Please check your credentials and try again.';
    } finally {
      isLoading = false;
    }
  }
</script>

<svelte:head>
  <title>Login - DesiBites</title>
  <meta name="description" content="Log in to your DesiBites account to save recipes, create meal plans, and more.">
</svelte:head>

<section class="auth-page">
  <div class="container">
    <div class="auth-container">
      <div class="auth-header">
        <h1>Welcome Back</h1>
        <p>Log in to your DesiBites account</p>
      </div>
      
      <form class="auth-form" on:submit|preventDefault={handleLogin}>
        {#if error}
          <div class="error-message">
            {error}
          </div>
        {/if}
        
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
            autocomplete="current-password"
          />
        </div>
        
        <div class="form-options">
          <div class="remember-me">
            <input type="checkbox" id="remember" />
            <label for="remember">Remember me</label>
          </div>
          
          <a href="/auth/forgot-password" class="forgot-password">Forgot password?</a>
        </div>
        
        <button type="submit" class="btn-login" disabled={isLoading}>
          {#if isLoading}
            <span class="loading-spinner"></span>
          {:else}
            Log In
          {/if}
        </button>
      </form>
      
      <div class="auth-footer">
        <p>Don't have an account? <a href="/auth/register">Sign up</a></p>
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
  
  .form-options {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .remember-me {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .forgot-password {
    color: var(--primary);
    text-decoration: none;
    font-size: 0.9rem;
  }
  
  .btn-login {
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
  
  .btn-login:disabled {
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