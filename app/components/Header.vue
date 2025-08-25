<template>
  <header class="flex aic">
    <div class="container">
      <div class="header-wrap flex jcsb">
        <RouterLink to="/" class="logo-wrap mr-4">
          <img src="/assets/images/logo.png" class="logo" alt="The Goose Store. Purveyor of Silliness."></img>
        </RouterLink>
        <nav class="flex aic">
          <ul class="flex">
            <li>
              <a href="#">Stickers</a>
            </li>
            <li>
              <a href="#">Prints</a>
            </li>
            <li>
              <a href="#">Apparel</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Cart</a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup>

</script>

<style lang="scss" scoped>
@use '/assets/styles/variables' as v;
@use '/assets/styles/mixins' as m;
header {
  position: fixed;
  top: 0;
  width: 100%;
  background-color: v.$color-bg;
  height: v.$header-ht;
  border-bottom: 1px solid v.$color-1;
  @include m.transition;
  z-index: 9;
  &.short-header {
    height: v.$header-ht - 30;
    img.logo {
      width: 220px;
    }
  }
}
img.logo {
  width: 300px;
  @include m.transition;
  &:hover {
    transform: scale(1.025);
  }
}
nav {
  text-transform: uppercase;
  li {
    margin-right: 120px;
    &:last-of-type {
      margin-right: 0;
    }
  }
  a {
    position: relative;
    font-size: 22px;
    &:after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 0;
      height: 2px;
      background-color: transparent;
      @include m.transition;
    }
    &:hover:after {
      width: 100%;
      background-color: v.$color-1-dk;
    }
  }
}
</style>
