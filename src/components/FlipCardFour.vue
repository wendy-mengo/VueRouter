<script setup>
import { ref } from 'vue'
const props = defineProps({isFlipped: Boolean})
const emit = defineEmits(['flip', 'unflip'])

</script>

<template>
  <div v-if="isFlipped" @click="$emit('unflip')">
    <h1>side 1</h1></div>
  <div v-else @click="$emit('flip')"><h1>side 2</h1></div>
</template>

<style scoped>
div{
    background-color: blanchedalmond;
}
h1{
    color: black;
    text-align: center;
}
</style>
