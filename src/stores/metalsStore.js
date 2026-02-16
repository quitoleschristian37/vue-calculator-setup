import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useMetalsStore = defineStore('metals', () => {
  // Philippine Light Gold Rate - Base price per gram (in PHP)
  // This should be updated from a real API in production
  const goldRatePerGram = ref(3500) // PHP per gram (example rate)
  const silverRatePerGram = ref(30) // PHP per gram (example rate)

  // Purity levels for gold
  const goldPurities = ref([
    { name: '24K', purity: 1.0, label: '24K (99.9%)' },
    { name: '22K', purity: 0.917, label: '22K (91.7%)' },
    { name: '18K', purity: 0.75, label: '18K (75%)' },
    { name: '14K', purity: 0.585, label: '14K (58.5%)' }
  ])

  // Purity levels for silver
  const silverPurities = ref([
    { name: '999', purity: 0.999, label: '999 (99.9%)' },
    { name: '950', purity: 0.95, label: '950 (95%)' },
    { name: '925', purity: 0.925, label: '925 (92.5% Sterling)' },
    { name: '800', purity: 0.8, label: '800 (80%)' }
  ])

  const TAX_RATE = 0.12 // 12% VAT

  // Calculate gold value
  function calculateGold(grams, purityMultiplier, designCost = 0) {
    const basePrice = goldRatePerGram.value * grams * purityMultiplier
    const subtotal = basePrice + designCost
    const tax = subtotal * TAX_RATE
    const finalValue = subtotal + tax

    return {
      rate: goldRatePerGram.value,
      purityMultiplier,
      grams,
      designCost,
      basePrice: parseFloat(basePrice.toFixed(2)),
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      finalValue: parseFloat(finalValue.toFixed(2))
    }
  }

  // Calculate silver value
  function calculateSilver(grams, purityMultiplier, designCost = 0) {
    const basePrice = silverRatePerGram.value * grams * purityMultiplier
    const subtotal = basePrice + designCost
    const tax = subtotal * TAX_RATE
    const finalValue = subtotal + tax

    return {
      rate: silverRatePerGram.value,
      purityMultiplier,
      grams,
      designCost,
      basePrice: parseFloat(basePrice.toFixed(2)),
      subtotal: parseFloat(subtotal.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      finalValue: parseFloat(finalValue.toFixed(2))
    }
  }

  // Update rates (for future API integration)
  function updateGoldRate(newRate) {
    goldRatePerGram.value = newRate
  }

  function updateSilverRate(newRate) {
    silverRatePerGram.value = newRate
  }

  return {
    goldRatePerGram,
    silverRatePerGram,
    goldPurities,
    silverPurities,
    TAX_RATE,
    calculateGold,
    calculateSilver,
    updateGoldRate,
    updateSilverRate
  }
})
