<template>
  <v-app-bar
    :elevation="scrollY > 100 ? 0 : 0"
    :class="{ 'navbar-scrolled': scrollY > 100 }"
    fixed
    class="navbar"
  >
    <v-container class="d-flex align-center">
      <v-app-bar-title class="d-flex align-center">
        <v-icon icon="mdi-school" class="mr-2" size="large"></v-icon>
        <span class="text-h6 font-weight-bold">CS 入门指南</span>
      </v-app-bar-title>

      <v-spacer></v-spacer>

      <v-btn
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        variant="text"
        class="text-white"
        @click="handleNavClick(item.path)"
      >
        {{ item.label }}
      </v-btn>
    </v-container>
  </v-app-bar>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const scrollY = ref(0)

const navItems = [
  { label: '首页', path: '/' },
  { label: '课程', path: '/#courses' },
  { label: '适用', path: '/#about' },
  { label: '关于作者', path: '/#author' }
]

const handleScroll = () => {
  scrollY.value = window.scrollY
}

const handleNavClick = (path: string) => {
  if (path.startsWith('/#')) {
    const hash = path.substring(1)
    if (router.currentRoute.value.path === '/') {
      setTimeout(() => {
        const element = document.querySelector(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }, 100)
    } else {
      router.push('/').then(() => {
        setTimeout(() => {
          const element = document.querySelector(hash)
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
          }
        }, 300)
      })
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
@import '@/styles/variables';
@import '@/styles/mixins';

.navbar {
  background: transparent !important;
  transition: all $transition-base;
  
  &.navbar-scrolled {
    @include glass-effect(0.85, 20px);
    box-shadow: $shadow-glass;
  }
  
  :deep(.v-toolbar__content) {
    background: transparent;
  }
}

// 未滚动时的渐变背景
.navbar:not(.navbar-scrolled) {
  background: $gradient-primary !important;
}
</style>

