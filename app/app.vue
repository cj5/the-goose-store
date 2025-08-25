<template>
  <div id="app">
    <Header />
    <main>
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { NuxtPage } from '#components';
import { useProductsStore } from '@/stores/productsStore';
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import { q } from './utilities';

const products = useProductsStore();

onMounted(() => {
  products.fetchProducts();

  window.addEventListener('scroll', () => {
    if (scrollY > 100) {
      q('header').classList.add('short-header');
    } else {
      q('header').classList.remove('short-header');
    }
  });
});
</script>

<style lang="scss">
@use '~/assets/styles/app.scss';
</style>
