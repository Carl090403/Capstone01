// api.js - Service API pour connecter le frontend à Firestore
import { getBaseUrl } from '../utils/baseURL';

const API_BASE_URL = `${getBaseUrl()}/api`;

// Configuration par défaut pour les requêtes
const defaultOptions = {
  headers: {
    'Content-Type': 'application/json',
  },
};

// Fonction utilitaire pour gérer les réponses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// ============================================================================
// PRODUCTS API
// ============================================================================

export const productsApi = {
  // Récupérer tous les produits
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'GET',
        ...defaultOptions,
      });
      const data = await handleResponse(response);
      return data.data; // Retourne directement le tableau de produits
    } catch (error) {
      console.error('Error fetching all products:', error);
      throw error;
    }
  },

  // Récupérer un produit par ID
  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'GET',
        ...defaultOptions,
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // Récupérer les produits par catégorie
  getByCategory: async (category) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/category/${category}`, {
        method: 'GET',
        ...defaultOptions,
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error(`Error fetching products for category ${category}:`, error);
      throw error;
    }
  },

  // Rechercher des produits
  search: async (searchTerm) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/search/${encodeURIComponent(searchTerm)}`, {
        method: 'GET',
        ...defaultOptions,
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error(`Error searching products for "${searchTerm}":`, error);
      throw error;
    }
  },

  // Créer un nouveau produit (admin)
  create: async (productData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        ...defaultOptions,
        body: JSON.stringify(productData),
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  },

  // Mettre à jour un produit (admin)
  update: async (id, productData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        ...defaultOptions,
        body: JSON.stringify(productData),
      });
      const data = await handleResponse(response);
      return data.data;
    } catch (error) {
      console.error(`Error updating product ${id}:`, error);
      throw error;
    }
  },

  // Supprimer un produit (admin)
  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        ...defaultOptions,
      });
      const data = await handleResponse(response);
      return data;
    } catch (error) {
      console.error(`Error deleting product ${id}:`, error);
      throw error;
    }
  },
};

// ============================================================================
// API DE SANTÉ ET STATUS
// ============================================================================

export const healthApi = {
  // Vérifier l'état du serveur
  check: async () => {
    try {
      const response = await fetch(`${getBaseUrl()}/health`, {
        method: 'GET',
        ...defaultOptions,
      });
      return handleResponse(response);
    } catch (error) {
      console.error('Error checking server health:', error);
      throw error;
    }
  },

  // Obtenir le status détaillé
  getStatus: async () => {
    try {
      const response = await fetch(`${getBaseUrl()}/status`, {
        method: 'GET',
        ...defaultOptions,
      });
      return handleResponse(response);
    } catch (error) {
      console.error('Error getting server status:', error);
      throw error;
    }
  },
};

// ============================================================================
// FONCTIONS UTILITAIRES
// ============================================================================

// Fonction principale pour récupérer les produits
export const getProducts = async () => {
  return await productsApi.getAll();
};

// Export par défaut
export default {
  products: productsApi,
  health: healthApi,
  getProducts,
};

// ============================================================================
// CART → ROBOT API
// ============================================================================

export const cartApi = {
  // Send selected items to the robot Flask server
  sendToRobot: async (items) => {
    try {
      const response = await fetch("http://<PI_IP_ADDRESS>:5000/go-to-cart", { // Raspberry Pi and your laptop must be connected to the same Wi-Fi or LAN router
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });

      if (!response.ok) {
        const error = await response.json().catch(() => ({ message: "Network error" }));
        throw new Error(error.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Robot response:", data);
      return data;
    } catch (error) {
      console.error("Error sending cart to robot:", error);
      throw error;
    }
  },
};
