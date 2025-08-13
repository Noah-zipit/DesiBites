import { writable } from 'svelte/store';

// User store
export const user = writable(null);

// Functions to manage user auth state
export function login(userData, token) {
  // Store user data in store
  user.set(userData);
  
  // Save auth token to localStorage
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userData', JSON.stringify(userData));
  }
}

export function logout() {
  // Clear user data from store
  user.set(null);
  
  // Remove auth data from localStorage
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
  }
}

// Initialize user data from localStorage if available
export function initializeUser() {
  if (typeof localStorage !== 'undefined') {
    const savedUser = localStorage.getItem('userData');
    
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        user.set(userData);
      } catch (e) {
        console.error('Failed to parse user data:', e);
        logout();
      }
    }
  }
}