# 📋 Feature Access Guide

## Application Structure & Navigation Map

```
HOME PAGE (http://localhost:5173/)
│
├─── Landing Page
│    ├─── Features Showcase
│    ├─── How It Works Section
│    ├─── Formula Explanation
│    └─── Call-to-Action Buttons
│
├─── [REGISTER BUTTON]
│    │
│    └─── REGISTRATION PAGE (/register)
│         ├─── Full Name Input
│         ├─── Email Input
│         ├─── Password Input
│         ├─── Confirm Password Input
│         └─── Register Button
│              │
│              └─── Account Created ✓
│                   └─── Redirect to Login
│
├─── [LOGIN BUTTON]
│    │
│    └─── LOGIN PAGE (/login)
│         ├─── Email Input
│         ├─── Password Input
│         └─── Login Button
│              │
│              └─── Authentication Success ✓
│                   └─── Redirect to Dashboard
│
└─── DASHBOARD PAGE (/dashboard) [PROTECTED - REQUIRES LOGIN]
     │
     ├─── HEADER
     │    ├─── Logo: "💎 Gold & Silver Calculator"
     │    ├─── Welcome Text: "Welcome, [User Name]"
     │    └─── Logout Button
     │
     ├─── TAB NAVIGATION
     │    ├─── [🏆 GOLD CALCULATOR TAB]
     │    │    │
     │    │    └─── GOLD CALCULATOR
     │    │         ├─── Input Section
     │    │         │    ├─── Purity Level Dropdown
     │    │         │    │    ├─── 24K (99.9%)
     │    │         │    │    ├─── 22K (91.7%)
     │    │         │    │    ├─── 18K (75%)
     │    │         │    │    └─── 14K (58.5%)
     │    │         │    ├─── Weight (Grams) Input
     │    │         │    └─── Design Cost (PHP) Input
     │    │         │
     │    │         └─── Results Section
     │    │              ├─── Current Rate (per gram): ₱XXXX.XX
     │    │              ├─── Purity Multiplier: XX.X%
     │    │              ├─── Weight: XX.XXg
     │    │              ├─── Gold Value: ₱XXXX.XX
     │    │              ├─── Design Cost: ₱XXXX.XX
     │    │              ├─── Subtotal: ₱XXXX.XX
     │    │              ├─── Tax (12% VAT): ₱XXXX.XX
     │    │              ├─── Final Value: ₱XXXX.XX ⭐
     │    │              └─── [💾 Save Calculation Button]
     │    │
     │    ├─── [🔗 SILVER CALCULATOR TAB]
     │    │    │
     │    │    └─── SILVER CALCULATOR
     │    │         ├─── Input Section
     │    │         │    ├─── Purity Level Dropdown
     │    │         │    │    ├─── 999 (99.9%)
     │    │         │    │    ├─── 950 (95%)
     │    │         │    │    ├─── 925 (92.5% Sterling)
     │    │         │    │    └─── 800 (80%)
     │    │         │    ├─── Weight (Grams) Input
     │    │         │    └─── Design Cost (PHP) Input
     │    │         │
     │    │         └─── Results Section
     │    │              ├─── Current Rate (per gram): ₱XX.XX
     │    │              ├─── Purity Multiplier: XX.X%
     │    │              ├─── Weight: XX.XXg
     │    │              ├─── Silver Value: ₱XXXX.XX
     │    │              ├─── Design Cost: ₱XXXX.XX
     │    │              ├─── Subtotal: ₱XXXX.XX
     │    │              ├─── Tax (12% VAT): ₱XXXX.XX
     │    │              ├─── Final Value: ₱XXXX.XX ⭐
     │    │              └─── [💾 Save Calculation Button]
     │    │
     │    └─── [📋 HISTORY TAB] Shows: "History (X)"
     │         │
     │         └─── CALCULATION HISTORY
     │              │
     │              ├─── Empty State (if no calculations)
     │              │    └─── "No calculations saved yet"
     │              │
     │              └─── History List
     │                   │
     │                   └─── Calculation Items (newest first)
     │                        ├─── Header
     │                        │    ├─── Metal Type: Gold | Silver
     │                        │    └─── Date & Time
     │                        │
     │                        ├─── Details
     │                        │    ├─── Purity: XX
     │                        │    ├─── Weight: XX.XXg
     │                        │    ├─── Design Cost: ₱XXX.XX
     │                        │    └─── Final Value: ₱XXXX.XX ⭐
     │                        │
     │                        └─── [🗑️ Delete Button]
     │
     └─── FOOTER
          └─── "Built for Philippine Jewelry Market"
```

