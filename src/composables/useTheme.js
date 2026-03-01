import { ref } from 'vue'

// Estado compartido entre todos los componentes que usen useTheme
const isDark = ref(false)

export function useTheme() {
  function applyTheme(dark) {
    isDark.value = dark
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }

  function initTheme() {
    const saved = localStorage.getItem('theme')
    if (saved) {
      applyTheme(saved === 'dark')
    } else {
      applyTheme(window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
  }

  function toggleTheme() {
    applyTheme(!isDark.value)
  }

  return { isDark, initTheme, toggleTheme }
}
