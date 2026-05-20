<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <button @click="$emit('back')" class="btn btn-secondary">← Salir</button>
      <div class="text-sm">
        <span class="text-[var(--color-text-muted)]">Nivel:</span>
        <span class="text-[var(--color-accent)] font-bold ml-1">{{ currentLevel + 1 }}/5</span>
      </div>
    </div>

    <div v-if="!completed" class="card">
      <div class="text-[var(--color-text-muted)] mb-2">El regex está roto. ¡Encuéntralo!</div>
      <h2 class="text-xl font-semibold mb-4">{{ currentChallenge.description }}</h2>
      
      <div class="mb-4 p-4 bg-[var(--color-bg-tertiary)] rounded-lg">
        <div class="text-sm text-[var(--color-text-muted)] mb-1">Regex incorrecto:</div>
        <div class="font-mono text-xl text-red-400">
          /{{ currentChallenge.broken }}/g
        </div>
      </div>

      <div class="mb-4">
        <div class="text-sm text-[var(--color-text-muted)] mb-2">Opciones correctas:</div>
        <div class="space-y-2">
          <button
            v-for="(option, idx) in options"
            :key="idx"
            @click="selectOption(option)"
            class="w-full text-left p-3 rounded-lg border transition-all font-mono"
            :class="getOptionClass(option)"
          >
            /{{ option }}/g
          </button>
        </div>
      </div>

      <div class="flex gap-4">
        <button @click="showHint" class="btn btn-secondary flex-1">💡 Pista</button>
        <button @click="nextChallenge" class="btn btn-primary flex-1" :disabled="!canContinue">
          {{ currentLevel < challenges.length - 1 ? 'Siguiente →' : 'Completado' }}
        </button>
      </div>

      <div v-if="hintShown" class="mt-4 p-3 bg-[var(--color-warning)]/10 rounded-lg border border-[var(--color-warning)]/30">
        <div class="text-sm">Pista: {{ currentChallenge.hint }}</div>
      </div>

      <div v-if="showResult" class="mt-4 p-4 rounded-lg" :class="isCorrect ? 'bg-green-500/20 border border-green-500' : 'bg-red-500/20 border border-red-500'">
        <div class="font-semibold">{{ isCorrect ? '✓ Correcto!' : '✗ Incorrecto, intenta de nuevo' }}</div>
      </div>
    </div>

    <div v-else class="card text-center">
      <div class="text-6xl mb-4">🔧</div>
      <h2 class="text-2xl font-bold mb-2">¡Regex arreglados!</h2>
      <div class="text-4xl font-bold text-[var(--color-accent)] mb-4">+{{ score }} XP</div>
      <p class="text-[var(--color-text-secondary)] mb-6">
        ¡Has corregido todas las expresiones regulares!
      </p>
      <button @click="restart" class="btn btn-primary">Jugar de nuevo</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserProgress } from '../composables/useQuiz'
import { fixRegexChallenges } from '../data/regexData'

defineEmits(['back'])

const { addXP } = useUserProgress()

const challenges = fixRegexChallenges

const currentLevel = ref(0)
const selectedOption = ref(null)
const showResult = ref(false)
const isCorrect = ref(false)
const completed = ref(false)
const score = ref(0)
const hintShown = ref(false)
const canContinue = ref(false)

const currentChallenge = computed(() => challenges[currentLevel.value])

const options = computed(() => {
  return [
    currentChallenge.value.solution,
    currentChallenge.value.broken.replace(/\?/g, '*').replace(/a/g, 'b'),
    currentChallenge.value.solution + 'a',
    currentChallenge.value.solution.replace('\\d', '\\w'),
  ].sort(() => Math.random() - 0.5)
})

const getOptionClass = (option) => {
  if (!showResult.value) {
    return 'border-[var(--color-border)] hover:bg-[var(--color-bg-tertiary)] hover:border-[var(--color-accent)]'
  }
  
  if (option === currentChallenge.value.solution) {
    return 'border-green-500 bg-green-500/20'
  }
  
  if (option === selectedOption.value && option !== currentChallenge.value.solution) {
    return 'border-red-500 bg-red-500/20'
  }
  
  return 'border-[var(--color-border)] opacity-50'
}

const selectOption = (option) => {
  selectedOption.value = option
  showResult.value = true
  isCorrect.value = option === currentChallenge.value.solution
  
  if (isCorrect.value) {
    score.value += 25
    addXP(25)
    canContinue.value = true
  } else {
    canContinue.value = false
  }
}

const showHint = () => {
  hintShown.value = true
}

const nextChallenge = () => {
  if (!canContinue.value) return
  
  if (currentLevel.value < challenges.length - 1) {
    currentLevel.value++
    selectedOption.value = null
    showResult.value = false
    isCorrect.value = false
    hintShown.value = false
    canContinue.value = false
  } else {
    completed.value = true
  }
}

const restart = () => {
  currentLevel.value = 0
  selectedOption.value = null
  showResult.value = false
  isCorrect.value = false
  completed.value = false
  score.value = 0
  hintShown.value = false
  canContinue.value = false
}
</script>