---

## Detailed Feature Access

### Feature 1: User Registration
**Path**: Home → Register Button → Registration Form
**Time**: 1-2 minutes
**Fields**: Full Name, Email, Password, Confirm Password
**Success**: Account created, redirected to login

### Feature 2: User Login
**Path**: Home → Login Button → Login Form
**Time**: 30 seconds
**Fields**: Email, Password
**Success**: Dashboard accessed with user's data

### Feature 3: Gold Calculator
**Path**: Dashboard → Gold Calculator Tab → Enter Values → View Results
**Time**: 1-2 minutes
**Input Fields**:
- Purity Level (dropdown: 24K, 22K, 18K, 14K)
- Weight in Grams
- Design Cost (PHP)
**Output**: All calculation details with final value

### Feature 4: Silver Calculator
**Path**: Dashboard → Silver Calculator Tab → Enter Values → View Results
**Time**: 1-2 minutes
**Input Fields**:
- Purity Level (dropdown: 999, 950, 925, 800)
- Weight in Grams
- Design Cost (PHP)
**Output**: All calculation details with final value

### Feature 5: Save Calculation
**Path**: Dashboard → Any Calculator → Enter Values → Click "💾 Save Calculation"
**Time**: Instant
**Result**: Calculation saved to history with timestamp

### Feature 6: View History
**Path**: Dashboard → History Tab
**Time**: Instant
**Display**: List of all saved calculations with details

### Feature 7: Delete Calculation
**Path**: Dashboard → History Tab → Click "🗑️ Delete" on any calculation
**Time**: Instant
**Result**: Calculation removed from history

### Feature 8: Logout
**Path**: Dashboard → Click "Logout" button in header
**Time**: Instant
**Result**: Session ended, redirected to login page

---

## Data Flow & Calculation Process

```
USER ENTERS DATA
    │
    ├─── Grams: 5
    ├─── Purity: 22K (0.917)
    └─── Design Cost: ₱500
         │
         ▼
CALCULATION ENGINE (metalsStore.js)
    │
    ├─── Base Rate: ₱3,500/gram
    ├─── Formula Application:
    │    basePrice = 3500 × 5 × 0.917 = ₱16,047.50
    │    subtotal = 16,047.50 + 500 = ₱16,547.50
    │    tax = 16,547.50 × 0.12 = ₱1,985.70
    │    finalValue = 16,547.50 + 1,985.70 = ₱18,533.20
    │
    ▼
RESULTS DISPLAYED
    │
    ├─── Current Rate: ₱3,500
    ├─── Purity: 91.7%
    ├─── Weight: 5.00g
    ├─── Gold Value: ₱16,047.50
    ├─── Design Cost: ₱500.00
    ├─── Subtotal: ₱16,547.50
    ├─── Tax: ₱1,985.70
    └─── Final Value: ₱18,533.20 ⭐
         │
         ▼
USER CAN SAVE
    │
    └─── Saved to History with timestamp
```

---

## User Journey Examples

### Journey 1: New User First Time
```
1. Visit http://localhost:5173
   ↓ Sees landing page
2. Click "Register"
   ↓ Enters details
3. Account created
   ↓ Redirected to login
4. Enters credentials
   ↓ Logs in successfully
5. Views dashboard
   ↓ Selects calculator
6. Enters calculation data
   ↓ Sees instant results
7. Saves calculation
   ↓ Confirms saved
```

### Journey 2: Returning User
```
1. Visit http://localhost:5173
   ↓ Sees landing page
2. Click "Login"
   ↓ Enters credentials
3. Dashboard opens
   ↓ Sees history tab
4. Reviews past calculations
   ↓ Or creates new calculation
5. Done
```

### Journey 3: Multiple Calculations
```
1. Gold calculation: 5g at 22K
   ↓ Save
2. Silver calculation: 10g at 925
   ↓ Save
3. Gold calculation: 10g at 24K
   ↓ Save
4. View history
   ↓ See all 3 calculations
5. Delete one if needed
   ↓ History updated
```

---

