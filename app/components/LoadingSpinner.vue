<template>
  <div class="loading-spinner-wrap p-rel">
    <div class="loading-spinner" ref="loadingSpinnerEl"></div>
    <p class="text">Loading...</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { Spinner } from 'spin.js';

const loadingSpinnerEl = ref(null);

const spinner = new Spinner({
  lines: 10,
  color: '#ef5957',
  animation: 'spinner-line-fade-more',
});

onMounted(() => {
  const spinnerEl = loadingSpinnerEl.value;
  // console.log(spinnerEl);
  // spinnerEl.classList.add('show');
  spinner.spin(spinnerEl);
});
</script>

<style lang="scss" scoped>
.loading-spinner-wrap {
  width: 80px;
  height: 75px;
}
.loading-spinner {
  position: absolute;
  top: 23px;
  left: 32px;
  transform: translate(-50%, -50%);
  // width: 100%;
  // height: 100%;
  // background-color: rgba(#fff, 0.8);
  animation: 2s infinite spin;
}
.text {
  position: relative;
  bottom: -48px;
}
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
