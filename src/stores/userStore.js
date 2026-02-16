import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const currentUser = ref(null)
  const users = ref([]) // In a real app, this would be a backend database
  const isAuthenticated = computed(() => currentUser.value !== null)

  // Register a new user
  function register(email, password, fullName) {
    const userExists = users.value.some(user => user.email === email)
    if (userExists) {
      return { success: false, message: 'User already exists' }
    }

    const newUser = {
      id: Date.now().toString(),
      email,
      password, // In production, this should be hashed
      fullName,
      createdAt: new Date(),
      calculations: []
    }

    users.value.push(newUser)
    return { success: true, message: 'Registration successful' }
  }

  // Login user
  function login(email, password) {
    const user = users.value.find(u => u.email === email && u.password === password)
    if (user) {
      currentUser.value = {
        id: user.id,
        email: user.email,
        fullName: user.fullName,
      }
      return { success: true, message: 'Login successful' }
    }
    return { success: false, message: 'Invalid email or password' }
  }

  // Logout user
  function logout() {
    currentUser.value = null
  }

  // Save calculation to user's history
  function saveCalculation(type, data) {
    if (!currentUser.value) return

    const userIndex = users.value.findIndex(u => u.id === currentUser.value.id)
    if (userIndex !== -1) {
      users.value[userIndex].calculations.push({
        id: Date.now().toString(),
        type, // 'gold' or 'silver'
        ...data,
        savedAt: new Date()
      })
    }
  }

  // Get user's calculation history
  function getCalculationHistory() {
    if (!currentUser.value) return []
    const user = users.value.find(u => u.id === currentUser.value.id)
    return user ? user.calculations : []
  }

  return {
    currentUser,
    isAuthenticated,
    register,
    login,
    logout,
    saveCalculation,
    getCalculationHistory
  }
})
