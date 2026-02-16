# Gold & Silver Calculator - User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Account Management](#account-management)
3. [Using the Calculators](#using-the-calculators)
4. [Understanding Results](#understanding-results)
5. [Managing History](#managing-history)
6. [FAQ](#faq)

---

## Getting Started

### First Time Users

1. **Visit the Landing Page**
   - Open the application at `http://localhost:5173`
   - You'll see the landing page with overview of features

2. **Create an Account**
   - Click the "Register" or "Get Started" button
   - Fill in the registration form:
     - Full Name: Your complete name
     - Email: Your email address (must be unique)
     - Password: At least 6 characters
     - Confirm Password: Repeat your password
   - Click "Register"

3. **Log In**
   - Use your registered email and password
   - Click "Login"
   - You'll be directed to the dashboard

---

## Account Management

### User Registration
- Email must be unique (cannot register twice with same email)
- Password must be at least 6 characters
- All fields are required

### User Login
- Enter your registered email
- Enter your password
- You'll have access to your personalized dashboard and history

### Logging Out
- Click the "Logout" button in the dashboard header
- You'll be directed back to the login page

---

## Using the Calculators

### Gold Calculator

#### Available Purity Levels
- **24K (99.9%)** - Pure gold, highest value
- **22K (91.7%)** - Common in jewelry, excellent quality
- **18K (75%)** - Popular for fine jewelry
- **14K (58.5%)** - Durable, cost-effective

#### Step-by-Step Guide
1. **Select Purity Level**
   - Choose from the dropdown menu
   - Default is 22K

2. **Enter Weight**
   - Input the weight in grams
   - Supports decimal values (e.g., 5.25 grams)

3. **Add Design Cost (Optional)**
   - Enter any design or labor costs
   - Leave as 0 if no additional cost

4. **View Results**
   - Current rate per gram will be displayed
   - Purity multiplier will be shown
   - Base price is automatically calculated
   - Tax (12% VAT) is included
   - Final value is the total price

5. **Save Calculation**
   - Click "💾 Save Calculation" button
   - Calculation is saved to your history
   - Success message confirms save

### Silver Calculator

#### Available Purity Levels
- **999 (99.9%)** - Finest silver
- **950 (95%)** - High purity silver
- **925 (92.5% Sterling)** - Standard sterling silver
- **800 (80%)** - Lower purity

#### How to Use
- Follow the same steps as Gold Calculator
- Select from silver purity options
- Enter weight and design cost
- Results will be calculated automatically

---

## Understanding Results

### Calculation Breakdown

When you calculate a value, you'll see:

1. **Current Rate (per gram)**
   - The base market rate for the selected metal
   - Example: ₱3,500 per gram for gold

2. **Purity Multiplier**
   - The percentage of pure metal
   - 22K gold = 91.7%
   - 925 silver = 92.5%

3. **Weight**
   - The total grams you entered
   - Example: 5.00g

4. **Metal Value**
   - Calculated as: Rate × Grams × Purity
   - Example: 3500 × 5 × 0.917 = ₱16,047.50

5. **Design Cost**
   - Additional costs you entered
   - Added to the metal value

6. **Subtotal**
   - Metal value + Design cost

7. **Tax (12% VAT)**
   - 12% tax on the subtotal
   - Required for business quotations

8. **Final Value**
   - Subtotal + Tax
   - This is the selling price

### Example Calculation

```
22K Gold, 5 grams, ₱500 design cost:

Metal Value:      3500 × 5 × 0.917  = ₱16,047.50
Design Cost:                        = ₱500.00
Subtotal:                           = ₱16,547.50
Tax (12%):                          = ₱1,985.70
Final Value:                        = ₱18,533.20
```

---

## Managing History

### View Calculation History
1. Click the "📋 History" tab in the dashboard
2. All your saved calculations will be displayed
3. Each entry shows:
   - Metal type (Gold or Silver)
   - Date and time of calculation
   - Purity level
   - Weight in grams
   - Design cost
   - Final calculated value

### Delete Calculation
1. Click "🗑️ Delete" button on the calculation you want to remove
2. The calculation will be removed from history
3. This action cannot be undone

### Use History for Reference
- Reference past calculations
- See pricing trends
- Quick quotation lookup
- Customer inquiry reference

---

## FAQ

### General Questions

**Q: What is the difference between 22K and 18K gold?**
A: 22K gold contains 91.7% pure gold (higher quality), while 18K contains 75% pure gold. 22K is more valuable per gram.

**Q: Why is tax included in the calculation?**
A: The 12% VAT (Value Added Tax) is required in the Philippines for business transactions. The final value includes this tax.

**Q: Can I change the current rates?**
A: Yes, an administrator can change rates in the system settings. Contact your administrator for rate updates.

**Q: Is my data saved if I log out?**
A: Yes, all your calculations are saved to your account. When you log back in, you'll see your history.

### Technical Questions

**Q: What happens if I lose my password?**
A: This is a demo application. In a production system, there would be a password reset option.

**Q: Can multiple people use the same account?**
A: Each email address creates one account. Each user should have their own account.

**Q: What's the maximum weight I can calculate?**
A: There's no technical limit. You can calculate any weight value.

### Calculation Questions

**Q: Why is the final value higher than the metal value?**
A: The final value includes both the design cost and the 12% tax, which adds to the base metal price.

**Q: How is purity multiplier calculated?**
A: The purity percentage is multiplied with the rate. For example, 22K (91.7%) means you get 91.7% of the full price.

**Q: Can I calculate with custom purity levels?**
A: The current system has preset purity levels. Custom purities would require administrative changes.

### Account Questions

**Q: How many calculations can I save?**
A: There's no limit to the number of calculations you can save.

**Q: Can I export my calculation history?**
A: Currently, you can view and copy the information. Full export feature can be added upon request.

**Q: How do I update my profile information?**
A: This feature can be added to allow users to update their profile details.

---

## Tips & Tricks

### For Better Results
- Keep rates updated regularly
- Record design costs accurately
- Save all customer quotations for reference
- Use history for repeat customers

### Time-Saving Tips
- Reference previous calculations for similar items
- Use the auto-save feature to not lose data
- Tab through form fields for faster entry
- Copy final values directly for quotation generation

### Best Practices
- Always include tax in customer quotations
- Document design cost breakdowns
- Review history monthly for pricing analysis
- Keep backup of important calculations

---

## Contact & Support

For issues or feature requests:
1. Check the FAQ section above
2. Review the calculation formula
3. Verify all inputs are correct
4. Contact your system administrator

---

**Last Updated**: 2026-01-28
**Version**: 1.0.0
