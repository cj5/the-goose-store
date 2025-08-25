<template>
  <div class="bg flex jcc aic h-100vh">
    <div class="wrap">
      <img
        src="/assets/images/the-goose-store.png"
        class="store"
        :style="`width: ${store.width}px; height: ${store.height}px;`"
        ref="storeEl"
        alt=""
      >
      <div id="goose" :style="`bottom: ${goose.coords.y}px; left: ${goose.coords.x}px; width: ${goose.width}px; height: ${goose.height}px;`">
        <img src="/assets/images/goose.png" class="goose" alt="">
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';

const gooseWidth = 60;
const storeWidth = 250;

const goose = reactive({
  width: gooseWidth,
  height: Math.round(gooseWidth * 1.303),
  coords: {
    x: 0,
    y: 0,
  },
  speed: 3,
});

const store = reactive({
  width: storeWidth,
  height: Math.round(storeWidth * 1.1133),
  coords: {
    x: 0,
    y: 0,
  },
});

const keysPressed = ref({});
const vpW = ref(null);
const vpH = ref(null);
const storeEl = ref(null);

onMounted(() => {
  function measureItems() {
    vpW.value = window.innerWidth;
    vpH.value = window.innerHeight;
    store.coords.x = storeEl.value.getBoundingClientRect().left;
    store.coords.y = storeEl.value.getBoundingClientRect().bottom;
  }

  measureItems();

  document.addEventListener('keydown', (e) => {
    keysPressed.value[e.key] = true;
  });

  document.addEventListener('keyup', (e) => {
    keysPressed.value[e.key] = false;
  });

  function gameLoop() {
    let dx = 0;
    let dy = 0;

    if (keysPressed.value['w'] && keysPressed.value['a']) {
      dx = -goose.speed;
      dy = goose.speed;
    } else if (keysPressed.value['w'] && keysPressed.value['d']) {
      dx = goose.speed;
      dy = goose.speed;
    } else if (keysPressed.value['s'] && keysPressed.value['a']) {
      dx = -goose.speed;
      dy = -goose.speed;
    } else if (keysPressed.value['s'] && keysPressed.value['d']) {
      dx = goose.speed;
      dy = -goose.speed;
    } else if (keysPressed.value['w']) {
      dy = goose.speed;
    } else if (keysPressed.value['s']) {
      dy = -goose.speed;
    } else if (keysPressed.value['a']) {
      dx = -goose.speed;
    } else if (keysPressed.value['d']) {
      dx = goose.speed;
    }

    if ( // goose walking within boundaries
      // within viewport
      goose.coords.x >= 0 &&
      goose.coords.x <= (vpW.value - goose.width) &&
      goose.coords.y >= 0 &&
      goose.coords.y <= (vpH.value - goose.height)
    ) {
      console.log('Goose within outer wall');
      if (
        goose.coords.x >= (store.coords.x - goose.width) &&
        goose.coords.y >= (store.coords.y - store.height) &&
        goose.coords.x <= (store.coords.x + store.width) &&
        goose.coords.y <= store.coords.y
      ) {
        console.log('Goose ran into store');
        // Normalize diagonal speed to prevent faster movement
        if (goose.coords.x >= (store.coords.x - goose.width)) {
          if (dx !== 0 && dy !== 0) {
            const diagonalSpeed = goose.speed / Math.sqrt(2);
            goose.coords.x += -diagonalSpeed;
            goose.coords.y += dy > 0 ? diagonalSpeed : -diagonalSpeed;
          } else {
            goose.coords.x += -dx;
            goose.coords.y += dy;
          }
        }
      } else {
        // Normalize diagonal speed to prevent faster movement
        if (dx !== 0 && dy !== 0) {
          const diagonalSpeed = goose.speed / Math.sqrt(2);
          goose.coords.x += dx > 0 ? diagonalSpeed : -diagonalSpeed;
          goose.coords.y += dy > 0 ? diagonalSpeed : -diagonalSpeed;
        } else {
          goose.coords.x += dx;
          goose.coords.y += dy;
        }
      }
    } else { // goose ran into boundary
      console.log('Goose ran into outer wall');
      if (goose.coords.x < 0) {
        goose.coords.x = 0;
      } else if (goose.coords.x > vpW.value - goose.width) {
        goose.coords.x = (vpW.value - goose.width);
      } else if (goose.coords.y < 0) {
        goose.coords.y = 0;
      } else if (goose.coords.y > vpH.value - goose.height) {
        goose.coords.y = (vpH.value - goose.height);
      }
    }

    // if (
    //   goose.coords.x >= (store.coords.x - goose.width) &&
    //   goose.coords.y >= (store.coords.y - store.height) &&
    //   goose.coords.x <= (store.coords.x + store.width) &&
    //   goose.coords.y <= store.coords.y
    // ) {
    //   console.log('HIT STORE');
    //   // let gooseX = goose.coords.x;
    //   // let gooseY = goose.coords.y;
    //   // console.log(gooseX, gooseY);
    //   if (goose.coords.x >= store.coords.x - goose.width) {
    //     console.log(1);
    //     goose.coords.x = store.coords.x - goose.width;
    //   } else if (goose.coords.y >= (store.coords.y - store.height)) {
    //     console.log(2);
    //     goose.coords.y = store.coords.y = store.height;
    //   } else if (goose.coords.x <= (store.coords.x + store.width)) {
    //     console.log(3);
    //     goose.coords.x = store.coords.x + store.width;
    //   } else if (goose.coords.y <= store.coords.y) {
    //     console.log(4);
    //     goose.coords.y = store.coords.y;
    //   }
    // }

    requestAnimationFrame(gameLoop);
  } // gameLoop()

  gameLoop(); // Start the game loop
}); // onMounted()

</script>

<style lang="scss" scoped>
.bg {
  background-image: url('/assets/images/floor.jpg');
}
#goose {
  position: absolute;
}
img.goose {
  width: 100%;
  height: 100%;
}
</style>
