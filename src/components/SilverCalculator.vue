<script setup>
import { ref, computed } from 'vue'
import { useMetalsStore } from '../stores/metalsStore'
import { useUserStore } from '../stores/userStore'

const metalsStore = useMetalsStore()
const userStore = useUserStore()

const selectedPurity = ref('925')
const grams = ref(1)
const designCost = ref(0)
const result = ref(null)
const saved = ref(false)

const purityOptions = computed(() => metalsStore.silverPurities)

const currentPurityMultiplier = computed(() => {
  const purity = purityOptions.value.find(p => p.name === selectedPurity.value)
  return purity ? purity.purity : 1
})

const calculate = () => {
  result.value = metalsStore.calculateSilver(
    parseFloat(grams.value) || 0,
    currentPurityMultiplier.value,
    parseFloat(designCost.value) || 0
  )
  saved.value = false
}

const saveCalculation = () => {
  if (result.value) {
    userStore.saveCalculation('silver', {
      purity: selectedPurity.value,
      grams: parseFloat(grams.value),
      designCost: parseFloat(designCost.value),
      result: result.value
    })
    saved.value = true
    setTimeout(() => (saved.value = false), 3000)
  }
}

// Calculate on mount and watch inputs
const handleInput = () => {
  calculate()
}
</script>

