// Directiva v-animate
// Uso: v-animate (fade-up por defecto)
//      v-animate="'fade-left'"
//      v-animate="{ type: 'fade-up', delay: 200 }"

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target
        const delay = el._animateDelay || 0
        setTimeout(() => el.classList.add('is-visible'), delay)
        observer.unobserve(el)
      }
    })
  },
  { threshold: 0.12 },
)

export const vAnimate = {
  mounted(el, binding) {
    const value = binding.value
    const type = typeof value === 'string' ? value : value?.type ?? 'fade-up'
    const delay = typeof value === 'object' ? (value?.delay ?? 0) : 0

    el.classList.add('animate-on-scroll', type)
    el._animateDelay = delay
    observer.observe(el)
  },
  unmounted(el) {
    observer.unobserve(el)
  },
}
