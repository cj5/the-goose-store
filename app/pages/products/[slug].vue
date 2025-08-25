<template>
  <div id="product-page" class="pt-3 pb-8">
    <div class="container">
      <button @click="router.back()" class="link">❮ Go back</button>
      <div class="product flex fdc pt-4">
        <img :src="products.selectedProduct[0].images[0].src" alt="">
        <h1 class="heading-2 mt-2 mb-1">{{ products.selectedProduct[0].name }}</h1>
        <p class="bold color-1-dk fz-22">${{ products.selectedProduct[0].price }}</p>
      </div>
    </div>
  </div>
</template>

<script async setup>
import { useProductsStore } from '@/stores/productsStore';
import { useRoute, useRouter } from 'vue-router';

const router = useRouter();
const products = useProductsStore();

const route = useRoute();
const productSlug = route.params.slug;
// Now you can use productSlug to fetch product data
console.log(productSlug);
</script>

<style lang="scss" scoped>
@use '/assets/styles/variables' as v;

.product {
  max-width: 500px;
  img {
    border: 1px solid v.$color-1;
    border-radius: 8px;
  }
}
</style>
