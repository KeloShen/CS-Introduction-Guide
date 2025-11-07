// 颜色常量 - 供 Vuetify 主题和 SCSS 共同使用
// 这些值应该与 _variables.scss 中的颜色保持一致

export const colors = {
  // 主色调
  primary: '#007AFF',           // Apple 蓝色
  primaryDark: '#0051D5',      // 深蓝色
  primaryLight: '#5AC8FA',     // 浅蓝色
  
  secondary: '#5856D6',        // 紫色
  accent: '#34C759',            // 绿色
  warning: '#FF9500',           // 橙色
  error: '#FF3B30',             // 红色
  
  // 中性色
  textPrimary: '#1D1D1F',       // 主文本色
  textSecondary: '#86868B',     // 次要文本色
  textTertiary: '#C7C7CC',      // 三级文本色
  
  // 背景色
  bgPrimary: '#FFFFFF',         // 主背景（白色）
  bgSecondary: '#F5F5F7',       // 次要背景（浅灰）
  bgTertiary: '#E5E5EA',        // 三级背景
} as const

