<template>
  <div class="min-h-screen pt-20 px-4 py-8">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-2">Aprende Regex</h1>
      <p class="text-[var(--color-text-secondary)] mb-8">Explora los conceptos fundamentales de las expresiones regulares</p>

      <div class="grid gap-4 mb-8">
        <div 
          v-for="topic in learnTopics" 
          :key="topic.id"
          class="card cursor-pointer"
          :class="{ 'border-[var(--color-accent)]': selectedTopic?.id === topic.id }"
          @click="selectedTopic = topic"
        >
          <div class="flex items-center gap-4">
            <span class="text-3xl">{{ topic.icon }}</span>
            <div class="flex-1">
              <h3 class="font-semibold text-lg">{{ topic.title }}</h3>
              <p class="text-[var(--color-text-muted)] text-sm">{{ topic.description }}</p>
            </div>
            <span class="text-[var(--color-text-muted)]">→</span>
          </div>
        </div>
      </div>

      <div v-if="selectedTopic" class="card animate-[fade-in_0.3s_ease-out]">
        <div class="flex items-center gap-3 mb-6">
          <span class="text-3xl">{{ selectedTopic.icon }}</span>
          <h2 class="text-2xl font-bold">{{ selectedTopic.title }}</h2>
        </div>

        <div class="prose prose-invert max-w-none mb-6">
          <pre class="text-sm whitespace-pre-wrap font-mono text-[var(--color-text-primary)] bg-[var(--color-bg-tertiary)] p-4 rounded-lg overflow-x-auto">{{ selectedTopic.content }}</pre>
        </div>

        <div class="border-t border-[var(--color-border)] pt-6">
          <h3 class="font-semibold mb-4">🎯 Ejemplos interactivos</h3>
          <div class="grid gap-4">
            <div 
              v-for="(ex, idx) in selectedTopic.examples" 
              :key="idx"
              class="p-4 bg-[var(--color-bg-tertiary)] rounded-lg"
            >
              <div class="flex items-center gap-4 mb-3">
                <div class="flex-1">
                  <div class="text-sm text-[var(--color-text-muted)] mb-1">Pattern</div>
                  <code class="text-[var(--color-accent)]">{{ ex.pattern }}</code>
                </div>
                <div class="flex-1">
                  <div class="text-sm text-[var(--color-text-muted)] mb-1">Test</div>
                  <code class="text-[var(--color-text-secondary)]">{{ ex.test }}</code>
                </div>
              </div>
              <div>
                <div class="text-sm text-[var(--color-text-muted)] mb-1">Matches</div>
                <div class="flex flex-wrap gap-2">
                  <span 
                    v-for="m in ex.matches" 
                    :key="m"
                    class="px-2 py-1 bg-[var(--color-accent)]/20 text-[var(--color-accent)] rounded text-sm font-mono"
                  >
                    {{ m }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          @click="selectedTopic = null"
          class="mt-6 btn btn-secondary"
        >
          ← Volver a temas
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { learnTopics } from '../data/regexData'

const selectedTopic = ref(null)
</script>