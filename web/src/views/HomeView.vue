<template>
  <div>
    <NavigationBar />
    
    <!-- Hero Section -->
    <v-container fluid class="hero-section pa-0">
      <v-row no-gutters class="align-center" style="min-height: 100vh">
        <v-col cols="12">
          <v-container>
            <div class="text-center text-white">
              <h1 class="text-h2 text-md-h1 font-weight-bold mb-4">
                CS 入门指南
              </h1>
              <p class="text-h6 text-md-h5 mb-8 mx-auto" style="max-width: 800px; opacity: 0.9">
                这是一份简易CS入门指南，本指南提供一些比较重要的资源网站以及建议，希望帮助你快速适应大学学习生活。
              </p>
              <div class="d-flex flex-wrap justify-center" style="gap: 1rem;">
                <v-btn
                  size="large"
                  color="white"
                  variant="flat"
                  @click="scrollToSection('#courses')"
                  class="text-primary"
                >
                  开始学习
                </v-btn>
                <v-btn
                  size="large"
                  color="transparent"
                  variant="outlined"
                  @click="scrollToSection('#about')"
                  class="text-white"
                  style="border: 2px solid white;"
                >
                  了解更多
                </v-btn>
                <v-btn
                  size="large"
                  color="transparent"
                  variant="outlined"
                  @click="scrollToSection('#author')"
                  class="text-white"
                  style="border: 2px solid white;"
                >
                  关于作者
                </v-btn>
              </div>
            </div>
          </v-container>
        </v-col>
      </v-row>
    </v-container>

    <!-- Courses Section -->
    <section id="courses" class="section-courses">
      <v-container>
        <h2 class="text-h3 text-md-h2 text-center font-weight-bold mb-8">
          学习课程
        </h2>
        <v-row>
          <v-col
            v-for="course in courses"
            :key="course.id"
            cols="12"
            md="6"
            lg="4"
          >
            <CourseCard :course="course" :course-content="getCourseContent(course.id)" />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- About Section -->
    <section id="about" class="section-about">
      <v-container>
        <h2 class="text-h3 text-md-h2 text-center font-weight-bold mb-8">
          关于本指南
        </h2>
        <v-row>
          <v-col cols="12" md="8">
            <v-sheet class="about-card" rounded="xl">
              <v-card-title class="text-h5 mb-4">适用人群</v-card-title>
              <v-list>
                <v-list-item
                  v-for="(item, index) in targetAudience"
                  :key="index"
                  class="px-0"
                >
                  <template v-slot:prepend>
                    <v-icon icon="mdi-circle-small" color="primary"></v-icon>
                  </template>
                  <v-list-item-title>{{ item }}</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-sheet>
          </v-col>
          <v-col cols="12" md="4">
            <v-sheet class="quote-card" rounded="xl">
              <blockquote class="text-h6 font-italic text-medium-emphasis">
                To live, to err, to fall, to triumph, to recreate life out of life
              </blockquote>
            </v-sheet>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Author Section -->
    <section id="author" class="section-author">
      <v-container>
        <h2 class="text-h3 text-md-h2 text-center font-weight-bold mb-8">
          关于作者
        </h2>
        <v-row justify="center">
          <v-col cols="12" md="8">
            <v-card variant="flat" class="text-center">
              <v-card-text>
                <p class="text-body-1 mb-4">
                  作者是西安电子科技大学2022级的一名本科生。感谢您的查阅，如有疑问或是建议，请在Github Repo中向我提出issue，或是通过邮箱与我联系，感谢您的支持。
                </p>
                <p class="text-body-1 mb-2">
                  邮箱：
                  <a href="mailto:KunxiangShen@outlook.com" class="text-primary text-decoration-none">
                    KunxiangShen@outlook.com
                  </a>
                </p>
                <p class="text-body-1 mb-4">
                  Github：
                  <a
                    href="https://github.com/KeloShen/CS-Introduction-Guide"
                    target="_blank"
                    class="text-primary text-decoration-none"
                  >
                    CS-Introduction-Guide
                  </a>
                </p>
                <p class="text-body-1">
                  如果这个网站对您有所帮助，烦请您在GitHub中对此项目点一个star，谢谢！
                </p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <Footer />
    
    <BackToTop />
  </div>
</template>

<script setup lang="ts">
import NavigationBar from '@/components/NavigationBar.vue'
import CourseCard from '@/components/CourseCard.vue'
import Footer from '@/components/Footer.vue'
import BackToTop from '@/components/BackToTop.vue'
import { courses } from '@/content/courses'

const targetAudience = [
  '刚入学的大一新生',
  '对计算机科学感兴趣的同学',
  '希望系统学习CS基础知识的学生',
  '希望了解孩子学习情况的家长'
]

const scrollToSection = (selector: string) => {
  const element = document.querySelector(selector)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' })
  }
}

const getCourseContent = (courseId: number) => {
  const contentMap: Record<number, { title: string; list?: string[]; text?: string }> = {
    1: {
      title: '你将能够：',
      list: [
        '使用 GitHub（全球最大代码托管平台）',
        '使用 Google（避免百度搜索结果质量问题）',
        '浏览 YouTube（获取学习资源）',
        '使用 AI 工具（OpenAI、Claude 等）'
      ]
    },
    2: {
      title: '这本书能帮助你：',
      list: [
        '脱离高中的学生思维',
        '为自己的人生负责',
        '规划好大学生活'
      ]
    },
    3: {
      title: '推荐课程：',
      text: 'The Missing Semester - MIT 开设的专门课程'
    },
    4: {
      title: '推荐资源：',
      text: 'CS 自学指南 - 汇集了每个 CS 课程最优质的学习资源'
    },
    5: {
      title: '英语的重要性以及实用工具：',
      list: [
        'Why English：英语社区的重要性',
        '常用英语插件工具：过渡帮助阅读英文网页、视频'
      ]
    },
    6: {
      title: '推荐平台：',
      list: [
        '力扣（LeetCode） - 全球著名刷题网站',
        'labuladong 算法笔记 - 算法总结'
      ]
    }
  }
  return contentMap[courseId]
}
</script>

<style scoped lang="scss">
@import '@/styles/variables';
@import '@/styles/mixins';

.hero-section {
  background: $section-bg-hero;
  padding-top: 64px;
}

// 统一的section背景
.section-courses,
.section-about,
.section-author {
  padding: $spacing-4xl 0;
  background: $section-bg-primary;
}

.section-about {
  background: $section-bg-alternate;
}

.about-card {
  @include premium-card;
  padding: $spacing-xl;
  background: $color-bg-primary;
}

.quote-card {
  @include premium-card;
  padding: $spacing-xl;
  background: $color-bg-primary;
  height: 100%;
  display: flex;
  align-items: center;
  
  blockquote {
    margin: 0;
    line-height: $line-height-relaxed;
  }
}
</style>
