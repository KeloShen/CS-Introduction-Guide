<template>
  <v-footer class="footer">
    <v-container>
      <div class="footer__content">
        <p class="footer__text">
          &copy; 2025 CS 入门指南. 本指南将不定时更新，如有问题，请向我提出issue
        </p>
        <p class="footer__text">
          <v-icon icon="mdi-heart" color="error" size="small" class="footer__heart"></v-icon>
          希望可以帮助到你
        </p>
      </div>
    </v-container>
  </v-footer>
</template>

<script setup lang="ts">
// Footer component
</script>

<style scoped lang="scss">
@import '@/styles/variables';
@import '@/styles/mixins';

.footer {
  background: $color-text-primary !important;
  color: rgba(255, 255, 255, 0.9);
  padding: $spacing-xl 0;
  
  &__content {
    text-align: center;
  }
  
  &__text {
    margin: $spacing-xs 0;
    font-size: $font-size-sm;
    line-height: $line-height-relaxed;
    opacity: 0.9;
    
    &:first-child {
      margin-bottom: $spacing-sm;
    }
  }
  
  &__heart {
    animation: heartbeat 1.5s ease-in-out infinite;
  }
}

@keyframes heartbeat {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
}
</style>

