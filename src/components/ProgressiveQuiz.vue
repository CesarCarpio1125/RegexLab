<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <button @click="$emit('back')" class="btn btn-secondary">← Salir</button>
      <div class="flex items-center gap-4">
        <div class="text-sm">
          <span class="text-[var(--color-text-muted)]">Racha:</span>
          <span class="text-[var(--color-warning)] font-bold ml-1">{{ streak }}</span>
        </div>
        <div class="text-sm">
          <span class="text-[var(--color-text-muted)]">Puntos:</span>
          <span class="text-[var(--color-accent)] font-bold ml-1">{{ score }}</span>
        </div>
      </div>
    </div>

    <div class="mb-6">
      <div class="h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
        <div 
          class="h-full bg-gradient-to-r from-[var(--color-accent-dark)] to-[var(--color-accent)] transition-all duration-300"
          :style="{ width: progress + '%' }"
        ></div>
      </div>
      <div class="text-xs text-[var(--color-text-muted)] mt-1 text-right">
        {{ currentQuestion + 1 }} / {{ questions.length }}
      </div>
    </div>

    <div v-if="!quizCompleted" class="card">
      <div class="text-sm text-[var(--color-accent)] mb-2">
        Nivel {{ currentQ?.difficulty || 1 }}
      </div>
      <h2 class="text-xl font-semibold mb-6">{{ currentQ?.question }}</h2>

      <div class="space-y-3">
        <button
          v-for="(option, idx) in currentQ?.options"
          :key="idx"
          @click="handleSelectAnswer(idx)"
          class="w-full text-left p-4 rounded-lg border transition-all"
          :class="getOptionClass(idx)"
          :disabled="showExplanation"
        >
          <span class="font-mono">{{ option }}</span>
        </button>
      </div>

      <div v-if="showExplanation" class="mt-6 p-4 bg-[var(--color-bg-tertiary)] rounded-lg">
        <div class="flex items-center gap-2 mb-2">
          <span :class="selectedAnswer === currentQ?.correct ? 'text-green-400' : 'text-red-400'">
            {{ selectedAnswer === currentQ?.correct ? '✓ Correcto!' : '✗ Incorrecto' }}
          </span>
        </div>
        <p class="text-sm text-[var(--color-text-secondary)]">{{ currentQ?.explanation }}</p>
      </div>

      <div v-if="showFact" class="mt-4 p-3 bg-[var(--color-accent)]/10 rounded-lg border border-[var(--color-accent)]/30">
        <div class="text-xs text-[var(--color-accent)] mb-1">💡 ¿Sabías que?</div>
        <p class="text-sm">{{ currentFact }}</p>
      </div>

      <button 
        v-if="showExplanation"
        @click="nextQuestion"
        class="mt-6 btn btn-primary w-full"
      >
        {{ currentQuestion < questions.length - 1 ? 'Siguiente →' : 'Ver resultados' }}
      </button>
    </div>

    <div v-else class="card text-center">
      <div class="text-6xl mb-4">🎉</div>
      <h2 class="text-2xl font-bold mb-2">Quiz Completado!</h2>
      <div class="text-4xl font-bold text-[var(--color-accent)] mb-4">{{ score }} pts</div>
      <p class="text-[var(--color-text-secondary)] mb-6">
        Respondiste correctamente {{ correctCount }} de {{ questions.length }} preguntas
      </p>
      <div class="flex gap-4 justify-center">
        <button @click="restart" class="btn btn-primary">Jugar de nuevo</button>
        <button @click="$emit('back')" class="btn btn-secondary">Volver</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useQuiz, useUserProgress } from '../composables/useQuiz'
import { quizQuestions, regexFacts } from '../data/regexData'

defineEmits(['back'])

const {
  currentQuestion,
  score,
  streak,
  showExplanation,
  quizCompleted,
  selectedAnswer,
  showFact,
  currentQ,
  progress,
  initQuiz,
  selectAnswer,
  nextQuestion,
} = useQuiz()

const { recordQuiz } = useUserProgress()

const questions = ref([])
const currentFact = ref('')
const correctCount = ref(0)

onMounted(() => {
  questions.value = [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 10)
  initQuiz()
})

const getOptionClass = (idx) => {
  if (!showExplanation.value) {
    return 'border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)]'
  }
  
  if (idx === currentQ.value?.correct) {
    return 'border-green-500 bg-green-500/20'
  }
  
  if (idx === selectedAnswer.value && idx !== currentQ.value?.correct) {
    return 'border-red-500 bg-red-500/20'
  }
  
  return 'border-[var(--color-border)] opacity-50'
}

const handleSelectAnswer = (idx) => {
  const isCorrect = selectAnswer(idx)
  if (isCorrect) {
    correctCount.value++
  }
  
  if (Math.random() > 0.5) {
    currentFact.value = regexFacts[Math.floor(Math.random() * regexFacts.length)]
  }
}

const restart = () => {
  correctCount.value = 0
  initQuiz()
}
</script>