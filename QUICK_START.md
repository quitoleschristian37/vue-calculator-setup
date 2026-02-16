# 🚀 Quick Start Guide

## Setup (2 minutes)

### 1. Open Terminal
Navigate to the project folder:
```bash
cd c:\users\christian\Vue_Calculator
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open Browser
```
http://localhost:5173
```

---

## First Use (5 minutes)

### Step 1: Register Account
1. Click **"Register"** button
2. Fill in your details:
   - Full Name: Your name
   - Email: Your email
   - Password: 6+ characters
   - Confirm Password: Repeat password
3. Click **"Register"** button

### Step 2: Login
1. Enter your email
2. Enter your password
3. Click **"Login"**

### Step 3: Use Calculator
1. Click **"🏆 Gold Calculator"** tab
2. Select purity: **22K** (recommended)
3. Enter weight: **5** grams
4. Enter design cost: **500** PHP
5. View instant results
6. Click **"💾 Save Calculation"**

---

## Testing Checklist

✅ **Landing Page** - View features and information
✅ **Registration** - Create new account
✅ **Login** - Access dashboard
✅ **Gold Calculator** - Enter values and calculate
✅ **Silver Calculator** - Try silver calculations
✅ **Save Calculations** - Store results
✅ **View History** - See saved calculations
✅ **Delete Calculation** - Remove from history
✅ **Responsive Design** - Resize browser window
✅ **Logout** - Sign out and return to login

---

## Key Files to Check

### For Customization
- `src/stores/metalsStore.js` - Update rates here
- `src/assets/main.css` - Global styling

### For Understanding Code
- `src/components/GoldCalculator.vue` - Calculation logic
- `src/stores/userStore.js` - User management

### For Deployment
- `vite.config.js` - Build configuration
- `package.json` - Dependencies

---

## Common Tasks

### Update Gold Rate
File: `src/stores/metalsStore.js`
```javascript
const goldRatePerGram = ref(3500)  // Change 3500 to new rate
```

### Update Tax Rate
File: `src/stores/metalsStore.js`
```javascript
const TAX_RATE = 0.12  // Change to 0.08 for 8%, etc.
```

### Add New User
- Use Register function in app
- Email must be unique
- Password minimum 6 characters

### Build for Production
```bash
npm run build
```
Creates `dist/` folder with optimized files

---

## Troubleshooting

### Port Already in Use
If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
rm -r node_modules
npm install
```

### Page Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R)
- Check browser console (F12) for errors

### Calculations Not Showing
- Check that all fields are filled
- Verify you're logged in
- Try switching tabs back and forth

---

## Features at a Glance

| Feature | Location | Time |
|---------|----------|------|
| Register Account | Home page | 1 min |
| Login | Home page | 30 sec |
| Calculate Gold | Dashboard | Instant |
| Calculate Silver | Dashboard | Instant |
| View History | Dashboard | Instant |
| Save Calculation | Calculator | Instant |
| Delete from History | History tab | Instant |
| Logout | Dashboard | 30 sec |

---

## Test Data

### Test Calculation 1: Simple Gold
```
Purity: 22K
Weight: 5g
Design: ₱500

Expected Result: ~₱18,533
```

### Test Calculation 2: Premium Gold
```
Purity: 24K
Weight: 10g
Design: ₱1,000

Expected Result: ~₱50,400
```

### Test Calculation 3: Silver
```
Purity: 925 (Sterling)
Weight: 20g
Design: ₱300

Expected Result: ~₱5,556
```

---

## Need Help?

### Check Documentation
1. [README.md](README.md) - Full project guide
2. [USER_GUIDE.md](USER_GUIDE.md) - How to use features
3. [TECHNICAL_DOCUMENTATION.md](TECHNICAL_DOCUMENTATION.md) - For developers
4. [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Project overview

### View Code Comments
Look for `//` comments in Vue files explaining key logic

### Use Browser DevTools
Press `F12` to open developer tools
- Console: Check for errors
- Network: See API calls
- Elements: Inspect HTML

### Vue DevTools
- Alt+Shift+D to toggle Vue DevTools
- View component state
- Debug calculations
- Check store state

---

## Next Steps

### Short Term
1. Test all features thoroughly
2. Customize rates for your market
3. Adjust colors/branding if needed
4. Gather user feedback

### Medium Term
1. Deploy to production server
2. Set up backend API
3. Configure database
4. Add password recovery

### Long Term
1. Add more features
2. Implement admin panel
3. Create mobile app
4. Integrate with POS system

---

## Success!

Your Gold & Silver Calculator is ready to use! 

**Start with**: http://localhost:5173

**For full documentation**: See README.md

**Questions?** Check USER_GUIDE.md or TECHNICAL_DOCUMENTATION.md

---

**Happy Calculating! 💎💰**
