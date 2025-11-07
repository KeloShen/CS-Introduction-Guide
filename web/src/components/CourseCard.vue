<template>
  <v-sheet
    class="course-card"
    :class="{ 'course-card-hover': hover }"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
  >
    <div class="course-card__content">
      <div class="course-card__header">
        <div class="course-card__icon-wrapper">
          <div class="course-card__icon-bg"></div>
          <v-icon :icon="course.icon" size="32" color="white" class="course-card__icon"></v-icon>
        </div>
        <h3 class="course-card__title">{{ course.title }}</h3>
      </div>

      <p class="course-card__description">
        {{ course.description }}
      </p>

      <div v-if="courseContent" class="course-card__details">
        <h4 class="course-card__details-title">{{ contentTitle }}</h4>
        <ul v-if="contentList.length > 0" class="course-card__list">
          <li v-for="(item, index) in contentList" :key="index" class="course-card__list-item">
            <v-icon icon="mdi-check-circle" size="20" color="accent" class="course-card__check-icon"></v-icon>
            <span>{{ item }}</span>
          </li>
        </ul>
        <p v-else class="course-card__text">{{ contentText }}</p>
      </div>
    </div>

    <div class="course-card__actions">
      <v-btn
        :to="`/lesson/${course.id}`"
        class="course-card__button"
        variant="flat"
        block
      >
        查看详情
        <v-icon icon="mdi-arrow-right" size="20" class="ml-2"></v-icon>
      </v-btn>
    </div>
  </v-sheet>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { Course } from '@/types'

interface Props {
  course: Course
  courseContent?: {
    title?: string
    list?: string[]
    text?: string
  }
}

const props = defineProps<Props>()

const hover = ref(false)

const contentTitle = computed(() => props.courseContent?.title || '')
const contentList = computed(() => props.courseContent?.list || [])
const contentText = computed(() => props.courseContent?.text || '')
</script>

<style scoped lang="scss">
@import '@/styles/variables';
@import '@/styles/mixins';

.course-card {
  @include premium-card;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 400px;
  padding: 0;
  overflow: hidden;
  
  &__content {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: $spacing-xl;
    padding-bottom: $spacing-lg;
  }
  
  &__header {
    display: flex;
    align-items: flex-start;
    gap: $spacing-md;
    margin-bottom: $spacing-lg;
  }
  
  &__icon-wrapper {
    position: relative;
    flex-shrink: 0;
    width: 64px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  &__icon-bg {
    position: absolute;
    inset: 0;
    background: $gradient-icon;
    border-radius: $radius-xl;
    box-shadow: 0 4px 12px rgba(0, 122, 255, 0.3);
    transition: all $transition-base;
  }
  
  &__icon {
    position: relative;
    z-index: 1;
  }
  
  &__title {
    flex: 1;
    font-size: $font-size-xl;
    font-weight: $font-weight-semibold;
    color: $color-text-primary;
    line-height: $line-height-tight;
    margin: 0;
    word-break: break-word;
  }
  
  &__description {
    font-size: $font-size-base;
    color: $color-text-secondary;
    line-height: $line-height-relaxed;
    margin: 0 0 $spacing-lg 0;
    flex: 1;
  }
  
  &__details {
    margin-top: auto;
  }
  
  &__details-title {
    font-size: $font-size-sm;
    font-weight: $font-weight-semibold;
    color: $color-text-primary;
    margin: 0 0 $spacing-sm 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  
  &__list-item {
    display: flex;
    align-items: flex-start;
    gap: $spacing-sm;
    margin-bottom: $spacing-xs;
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: $line-height-relaxed;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  &__check-icon {
    flex-shrink: 0;
    margin-top: 2px;
  }
  
  &__text {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    line-height: $line-height-relaxed;
    margin: 0;
  }
  
  &__actions {
    padding: $spacing-lg $spacing-xl;
    padding-top: $spacing-md;
    border-top: 1px solid $color-border-light;
    margin-top: auto;
  }
  
  &__button {
    @include premium-button;
    height: 48px;
    font-size: $font-size-base;
    text-transform: none;
    letter-spacing: 0;
  }
  
  &-hover {
    .course-card__icon-bg {
      transform: scale(1.1) rotate(5deg);
      box-shadow: 0 6px 20px rgba(0, 122, 255, 0.4);
    }
  }
}

// 响应式调整
@include respond-to(md) {
  .course-card {
    min-height: 420px;
  }
}
</style>
