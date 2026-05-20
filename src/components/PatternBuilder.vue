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
      <div class="text-[var(--color-text-muted)] mb-2">Construye un regex que coincida con:</div>
      <h2 class="text-xl font-semibold mb-4">{{ currentChallenge.description }}</h2>
      
      <div class="mb-4 p-4 bg-[var(--color-bg-tertiary)] rounded-lg">
        <div class="text-sm text-[var(--color-text-muted)] mb-1">Tu regex:</div>
        <div class="font-mono text-xl text-[var(--color-accent)]">
          /{{ userPattern || '...' }}/g
        </div>
      </div>

      <div class="mb-6">
        <div class="text-sm text-[var(--color-text-muted)] mb-2">Arrastra los componentes:</div>
        <div class="flex flex-wrap gap-2 mb-3">
          <button
            v-for="comp in availableComponents"
            :key="comp.id"
            draggable="true"
            @dragstart="dragStart($event, comp)"
            class="px-3 py-2 bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] rounded-lg hover:border-[var(--color-accent)] transition-colors text-sm font-mono"
          >
            {{ comp.label }}
          </button>
        </div>
      </div>

      <div 
        @dragover.prevent
        @drop="onDrop"
        class="min-h-[80px] p-4 bg-[var(--color-bg-tertiary)] rounded-lg border-2 border-dashed border-[var(--color-border)] mb-6 flex flex-wrap gap-2"
      >
        <span v-if="selectedComponents.length === 0" class="text-[var(--color-text-muted)] text-sm">
          Arrastra componentes aquí
        </span>
        <span
          v-for="(comp, idx) in selectedComponents"
          :key="idx"
          class="inline-flex items-center gap-1 px-2 py-1 bg-[var(--color-accent)]/20 text-[var(--color-accent)] rounded text-sm font-mono"
        >
          {{ comp.label }}
          <button @click="removeComponent(idx)" class="ml-1 text-[var(--color-text-muted)] hover:text-red-400">×</button>
        </span>
      </div>

      <div class="flex gap-4">
        <button @click="checkAnswer" class="btn btn-primary flex-1">Verificar</button>
        <button @click="clearPattern" class="btn btn-secondary">Limpiar</button>
      </div>

      <div v-if="showResult" class="mt-4 p-4 rounded-lg" :class="isCorrect ? 'bg-green-500/20 border border-green-500' : 'bg-red-500/20 border border-red-500'">
        <div class="font-semibold mb-1">{{ isCorrect ? '✓ Correcto!' : '✗ Incorrecto' }}</div>
        <div v-if="!isCorrect" class="text-sm text-[var(--color-text-muted)]">
          Pista: {{ currentChallenge.hint }}
        </div>
      </div>
    </div>

    <div v-else class="card text-center">
      <div class="text-6xl mb-4">🏆</div>
      <h2 class="text-2xl font-bold mb-2">Nivel Completado!</h2>
      <div class="text-4xl font-bold text-[var(--color-accent)] mb-4">+{{ score }} XP</div>
      <p class="text-[var(--color-text-secondary)] mb-6">
        Completaste todos los niveles del Pattern Builder
      </p>
      <button @click="restart" class="btn btn-primary">Jugar de nuevo</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useUserProgress } from '../composables/useQuiz'
import { patternBuilderComponents } from '../data/regexData'

defineEmits(['back'])

const { addXP } = useUserProgress()

const challenges = [
  { description: 'Tres dígitos', solution: '\\d{3}', hint: 'Usa \\d para dígito y {3} para 3 veces' },
  { description: 'Una palabra de 4 letras', solution: '\\w{4}', hint: 'Usa \\w para palabra y {4} para 4 caracteres' },
  { description: 'Correo electrónico simple', solution: '.+@.+', hint: 'Usa .+ para cualquier字符 antes y después del @' },
  { description: 'Palabra que termina en "ing"', solution: '\\w+ing', hint: 'Usa \\w+ para uno o más caracteres + "ing"' },
  { description: 'Número de teléfono (3 dígitos)', solution: '\\d{3}', hint: 'Simple: 3 dígitos' },
]

const currentLevel = ref(0)
const selectedComponents = ref([])
const availableComponents = ref([...patternBuilderComponents])
const showResult = ref(false)
const isCorrect = ref(false)
const completed = ref(false)
const score = ref(0)

const userPattern = computed(() => {
  return selectedComponents.value.map(c => c.pattern).join('')
})

const currentChallenge = computed(() => challenges[currentLevel.value])

const dragStart = (event, component) => {
  event.dataTransfer.setData('component', JSON.stringify(component))
}

const onDrop = (event) => {
  const component = JSON.parse(event.dataTransfer.getData('component'))
  selectedComponents.value.push(component)
}

const removeComponent = (idx) => {
  selectedComponents.value.splice(idx, 1)
  showResult.value = false
}

const checkAnswer = () => {
  const pattern = userPattern.value
  const solution = currentChallenge.value.solution
  
  try {
    const regex = new RegExp(pattern)
    const testStr = currentChallenge.value.description
    isCorrect.value = pattern === solution
    
    if (isCorrect.value) {
      score.value += 20
      addXP(20)
      
      setTimeout(() => {
        if (currentLevel.value < challenges.length - 1) {
          currentLevel.value++
          selectedComponents.value = []
          showResult.value = false
        } else {
          completed.value = true
        }
      }, 1500)
    }
  } catch {
    isCorrect.value = false
  }
  
  showResult.value = true
}

const clearPattern = () => {
  selectedComponents.value = []
  showResult.value = false
}

const restart = () => {
  currentLevel.value = 0
  selectedComponents.value = []
  showResult.value = false
  completed.value = false
  score.value = 0
}
</script>