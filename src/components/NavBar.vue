<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-[var(--color-bg-primary)]/90 backdrop-blur-md border-b border-[var(--color-border)]">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 text-xl font-bold">
        <span class="text-2xl">🔤</span>
        <span class="gradient-text">RegexLab</span>
      </router-link>
      
      <div class="flex items-center gap-1">
        <router-link 
          v-for="link in navLinks" 
          :key="link.path"
          :to="link.path"
          class="nav-link"
          :class="{ 'active': $route.path === link.path }"
        >
          {{ link.label }}
        </router-link>
      </div>

      <div class="flex items-center gap-3">
        <div v-if="showXP" class="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-accent)]/20 rounded-full">
          <span>{{ currentLevel.icon }}</span>
          <span class="text-sm font-mono">{{ userData.xp }} XP</span>
          <span class="text-xs text-[var(--color-text-muted)]">({{ currentLevel.name }})</span>
        </div>
        
        <button 
          @click="toggleTheme"
          class="p-2 rounded-lg hover:bg-[var(--color-bg-tertiary)] transition-colors"
        >
          {{ isDark ? '☀️' : '🌙' }}
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '../composables/useTheme'
import { useUserProgress } from '../composables/useQuiz'

const route = useRoute()
const { isDark, toggleTheme } = useTheme()
const { userData, currentLevel } = useUserProgress()

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/learn', label: 'Aprender' },
  { path: '/examples', label: 'Ejemplos' },
  { path: '/quiz', label: 'Quiz' },
]

const showXP = computed(() => route.path === '/' || route.path.startsWith('/quiz'))
</script>