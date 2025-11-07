<template>
  <v-fab
    v-model="visible"
    location="bottom end"
    size="large"
    color="primary"
    icon="mdi-arrow-up"
    @click="scrollToTop"
    :style="{ zIndex: 1000 }"
  ></v-fab>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)

const handleScroll = () => {
  visible.value = window.scrollY > 300
}

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

