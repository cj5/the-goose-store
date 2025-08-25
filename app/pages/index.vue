<template>
  <section class="hero header-offset">
    <img src="/assets/images/hero_d.jpg" alt="">
  </section>

  <section id="section-products" class="py-7">
    <div class="container">
      <h2 class="heading mb-5">Products</h2>
      <div class="products">
        <a v-for="(product, index) in products" :key="product.id" href="#" :id="`product-${product.id}`" class="product flex fdc">
          <div class="img-wrap">
            <img :src="product.images[0].src" alt="">
          </div>
          <div class="copy-wrap">
            <h3 class="title">{{ product.name }}</h3>
            <p class="price">${{ product.price }}</p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const URL = 'https://admin.thegoose.store';
const WC_KEY = import.meta.env.VITE_WOOCOMMERCE_KEY;
const WC_SECRET = import.meta.env.VITE_WOOCOMMERCE_SECRET;

const products = ref(null);

const fetchData = async () => {
  try {
    const response = await fetch(`${URL}/wp-json/wc/v3/products`, {
      headers: {
        'Authorization': 'Basic ' + btoa(`${WC_KEY}:${WC_SECRET}`)
      }
    });
    const data = await response.json();
    products.value = data;
    console.log(products.value, null, 2);
  } catch (error) {
    console.error('Error fetching data:', error);
  }
};

onMounted(() => {
  fetchData();
});

  // fetch(`${URL}/wp-json/wc/v3/products`, {
  //   headers: {
  //     'Authorization': 'Basic ' + btoa(`${WC_KEY}:${WC_SECRET}`)
  //   }
  // })
  // .then(response => response.json())
  // .then(products => {
  //   products.value = products;
  //   console.log('Products:', products);
  // })
  // .catch(error => console.error('Error fetching products:', error));
</script>

<style lang="scss" scoped>
@use '/assets/styles/variables' as v;
@use '/assets/styles/mixins' as m;

.products {
  @include m.flex-grid(4, 30px);
}
.product {
  border: 1px solid v.$color-1;
  border-radius: 8px;
  background-color: #fff;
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
  padding: 15px 20px 20px;
  border-top: 1px solid v.$color-1;
}
.price {
  font-weight: 650;
}
</style>
