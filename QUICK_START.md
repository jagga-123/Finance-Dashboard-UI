# 🚀 Quick Start Guide

Get the Finance Dashboard running in 3 simple steps!

## Step 1: Install Dependencies
```bash
npm install
```

## Step 2: Start Development Server
```bash
npm start
```

The app will automatically open at `http://localhost:3000`

## Step 3: Start Exploring! 🎉

### Try These Features:

#### 1. **View Dashboard**
   - See your financial summary
   - Check balance trends and spending breakdown
   - Review monthly comparisons

#### 2. **Switch Roles**
   - Use the dropdown in the header
   - **Viewer**: Read-only access
   - **Admin**: Can add, edit, delete transactions

#### 3. **Manage Transactions (as Admin)**
   - Click "Add Transaction" button
   - Fill in the form
   - Click "Add" to save
   - Edit icon (✏️) to modify
   - Delete icon (🗑️) to remove

#### 4. **Filter & Search**
   - Click "Filters" button
   - Search by description or merchant
   - Filter by category or type
   - Sort by date or amount

#### 5. **Toggle Dark Mode**
   - Click the sun/moon icon
   - Your preference is saved

#### 6. **Check Insights**
   - View your savings rate
   - See highest spending category
   - Monitor expense ratio

## 📊 Pre-loaded Data

The app comes with 20 sample transactions to explore. Feel free to:
- Add new transactions
- Edit existing ones
- Delete transactions
- Test filters and search

## 💾 Data Storage

All your changes are automatically saved to browser localStorage:
- ✅ Transactions persist
- ✅ Dark mode preference saved
- ✅ No server needed

**Note**: Data is stored locally. Clear your browser cache to reset.

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#3B82F6',    // Change primary color
  secondary: '#8B5CF6',
  // ... more colors
}
```

### Modify Mock Data
Edit `src/data/mockData.js` to change sample transactions

### Add More Features
Extend `src/context/FinanceContext.js` for new functionality

## 🐛 Troubleshooting

### Port 3000 Already in Use?
```bash
npm start -- --port 3001
```

### Need to Reset Everything?
1. Open DevTools (F12)
2. Go to Application → Local Storage
3. Clear all entries
4. Refresh the page

### Dependencies Issue?
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📱 Testing Responsive Design
- Press F12 (DevTools)
- Click toggle device toolbar (Ctrl+Shift+M)
- Test on various screen sizes

## ✨ Pro Tips

1. **Keyboard Shortcuts** (Coming Soon)
2. **Bulk Actions** - Future enhancement
3. **Budget Alerts** - Future feature
4. **Export Data** - Future enhancement

## 📚 Learn More

Check `README.md` for:
- Complete feature list
- Project structure
- API reference
- Design decisions

## 🎉 You're All Set!

Your finance dashboard is ready to use. Happy tracking! 💰📊
