<script setup>
import { ref } from 'vue'
import emailjs from '@emailjs/browser'
import { perfil } from '../data/content'

const form = ref({ nombre: '', email: '', mensaje: '' })
const enviado = ref(false)
const enviando = ref(false)
const error = ref(false)

async function enviarFormulario() {
  enviando.value = true
  error.value = false
  try {
    await emailjs.send(
      'service_a3nngga',
      'template_q7jl9uf',
      {
        name: form.value.nombre,
        email: form.value.email,
        message: form.value.mensaje,
      },
      'nHY4e1bF4RmliKtxu',
    )
    enviado.value = true
    form.value = { nombre: '', email: '', mensaje: '' }
  } catch {
    error.value = true
  } finally {
    enviando.value = false
  }
}
</script>

<template>
  <section id="contacto" class="py-24">
    <div class="max-w-6xl mx-auto px-6">
      <!-- Encabezado -->
      <div v-animate="'fade-up'" class="text-center mb-16">
        <span class="text-sm font-medium text-muted-foreground tracking-widest uppercase">Trabajemos juntos</span>
        <h2 class="mt-2 text-3xl md:text-4xl font-bold">Contacto</h2>
        <p class="mt-4 text-muted-foreground max-w-xl mx-auto">
          ¿Tienes un proyecto en mente? Cuéntame de qué se trata y te respondo a la brevedad.
        </p>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-start max-w-4xl mx-auto">
        <!-- Info de contacto -->
        <div v-animate="'fade-right'" class="flex flex-col gap-8">
          <div>
            <h3 class="font-semibold text-lg mb-4">Hablemos</h3>
            <p class="text-muted-foreground text-sm leading-relaxed">
              Estoy disponible para proyectos freelance, consultoría técnica o cualquier colaboración.
              No dudes en escribirme.
            </p>
          </div>

          <div class="flex flex-col gap-4">
            <a :href="`mailto:${perfil.email}`" class="flex items-center gap-3 group">
              <div class="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p class="text-xs text-muted-foreground">Email</p>
                <p class="text-sm font-medium group-hover:text-primary transition-colors">{{ perfil.email }}</p>
              </div>
            </a>

            <a :href="perfil.linkedin" target="_blank" rel="noopener" class="flex items-center gap-3 group">
              <div class="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div>
                <p class="text-xs text-muted-foreground">LinkedIn</p>
                <p class="text-sm font-medium group-hover:text-primary transition-colors">{{ perfil.linkedin.replace('https://', '') }}</p>
              </div>
            </a>

            <a :href="perfil.github" target="_blank" rel="noopener" class="flex items-center gap-3 group">
              <div class="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </div>
              <div>
                <p class="text-xs text-muted-foreground">GitHub</p>
                <p class="text-sm font-medium group-hover:text-primary transition-colors">{{ perfil.github.replace('https://', '') }}</p>
              </div>
            </a>
          </div>
        </div>

        <!-- Formulario -->
        <div v-animate="{ type: 'fade-left', delay: 100 }" class="bg-background rounded-xl border border-border p-6">
          <div v-if="enviado" class="flex flex-col items-center justify-center py-8 gap-3 text-center">
            <div class="text-4xl">✅</div>
            <h3 class="font-semibold">¡Mensaje enviado!</h3>
            <p class="text-sm text-muted-foreground">Te responderé a la brevedad. Gracias por contactarme.</p>
            <button
              @click="enviado = false"
              class="mt-2 text-sm text-primary hover:underline"
            >
              Enviar otro mensaje
            </button>
          </div>

          <form v-else @submit.prevent="enviarFormulario" class="flex flex-col gap-5">
            <div class="flex flex-col gap-1.5">
              <label for="nombre" class="text-sm font-medium">Nombre</label>
              <input
                id="nombre"
                v-model="form.nombre"
                type="text"
                required
                placeholder="Tu nombre"
                class="w-full px-3 py-2 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label for="email" class="text-sm font-medium">Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                placeholder="tu@email.com"
                class="w-full px-3 py-2 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label for="mensaje" class="text-sm font-medium">Mensaje</label>
              <textarea
                id="mensaje"
                v-model="form.mensaje"
                required
                rows="5"
                placeholder="Cuéntame sobre tu proyecto..."
                class="w-full px-3 py-2 rounded-md border border-input bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow resize-none"
              ></textarea>
            </div>

            <p v-if="error" class="text-sm text-red-500 text-center">
              Hubo un error al enviar. Intenta de nuevo o escríbeme directamente.
            </p>

            <button
              type="submit"
              :disabled="enviando"
              class="w-full px-4 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-60"
            >
              {{ enviando ? 'Enviando...' : 'Enviar mensaje' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