<template>
  <div class="calculator-container">
    <div class="calculator-card">
      <div class="calculator-header">
        <h2>🔗 Silver Calculator</h2>
        <p class="subtitle">Calculate silver value with current Philippine rates</p>
      </div>

      <form class="calculator-form">
        <div class="form-group">
          <label for="purity">Silver Purity Level</label>
          <select
            id="purity"
            v-model="selectedPurity"
            @change="handleInput"
            class="form-control"
          >
            <option v-for="purity in purityOptions" :key="purity.name" :value="purity.name">
              {{ purity.label }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label for="grams">Weight (Grams)</label>
          <input
            id="grams"
            v-model="grams"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter weight in grams"
            @input="handleInput"
            class="form-control"
          />
        </div>

        <div class="form-group">
          <label for="designCost">Design Cost (PHP)</label>
          <input
            id="designCost"
            v-model="designCost"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter design cost in PHP"
            @input="handleInput"
            class="form-control"
          />
        </div>
      </form>

      <!-- Results Section -->
      <div v-if="result" class="results-section">
        <h3>Calculation Results</h3>

        <div class="result-grid">
          <div class="result-item">
            <span class="label">Current Rate (per gram)</span>
            <span class="value">₱{{ result.rate.toFixed(2) }}</span>
          </div>

          <div class="result-item">
            <span class="label">Purity Multiplier</span>
            <span class="value">{{ (currentPurityMultiplier * 100).toFixed(1) }}%</span>
          </div>

          <div class="result-item">
            <span class="label">Weight</span>
            <span class="value">{{ result.grams.toFixed(2) }}g</span>
          </div>

          <div class="result-item">
            <span class="label">Silver Value</span>
            <span class="value">₱{{ result.basePrice.toFixed(2) }}</span>
          </div>

          <div class="result-item">
            <span class="label">Design Cost</span>
            <span class="value">₱{{ result.designCost.toFixed(2) }}</span>
          </div>

          <div class="result-item">
            <span class="label">Subtotal</span>
            <span class="value">₱{{ result.subtotal.toFixed(2) }}</span>
          </div>

          <div class="result-item highlight">
            <span class="label">Tax (12% VAT)</span>
            <span class="value">₱{{ result.tax.toFixed(2) }}</span>
          </div>

          <div class="result-item final">
            <span class="label">Final Value</span>
            <span class="value">₱{{ result.finalValue.toFixed(2) }}</span>
          </div>
        </div>

        <button @click="saveCalculation" class="btn btn-save">
          💾 Save Calculation
        </button>

        <div v-if="saved" class="success-message">
          ✓ Calculation saved to your history!
        </div>
      </div>

      <div v-else class="no-results">
        <p>Enter values and select purity to see calculation results</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.calculator-container {
  padding: 20px;
  width: 100%;
}

.calculator-card {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border-radius: 12px;
  padding: 40px;
  box-shadow:
    0 10px 40px rgba(10, 25, 41, 0.15),
    0 0 30px rgba(212, 175, 55, 0.1);
  max-width: 700px;
  margin: 0 auto;
  border: 2px solid var(--color-gold);
}

.calculator-header {
  margin-bottom: 35px;
  border-bottom: 3px solid var(--color-gold);
  padding-bottom: 20px;
  position: relative;
}

.calculator-header h2 {
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 10px 0;
  font-size: 32px;
  font-weight: 700;
}

.subtitle {
  color: var(--color-navy);
  margin: 0;
  font-size: 14px;
  font-weight: 500;
}

.calculator-form {
  margin-bottom: 35px;
}

.form-group {
  margin-bottom: 22px;
}

label {
  display: block;
  margin-bottom: 8px;
  color: var(--color-navy);
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.form-control {
  width: 100%;
  padding: 14px;
  border: 2px solid var(--color-blue);
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s;
  box-sizing: border-box;
  background: white;
  color: var(--color-navy);
  font-weight: 500;
}

.form-control:focus {
  outline: none;
  border-color: var(--color-gold);
  box-shadow: 0 0 15px rgba(212, 175, 55, 0.4);
  background: #fafafa;
}

.results-section {
  background: linear-gradient(135deg, #e8f0f7 0%, #f0f5fb 100%);
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 25px;
  border-left: 5px solid var(--color-blue);
}

.results-section h3 {
  color: var(--color-navy);
  margin: 0 0 25px 0;
  font-size: 20px;
  font-weight: 700;
  border-bottom: 2px solid var(--color-blue);
  padding-bottom: 15px;
}

.result-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 18px;
  margin-bottom: 25px;
}

.result-item {
  background: white;
  padding: 18px;
  border-radius: 10px;
  border-left: 4px solid var(--color-blue);
  box-shadow: 0 3px 10px rgba(10, 25, 41, 0.08);
  transition: all 0.3s;
}

.result-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(10, 25, 41, 0.12);
}

.result-item.highlight {
  border-left-color: var(--color-blue-light);
  background: linear-gradient(135deg, #e8f0f7 0%, #f0f5fb 100%);
}

.result-item.final {
  border-left-color: var(--color-gold);
  background: linear-gradient(135deg, #f0e6d2 0%, #f8f2e0 100%);
  grid-column: 1 / -1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 700;
  padding: 22px 24px;
}

.result-item .label {
  display: block;
  color: var(--color-navy);
  font-size: 12px;
  margin-bottom: 10px;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.result-item .value {
  display: block;
  color: var(--color-navy);
  font-size: 20px;
  font-weight: 700;
}

.result-item.final .value {
  font-size: 28px;
  background: linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.btn {
  width: 100%;
  padding: 16px;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-save {
  background: linear-gradient(135deg, var(--color-green-bright) 0%, var(--color-green-light) 100%);
  color: white;
  box-shadow: 0 8px 20px rgba(45, 122, 61, 0.3);
}

.btn-save:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(45, 122, 61, 0.5);
  background: linear-gradient(135deg, #5ab86f 0%, var(--color-green-bright) 100%);
}

.success-message {
  color: white;
  padding: 14px 18px;
  background: linear-gradient(135deg, var(--color-green-light) 0%, var(--color-green-bright) 100%);
  border-radius: 8px;
  text-align: center;
  margin-top: 15px;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(45, 122, 61, 0.2);
}

.no-results {
  text-align: center;
  padding: 60px 20px;
  color: var(--color-navy);
  font-style: italic;
  opacity: 0.6;
}

@media (max-width: 768px) {
  .calculator-card {
    padding: 25px;
  }

  .calculator-header h2 {
    font-size: 24px;
  }

  .result-grid {
    grid-template-columns: 1fr;
  }

  .result-item.final {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
}
</style>
