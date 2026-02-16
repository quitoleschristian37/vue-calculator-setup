# 💎 Gold & Silver Price Calculator System (Philippines)

A comprehensive Vue 3 web application designed for calculating gold and silver jewelry prices based on Philippine light gold rates, purity levels, and design costs with automatic VAT calculation.

## 🎯 Features

### Core Features
- **Gold Calculator**: Calculate prices for 24K, 22K, 18K, and 14K gold
- **Silver Calculator**: Calculate prices for 999, 950, 925 Sterling, and 800 silver
- **Real-time Rate Calculations**: Based on current Philippine light gold rates
- **Purity-based Pricing**: Automatic purity multiplier application
- **Design Cost Addition**: Add custom design costs to calculations
- **Automatic Tax Calculation**: 12% VAT automatically computed
- **Calculation History**: Save and manage all previous calculations

### User Features
- **User Registration & Authentication**: Secure account creation and login
- **Personalized Dashboard**: User-specific calculator access and history
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Clean UI/UX**: Intuitive interface suitable for jewelry professionals

## 📋 Calculation Formula

```
Final Value = (Gold/Silver Rate × Grams × Purity Multiplier) + Design Cost + (12% Tax)
```

Example:
- Rate: ₱3,500/gram (gold)
- Grams: 5g
- Purity: 22K (0.917)
- Design Cost: ₱500
- Tax Rate: 12%

```
Final Value = (3500 × 5 × 0.917) + 500 + 12% Tax
            = 16,047.50 + 500 + 1,985.70
            = ₱18,533.20
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v20.19.0 or >=22.12.0)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd c:\users\christian\Vue_Calculator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:5173
   ```

## 📱 Usage Guide

### 1. Landing Page
- Navigate to the home page to learn about the calculator
- View all features and how the system works

### 2. User Registration
- Click "Register" button
- Fill in your details (Full Name, Email, Password)
- Confirm your password
- Account is created immediately

### 3. User Login
- Click "Login" button
- Enter your email and password
- Access your personalized dashboard

### 4. Gold Calculator
1. Select gold purity level (24K, 22K, 18K, 14K)
2. Enter weight in grams
3. Add design cost (optional)
4. View instant calculation results:
   - Current rate per gram
   - Purity multiplier
   - Base price (rate × grams × purity)
   - Design cost
   - Subtotal
   - Tax amount (12% VAT)
   - Final value

5. Save calculation to your history

### 5. Silver Calculator
- Same process as Gold Calculator
- Available purity levels: 999, 950, 925 Sterling, 800

### 6. Calculation History
- View all saved calculations in the History tab
- See calculation details including:
  - Metal type (gold/silver)
  - Purity level
  - Weight
  - Design cost
  - Final value
  - Timestamp
- Delete calculations as needed

## 🏗️ Project Structure

```
src/
├── assets/              # CSS and static files
│   ├── base.css
│   └── main.css
├── components/          # Reusable Vue components
│   ├── LoginComponent.vue
│   ├── RegisterComponent.vue
│   ├── GoldCalculator.vue
│   └── SilverCalculator.vue
├── stores/              # Pinia store modules
│   ├── userStore.js     # User authentication & profile
│   └── metalsStore.js   # Metals rates & calculations
├── views/               # Page-level components
│   ├── HomeView.vue     # Landing page
│   ├── DashboardView.vue # Main calculator dashboard
│   └── AboutView.vue    # About page
├── router/
│   └── index.js         # Vue Router configuration
├── App.vue              # Root component
└── main.js              # Application entry point
```

## 🔧 Key Technologies

- **Vue 3**: Progressive JavaScript framework
- **Vue Router 4**: Client-side routing
- **Pinia**: State management
- **Vite**: Build tool and dev server
- **CSS 3**: Modern styling with gradients and animations

## 📊 State Management

### User Store (`userStore.js`)
Manages:
- User authentication (login/register)
- Current user information
- User calculations history
- Calculation save/delete operations

### Metals Store (`metalsStore.js`)
Manages:
- Gold and silver rates per gram
- Purity levels and multipliers
- Calculation logic
- Tax rate (12%)

## 🎨 Design Features

- **Gradient backgrounds**: Modern purple/blue gradient theme
- **Responsive layout**: Mobile-first design approach
- **Interactive elements**: Hover effects and smooth transitions
- **Color coding**: Gold (orange/gold), Silver (gray/silver)
- **Clear typography**: Easy-to-read fonts and sizes
- **Accessibility**: Proper form labels and semantic HTML

## 🔒 Security Notes

**Note**: This is a frontend-only application. In production:
- Use a backend server for user authentication
- Hash passwords before transmission
- Implement JWT or session-based authentication
- Use HTTPS for all communications
- Store sensitive data securely on the backend

## 📝 Configuration

### Update Metal Rates

Edit `src/stores/metalsStore.js`:

```javascript
const goldRatePerGram = ref(3500) // Change to current rate
const silverRatePerGram = ref(30)  // Change to current rate
```

### Update Tax Rate

In `src/stores/metalsStore.js`:

```javascript
const TAX_RATE = 0.12 // Change to desired tax percentage
```

### Add New Purity Levels

In `src/stores/metalsStore.js`:

```javascript
const goldPurities = ref([
  // Add new entry:
  { name: 'NEW', purity: 0.XXX, label: 'NEW (XX%)' }
])
```

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 📦 Preview Production Build

```bash
npm run preview
```

## 🧹 Code Linting

```bash
npm run lint
```

## 📚 Learn More

- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vite.dev/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)

## 🤝 Contributing

Feel free to modify and extend this application for your needs.

## 📄 License

This project is open source and available for personal and commercial use.

## 📧 Support

For issues or questions, please refer to the documentation or modify the application as needed.

---

**Created for the Philippine Jewelry Market** | Gold & Silver Calculator 2026

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
