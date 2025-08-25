import { defineStore } from 'pinia';

const URL = import.meta.env.VITE_URL;
const WC_API_PATH = import.meta.env.VITE_WOOCOMMERCE_API_PATH;
const WC_KEY = import.meta.env.VITE_WOOCOMMERCE_KEY;
const WC_SECRET = import.meta.env.VITE_WOOCOMMERCE_SECRET;

export const useProductsStore = defineStore('products', {
  state: () => ({
    items: [],
    loading: true,
    error: null,
    selectedProduct: null,
  }),
  actions: {
    async fetchProducts() {
      this.loading = true;
      this.error = null;
      try {
        const response = await fetch(`${URL}${WC_API_PATH}products`, {
          headers: {
            'Authorization': 'Basic ' + btoa(`${WC_KEY}:${WC_SECRET}`)
          }
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        this.items = data; // Assign fetched data to state
      } catch (error) {
        this.error = error;
        console.error('Error fetching data:', error);
      } finally {
        this.loading = false;
      }
    },
  }
});
