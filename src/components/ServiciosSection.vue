<script setup>
import { servicios } from '../data/content'
</script>

<template>
  <section id="servicios" class="py-24 bg-accent/30">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Encabezado -->
      <div v-animate="'fade-up'" class="text-center mb-16">
        <span class="text-sm font-medium text-muted-foreground tracking-widest uppercase">Lo que ofrezco</span>
        <h2 class="mt-2 text-3xl md:text-4xl font-bold">Servicios</h2>
        <p class="mt-4 text-muted-foreground max-w-xl mx-auto">
          Ofrezco soluciones de desarrollo adaptadas a las necesidades de tu proyecto, desde pequeñas
          aplicaciones hasta sistemas empresariales.
        </p>
      </div>

      <!-- Grid de cards -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(servicio, i) in servicios"
          :key="servicio.titulo"
          v-animate="{ type: 'fade-up', delay: i * 80 }"
          class="bg-background rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-md transition-all"
        >
          <div class="text-3xl mb-4">{{ servicio.icon }}</div>
          <h3 class="text-lg font-semibold mb-2">{{ servicio.titulo }}</h3>
          <p class="text-sm text-muted-foreground leading-relaxed mb-4">{{ servicio.descripcion }}</p>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in servicio.tags"
              :key="tag"
              class="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
