import { initialProducts } from '../data/products';

const STORAGE_KEY = 'kg_inventory_data';

// Get products from LocalStorage or initialize with dummy data
export const getProducts = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    return JSON.parse(data);
  }
  // Initialize if empty
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts));
  return initialProducts;
};

// Save products to LocalStorage
export const saveProducts = (products) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  // Dispatch a custom event so other components know data changed (optional but helpful)
  window.dispatchEvent(new Event('storage'));
};

// Clear all data
export const clearData = () => {
  localStorage.removeItem(STORAGE_KEY);
  window.location.reload();
};

// Import data
export const importData = (jsonData) => {
  try {
    const parsed = JSON.parse(jsonData);
    if (Array.isArray(parsed)) {
      saveProducts(parsed);
      return true;
    }
    return false;
  } catch (e) {
    return false;
  }
};

// Stock Status Helper Logic
// (Make sure this part is included at the bottom!)
export const getStockStatus = (quantity) => {
  const qty = parseInt(quantity, 10);
  if (qty === 0) return 'Out of Stock';
  if (qty < 5) return 'Low Stock';
  return 'In Stock';
};