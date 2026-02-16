# Technical Documentation - Gold & Silver Calculator

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Vue 3 Application                     │
├─────────────────────────────────────────────────────────┤
│  Frontend Components                                     │
│  ├── LoginComponent.vue                                  │
│  ├── RegisterComponent.vue                               │
│  ├── GoldCalculator.vue                                  │
│  ├── SilverCalculator.vue                                │
│  └── DashboardView.vue                                   │
├─────────────────────────────────────────────────────────┤
│  State Management (Pinia)                                │
│  ├── userStore.js - User & Auth State                    │
│  └── metalsStore.js - Metals & Calculations              │
├─────────────────────────────────────────────────────────┤
│  Routing (Vue Router)                                    │
│  └── Dynamic route management & protection               │
└─────────────────────────────────────────────────────────┘
```

## Store Architecture

### User Store (userStore.js)

```javascript
State:
  - currentUser: null | {id, email, fullName}
  - users: [] // Array of all registered users
  - isAuthenticated: computed boolean

Methods:
  - register(email, password, fullName) → {success, message}
  - login(email, password) → {success, message}
  - logout() → void
  - saveCalculation(type, data) → void
  - getCalculationHistory() → array
```

**User Object Structure:**
```javascript
{
  id: "timestamp",
  email: "user@example.com",
  password: "hashed_password", // Should be hashed in production
  fullName: "John Doe",
  createdAt: Date,
  calculations: [
    {
      id: "timestamp",
      type: "gold" | "silver",
      purity: "22K",
      grams: 5.5,
      designCost: 500,
      result: {
        rate: 3500,
        purityMultiplier: 0.917,
        basePrice: 15947.75,
        subtotal: 16447.75,
        tax: 1973.73,
        finalValue: 18421.48
      },
      savedAt: Date
    }
  ]
}
```

### Metals Store (metalsStore.js)

```javascript
State:
  - goldRatePerGram: 3500 // PHP
  - silverRatePerGram: 30 // PHP
  - goldPurities: array
  - silverPurities: array
  - TAX_RATE: 0.12

Methods:
  - calculateGold(grams, purityMultiplier, designCost) → result
  - calculateSilver(grams, purityMultiplier, designCost) → result
  - updateGoldRate(newRate) → void
  - updateSilverRate(newRate) → void
```

**Calculation Result Object:**
```javascript
{
  rate: number,           // Base rate per gram
  purityMultiplier: number, // 0-1 decimal
  grams: number,
  designCost: number,
  basePrice: number,      // rate × grams × purityMultiplier
  subtotal: number,       // basePrice + designCost
  tax: number,            // subtotal × 0.12
  finalValue: number      // subtotal + tax
}
```

## Routing Configuration

### Routes

| Route | Component | Auth Required | Purpose |
|-------|-----------|---------------|---------|
| `/` | HomeView.vue | No | Landing page |
| `/login` | LoginComponent.vue | No | User login |
| `/register` | RegisterComponent.vue | No | User registration |
| `/dashboard` | DashboardView.vue | Yes | Main calculator & history |
| `/about` | AboutView.vue | No | About page |

### Route Guards

```javascript
beforeEach((to, from, next) => {
  // Check if route requires authentication
  if (to.meta.requiresAuth && !userStore.isAuthenticated) {
    next('/login')
  }
  // Redirect authenticated users from login/register
  else if ((to.path === '/login' || to.path === '/register') && userStore.isAuthenticated) {
    next('/dashboard')
  }
  else {
    next()
  }
})
```

## Component Details

### LoginComponent.vue
- **Props**: None
- **Data**: email, password, error, loading
- **Methods**:
  - handleLogin() - Authenticate user
  - goToRegister() - Navigate to registration

### RegisterComponent.vue
- **Props**: None
- **Data**: fullName, email, password, confirmPassword, error, loading
- **Methods**:
  - handleRegister() - Create new account
  - goToLogin() - Navigate to login
- **Validation**:
  - Password match check
  - Minimum 6 character password
  - Required fields validation

### GoldCalculator.vue
- **Props**: None
- **Data**:
  - selectedPurity: "22K"
  - grams: 1
  - designCost: 0
  - result: null
  - saved: boolean
- **Computed**:
  - purityOptions: gold purities
  - currentPurityMultiplier: selected purity decimal
- **Methods**:
  - calculate() - Perform calculation
  - saveCalculation() - Save to user history
  - handleInput() - Reactive calculation on input

### SilverCalculator.vue
- Similar structure to GoldCalculator
- **Data**:
  - selectedPurity: "925"
  - grams: 1
  - designCost: 0
- **Computed**:
  - purityOptions: silver purities
  - currentPurityMultiplier: selected purity decimal

### DashboardView.vue
- **Props**: None
- **Data**:
  - activeTab: "gold" | "silver"
  - showHistory: boolean
- **Computed**:
  - calculationHistory: User's saved calculations
- **Methods**:
  - logout() - Sign out user
  - deleteCalculation(id) - Remove from history
  - formatDate(date) - Format timestamp
  - getCalculationLabel(type) - Format metal type

## Data Flow

### User Registration Flow
```
RegisterComponent → userStore.register()
  ↓
