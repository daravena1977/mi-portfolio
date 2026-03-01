<script setup>
import { proyectos } from '../data/content'

const tipoBadgeClass = {
  'Full Stack': 'bg-primary/10 text-primary',
  Backend: 'bg-blue-500/10 text-blue-600',
  Frontend: 'bg-emerald-500/10 text-emerald-600',
}

const estadoBadge = {
  'completado': null,
  'en-progreso': { label: 'En progreso', class: 'bg-amber-500/10 text-amber-600' },
  'proximamente': { label: 'Próximamente', class: 'bg-muted text-muted-foreground' },
}

const iconoPorTipo = {
  'Full Stack': '🔧',
  Backend: '⚙️',
  Frontend: '🎨',
}
</script>

<template>
  <section id="proyectos" class="py-24">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Encabezado -->
      <div v-animate="'fade-up'" class="text-center mb-16">
        <span class="text-sm font-medium text-muted-foreground tracking-widest uppercase">Mi trabajo</span>
        <h2 class="mt-2 text-3xl md:text-4xl font-bold">Proyectos</h2>
        <p class="mt-4 text-muted-foreground max-w-xl mx-auto">
          Una selección de proyectos que reflejan mi experiencia en el desarrollo de aplicaciones
          web modernas.
        </p>
      </div>

      <!-- Cards de proyectos -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(proyecto, i) in proyectos"
          :key="proyecto.titulo"
          v-animate="{ type: 'fade-up', delay: i * 100 }"
          :class="[
            'flex flex-col bg-background rounded-xl border border-border overflow-hidden transition-all',
            proyecto.estado === 'completado'
              ? 'hover:border-primary/30 hover:shadow-md'
              : 'opacity-75',
          ]"
        >
          <!-- Header de la card -->
          <div class="h-36 bg-primary/5 flex items-center justify-center border-b border-border relative">
            <span class="text-5xl">{{ iconoPorTipo[proyecto.tipo] }}</span>
            <!-- Badge de estado -->
            <span
              v-if="estadoBadge[proyecto.estado]"
              :class="['absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-medium', estadoBadge[proyecto.estado].class]"
            >
              {{ estadoBadge[proyecto.estado].label }}
            </span>
          </div>

          <!-- Contenido -->
          <div class="flex flex-col flex-1 p-6 gap-4">
            <div class="flex items-start justify-between gap-2">
              <h3 class="text-base font-semibold leading-snug">{{ proyecto.titulo }}</h3>
              <span :class="['shrink-0 px-2 py-1 rounded-md text-xs font-medium', tipoBadgeClass[proyecto.tipo]]">
                {{ proyecto.tipo }}
              </span>
            </div>

            <p class="text-sm text-muted-foreground leading-relaxed flex-1">
              {{ proyecto.descripcion }}
            </p>

            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in proyecto.tags"
                :key="tag"
                class="px-2 py-1 rounded-md bg-accent text-accent-foreground text-xs"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Links -->
            <div class="flex gap-3 pt-2 border-t border-border">
              <a
                v-if="proyecto.github"
                :href="proyecto.github"
                class="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </a>
              <span v-else class="text-xs text-muted-foreground/50 italic">Repositorio privado</span>
              <a
                v-if="proyecto.demo"
                :href="proyecto.demo"
                class="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
