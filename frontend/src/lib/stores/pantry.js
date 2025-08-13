import { writable } from 'svelte/store';

// Create a store for pantry items
export const pantryItems = writable([]);

// Function to add item to pantry
export function addToPantry(item) {
  pantryItems.update(items => {
    // Check if item already exists
    const existingIndex = items.findIndex(i => 
      i.name.toLowerCase() === item.name.toLowerCase()
    );
    
    if (existingIndex >= 0) {
      // Update existing item
      const updated = [...items];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + (item.quantity || 1),
        expiryDate: item.expiryDate || updated[existingIndex].expiryDate
      };
      return updated;
    } else {
      // Add new item
      return [...items, {
        id: Date.now().toString(),
        name: item.name,
        quantity: item.quantity || 1,
        unit: item.unit || '',
        category: item.category || 'Other',
        expiryDate: item.expiryDate || null,
        dateAdded: new Date().toISOString()
      }];
    }
  });
  
  savePantry();
}

// Function to remove item from pantry
export function removeFromPantry(itemId) {
  pantryItems.update(items => items.filter(item => item.id !== itemId));
  savePantry();
}

// Function to update item in pantry
export function updatePantryItem(itemId, updates) {
  pantryItems.update(items => {
    return items.map(item => {
      if (item.id === itemId) {
        return { ...item, ...updates };
      }
      return item;
    });
  });
  
  savePantry();
}

// Function to save pantry to localStorage
function savePantry() {
  if (typeof localStorage !== 'undefined') {
    try {
      pantryItems.subscribe(value => {
        localStorage.setItem('pantryItems', JSON.stringify(value));
      })();
    } catch (e) {
      console.error('Failed to save pantry items:', e);
    }
  }
}

// Function to load pantry from localStorage
export function loadPantry() {
  if (typeof localStorage !== 'undefined') {
    const savedItems = localStorage.getItem('pantryItems');
    
    if (savedItems) {
      try {
        const itemsData = JSON.parse(savedItems);
        pantryItems.set(itemsData);
      } catch (e) {
        console.error('Failed to parse pantry items:', e);
      }
    }
  }
}

// Function to clear pantry
export function clearPantry() {
  pantryItems.set([]);
  
  if (typeof localStorage !== 'undefined') {
    localStorage.removeItem('pantryItems');
  }
}