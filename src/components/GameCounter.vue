<script setup lang="">
const isActive = true
</script>

<template>
  <button>menos</button>
  <span class="counter" :class="{ 'counter--active': isActive }" style="font-size: 4rem"
    >contador: <span>0</span></span
  >
  <button>más</button>
</template>

<style scoped lang="scss">
button {
  background-color: red;
}
.counter {
  font-weight: bold;
  font-size: 2rem;
  & > span {
    color: green;
  }
}
.counter--active {
  color: aqua;
}
</style>