Validate inputs
  ↓
Check email uniqueness
  ↓
Create user object
  ↓
Add to users array
  ↓
Success → Navigate to login
```

### Calculation Flow
```
Calculator Component
  ↓
User enters data (weight, design cost)
  ↓
handleInput() triggered
  ↓
metalsStore.calculate[Gold/Silver]()
  ↓
Apply formula:
  basePrice = rate × grams × purity
  subtotal = basePrice + designCost
  tax = subtotal × 0.12
  finalValue = subtotal + tax
  ↓
Update result object
  ↓
Display in UI
```

### Save Calculation Flow
```
User clicks "Save Calculation"
  ↓
userStore.saveCalculation(type, data)
  ↓
Find current user in users array
  ↓
Add calculation object with timestamp
  ↓
Update UI with success message
  ↓
Auto-hide success message after 3 seconds
```

## API Integration Points (Future)

Current implementation uses in-memory storage. For production:

### Authentication Endpoint
```javascript
POST /api/auth/register
{
  email: string,
  password: string,
  fullName: string
}

POST /api/auth/login
{
  email: string,
  password: string
}
```

### Rates Endpoint
```javascript
GET /api/rates
{
  gold: number,
  silver: number,
  lastUpdated: datetime
}
```

### Calculation History Endpoint
```javascript
GET /api/calculations
Returns: array of user's calculations

POST /api/calculations
{
  type: "gold" | "silver",
  data: calculation data
}

DELETE /api/calculations/:id
```

## Security Considerations

### Current Implementation (Demo)
⚠️ **Not suitable for production**
- Passwords stored in plain text
- No backend validation
- Client-side only authentication
- No encryption

### Production Recommendations
1. **Backend Authentication**
   - Use JWT tokens
   - Secure password hashing (bcrypt, argon2)
   - HTTP-only cookies for tokens

2. **Data Protection**
   - HTTPS only
   - CORS policy configuration
   - Rate limiting on API endpoints

3. **Input Validation**
   - Server-side validation (never trust client)
   - Sanitize all inputs
   - Prevent SQL injection

4. **Session Management**
   - Token expiration
   - Refresh token rotation
   - Secure logout (token invalidation)

## Performance Optimizations

### Current
- Vue 3 with Composition API
- Pinia for efficient state management
- Lazy-loaded routes with dynamic imports
- Computed properties for reactive UI

### Potential Improvements
- Implement caching for rates
- Add debouncing to calculation inputs
- Optimize bundle size with tree-shaking
- Implement virtual scrolling for large histories
- Add service workers for offline functionality

## Browser Compatibility

- Chrome 51+
- Firefox 54+
- Safari 10+
- Edge 15+
- Modern mobile browsers

## Dependencies

```json
{
  "pinia": "^3.0.4",
  "vue": "^3.5.26",
  "vue-router": "^4.6.4"
}
```

## Development Tools

```json
{
  "@eslint/js": "^9.39.2",
  "@vitejs/plugin-vue": "^6.0.3",
  "eslint": "^9.39.2",
  "eslint-plugin-vue": "~10.7.0",
  "globals": "^17.0.0",
  "vite": "^7.3.1",
  "vite-plugin-vue-devtools": "^8.0.5"
}
```

## Build & Deployment

### Development
```bash
npm run dev
```
Starts Vite dev server with HMR

### Production Build
```bash
npm run build
```
Creates optimized bundle in `dist/`

### Preview
```bash
npm run preview
```
Previews production build locally

### Linting
```bash
npm run lint
```
Checks code quality with ESLint

## File Size Breakdown

Typical production build:
- HTML: ~1-2 KB
- JavaScript: ~150-200 KB (gzipped)
- CSS: ~20-30 KB (gzipped)
- Total: ~170-230 KB

## Testing (Future Implementation)

Recommended frameworks:
- **Unit Tests**: Vitest
- **Component Tests**: Vitest + VTU
- **E2E Tests**: Playwright or Cypress

Example test:
```javascript
describe('GoldCalculator', () => {
  it('calculates correct final value', () => {
    const result = metalsStore.calculateGold(5, 0.917, 500)
    expect(result.finalValue).toBeCloseTo(18533.20, 2)
  })
})
```

## Maintenance & Updates

### Regular Tasks
- Update rates from market sources
- Monitor performance metrics
- Review error logs
- Update dependencies

### Code Quality
- Follow Vue 3 best practices
- Maintain 80%+ test coverage
- Document all changes
- Use semantic versioning

---

**Document Version**: 1.0.0
**Last Updated**: 2026-01-28
