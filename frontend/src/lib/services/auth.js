import { user, login, logout } from '../stores/user';

const API_BASE_URL = '/api';

// Function to register a new user
export async function register(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Registration failed');
    }
    
    const data = await response.json();
    
    // Store user data and token
    login(data.user, data.token);
    
    return data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
}

// Function to log in a user
export async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Login failed');
    }
    
    const data = await response.json();
    
    // Store user data and token
    login(data.user, data.token);
    
    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

// Function to log out a user
export function logoutUser() {
  logout();
}

// Function to check if user is authenticated
export function isAuthenticated() {
  let authenticated = false;
  
  user.subscribe(value => {
    authenticated = !!value;
  })();
  
  return authenticated;
}

// Function to get current user
export function getCurrentUser() {
  let currentUser = null;
  
  user.subscribe(value => {
    currentUser = value;
  })();
  
  return currentUser;
}

// Function to update user profile
export async function updateProfile(userData) {
  try {
    const response = await fetch(`${API_BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}`
      },
      body: JSON.stringify(userData)
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Profile update failed');
    }
    
    const data = await response.json();
    
    // Update user in store
    user.update(current => ({ ...current, ...data.user }));
    
    // Update localStorage
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('userData', JSON.stringify(data.user));
    }
    
    return data;
  } catch (error) {
    console.error('Profile update error:', error);
    throw error;
  }
}