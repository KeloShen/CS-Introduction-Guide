import type { Course } from '@/types'

export const courses: Course[] = [
  {
    id: 1,
    title: '第一课：科学上网',
    description: '科学上网是探索优质学习资源、与国际接轨的重要技能。',
    icon: 'mdi-web',
    markdownPath: '/src/content/lessons/lesson1.md'
  },
  {
    id: 2,
    title: '第二课：认清大学，认清自己',
    description: '阅读上海交通大学学生生存手册，帮助适应大学生活。',
    icon: 'mdi-school',
    markdownPath: '/src/content/lessons/lesson2.md'
  },
  {
    id: 3,
    title: '第三课：CS 基础知识',
    description: '通过 The Missing Semester 学习 Git、Vim、Shell、命令行、SSH 等必备工具。',
    icon: 'mdi-console',
    markdownPath: '/src/content/lessons/lesson3.md'
  },
  {
    id: 4,
    title: '第四课：定向学习优质 CS 课程',
    description: '如果你不满足于学校课程，追求更高目标。可以通过 CS DIY 学习更多优质课程。',
    icon: 'mdi-book-open-variant',
    markdownPath: '/src/content/lessons/lesson4.md'
  },
  {
    id: 5,
    title: '第五课：语言学习',
    description: '程序员最应该学习的语言是什么？',
    icon: 'mdi-translate',
    markdownPath: '/src/content/lessons/lesson5.md'
  },
  {
    id: 6,
    title: '第六课：算法刷题',
    description: '为未来求职做准备，掌握算法和数据结构。',
    icon: 'mdi-code-tags',
    markdownPath: '/src/content/lessons/lesson6.md'
  }
]

