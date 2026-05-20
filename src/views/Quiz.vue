<template>
  <div class="min-h-screen pt-20 px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <template v-if="!activeMode">
        <h1 class="text-3xl font-bold mb-2">Quiz Regex</h1>
        <p class="text-[var(--color-text-secondary)] mb-8">Elige un modo de juego</p>

        <div class="grid md:grid-cols-2 gap-4">
          <div class="card cursor-pointer hover:border-[var(--color-accent)]" @click="startMode('progressive')">
            <div class="text-4xl mb-3">📈</div>
            <h3 class="font-semibold text-lg mb-2">Progressive</h3>
            <p class="text-sm text-[var(--color-text-muted)]">Niveles de dificultad progresiva. Comienza fácil y ve subiendo.</p>
            <div class="mt-4 flex items-center gap-2">
              <span class="text-xs px-2 py-1 bg-[var(--color-accent)]/20 rounded">10 preguntas</span>
              <span class="text-xs px-2 py-1 bg-[var(--color-success)]/20 rounded text-green-400">+XP</span>
            </div>
          </div>

          <div class="card cursor-pointer hover:border-[var(--color-accent)]" @click="startMode('builder')">
            <div class="text-4xl mb-3">🧱</div>
            <h3 class="font-semibold text-lg mb-2">Pattern Builder</h3>
            <p class="text-sm text-[var(--color-text-muted)]">Arrastra componentes para construir la regex correcta.</p>
            <div class="mt-4 flex items-center gap-2">
              <span class="text-xs px-2 py-1 bg-[var(--color-accent)]/20 rounded">5 niveles</span>
              <span class="text-xs px-2 py-1 bg-[var(--color-success)]/20 rounded text-green-400">+XP</span>
            </div>
          </div>

          <div class="card cursor-pointer hover:border-[var(--color-accent)]" @click="startMode('speed')">
            <div class="text-4xl mb-3">⚡</div>
            <h3 class="font-semibold text-lg mb-2">Speed Challenge</h3>
            <p class="text-sm text-[var(--color-text-muted)]">Responde tantas preguntas como puedas en 60 segundos.</p>
            <div class="mt-4 flex items-center gap-2">
              <span class="text-xs px-2 py-1 bg-[var(--color-warning)]/20 rounded text-yellow-400">60s</span>
              <span class="text-xs px-2 py-1 bg-[var(--color-success)]/20 rounded text-green-400">+XP</span>
            </div>
          </div>

          <div class="card cursor-pointer hover:border-[var(--color-accent)]" @click="startMode('fix')">
            <div class="text-4xl mb-3">🔧</div>
            <h3 class="font-semibold text-lg mb-2">Fix Regex</h3>
            <p class="text-sm text-[var(--color-text-muted)]">Las regex están rotas. ¡Encuetra la solución correcta!</p>
            <div class="mt-4 flex items-center gap-2">
              <span class="text-xs px-2 py-1 bg-[var(--color-error)]/20 rounded text-red-400">5 fixing</span>
              <span class="text-xs px-2 py-1 bg-[var(--color-success)]/20 rounded text-green-400">+XP</span>
            </div>
          </div>
        </div>

        <div class="mt-8 p-4 bg-[var(--color-bg-secondary)] rounded-lg border border-[var(--color-border)]">
          <h3 class="font-medium mb-2">📊 Tu Progresso</h3>
          <div class="grid grid-cols-3 gap-4 text-center">
            <div>
              <div class="text-2xl font-bold text-[var(--color-accent)]">{{ userData.highScore }}</div>
              <div class="text-xs text-[var(--color-text-muted)]">Mejor puntuación</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-[var(--color-success)]">{{ userData.totalQuizzes }}</div>
              <div class="text-xs text-[var(--color-text-muted)]">Quizzes jugados</div>
            </div>
            <div>
              <div class="text-2xl font-bold">{{ accuracy }}%</div>
              <div class="text-xs text-[var(--color-text-muted)]">Precisión</div>
            </div>
          </div>
        </div>
      </template>

      <template v-else-if="activeMode === 'progressive'">
        <ProgressiveQuiz @back="activeMode = null" />
      </template>

      <template v-else-if="activeMode === 'builder'">
        <PatternBuilder @back="activeMode = null" />
      </template>

      <template v-else-if="activeMode === 'speed'">
        <SpeedChallenge @back="activeMode = null" />
      </template>

      <template v-else-if="activeMode === 'fix'">
        <FixRegex @back="activeMode = null" />
      </template>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserProgress } from '../composables/useQuiz'
import ProgressiveQuiz from '../components/ProgressiveQuiz.vue'
import PatternBuilder from '../components/PatternBuilder.vue'
import SpeedChallenge from '../components/SpeedChallenge.vue'
import FixRegex from '../components/FixRegex.vue'

const { userData } = useUserProgress()
const activeMode = ref(null)

const accuracy = computed(() => {
  if (userData.value.totalAnswers === 0) return 0
  return Math.round((userData.value.correctAnswers / userData.value.totalAnswers) * 100)
})

const startMode = (mode) => {
  activeMode.value = mode
}
</script>