## Key Buttons & Their Functions

| Button | Location | Action |
|--------|----------|--------|
| Register | Home header | Go to registration form |
| Login | Home header | Go to login form |
| Get Started | Hero section | Go to registration |
| Go to Calculator | Hero section | Go to dashboard (if logged in) |
| Register (form) | Registration form | Create account |
| Create Free Account | CTA section | Go to registration |
| Login (form) | Login form | Authenticate user |
| 🏆 Gold Calculator | Dashboard tabs | Show gold calculator |
| 🔗 Silver Calculator | Dashboard tabs | Show silver calculator |
| 📋 History (X) | Dashboard tabs | Show calculation history |
| 💾 Save Calculation | Calculator results | Save to user history |
| 🗑️ Delete | History items | Remove from history |
| Logout | Dashboard header | End session |

---

## Form Fields Reference

### Registration Form
- **Full Name**: Text, required
- **Email**: Email format, unique, required
- **Password**: Min 6 chars, required
- **Confirm Password**: Must match password, required

### Login Form
- **Email**: Registered email address, required
- **Password**: Correct password, required

### Gold Calculator
- **Purity Level**: Dropdown (24K, 22K, 18K, 14K)
- **Weight**: Decimal number in grams, min 0
- **Design Cost**: Decimal number in PHP, min 0

### Silver Calculator
- **Purity Level**: Dropdown (999, 950, 925, 800)
- **Weight**: Decimal number in grams, min 0
- **Design Cost**: Decimal number in PHP, min 0

---

## Status Indicators

### Authentication Status
- 🔴 **Red**: Not logged in - Cannot access dashboard
- 🟢 **Green**: Logged in - Full access to features

### Tab Status
- ⚪ **White**: Active/selected tab
- ⚫ **Gray**: Inactive tab

### Calculation Status
- ⏳ **Pending**: Waiting for user input
- ✅ **Complete**: Results displayed
- 💾 **Saved**: Added to history

### User Status
- 👤 **Header**: Shows current user's name
- Displays: "Welcome, [User Name]"

---

## Responsive Breakpoints

### Desktop (1024px and above)
- Full horizontal layout
- All elements visible
- Optimal spacing

### Tablet (768px to 1023px)
- Adjusted grid layout
- Stacked navigation
- Touch-friendly buttons

### Mobile (Below 768px)
- Single column layout
- Full-width buttons
- Vertical stacking
- Bottom navigation

---

## Color Coding System

### Gold Calculator
- 🟡 **Accent Color**: Gold/Orange (#f39c12)
- 📊 **Results**: Gold-tinted background

### Silver Calculator
- ⚪ **Accent Color**: Gray/Silver (#95a5a6)
- 📊 **Results**: Gray-tinted background

### General UI
- 🟣 **Primary**: Purple/Blue (#667eea)
- ⚪ **Secondary**: White backgrounds
- 🟢 **Success**: Green (#27ae60)
- 🔴 **Danger**: Red (#e74c3c)
- ⚫ **Text**: Dark Gray (#333)

---

## Keyboard Shortcuts (Browser)

- **F12**: Open Developer Tools
- **Ctrl+Shift+C**: Inspect Element
- **Alt+Shift+D**: Toggle Vue DevTools
- **Tab**: Move between form fields
- **Enter**: Submit form (in most forms)
- **Ctrl+R**: Refresh page
- **Ctrl+Shift+R**: Hard refresh

---

## Common Tasks Quick Reference

| Task | Steps | Time |
|------|-------|------|
| Register | Home → Register → Fill form → Register | 1 min |
| Login | Home → Login → Enter email/password → Login | 30 sec |
| Calculate Gold | Dashboard → Gold → Enter values → View results | 1 min |
| Calculate Silver | Dashboard → Silver → Enter values → View results | 1 min |
| Save Calculation | After calculation → Click Save button | Instant |
| View History | Dashboard → History tab | Instant |
| Delete History | History tab → Click Delete on item | Instant |
| Logout | Dashboard → Click Logout | Instant |
| Update Rates | Edit metalsStore.js → Change rate values | 2 min |
| Change Tax Rate | Edit metalsStore.js → Change TAX_RATE | 1 min |

---

**Navigation Guide Version**: 1.0
**Last Updated**: January 28, 2026
**Application Status**: ✅ Fully Operational
