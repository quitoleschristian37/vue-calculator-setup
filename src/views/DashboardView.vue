<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import GoldCalculator from '../components/GoldCalculator.vue'
import SilverCalculator from '../components/SilverCalculator.vue'

const router = useRouter()
const userStore = useUserStore()

const activeTab = ref('gold')
const showHistory = ref(false)

const calculationHistory = userStore.getCalculationHistory()

const logout = () => {
  userStore.logout()
  router.push('/login')
}

const getCalculationLabel = (type) => {
  return type.charAt(0).toUpperCase() + type.slice(1)
}

const deleteCalculation = (id) => {
  // Find and delete calculation
  const userIndex = userStore.users.findIndex(u => u.id === userStore.currentUser.id)
  if (userIndex !== -1) {
    userStore.users[userIndex].calculations = userStore.users[userIndex].calculations.filter(
      calc => calc.id !== id
    )
  }
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<template>
  <div class="dashboard-container">
    <!-- Header -->
    <header class="dashboard-header">
      <div class="header-content">
        <div class="logo-section">
          <h1>💎 Gold & Silver Calculator</h1>
          <p>Philippine Market Pricing System</p>
        </div>
        <div class="user-section">
          <span class="welcome-text">Welcome, {{ userStore.currentUser.fullName }}</span>
          <button @click="logout" class="btn btn-logout">Logout</button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <div class="dashboard-content">
      <!-- Tab Navigation -->
      <div class="tab-navigation">
        <button
          @click="activeTab = 'gold'"
          :class="['tab-btn', { active: activeTab === 'gold' }]"
        >
          🏆 Gold Calculator
        </button>
        <button
          @click="activeTab = 'silver'"
          :class="['tab-btn', { active: activeTab === 'silver' }]"
        >
          🔗 Silver Calculator
        </button>
        <button
          @click="showHistory = !showHistory"
          :class="['tab-btn', { active: showHistory }]"
        >
          📋 History ({{ calculationHistory.length }})
        </button>
      </div>

      <!-- Calculator Views -->
      <div class="calculator-wrapper">
        <transition name="fade" mode="out-in">
          <GoldCalculator v-if="activeTab === 'gold' && !showHistory" key="gold" />
          <SilverCalculator v-else-if="activeTab === 'silver' && !showHistory" key="silver" />
        </transition>

        <!-- History View -->
        <div v-if="showHistory" class="history-container">
          <div class="history-card">
            <h2>Calculation History</h2>

            <div v-if="calculationHistory.length === 0" class="no-history">
              <p>No calculations saved yet. Start calculating!</p>
            </div>

            <div v-else class="history-list">
              <div
                v-for="calculation in calculationHistory"
                :key="calculation.id"
                class="history-item"
              >
                <div class="history-header">
                  <span class="history-type">{{ getCalculationLabel(calculation.type) }}</span>
                  <span class="history-date">{{ formatDate(calculation.savedAt) }}</span>
                </div>

                <div class="history-details">
                  <div class="detail-row">
                    <span class="detail-label">Purity:</span>
                    <span class="detail-value">{{ calculation.purity }}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">Weight:</span>
                    <span class="detail-value">{{ calculation.grams }}g</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">Design Cost:</span>
                    <span class="detail-value">₱{{ calculation.designCost.toFixed(2) }}</span>
                  </div>
                  <div class="detail-row final">
                    <span class="detail-label">Final Value:</span>
                    <span class="detail-value">₱{{ calculation.result.finalValue.toFixed(2) }}</span>
                  </div>
                </div>

                <button
                  @click="deleteCalculation(calculation.id)"
                  class="btn-delete"
                  title="Delete this calculation"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="dashboard-footer">
      <p>Gold & Silver Calculator • Built for Philippine Jewelry Market</p>
    </footer>
  </div>
</template>

<style scoped>
.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(135deg, var(--color-navy) 0%, #1a3a52 100%);
  display: flex;
  flex-direction: column;
}

.dashboard-header {
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  color: white;
  padding: 25px 20px;
  box-shadow: 0 10px 30px rgba(10, 25, 41, 0.3), 0 0 30px rgba(212, 175, 55, 0.15);
  border-bottom: 3px solid var(--color-gold);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

.logo-section h1 {
  margin: 0;
  font-size: 32px;
  font-weight: 700;
  background: linear-gradient(135deg, white 0%, #f0e6d2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo-section p {
  margin: 5px 0 0 0;
  font-size: 13px;
  opacity: 0.85;
  font-weight: 500;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 15px;
}

.welcome-text {
  font-weight: 600;
  font-size: 15px;
}

.btn-logout {
  background: linear-gradient(135deg, var(--color-red) 0%, #a01a2e 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  transition: all 0.3s;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(196, 30, 58, 0.3);
}

.btn-logout:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(196, 30, 58, 0.5);
  background: linear-gradient(135deg, #e74c3c 0%, var(--color-red) 100%);
}

.dashboard-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 30px 20px;
}

.tab-navigation {
  display: flex;
  gap: 12px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.tab-btn {
  padding: 14px 24px;
  border: 2px solid transparent;
  border-radius: 10px;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 15px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.tab-btn:hover {
  background-color: rgba(212, 175, 55, 0.2);
  border-color: var(--color-gold);
}

.tab-btn.active {
  background: linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%);
  color: var(--color-navy);
  border-color: var(--color-gold);
  box-shadow: 0 6px 20px rgba(212, 175, 55, 0.4);
}

.calculator-wrapper {
  animation: slideIn 0.3s ease-in-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.history-container {
  animation: slideIn 0.3s ease-in-out;
}

.history-card {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(10, 25, 41, 0.15), 0 0 30px rgba(212, 175, 55, 0.1);
  border: 2px solid var(--color-gold);
}

.history-card h2 {
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 25px 0;
  font-size: 28px;
  font-weight: 700;
  border-bottom: 3px solid var(--color-gold);
  padding-bottom: 15px;
}

.no-history {
  text-align: center;
  padding: 60px 20px;
  color: var(--color-navy);
  font-size: 16px;
  opacity: 0.6;
  font-style: italic;
}

.history-list {
  display: grid;
  gap: 18px;
}

.history-item {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border-radius: 12px;
  padding: 20px;
  border-left: 5px solid var(--color-gold);
  box-shadow: 0 3px 10px rgba(10, 25, 41, 0.08);
  transition: all 0.3s;
}

.history-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(10, 25, 41, 0.12);
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--color-gold);
}

.history-type {
  font-weight: 700;
  color: var(--color-navy);
  font-size: 18px;
  background: linear-gradient(135deg, var(--color-blue) 0%, var(--color-green) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.history-date {
  font-size: 12px;
  color: var(--color-navy);
  font-weight: 500;
}

.history-details {
  margin-bottom: 15px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  font-size: 14px;
  color: var(--color-navy);
}

.detail-row.final {
  font-weight: 700;
  background: linear-gradient(135deg, #f0e6d2 0%, #f8f2e0 100%);
  color: var(--color-navy);
  padding: 12px;
  border-radius: 8px;
  margin-top: 8px;
  border-left: 4px solid var(--color-gold);
}

.detail-label {
  color: var(--color-navy);
  font-weight: 600;
  opacity: 0.8;
}

.detail-value {
  color: var(--color-navy);
  font-weight: 700;
}

.detail-row.final .detail-value {
  background: linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 16px;
}

.btn-delete {
  width: 100%;
  padding: 10px;
  background: linear-gradient(135deg, var(--color-red) 0%, #a01a2e 100%);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 3px 10px rgba(196, 30, 58, 0.2);
}

.btn-delete:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 15px rgba(196, 30, 58, 0.4);
  background: linear-gradient(135deg, #e74c3c 0%, var(--color-red) 100%);
}

.dashboard-footer {
  text-align: center;
  padding: 20px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
  border-top: 2px solid rgba(212, 175, 55, 0.2);
  font-weight: 500;
}

@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    text-align: center;
  }

  .user-section {
    flex-direction: column;
    width: 100%;
    gap: 12px;
  }

  .btn-logout {
    width: 100%;
  }

  .tab-btn {
    flex: 1;
  }

  .tab-navigation {
    flex-direction: column;
  }

  .history-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .history-card {
    padding: 25px;
  }

  .logo-section h1 {
    font-size: 24px;
  }
}
</style>
