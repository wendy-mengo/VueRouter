<script setup>
import { ref } from 'vue'
const flip = ref('true')

function flipping(){
    if(flip.value == true){
        flip.value = false
    }else{
        flip.value = true
    }
}
</script>

<template>
  <div v-if="flip == true" @click="flipping">
    <h1>side 1</h1></div>
  <div v-else @click="flipping"><h1>side 2</h1></div>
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
