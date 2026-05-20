<template>
  <div class="min-h-screen pt-20 px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-2">Playground Regex</h1>
      <p class="text-[var(--color-text-secondary)] mb-8">Prueba tus regex con inputs en tiempo real</p>

      <div class="grid gap-6">
        <div class="card">
          <label class="block text-sm font-medium mb-2">Patrón Regex</label>
          <div class="relative">
            <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">/</span>
            <input 
              v-model="pattern" 
              type="text" 
              class="input pl-8 pr-16 text-lg"
              placeholder="Escribe tu regex..."
            />
            <span class="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">/g</span>
          </div>
        </div>

        <div class="card">
          <label class="block text-sm font-medium mb-2">Texto de prueba</label>
          <textarea 
            v-model="testString"
            class="input min-h-[120px] resize-y"
            placeholder="Escribe el texto a probar..."
          ></textarea>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div class="card">
            <div class="flex items-center justify-between mb-3">
              <span class="font-medium">Resultados</span>
              <span 
                class="text-sm px-2 py-1 rounded"
                :class="isValid ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'"
              >
                {{ isValid ? 'Válido' : 'Inválido' }}
              </span>
            </div>
            
            <div v-if="matches.length > 0" class="space-y-2">
              <div 
                v-for="(match, idx) in matches" 
                :key="idx"
                class="flex items-center gap-2 p-2 bg-[var(--color-bg-tertiary)] rounded"
              >
                <span class="text-sm text-[var(--color-text-muted)]">Match {{ idx + 1 }}:</span>
                <code class="text-[var(--color-accent)]">{{ match }}</code>
                <span class="text-xs text-[var(--color-text-muted)]">({{ match.index }})</span>
              </div>
            </div>
            <div v-else class="text-[var(--color-text-muted)] text-sm">
              No hay coincidencias
            </div>
          </div>

          <div class="card">
            <div class="font-medium mb-3">Vista previa</div>
            <div class="font-mono text-sm whitespace-pre-wrap break-all">
              <span 
                v-for="(part, idx) in highlightedText" 
                :key="idx"
                :class="part.isMatch ? 'bg-[var(--color-accent)]/40 text-[var(--color-accent-light)]' : ''"
              >{{ part.text }}</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex items-center justify-between mb-3">
            <span class="font-medium">Strings de prueba rápidos</span>
          </div>
          <div class="flex flex-wrap gap-2">
            <button 
              v-for="test in testStrings"
              :key="test"
              @click="testString = test"
              class="px-3 py-1.5 text-sm bg-[var(--color-bg-tertiary)] rounded-lg hover:bg-[var(--color-accent)]/20 transition-colors"
            >
              {{ test.length > 20 ? test.slice(0, 20) + '...' : test }}
            </button>
          </div>
        </div>

        <div class="card">
          <div class="font-medium mb-3">Regex comúnes</div>
          <div class="grid md:grid-cols-2 gap-3">
            <button 
              v-for="common in commonRegex"
              :key="common.pattern"
              @click="pattern = common.pattern"
              class="text-left p-3 bg-[var(--color-bg-tertiary)] rounded-lg hover:bg-[var(--color-accent)]/20 transition-colors"
            >
              <div class="font-mono text-[var(--color-accent)] text-sm">{{ common.pattern }}</div>
              <div class="text-xs text-[var(--color-text-muted)] mt-1">{{ common.description }}</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { testStrings } from '../data/regexData'

const pattern = ref('')
const testString = ref('El regex 123 es muy útil456 para procesar789 texto')

const isValid = computed(() => {
  try {
    new RegExp(pattern.value)
    return true
  } catch {
    return false
  }
})

const matches = computed(() => {
  if (!pattern.value || !testString.value) return []
  try {
    const regex = new RegExp(pattern.value, 'g')
    const results = []
    let match
    while ((match = regex.exec(testString.value)) !== null) {
      results.push(match[0])
    }
    return results
  } catch {
    return []
  }
})

const highlightedText = computed(() => {
  if (!pattern.value || !testString.value || !isValid.value) {
    return [{ text: testString.value, isMatch: false }]
  }
  
  try {
    const regex = new RegExp(pattern.value, 'g')
    const parts = []
    let lastIndex = 0
    let match
    
    while ((match = regex.exec(testString.value)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ text: testString.value.slice(lastIndex, match.index), isMatch: false })
      }
      parts.push({ text: match[0], isMatch: true })
      lastIndex = match.index + match[0].length
    }
    
    if (lastIndex < testString.value.length) {
      parts.push({ text: testString.value.slice(lastIndex), isMatch: false })
    }
    
    return parts.length > 0 ? parts : [{ text: testString.value, isMatch: false }]
  } catch {
    return [{ text: testString.value, isMatch: false }]
  }
})

const commonRegex = [
  { pattern: '\\d+', description: 'Uno o más dígitos' },
  { pattern: '\\w+', description: 'Una o más palabras' },
  { pattern: '[a-zA-Z]+', description: 'Solo letras' },
  { pattern: '\\s+', description: 'Espacios en blanco' },
  { pattern: '^[a-z]+$', description: 'Solo letras minúsculas' },
  { pattern: '\\b\\w+\\b', description: 'Palabras completas' },
]
</script>