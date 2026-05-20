import { ref, watch } from 'vue'
import { useStorage } from '@vueuse/core'

export function useTheme() {
  const isDark = useStorage('regex-dark-mode', true)

  const toggleTheme = () => {
    isDark.value = !isDark.value
  }

  watch(isDark, (val) => {
    if (val) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, { immediate: true })

  return {
    isDark,
    toggleTheme,
  }
}