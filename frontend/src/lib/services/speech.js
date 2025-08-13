// Check if browser supports speech recognition
export function isSpeechRecognitionSupported() {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}

// Check if browser supports speech synthesis
export function isSpeechSynthesisSupported() {
  return 'speechSynthesis' in window;
}

// Initialize speech recognition
export function initSpeechRecognition(options = {}) {
  if (!isSpeechRecognitionSupported()) {
    return null;
  }
  
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  
  // Configure recognition
  recognition.continuous = options.continuous !== undefined ? options.continuous : true;
  recognition.interimResults = options.interimResults !== undefined ? options.interimResults : false;
  recognition.lang = options.lang || 'en-US';
  
  return recognition;
}

// Speech synthesis functions
export function speak(text, options = {}) {
  if (!isSpeechSynthesisSupported()) {
    console.error('Speech synthesis not supported in this browser');
    return null;
  }
  
  // Cancel any ongoing speech
  window.speechSynthesis.cancel();
  
  // Create utterance
  const utterance = new SpeechSynthesisUtterance(text);
  
  // Configure options
  utterance.rate = options.rate || 1;
  utterance.pitch = options.pitch || 1;
  utterance.volume = options.volume || 1;
  utterance.lang = options.lang || 'en-US';
  
  // Set voice if specified
  if (options.voice) {
    const voices = window.speechSynthesis.getVoices();
    const selectedVoice = voices.find(voice => voice.name === options.voice);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }
  }
  
  // Add event handlers
  if (options.onstart) utterance.onstart = options.onstart;
  if (options.onend) utterance.onend = options.onend;
  if (options.onerror) utterance.onerror = options.onerror;
  if (options.onpause) utterance.onpause = options.onpause;
  if (options.onresume) utterance.onresume = options.onresume;
  
  // Speak
  window.speechSynthesis.speak(utterance);
  
  return utterance;
}

// Get available voices
export function getVoices() {
  if (!isSpeechSynthesisSupported()) {
    return [];
  }
  
  return window.speechSynthesis.getVoices();
}

// Pause speaking
export function pauseSpeech() {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.pause();
  }
}

// Resume speaking
export function resumeSpeech() {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.resume();
  }
}

// Cancel speaking
export function cancelSpeech() {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}