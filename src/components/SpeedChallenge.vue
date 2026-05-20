<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <button @click="$emit('back')" class="btn btn-secondary">← Salir</button>
      <div class="flex items-center gap-4">
        <div class="text-2xl font-bold text-[var(--color-warning)]">
          ⏱️ {{ timeLeft }}s
        </div>
        <div class="text-sm">
          <span class="text-[var(--color-text-muted)]">Puntos:</span>
          <span class="text-[var(--color-accent)] font-bold ml-1">{{ score }}</span>
        </div>
      </div>
    </div>

    <div v-if="!quizCompleted" class="card">
      <div class="text-sm text-[var(--color-accent)] mb-2">
        Pregunta {{ questionCount }}
      </div>
      <h2 class="text-xl font-semibold mb-6">{{ currentQ?.question }}</h2>

      <div class="space-y-3">
        <button
          v-for="(option, idx) in currentQ?.options"
          :key="idx"
          @click="selectAnswer(idx)"
          class="w-full text-left p-4 rounded-lg border transition-all"
          :class="getOptionClass(idx)"
          :disabled="showExplanation"
        >
          <span class="font-mono">{{ option }}</span>
        </button>
      </div>

      <button 
        v-if="showExplanation"
        @click="nextQuestion"
        class="mt-6 btn btn-primary w-full"
      >
        Siguiente →
      </button>
    </div>

    <div v-else class="card text-center">
      <div class="text-6xl mb-4">⏰</div>
      <h2 class="text-2xl font-bold mb-2">Tiempo completado!</h2>
      <div class="text-4xl font-bold text-[var(--color-accent)] mb-4">{{ score }} pts</div>
      <p class="text-[var(--color-text-secondary)] mb-6">
        Respondiste {{ questionCount - 1 }} preguntas
      </p>
      <div class="flex gap-4 justify-center">
        <button @click="restart" class="btn btn-primary">Jugar de nuevo</button>
        <button @click="$emit('back')" class="btn btn-secondary">Volver</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useUserProgress } from '../composables/useQuiz'
import { quizQuestions } from '../data/regexData'

defineEmits(['back'])

const { addXP } = useUserProgress()

const questions = ref([])
const currentQuestion = ref(0)
const score = ref(0)
const timeLeft = ref(60)
const showExplanation = ref(false)
const selectedAnswer = ref(null)
const quizCompleted = ref(false)
const questionCount = ref(1)
const timer = ref(null)

const currentQ = computed(() => questions.value[currentQuestion.value])

onMounted(() => {
  questions.value = [...quizQuestions].sort(() => Math.random() - 0.5)
  startTimer()
})

onUnmounted(() => {
  if (timer.value) clearInterval(timer.value)
})

const startTimer = () => {
  timer.value = setInterval(() => {
    timeLeft.value--
    if (timeLeft.value <= 0) {
      clearInterval(timer.value)
      quizCompleted.value = true
      addXP(score.value)
    }
  }, 1000)
}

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

const selectAnswer = (idx) => {
  if (showExplanation.value) return
  
  selectedAnswer.value = idx
  showExplanation.value = true
  
  if (idx === currentQ.value?.correct) {
    score.value += 10
  }
}

const nextQuestion = () => {
  if (currentQuestion.value < questions.value.length - 1) {
    currentQuestion.value++
    questionCount.value++
    showExplanation.value = false
    selectedAnswer.value = null
  } else {
    questions.value = [...quizQuestions].sort(() => Math.random() - 0.5)
    currentQuestion.value = 0
    questionCount.value++
    showExplanation.value = false
    selectedAnswer.value = null
  }
}

const restart = () => {
  score.value = 0
  timeLeft.value = 60
  currentQuestion.value = 0
  questionCount.value = 1
  showExplanation.value = false
  selectedAnswer.value = null
  quizCompleted.value = false
  questions.value = [...quizQuestions].sort(() => Math.random() - 0.5)
  
  if (timer.value) clearInterval(timer.value)
  startTimer()
}
</script>