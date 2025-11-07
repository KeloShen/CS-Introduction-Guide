<template>
  <div class="markdown-content" v-html="htmlContent"></div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { marked } from 'marked'

interface Props {
  markdown: string
}

const props = defineProps<Props>()

const htmlContent = ref('')

const renderMarkdown = async () => {
  marked.setOptions({
    breaks: true,
    gfm: true
  })
  
  htmlContent.value = await marked(props.markdown)
}

watch(() => props.markdown, renderMarkdown, { immediate: true })

onMounted(() => {
  renderMarkdown()
})
</script>

<style scoped>
.markdown-content {
  line-height: 1.7;
  color: #4a5568;
}

.markdown-content :deep(h1) {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #2d3748;
  border-left: 4px solid #667eea;
  padding-left: 1rem;
}

.markdown-content :deep(h2) {
  font-size: 1.8rem;
  font-weight: 600;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: #2d3748;
}

.markdown-content :deep(h3) {
  font-size: 1.4rem;
  font-weight: 600;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
  color: #2d3748;
}

.markdown-content :deep(h4) {
  font-size: 1.2rem;
  font-weight: 600;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
  color: #2d3748;
}

.markdown-content :deep(p) {
  margin-bottom: 1rem;
  line-height: 1.7;
}

.markdown-content :deep(ul),
.markdown-content :deep(ol) {
  margin-bottom: 1.5rem;
  padding-left: 1.5rem;
}

.markdown-content :deep(li) {
  margin-bottom: 0.5rem;
  line-height: 1.6;
}

.markdown-content :deep(a) {
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.markdown-content :deep(a:hover) {
  text-decoration: underline;
}

.markdown-content :deep(code) {
  background-color: #f7fafc;
  padding: 0.2rem 0.4rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
  color: #e53e3e;
}

.markdown-content :deep(strong) {
  font-weight: 600;
  color: #2d3748;
}

.markdown-content :deep(blockquote) {
  border-left: 4px solid #667eea;
  padding-left: 1rem;
  margin-left: 0;
  font-style: italic;
  color: #4a5568;
}

.markdown-content :deep(a[href*="survivesjtu.gitbook.io"]),
.markdown-content :deep(a[href*="csdiy.wiki"]),
.markdown-content :deep(a[href*="missing-semester"]),
.markdown-content :deep(a[href*="youtube.com"]),
.markdown-content :deep(a[href*="bilibili.com"]),
.markdown-content :deep(a[href*="leetcode"]),
.markdown-content :deep(a[href*="labuladong"]),
.markdown-content :deep(a[href*="immersivetranslate"]),
.markdown-content :deep(a[href*="languagereactor"]) {
  display: inline-block;
  background: linear-gradient(135deg, #4872bb 0%, #38a169 100%);
  color: white !important;
  text-decoration: none !important;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.85rem;
  transition: all 0.3s ease;
  box-shadow: 0 2px 6px rgba(72, 187, 120, 0.3);
  margin: 0 3px;
}

.markdown-content :deep(a[href*="survivesjtu.gitbook.io"]:hover),
.markdown-content :deep(a[href*="csdiy.wiki"]:hover),
.markdown-content :deep(a[href*="missing-semester"]:hover),
.markdown-content :deep(a[href*="youtube.com"]:hover),
.markdown-content :deep(a[href*="bilibili.com"]:hover),
.markdown-content :deep(a[href*="leetcode"]:hover),
.markdown-content :deep(a[href*="labuladong"]:hover),
.markdown-content :deep(a[href*="immersivetranslate"]:hover),
.markdown-content :deep(a[href*="languagereactor"]:hover) {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(72, 187, 120, 0.4);
  text-decoration: none !important;
}
</style>

