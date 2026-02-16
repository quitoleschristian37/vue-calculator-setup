<script setup>
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

const goToLogin = () => {
  router.push('/login')
}

const goToRegister = () => {
  router.push('/register')
}

const goToDashboard = () => {
  router.push('/dashboard')
}
</script>

<template>
  <div class="landing-page">
    <!-- Navigation Bar -->
    <nav class="navbar">
      <div class="nav-content">
        <h1 class="nav-logo">💎 Gold & Silver Calculator</h1>
        <div class="nav-buttons">
          <button v-if="!userStore.isAuthenticated" @click="goToLogin" class="btn-nav">
            Login
          </button>
          <button v-if="!userStore.isAuthenticated" @click="goToRegister" class="btn-nav btn-primary">
            Register
          </button>
          <button v-if="userStore.isAuthenticated" @click="goToDashboard" class="btn-nav btn-primary">
            Dashboard
          </button>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h2>Premium Gold & Silver Pricing Calculator</h2>
        <p>Calculate jewelry prices with accurate Philippine light gold rates and silver pricing</p>
        <div class="hero-buttons">
          <button
            v-if="!userStore.isAuthenticated"
            @click="goToRegister"
            class="btn btn-large btn-primary"
          >
            Get Started
          </button>
          <button
            v-if="userStore.isAuthenticated"
            @click="goToDashboard"
            class="btn btn-large btn-primary"
          >
            Go to Calculator
          </button>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <h2>Key Features</h2>
      <div class="features-grid">
        <div class="feature-card">
          <div class="feature-icon">🏆</div>
          <h3>Gold Calculator</h3>
          <p>Calculate gold prices with 24K, 22K, 18K, and 14K purity levels</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🔗</div>
          <h3>Silver Calculator</h3>
          <p>Precise silver pricing for 999, 950, 925 Sterling, and 800 grades</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📊</div>
          <h3>Real-time Rates</h3>
          <p>Current Philippine light gold rates and market prices</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">💰</div>
          <h3>Automatic Tax</h3>
          <p>12% VAT automatically calculated for accurate quotations</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">💾</div>
          <h3>History & Tracking</h3>
          <p>Save and manage your calculation history</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">👤</div>
          <h3>User Accounts</h3>
          <p>Personalized access to your calculations and quotations</p>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="how-it-works">
      <h2>How It Works</h2>
      <div class="steps">
        <div class="step">
          <div class="step-number">1</div>
          <h3>Register/Login</h3>
          <p>Create your account to access the calculator</p>
        </div>
        <div class="step">
          <div class="step-number">2</div>
          <h3>Select Metal & Purity</h3>
          <p>Choose gold or silver and the desired purity level</p>
        </div>
        <div class="step">
          <div class="step-number">3</div>
          <h3>Enter Details</h3>
          <p>Input weight in grams and any design costs</p>
        </div>
        <div class="step">
          <div class="step-number">4</div>
          <h3>Get Quotation</h3>
          <p>Get instant calculation with automatic tax included</p>
        </div>
      </div>
    </section>

    <!-- Pricing Section -->
    <section class="pricing-formula">
      <h2>Calculation Formula</h2>
      <div class="formula-box">
        <code>Final Value = (Rate × Grams × Purity) + Design Cost + (12% Tax)</code>
      </div>
      <p class="formula-description">
        Our calculator uses the current Philippine light gold rate and applies purity multipliers for
        accurate jewelry pricing suitable for the Philippine market.
      </p>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <h2>Ready to Calculate?</h2>
      <p>Start using our calculator now for accurate gold and silver pricing</p>
      <button
        v-if="!userStore.isAuthenticated"
        @click="goToRegister"
        class="btn btn-large btn-primary"
      >
        Create Free Account
      </button>
      <button
        v-if="userStore.isAuthenticated"
        @click="goToDashboard"
        class="btn btn-large btn-primary"
      >
        Open Calculator
      </button>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <p>&copy; 2026 Gold & Silver Calculator. Designed for the Philippine Jewelry Market.</p>
    </footer>
  </div>
</template>

