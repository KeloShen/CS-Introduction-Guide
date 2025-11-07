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

<style scoped lang="scss">
@import '@/styles/variables';

.markdown-content {
  line-height: $line-height-relaxed;
  color: $color-text-secondary;
}

.markdown-content :deep(h1) {
  font-size: $font-size-4xl;
  font-weight: $font-weight-bold;
  margin-bottom: $spacing-lg;
  color: $color-text-primary;
  border-left: 4px solid $color-primary;
  padding-left: $spacing-md;
}

.markdown-content :deep(h2) {
  font-size: $font-size-3xl;
  font-weight: $font-weight-semibold;
  margin-top: $spacing-xl;
  margin-bottom: $spacing-md;
  color: $color-text-primary;
}

.markdown-content :deep(h3) {
  font-size: $font-size-2xl;
  font-weight: $font-weight-semibold;
  margin-top: $spacing-lg;
  margin-bottom: $spacing-sm;
  color: $color-text-primary;
}

.markdown-content :deep(h4) {
  font-size: $font-size-xl;
  font-weight: $font-weight-semibold;
  margin-top: $spacing-md;
  margin-bottom: $spacing-sm;
  color: $color-text-primary;
}

.markdown-content :deep(p) {
  margin-bottom: $spacing-md;
  line-height: $line-height-relaxed;
}

.markdown-content :deep(ul),
.markdown-content :deep(ol) {
  margin-bottom: $spacing-lg;
  padding-left: $spacing-lg;
}

.markdown-content :deep(li) {
  margin-bottom: $spacing-sm;
  line-height: $line-height-normal;
}

.markdown-content :deep(a) {
  color: $color-primary;
  text-decoration: none;
  font-weight: $font-weight-medium;
  transition: all $transition-base;
}

.markdown-content :deep(a:hover) {
  text-decoration: underline;
}

.markdown-content :deep(code) {
  background-color: $color-bg-secondary;
  padding: $spacing-xs $spacing-sm;
  border-radius: $radius-sm;
  font-family: $font-family-mono;
  font-size: $font-size-sm;
  color: $color-error;
}

.markdown-content :deep(strong) {
  font-weight: $font-weight-semibold;
  color: $color-text-primary;
}

.markdown-content :deep(blockquote) {
  border-left: 4px solid $color-primary;
  padding-left: $spacing-md;
  margin-left: 0;
  font-style: italic;
  color: $color-text-secondary;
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
  background: $gradient-primary;
  color: white !important;
  text-decoration: none !important;
  font-weight: $font-weight-semibold;
  padding: $spacing-sm $spacing-md;
  border-radius: $radius-md;
  font-size: $font-size-sm;
  transition: all $transition-base;
  box-shadow: $shadow-md;
  margin: 0 $spacing-xs;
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
  box-shadow: $shadow-lg;
  text-decoration: none !important;
}
</style>

