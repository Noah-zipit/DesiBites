<script>
  // No script needed for this page
</script>

<svelte:head>
  <title>About Us - DesiBites</title>
  <meta name="description" content="Learn about DesiBites, our mission, and the team behind our recipe platform.">
</svelte:head>

<section class="about-page">
  <div class="container">
    <div class="section-title">
      <h1>About <span>DesiBites</span></h1>
      <p>Discover our story and mission</p>
    </div>
    
    <div class="about-content">
      <div class="about-image">
        <img src="/images/about-banner.jpg" alt="DesiBites Team" />
      </div>
      
      <div class="mission-statement">
        <h2>Our Mission</h2>
        <p>
          At DesiBites, our mission is to celebrate the rich culinary heritage of Indian cuisine while embracing 
          global flavors and cooking techniques. We believe that food brings people together, transcends boundaries, 
          and creates memories that last a lifetime.
        </p>
        <p>
          We're committed to making cooking accessible, enjoyable, and sustainable for everyone. Whether you're 
          an experienced chef or a beginner in the kitchen, our platform provides the tools, resources, and 
          inspiration to create delicious meals with confidence.
        </p>
      </div>
      
      <div class="about-story">
        <h2>Our Story</h2>
        <p>
          DesiBites was born from a passion for authentic home cooking and a desire to preserve traditional recipes 
          while embracing innovation. Founded in 2023, our platform has grown from a small collection of family recipes 
          to a vibrant community of food enthusiasts sharing their culinary creations from around the world.
        </p>
        <p>
          What sets us apart is our commitment to seasonal cooking, use of technology to enhance the cooking experience, 
          and celebration of diverse food cultures. Our AI-powered recipe suggestions, voice-controlled cooking mode, and 
          emphasis on seasonal ingredients are all designed to make cooking more sustainable, accessible, and enjoyable.
        </p>
      </div>
      
      <div class="key-features">
        <h2>What Makes Us Special</h2>
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">🧠</div>
            <h3>AI-Powered Recipes</h3>
            <p>Our intelligent recipe engine suggests dishes based on ingredients you already have.</p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">🌱</div>
            <h3>Seasonal Cooking</h3>
            <p>We promote sustainable cooking with seasonal ingredients based on your location.</p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">🗣️</div>
            <h3>Voice Control</h3>
            <p>Hands-free cooking instructions keep your devices clean while you cook.</p>
          </div>
          
          <div class="feature-item">
            <div class="feature-icon">🌍</div>
            <h3>Global Flavors</h3>
            <p>We celebrate diverse cuisines with a special focus on authentic Indian recipes.</p>
          </div>
        </div>
      </div>
      
      <div class="team-section">
        <h2>Meet Our Team</h2>
        <p class="team-intro">
          DesiBites is made possible by a passionate team of food enthusiasts, technology experts, and creative minds 
          committed to making cooking more accessible and enjoyable for everyone.
        </p>
        <div class="team-grid">
          <div class="team-member">
            <div class="member-photo">
              <img src="/images/team/founder.jpg" alt="Founder" />
            </div>
            <h3>Priya Sharma</h3>
            <p class="member-title">Founder & Head Chef</p>
            <p class="member-bio">Culinary expert with a passion for bringing traditional recipes to modern kitchens.</p>
          </div>
          
          <div class="team-member">
            <div class="member-photo">
              <img src="/images/team/tech-lead.jpg" alt="Tech Lead" />
            </div>
            <h3>Raj Patel</h3>
            <p class="member-title">Tech Lead</p>
            <p class="member-bio">Software engineer specializing in AI and creating intuitive user experiences.</p>
          </div>
          
          <div class="team-member">
            <div class="member-photo">
              <img src="/images/team/content-manager.jpg" alt="Content Manager" />
            </div>
            <h3>Anjali Desai</h3>
            <p class="member-title">Content Manager</p>
            <p class="member-bio">Food writer and photographer with an eye for capturing the beauty of cuisine.</p>
          </div>
        </div>
      </div>
      
      <div class="join-us">
        <h2>Join Our Community</h2>
        <p>
          We invite you to be part of our growing community of food enthusiasts. Share your recipes, discover new 
          flavors, and connect with people who share your passion for cooking.
        </p>
        <div class="join-buttons">
          <a href="/auth/register" class="btn">Create Account</a>
          <a href="/contact" class="btn-secondary">Contact Us</a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .about-page {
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
  
  .about-content {
    background-color: white;
    border-radius: 8px;
    padding: 2rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  }
  
  .about-image {
    margin: -2rem -2rem 2rem -2rem;
    border-radius: 8px 8px 0 0;
    overflow: hidden;
    height: 300px;
  }
  
  .about-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .mission-statement, .about-story, .key-features, .team-section, .join-us {
    margin-bottom: 3rem;
  }
  
  .mission-statement h2, .about-story h2, .key-features h2, .team-section h2, .join-us h2 {
    color: var(--text);
    font-size: 1.8rem;
    margin-bottom: 1.5rem;
    position: relative;
    padding-bottom: 0.5rem;
  }
  
  .mission-statement h2::after, .about-story h2::after, .key-features h2::after, .team-section h2::after, .join-us h2::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 60px;
    height: 3px;
    background-color: var(--primary);
  }
  
  .mission-statement p, .about-story p, .join-us p {
    line-height: 1.7;
    margin-bottom: 1rem;
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-top: 2rem;
  }
  
  .feature-item {
    text-align: center;
    padding: 1.5rem;
    background-color: var(--neutral);
    border-radius: 8px;
  }
  
  .feature-icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }
  
  .feature-item h3 {
    margin-bottom: 0.5rem;
    color: var(--text);
  }
  
  .team-intro {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 2rem;
  }
  
  .team-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
  }
  
  .team-member {
    text-align: center;
  }
  
  .member-photo {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    overflow: hidden;
    margin: 0 auto 1rem;
    border: 3px solid var(--primary);
  }
  
  .member-photo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .team-member h3 {
    margin-bottom: 0.25rem;
    color: var(--text);
  }
  
  .member-title {
    color: var(--primary);
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .member-bio {
    font-size: 0.9rem;
  }
  
  .join-us {
    text-align: center;
    margin-top: 3rem;
    margin-bottom: 0;
    padding-top: 2rem;
    border-top: 1px solid #eee;
  }
  
  .join-us h2 {
    margin-left: auto;
    margin-right: auto;
  }
  
  .join-us h2::after {
    left: 50%;
    transform: translateX(-50%);
  }
  
  .join-buttons {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin-top: 1.5rem;
  }
  
  .btn-secondary {
    display: inline-block;
    background-color: #f5f5f5;
    color: var(--text);
    padding: 0.6rem 1.2rem;
    border-radius: 4px;
    text-decoration: none;
    font-weight: 500;
    transition: background-color 0.3s ease;
  }
  
  .btn-secondary:hover {
    background-color: #e5e5e5;
  }
  
  @media (max-width: 768px) {
    .section-title h1 {
      font-size: 2rem;
    }
    
    .about-image {
      height: 200px;
    }
    
    .join-buttons {
      flex-direction: column;
      align-items: center;
    }
  }
</style>