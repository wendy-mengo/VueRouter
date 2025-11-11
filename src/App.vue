<script setup>
import HelloWorld from './components/HelloWorld.vue'
import FlipCard from './components/FlipCard.vue'
import NumberCounter from './components/NumberCounter.vue'
import FlipCardFour from './components/FlipCardFour.vue'
import EditableSpan from './components/EditableSpan.vue'


import { ref } from 'vue'

const name = ref('Daneil')

</script>

<template>
   <nav>
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/about">Go to About</RouterLink>
  </nav>
  <header>
    <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />
    </div>
  </header>
  <main>
    <RouterView></RouterView>
    <!-- <EditableSpan :value="name" @input="(val) => (name = val)" />
    <FlipCard />
    <NumberCounter />
    <FlipCardFour :isFlipped="isFlipped" @flip="isFlipped = true" @unflip="isFlipped = false" ></FlipCardFour> -->
  </main>


  
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
