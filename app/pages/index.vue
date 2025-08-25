<template>
  <!-- <section class="hero">
    <div class="container">
      <img src="/assets/images/hero_d.png" alt="">
    </div>
  </section> -->

  <section id="section-products" class="pt-7 pb-12">
    <div class="container">
      <h2 class="heading mb-5">Products</h2>
      <LoadingSpinner v-if="products.loading" />
      <div class="products">
        <!-- <p v-if="products.loading">Loading products...</p> -->

        <RouterLink
          v-if="!products.loading"
          v-for="product in products.items"
          @click="setSelectedProduct(product.id)"
          @keydown.Enter="setSelectedProduct(product.id)"
          :key="product.id"
          :to="`/products/${product.slug}`"
          :id="`product-${product.id}`"
          class="product flex fdc"
        >
          <div class="img-wrap">
            <img :src="product.images[0].src" alt="">
          </div>
          <div class="copy-wrap">
            <h3 class="title mb-1" style="line-height: 1.2;">{{ product.name }}</h3>
            <p class="price">${{ product.price }}</p>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useProductsStore } from '@/stores/productsStore';
import LoadingSpinner from '~/components/LoadingSpinner.vue';

const products = useProductsStore();

function setSelectedProduct(id) {
  console.log(id);
  products.selectedProduct = products.items.filter(product => id === product.id);
}
</script>

<style lang="scss" scoped>
@use '/assets/styles/variables' as v;
@use '/assets/styles/mixins' as m;

#section-products {
  background-color: #fff;
  // border-top: 1px solid v.$color-1;
}

.products {
  @include m.flex-grid(4, 30px);
}
.product {
  border: 1px solid v.$color-1;
  border-radius: 8px;
  // background-color: #fff;
  background-color: v.$color-bg-lt;
  overflow: hidden;
  &:hover {
    img {
      transform: scale(1.05);
    }
  }
}
.img-wrap {
  overflow: hidden;
  img {
    @include m.transition;
  }
}
.copy-wrap {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  padding: 15px 20px 20px;
  border-top: 1px solid v.$color-1;
}
.price {
  margin-top: auto;
  font-weight: 650;
}
</style>
