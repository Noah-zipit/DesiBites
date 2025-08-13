<script>
  let name = '';
  let email = '';
  let subject = '';
  let message = '';
  let isSubmitting = false;
  let isSubmitted = false;
  let error = null;
  
  async function handleSubmit() {
    if (!name || !email || !message) {
      error = 'Please fill out all required fields';
      return;
    }
    
    isSubmitting = true;
    error = null;
    
    try {
      // In a real app, you would send this to your backend
      // For now, we'll just simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      isSubmitted = true;
      name = '';
      email = '';
      subject = '';
      message = '';
    } catch (err) {
      console.error('Error submitting contact form:', err);
      error = 'Failed to send message. Please try again later.';
    } finally {
      isSubmitting = false;
    }
  }
</script>

<svelte:head>
  <title>Contact Us - DesiBites</title>
  <meta name="description" content="Get in touch with the DesiBites team. We'd love to hear from you!">
</svelte:head>

<section class="contact-page">
  <div class="container">
    <div class="section-title">
      <h1>Contact <span>Us</span></h1>
      <p>We'd love to hear from you!</p>
    </div>
    
    <div class="contact-content">
      <div class="contact-info">
        <div class="info-item">
          <div class="info-icon">📧</div>
          <h3>Email</h3>
          <p>hello@desibites.com</p>
        </div>
        
        <div class="info-item">
          <div class="info-icon">📱</div>
          <h3>Phone</h3>
          <p>+1 (555) 123-4567</p>
        </div>
        
        <div class="info-item">
          <div class="info-icon">📍</div>
          <h3>Address</h3>
          <p>123 Spice Lane<br>Flavortown, CA 90210</p>
        </div>
        
        <div class="info-item">
          <div class="info-icon">🕒</div>
          <h3>Hours</h3>
          <p>Monday - Friday<br>9:00 AM - 5:00 PM</p>
        </div>
      </div>
      
      <div class="contact-form-container">
        {#if isSubmitted}
          <div class="success-message">
            <div class="success-icon">✓</div>
            <h3>Message Sent!</h3>
            <p>Thank you for contacting us. We'll get back to you as soon as possible.</p>
            <button class="btn" on:click={() => isSubmitted = false}>Send Another Message</button>
          </div>
        {:else}
          <form class="contact-form" on:submit|preventDefault={handleSubmit}>
            <h2>Send us a message</h2>
            
            {#if error}
              <div class="error-message">
                {error}
              </div>
            {/if}
            
            <div class="form-group">
              <label for="name">Name <span class="required">*</span></label>
              <input 
                type="text" 
                id="name" 
                class="form-control" 
                bind:value={name} 
                required 
              />
            </div>
            
            <div class="form-group">
              <label for="email">Email <span class="required">*</span></label>
              <input 
                type="email" 
                id="email" 
                class="form-control" 
                bind:value={email} 
                required 
              />
            </div>
            
            <div class="form-group">
              <label for="subject">Subject</label>
              <input 
                type="text" 
                id="subject" 
                class="form-control" 
                bind:value={subject} 
              />
            </div>
            
            <div class="form-group">
              <label for="message">Message <span class="required">*</span></label>
              <textarea 
                id="message" 
                class="form-control" 
                bind:value={message} 
                rows="6" 
                required 
              ></textarea>
            </div>
            
            <button type="submit" class="btn-submit" disabled={isSubmitting}>
              {#if isSubmitting}
                <span class="loading-spinner"></span>
                Sending...
              {:else}
                Send Message
              {/if}
            </button>
          </form>
        {/if}
      </div>
    </div>
    
    <div class="faq-section">
      <h2>Frequently Asked Questions</h2>
      
      <div class="faq-grid">
        <div class="faq-item">
          <h3>How do I create an account?</h3>
          <p>
            Creating an account is easy! Click on the "Login" button in the navigation bar, 
            then select "Sign up" and follow the instructions to create your DesiBites account.
          </p>
        </div>
        
        <div class="faq-item">
          <h3>Can I share my own recipes?</h3>
          <p>
            Absolutely! Once you've created an account, you can share your recipes by clicking 
            on "My Profile" and then "Add New Recipe". Fill in the recipe details and submit.
          </p>
        </div>
        
        <div class="faq-item">
          <h3>How does the AI recipe suggestion work?</h3>
          <p>
            Our AI recipe feature analyzes the ingredients you have and suggests recipes you can make. 
            Just go to the AI Chef page, enter your ingredients, and get personalized recipe suggestions.
          </p>
        </div>
        
        <div class="faq-item">
          <h3>Is the voice control feature available on all devices?</h3>
          <p>
            Voice control works on most modern browsers like Chrome, Edge, and Safari. 
            It may not work on older browsers or some mobile devices due to browser limitations.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .contact-page {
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
  
  .contact-content {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 2rem;
    margin-bottom: 3rem;
  }
  
  .contact-info {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.5rem;
  }
  
  .info-item {
    background-color: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    text-align: center;
  }
  
  .info-icon {
    font-size: 2rem;
    margin-bottom: 1rem;
  }
  
  .info-item h3 {
    margin-bottom: 0.5rem;
    color: var(--text);
  }
  
  .contact-form-container {
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .contact-form h2 {
    margin-bottom: 1.5rem;
    color: var(--text);
    font-size: 1.5rem;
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
  
  .required {
    color: var(--highlight);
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
  
  .btn-submit {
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
    gap: 0.5rem;
  }
  
  .btn-submit:disabled {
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
  
  .success-message {
    text-align: center;
    padding: 2rem;
  }
  
  .success-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background-color: var(--success);
    color: white;
    font-size: 2rem;
    margin: 0 auto 1.5rem;
  }
  
  .success-message h3 {
    font-size: 1.5rem;
    color: var(--text);
    margin-bottom: 1rem;
  }
  
  .success-message p {
    margin-bottom: 1.5rem;
    color: #666;
  }
  
  .faq-section {
    margin-top: 3rem;
  }
  
  .faq-section h2 {
    text-align: center;
    margin-bottom: 2rem;
    color: var(--text);
    font-size: 1.8rem;
  }
  
  .faq-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 2rem;
  }
  
  .faq-item {
    background-color: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .faq-item h3 {
    margin-bottom: 1rem;
    color: var(--text);
    font-size: 1.2rem;
  }
  
  .faq-item p {
    color: #666;
    line-height: 1.6;
  }
  
  @media (max-width: 992px) {
    .contact-content {
      grid-template-columns: 1fr;
    }
    
    .contact-info {
      order: 2;
    }
    
    .contact-form-container {
      order: 1;
    }
  }
  
  @media (max-width: 768px) {
    .section-title h1 {
      font-size: 2rem;
    }
    
    .faq-grid {
      grid-template-columns: 1fr;
    }
  }
</style>