<style scoped>
.landing-page {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(135deg, var(--color-navy) 0%, #1a3a52 100%);
}

/* Navigation Bar */
.navbar {
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  color: white;
  padding: 18px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 8px 25px rgba(10, 25, 41, 0.3);
  border-bottom: 3px solid var(--color-gold);
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo {
  font-size: 26px;
  font-weight: 700;
  margin: 0;
  background: linear-gradient(135deg, white 0%, #f0e6d2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-buttons {
  display: flex;
  gap: 12px;
}

.btn-nav {
  padding: 10px 18px;
  border: 2px solid white;
  background: transparent;
  color: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  transition: all 0.3s;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-nav:hover {
  background: var(--color-gold);
  color: var(--color-navy);
  border-color: var(--color-gold);
  transform: translateY(-2px);
}

.btn-nav.btn-primary {
  background: var(--color-gold);
  color: var(--color-navy);
  border-color: var(--color-gold);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

.btn-nav.btn-primary:hover {
  background: #e6c23e;
  border-color: #e6c23e;
  box-shadow: 0 6px 16px rgba(212, 175, 55, 0.5);
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  color: white;
  padding: 100px 20px;
  text-align: center;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(45, 122, 61, 0.15) 0%, transparent 70%);
  border-radius: 50%;
  animation: float 8s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(20px); }
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 700px;
}

.hero-content h2 {
  font-size: 52px;
  margin-bottom: 20px;
  font-weight: 700;
  line-height: 1.2;
  background: linear-gradient(135deg, white 0%, #f0e6d2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-content p {
  font-size: 18px;
  margin-bottom: 35px;
  opacity: 0.9;
  font-weight: 500;
}

.hero-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 700;
  transition: all 0.3s;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-large {
  padding: 16px 36px;
  font-size: 16px;
}

.btn-primary {
  background: linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%);
  color: var(--color-navy);
  box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(212, 175, 55, 0.5);
}

/* Features Section */
.features {
  padding: 80px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  text-align: center;
}

.features h2 {
  font-size: 40px;
  margin-bottom: 50px;
  color: var(--color-navy);
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.feature-card {
  background: white;
  padding: 35px 30px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(10, 25, 41, 0.08);
  transition: all 0.3s;
  border: 2px solid transparent;
  border-top: 4px solid var(--color-gold);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(10, 25, 41, 0.15);
  border-color: var(--color-gold);
}

.feature-icon {
  font-size: 50px;
  margin-bottom: 18px;
}

.feature-card h3 {
  font-size: 22px;
  margin-bottom: 12px;
  color: var(--color-navy);
  font-weight: 700;
}

.feature-card p {
  color: var(--color-navy);
  font-size: 14px;
  line-height: 1.7;
  opacity: 0.8;
}

/* How It Works */
.how-it-works {
  padding: 80px 20px;
  background: linear-gradient(135deg, var(--color-navy-light) 0%, var(--color-blue-light) 100%);
  text-align: center;
}

.how-it-works h2 {
  font-size: 40px;
  margin-bottom: 50px;
  color: white;
  font-weight: 700;
}

.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.step {
  background: white;
  padding: 35px 30px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(10, 25, 41, 0.1);
  transition: all 0.3s;
}

.step:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 30px rgba(10, 25, 41, 0.2);
}

.step-number {
  display: inline-block;
  width: 55px;
  height: 55px;
  background: linear-gradient(135deg, var(--color-blue) 0%, var(--color-green) 100%);
  color: white;
  border-radius: 50%;
  line-height: 55px;
  font-weight: 700;
  font-size: 26px;
  margin-bottom: 15px;
  box-shadow: 0 4px 12px rgba(30, 90, 150, 0.3);
}

.step h3 {
  font-size: 20px;
  margin-bottom: 12px;
  color: var(--color-navy);
  font-weight: 700;
}

.step p {
  color: var(--color-navy);
  font-size: 14px;
  opacity: 0.8;
  line-height: 1.6;
}

/* Pricing Formula Section */
.pricing-formula {
  padding: 80px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  text-align: center;
}

.pricing-formula h2 {
  font-size: 40px;
  margin-bottom: 35px;
  color: var(--color-navy);
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.formula-box {
  background: linear-gradient(135deg, #f0e6d2 0%, #f8f2e0 100%);
  border: 3px solid var(--color-gold);
  border-radius: 12px;
  padding: 25px;
  max-width: 700px;
  margin: 0 auto 25px;
  overflow-x: auto;
  box-shadow: 0 5px 15px rgba(212, 175, 55, 0.15);
}

.formula-box code {
  font-size: 16px;
  color: var(--color-navy);
  font-weight: 700;
  font-family: 'Courier New', monospace;
  letter-spacing: 0.5px;
}

.formula-description {
  color: var(--color-navy);
  font-size: 14px;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.8;
  opacity: 0.85;
}

/* CTA Section */
.cta {
  padding: 80px 20px;
  background: linear-gradient(135deg, var(--color-navy) 0%, var(--color-blue) 100%);
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.cta::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(45, 122, 61, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.cta h2 {
  font-size: 40px;
  margin-bottom: 15px;
  color: white;
  font-weight: 700;
  position: relative;
  z-index: 1;
}

.cta p {
  font-size: 18px;
  margin-bottom: 35px;
  opacity: 0.9;
  position: relative;
  z-index: 1;
  font-weight: 500;
}

/* Footer */
.footer {
  background: linear-gradient(135deg, #0a1515 0%, #0d1f2d 100%);
  color: rgba(255, 255, 255, 0.7);
  text-align: center;
  padding: 30px 20px;
  font-size: 13px;
  font-weight: 500;
  border-top: 2px solid rgba(212, 175, 55, 0.2);
}

.footer p {
  margin: 0;
}

/* Responsive Design */
@media (max-width: 768px) {
  .nav-content {
    flex-direction: column;
    gap: 15px;
  }

  .nav-logo {
    font-size: 22px;
  }

  .hero-content h2 {
    font-size: 36px;
  }

  .hero-content p {
    font-size: 16px;
  }

  .features h2,
  .how-it-works h2,
  .pricing-formula h2,
  .cta h2 {
    font-size: 32px;
  }

  .nav-buttons {
    flex-direction: column;
    width: 100%;
    gap: 10px;
  }

  .btn-nav {
    width: 100%;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn-large {
    width: 100%;
    max-width: 300px;
  }

  .features,
  .how-it-works,
  .pricing-formula,
  .cta {
    padding: 50px 20px;
  }

  .hero {
    padding: 60px 20px;
  }
}
</style>
