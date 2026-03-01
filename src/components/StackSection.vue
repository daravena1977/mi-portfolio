<script setup>
import { stack as categorias } from '../data/content'
</script>

<template>
  <section id="stack" class="py-24 bg-accent/30">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Encabezado -->
      <div v-animate="'fade-up'" class="text-center mb-16">
        <span class="text-sm font-medium text-muted-foreground tracking-widest uppercase">Tecnologías</span>
        <h2 class="mt-2 text-3xl md:text-4xl font-bold">Mi Stack</h2>
        <p class="mt-4 text-muted-foreground max-w-xl mx-auto">
          Herramientas y tecnologías con las que trabajo a diario para construir soluciones de calidad.
        </p>
      </div>

      <!-- Grid de categorías -->
      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="(categoria, i) in categorias"
          :key="categoria.nombre"
          v-animate="{ type: 'fade-up', delay: i * 100 }"
          class="bg-background rounded-xl p-6 border border-border"
        >
          <h3 class="font-semibold mb-6 text-base">{{ categoria.nombre }}</h3>
          <div class="flex flex-col gap-5">
            <div v-for="tech in categoria.tecnologias" :key="tech.nombre">
              <div class="flex justify-between items-center mb-1.5">
                <span class="text-sm font-medium">{{ tech.nombre }}</span>
                <span class="text-xs text-muted-foreground">{{ tech.nivel }}%</span>
              </div>
              <div class="h-1.5 bg-accent rounded-full overflow-hidden">
                <div
                  class="h-full bg-primary rounded-full transition-all duration-700"
                  :style="{ width: tech.nivel + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
