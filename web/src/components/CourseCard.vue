<template>
  <v-card
    class="course-card"
    :elevation="hover ? 8 : 2"
    :class="{ 'course-card-hover': hover }"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
  >
    <v-card-text>
      <div class="d-flex align-center mb-4">
        <v-avatar
          :color="course.id <= 3 ? 'primary' : 'secondary'"
          size="60"
          class="mr-4"
        >
          <v-icon :icon="course.icon" size="32" color="white"></v-icon>
        </v-avatar>
        <v-card-title class="text-h6 pa-0">{{ course.title }}</v-card-title>
      </div>

      <p class="text-body-1 text-medium-emphasis mb-4">
        {{ course.description }}
      </p>

      <div v-if="courseContent" class="mb-4">
        <h4 class="text-subtitle-1 font-weight-bold mb-2">{{ contentTitle }}</h4>
        <ul v-if="contentList.length > 0" class="pl-4" style="list-style: none;">
          <li v-for="(item, index) in contentList" :key="index" class="mb-1" style="position: relative; padding-left: 1.5rem;">
            <span style="position: absolute; left: 0; color: #48bb78; font-weight: bold;">✓</span>
            {{ item }}
          </li>
        </ul>
        <p v-else class="text-body-2">{{ contentText }}</p>
      </div>
    </v-card-text>

    <v-card-actions>
      <v-btn
        :to="`/lesson/${course.id}`"
        color="primary"
        variant="flat"
        block
      >
        查看详情
      </v-btn>
    </v-card-actions>
  </v-card>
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

.course-card {
  height: 100%;
  transition: all $transition-base;
  border: 1px solid $color-border;
}

.course-card-hover {
  transform: translateY(-8px);
}

.course-card :deep(.v-card-title) {
  word-break: break-word;
}
</style>

