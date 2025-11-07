<template>
  <v-app>
    <router-view v-slot="{ Component, route }">
      <transition name="fade" mode="out-in">
        <component :is="Component" :key="route.path" />
      </transition>
    </router-view>
  </v-app>
</template>

<script setup lang="ts">
// App 根组件，使用 router-view 显示路由页面，添加过渡动画
</script>

<style lang="scss">
@import '@/styles/variables';

.fade-enter-active,
.fade-leave-active {
  transition: opacity $transition-base;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

