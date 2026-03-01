<script setup>
import { perfil } from '../data/content'

function scrollToSection(href) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="hero" class="min-h-screen flex items-center pt-16">
    <div class="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
      <!-- Texto -->
      <div v-animate="'fade-right'" class="flex flex-col gap-6">
        <span class="text-sm font-medium text-muted-foreground tracking-widest uppercase">
          {{ perfil.subtitulo }}
        </span>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Hola, soy <span class="text-primary">{{ perfil.nombre }}</span>.<br />
          {{ perfil.titulo }}
        </h1>
        <p class="text-lg text-muted-foreground leading-relaxed max-w-lg">
          {{ perfil.descripcion }}
        </p>
        <div class="flex flex-wrap gap-4">
          <a
            href="#proyectos"
            @click.prevent="scrollToSection('#proyectos')"
            class="inline-flex items-center px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            @click.prevent="scrollToSection('#contacto')"
            class="inline-flex items-center px-6 py-3 rounded-md border border-border text-foreground font-medium hover:bg-accent transition-colors"
          >
            Contactarme
          </a>
        </div>
      </div>

      <!-- Visual / badge de stack -->
      <div v-animate="{ type: 'fade-left', delay: 150 }" class="flex justify-center md:justify-end">
        <div class="relative w-72 h-72 md:w-96 md:h-96">
          <!-- Círculo de fondo -->
          <div class="absolute inset-0 rounded-full bg-primary/5 border border-primary/10"></div>
          <!-- Contenido central -->
          <div class="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div class="text-6xl">👨‍💻</div>
            <div class="flex flex-wrap justify-center gap-2 px-8">
              <span
                v-for="badge in perfil.stackBadges"
                :key="badge"
                class="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
              >
                {{ badge }}
              </span>
            </div>
          </div>
          <!-- Puntos decorativos -->
          <div class="absolute top-6 right-8 w-3 h-3 rounded-full bg-primary/30"></div>
          <div class="absolute bottom-10 left-6 w-2 h-2 rounded-full bg-primary/20"></div>
          <div class="absolute top-1/3 left-2 w-4 h-4 rounded-full bg-primary/10"></div>
        </div>
      </div>
    </div>
  </section>
</template>
