<template>
  <div>
    <NavigationBar />
    
    <!-- Lesson Hero -->
    <v-container fluid class="lesson-hero pa-0">
      <v-row no-gutters class="align-center" style="min-height: 60vh">
        <v-col cols="12">
          <v-container>
            <div class="text-center text-white">
              <h1 class="text-h3 text-md-h2 font-weight-bold mb-4">
                {{ course?.title }}
              </h1>
              <p v-if="course" class="text-h6 mb-0 mx-auto" style="max-width: 600px; opacity: 0.9">
                {{ course.description }}
              </p>
            </div>
          </v-container>
        </v-col>
      </v-row>
    </v-container>

    <!-- Lesson Content -->
    <v-container class="py-8">
      <v-row>
        <v-col cols="12">
          <v-btn
            to="/"
            variant="text"
            prepend-icon="mdi-arrow-left"
            class="mb-4"
          >
            返回课程列表
          </v-btn>

          <v-card v-if="loading" class="pa-8 text-center">
            <v-progress-circular indeterminate color="primary"></v-progress-circular>
            <p class="mt-4">加载中...</p>
          </v-card>

          <v-card v-else-if="error" class="pa-8 text-center">
            <v-alert type="error" variant="tonal">
              {{ error }}
            </v-alert>
          </v-card>

          <v-card v-else-if="markdownContent" variant="flat" class="pa-6">
            <MarkdownContent :markdown="markdownContent" />
          </v-card>
        </v-col>
      </v-row>

      <!-- Navigation Buttons -->
      <v-row class="mt-8">
        <v-col cols="12">
          <v-card variant="flat" class="bg-grey-lighten-5 pa-4">
            <div class="d-flex justify-space-between flex-wrap gap-4">
              <v-btn
                v-if="prevCourse"
                :to="`/lesson/${prevCourse.id}`"
                variant="outlined"
                prepend-icon="mdi-arrow-left"
              >
                上一课：{{ prevCourse.title }}
              </v-btn>
              <v-spacer v-else></v-spacer>
              
              <v-btn
                to="/"
                variant="text"
              >
                返回首页
              </v-btn>

              <v-btn
                v-if="nextCourse"
                :to="`/lesson/${nextCourse.id}`"
                variant="flat"
                color="primary"
                append-icon="mdi-arrow-right"
              >
                下一课：{{ nextCourse.title }}
              </v-btn>
            </div>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <Footer />
    
    <BackToTop />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import NavigationBar from '@/components/NavigationBar.vue'
import MarkdownContent from '@/components/MarkdownContent.vue'
import Footer from '@/components/Footer.vue'
import BackToTop from '@/components/BackToTop.vue'
import { courses } from '@/content/courses'

interface Props {
  id: string
}

const props = defineProps<Props>()

const route = useRoute()
const lessonId = computed(() => parseInt(props.id || route.params.id as string))

const course = computed(() => courses.find(c => c.id === lessonId.value))
const prevCourse = computed(() => {
  const index = courses.findIndex(c => c.id === lessonId.value)
  return index > 0 ? courses[index - 1] : null
})
const nextCourse = computed(() => {
  const index = courses.findIndex(c => c.id === lessonId.value)
  return index < courses.length - 1 ? courses[index + 1] : null
})

const markdownContent = ref('')
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  if (!course.value) {
    error.value = '课程不存在'
    loading.value = false
    return
  }

  try {
    const markdownModules: Record<number, () => Promise<{ default: string }>> = {
      1: () => import('@/content/lessons/lesson1.md?raw'),
      2: () => import('@/content/lessons/lesson2.md?raw'),
      3: () => import('@/content/lessons/lesson3.md?raw'),
      4: () => import('@/content/lessons/lesson4.md?raw'),
      5: () => import('@/content/lessons/lesson5.md?raw'),
      6: () => import('@/content/lessons/lesson6.md?raw')
    }
    
    const loader = markdownModules[lessonId.value]
    if (!loader) {
      throw new Error('Lesson not found')
    }
    
    const markdownModule = await loader()
    markdownContent.value = markdownModule.default
  } catch (err) {
    console.error('Failed to load markdown:', err)
    error.value = '加载课程内容失败'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped lang="scss">
@import '@/styles/variables';

.lesson-hero {
  background: $gradient-primary;
  padding-top: 64px;
}
</style>
