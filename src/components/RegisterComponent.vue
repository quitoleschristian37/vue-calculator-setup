<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const loading = ref(false)

const handleRegister = async () => {
  error.value = ''

  if (!fullName.value || !email.value || !password.value || !confirmPassword.value) {
    error.value = 'Please fill in all fields'
    return
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match'
    return
  }

  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters'
    return
  }

  loading.value = true
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))

  const result = userStore.register(email.value, password.value, fullName.value)

  if (result.success) {
    router.push('/login')
  } else {
    error.value = result.message
  }

  loading.value = false
}

const goToLogin = () => {
  router.push('/login')
}
</script>

<template>
  <div class="auth-container">
    <div class="auth-box">
      <h1>Gold & Silver Calculator</h1>
      <h2>Register</h2>

      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label for="fullName">Full Name</label>
          <input
            id="fullName"
            v-model="fullName"
            type="text"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <div class="form-group">
          <label for="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            v-model="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            required
          />
        </div>

        <div v-if="error" class="error-message">{{ error }}</div>

        <button type="submit" :disabled="loading" class="btn btn-primary">
          {{ loading ? 'Registering...' : 'Register' }}
        </button>
      </form>

      <p class="auth-link">
        Already have an account?
        <a href="#" @click.prevent="goToLogin">Login here</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-navy-light) 50%, var(--color-blue) 100%);
  padding: 20px;
  position: relative;
  overflow: hidden;
}

.auth-container::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(45, 122, 61, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.auth-box {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  padding: 50px;
  border-radius: 15px;
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.3),
    0 0 30px rgba(212, 175, 55, 0.2);
  width: 100%;
  max-width: 420px;
  border: 2px solid var(--color-gold);
  position: relative;
  z-index: 1;
}

h1 {
  text-align: center;
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 10px;
  font-size: 28px;
  font-weight: 700;
}

h2 {
  text-align: center;
  color: var(--color-gold);
  margin-bottom: 30px;
  font-size: 22px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 22px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-navy);
  font-weight: 600;
  font-size: 14px;
  letter-spacing: 0.5px;
}

input {
  width: 100%;
  padding: 14px;
  border: 2px solid var(--color-blue);
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
  box-sizing: border-box;
  background: white;
  color: var(--color-navy);
}

input:focus {
  outline: none;
  border-color: var(--color-gold);
  box-shadow: 0 0 12px rgba(212, 175, 55, 0.4);
  background: #fafafa;
}

input::placeholder {
  color: #999;
}

.error-message {
  color: white;
  background: linear-gradient(135deg, var(--color-red) 0%, var(--color-red-light) 100%);
  margin-bottom: 18px;
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  border-left: 4px solid var(--color-gold);
  box-shadow: 0 4px 12px rgba(196, 30, 58, 0.2);
}

.btn {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-primary {
  background: linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%);
  color: var(--color-navy);
  box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(212, 175, 55, 0.5);
  background: linear-gradient(135deg, var(--color-gold-light) 0%, var(--color-gold) 100%);
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.auth-link {
  text-align: center;
  margin-top: 24px;
  color: var(--color-navy);
  font-size: 14px;
}

.auth-link a {
  color: var(--color-blue);
  font-weight: 700;
  text-decoration: none;
}

.auth-link a:hover {
  color: var(--color-gold);
  text-shadow: 0 0 8px rgba(212, 175, 55, 0.4);
}

@media (max-width: 600px) {
  .auth-box {
    padding: 30px 25px;
  }

  h1 {
    font-size: 22px;
  }

  h2 {
    font-size: 18px;
  }
}
</style>
