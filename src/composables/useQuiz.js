import { ref, computed, watch } from 'vue'
import { useStorage } from '@vueuse/core'
import { quizQuestions, regexFacts, levels } from '../data/regexData'

export function useQuiz() {
  const currentQuestion = ref(0)
  const score = ref(0)
  const streak = ref(0)
  const showExplanation = ref(false)
  const quizCompleted = ref(false)
  const selectedAnswer = ref(null)
  const showFact = ref(false)
  const currentFact = ref('')
  const timeLeft = ref(60)
  const timerActive = ref(false)

  const shuffledQuestions = ref([])
  const questionHistory = ref([])

  const shuffleArray = (array) => {
    const arr = [...array]
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]]
    }
    return arr
  }

  const initQuiz = (count = 10, difficulty = null) => {
    let questions = [...quizQuestions]
    if (difficulty !== null) {
      questions = questions.filter(q => q.difficulty === difficulty)
    }
    shuffledQuestions.value = shuffleArray(questions).slice(0, count)
    currentQuestion.value = 0
    score.value = 0
    streak.value = 0
    showExplanation.value = false
    quizCompleted.value = false
    selectedAnswer.value = null
    showFact.value = false
    questionHistory.value = []
  }

  const currentQ = computed(() => shuffledQuestions.value[currentQuestion.value] || null)

  const progress = computed(() => {
    if (shuffledQuestions.value.length === 0) return 0
    return ((currentQuestion.value + 1) / shuffledQuestions.value.length) * 100
  })

  const selectAnswer = (index) => {
    if (showExplanation.value) return
    
    selectedAnswer.value = index
    showExplanation.value = true
    
    const isCorrect = index === currentQ.value.correct
    if (isCorrect) {
      score.value += 10 + (streak.value * 2)
      streak.value++
    } else {
      streak.value = 0
    }
    
    questionHistory.value.push({
      question: currentQ.value,
      selected: index,
      correct: isCorrect
    })
    
    if (Math.random() > 0.5) {
      showFact.value = true
      currentFact.value = regexFacts[Math.floor(Math.random() * regexFacts.length)]
    }
    
    return isCorrect
  }

  const nextQuestion = () => {
    if (currentQuestion.value < shuffledQuestions.value.length - 1) {
      currentQuestion.value++
      showExplanation.value = false
      selectedAnswer.value = null
      showFact.value = false
    } else {
      quizCompleted.value = true
    }
  }

  const startTimer = (seconds = 60) => {
    timeLeft.value = seconds
    timerActive.value = true
    const interval = setInterval(() => {
      timeLeft.value--
      if (timeLeft.value <= 0) {
        clearInterval(interval)
        timerActive.value = false
        quizCompleted.value = true
      }
    }, 1000)
  }

  return {
    currentQuestion,
    score,
    streak,
    showExplanation,
    quizCompleted,
    selectedAnswer,
    showFact,
    currentFact,
    timeLeft,
    timerActive,
    currentQ,
    progress,
    initQuiz,
    selectAnswer,
    nextQuestion,
    startTimer,
  }
}

const userData = (() => {
  const stored = localStorage.getItem('regex-user-data')
  const initialValue = stored ? JSON.parse(stored) : {
    xp: 0,
    totalQuizzes: 0,
    correctAnswers: 0,
    totalAnswers: 0,
    highScore: 0,
    streak: 0,
    lastPlayed: null,
    achievements: [],
  }
  const data = ref(initialValue)
  
  watch(data, (newVal) => {
    localStorage.setItem('regex-user-data', JSON.stringify(newVal))
  }, { deep: true })
  
  return data
})()

export function useUserProgress() {
  const currentLevel = computed(() => {
    for (let i = levels.length - 1; i >= 0; i--) {
      if (userData.value.xp >= levels[i].minXP) {
        return levels[i]
      }
    }
    return levels[0]
  })

  const levelProgress = computed(() => {
    const currentIdx = levels.findIndex(l => l.name === currentLevel.value.name)
    const nextLevel = levels[currentIdx + 1]
    
    if (!nextLevel) return 100
    
    const currentMin = currentLevel.value.minXP
    const nextMin = nextLevel.minXP
    const progress = ((userData.value.xp - currentMin) / (nextMin - currentMin)) * 100
    return Math.min(100, Math.max(0, progress))
  })

  const addXP = (amount) => {
    userData.value.xp += amount
    userData.value.lastPlayed = new Date().toISOString()
  }

  const recordQuiz = (correct, total) => {
    userData.value.totalQuizzes++
    userData.value.totalAnswers += total
    userData.value.correctAnswers += correct
    
    if (correct > userData.value.highScore) {
      userData.value.highScore = correct
    }
    
    addXP(correct * 10)
  }

  const resetProgress = () => {
    userData.value = {
      xp: 0,
      totalQuizzes: 0,
      correctAnswers: 0,
      totalAnswers: 0,
      highScore: 0,
      streak: 0,
      lastPlayed: null,
      achievements: [],
    }
  }

  return {
    userData,
    currentLevel,
    levelProgress,
    addXP,
    recordQuiz,
    resetProgress,
  }
}