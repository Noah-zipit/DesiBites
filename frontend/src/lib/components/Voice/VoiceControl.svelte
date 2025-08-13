<script>
  import { onMount, onDestroy } from 'svelte';
  import { speak, pauseSpeech, resumeSpeech, cancelSpeech } from '$lib/services/speech';
  
  export let recipeSteps = [];
  export let recipeIngredients = [];
  
  let currentStep = 0;
  let isListening = false;
  let isSpeaking = false;
  let recognition;
  
  const commands = {
    'next': () => nextStep(),
    'next step': () => nextStep(),
    'previous': () => previousStep(),
    'previous step': () => previousStep(),
    'back': () => previousStep(),
    'repeat': () => readCurrentStep(),
    'read again': () => readCurrentStep(),
    'ingredients': () => readIngredients(),
    'list ingredients': () => readIngredients(),
    'pause': () => pauseSpeech(),
    'resume': () => resumeSpeech(),
    'stop': () => cancelSpeech(),
  };
  
  onMount(() => {
    setupSpeechRecognition();
  });
  
  onDestroy(() => {
    stopSpeechRecognition();
    cancelSpeech();
  });
  
  function setupSpeechRecognition() {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert("Sorry, your browser doesn't support speech recognition. Try Chrome or Edge.");
      return;
    }
    
    // Initialize speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    
    recognition.onresult = (event) => {
      const last = event.results.length - 1;
      const command = event.results[last][0].transcript.trim().toLowerCase();
      
      console.log('Voice command:', command);
      
      // Check for matching commands
      for (const [phrase, action] of Object.entries(commands)) {
        if (command.includes(phrase)) {
          action();
          break;
        }
      }
      
      // Check for specific ingredient questions
      if (command.includes('how much') || command.includes('how many')) {
        const ingredientQuery = command.replace(/how much|how many/gi, '').trim();
        findIngredient(ingredientQuery);
      }
    };
    
    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      isListening = false;
    };
  }
  
  function toggleListening() {
    if (isListening) {
      stopSpeechRecognition();
    } else {
      startSpeechRecognition();
    }
  }
  
  function startSpeechRecognition() {
    if (recognition) {
      try {
        recognition.start();
        isListening = true;
      } catch (e) {
        console.error('Speech recognition error:', e);
      }
    }
  }
  
  function stopSpeechRecognition() {
    if (recognition) {
      try {
        recognition.stop();
        isListening = false;
      } catch (e) {
        console.error('Speech recognition error:', e);
      }
    }
  }
  
  function nextStep() {
    if (currentStep < recipeSteps.length - 1) {
      currentStep++;
      readCurrentStep();
    } else {
      speak("You've reached the last step of the recipe.", {
        onstart: () => { isSpeaking = true; },
        onend: () => { isSpeaking = false; }
      });
    }
  }
  
  function previousStep() {
    if (currentStep > 0) {
      currentStep--;
      readCurrentStep();
    } else {
      speak("You're already at the first step.", {
        onstart: () => { isSpeaking = true; },
        onend: () => { isSpeaking = false; }
      });
    }
  }
  
  function readCurrentStep() {
    if (recipeSteps.length > 0) {
      speak(`Step ${currentStep + 1}: ${recipeSteps[currentStep]}`, {
        onstart: () => { isSpeaking = true; },
        onend: () => { isSpeaking = false; }
      });
    }
  }
  
  function readIngredients() {
    if (recipeIngredients.length > 0) {
      const ingredientText = "You'll need: " + recipeIngredients.map(i => `${i.amount} ${i.name}`).join(', ');
      speak(ingredientText, {
        onstart: () => { isSpeaking = true; },
        onend: () => { isSpeaking = false; }
      });
    }
  }
  
  function findIngredient(query) {
    const matchedIngredient = recipeIngredients.find(ing => 
      ing.name.toLowerCase().includes(query.toLowerCase())
    );
    
    if (matchedIngredient) {
      speak(`You need ${matchedIngredient.amount} of ${matchedIngredient.name}.`, {
        onstart: () => { isSpeaking = true; },
        onend: () => { isSpeaking = false; }
      });
    } else {
      speak(`I couldn't find information about ${query} in this recipe.`, {
        onstart: () => { isSpeaking = true; },
        onend: () => { isSpeaking = false; }
      });
    }
  }
</script>

<div class="voice-control">
  <div class="voice-status">
    <button class="mic-button" class:active={isListening} on:click={toggleListening}>
      <span class="mic-icon">{isListening ? '🎙️' : '🎤'}</span>
      <span>{isListening ? 'Listening...' : 'Start Voice Control'}</span>
    </button>
    
    {#if isSpeaking}
      <div class="speaking-indicator">
        <span class="speaking-icon">🔊</span>
        <span>Speaking...</span>
      </div>
    {/if}
  </div>
  
  <div class="voice-commands">
    <h3>Voice Commands</h3>
    <ul>
      <li><strong>Next step</strong> - Move to next instruction</li>
      <li><strong>Previous step</strong> - Go back to previous instruction</li>
      <li><strong>Repeat</strong> - Repeat current step</li>
      <li><strong>Ingredients</strong> - List all ingredients</li>
      <li><strong>How much [ingredient]</strong> - Ask about specific ingredient</li>
      <li><strong>Stop</strong> - Stop speaking</li>
    </ul>
  </div>
  
  <div class="current-step">
    <div class="step-navigation">
      <button disabled={currentStep === 0} on:click={previousStep}>Previous</button>
      <span>Step {currentStep + 1} of {recipeSteps.length}</span>
      <button disabled={currentStep === recipeSteps.length - 1} on:click={nextStep}>Next</button>
    </div>
    
    <div class="step-content">
      {#if recipeSteps.length > 0}
        <p>{recipeSteps[currentStep]}</p>
      {:else}
        <p>No steps available</p>
      {/if}
    </div>
  </div>
</div>

<style>
  .voice-control {
    background-color: var(--card-bg);
    border-radius: 8px;
    padding: 1.5rem;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
  
  .voice-status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
  }
  
  .mic-button {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: var(--neutral);
    border: none;
    padding: 0.75rem 1rem;
    border-radius: 30px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .mic-button.active {
    background-color: var(--primary);
    color: white;
    animation: pulse 1.5s infinite;
  }
  
  .mic-icon {
    font-size: 1.2rem;
  }
  
  .speaking-indicator {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--accent);
  }
  
  .voice-commands {
    background-color: var(--neutral);
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
  }
  
  .voice-commands h3 {
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }
  
  .voice-commands ul {
    list-style-type: none;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 0.5rem;
  }
  
  .current-step {
    background-color: white;
    padding: 1rem;
    border-radius: 8px;
    border-left: 4px solid var(--primary);
  }
  
  .step-navigation {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    font-weight: 500;
  }
  
  .step-navigation button {
    background-color: var(--neutral);
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
  }
  
  .step-navigation button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  .step-content {
    font-size: 1.1rem;
    line-height: 1.6;
  }
  
  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(255, 153, 51, 0.4);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(255, 153, 51, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(255, 153, 51, 0);
    }
  }
  
  @media (max-width: 768px) {
    .voice-commands ul {
      grid-template-columns: 1fr;
    }
  }
</style>