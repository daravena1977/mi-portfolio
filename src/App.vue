<script setup>
import { onMounted } from 'vue'
import { useTheme } from './composables/useTheme'
import TheNavbar from './components/TheNavbar.vue'
import HeroSection from './components/HeroSection.vue'
import ServiciosSection from './components/ServiciosSection.vue'
import ProyectosSection from './components/ProyectosSection.vue'
import StackSection from './components/StackSection.vue'
import ContactoSection from './components/ContactoSection.vue'
import TheFooter from './components/TheFooter.vue'

const { initTheme } = useTheme()
onMounted(() => initTheme())
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <TheNavbar />
    <main>
      <HeroSection />
      <ServiciosSection />
      <ProyectosSection />
      <StackSection />
      <ContactoSection />
    </main>
    <TheFooter />
  </div>
</template>
