<template>
  <div class="min-h-screen flex flex-col">
    <div class="flex-1 flex flex-col items-center justify-center px-4 py-20">
      <div class="text-center max-w-3xl animate-[fade-in_0.5s_ease-out]">
        <div class="mb-6">
          <span class="text-6xl">🔤</span>
        </div>
        
        <h1 class="text-5xl md:text-6xl font-bold mb-6">
          Domina las <span class="gradient-text">Expresiones Regulares</span>
        </h1>
        
        <p class="text-xl text-[var(--color-text-secondary)] mb-8 max-w-2xl mx-auto">
          Aprende, practica y domina regex con nuestro sistema interactivo de aprendizaje. 
          ¡Gana XP y sube de nivel!
        </p>

        <div class="flex flex-wrap justify-center gap-4 mb-12">
          <router-link to="/learn" class="btn btn-primary">
            📚 Comenzar a Aprender
          </router-link>
          <router-link to="/quiz" class="btn btn-secondary">
            🎯 Ir al Quiz
          </router-link>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div class="card group cursor-pointer" @click="$router.push('/learn')">
            <div class="text-3xl mb-2">📖</div>
            <h3 class="font-semibold mb-1">Aprende</h3>
            <p class="text-sm text-[var(--color-text-muted)]">Conceptos básicos y avanzados</p>
          </div>
          
          <div class="card group cursor-pointer" @click="$router.push('/examples')">
            <div class="text-3xl mb-2">⚡</div>
            <h3 class="font-semibold mb-1">Practica</h3>
            <p class="text-sm text-[var(--color-text-muted)]">Playground interactivo</p>
          </div>
          
          <div class="card group cursor-pointer" @click="$router.push('/quiz')">
            <div class="text-3xl mb-2">🏆</div>
            <h3 class="font-semibold mb-1">Desafía</h3>
            <p class="text-sm text-[var(--color-text-muted)]">4 modos de quiz</p>
          </div>
        </div>

        <div class="flex items-center justify-center gap-4 p-4 bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border)]">
          <div class="flex items-center gap-3">
            <span class="text-3xl">{{ currentLevel.icon }}</span>
            <div class="text-left">
              <div class="text-sm text-[var(--color-text-muted)]">Tu nivel actual</div>
              <div class="font-semibold" :style="{ color: currentLevel.color }">
                {{ currentLevel.name }}
              </div>
            </div>
          </div>
          
          <div class="flex-1 mx-4">
            <div class="text-xs text-[var(--color-text-muted)] mb-1">Progreso</div>
            <div class="h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
              <div 
                class="h-full rounded-full transition-all duration-500"
                :style="{ width: levelProgress + '%', background: `linear-gradient(90deg, ${currentLevel.color}, var(--color-accent))` }"
              ></div>
            </div>
          </div>
          
          <div class="text-right">
            <div class="text-2xl font-mono font-bold text-[var(--color-accent)]">{{ userData.xp }}</div>
            <div class="text-xs text-[var(--color-text-muted)]">XP</div>
          </div>
        </div>

        <div class="mt-8 text-sm text-[var(--color-text-muted)]">
          Estadísticas: {{ userData.totalQuizzes }} quizzes completados | 
          {{ userData.correctAnswers }}/{{ userData.totalAnswers }} respuestas correctas
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useUserProgress } from '../composables/useQuiz'

const { userData, currentLevel, levelProgress } = useUserProgress()
</script>